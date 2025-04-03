---
date: 2025/2/19
title: 构建你的BMC
---
---

快速上手是openUBMC的特色之一，在接下来的章节中，您将会逐渐地接触如何开发一些openUBMC中常见的场景。我们推荐根据如下的学习路线开展您的openUBMC之旅。

```mermaid
flowchart LR
  A["构建你的bmc"] --> B["新增一个组件"]
  B --> C["扩展对外接口"]
  C --> D["适配一款硬件"]
```

在本篇文档中，你将学习如何构建一个属于自己的bmc软件版本。

> **注意**：<br>
>
> 在上手之前，请务必完成[《环境准备》](./prepare_environment/env_introduction.md)章节中的准备工作，避免因为环境配置错误导致无法继续。

# 获取manifest

> manifest是openUBMC中对产品的配置集，用于定义一款BMC产品具体使用的组件版本、三方库依赖关系、定制化构建脚本等。<br>具体请参考[《产品构建》](../develop_guide/product_development/product_build.md)

<!-- TODO 获取manifest方法 -->

<!--  (**待优化，伙伴docker不需要，社区docker需要**) -->

1. Git设置

    可选择HTTPS或SSH协议进行git配置，下面以SSH协议为例说明Git配置，用户个人具体配置请参照gitcode clone部分的提示。如果选用docker开发，请进入到容器内部配置git。如果是基于源码的安装，在安装过程中已经完成了git配置，因此可以跳过本小节。

    - Git配置
        ```bash
        git config --global user.email community@public.openubmc.cn
        git config --global user.name "openubmc"
        ```
    
    - 生成并查看RSA密钥
        ```bash
        ssh-keygen -t rsa -b 2048 -C community@public.openubmc.cn
        cat ~/.ssh/id_rsa.pub
        ```

    - 配置RSA密钥到SSH Key中
        复制上述cat查看的文件内容，在gitcode个人配置-安全设置-SSH公钥页面选择添加SSH公钥，设置一个名称并粘贴公钥内容，完成新建SSH公钥。详情请参考[gitcode添加密钥](https://docs.gitcode.com/docs/help/home/user_center/security_management/ssh)。
    <!--  (**待优化，伙伴docker不需要，社区docker需要**) -->

2. Conan设置(可选)
    [《环境准备》](./prepare_environment/docker_env.md#container内部署远程conan服务)章节中，社区为开发者提供了公用的Conan账户，如果您想添加新的Conan账户，可参照如下的方式。
    ```bash
    conan remote add openUBMC <url> false
    conan user <new_username> -p=<password> -r openUBMC
    ```

3. 拉取manifest代码仓
    完成Git配置后，就可以通过git clone的方式获取manifest代码。如果您使用的是Docker开发，请在执行git clone之前确保您已进入docker开发环境。

    执行git clone获取manifest代码
    ```bash
    cd /home/workspace
    git clone git@gitcode.com:openUBMC/manifest.git
    ```

# 整包构建

使用manifest能够自动化完成openUBMC的整包构建。通过使用bingo工具开启自动化构建流程。

```shell
cd /home/workspace/manifest
bingo build
```
查看manifest/output文件夹下存在rootfs_openUBMC.hpm即为整包构建成功。


<!-- ### Ubuntu 开发环境 -->

<!-- ```bash
cd manifest
bingo build -r openUBMC
``` -->

<!-- # 整包测试 -->

<!-- TODO：添加升级流程 -->

<!-- ## web页面 -->

<!-- TODO：打开web界面，登录界面，主页，设备管理界面，用户管理界面，一键收集日志 -->
