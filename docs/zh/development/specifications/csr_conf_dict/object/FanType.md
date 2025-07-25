---
title: CSR配置字典之FanType类
date: 2025/7/22
---
 

# 📋 文档信息

| 项目 | 内容 |
|------|------|
| **文档标题** | FanType类配置字典 |
| **版本** | v1.0 |
| **创建日期** | 2025-01-27 |
| **最后更新** | 2025-01-27 |
| **维护状态** | ✅ 活跃维护 |

---

# 📋 变更历史记录

## 文档变更记录

| 版本 | 发布日期 | 变更类型 | 变更内容 | 影响范围 | 维护人员 |
|------|----------|----------|----------|----------|----------|
| v1.0 | 2025-01-27 | 初始版本 | 创建FanType类配置字典 | 全新文档 | 系统管理员 |

---

# 🎯 类概览

## FanType 类

| 属性 | 值 |
|------|----| 
| **类名称** | `FanType` |
| **功能描述** | 风扇类型识别对象，提供风扇型号识别和基础信息管理功能 |
| **所属SIG组** | thermal |
| **所属组件** | 风扇类型识别 |
| **责任人** | 热设计组 |
| **最后更新** | 2025-01-27 |
| **状态** | 🟢 正常运行 |

---

# 📊 属性定义详表

## 必选属性

| 属性名 | 类型 | 默认值 | 取值范围 | 动态关联 | 描述 | 使用场景 | 举例 | 来源 | 分类 |
|--------|------|--------|----------|----------|------|----------|------|------|------|
| `BOM` | String | "" | String | - | BOM编码 | 风扇基础信息 | `"BOM32030275"` | CSR配置 | 硬件 |
| `FrontMaxSpeed` | U32 | 0 | U32 | - | 前转子最大转速 | 风扇基础信息 | `15000` | CSR配置 | 硬件 |
| `IdentifyRangeHigh` | U32 | 0 | U32 | - | 风扇型号识别转速右区间 | 风扇型号识别 | `4750` | CSR配置 | 热设计 |
| `IdentifyRangeLow` | U32 | 0 | U32 | - | 风扇型号识别转速左区间 | 风扇型号识别 | `3230` | CSR配置 | 热设计 |
| `Index` | U8 | 0 | U8 | - | 风扇型号索引 | 风扇型号识别 | `1` | CSR配置 | 软件 |
| `IsTwins` | Boolean | false | true/false | - | 是否为双转子 | 风扇基础信息 | `false` | CSR配置 | 硬件 |
| `Name` | String | "" | String | - | 风扇型号名 | 风扇基础信息 | `"02314BLG 8038+"` | CSR配置 | 硬件 |
| `PartNumber` | String | "" | String | - | 部件编码 | 风扇基础信息 | `"02314BLG"` | CSR配置 | 硬件 |
| `RearMaxSpeed` | U32 | 0 | U32 | - | 后转子最大转速 | 风扇基础信息 | `15000` | CSR配置 | 硬件 |
| `SystemId` | U8 | 0 | U8 | - | 系统ID | 风扇基础信息 | `1` | CSR配置 | 软件 |

---

## 可选属性

| 属性名 | 类型 | 默认值 | 取值范围 | 动态关联 | 描述 | 使用场景 | 举例 | 来源 | 分类 |
|--------|------|--------|----------|----------|------|----------|------|------|------|
| `IsDefaultType` | Boolean | false | true/false | - | 是否为默认风扇型号<br/>**已废弃，新CSR无需配置** | 风扇型号识别 | `true` | CSR配置 | 软件 |

---

# 🔗 动态关联机制

## 语法规范

使用标准配置语法：

```yaml
# 风扇型号基础信息
BOM: "BOM32030275"
Name: "02314BLG 8038+"
PartNumber: "02314BLG"
Index: 1
SystemId: 1

# 风扇性能参数
FrontMaxSpeed: 15000
RearMaxSpeed: 15000
IsTwins: false

# 风扇型号识别
IdentifyRangeLow: 3230
IdentifyRangeHigh: 4750
```

---

## 关联说明

- **型号识别**: 通过IdentifyRangeLow和IdentifyRangeHigh定义识别范围
- **性能匹配**: 最大转速参数用于性能匹配和限制
- **索引管理**: Index用于风扇型号的索引管理

---

# 📂 分类标准

## 硬件属性

- **定义**：与风扇硬件规格直接相关的参数
- **特点**：BOM编码、转速规格、物理特性等
- **示例**：`BOM`, `FrontMaxSpeed`, `RearMaxSpeed`, `IsTwins`, `Name`, `PartNumber`

---

## 软件属性  

- **定义**：由软件管理和维护的风扇型号参数
- **特点**：索引管理、系统分组等
- **示例**：`Index`, `SystemId`, `IsDefaultType`

---

## 热设计属性

- **定义**：与热设计和风扇识别相关的参数
- **特点**：识别转速范围等
- **示例**：`IdentifyRangeLow`, `IdentifyRangeHigh`

---

# 📝 配置示例

## 基础风扇型号配置

```json
{
  "FanType_8038P": {
    "BOM": "BOM32030275",
    "FrontMaxSpeed": 15000,
    "IdentifyRangeHigh": 4750,
    "IdentifyRangeLow": 3230,
    "Index": 1,
    "IsTwins": false,
    "Name": "02314BLG 8038+",
    "PartNumber": "02314BLG",
    "RearMaxSpeed": 15000,
    "SystemId": 1
  }
}
```

---

## 双转子风扇型号配置

```json
{
  "FanType_8080P_Twins": {
    "BOM": "BOM32030276",
    "FrontMaxSpeed": 12000,
    "IdentifyRangeHigh": 4000,
    "IdentifyRangeLow": 3000,
    "Index": 2,
    "IsTwins": true,
    "Name": "02314BLG 8080+ Twins",
    "PartNumber": "02314BLG",
    "RearMaxSpeed": 12000,
    "SystemId": 1
  }
}
```

---

## 高性能风扇型号配置

```json
{
  "FanType_HighPerformance": {
    "BOM": "BOM32030277",
    "FrontMaxSpeed": 20000,
    "IdentifyRangeHigh": 6000,
    "IdentifyRangeLow": 5000,
    "Index": 3,
    "IsTwins": false,
    "Name": "02314BLG High Performance",
    "PartNumber": "02314BLG",
    "RearMaxSpeed": 20000,
    "SystemId": 1
  }
}
```

---

# 🔧 使用指南

## 配置步骤

1. **风扇规格调研**: 了解风扇的详细规格和性能参数
2. **BOM信息获取**: 获取风扇的BOM编码和部件信息
3. **识别范围测试**: 测试风扇的识别转速范围
4. **配置创建**: 创建对应的FanType配置
5. **验证测试**: 验证风扇型号识别功能

---

## BOM编码说明

- **格式**: 通常以"BOM"开头，后跟数字编码
- **用途**: 用于风扇的物料管理和采购
- **唯一性**: 每种风扇型号都有唯一的BOM编码

---

## 风扇型号识别原理

- **识别范围**: 通过IdentifyRangeLow和IdentifyRangeHigh定义识别范围
- **工作原理**: 设置特定转速，检测风扇的转速响应
- **判断逻辑**: 如果转速在识别范围内，则判定为该型号

---

## 双转子风扇配置

- **IsTwins**: 标识是否为双转子风扇
- **转速配置**: 双转子风扇需要配置前后转子的最大转速
- **识别差异**: 双转子风扇的识别范围可能与单转子不同

---

## 使用场景

- **风扇识别**: 自动识别风扇型号
- **性能匹配**: 根据风扇型号匹配性能参数
- **库存管理**: 管理不同型号的风扇库存
- **维护支持**: 提供风扇维护和更换支持

---

## 注意事项

- **识别范围**: 确保识别范围不重叠
- **转速准确**: 确保最大转速参数准确
- **索引唯一**: 确保Index在系统中唯一
- **废弃属性**: 注意IsDefaultType已废弃

---

## 故障排除

1. **风扇识别失败**：
   - 检查识别范围是否正确设置
   - 确认风扇转速是否正常
   - 验证识别逻辑是否正确

2. **型号匹配错误**：
   - 检查Index是否唯一
   - 确认识别范围是否有重叠
   - 验证风扇规格是否匹配

---

# 📚 相关文档

- [Fan配置](./Fan.md)
<!-- - [风扇管理](../thermal/fan_management.md)
- [风扇识别](../thermal/fan_identification.md)
- [BOM管理](../hardware/bom_management.md)  -->