---
date: 2025/2/19
title: Ubuntu开发环境搭建
---
---


在Ubuntu开发环境上搭建openUBMC环境，能够基于openUBMC所提供的工具包以及开源工具进行源码安装。

## 前置说明

为确保openUBMC的环境搭建成功，请使用具备sudo权限的用户进行openUBMC安装。

## 配置GitCode账户

在源码安装之前需要配置gitcode账户，请参考[gitcode添加密钥](https://docs.gitcode.com/docs/help/home/user_center/security_management/ssh/)：
```shell
git config --global user.name <your username>
git config --global user.email <your email>
ssh-keygen -t rsa -b 2048 -C <your email>
cat ~/.ssh/id_rsa.pub
```

## 依赖准备
1. 源码安装过程中，存在一些依赖工具，为此需要先一步添加镜像源以便快速安装对应的依赖工具。
    ```shell
    cp -a /etc/apt/sources.list /etc/apt/sources.list.bak
    sed -i "s@http://.*archive.ubuntu.com@https://mirrors.huaweicloud.com@g" /etc/apt/sources.list
    sed -i "s@http://.*security.ubuntu.com@https://mirrors.huaweicloud.com@g" /etc/apt/sources.list
    apt-get update
    ```

2. 安装依赖工具
    ```shell
    apt-get install -y vim wget git cmake gcc python3 python3-pip jq
    apt-get clean
    apt-get autoremove

    apt-get update
    apt-get upgrade -y
    apt-get install -y python3 python3-pip python3-dev git wget curl ca-certificates pkgconf libdbus-1-dev libglib2.0-dev gcc groff
    ```
    
3. 设置pip镜像源
    ```shell
    pip config --user set global.index https://mirrors.huaweicloud.com/repository/pypi
    pip config --user set global.index-url https://mirrors.huaweicloud.com/repository/pypi/simple
    pip config --user set global.trusted-host mirrors.huaweicloud.com
    ```

4. 安装openUBMC开发套件
    ```shell
    mkdir tmp
    cd tmp
    wget https://repo.openubmc.cn/v1.0.0/tools/dev_tools_v1.0.0.zip
    apt install unzip
    unzip ./dev_tools_v1.0.0.zip
    cd community_tools-master/
    unzip ./dev_tools.zip 
    cp -rf ./dev_tools/rtos_compiler /root/rtos_compiler
    cp -rf ./dev_tools/sdk /root/sdk
    cp -rf ./dev_tools/lua-format /usr/bin
    chmod +x /usr/bin/lua-format 
    ```

## Conan镜像仓配置
1. 安装conan
    目前openUBMC采用的是conan 1.x版本，推荐采用1.60.1版本进行部署。
    ```shell
    pip3 install conan==1.60.1
    conan config init
    mkdir /root/.conan/bin
    mkdir /root/.conan/data
    ```

2. Conan环境配置
    ```shell
    conan remote add openubmc_dev "https://devrepo.devcloud.cn-north-4.huaweicloud.com/artgalaxy/api/conan/cn-north-4_ad268a13b93c480087c8a1e4b0fe8b15_conan_1/" false
    conan user cn-north-4_ad268a13b93c480087c8a1e4b0fe8b15_2eb25cae2cfc433298c5b7c5dc24ca34 -p="Sj9^V^l02H" -r openubmc_dev
    ```

## bingo安装

bingo是openUBMC的构建和发布工具。基于bingo源码安装如下所示：
```shell
cd ~
git clone git@gitcode.com:openUBMC/bingo.git
cd ~/bingo
python3 build.py
pip3 uninstall script -y
cd output
apt-get install -f
dpkg -i script_x86_64.deb
pip3 install ~/bingo/output/script-0.5.221-py3-none-any.whl
```

```shell
cd ..
cp ./script_deb/deb/usr/local/bin/luajit2luac.sh /root/.conan/bin/luac
chmod +x /root/.conan/bin/luac
```

```shell
cd ~
git clone git@gitcode.com:openUBMC/manifest.git
apt-get install -f
cd ~/manifest
bingo build -t install_sdk
```

## LuaJIT安装
openUBMC的主要语言为`Lua`，`LuaJIT`是Lua语言的即时编译器。
```shell
conan install luajit/2.1.0.B010@openUBMC.release/stable -s build_type=Dt -pr profile.dt.ini -r openubmc_dev -if=deploy -g deploy 

cp deploy/luajit/usr/bin/luajit /root/.conan/bin
cp deploy/luajit/usr/lib64/liblua.so /root/.conan/bin
chmod +x /root/.conan/bin/luajit

GIT_SSL_NO_VERIFY=true 
git clone git@gitcode.com:gh_mirrors/lu/luajit2.git -b v2.1-20231117
cp -rf luajit2/src/jit ~/.conan/bin
rm -rf luajit2
```
> 至此，你已使用openUBMC的源码完成了环境搭建，可以在后续的章节中使用该环境进行开发。