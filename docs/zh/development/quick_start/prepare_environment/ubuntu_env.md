---
date: 2025/4/8
title: Ubuntu开发环境搭建
---
---

在Ubuntu开发环境上搭建openUBMC环境，能够基于openUBMC所提供的工具包以及开源工具进行源码安装。

> [!NOTE]
> 部分安装操作以及工具命令依赖`sudo`权限，请使用具备`sudo`权限的用户进行openUBMC安装与开发。

# 配置GitCode账户

在源码安装之前需要配置gitcode账户，请参考[gitcode添加密钥](https://docs.gitcode.com/docs/help/home/user_center/security_management/ssh/)：

```shell
git config --global user.name <your username>
git config --global user.email <your email>
ssh-keygen -t rsa -b 2048 -C <your email>
cat ~/.ssh/id_rsa.pub
```
> **注意**：<br>
> 提交PR时，机器人会基于`git config`设置的邮箱检查签署CLA状态。请保持邮箱地址一致。

由于安全原因，gitcode要求https下载时设置个人令牌，可以通过git设置，使用ssh替换https下载：

```shell
git config --global url."git@gitcode.com:".insteadof "https://gitcode.com/"
```

# 开发者环境准备
1. 拉取manifest仓代码到本地工作空间。
    ```shell
    mkdir workspace
    cd workspace
    git clone git@gitcode.com:openUBMC/manifest.git
    ```

2. 之后，开发者需前往[openUBMC社区软件应用中心](https://openubmc.cn/marketplace/bmcsdk)下载bmcsdk，并将下载的bmcsdk文件存放在manifest代码仓目录下。然后，执行脚本文件进行环境初始化（此命令依赖bmcsdk.zip中的hpm_tools、rtos_compiler、sdk，以及lua-format）。
    ```shell
    cd manifest
    python3 init.py -path ./bmc_sdk.zip
    ```

3. 上述步骤执行成功后，开发者需通过登录openUBMC的远程Conan仓，用于在构建时获取所需的组件。
    ```shell
    conan user <openUBMC社区用户名> -p <openUBMC社区用户密码> -r openubmc_dev
    ```
> 至此，你已使用openUBMC的初始化脚本完成了环境搭建，可以在后续的章节中使用该环境进行开发。