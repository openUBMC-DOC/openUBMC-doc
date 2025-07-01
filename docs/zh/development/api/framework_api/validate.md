---
date: 2025/07/01
title: validate 库
---
---

# 简介
validate 库主要用于数据校验，包括校验字符串和数字范围、数据类型、是否正则匹配等

# 加载方式
```lua
local validate = require 'mc.validate'
```

# 接口说明

## `Enum(name, val, enum_name, enum_type, errs, need_convert)`

**描述**
- 用于校验数据是否在枚举范围内

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|name|string|被校验的数据名称，在错误消息中作为引用|必选|
|val|无明确限制|被校验的数据值|必选|
|enum_name|string|待匹配枚举值表名|必选|
|enum_type|table|枚举值列表|必选|
|errs|table|错误列表，在错误消息中使用|必选|
|need_convert|boolean|是否需要进行数据转换（对表进行 json.encode 处理或将数字转化为字符串）|必选|

**返回**
- 若校验成功则直接返回，否则将抛异常

**异常**
- 若 name 为 nil 将抛异常
- 若数据不在枚举范围内将抛异常

**示例**
```lua
local validate = require 'mc.validate'
validate.Enum(prefix .. 'Action', self.Action, '', {'suspend', 'resume'}, errs, need_convert)
```

---

## `lens(name, val, min, max, errs, need_convert)`

**描述**
- 用于校验字符串长度是否在范围内

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|name|string|被校验的数据名称，在错误消息中作为引用|必选|
|val|string|被校验的字符串|必选|
|min|integer|字符串长度下限|必选|
|max|integer|字符串长度上限|必选|
|errs|table|错误列表，在错误消息中使用|必选|
|need_convert|boolean|是否需要进行数据转换（对表进行 json.encode 处理或将数字转化为字符串）|必选|

**返回**
- 校验结果，类型为 boolean

**异常**
- 若 val 类型不为 string 将抛异常
- 若字符串长度不在范围内将抛异常

**示例**
```lua
local validate = require 'mc.validate'
validate.lens(prefix .. 'FilePath', self.FilePath, 1, 2048, errs)
```

---

## `len_or_none(name, val, min, max, errs, need_convert)`

**描述**
- 用于校验字符串长度是否在范围内，若val为nil则默认校验成功

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|name|string|被校验的数据名称，在错误消息中作为引用|必选|
|val|string|被校验的字符串|必选|
|min|integer|字符串长度下限|必选|
|max|integer|字符串长度上限|必选|
|errs|table|错误列表，在错误消息中使用|必选|
|need_convert|boolean|是否需要进行数据转换（对表进行 json.encode 处理或将数字转化为字符串）|必选|

**返回**
- 校验结果，类型为 boolean。若 val 为 nil 则默认校验成功

**异常**
- 若 val 类型不为 nil 且不为 string 将抛异常
- 若字符串长度不在范围内将抛异常

**示例**
```lua
local validate = require 'mc.validate'
validate.len_or_none(prefix .. 'FilePath', self.FilePath, 1, 2048, errs)
```

---

## `ranges(name, val, min, max, errs, need_convert)`

**描述**
- 用于校验数字是否在范围内

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|name|string|被校验的数据名称，在错误消息中作为引用|必选|
|val|number|被校验的数字|必选|
|min|integer|数值下限|必选|
|max|integer|数值上限|必选|
|errs|table|错误列表，在错误消息中使用|必选|
|need_convert|boolean|是否需要进行数据转换（对表进行 json.encode 处理或将数字转化为字符串）|必选|

**返回**
- 校验结果，类型为 boolean

**异常**
- 若 val 类型不为 number 将抛异常
- 若被校验的数字不在范围内将抛异常

**示例**
```lua
local validate = require 'mc.validate'
validate.ranges(prefix .. 'ValidateTime', self.ValidateTime, 100, 5000, errs, need_convert)
```

---

## `range_or_none(name, val, min, max, errs, need_convert)`

**描述**
- 用于校验数字是否在范围内，若 val 为 nil 则默认校验成功

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|name|string|被校验的数据名称，在错误消息中作为引用|必选|
|val|number|被校验的数字|必选|
|min|integer|数值下限|必选|
|max|integer|数值上限|必选|
|errs|table|错误列表，在错误消息中使用|必选|
|need_convert|boolean|是否需要进行数据转换（对表进行 json.encode 处理或将数字转化为字符串）|必选|

**返回**
- 校验结果，类型为 boolean，若 val 为 nil 则默认校验成功

**异常**
- 若 val 类型不为 nil 且不为 number 将抛异常
- 若被校验的数字不在范围内将抛异常

**示例**
```lua
local validate = require 'mc.validate'
validate.range_or_none(prefix .. 'ValidateTime', self.ValidateTime, 100, 5000, errs, need_convert)
```

---

## `regex(name, val, rx, errs, need_convert)`

**描述**
- 用于校验字符串是否与正则表达式匹配

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|name|string|被校验的数据名称，在错误消息中作为引用|必选|
|val|string|被校验的字符串|必选|
|rx|string|正则表达式|必选|
|errs|table|错误列表，在错误消息中使用|必选|
|need_convert|boolean|是否需要进行数据转换（对表进行 json.encode 处理或将数字转化为字符串）|必选|

**返回**
- 校验结果，类型为 boolean

**异常**
- 若字符串与正则表达式不匹配将抛异常

**示例**
```lua
local validate = require 'mc.validate'
validate.regex(prefix .. 'Medium', self.Medium, [=[^(Air|Liquid)$]=], errs)
```

---

## `regex_or_none(name, val, rx, errs, need_convert)`

**描述**
- 用于校验字符串是否与正则表达式匹配，nil值默认校验成功

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|name|string|被校验的数据名称，在错误消息中作为引用|必选|
|val|string|被校验的字符串|必选|
|rx|string|正则表达式|必选|
|errs|table|错误列表，在错误消息中使用|必选|
|need_convert|boolean|是否需要进行数据转换（对表进行 json.encode 处理或将数字转化为字符串）|必选|

**返回**
- 校验结果，类型为 boolean

**异常**
- 若字符串与正则表达式不匹配将抛异常

**示例**
```lua
local validate = require 'mc.validate'
validate.regex_or_none(prefix .. 'Medium', self.Medium, [=[^(Air|Liquid)$]=], errs)
```

---

## `Json(val)`

**描述**
- 用于解析Json字符串

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|val|string|待解析字符串|必选|

**返回**
- 若字符串解析成功，则返回解析得到的 Lua 表

**异常**
- 若字符串解析失败（字符串不符合json格式），则抛异常

**示例**
```lua
local validate = require 'mc.validate'
validate.Json('{"a":1}')
```

---

## `CheckUnknowProperty(input_property, proto_property, errs, need_convert)`

**描述**
- 校验输入属性的合法性

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|input_property|table|待检测的输入属性表|必选|
|proto_property|table|协议允许的属性白名单|必选|
|errs|table|错误列表，在错误消息中使用|必选|
|need_convert|boolean|是否需要进行数据转换（对表进行 json.encode 处理或将数字转化为字符串）|必选|

**返回**
- 无

**异常**
- 属性校验失败，则抛异常

**示例**
```lua
local validate = require 'mc.validate'
validate.CheckUnknowProperty(self, THealth.proto_property, errs, need_convert)
```

---

## `Required(name, val, type_str, readonly, errs, need_convert)`

**描述**
- 用于校验数据类型

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|name|string|被校验的数据名称，在错误消息中作为引用|必选|
|val|无明确限制|被校验的数据值|必选|
|type_str|string|需匹配的数据类型|必选|
|readonly|boolean|是否只读|必选|
|errs|table|错误列表，在错误消息中使用|必选|
|need_convert|boolean|是否需要进行数据转换（对表进行 json.encode 处理或将数字转化为字符串）|必选|

**返回**
- 无

**异常**
- 若 val 为 nil 或校验数据类型失败，则抛异常

**示例**
```lua
local validate = require 'mc.validate'
validate.Required(prefix .. 'p5', self.p5, 'string', false, errs)
```

---

## `Optional(name, val, type_str, readonly, errs, need_convert)`

**描述**
- 用于校验数据类型，nil值默认校验成功

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|name|string|被校验的数据名称，在错误消息中作为引用|必选|
|val|无明确限制|被校验的数据值|必选|
|type_str|string|需匹配的数据类型|必选|
|readonly|boolean|是否只读|必选|
|errs|table|错误列表，在错误消息中使用|必选|
|need_convert|boolean|是否需要进行数据转换（对表进行 json.encode 处理或将数字转化为字符串）|必选|

**返回**
- 无

**异常**
- 若校验数据类型失败，则抛异常

**示例**
```lua
local validate = require 'mc.validate'
validate.Optional(prefix .. 'WriteTmout', self.WriteTmout, 'uint32', false, errs, need_convert)
```

---

## `RequiredArray(name, val, type_str, readonly, errs, need_convert)`

**描述**
- 用于校验数组中元素的数据类型

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|name|string|被校验的数据名称，在错误消息中作为引用|必选|
|val|table 或 string|被校验的数据值|必选|
|type_str|string|需匹配的数据类型|必选|
|readonly|boolean|是否只读|必选|
|errs|table|错误列表，在错误消息中使用|必选|
|need_convert|boolean|是否需要进行数据转换（对表进行 json.encode 处理或将数字转化为字符串）|必选|

**返回**
- 若 val 为 string 类型且 type_str 为 'uint8'，则直接返回
- 若校验成功，直接返回

**异常**
- 若val为空，则抛异常
- 若不符合“val 为 string 类型且 type_str 为 'uint8'”的情况，且 val 类型不为table，则抛异常
- 若数据类型校验事变，则抛异常

**示例**
```lua
local validate = require 'mc.validate'
validate.RequiredArray(prefix .. 'ConsoleRandom', self.ConsoleRandom, 'uint8', false, errs)
```

---

## `OptionalArray(name, val, type_str, readonly, errs, need_convert)`

**描述**
- 用于校验数组中元素的数据类型，若 val 为 nil 默认校验成功

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|name|string|被校验的数据名称，在错误消息中作为引用|必选|
|val|table 或 string|被校验的数据值|必选|
|type_str|string|需匹配的数据类型|必选|
|readonly|boolean|是否只读|必选|
|errs|table|错误列表，在错误消息中使用|必选|
|need_convert|boolean|是否需要进行数据转换（对表进行 json.encode 处理或将数字转化为字符串）|必选|

**返回**
- val 为 nil 默认校验成功，直接返回
- 若 val 为 string 类型且 type_str 为 'uint8'，则直接返回
- 若校验成功，直接返回

**异常**
- 若不符合“val 为 string 类型且 type_str 为 'uint8'”的情况，且 val 类型不为table，则抛异常
- 若数据类型校验事变，则抛异常

**示例**

```lua
local validate = require 'mc.validate'
validate.OptionalArray(prefix .. 'InData', self.InData, 'uint8', false, errs, need_convert)
```