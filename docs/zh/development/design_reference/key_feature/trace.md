---
date: 2025/6/28
title: Trace跟踪数据采集
---
---

本模块用于Trace相关能力接口的lua层隔离，以实现Lua层、封装层、开源引入层，Lua层与封装层、开源引入层隔离，Lua层与封装层之间通过弱引用隔离，在无法`require`到封装库时，Lua层提供空对象空接口保护业务不受影响


# `tracer`创建

`tracer`是Trace能力构建中最初一环，业务需要持有`tracer`用于创建`span`，利用`span`的记录存储上报能力构建跨服务跟踪链路，目前组件初始化过程中自动以组件名作为`tracer name`创建`tracer`并存储，组件后续调用`get_tracer()`将直接返回`tracer`，组件也可以通过传入参数`name`新建`tracer`.

```lua
-- 方法原型
local tracer = trace.get_tracer(name)

-- 使用示例
local trace = require 'telemetry.trace'
local name = ...
local trace_custom = trace.get_tracer(name)
local trace_default = tracer.get_tracer()
```
**`req`**:
- **`name`**: 必选参数，`string`类型，`tracer`名称，若组件内已存在`tracer`名，则会直接返回. e.g. `"hwdiscovery"`。

**`rsp`**:
- **`tracer`**: `userdata`类型，有业务持有并调用`start_span`进行`span`创建，然后进行后续操作;
- **`msg`**: `string`类型，错误信息，由业务选择是否接收，会返回失败的具体信息，若成功则不返回。

# `span`创建

`span`是跟踪链路中的最小功能单元，生命周期一般为单个函数或代码块，业务在需要跟踪的位置创建`span`，并通过`span`提供的能力进行数据跟踪，在生命周期结束后进行上报，后台根据上报`span`间的关联将不同服务上报的`span`整合为一条完整的跟踪链路.

```lua
-- 方法原型
local child_span = tracer:start_span(name, attribute, parent_span_context)

-- 使用示例
function get_object()
    local child_span = tracer:start_span("get_object", {"level": "notice", "opcode": 1}, parent_span_context)

    local root_span = tracer:start_span("get_object", {"level": "notice", "opcode": 1})
end
```
**`req`**:
- **`name`**: 必选参数，`string`类型，`span`的名称，无需唯一性，`span`创建时回分配`span_id`作为唯一性标识，业务不感知. e.g. "get_object";
- **`attribute`**: 必选参数，字典类型，键必须为`string`，值只支持`string`、`bool`、`int`、`double`类型，`span`的属性，由用户根据需要使用，后续跟随`span`数据导出，可用于链路标记、数据筛选等. e.g. `{"level": "notice", "opcode": 1}`;
- **`span_context`**: 可选参数，字段类型，只能使用由`span:get_context()`导出的`spancontext`数据，传入时创建为`child span`，继承上级的`trace_id`, 不传入时创建为`root span`，作为整条跟踪链路的起始。

**`rsp`**:
- **span**: `userdata`类型，有业务持有并调用相关方法完成跟踪链路的构建，Lua层未引用到封装层或创建失败会返回一个`noop span`，进行的任何操作都不会生效，数据也不会上报;
- **msg**: `string`类型，错误信息，由业务选择是否接收，会返回失败的具体信息，若成功则不返回。

# `span`操作

## `set_attribute` 设置`span`属性

`span`属性后续跟随`span`数据导出，可用于链路标记，数据筛选等

```lua
-- 方法原型
span:set_attribute(key, value)

-- 使用示例
function get_object()
    local span = tracer:start_span(name, attribute)

    span:set_attribute("level", "notice")

    local err_msg = span:set_attribute(key, value)
    local err_msg then
        log:error("%s", err_msg)
    end
end
```
**`req`**:
- **`key`**: 必选参数，`string`类型，属性名称，若已存在该属性名，则该操作会修改原属性. e.g. `"level"`;
- **`value`**: 必选参数，支持`string`、`bool`、`int`、`double`类型，对应属性名的属性值。

**`rsp`**:
**`msg`**: string类型，错误信息，由业务选择是否接收，会返回失败的具体信息，若成功则不返回。


## `add_link` 添加关联`span`

在`span`之间建立非父子关系的关联，一般为异步场景使用

```lua
-- 方法原型
span:add_link(span_context, attribute)

-- 使用示例
function get_object()
    local span = tracer:start_span(name, attribute)

    span:add_link(span_context, {"level": "notice", "opcode": 1})

    local err_msg = span:add_link(span_context, attribute)
    local err_msg then
        log:error("%s", err_msg)
    end
end
```

**`req`**:
- **`span_context`**: 必选参数，字典类型，只能使用由`span:get_context()`导出的`spancontext`数据;
- **`attribute`**: 可选参数，字典类型，键必须为`string`，值只支持`string`、`bool`、`int`、`double`类型，`span`的属性，添加`links`时的补充属性，由用户根据需要使用，后续跟随`span`数据作为`links`字段的额外字段导出. e.g. `{"level": "notice", "opcode": 1}`。

**`rsp`**:
- **`msg`**: `string`类型，错误信息，由业务选择是否接收，会返回失败的具体信息，若成功则不返回。


## `add_event` 添加span事件

在span中记录事件，类似日志记录操作，是用于可视化的主要部分。

```lua
-- 方法原型
span:add_event(name, attribute)

-- 使用示例
function get_object()
    local span = tracer:start_span(name, attribute)

    span:add_event(string.format("get object failed: %s", ret), {"level": "notice", "opcode": 1})

    local err_msg = span:add_event(name, attribute)
    local err_msg then
        log:error("%s", err_msg)
    end
end
```

**`req`**:
- **`name`**: 必选参数，`string`类型，事件描述信息，即日志记录内容. e.g. `"get object failed"`;
- **`attribute`**: 可选参数，字典类型，键必须为`string`，值只支持`string`、`bool`、`int`、`double`类型，添加`event`时的补充属性，添加`event`时的补充属性，由用户根据需要使用，后续跟随`span`数据作为`event`字段的额外字段导出. e.g. `{"level": "notice", "opcode": 1}`。

**`rsp`**:
- **`msg`**: `string`类型，错误信息，由业务选择是否接收，会返回失败的具体信息，若成功则不返回。


## `set_status` 设置当前`span`状态

设置当前`span`状态，默认状态为`unset`，支持`unset`、`ok`、`error`三种状态设置，`span`状态可用于尾部采样、可视化筛选等。

```lua
-- 方法原型
span:set_status(status, description)

-- 使用示例
function get_object()
    local span = tracer:start_span(name, attribute)

    span:set_status("ok", "get object successed")

    local err_msg = span:set_status(status, description)
    local err_msg then
        log:error("%s", err_msg)
    end
end
```
`req`\
- **`status`**: 必选参数，`string`类型，`span`状态，仅可设置`description`. e.g. `"ok"`;
- **`description`**: 必选参数，`string`类型，状态补充描述. e.g. `"get object successed"`。

`rsp`\
- **`msg`**: `string`类型，错误信息，由业务选择是否接收，会返回失败的具体信息，若成功则不返回。


## `get_context` 获取当前`span`的上下文信息

获取当前`span`的上下文信息，用于后续`span`进行`link`或`child span`创建。

```lua
-- 方法原型
local context = span:get_context()

-- 使用示例
function get_object()
    local span = tracer:start_span(name, attribute)

    local context = span:get_context()

    local context, err_msg = span:get_context()
    local err_msg then
        log:error("%s", err_msg)
    end
end
```

**`rsp`**:
- **`context`**: `span`的上下文信息，字典类型，组成字段为`trace_id`, `span_id`, `trace_state`, `is_remoting`, `trace_flags`, 业务不感知具体信息，仅用来传递，禁止修改`context`内容，否则会导致下级`span`链接失败；
- **`msg`**: `string`类型，错误信息，由业务选择是否接收，会返回失败的具体信息，若成功则不返回。


## `is_recording` 检查当前`span`是否可操作

采样策略制定、发生错误等都会导致创建`span`失败而返回`no operation span`，当业务需要记录的内容需要通过耗时或资源占用等方式获取，可以通过该方法进行判断是否需要收集记录信息。

```lua
-- 方法原型
local is_recording = span:is_recording()

-- 使用示例
function get_object()
    local span = tracer:start_span(name, attribute)

    if span:is_recording() then
        span:add_event()
        span:set_status()
    end
end
```

**`rsp`**:
- **`is_recording`**: `bool`类型，反应当前`span`是否可操作，发生错误时则返回`false`

## `finish` 结束当前`span`

结束当前`span`，自动触发存储或上报等操作。

```lua
-- 方法原型
span:finish()

-- 使用示例
function get_object()
    local span = tracer:start_span(name, attribute)

    span:add_event()
    span:set_status()

    span:finish()
end
```