---
date: 2025/06/27
title: 权限访问控制介绍
---
---

# 基于数据模型的接口方法、属性及ipmi命令的访问权限控制

## 1. 功能简介
在数据模型中需要支持根据openUBMC的用户权限模型指定接口方法、属性及ipmi命令的访问权限，用于对属性、方法及ipmi命令访问时进行鉴权。

## 2. 关键特性

### 2.1 数据模型新增privilege字段用于指定九大权限

#### 2.1.1 九大权限

"UserMgmt", "BasicSetting", "KVMMgmt", "VMMMgmt", "SecurityMgmt", "PowerMgmt", "DiagnoseMgmt", "ReadOnly", "ConfigureSelf"

#### 2.1.2 权限说明
用户可以拥有一个或多个权限，用户对接口方法、属性或ipmi命令进行访问时，必须拥有数据模型指定的所有访问权限才允许用户进行访问

### 2.2 model.json中支持指定属性、方法的访问权限

#### 2.2.1 权限模型
path权限、interface权限、property/method权限间存在多重继承关系，例如path配置了UserMgmt权限，那么访问该path下的任何属性方法都需要拥有UserMgmt权限
```mermaid
flowchart BT
    A[property/method privilege] -->|extend| B[interface privilege]
    B[interface privilege] -->|extend| C[path privilege]
```

#### 2.2.2 语法定义
```json
{
    "ClassA":{
        "path":"bmc/kepler/xxx/${id}",
        "privilege":["UserMgmt", "BasicSetting"], // 资源树 path 访问权限语法定义
        "interfaces":{
            "bmc.kepler.IClassA":{
                "privilege":["SecurityMgmt"], // 资源树 interface 访问权限语法定义
                "properties":{ 
                    "PropA1":{
                        "usage":["CSR", "PoweroffPer"],
                        "privilege":{ // 资源树 property 访问权限语法定义，需要分别指明读写权限
                            "read":["ReadOnly"],
                            "write":["ConfigureSelf"]
                        }
                    }
                },
                "methods":{ // 资源树 method 访问权限语法定义
                    "Method1":{
                        "privilege":["DiagnoseMgmt"]
                    }
                }
            }
        }
    }
}
```

### 2.3 ipmi.json中支持ipmi命令的访问权限

#### 2.3.1 语法定义
```json
{
    "package":"XXIpmiCmds",
    "cmds":{
        "CmdName1":{
            "netfn":"0x06",
            "cmd":"0x01",
            "priority":"Default",
            "role":"Administrator",
            "privilege":["PowerMgmt"], //执行该命令时用户需要的权限
            "req":[
                {"data":"lana","baseType":"U32", "len":"3B", "value" = "0x07db"},
                {"data":"SubCmd","baseType":"U8", "len":"1B", "value" = "0x02"},
                {"data":"Reserved","baseType":"U8", "len":"4b"},
                {"data":"ChannelNum","baseType":"U8", "len":"4b"},
                {"data":"Length","baseType":"U16", "len":"2B"},
                {"data":"Data","baseType":"U8[]", "len":"Length"},
                {"data":"Sign","baseType":"String", "len":"64B"},
                {"data":"Padding","baseType":"U8[]", "len":"*"}
            ],
            "rsp":[
                {"data":"lana","baseType":"U32", "len":"3B"}
            ],
            "sysLockedPolicy":"Allowed"
        },
        "CmdName2":{
        }
    }
}
```

#### 2.3.2 解决privilege字段命名冲突
原privilege字段需要修改为role字段，重定义privilege字段用于指定命令的访问权限

### 2.4 北向接口适配

#### 2.4.1 上下文新增Privilege字段
从iam取回用户权限，使用privilege库的get_privilege方法计算实际权限，塞入上下文的Privilege字段
```lua
local mc_privilege = require 'mc.privilege'
local mc_context = require 'mc.context'
mc_context.get_context().Privilege = mc_privilege.get_privilege(privs)
```

#### 2.4.2 上下文新增Auth字段
上下文的Auth字段塞入privilege库的AuthRequired选项，表示北向接口向业务组件发起的请求需要鉴权
```lua
local mc_privilege = require 'mc.privilege'
local mc_context = require 'mc.context'
mc_context.get_context().Auth = mc_privilege.AuthOption.AuthRequied
```

## 3. 对外接口
### 3.1 如何计算期望权限值
九大权限的对应值如下，多个权限直接进行相加即可，如 ReadOnly + DiagnoseMgmt 权限为 1 + 2 = 3
```lua
local privilege = {
    ReadOnly = 2 ^ 0,
    DiagnoseMgmt = 2 ^ 1,
    SecurityMgmt = 2 ^ 2,
    BasicSetting = 2 ^ 3,
    UserMgmt = 2 ^ 4,
    PowerMgmt = 2 ^ 5,
    VMMMgmt = 2 ^ 6,
    KVMMgmt = 2 ^ 7,
    ConfigureSelf = 2 ^ 8
}
```

### 3.2 get_privilege
**描述**
使用get_privilege(privs)方法计算实际权限

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|privs|table|用户权限的字符串数组|必选|

**返回**
- 计算得到的权限值，类型为string

**异常**
无

**示例**
```lua
local privilege = require 'mc.privilege'
lu.assertEquals(privilege.get_privilege(), '0')
lu.assertEquals(privilege.get_privilege({'ReadOnly', 'BasicSetting'}), '9')
lu.assertEquals(privilege.get_privilege({'ReadOnly', 'BasicSetting', 'aaa'}), '9')
```

### 3.3 validate
**描述**
使用validate(expect_priv)方法进行用户鉴权

**参数**
|参数|类型|描述|是否必选|
|-|-|-|-|
|expect_priv|integer|期望的用户权限|可选|

**返回**
无

**异常**
遇到如下情况时，将抛异常：
权限值无效(非数字)；
权限不足（按位与校验失败）；
用户需修改密码（expect_priv未设置且用户权限为ConfigureSelf）.

**示例**
```lua
local privilege = require 'mc.privilege'
privilege.validate(expect_priv)
```

## 4. 配置介绍
无

## 5. 常见问题

### 5.1 鉴权结果与预期不符

1）优先排查资源树接口权限是否配置正确、是否重新生成代码
2）找北向接口确认用户权限是否正确

### 5.2 V3版本权限不足redfish错误码规则
PATCH属性映射到RPC接口的，使用InsufficientPrivilege错误码。
PATCH属性映射到资源树属性的，使用PropertyModificationNeedPrivilege错误码。
POST等其他操作，使用InsufficientPrivilege错误码。