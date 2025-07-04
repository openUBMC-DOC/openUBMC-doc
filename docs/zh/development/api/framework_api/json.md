---
date: 2025/07/05
title: Lua Json库接口使用指南
---
---

# 简介
引入 JSON 库，通过调用 JSON 库底层接口用于处理 JSON 数据，根据业务需求提供简单易用的 Lua API 来解析生成、操作和序列化 JSON 数据。

由于 Lua 的 table 作为字典时无法保证元素的添加顺序，但是业务又存在需要顺序保持的场景，所以 Lua JSON API 又分为不支持顺序保持的 API 和支持顺序保持的 API，两套 API 不支持混用。

## 不支持顺序保持的 API
| 接口 | 功能描述 |
| ---- | ---- |
| encode(table) | 将 Lua 的 table 转换成 JSON 字符串 |
| decode(string) | 将 JSON 字符串转换成 Lua 的 table |
| encode_empty_table_as_object(boolean) | encode 时，默认将空 table 当成对象而不是空数组 |
| dump(table, string) | 将 lua 数据无格式 dump 到文件接口 |
| dump_pretty(table, string) | 将 lua 数据 dump 到文件接口，输出内容包括空格、换行 |

## 支持顺序保持的 API

| 接口 | 功能描述 |
| ---- | ---- |
| json_object_ordered_encode(json_object) | 将 json_object 转换成 JSON 字符串 |
| json_object_ordered_encode_pretty(json_object) | 将 json_object 转换成美化后的JSON字符串 |
| json_object_ordered_decode(string) | 将 JSON 字符串转换成 json_object |
| json_object_get_keys(json_object) | 获取 json_object 有序的 keys |
| json_object_is_equal(json_object, json_object) | 判断两个 json_object 是否相同 |
| json_object_to_table(json_object) | 将类型为 object 或 array 的 json_object 转为lua中的table，不保证顺序 |
| json_object_from_table(table) | 将 lua 中的 table 转换成 json_object，不保证顺序 |
| json_object_copy(json_object) | 对 json_object 进行深拷贝，返回新的 json_object |
| json_object_is_object(json_object) | 判断 json_object 的类型是否为 object 对象 |
| json_object_is_array(json_object) | 判断 json_array 的类型是否为 array 对象 |
| json_object_new_object() | 初始化一个 json_object，类型为 object 对象 |
| json_object_new_array() | 初始化一个 json_object，类型为 array 对象 |
| json_object_dump(json_object, string) | 提供 Json 对象无格式 dump 到文件接口 |
| json_object_dump_pretty(json_object, string) | 提供 Json 对象 dump 到文件接口，输出内容包括空格、换行 |
| to_raw(json_object, boolean) | 将 full userdata类型的 json_object 转为 lightuserdata类型，变更持有类型以减少 Lua 表的大小 |
| new_from_raw(userdata) | 和 to_raw 配套使用，将 to_raw 返回的 lightuserdata 类型转为 json_object 对象 |

# 加载方式
```lua
local json = require 'cjson'
```

# 接口详细说明

## `encode(table)`
**描述**
- 将 Lua 的 table 转换成 JSON 字符串

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|table|table|待转换的 table|必选|

**返回**
- 转换后的 JSON 字符串

**异常**
- 若转换失败，则抛异常

**示例**
```lua
local data = json.encode({ConfigData = {NTP = {Node = {Value = 'IPv6', Import = true}}}})
```

---

## `decode(string)`
**描述**
- 将 JSON 字符串转换成 Lua 的 table

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|string|string|待转换的 string|必选|

**返回**
- 转换后的 table

**异常**
- 若转换失败，则抛异常

**示例**
```lua
local json_s = '{"James":{"height":170, "weight":130}}'
local obj = json.decode(json_s)
```

---

## `encode_empty_table_as_object(boolean)`
**描述**
- encode 时，默认将空 table 当成对象而不是空数组

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|boolean|boolean|是否开启|必选|

**返回**
- 转换后的 JSON 字符串

**异常**
- 无

**示例**
```lua
local data1 = json.encode({})
lu.assertEquals(data1, '[]')
json.encode_empty_table_as_object(true)
local data2 = json.encode({})
lu.assertEquals(data2, '{}')
```

---

## `dump(table, string)`
**描述**
- 将 lua 数据无格式 dump 到文件接口

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|table|table|lua 数据|必选|
|string|string|文件路径|必选|

**返回**
- 若成功写入文件则返回 1，否则抛异常

**异常**
- 若打开文件失败，则抛异常
- 若数据转换失败，则抛异常
- 若转换后的数据写入文件失败，则抛异常

**示例**
```lua
local dump_file = '/test.json'
local json_s = '{"James":{"height":170, "weight":130}}'
local obj = json.decode(json_s)
lu.assertEquals(json.dump(obj, dump_file), 1)
```

---

## `dump_pretty(table, string)`
**描述**
- 将 lua 数据 dump 到文件接口，输出内容包括空格、换行 

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|table|table|lua 数据|必选|
|string|string|文件路径|必选|

**返回**
- 若成功写入文件则返回 1，否则抛异常

**异常**
- 若打开文件失败，则抛异常
- 若数据转换失败，则抛异常
- 若转换后的数据写入文件失败，则抛异常

**示例**
```lua
local dump_file = '/test.json'
local json_s = '{"James":{"height":170, "weight":130}}'
local obj = json.decode(json_s)
lu.assertEquals(json.dump_pretty(obj, dump_file), 1)
```

---

## `json_object_ordered_encode(json_object)`
**描述**
- 将 json_object 转换成 JSON 字符串

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|json_object|full userdata|待转换的 json_object|必选|

**返回**
- JSON 字符串

**异常**
- 若转换失败，则抛异常

**示例**
```lua
local json_s = '{"James":{"height":170, "weight":130}}'
local obj = json.json_object_ordered_decode(json_s)
lu.assertEquals(json.json_object_ordered_encode(obj), json_s)
```

---

## `json_object_ordered_encode_pretty(json_object)`
**描述**
- 将 json_object 转换成美化后的 JSON 字符串

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|json_object|full userdata|待转换的 json_object|必选|

**返回**
- JSON 字符串

**异常**
- 若转换失败，则抛异常

**示例**
```lua
local json_s = '{"James":{"height":170, "weight":130}}'
local obj = json.json_object_ordered_decode(json_s)
local pretty_s = json.json_object_ordered_encode_pretty(obj)
```

---

## `json_object_ordered_decode(string)`
**描述**
- 将 JSON 字符串转换成 json_object

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|string|string|JSON 字符串|必选|

**返回**
- json_object

**异常**
- 若转换失败，则抛异常

**示例**
```lua
local json_s = '{"James":{"height":170, "weight":130}}'
local obj = json.json_object_ordered_decode(json_s)
```

---

## `json_object_get_keys(json_object)`
**描述**
- 获取 json_object 有序的 keys

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|json_object|full userdata|json_object|必选|

**返回**
- key names 数组

**异常**
- 若获取key失败，则抛异常

**示例**
```lua
local json_s = '{"James":{"height":170, "weight":130},'..
                '"Thomas":{"height":180, "weight":145},'..
                '"David":{"height":165, "weight":120}}'
local obj = json.json_object_ordered_decode(json_s)
local expected_keys = {'James', 'Thomas', 'David'}
local keys = json.json_object_get_keys(obj)
for i, k in ipairs(keys) do
    lu.assertEquals(k, expected_keys[i])
end
```

---

## `json_object_is_equal(json_object_1, json_object_2)`
**描述**
- 判断两个 json_object 是否相同

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|json_object_1|full userdata|待匹配json_object 1|必选|
|json_object_2|full userdata|待匹配json_object 2|必选|

**返回**
- 判断结果，类型为 boolean

**异常**
- 若获取json引用失败，则抛异常

**示例**
```lua
local json_s = '{"James":{"height":170, "weight":130},'..
                '"Thomas":{"height":180, "weight":145},'..
                '"David":{"height":165, "weight":120}}'
local obj1 = json.json_object_ordered_decode(json_s)
local obj2 = json.json_object_copy(obj1)
lu.assertIsTrue(json.json_object_is_equal(obj1, obj2))
obj1.James.height = 170.2
lu.assertIsFalse(json.json_object_is_equal(obj1, obj2))
```

---

## `json_object_to_table(json_object)`
**描述**
- 将类型为 object 或 array 的 json_object 转为lua中的table，不保证顺序

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|json_object|full userdata|json_object|必选|

**返回**
- 转换得到的 table

**异常**
- 若获取json引用失败，则抛异常
- 若转换失败，则抛异常

**示例**
```lua
local json_s = '{"David":{"height":165, "weight":120, "friends":["James", "Thomas"]}}'
local obj = json.json_object_ordered_decode(json_s)
local friends = json.json_object_to_table(obj.David.friends)
local expected_friends = {'James', 'David'}
lu.assertEquals(friends, expected_friends)
```

---

## `json_object_copy(json_object)`
**描述**
- 对 json_object 进行深拷贝，返回新的 json_object

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|json_object|full userdata|json_object|必选|

**返回**
- 深拷贝得到的新的 json_object

**异常**
- 若获取json引用失败，则抛异常
- 若拷贝失败，则抛异常

**示例**
```lua
local json_s = '{"James":{"height":170, "weight":130},'..
                '"Thomas":{"height":180, "weight":145},'..
                '"David":{"height":165, "weight":120}}'
local obj1 = json.json_object_ordered_decode(json_s)
local obj2 = json.json_object_copy(obj1)
lu.assertIsTrue(json.json_object_is_equal(obj1, obj2))
obj1.James.height = 170.2
lu.assertIsFalse(json.json_object_is_equal(obj1, obj2))

lu.assertEquals(json.json_object_copy(obj1.James.weight), obj1.James.weight)
```

---

## `json_object_is_object(json_object)`
**描述**
- 判断 json_object 的类型是否为 object 对象

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|json_object|full userdata|json_object|必选|

**返回**
- 判断结果，类型为 boolean

**异常**
- 若获取json引用失败，则抛异常

**示例**
```lua
local json_s = '{"David":{"height":165, "weight":120, "friends":["James", "Thomas"]}}'
local obj = json.json_object_ordered_decode(json_s)
lu.assertIsTrue(json.json_object_is_object(obj.David))
lu.assertIsFalse(json.json_object_is_object(obj.David.height))
```

---

## `json_object_is_array(json_object)`
**描述**
- 判断 json_array 的类型是否为 array 对象

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|json_object|full userdata|json_object|必选|

**返回**
- 判断结果，类型为 boolean

**异常**
- 若获取json引用失败，则抛异常

**示例**
```lua
local json_s = '{"David":{"height":165, "weight":120, "friends":["James", "Thomas"]}}'
local obj = json.json_object_ordered_decode(json_s)
lu.assertIsTrue(json.json_object_is_array(obj.David.friends))
```

---

## `json_object_new_object()`
**描述**
- 初始化一个 json_object，类型为 object 对象

**参数**
- 无

**返回**
- json_object, 类型为 object 对象

**异常**
- 若创建 object 对象失败，则抛异常

**示例**
```lua
local obj = json.json_object_new_object()
lu.assertIsTrue(json.json_object_is_object(obj))
```

---

## `json_object_new_array()`
**描述**
- 初始化一个 json_object，类型为 array 对象

**参数**
- 无

**返回**
- json_object, 类型为 array 对象

**异常**
- 若创建 array 对象失败，则抛异常

**示例**
```lua
local obj = json.json_object_new_array()
lu.assertIsTrue(json.json_object_is_array(obj))
```

---

## `json_object_dump(json_object, string)`
**描述**
- 提供 Json 对象无格式 dump 到文件接口

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|json_object|full userdata|json_object|必选|
|string|string|文件路径|必选|

**返回**
- 若成功写入文件则返回 1，否则抛异常

**异常**
- 若增加引用计数失败，则抛异常
- 若打开文件失败，则抛异常
- 若数据转换失败，则抛异常
- 若转换后的数据写入文件失败，则抛异常

**示例**
```lua
local json_s = '{"David":{"height":165, "weight":120, "friends":["James", "Thomas"]}}'
local obj = json.json_object_ordered_decode(json_s)
lu.assertErrorMsgContains('dump error: open file / failed', function()
    json.json_object_dump(obj, '/')
end)
lu.assertErrorMsgContains('dump error: check realpath', function()
    json.json_object_dump(obj, dump_path)
end)
lu.assertEquals(json.json_object_dump(obj, dump_file), 1)
```

---

## `json_object_dump_pretty(json_object, string)`
**描述**
- 提供 Json 对象无格式 dump 到文件接口，输出内容包括空格、换行

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|json_object|full userdata|json_object|必选|
|string|string|文件路径|必选|

**返回**
- 若成功写入文件则返回 1，否则抛异常

**异常**
- 若增加引用计数失败，则抛异常
- 若打开文件失败，则抛异常
- 若数据转换失败，则抛异常
- 若转换后的数据写入文件失败，则抛异常

**示例**
```lua
local json_s = '{"David":{"height":165, "weight":120, "friends":["James", "Thomas"]}}'
local obj = json.json_object_ordered_decode(json_s)
lu.assertEquals(json.json_object_dump(obj, dump_file), 1)
lu.assertEquals(readfile(dump_file), json_s)
lu.assertEquals(json.json_object_dump_pretty(obj, dump_file), 1)
lu.assertEquals(readfile(dump_file), json.json_object_ordered_encode_pretty(obj))
```

---

## `to_raw(json_object, boolean)`
**描述**
- 将 full userdata类型的 json_object 转为 lightuserdata类型，变更持有类型以减少 Lua 表的大小

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|json_object|full userdata|json_object|必选|
|boolean|boolean|是否需要添加引用计数|可选|

**返回**
- 转换后的 lightuserdata 类型数据

**异常**
- 若获取json引用失败，则抛异常

**示例**
```lua
obj = json.to_raw(obj, true)
```

---

## `new_from_raw(userdata)`
**描述**
- 和 to_raw 配套使用，将 to_raw 返回的 lightuserdata 类型转为 json_object 对象

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|userdata|lightuserdata|待转换的 lightuserdata 类型数据|可选|

**返回**
- 转换后的 full userdata 类型 json_object 对象

**异常**
- 无

**示例**
```lua
obj = json.new_from_raw(obj)
```

# 对json_object的操作

*json_object的类型是full userdata，可以对它进行读取、添加、修改和删除操作*

- 读取
```
# 读取json_object的key对应的值，存到variable中
local <variable> = <json_object>.<key>
```
注意
```
如果key不存在于json_object中，返回nil
如果key存在于json_object中，但是值是null，则返回cjson.null
```

- 添加
```
# 向variable指向的json_object中添加一个键值对，键为key，值为value
<variable>.<key> = <value>
# 值可以是json_object
<variable>.<key> = cjson.json_object_new_object()
```

- 修改
```
# 修改variable指向的json_object中的key值为value
<variable>.<key> = <value>
# 修改variable指向的json_object中的key值为null
<variable>.<key> = cjson.null
```

- 删除
```
# 修改variable指向的json_object中键为key的键值对
<variable>.<key> = nil
```

- 遍历
```lua
for k, v in pairs(obj) do
    print(k)
    print(v)
```

- 获取长度
```
local len = #<json_object>
```