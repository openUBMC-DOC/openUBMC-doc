---
date: 2025/07/17
title: Redfish定制指南
---
---

# 简要介绍
本文主要介绍如何在定制仓定制redfish服务相关内容

目前redfish的插件机制主要用于以下两种场景：
-  定制redfish接口的响应内容，包括响应体和响应头
-  定制redfish接口的请求参数，包括请求体、请求头和查询参数

# 开发者定制redfish接口
## 变量定义
**下述说明中用`<>`包裹起来的是变量，变量定义如下**

| 变量名称      | 变量说明             |
| ----------  | ---------------------- |
|   CUSTOMER    |      定制的产商名称        |

## 定制redfish接口的响应内容
1. 确保定制仓中存在`custom_request_response.lua`文件，且该文件在bmc上位于`/opt/bmc/extend/<CUSTOMER>/apps/<CUSTOMER>/plugins/redfish/custom_request_response.lua`

    可参考如下步骤实现：
    1. 在定制仓中，在`src`目录下建立`plugins/redfish/custom_request_response.lua`文件
    2. 在`CMakeLists.txt`文件中，添加如下命令，用于将定制仓中plugins文件夹以及下面的文件放到`/opt/bmc/extend/<CUSTOMER>/apps/<CUSTOMER>/`中：
    ```cmake
        set(APP_INSTALL_DIR opt/bmc/extend/<CUSTOMER>/apps/<CUSTOMER>)
        install(DIRECTORY src/plugins DESTINATION ${APP_INSTALL_DIR} OPTIONAL)
    ```

2. 在`custom_request_response.lua`文件中返回`rsp_postprocess`函数，该函数用于实现响应内容定制。函数参数见下表

**传入参数**：
| 参数名称     | 参数类型 | 参数说明             |
| ---------- | -------- | ---------------------- |
|   code   | int |      HTTP响应码        |
|   body   | string |      响应体        |
|   header   | table |      响应头        |
|   manufacture   | string |      定制化产商名称        |

**返回值**：

PS：返回顺序从上往下
| 参数名称     | 参数类型 | 参数说明             |
| ---------- | -------- | ---------------------- |
|   rsp_body   | string |      定制后的响应体        |
|   rsp_header   | table |      定制后的响应头        |

`custom_request_response.lua`文件示例如下：
```lua
local cjson = require 'cjson'
local http = require 'http'

local function rsp_postprocess(code, body, header, manufacture)
    local rsp_body
    -- 将body转化为table进行定制
    if body ~= nil and body ~= '' then
        rsp_body = cjson.json_object_ordered_decode(body)
    else
        rsp_body = cjson.json_object_new_object()
    end
    if not rsp_body.Oem then
        rsp_body.Oem = cjson.json_object_new_object()
    end
    if not rsp_body.Oem[manufacture] then
        rsp_body.Oem[manufacture] = cjson.json_object_new_object()
    end

    -- 假设-1表示url执行失败
    local status = -1
    -- 判断响应码是否为2xx，若为2xx且响应体没有错误则设置status的值为0，即成功
    if code >= http.HTTP_OK and code < http.HTTP_SPECIAL_RESPONSE then
        -- 若是patch接口设置多个请求体，在部分成功时会返回200，同时返回@Message.ExtendedInfo字段展现错误信息。此时也视为失败。
        if not rsp_body['@Message.ExtendedInfo'] then
            status = 0
        end
    end
    -- 在oem中加上status
    rsp_body.Oem[manufacture].Status = status

    -- 在响应头中修改Content-Type
    local rsp_header = header ~= nil and header or {}
    rsp_header['Content-Type'] = 'application/json'

    -- 返回时记得将响应体转化为string类型
    return cjson.json_object_ordered_encode(rsp_body), rsp_header
end

return {
    ...
    ['rsp_postprocess'] = rsp_postprocess
}
```

- 对应定制前后的响应体示例如下：

**定制前**
```json
{
    ...
    "oem": {
        "openubmc": {
            "xxxx": yyyy
        }
    }
}
```

**定制后**
```json
{
    ...
    "oem": {
        "openubmc": {
            "xxxx": yyyy,
            "Status": 0
        }
    }
}
```

- 对应定制前后的响应头示例如下：

**定制前**

| KEY                            | VALUE                          |
| ------------------------------ | ------------------------------ |
| Content-Type                   | application/json;charset=utf-8 |

**定制后**

| KEY            | VALUE             |
| -------------- | ----------------- |
| Content-Type   | application/json  |

## 定制redfish接口的请求参数
1. 确保定制仓中存在`custom_request_response.lua`文件，且该文件在bmc上位于`/opt/bmc/extend/<CUSTOMER>/apps/<CUSTOMER>/plugins/redfish/custom_request_response.lua`
    可参考如下步骤实现：
    1. 在定制仓中，在`src`目录下建立`plugins/redfish/custom_request_response.lua`文件
    2. 在`CMakeLists.txt`文件中，添加如下命令，用于将定制仓中plugins文件夹以及下面的文件放到`/opt/bmc/extend/<CUSTOMER>/apps/<CUSTOMER>/`中：
    ```cmake
        set(APP_INSTALL_DIR opt/bmc/extend/<CUSTOMER>/apps/<CUSTOMER>)
        install(DIRECTORY src/plugins DESTINATION ${APP_INSTALL_DIR} OPTIONAL)
    ```
2. 在`custom_request_response.lua`文件中返回`get_req_param`函数，该函数用于实现请求参数定制。具体属性见下表

**传入参数**
| 参数名称     | 参数类型 | 参数说明             |
| ---------- | -------- | ---------------------- |
|   req   | table |      请求内容，包含body、header、query、url、method和path       |

**传入参数req包含的内容**
| 参数名称     | 参数类型 | 参数说明             |
| ---------- | -------- | ---------------------- |
|   body   | string |      请求体        |
|   header   | table |      请求头        |
|   query   | string |      查询参数        |
|   url   | string |      资源标识，包含路径和查询参数        |
|   method   | string |      请求方法        |
|   path   | string |      路径参数，本次请求的资源路径（不含查询参数）     |

**返回值**：

PS：返回顺序从上往下
| 参数名称     | 参数类型 | 参数说明             |
| ---------- | -------- | ---------------------- |
|   req_body   | string |      定制后的请求体        |
|   req_header   | table |      定制后的请求头        |
|   req_query   | table |      定制后的查询参数        |

`custom_request_response.lua`文件示例如下：
```lua
local cjson = require 'cjson'
local urllib = require 'http.url'

local function build_query(params)
    local parts = {}
    for key, value in pairs(params) do
        if type(value) == 'table' then
            for _, v in ipairs(value) do
                table.insert(parts, tostring(key) .. "=" .. tostring(v))
            end
        else
            table.insert(parts, tostring(key) .. "=" .. tostring(value))
        end
    end
    return table.concat(parts, "&")
end

local function get_req_param(req)
    -- 若是请求体中含有DeliveryRetryAttempts属性，则修改为5
    local req_body
    if req.body == nil or req.body == '' then
        req_body = cjson.json_object_new_object()
    else
        req_body = cjson.json_object_ordered_decode(req.body)
    end
    if req_body.DeliveryRetryAttempts then
        req_body.DeliveryRetryAttempts = 5
    end
    req_body = cjson.json_object_ordered_encode(req_body)

    -- 向请求头中添加Authorization
    local req_header = req.header
    req_header['Authorization'] = 'Basic xxxxxxxxxx'

    -- 向查询参数中添加"$Expand=."
    local req_query = req.query
    local params = urllib.parse_query(req_query or '')
    params['$Expand'] = '.'
    req_query = build_query(params)

    return req_body, req_header, req_query
end

return {
    ...
    ['get_req_param'] = get_req_param
}
```

- 对应定制前后的请求体示例如下：

**定制前**

```json
{
    "DeliveryRetryAttempts": 3
}
```

**定制后**

```json
{
    "DeliveryRetryAttempts": 5
}
```

- 对应定制前后的请求头示例如下：

**定制前**

| KEY                            | VALUE                          |
| ------------------------------ | ------------------------------ |
| Authorization                  | Basic yyyyyyyyyy               |

**定制后**

| KEY                            | VALUE                          |
| ------------------------------ | ------------------------------ |
| Authorization                  | Basic xxxxxxxxxx               |

- 对应定制前后的url示例如下：

**定制前**

``` https://ip/redfish/v1```

**定制后**

``` https://ip/redfish/v1?$Expand=.```