---
date: 2025/06/27
title: utils 工具库介绍
---
---

## 1. 功能简介
提供常用的公共方法

## 2. 关键特性
包含文件操作（删除/移动/压缩/解压/拷贝）、进程和线程相关操作、获取时间、正则表达式匹配等方法的封装，详见第三章节

## 3. 对外接口

### to_hex

**描述**
字符串转化为空格分割的十六进制序列

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|data|string|待转化的字符串|必选|

**返回**
- 空格分割的十六进制序列，类型为string

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
local t1 = '\x61\x70\x70\x6C\x65\x62\x61\x6E\x61\x6E\x61\x63\x61\x74\x64\x6F\x67'
local res = '61 70 70 6C 65 62 61 6E 61 6E 61 63 61 74 64 6F \n67 '
lu.assertEquals.(utils.to_hex(t1), res)
```

### calc_checksum

**描述**
计算校验和

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|data|string|待计算校验和的字符串|必选|

**返回**
- 校验和，类型为integer

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
local data = '\x01\x02\x03'
lu.assertEquals(utils.calc_ckecksum(data), 250) -- 校验和
```

### split

**描述**
字符串分割

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|data|string|待分割的字符串|必选|

**返回**
- 字符串表

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
local data = 'apple:banana:cat'
local res = {'apple', 'banana', 'cat'}
lu.assertEquals(utils.split(data, ':'), res)
lu.assertEquals(utils.split("aaaa", '\n'), {"aaaa"})
lu.assertEquals(utils.split("", '\n'), nil)
```

### remove_file

**描述**
删除文件

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|path|string|待删除文件路径|必选|

**返回**
- 无

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
utils.remove_file(path)
```

### move_file

**描述**
移动文件

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|from|string|初始文件路径|必选|
|to|string|移动后文件路径|必选|

**返回**
- 无

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
utils.move_file(from, to)
```

### tar_zip

**描述**
压缩文件

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|sourcedir|string|源文件所在目录|必选|
|sourcefile|string|待压缩文件名|必选|
|destfile|string|压缩后文件名|必选|

**返回**
- 无

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
utils.tar_zip(sourcedir, sourcefile, destfile)
```

### tar_unzip

**描述**
解压文件

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|sourcefile|string|待解压文件路径|必选|
|destdir|string|解压目标目录|必选|

**返回**
- 无

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
utils.tar_unzip(sourcefile, destdir)
```

### __is_valid_unzip_file_path

**描述**
判断解压文件路径是否有效

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|file_path|string|解压文件路径|必选|

**返回**
- 判断结果，类型为boolean

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
utils.__is_valid_unzip_file_path(file_path)
```

### before_unzip_check

**描述**
防zip炸弹检查，实现如下：
列出详细的解压后的文件大小和文件名，并做如下校验
1.解压后文件总大小判断小于 `toobig_size`
2.解压后文件总数量判断小于 `toomany_num`
3.文件路径的合法性校验

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|sourcefile|string|待解压文件路径|必选|
|toobig_size|number|文件总大小上限|必选|
|toomany_num|integer|文件总数量上限|必选|

**返回**
- 判断结果，类型为boolean

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
local is_ok = utils.before_unzip_check(sourcefile, toobig_size, toomany_num)
```

### secure_tar_unzip

**描述**
安全解压文件，用于解压gzip、bzip2格式的压缩包，解压文件数量和大小的限制由业务进行输入约束

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|sourcefile|string|待解压文件路径|必选|
|destdir|string|解压目标目录|必选|
|toobig_size|number|解压后文件总大小上限|必选|
|toomany_num|integer|解压后文件总数量上限|必选|

**返回**
- 解压成功返回 true，失败返回 false

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
utils.secure_tar_unzip(sourcefile, destdir, toobig_size, toomany_num)
```

### unzip_s

**描述**
安全解压文件，用于解压zip格式的压缩包，解压文件数量和大小的限制由业务进行输入约束

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|sourcefile|string|待解压文件路径|必选|
|destdir|string|解压目标目录|必选|
|toobig_size|number|解压后文件总大小上限|必选|
|toomany_num|integer|解压后文件总数量上限|必选|

**返回**
- 解压成功返回 true，失败返回 false

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
local is_ok = utils.unzip_s(sourcefile, destdir, toobig_size, toomany_num)
```

### copy_file

**描述**
拷贝文件

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|src|string|源文件路径|必选|
|dest|string|拷贝文件路径|必选|

**返回**
- 拷贝成功返回 true，失败返回 false

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
local is_ok = utils.copy_file(src, dest)
```

### chmod

**描述**
修改文件权限

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|path|string|文件路径|必选|
|fd_mode|integer|文件权限|必选|

**返回**
- 成功时返回0，失败时返回-1

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
utils.chmod(path, fd_mode)
```

### mkdir

**描述**
创建目录

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|path|string|目录路径|必选|
|fd_mode|integer|目录权限|必选|

**返回**
- 成功时返回0，失败时返回-1

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
utils.mkdir(path, fd_mode)
```

### mkdir_with_parents

**描述**
创建目录，如果父目录不存在，则同时创建父目录

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|path|string|目录路径|必选|
|fd_mode|integer|目录权限|必选|

**返回**
- 成功时返回0，失败时返回-1

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
utils.mkdir_with_parents(path, fd_mode)
```

### chown

**描述**
压缩文件修改文件属主

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|file|string|文件路径|必选|
|owner|integer|用户ID|必选|
|group|integer|组ID|必选|

**返回**
- 成功时返回0，失败时返回-1

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
utils.chown(file, owner, group)
```

### realpath

**描述**
将路径转化为绝对路径

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|filepath|string|文件路径|必选|

**返回**
- 成功时返回转化后的路径，失败时抛异常

**异常**
转化失败时，使用luaL_error抛异常，报错提示为"realpath failed"

**示例**
```lua
local utils = require 'mc.utils'
local ok, real_path = pcall(utils.realpath, filepath)
```

### FileLock

**描述**
文件锁，详见flock方法说明

**参数**
|参数|类型|描述|
|-|-|-|
|file|string|文件路径|

**示例**
```lua
local utils = require 'mc.utils'
-- 共享锁
local lock = utils.FileLock.shared(file)
-- 互斥锁
local lock = utils.FileLock.exclusive(file)
-- 解锁
lock:close()
```

### get_first_nonzero_pos

**描述**
获取一个32位无符号整数中第一个非零位的位置

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|mask|integer|32位无符号整数|必选|

**返回**
- 最低有效位第一个非零位的位置，从0开始计数

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
local pos = utils.get_first_nonzero_pos(0xff00)
lu.assertEquals(pos, 8) 
```

### set_value_with_mask

**描述**
将一个32位无符号整数中指定掩码位置的值设置为另一个32位无符号整数

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|mask|integer|掩码|必选|
|src_data|integer|原始数据值|必选|
|set_data|integer|用于设置的数据，需要对齐到掩码的有效位|必选|

**返回**
- 基于掩码修改目标数据的特定位后得到的新数据

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
local mask_data = utils.set_value_with_mask(0xff00, 0x3456, 0x22)
lu.assertEquals(mask_data, 0x2256)
```

### get_value_with_mask

**描述**
获取一个32位无符号整数中指定掩码位置的值

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|mask|integer|掩码|必选|
|src_data|integer|原始数据值|必选|

**返回**
- 原始数据中指定掩码位置的值

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
local mask_data = utils.get_value_with_mask(0xff00, 0x2200)
lu.assertEquals(mask_data, 0x22)
```

### bus_mask

**描述**
将字符串中的某些位根据指定的掩码提取出来，并将结果作为一个新发字符串返回

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|data|string|字符串|必选|
|len|integer|数据长度（字节数）|必选|
|mask|integer|掩码|必选|

**返回**
- 新发字符串

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
local mask_data = utils.bus_mask('\x01\x02\x03\x04', 4, 0x1234)
lu.assertEquals(string.unpack('I4', mask_data), 0x9000000)
```

### usleep

**描述**
使用C语言的 `usleep` 函数来实现让当前线程休眠指定的微秒数

**参数**
无

**返回**
- 成功时返回0，失败时返回-1

**异常**
无

**示例**
```lua
-- 以休眠 100000 微秒为例
local utils = require 'mc.utils'
utils.usleep(100000)
```
参数类型为integer

### msleep

**描述**
让当前线程休眠指定毫秒

**参数**
无

**返回**
- 成功时返回0，失败时返回-1

**异常**
无

**示例**
```lua
-- 以休眠 100 毫秒为例
local utils = require 'mc.utils'
utils.sleep(100)
```
参数类型为integer

### decode_xml

**描述**
解析xml数据放入表中

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|str|string|xml数据|必选|

**返回**
- 解析得到的表

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
utils.decode_xml(s)
```

### time_ms

**描述**
获取系统启动时间

**参数**
无

**返回**
- 系统启动时间，单位为毫秒，类型为integer

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
local st = utils.time_ms()
```

### binary_to_dbus_type

**描述**
将二进制数据转化为dbus类型

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|data|string|二进制字符串|必选|
|t|string|dbus类型字符，如'y'、'n'、'i'等|必选|

**返回**
- 转化后的dbus类型数据，类型与参数t对应

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
local value = 20
local bin = utils.dbus_value_to_binary(value, 'u')
local data = utils.binary_to_dbus_type(bin, 'u')
lu.assertEquals(data, value)
```

### dbus_value_to_binary

**描述**
将dbus类型转化为二进制数据

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|value|lua值，与参数t对应|dbus类型数据，可能是数字、布尔、字符串等|必选|
|t|string|dbus类型字符，如'y'、'n'、'i'等|必选|

**返回**
- 转化后的dbus类型数据，类型与参数t对应

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
local value = 20
local bin = utils.dbus_value_to_binary(value, 'u')
local data = utils.binary_to_dbus_type(bin, 'u')
lu.assertEquals(data, value)
```

### rsyslog_reload_config

**描述**
重新加载rsyslog配置文件

**参数**
无

**返回**
无

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
utils.rsyslog_reload_config()
```

### get_table_node

**描述**
`get_table_node(tb, index, ...)`
从表中取数据，中途遇到节点为nil则直接返回nil

**参数**

|参数|类型|描述|是否必选|
|-|-|-|-|
|tb|table|待取数据的表|必选|
|index|table键，可以为字符串、数字等|数据索引，若有多个索引，将逐层访问嵌套表中的字段|必选|

**返回**
- 根据索引返回表中数据，例如get_table_node(tb, index1, index2)正常返回tb[index1][index2]，若无该节点则返回nil

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
local data = {'a', 'b', 'c', 'd'}
lu.assertEquals(utils.get_table_node(data, 1), 'a')
lu.assertEquals(utils.get_table_node(data, 5), nil)
```

### add_table_node

**描述**
`add_table_node(tb, object, index, ...)`
往表里添加数据，遇到父节点为nil则创建父节点

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|tb|table|待添加数据的表|必选|
|object|可以为字符串、数字等|添加的数据|必选|
|index|table键，可以为字符串、数字等|数据索引，若有多个索引，将逐层访问嵌套表中的字段|必选|

**返回**
无

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
local data = {'a', 'b', 'c', 'd'}
local res = {'a', 'e', 'c', 'd'}
utils.add_table_node(data, 'e', 2)
lu.assertEquals(data, res)
```

### remove_table_node

**描述**
`remove_table_node(tb, index, ...)`
从表里删除数据，中途遇到节点为nil则提前返回

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|tb|table|待删除数据的表|必选|
|index|table键，可以为字符串、数字等|数据索引，若有多个索引，将逐层访问嵌套表中的字段|必选|

**返回**
- 被删除节点的数据

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
local data = {'a', 'b', 'c', 'd'}
local res = {'a', [3] = 'c', [4] = 'd'}
lu.assertEquals(utils.remove_table_node(data, 2), 'b')
lu.assertEquals(data, res)
```

### merge_array

**描述**
合并数组

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|a|table|待合并数组1|必选|
|b|table|待合并数组2|必选|

**返回**
- 合并后的数组

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
local a = {1, 2, 3}
local b = {4, 5}
lu.assertEquals(utils.merge_array(a, b), {1, 2, 3, 4, 5})
```

### merge_table

**描述**
合并表

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|a|table|待合并表1|必选|
|b|table|待合并表2|必选|

**返回**
- 合并后的表

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
local a = {"k1" = "v1", "k2" = "v2"}
local b = {"k3" = "v3"}
lu.assertEquals(utils.merge_table(a, b), {"k1" = "v1", "k2" = "v2", "k3" = "v3"})
```

### array_contains

**描述**
判断数组中是否包含元素

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|array|table|数组|必选|
|element|数字、字符串等Lua类型|元素|必选|

**返回**
- 判断结果，类型为boolean

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
local data = {1, 2, 3, 4, 5}
lu.assertEquals(utils.array_contains(data, 5), true)
lu.assertEquals(utils.array_contains(data, 6), false)
```

### date_format

**描述**
格式化日期，能够将整数或字符串时间戳转换为可读的日期时间字符串

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|src_data|string 或者 integer|时间戳|必选|
|format|string|日期格式字符串|必选|
|zone_exist|boolean|是否附加时区字符串|必选|

**返回**
- 日期时间字符串

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
local time = utils.date_format(Timestamp, '%Y-%m-%d %H:%M:%S', false)
```

### get_timestamp

**描述**
根据日期获取时间戳

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|year|integer|年|必选|
|month|integer|月|必选|
|day|integer|日|必选|
|hour|integer|时|必选|
|minute|integer|分|必选|
|second|integer|秒|必选|

**返回**
- 时间戳，类型为integer

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
utils.get_timestamp(year, month, day, hour, minute, second)
```

### sched_yield

**描述**
使当前线程放弃CPU的使用权，以便其它线程有机会执行。通过调用该函数，可以实现线程主动让出CPU的操作，以提高系统的并发性能

**参数**
无

**返回**
无

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
utils.sched_yield()
```

### time

**描述**
获取当前系统时间

**参数**
无

**返回**
- 当前系统时间，类型为包含"tv_sec"和"tv_nsec"两个键的表

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
local current_time = utils.time()
```

### ByteTablesToString

**描述**
将多个Lua表中的字节数据转换为一个字符串

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|table|table|Lua表，数量可以为多个|必选|

**返回**
- 转换后的字符串

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
local str = utils.ByteTablesToString(table1, table2)
```

### feof

**描述**
判断一个文件是否到达文件末尾

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|file|文件句柄|待判断文件|必选|

**返回**
- 判断结果，类型为boolean

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
local is_eof = utils.feof(file)
```

### flock

**描述**
文件锁定。接受一个文件句柄作为参数，并根据传入的参数来执行不同的文件锁定操作。使用 `luaL_checkoption` 函数来检查传入的第二个参数，并根据参数值选择不同的锁定操作。参数值可以是 `shared`、`unlock` 或 `exclusive` ，分别对应共享锁、解锁和独占锁。如果传入了第三个参数且其值为真，则表示非阻塞锁定

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|file|文件句柄|文件|必选|
|operation|string|操作类型，可以是`shared`、`unlock` 或 `exclusive`|必选|
|is_blocking|boolean|是否非阻塞锁定|可选|

**返回**
无

**异常**
若接受到无效的文件句柄，将抛异常，报错提示为 "file handle is closed"

**示例**
```lua
-- 以两个参数的情况为例
local utils = require 'mc.utils'
local ok = pcall(utils.flock, file, 'shared')
```

### convert_number

**描述**
将数字从一种类型转换为另一种类型

**参数**
|参数|类型及描述|是否必选|
|-|-|-|
|original_type|string|原始类型，若原始类型为 number，则该参数应为'd'|必选|
|original_value|类型与original_type对应|原始值|必选|
|converted_type|string|转换后的类型，若转换后的类型为 number，则该参数应为'd'，若转换后的类型为integer，该参数需为 'y'、'n'、'q'、'i'、'u'、'x'、't'中的一种，若转换后的类型为string，该参数为's'，若转换后的类型为boolean，该参数为'b'；|

**返回**
- 转换后的值，类型与converted_type相对应

**异常**
无

**示例**
```lua
local utils = require 'mc.utils'
local num = utils.convert_number(original_type, original_value, converted_type)
```

### getcwd

**描述**
获取当前工作目录的路径。它使用了C语言的getcwd函数来获取当前工作目录，并将结果以字符串的形式压入栈中返回

**参数**
无

**返回**
- 工作目录字符串

**异常**
无

**示例**
```lua
local utils_core = require 'utils.core'
local data_dir = utils_core.getcwd()
```

### chdir

**描述**
改变当前工作目录。使用C语言的chdir函数来改变当前工作目录。如果chdir函数返回非零值，表示目录切换失败，函数会抛出一个lua错误，错误信息包含了具体的错误描述和错误码。

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|dir|string|切换到的工作目录|必选|

**返回**
无

**异常**
若切换失败，将抛异常

**示例**
```lua
local utils_core = require 'utils.core'
local ok = pcall(utils_core.chdir, dir)
```

### stat

**描述**
获取指定文件的状态信息（如文件类型、权限、大小、修改时间等），并将这些信息以Lua table的形式返回给调用者。

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|file_name|string|待获取信息的文件|必选|

**返回**
无

**异常**
若获取文件状态信息失败，将抛异常，报错提示为"get file stat failed"

**示例**
```lua
local utils_core = require 'utils.core'
local ok, file_stat = pcall(utils_core.stat, file_name)
```

### stat_s

**描述**
stat方法的安全实现。获取指定文件的状态信息（如文件类型、权限、大小、修改时间等），并将这些信息以Lua table的形式返回给调用者。

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|file_name|string|待获取信息的文件|必选|

**返回**
无

**异常**
若获取文件状态信息失败，将抛异常，报错提示为"get file stat failed"

**示例**
```lua
local utils_core = require 'utils.core'
local ok, file_stat_s = pcall(utils_core.stat_s, file_name)
```

### statfs

**描述**
获取指定文件路径的文件系统信息（statfs），并将获取到的信息以Lua table的形式返回给调用者，返回的table包含了文件系统类型、块大小、总块数、可用块数、可用块数（非超级用户）、总文件数和可用文件数。

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|file_name|string|待获取信息的文件|必选|

**返回**
无

**异常**
若获取文件状态信息失败，将抛异常，报错提示为"get file statfs failed"

**示例**
```lua
local utils_core = require 'utils.core'
local ok, file_statfs = pcall(utils_core.statfs, file_name)
```

### setenv

**描述**
设置环境变量

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|name|string|环境变量的名称|必选|
|value|string|环境变量待设置值|必选|
|overwrite|boolean|是否覆盖已存在的环境变量|必选|

**返回**
- 成功时返回0，失败时返回-1

**异常**
无

**示例**
```lua
local utils_core = require 'utils.core'
utils_core.setenv(name, value, overwrite)
```

### getenv

**描述**
获取操作系统环境变量的值

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|name|string|环境变量的名称|必选|

**返回**
- 操作系统环境变量的值，类型为string

**异常**
无

**示例**
```lua
local utils_core = require 'utils.core'
local env = utils_core.getenv(name)
```

### setgid

**描述**
设置进程的有效组ID(Effective Group ID)

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|id|integer|待设置的进程有效组ID值|必选|

**返回**
- 成功时返回0，失败时返回-1

**异常**
无

**示例**
```lua
local utils_core = require 'utils.core'
utils_core.setgid(id)
```

### setuid

**描述**
设置用户ID（User ID）

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|id|integer|待设置的用户ID值|必选|

**返回**
- 成功时返回0，失败时返回-1

**异常**
无

**示例**
```lua
local utils_core = require 'utils.core'
utils_core.setuid(id)
```

### getgid

**描述**
获取当前进程的组ID(Group ID)

**参数**
无

**返回**
- 当前进程的组ID，类型为integer

**异常**
无

**示例**
```lua
local utils_core = require 'utils.core'
local gid = utils_core.getgid()
```

### getuid

**描述**
获取当前进程的用户ID(User ID)

**参数**
无

**返回**
- 当前进程的用户ID，类型为integer

**异常**
无

**示例**
```lua
local utils_core = require 'utils.core'
local uid = utils_core.getuid()
```

### gettid

**描述**
获取当前线程的线程ID(Thread ID)

**参数**
无

**返回**
- 当前线程的线程ID，类型为integer

**异常**
无

**示例**
```lua
local utils_core = require 'utils.core'
local tid = utils_core.gettid()
```

### getpid

**描述**
获取当前进程的进程ID(Process ID)

**参数**
无

**返回**
- 当前进程的进程ID，类型为integer

**异常**
无

**示例**
```lua
local utils_core = require 'utils.core'
local pid = utils_core.getpid()
```

### is_dir

**描述**
判断指定路径是否为目录

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|path|string|路径|必选|

**返回**
- 判断结果，类型为boolean

**异常**
无

**示例**
```lua
local utils_core = require 'utils.core'
lu.assertEquals(utils_core.is_dir(path), true)
```

### is_file

**描述**
判断指定路径是否为文件

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|path|string|路径|必选|

**返回**
- 判断结果，类型为boolean

**异常**
无

**示例**
```lua
local utils_core = require 'utils.core'
lu.assertEquals(utils_core.is_file(path), true)
```

### dir

**描述**
打开指定路径的目录

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|path|string|路径|必选|

**返回**
- 文件列表，类型为table

**异常**
若打开目录失败，将抛异常

**示例**
```lua
local utils_core = require 'utils.core'
local is, file_list = pcall(utils_core.dir, path)
```

### file_set_contents

**描述**
将字符串内容写入文件

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|path|string|文件路径|必选|
|data|string|待写入字符串|必选|

**返回**
- 文件列表，类型为table

**异常**
若调用g_file_set_contents失败，则使用luaL_error抛异常，报错提示为"g_file_set_contents failed, ErrCode: %d, ErrMsg: %s"

**示例**
```lua
local utils_core = require 'utils.core'
local ok = pcall(utils_core.file_set_contents, path, data)
```

### inflate

**描述**
数据解压缩，使用了zlib库中的inflate函数对输入的数据进行解压缩，并将解压缩后的数据作为Lua字符串返回

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|data|string|待解压缩数据|必选|

**返回**
- str, 解压缩后返回的Lua字符串

**异常**
1.输入数据长度过长（大于UINT_MAX）时使用luaL_error抛异常，报错提示为"The input param data is too large, len = %d"
2.inflateInit2方法调用失败时使用luaL_error抛异常，报错提示为"inflateInit2 failed, ret:%d"

**示例**
```lua
local utils_core = require 'utils.core'
local ok, str = pcall(utils_core.inflate, data)
```

### g_regex_match

**描述**
正则表达式匹配

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|regex|string|正则表达式|必选|
|str|string|待匹配字符串|必选|

**返回**
- 返回匹配结果，类型为boolean

**异常**
无

**示例**
```lua
local utils_core = require 'utils.core'
local matched = utils_core.g_regex_match(regex, str)
```

### str_hash

**描述**
计算字符串的哈希值

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|str|string|字符串|必选|

**返回**
- integer类型，哈希值

**异常**
无

**示例**
```lua
local utils_core = require 'utils.core'
local value = utils_core.str_hash(str)
```

### signal_exit

**描述**
处理指定信号的退出操作

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|signum|number|信号|必选|

**返回**
- 处理结果，类型为boolean

**异常**
无

**示例**
```lua
local utils_core = require 'utils.core'
utils_core.signal_exit(signum)
```

### mallopt

**描述**
设置内存分配参数

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|param|integer|内存配置选项|必选|
|value|integer|配置值|必选|

**返回**
无

**异常**
无

**示例**
```lua
local utils_core = require 'utils.core'
-- 内存持续增长的glibc内存管理配置项设置
-- M_ARENA_MAX: 最大ARENA数量，可以理解为进程拥有的堆内存池最大数量
utils_core.mallopt(ARENA，1)
-- M_TRIM_THRESHOLD:自动回收堆顶空闲内存空间给内核的阈值，单元：byte
utils_core.mallopt(M_TRIM_THRESHOLD, 4 * 1024)
```

### malloc_trim

**描述**
释放内存碎片

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|opt|integer|指定堆顶保留的未释放内存字节数|必选|

**返回**
无

**异常**
无

**示例**
```lua
local utils_core = require 'utils.core'
utils_core.malloc_trim(0)
```

### tzset

**描述**
设置时区信息，调用C标准库的tzset()方法

**参数**
无

**返回**
无

**异常**
无

**示例**
```lua
local utils_core = require 'utils.core'
utils_core.tzset()
```

### get_uid_gid_by_name

**描述**
根据用户名获取uid、gid

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|name|string|linux用户名|必选|

**返回**
- uid和gid，类型均为integer

**异常**
获取失败时抛异常，报错提示为“get_uid_gid_by_name failed! ret code: %d!"

**示例**
```lua
local utils_core = require 'utils.core'
local ok, uid, gid = pcall(utils_core.get_uid_gid_by_name, '<su>')
assert(ok == true and uid == 0 and gid == 0)
ok = pcall(utils_core.get_uid_gid_by_name, 'root')
assert(ok == false)
```

### get_bmc_uptime

**描述**
获取BMC系统的启动时间，不包括boot阶段时间信息

**参数**
无

**返回**
- BMC系统的启动时间，类型为integer

**异常**
 获取失败时抛异常，报错提示为“call sysinfo failed"

**示例**
```lua
local utils_core = require 'utils.core'
local ok, uptime = pcall(utils_core.get_bmc_uptime)
```

### fork

**描述**
创建子进程

**参数**
无

**返回**
- 子进程的进程ID，类型为integer

**异常**
无

**示例**
```lua
local utils_core = require 'utils.core'
local pid = utils_core.fork()
```

### utf8_validate

**描述**
验证一个字符串是否为有效的UTF-8编码

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|str|string|待验证字符串|必选|

**返回**
- 验证结果，类型为boolean

**异常**
无

**示例**
```lua
local utils_core = require 'utils.core'
local is_utf8 = utils_core.utf8_validate(str)
```

### utf8_make_valid

**描述**
将一个字符串转换为有效的UTF-8编码

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|str|string|待转换字符串|必选|

**返回**
- 转换后的字符串

**异常**
使用GLib的g_utf8_make_valid函数修复无效的UTF-8字符后，将生成合法字符串g_valid_str。使用安全函数strcpy_s将g_valid_str复制到栈缓冲区时，若缓冲区溢出，将抛异常，报错为"strcpy_s fail, ret = %d"

**示例**
```lua
local utils_core = require 'utils.core'
local ok, valid_str = pcall(utils_core.utf8_make_valid, str)
```

### strtoull

**描述**
将字符串转换为无符号长长整型（unsigned long long int）

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|ori_str|string|待转换字符串|必选|
|base|integer|转换基数（例如10表示十进制，16表示十六进制）|必选|

**返回**
- 转换后的整数，类型为integer

**异常**
若字符串不是有效的数字字符串，将抛异常，报错提示为"invalid numerical string"；若字符串转换后的数超出范围，将抛异常，报错提示为"value out of range"

**示例**
```lua
local utils_core = require 'utils.core'
local str = '29999999999999999999999999999999999999'
local ok, num = pcall(utils_core.strtoull, str, 10)
lu.assertEquals(ok, false)
lu.assertEquals(num, 'value out of range')

str = 'yesssssss'
ok, num = pcall(utils_core.strtoull, str, 10)
lu.assertEquals(ok, false)
lu.assertEquals(num, 'invalid numerical string')

str = '18446744073709551615'
ok, num = pcall(utils_core.strtoull, str, 10)
lu.assertEquals(ok, true)
lu.assertEquals(num, -1)

str = '250068492'
ok, num = pcall(utils_core.strtoull, str, 10)
lu.assertEquals(ok, true)
lu.assertEquals(num, 250068492)

str = '0xF'
ok, num = pcall(utils_core.strtoull, str, 16)
lu.assertEquals(ok, true)
lu.assertEquals(num, 15)
```

### strtoll

**描述**
将字符串转换为有符号长长整型（long long int）

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|ori_str|string|待转换字符串|必选|
|base|integer|转换基数（例如10表示十进制，16表示十六进制）|必选|

**返回**
- 转换后的整数，类型为integer

**异常**
若字符串不是有效的数字字符串，将抛异常，报错提示为"invalid numerical string"；若字符串转换后的数超出范围，将抛异常，报错提示为"value out of range"

**示例**
```lua
local utils_core = require 'utils.core'
local str = '29999999999999999999999999999999999999'
local ok, num = pcall(utils_core.strtoll, str, 10)
lu.assertEquals(ok, false)
lu.assertEquals(num, 'value out of range')

str = 'yesssssss'
ok, num = pcall(utils_core.strtoll, str, 10)
lu.assertEquals(ok, false)
lu.assertEquals(num, 'invalid numerical string')

str = '-10001'
ok, num = pcall(utils_core.strtoll, str, 10)
lu.assertEquals(ok, true)
lu.assertEquals(num, -10001)

str = '0xF'
ok, num = pcall(utils_core.strtoll, str, 16)
lu.assertEquals(ok, true)
lu.assertEquals(num, 15)
```

### build_type_is_release

**描述**
判断是否为release版本

**参数**
无

**返回**
返回：判断结果，类型为boolean

**异常**
无

**示例**
```lua
local utils_core = require 'utils.core'
local is_release_pkg = utils_core.build_type_is_release()
```