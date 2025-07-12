# CSR 配置字典总览

## 📋 文档信息

| 字段 | 值 |
|------|-----|
| 文档标题 | CSR配置字典总览 |
| 创建日期 | 2024-01-XX |
| 最后更新 | 2024-01-XX |
| 文档版本 | v2.0 |
| 维护人员 | BMC开发团队 |
| 审核状态 | ✅ 已审核 |

## 🎯 总览

本目录包含了BMC固件开发中CSR（Component System Resource）配置的完整字典文档。每个文档详细描述了特定组件类型的配置方法、属性定义、使用场景和最佳实践。

## 📚 文档分类

### 🔧 基础配置与模板

| 文档名称 | 描述 | 状态 |
|----------|------|------|
| [CSR配置指导模板](./CSR配置指导模板.md) | CSR配置文档的标准模板 | ✅ 完成 |
| [CSR语法汇总](./CSR语法汇总.md) | CSR配置中所有支持的语法规则和使用方法 | ✅ 完成 |
| [CSR公共配置](./CSR公共配置.md) | CSR文件的基础配置信息，包括版本管理 | ✅ 完成 |

### 🔌 硬件访问组件

| 文档名称 | 描述 | 状态 |
|----------|------|------|
| [Scanner](./Scanner.md) | 周期性扫描和读取硬件数据的组件 | ✅ 完成 |
| [Accessor](./Accessor.md) | 硬件寄存器写操作的访问器组件 | ✅ 完成 |
| [SMC](./Smc.md) | 系统管理控制器通信组件 | ✅ 完成 |
| [Chip](./Chip.md) | 硬件芯片访问配置 | ✅ 完成 |

### 🏗️ 硬件管理组件

| 文档名称 | 描述 | 状态 |
|----------|------|------|
| [Component](./Component.md) | 硬件组件的基本信息和状态管理 | ✅ 完成 |
| [LogicFirmware](./LogicFirmware.md) | CPLD、FPGA等逻辑器件固件管理 | ✅ 完成 |
| [FRU](./Fru.md) | 现场可替换单元的电子标签管理 | ✅ 完成 |
| [Connector](./Connector.md) | 硬件连接器配置和管理 | ✅ 完成 |
| [BusinessConnector](./BusinessConnector.md) | 业务连接器配置和管理 | ✅ 完成 |

### 📊 监控告警组件

| 文档名称 | 描述 | 状态 |
|----------|------|------|
| [Event](./Event.md) | 硬件状态监控和告警事件配置 | ✅ 完成 |
| [Sensor](./Sensor.md) | 温度、电压等传感器配置 | ✅ 完成 |
| [DiscreteEvent](./DiscreteEvent.md) | 离散状态变化事件配置 | ✅ 完成 |
| [Debounce](./Debounce.md) | 信号防抖处理配置 | ✅ 完成 |

### 🔄 系统功能组件

#### CPU与内存管理
| 文档名称 | 描述 | 状态 |
|----------|------|------|
| [CPU](./CPU.md) | CPU相关的配置和管理 | ✅ 完成 |
| [CpuBoard](./CpuBoard.md) | CPU板卡配置和管理 | ✅ 完成 |
| [CPUMetrics](./CPUMetrics.md) | CPU占用率监控和告警配置 | ✅ 完成 |
| [Memory](./Memory.md) | 内存信息加载、显示和HBM温度监控 | ✅ 完成 |
| [MemoryMetrics](./MemoryMetrics.md) | 内存占用率监控和告警配置 | ✅ 完成 |

#### PCIe与总线管理
| 文档名称 | 描述 | 状态 |
|----------|------|------|
| [PCIeDevice](./PCIeDevice.md) | PCIe设备配置和管理 | ✅ 完成 |
| [PcieAddrInfo](./PcieAddrInfo.md) | PCIe设备地址和拓扑信息 | ✅ 完成 |
| [BDFConfig](./BDFConfig.md) | PCIe设备BDF配置 | ✅ 完成 |
| [SerDes](./SerDes.md) | 串行/解串行器配置 | ✅ 完成 |
| [RiserCard](./RiserCard.md) | PCIe转接卡配置 | ✅ 完成 |

#### 散热管理
| 文档名称 | 描述 | 状态 |
|----------|------|------|
| [Fan](./Fan.md) | 风扇硬件信息管理和控制 | ✅ 完成 |
| [FanType](./FanType.md) | 风扇类型识别和模型认知 | ✅ 完成 |
| [FanGroup](./FanGroup.md) | 风扇分组配置 | ✅ 完成 |
| [CoolingFan](./CoolingFan.md) | 风扇自动调速对象 | ✅ 完成 |
| [CoolingPump](./CoolingPump.md) | 泵自动调速配置 | ✅ 完成 |
| [CoolingArea](./CoolingArea.md) | 自动调速区域管理 | ✅ 完成 |
| [CoolingConfig](./CoolingConfig.md) | 散热配置管理 | ✅ 完成 |
| [CoolingPolicy](./CoolingPolicy.md) | 散热策略配置 | ✅ 完成 |
| [CoolingRequirement](./CoolingRequirement.md) | 散热需求配置 | ✅ 完成 |
| [AirCoolingConfig](./AirCoolingConfig.md) | 风冷散热配置 | ✅ 完成 |
| [LiquidCoolingConfig](./LiquidCoolingConfig.md) | 液冷散热配置 | ✅ 完成 |
| [BasicCoolingConfig](./BasicCoolingConfig.md) | 基础散热配置 | ✅ 完成 |
| [AbnormalFan](./AbnormalFan.md) | 风扇异常情况下的调速策略 | ✅ 完成 |
| [AbnormalPump](./AbnormalPump.md) | 泵异常情况下的调速策略 | ✅ 完成 |
| [LeakDetection](./LeakDetection.md) | 液冷泄漏检测配置 | ✅ 完成 |
| [Pumps](./Pumps.md) | 泵速传递对象 | ✅ 完成 |
| [ThermTrip](./ThermTrip.md) | 温度保护配置 | ✅ 完成 |
| [ThermalConfiguration](./ThermalConfiguration.md) | 散热系统配置 | ✅ 完成 |
| [ThermalSubsystem](./ThermalSubsystem.md) | 散热子系统功耗统计 | ✅ 完成 |

#### 电源管理
| 文档名称 | 描述 | 状态 |
|----------|------|------|
| [PowerStrategy](./PowerStrategy.md) | 电源管理策略配置 | ✅ 完成 |
| [PowerConfiguration](./PowerConfiguration.md) | 电源配置管理 | ✅ 完成 |
| [PowerSupplies](./PowerSupplies.md) | PSU升级状态监控和告警配置 | ✅ 完成 |
| [PowerAction](./PowerAction.md) | 硬件上电锁控制和电源安全保护 | ✅ 完成 |
| [PowerManagement](./PowerManagement.md) | 电源按钮、AC循环、信号监控和事件处理 | ✅ 完成 |
| [PsuSlot](./PsuSlot.md) | 电源槽位配置和I2C地址管理 | ✅ 完成 |
| [VrdMgmt](./VrdMgmt.md) | VR管理对象配置 | ✅ 完成 |
| [VrdChip](./VrdChip.md) | VR芯片配置 | ✅ 完成 |
| [VrdPower](./VrdPower.md) | VR电源供电区域配置 | ✅ 完成 |
| [ForceReset](./ForceReset.md) | 强制重启操作配置 | ✅ 完成 |

#### 温度监控
| 文档名称 | 描述 | 状态 |
|----------|------|------|
| [Temperature](./Temperature.md) | 历史温度采集曲线和温度点类型管理 | ✅ 完成 |
| [TemperatureInfo](./TemperatureInfo.md) | 温度海洋接口温度点配置 | ✅ 完成 |
| [Lm75](./Lm75.md) | 数字温度检测和I2C通信 | ✅ 完成 |

#### 存储管理
| 文档名称 | 描述 | 状态 |
|----------|------|------|
| [Drive](./Drive.md) | 硬盘驱动器配置和管理 | ✅ 完成 |
| [HddBackplane](./HddBackplane.md) | 硬盘背板配置 | ✅ 完成 |
| [M2TransferCard](./M2TransferCard.md) | M.2转接卡配置 | ✅ 完成 |

#### 系统管理
| 文档名称 | 描述 | 状态 |
|----------|------|------|
| [Bios](./Bios.md) | BIOS版本管理、配置清除和安全启动 | ✅ 完成 |
| [Cpld](./Cpld.md) | CPLD健康状态、上电状态和自检结果 | ✅ 完成 |
| [MCUFirmware](./MCUFirmware.md) | MCU固件管理 | ✅ 完成 |
| [FirmwareComponentInfo](./FirmwareComponentInfo.md) | 固件组件信息管理 | ✅ 完成 |
| [SecureBootOptions](./SecureBootOptions.md) | 证书过期告警和安全启动配置 | ✅ 完成 |
| [Time](./Time.md) | 系统时间配置 | ✅ 完成 |
| [SRUpgrade](./SRUpgrade.md) | 系统升级配置 | ✅ 完成 |

#### 板卡管理
| 文档名称 | 描述 | 状态 |
|----------|------|------|
| [ExpBoard](./ExpBoard.md) | 扩展板基本信息、版本管理和状态监控 | ✅ 完成 |
| [Chassis](./Chassis.md) | 机框信息、开箱事件监控和UID按钮事件处理 | ✅ 完成 |
| [ChassisBMC](./ChassisBMC.md) | 机框BMC配置 | ✅ 完成 |
| [BoardSlotConfig](./BoardSlotConfig.md) | 板卡槽位配置 | ✅ 完成 |

#### 接口与通信
| 文档名称 | 描述 | 状态 |
|----------|------|------|
| [I2cMux](./I2cMux.md) | I2C总线通道选择和管理 | ✅ 完成 |
| [Pca9555](./Pca9555.md) | 16位I/O端口扩展和GPIO控制 | ✅ 完成 |
| [NCSICapabilities](./NCSICapabilities.md) | PCIe标卡NCSI功能支持能力管理 | ✅ 完成 |
| [UsbLocalOMService](./UsbLocalOMService.md) | USB近端运维 | ✅ 完成 |

#### 指示灯与显示
| 文档名称 | 描述 | 状态 |
|----------|------|------|
| [Led](./Led.md) | 健康灯和UID灯控制，支持IPMI接口 | ✅ 完成 |
| [I2cLed](./I2cLed.md) | I2C LED控制 | ✅ 完成 |

#### 测试与验证
| 文档名称 | 描述 | 状态 |
|----------|------|------|
| [DftJTAG](./DftJTAG.md) | JTAG通路配置和bypass检查 | ✅ 完成 |
| [Dft3V3Vlot](./Dft3V3Vlot.md) | 3.3V电压测试项，ADC电压值检测和验证 | ✅ 完成 |
| [DftPysicalLed](./DftPysicalLed.md) | 物理LED测试项，LED灯功能验证和状态检测 | ✅ 完成 |
| [DftVersion](./DftVersion.md) | 版本测试项配置 | ✅ 完成 |

#### 产品与配置
| 文档名称 | 描述 | 状态 |
|----------|------|------|
| [Product](./Product.md) | 产品信息配置 | ✅ 完成 |
| [UnitConfiguration](./UnitConfiguration.md) | UBC线缆检测和PCIe业务拓扑建立 | ✅ 完成 |
| [BusinessTopoNode](./BusinessTopoNode.md) | UBC高速线缆检测和拓扑管理 | ✅ 完成 |
| [Contact](./Contact.md) | 联系人信息配置 | ✅ 完成 |
| [Dimension](./Dimension.md) | 尺寸信息配置 | ✅ 完成 |

#### 其他组件
| 文档名称 | 描述 | 状态 |
|----------|------|------|
| [DeviceChip](./DeviceChip.md) | VGA接口切换控制和设备芯片管理 | ✅ 完成 |
| [FruData](./FruData.md) | 电子标签数据管理和多种存储类型支持 | ✅ 完成 |
| [Pmu](./Pmu.md) | IMU版本显示、健康监控和光模块温度管理 | ✅ 完成 |
| [EnergyMetric](./EnergyMetric.md) | 能耗指标监控 | ✅ 完成 |
| [MPCConfig](./MPCConfig.md) | MPC速度控制配置（已废弃） | ✅ 完成 |
| [MPCModel](./MPCModel.md) | MPC速度控制模型（已废弃） | ✅ 完成 |
| [MPCPowerFeature](./MPCPowerFeature.md) | MPC电源特性数据 | ✅ 完成 |
| [SystemComponents](./SystemComponents.md) | 系统组件配置 | ✅ 完成 |

## 📊 统计信息

### 文档状态统计
- **总文档数量**: 89个
- **已完成文档**: 89个 (100%)
- **待完成文档**: 0个 (0%)

### 按分类统计
- **基础配置与模板**: 3个
- **硬件访问组件**: 4个
- **硬件管理组件**: 5个
- **监控告警组件**: 4个
- **系统功能组件**: 73个
  - CPU与内存管理: 5个
  - PCIe与总线管理: 5个
  - 散热管理: 19个
  - 电源管理: 10个
  - 温度监控: 3个
  - 存储管理: 3个
  - 系统管理: 7个
  - 板卡管理: 4个
  - 接口与通信: 4个
  - 指示灯与显示: 2个
  - 测试与验证: 4个
  - 产品与配置: 5个
  - 其他组件: 12个

## 🗂️ 按功能分类

### 硬件访问层
- **数据读取**: Scanner（周期性读取）
- **数据写入**: Accessor（寄存器写入）
- **通信协议**: SMC（系统管理控制器）
- **芯片访问**: Chip（底层芯片访问）

### 硬件管理层
- **组件抽象**: Component（硬件组件抽象）
- **固件管理**: LogicFirmware（逻辑固件）、MCUFirmware（MCU固件）
- **标签管理**: FRU（电子标签）、FruData（FRU数据）
- **连接管理**: Connector（连接器）、BusinessConnector（业务连接器）

### 监控告警层
- **状态监控**: Event（告警事件）
- **传感器**: Sensor（各类传感器）、Lm75（温度传感器）
- **事件处理**: DiscreteEvent（离散事件）
- **信号处理**: Debounce（防抖）

### 系统功能层
- **处理器管理**: CPU（处理器）、CpuBoard（CPU板卡）
- **总线管理**: PCIe（PCIe总线）、SerDes（串行/解串行器）
- **散热管理**: 风扇、泵、液冷等19个组件
- **电源管理**: VRD、电源策略等10个组件
- **存储管理**: 硬盘、M.2转接卡等3个组件
- **系统管理**: BIOS、CPLD、固件等7个组件

## 📖 使用指南

### 🚀 快速入门
1. 首先阅读 [CSR配置指导模板](./CSR配置指导模板.md) 了解文档结构
2. 查看 [CSR语法汇总](./CSR语法汇总.md) 了解基本语法
3. 阅读 [CSR公共配置](./CSR公共配置.md) 了解版本管理
4. 根据具体需求选择相应的组件配置文档

### 🔍 查找配置
- **按组件类型**: 直接查找对应的组件文档
- **按功能需求**: 参考上述功能分类选择相关文档
- **按开发阶段**: 从基础配置到高级功能逐步学习

### 📝 配置开发流程
1. **需求分析**: 明确硬件配置需求
2. **语法学习**: 掌握CSR语法规则
3. **组件选择**: 选择合适的组件类型
4. **配置编写**: 按照文档指导编写配置
5. **测试验证**: 验证配置的正确性和功能

## 🔧 配置模板

### 基本CSR文件结构
```json
{
  "FormatVersion": "3.00",
  "DataVersion": "3.00",
  "Components": {
    "Scanner": {
      // Scanner配置
    },
    "Accessor": {
      // Accessor配置
    },
    "Component": {
      // Component配置
    },
    "Event": {
      // Event配置
    }
  }
}
```

### 配置文件命名规范
- **基础板配置**: `BCU_配置.json`
- **扩展板配置**: `EXU_配置.json`
- **IO板配置**: `IEU_配置.json`
- **存储板配置**: `SEU_配置.json`
- **产品配置**: `PSR_配置.json`

## 📚 相关文档
- [BMC固件开发指南](../../../develop_guide/introduction.md)
- [板卡适配指南](../../../tool_guide/board_integration_guide.md)
- [散热管理开发指南](../../../develop_guide/feature_development/thermal_management.md)
- [电源管理开发指南](../../../develop_guide/feature_development/power_management.md) 