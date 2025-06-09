# CSR配置指导之LogicFirmware类

## 📋 文档信息
| 项目 | 内容 |
|------|------|
| **文档标题** | LogicFirmware类配置指导 |
| **版本** | v1.0 |
| **创建日期** | 2025-06-09 |
| **最后更新** | 2025-06-09 |
| **维护状态** | ✅ 活跃维护 |

---

## 📋 变更历史记录

### 文档变更记录
| 版本 | 发布日期 | 变更类型 | 变更内容 | 影响范围 | 维护人员 |
|------|----------|----------|----------|----------|----------|
| v1.0 | 2025-06-09 | 初始版本 | 创建LogicFirmware类配置指导 | 全新文档 | 常德兴 |

---

## 🎯 类概览

### LogicFirmware 类
| 属性 | 值 |
|------|----| 
| **类名称** | `LogicFirmware` |
| **功能描述** | 逻辑固件信息管理 |
| **所属SIG组** | hardware |
| **所属组件** | general_hardware |
| **责任人** | 毛宇浩 |
| **最后更新** | 2025-06-09 |
| **状态** | 🟢 正常运行 |

---

## 📊 属性定义详表

### 必选属性
| 属性名 | 类型 | 默认值 | 取值范围 | 动态关联 | 描述 | 使用场景 | 分类 |
|--------|------|--------|----------|----------|------|----------|------|
| `UId` | String | 硬件提供 | - | 单板对象 | 单板唯一标识符<br/>格式：vendor(00000001)+单板类型(02)+单板编码(0302031825) | 硬件身份识别，工具自动关联到单板对象 | 硬件 |
| `Name` | String | 固定配置 | - | - | 固件名称<br/>数字代表第几片CPLD | BMC接口展示 | 软件 |
| `Manufacturer` | String | "Huawei" | - | - | 固件厂商 | BMC接口展示 | 软件 |
| `Version` | U8 | 硬件提供 | - | Accessor_LogicVerId | 固件版本号 | CPLD升级校验 | 软件 |
| `Location` | U32 | 硬件提供 | - | - | 固件所在器件的位号<br/>BMC展示会在前面加U | 硬件定位标识 | 硬件 |
| `ChipInfo` | U8[] | 硬件提供 | - | Cpld_1 | 获取CPLD厂商和bypass使能信息 | CPLD升级使用 | 硬件 |
| `Routes` | U8 | 硬件提供 | - | Accessor_JtagSwitch | CPLD升级对应链路<br/>不配置则不会切换 | CPLD升级链路控制 | 硬件 |
| `DefaultRoute` | U8 | 0 | - | - | 与Routes关联的SMC对应值<br/>升级完成后设置，0代表不需要切换 | CPLD升级后恢复 | 硬件 |
| `FirmwareRoute` | U8 | 0 | - | - | 与Routes关联的SMC对应值<br/>升级时切到对应链路，0代表不需要切换 | CPLD升级时链路切换 | 硬件 |
| `SoftwareId` | String | CSR配置 | - | - | CPLD编码信息<br/>格式：'固件类型-单板名称' | BMC Redfish接口展示 | 软件 |
| `SmcChip` | U8[] | 硬件提供 | - | Smc_EnclSMC | 升级CPLD使用I2C链路时获取厂商信息 | CPLD升级 | 硬件 |
| `I2CUpgradeChip` | U8[] | 硬件提供 | - | Chip_Cpld | 升级CPLD使用I2C链路对应的Chip芯片 | CPLD升级 | 硬件 |
| `I2CUpgradeLockChip` | U8[] | 硬件提供 | - | Chip_Cpld | 升级CPLD使用I2C链路的总线锁对应Chip | CPLD升级总线控制 | 硬件 |
| `UpgradeChip` | U8[] | 硬件提供 | - | Cpld_1 | 升级CPLD使用JTAG链路对应的芯片 | CPLD升级 | 硬件 |
| `UpgradeLockChip` | U8[] | 硬件提供 | - | Cpld_1 | 升级CPLD使用JTAG链路的总线锁对应Chip | CPLD升级总线控制 | 硬件 |
| `ComponentType` | U8 | 8 | - | - | JTAG装备命令对应单板的ComponentType | JTAG装备命令 | 软件 |
| `ComponentSlot` | U8 | 0 | - | - | JTAG装备命令对应单板的ComponentSlot | JTAG装备命令 | 软件 |

### 可选属性
| 属性名 | 类型 | 默认值 | 取值范围 | 动态关联 | 描述 | 使用场景 | 分类 |
|--------|------|--------|----------|----------|------|----------|------|
| `ComponentID` | U8 | 5 | - | - | 该CPLD的ComponentID<br/>与ComponentIDEx结合后是唯一标识 | CPLD升级识别 | 软件 |
| `ComponentIDEx` | U8 | 83886081 | - | - | 该CPLD的ComponentIDEx<br/>与ComponentID结合后是唯一标识 | CPLD升级识别 | 软件 |
| `FpgaTestRegR` | U32 | 硬件提供 | - | Accessor_FpgaTestR | FPGA自检关联SMC命令字（读） | FPGA自检 | 硬件 |
| `FpgaTestRegW` | U32 | 硬件提供 | - | Accessor_FpgaTestW | FPGA自检关联SMC命令字（写） | FPGA自检 | 硬件 |
| `FpgaCount` | U8 | 0 | - | - | FPGA自检失败次数计数器 | FPGA自检统计 | 软件 |

---

## 🔗 动态关联机制

### 语法规范
使用 `#/xxx` 格式实现属性间的动态关联：

```yaml
# 语法格式
属性名: "#/目标类.属性名"

# 实际示例
Version: "#/Accessor_LogicVerId.Value"        # 从版本访问器获取版本号
Routes: "#/Accessor_JtagSwitch.Value"         # 从开关访问器获取链路选择
ChipInfo: "#/Cpld_1"                         # 引用CPLD芯片信息
SmcChip: "#/Smc_EnclSMC"                     # 引用SMC控制芯片
I2CUpgradeChip: "#/Chip_Cpld"                # 引用I2C升级芯片
UpgradeChip: "#/Cpld_1"                      # 引用JTAG升级芯片
FpgaTestRegR: "#/Accessor_FpgaTestR.Value"   # FPGA自检读寄存器
FpgaTestRegW: "#/Accessor_FpgaTestW.Value"   # FPGA自检写寄存器
```
---

## 📂 分类标准

### 硬件属性
- **定义**：与物理器件直接相关的参数
- **特点**：通常固定不变，与硬件BOM表对应
- **示例**：`UId`, `Routes`, `I2CUpgradeChip`

### 软件属性  
- **定义**：用于逻辑控制和软件管理的参数
- **特点**：可配置，随固件版本变化
- **示例**：`Version`, `ComponentType`

---

## 📝 配置示例

### 标准配置
```json
{
  "LogicFirmware": {
    "UId": "00000001020302031825",
    "Name": "BCU_CPLD1", 
    "Manufacturer": "Huawei",
    "Version": "#/Accessor_LogicVerId.Value",
    "Location": 6288,
    "ChipInfo": "#/Cpld_1",
    "Routes": "#/Accessor_JtagSwitch.Value",
    "DefaultRoute": 0,
    "FirmwareRoute": 1,
    "SoftwareId": "CPLD-BC83AMDA",
    "SmcChip": "#/Smc_EnclSMC",
    "I2CUpgradeChip": "#/Chip_Cpld",
    "I2CUpgradeLockChip": "#/Chip_Cpld",
    "UpgradeChip": "#/Cpld_1",
    "UpgradeLockChip": "#/Cpld_1",
    "ComponentType": 8,
    "ComponentSlot": 0,
    "ComponentID": 5,
    "ComponentIDEx": 83886081,
    "FpgaTestRegR": "#/Accessor_FpgaTestR.Value",
    "FpgaTestRegW": "#/Accessor_FpgaTestW.Value",
    "FpgaCount": 0
  }
}
```
---