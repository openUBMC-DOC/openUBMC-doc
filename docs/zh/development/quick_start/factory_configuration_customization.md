---
date: 2025/5/17
title: BMC出厂配置定制
---
---

本章节介绍了BMC出厂配置定制项以及说明。

## 网口模式
- **配置项**：网口模式 
- **定制化接口名称**
    - `BMCSet_NET_Mode`
- **说明**：配置BMC管理网口的模式
- **取值**
    - `mgnt`：强制管理网口（默认）
    - `auto`：自适应（以管理网口的link状态为准）
    - `pcie`：强制PCIE NCSI模式

## 共享网口
- **配置项**：绑定NCSI网口
- **定制化接口名称**
    - `Custom_NCSI_Port_Num`
- **说明**：定制NCSI网口号
- **取值**
    - `0`：eth1（默认）
    - `1`：eth2

## NCSI VLAN ID
- **配置项**：共享网口VLAN ID
- **定制化接口名称**
    - `BMCSet_NCSI_VLAN_ID`
- **说明**：设置NSCI网口的VLAN ID
- **取值**
    - `０`：关闭VLAN功能（默认）
    - `1~4094`：实际生效的VLAN ID

## 主机名
- **配置项**：主机名称
- **定制化接口名称**
    - `BMCSet_Hostname`
    - `Custom_SerialNUM`
- **说明**：
    - `BMCSet_Hostname`如果设置为on，则表示把`Custom_SerialNUM`设置为主机名称，长度范围1~64
    - 默认写产品序列号作为主机名称
- **取值**
    - `BMCSet_Hostname`
        - off（`BMCSet_Hostname`默认为off）
        - on
    - `Custom_SerialNUM`
        - 主机名限制字符：``` `~!@#$%^&*()_+=[{]}\\|;:',<.>/?\" ```
## IP模式
### IPv4
- **配置项**：IPv4地址获取模式
- **定制化接口名称**
    - `BMCSet_ETH0_DHCPMode`
- **说明**：定制BMC的IPv4地址获取模式
- **取值**
    - `on`：DHCP模式（默认）
    - `off`：STATIC
### IPv6
- **配置项**：IPv6地址获取模式
- **定制化接口名称**
    - `BMCSet_Ipv6_DHCPMode`
- **说明**：定制BMC网络支持的IP版本
- **取值**
    - `on`：DHCP模式（默认）
    - `off`：STATIC
## 时区
- **配置项**：BMC时区
- **定制化接口名称**
    - `Custom_TIMEZONE`
- **说明**：定制时区，默认值`UTC`
- **取值**
    - `数字`
        - 相对于GMT或UTC时间向西偏移的分钟，e.g.`480`表示东八区，`-300`表示西五区
    - `GMT+hh:mm或GMT-hh:mm`
        - 范围为`GMT-12:00~GMT+14:00`，e.g. `GMT+08:00`
    - `UTC+hh:mm或UTC-hh:mm`
        - 范围为`UTC-12:00~GMT+14:00`，e.g. `UTC+08:00`
    - `地区名加城市名`：e.g. `Asia/Shanghai`
## NTP使能
- **配置项**：NTP服务使能状态
- **定制化接口名称**
    - `BMCSet_NTPEnabledStatus`
- **说明**：定制NTP服务使能状态
- **取值**
    - `0`：关闭NTP
    - `1`：开启
## 通电开机策略
- **配置项**：通电开机策略
- **定制化接口名称**
    - `BMCSet_POWERRESTORE`
- **说明**：定制电源通电开机策略
- **取值**
    - `poweroff`：保持下电
    - `poweron`：保持上电（默认）
    - `powerrestore`：恢复掉电前的状态

## 电源供电模式
- **配置项**：电源工作模式
- **定制化接口名称**
    - `BMCSet_PowerWorkingMode`
    - `Custom_ExpectedActivePSU`
- **说明**：电源工作模式
- **取值**
    - `Active/Standby`：主备供电模式
        - 当`BMCSet_PowerWorkingMode`为`Active/Standby`，设置`Custom_ExpectedActivePSU`为主用电源
    - `LoadBalancing`：负载均衡供电模式（默认）
