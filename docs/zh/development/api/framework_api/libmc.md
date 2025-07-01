---
date: 2025/06/27
title: libmc 基础库
---
---

libmc基础库是openUBMC微组件架构中的通用哭。它提供了丰富的功能组件，帮助开发者快速进行组件开发。

# 功能模块

[**`mc.context`上下文机制**](context.md):

提供完整的上下文机制。

[**`mc.lru`LRU算法库**](lru.md):

提供Lua版本的LRU算法库。

[**`mc.privilege`权限控制库**](privilege.md):

提供一套权限控制库，用于检查接口权限。

[**`mc.utils`工具库**](utils.md)：

提供一系列的封装函数，简化开发流程。

[**`mc.utils_core`C库封装库**](utils_core.md)：

提供一系列C函数的Lua封装函数，简化开发流程。

[**`mc.worker_core`后台工作线程库**](worker_core.md)：

提供后台工作线程Lua封装库，支持创建后台工作线程。