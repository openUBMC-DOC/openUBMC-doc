---
date: 2024/12/19
title: 南向硬件协议库
---
---

在带外管理业务产加工中，除了从CPLD寄存器中读取/写入某个值以外，还有与MCU、芯片等通过复杂协议进行通讯的场景，如SMBus、MCTP等。通过这些复杂协议，BMC可以传输更多的数据，和提供更复杂的带外管理能力。但复杂协议带来的协议管理成本也逐渐上升。openUBMC为了简化复杂协议的管理逻辑，让开发者可以更加聚焦在设备管理业务，开发了一套硬件协议管理库`libmgmt_protocol`。组件可以通过依赖这个库来简化协议的开发成本。

在`network_adapter`组件中有大量的使用案例，可以参考组件的实现细节。

> **注意**：<br>
>
> 仅适用于Lua开发框架。<br>

# 设计思路

`libmgmt_protocol`设计灵感来源于带外网卡管理。在网卡管理中，虽然有一些标准的协议，如NCSI、PLDM等，但各厂家仍有很多OEM命令字段。如果希望一套BMC代码来支持各家厂商时，控制代码比实际逻辑代码要复杂的多。随着网卡的迅猛发展，交互命令也在不断的上升、管理诉求也在上涨，同时还面临大量断代的更新。因此组件的控制代码面临很大的挑战。

openUBMC地实践经验：管理流程归一化，硬件适配差异化。

```lua

network_adapter:start()
    ncsi_mctp_pcie_init()
    pldm_mctp_pcie_init()
    smbus_init()
    get_property_from_ncsi_mctp_pcie()
    get_property_from_pldm_mctp_pcie()
    get_property_from_smbus_i2c()
end

```

上面是一个简化版的网卡管理逻辑。先初始化带外管理通道，然后再根据通道获取对应的属性。

```

```
