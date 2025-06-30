---
date: 2025/06/30
title: 后台工作线程
---
---

# 简介

BMC 某些功能需要调用外部阻塞接口，例如大部分 sdk 驱动都是阻塞的，而 skynet 是多线程异步调度架构，阻塞调用会堵住当前调度线程，这可能会触发 skynet 的告警。

比较简单的办法是将阻塞调用放到后台线程执行，再通过某种方式将调用结果通知回对应的 skynet 服务。

为此封装了 worker.core 库，用于从 Lua 中启动和管理一个后台线程，并可以从一段 lua 代码文本启动或指定的 Lua 模块启动，当这段代码或模块执行完成则销毁线程。

同时为了让后台线程能完成更复杂的任务，为线程设计了消息队列，允许接收新指令继续工作。消息格式为字符串或二进制，内容由使用者自行决定。

后台线程实现了消息接收队列，但没有提供消息返回的机制，这意味这消息只能单向流通。不实现返回机制的原因：业务层可以调用 skynet 的接口将结果发送给需要的 skynet 服务处理，复用该机制可以简化 worker.core 的设计

# 加载方式

```lua
local worker_core = require 'worker.core'
local worker = worker_core.new(msg_queue_len); -- 创建后台线程并设置消息队列最大长度，返回代表该线程的对象
```

# 后台线程对象客户端接口

```lua
1. worker:start(code);               -- 从一段 Lua 代码启动后台线程，请注意code必须写死，不允许使用string.format等方式向里拼接动态参数，所有参数通过send传入，以防止命令注入！
2. worker:start_module(module_name); -- 从一个 Lua 模块启动后台线程
3. worker:stop();                    -- 销毁消息队列并等待后台线程退出。该方法并不会强制终止后台线程，需要业务自行退出
                                     -- 注意：调用该方法后再给后台线程发送消息将返回失败
4. worker:send(msg, block);          -- 发送消息给后台线程，block 为 true 时消息队列满会阻塞调用，否则队列满返回失败
5. worker:join();                    -- 阻塞等待后台线程退出
6. worker:is_complete();             -- 判断后台线程是否退出
7. worker:quit();                    -- 终止后台线程
8. worker:get_global();              -- 异步任务结果查询
```

## worker:start(code)

**描述**
- 从一段 Lua 代码启动后台线程
-【注意】code必须写死，不允许使用string.format等方式向里拼接动态参数，所有参数通过send传入，以防止命令注入

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|code|string|Lua 代码|必选|

**返回**
- 无

**异常**
- 加载代码或者创建线程失败，将抛异常

**示例**
```lua
local system_code = [[
    local vos = require 'utils.vos'
    local json = require 'cjson'
    lcoal worker = ...
    local cmd = json.decode(worker:recv())
    ret = vos.system_s(table.unpack(cmd))
    return ret
]]

worker:start(system_code)
```

---

## worker:start_module(module_name)

**描述**
- 从一个 Lua 模块启动后台线程

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|module_name|string|Lua 模块|必选|

**返回**
- 无

**异常**
- 若创建线程失败，将抛异常

**示例**
```lua
worker:start_module('bbb.worker')
```

---

## worker:stop()

**描述**
- 销毁消息队列并等待后台线程退出。该方法并不会强制终止后台线程，需要业务自行退出

**参数**
- 无

**返回**
- 无

**异常**
- 无

**示例**
```lua
worker:stop()
```

---

## worker:send(msg, block)

**描述**
- 发送消息给后台线程，block 为 true 时消息队列满会阻塞调用，否则队列满返回失败

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|msg|string|消息|必选|
|block|boolean|消息队列满时是否阻塞调用|必选|

**返回**
- 无

**异常**
- 若消息为空或者发送消息失败，将抛异常

**示例**
```lua
worker:send(usb_id, true)
```

---

## worker:join()

**描述**
- 阻塞等待后台线程退出

**参数**
- 无

**返回**
- 无

**异常**
- 无

**示例**
```lua
worker:join()
```

---

## worker:is_complete()

**描述**
- 判断后台线程是否退出

**参数**
- 无

**返回**
- 判断结果，类型为boolean

**异常**
- 无

**示例**
```lua
local result = worker:is_complete()
```

---

## worker:quit()

**描述**
- 终止后台线程

**参数**
- 无

**返回**
- 无

**异常**
- 无

**示例**
```lua
worker:quit()
```

---

## worker:get_global(name)

**描述**
从工作线程中获取全局变量的值

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|name|string|全局变量名|必选|

**返回**
- 无

**异常**
- 若工作线程处于 running 状态，将抛异常
- 若工作线程执行失败，将抛异常
- 若工作线程处于 stopped 状态，将抛异常
- 若 worker 的 Lua 栈中的空位少于 2 个，将抛异常
- 若获取全局变量值失败，将抛异常

**示例**
```lua
local result = worker:get_global('name')
```

---

# 后台线程对象服务端接口

```lua
1. worker:recv();                    -- 接收消息，没有消息将阻塞
2. worker:sleep(mill_sec);           -- 线程 sleep，单位毫秒
3. worker:is_running();              -- 后台线程是否在运行（调用 worker:stop 会置为 false）
4. worker:length();                  -- 线程队列长度
```

## worker:recv()

**描述**
- 接收消息，没有消息将阻塞

**参数**
- 无

**返回**
- 接受的消息

**异常**
- 若 l_push_message 出错（如消息格式无效），释放消息内存并通过 Lua_error 抛出异常

**示例**
```lua
local msg = worker:recv();
```

---

## worker:sleep(mill_sec)

**描述**
- 线程 sleep，单位毫秒

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|mill_sec|integer|线程睡眠毫秒数|必选|

**返回**
- 无

**异常**
- 无

**示例**
```lua
worker:sleep(500)
```

---

## worker:is_running()

**描述**
- 后台线程是否在运行（调用 worker:stop 会置为 false）

**参数**
- 无

**返回**
- 判断结果，类型为 boolean

**异常**
- 无

**示例**
```lua
local result = worker:is_running()
```

---

## worker:length()

**描述**
- 线程队列长度

**参数**
- 无
**返回**
- 队列长度，类型为 integer

**异常**
- 无

**示例**
```lua
local len = worker:length()
```