---
date: 2025/3/10
title: 通用
---
---

# openUBMC 是什么？
openUBMC是一款架构领先、开发友好、开放标准的算力设备开源管理软件，目标是面向全场景、全连接、全智能时代，基于开源的方式，提供一个开放的、易用的管理软件开发平台，促进算力设备管理产业的繁荣发展。

# openUBMC有哪些SIG组？要如何加入？
目前openUBMC社区由多个SIG组（special interest group）组成，分别针对特定的技术主题或项目成立。每个SIG在GitCode上都会拥有一个或多个仓库，SIG的交付成果会保存在这些仓库内。SIG成员可以在仓库内提交Issue、解决问题、参与评审等，推动交付成果成为openUBMC社区发行的一部分，SIG全景图请见[SIG中心](https://website.openubmc.cn/sig)。
您可以通过订阅SIG邮件、参加公开例会或直接联系SIG maintainer，加入心仪的SIG。

# 新产品如何导入？
新适配一款产品/机型可参考开发文档[《新增产品》](../develop_guide/product_development/add_new_product.md)。

# BMC如何收集日志？

方法一：登录BMC网页，点击“一键收集”即可。
方法二：ssh登录BMC，执行`ipmcget -d d`，收集完成后，在`/tmp`目录取日志压缩包。