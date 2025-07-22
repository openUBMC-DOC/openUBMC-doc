---
title: CSR配置字典之DftJTAG类
date: 2025/7/22
---


# 📋 文档信息

| 项目 | 内容 |
|------|------|
| **文档标题** | DftJTAG类配置字典 |
| **版本** | v1.0 |
| **创建日期** | 2025-01-27 |
| **最后更新** | 2025-01-27 |
| **维护状态** | ✅ 活跃维护 |

---

# 📋 变更历史记录

## 文档变更记录

| 版本 | 发布日期 | 变更类型 | 变更内容 | 影响范围 | 维护人员 |
|------|----------|----------|----------|----------|----------|
| v1.0 | 2025-01-27 | 初始版本 | 创建DftJTAG类配置字典 | 全新文档 | 系统管理员 |

---

# 🎯 类概览

## DftJTAG 类

| 属性 | 值 |
|------|----| 
| **类名称** | `DftJTAG` |
| **功能描述** | JTAG装备测试项管理，提供JTAG通路配置、bypass检查和装备测试功能 |
| **所属SIG组** | test |
| **所属组件** | dft |
| **责任人** | 测试管理组 |
| **最后更新** | 2025-01-27 |
| **状态** | 🟢 正常运行 |

---

# 📊 属性定义详表

## 必选属性

| 属性名 | 类型 | 默认值 | 取值范围 | 动态关联 | 描述 | 使用场景 | 举例 | 来源 | 分类 |
|--------|------|--------|----------|----------|------|----------|------|------|------|
| `Type` | U8 | - | U8 | - | 测试类型，参考装备测试文档 | 装备测试 | `2` | CSR配置 | 软件 |
| `Id` | U8 | - | U8 | - | 装备测试项 | 装备测试 | `69` | CSR配置 | 软件 |
| `ItemName` | String | - | String | - | 装备项名称 | 装备测试项 | `"BCU${Slot} JTAG Test"` | CSR配置 | 硬件 |
| `SwitchAccessor` | String | - | U8 | Accessor_JtagSwitch | 配置Jtag通路关联SMC | 装备测试 | `"#/Accessor_JtagSwitch.Value"` | CSR配置 | 硬件 |
| `SwitchData` | U8 | - | U8 | - | 配置Jtag通路,设置SwitchData数据到SwitchAccessor关联SMC | 装备测试 | `"${Slot}"` | CSR配置 | 硬件 |
| `InputChip` | String | - | U8[] | Cpld_1 | 检查bypass关联chip | 装备测试 | `"#/Cpld_1"` | CSR配置 | 硬件 |
| `Channel` | U8 | - | U8 | - | 检查InputChip关联chip的bypass，对应channel号 | 装备测试 | `2` | CSR配置 | 硬件 |

---

## 可选属性

| 属性名 | 类型 | 默认值 | 取值范围 | 动态关联 | 描述 | 使用场景 | 举例 | 来源 | 分类 |
|--------|------|--------|----------|----------|------|----------|------|------|------|
| `DeviceNum` | U8 | - | U8 | - | Type，Id，Slot，DeviceNum匹配唯一装备项 | 装备测试 | `1` | CSR配置 | 软件 |
| `Slot` | U32 | - | U32 | - | Type，Id，Slot，DeviceNum匹配唯一装备项 | 装备测试 | `"${GroupId}"` | CSR配置 | 软件 |
| `SystemId` | U16 | - | U16 | - | 当前未使用 | 装备测试 | `"${SystemId}"` | CSR配置 | 软件 |
| `PrompteReady` | String | - | String | - | 当前未使用 | 装备测试 | `""` | CSR配置 | 软件 |
| `PrompteFinish` | String | - | String | - | 当前未使用 | 装备测试 | `""` | CSR配置 | 软件 |
| `ProcessPeriod` | U16 | - | U16 | - | 当前未使用 | 装备测试 | `65535` | CSR配置 | 软件 |

---

# 🔗 动态关联机制

## 语法规范

使用 `#/xxx` 和变量替换语法实现动态关联：

```yaml
# JTAG切换寄存器关联
SwitchAccessor: "#/Accessor_JtagSwitch.Value"

# 输入芯片关联
InputChip: "#/Cpld_1"

# 变量替换
SwitchData: "${Slot}"
Slot: "${GroupId}"
SystemId: "${SystemId}"
```

---

## 关联说明

- **SwitchAccessor**: 关联Accessor对象用于JTAG通路切换
- **InputChip**: 关联CPLD芯片用于bypass检查
- **变量替换**: 使用槽位和组ID变量实现动态配置

---

# 📂 分类标准

## 硬件属性

- **定义**：与硬件JTAG设备直接相关的参数
- **特点**：用于硬件JTAG通路控制和bypass检查
- **示例**：`ItemName`, `SwitchAccessor`, `SwitchData`, `InputChip`, `Channel`

---

## 软件属性  

- **定义**：用于软件逻辑控制和测试管理的参数
- **特点**：由CSR配置管理，用于装备测试流程
- **示例**：`Type`, `Id`, `DeviceNum`, `Slot`, `SystemId`, `PrompteReady`, `PrompteFinish`, `ProcessPeriod`

---

# 📝 配置示例

## 标准JTAG测试配置

```json
{
  "DftJTAG": {
    "Type": 2,
    "Id": 69,
    "DeviceNum": 1,
    "Slot": "${GroupId}",
    "SystemId": "${SystemId}",
    "ItemName": "BCU${Slot} JTAG Test",
    "PrompteReady": "",
    "PrompteFinish": "",
    "SwitchAccessor": "#/Accessor_JtagSwitch.Value",
    "SwitchData": "${Slot}",
    "ProcessPeriod": 65535,
    "InputChip": "#/Cpld_1",
    "Channel": 2
  }
}
```

---

## 多设备JTAG测试配置

```json
{
  "DftJTAG": {
    "Type": 2,
    "Id": 69,
    "DeviceNum": 2,
    "Slot": "1",
    "SystemId": "1",
    "ItemName": "BCU1 JTAG Test",
    "SwitchAccessor": "#/Accessor_JtagSwitch.Value",
    "SwitchData": "1",
    "InputChip": "#/Cpld_2",
    "Channel": 3
  }
}
```

---

## 简化JTAG测试配置

```json
{
  "DftJTAG": {
    "Type": 2,
    "Id": 69,
    "ItemName": "BCU JTAG Test",
    "SwitchAccessor": "#/Accessor_JtagSwitch.Value",
    "SwitchData": "0",
    "InputChip": "#/Cpld_1",
    "Channel": 2
  }
}
```

---

# 🔧 使用指南

## 配置步骤

1. **设置测试标识**：配置Type、Id、DeviceNum、Slot标识唯一装备项
2. **配置测试名称**：设置ItemName标识装备测试项名称
3. **关联JTAG通路**：通过SwitchAccessor关联JTAG切换寄存器
4. **设置通路数据**：配置SwitchData设置到SMC的数据
5. **关联检查芯片**：通过InputChip关联需要检查的CPLD芯片
6. **设置检查通道**：配置Channel指定bypass检查的通道号
7. **验证关联**：确保所有关联对象已正确定义

---

## 注意事项

- **唯一性标识**：Type、Id、Slot、DeviceNum组合必须唯一
- **通路配置**：SwitchAccessor必须关联有效的Accessor对象
- **芯片关联**：InputChip必须关联有效的CPLD芯片对象
- **通道匹配**：Channel必须与InputChip的实际通道对应
- **数据设置**：SwitchData用于设置到SMC的通路选择数据

---

## 性能建议

- **合理配置测试项**：根据实际需求配置测试类型和ID
- **优化通路切换**：确保JTAG通路切换正常工作
- **检查配置**：合理配置bypass检查的芯片和通道

---

## 故障排查

- **JTAG通路切换失败**：检查SwitchAccessor关联的Accessor对象
- **Bypass检查失败**：检查InputChip关联的CPLD芯片对象
- **测试项识别错误**：检查Type、Id、Slot、DeviceNum配置
- **通道访问异常**：检查Channel配置和芯片通道对应关系

---

## 装备测试管理

- **测试项标识**：通过Type、Id、Slot、DeviceNum唯一标识测试项
- **通路控制**：通过SwitchAccessor和SwitchData控制JTAG通路
- **Bypass检查**：通过InputChip和Channel检查芯片bypass状态
- **测试流程**：支持完整的JTAG装备测试流程

---

## JTAG通路管理

- **通路切换**：支持JTAG通路的动态切换
- **数据设置**：将SwitchData设置到SwitchAccessor关联的SMC
- **状态检查**：检查JTAG通路的连接状态
- **故障诊断**：提供JTAG通路故障的诊断信息

---

## Bypass检查机制

- **芯片检查**：检查InputChip关联芯片的bypass状态
- **通道验证**：验证指定Channel的bypass功能
- **状态监控**：监控bypass状态变化
- **异常处理**：处理bypass检查异常情况

---
