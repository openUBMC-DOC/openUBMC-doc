---
title: CSR配置字典之Contact类
date: 2025/7/22
---


# 📋 文档信息

| 项目 | 内容 |
|------|------|
| **文档标题** | Contact类配置字典 |
| **版本** | v1.0 |
| **创建日期** | 2025-01-27 |
| **最后更新** | 2025-01-27 |
| **维护状态** | ✅ 活跃维护 |

---

# 📋 变更历史记录

## 文档变更记录

| 版本 | 发布日期 | 变更类型 | 变更内容 | 影响范围 | 维护人员 |
|------|----------|----------|----------|----------|----------|
| v1.0 | 2025-01-27 | 初始版本 | 创建Contact类配置字典 | 全新文档 | 系统管理员 |

---

# 🎯 类概览

## Contact 类

| 属性 | 值 |
|------|----| 
| **类名称** | `Contact` |
| **功能描述** | 联系方式对象，提供官网、技术支持、邮箱、电话等联系信息，主要用于白牌包升级和Web展示 |
| **所属SIG组** | system |
| **所属组件** | 联系信息 |
| **责任人** | 系统管理组 |
| **最后更新** | 2025-01-27 |
| **状态** | 🟢 正常运行 |

---

# 📊 属性定义详表

## 必选属性

| 属性名 | 类型 | 默认值 | 取值范围 | 动态关联 | 描述 | 使用场景 | 举例 | 来源 | 分类 |
|--------|------|--------|----------|----------|------|----------|------|------|------|
| `OfficalWeb` | String | - | String | - | 官网 | 用于白牌包升级 | `"https://openubmc.cn/"` | CSR配置 | 软件 |
| `SupportWeb` | String | - | String | - | 技术支持网站 | 用于白牌包升级 | `"https://openubmc.cn/"` | CSR配置 | 软件 |
| `Email` | String | - | String | - | 邮箱 | 用于白牌包升级 | `"tc@public.openubmc.cn"` | CSR配置 | 软件 |
| `Phone` | String | - | String | - | 电话 | 用于白牌包升级 | `""` | CSR配置 | 软件 |
| `Copyright` | String | - | String | - | 版权 | 用于Web展示 | `"Huawei Technologies Co., Ltd. 2022-2025. All rights reserved."` | CSR配置 | 软件 |
| `DefaultCopyright` | String | - | String | - | 默认版权 | 用于恢复CSR配置的默认版权信息 | `"Huawei Technologies Co., Ltd. 2022-2025. All rights reserved."` | CSR配置 | 软件 |
| `QRCodeSupported` | Boolean | - | Boolean | - | Web是否支持显示文档二维码标志位 | 用于Web展示 | `true` | CSR配置 | 软件 |

---

## 可选属性

| 属性名 | 类型 | 默认值 | 取值范围 | 动态关联 | 描述 | 使用场景 | 举例 | 来源 | 分类 |
|--------|------|--------|----------|----------|------|----------|------|------|------|
| `KVMClientDownloadLink` | String | - | String | - | 独立KVM客户端下载链接信息<br/>（BMCV2场景有使用，V2有独立的Java程序，可以进行账号和密码登录。V3未使用） | 用于白牌包升级 | `""` | CSR配置 | 软件 |

---

# 🔗 动态关联机制

## 语法规范

使用标准配置语法：

```yaml
# 网站信息
OfficalWeb: "https://openubmc.cn/"
SupportWeb: "https://openubmc.cn/"

# 联系信息
Email: "tc@public.openubmc.cn"
Phone: ""

# 版权信息
Copyright: "Huawei Technologies Co., Ltd. 2022-2025. All rights reserved."
DefaultCopyright: "Huawei Technologies Co., Ltd. 2022-2025. All rights reserved."

# 功能支持
QRCodeSupported: true

# 可选配置
KVMClientDownloadLink: ""
```

---

## 关联说明

- **网站信息**: OfficalWeb和SupportWeb提供官网和技术支持网站
- **联系信息**: Email和Phone提供联系方式
- **版权信息**: Copyright用于Web展示，DefaultCopyright用于恢复默认设置
- **功能支持**: QRCodeSupported控制二维码显示功能

---

# 📂 分类标准

## 硬件属性

- **定义**：当前版本无硬件属性
- **特点**：所有属性都是软件管理相关
- **示例**：无

---

## 软件属性  

- **定义**：由软件管理和维护的联系信息参数
- **特点**：网站信息、联系方式、版权信息等
- **示例**：所有属性都是软件属性

---

# 📝 配置示例

## 基础联系信息配置

```json
{
  "Contact_Basic": {
    "OfficalWeb": "https://openubmc.cn/",
    "SupportWeb": "https://openubmc.cn/",
    "Email": "tc@public.openubmc.cn",
    "Phone": "",
    "Copyright": "Huawei Technologies Co., Ltd. 2022-2025. All rights reserved.",
    "DefaultCopyright": "Huawei Technologies Co., Ltd. 2022-2025. All rights reserved.",
    "QRCodeSupported": true
  }
}
```

---

## 开源项目联系信息配置

```json
{
  "Contact_OpenSource": {
    "OfficalWeb": "https://openubmc.cn/",
    "SupportWeb": "https://openubmc.cn/docs/",
    "Email": "community@openubmc.cn",
    "Phone": "",
    "Copyright": "OpenUBMC Community 2022-2025. All rights reserved.",
    "DefaultCopyright": "OpenUBMC Community 2022-2025. All rights reserved.",
    "QRCodeSupported": true,
    "KVMClientDownloadLink": ""
  }
}
```

---

## 企业版联系信息配置

```json
{
  "Contact_Enterprise": {
    "OfficalWeb": "https://enterprise.example.com/",
    "SupportWeb": "https://support.example.com/",
    "Email": "support@example.com",
    "Phone": "+1-800-123-4567",
    "Copyright": "Example Corporation 2022-2025. All rights reserved.",
    "DefaultCopyright": "Example Corporation 2022-2025. All rights reserved.",
    "QRCodeSupported": true,
    "KVMClientDownloadLink": "https://support.example.com/downloads/kvm-client.jar"
  }
}
```

---

## 多语言联系信息配置

```json
{
  "Contact_Multilingual": {
    "OfficalWeb": "https://global.example.com/",
    "SupportWeb": "https://support.example.com/zh-cn/",
    "Email": "support-cn@example.com",
    "Phone": "+86-400-123-4567",
    "Copyright": "示例公司 2022-2025. 保留所有权利.",
    "DefaultCopyright": "Example Corporation 2022-2025. All rights reserved.",
    "QRCodeSupported": true,
    "KVMClientDownloadLink": "https://support.example.com/downloads/kvm-client-cn.jar"
  }
}
```

---

## 云服务联系信息配置

```json
{
  "Contact_CloudService": {
    "OfficalWeb": "https://cloud.example.com/",
    "SupportWeb": "https://docs.cloud.example.com/",
    "Email": "cloud-support@example.com",
    "Phone": "+1-888-CLOUD-99",
    "Copyright": "Cloud Services Inc. 2022-2025. All rights reserved.",
    "DefaultCopyright": "Cloud Services Inc. 2022-2025. All rights reserved.",
    "QRCodeSupported": true,
    "KVMClientDownloadLink": "https://downloads.cloud.example.com/kvm/latest/client.jar"
  }
}
```

---

# 🔧 使用指南

## 配置步骤

1. **网站信息配置**：设置OfficalWeb和SupportWeb
2. **联系方式配置**：设置Email和Phone
3. **版权信息配置**：设置Copyright和DefaultCopyright
4. **功能支持配置**：设置QRCodeSupported
5. **可选功能配置**：根据需要设置KVMClientDownloadLink
6. **信息验证**：验证所有联系信息的有效性

---

## 网站信息管理

- **OfficalWeb**: 官方网站地址，用于用户了解产品信息
- **SupportWeb**: 技术支持网站，用于用户获取技术支持
- **URL格式**: 确保URL格式正确，包含协议（http/https）
- **可访问性**: 确保网站地址可以正常访问

---

## 联系方式管理

- **Email**: 技术支持邮箱，用于用户反馈问题
- **Phone**: 技术支持电话，可以为空字符串
- **格式规范**: 邮箱格式应符合标准，电话格式应包含国际区号

---

## 版权信息管理

- **Copyright**: 当前版权信息，在Web界面显示
- **DefaultCopyright**: 默认版权信息，用于恢复默认设置
- **年份更新**: 版权年份应及时更新
- **法律合规**: 确保版权信息符合法律要求

---

## 功能支持配置

- **QRCodeSupported**: 控制Web界面是否显示文档二维码
- **二维码功能**: 用于快速访问文档和帮助信息
- **用户体验**: 提高用户获取信息的便利性

---

## KVM客户端支持

- **KVMClientDownloadLink**: KVM客户端下载链接
- **版本兼容**: V2版本使用，V3版本通常不使用
- **Java程序**: 独立的Java程序，支持账号密码登录

---

## 使用场景

- **白牌包升级**: 联系信息用于白牌包升级过程
- **Web展示**: 版权信息和二维码在Web界面展示
- **技术支持**: 用户通过联系信息获取技术支持
- **品牌展示**: 展示产品品牌和厂商信息

---

## 注意事项

- **信息准确性**: 确保所有联系信息准确有效
- **及时更新**: 定期更新联系信息和版权信息
- **安全考虑**: 避免暴露敏感的内部联系信息
- **国际化**: 考虑不同地区的联系方式差异

---

## 故障排除

1. **联系信息无效**：
   - 检查网站地址是否可以访问
   - 确认邮箱地址格式是否正确
   - 验证电话号码格式是否正确

2. **版权信息显示异常**：
   - 检查Copyright字符串是否正确
   - 确认Web界面是否正确读取版权信息
   - 验证字符编码是否正确

3. **二维码不显示**：
   - 检查QRCodeSupported设置是否为true
   - 确认Web界面是否支持二维码功能
   - 验证二维码生成逻辑是否正常

---

## 性能优化

- **信息缓存**: 缓存联系信息，减少重复读取
- **Web优化**: 优化Web界面的信息显示效果
- **国际化支持**: 支持多语言的联系信息显示

---

# 📚 相关文档

- [Product配置](./Product.md)
<!-- - [Web界面配置](../web/web_interface.md)
- [白牌包升级](../firmware/white_label_upgrade.md)
- [版权管理](../legal/copyright_management.md)  -->
