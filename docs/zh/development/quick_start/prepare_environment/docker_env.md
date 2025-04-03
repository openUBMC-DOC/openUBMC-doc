---
date: 2025/3/29
title: Docker开发环境搭建
---
---
使用openUBMC社区提供的研发Docker镜像，利用Docker强大的能力，开发者可以跳过复杂的开发环境准备工作，直接开展业务开发。我们为不同操作系统的开发者提供了不同的安装docker的教程。

1. Mac/Ubuntu Desktop用户安装docker,请参考[安装docker-desktop](#Docker-desktop)
2. Windows用户安装dokcer，请参考[WSL2安装Ubuntu24.04虚拟使用Docker](#WSL2)
3. Linux发行版用户安装dockers，请参考[安装Docker-CE](#Docker-CE)

> Docker Engine安装指南请以官方文档为准[https://docs.docker.com/engine/install/](https://docs.docker.com/engine/install/)

基于Docker的开发环境搭建流程如下所示：

```mermaid
flowchart LR
用户 --windows--> 安装WSL+Ubuntu24.04+安装Docker-CE --> 拉取openUBMC镜像
用户 --Mac/Ubuntu desktop --> 安装docker-desktop --> 拉取openUBMC镜像
用户 --Linux --> 安装Docker-CE --> 拉取openUBMC镜像
拉取openUBMC镜像 --> 创建Container实例 --> Container内部署Conan服务 --> 完成
```

# Docker安装
## <span id="Docker-desktop">安装`docker-desktop`(Mac、Ubuntu Desktop用户推荐)</span>
1. 前往docker官网下载`docker-desktop`最新发行版：[https://www.docker.com/products/docker-desktop/](https://www.docker.com/products/docker-desktop/)
2. 根据安装程序引导进行安装。
3. 安装成功后，可以打开自己操作系统的命令行，输入`docker ps`验证docker是否安装成功

```bash
> docker ps
CONTAINER ID   IMAGE     COMMAND   CREATED   STATUS    PORTS     NAMES
```

## <span id="WSL2">WSL2安装`Ubuntu24.04`虚拟机使用`Docker`(Windows用户推荐)</span>

Windows系统也可按上述步骤安装`docker-desktop`使用Docker，但更推荐使用WSL2安装Ubuntu24.04，使用Ubuntu虚拟机安装Docker,以避免Windows存在的文件系统权限问题。WSL 是Windows提供的在同一计算机上同时访问 Windows 和 Linux 的强大功能。 通过适用于 Linux 的 Windows 子系统 (WSL)，开发人员可以安装 Linux 发行版（例如 Ubuntu、OpenSUSE、Kali、Debian、Arch Linux 等），并直接在 Windows 上使用 Linux 应用程序、实用程序和 Bash 命令行工具，不用进行任何修改，也无需承担传统虚拟机或双启动设置的费用。

1. WSL2安装Ubuntu24.04
    ```powershell
    wsl --set-default-version 2
    wsl --install -d Ubuntu-24.04
    ```
    > 如果在本步骤中出现错误，请确保您的操作系统支持WSL，具体请参考[如何使用 WSL 在 Windows 上安装 Linux](https://learn.microsoft.com/zh-cn/windows/wsl/install)

2. 重启系统后打开WSL设置Ubuntu系统账号密码
    ```powershell
    wsl
    ```
3. 设置root用户密码并设置root用户为WSL默认用户
    ```bash
    sudo passwd root
    su root
    ```
    在/etc/wsl.conf文件中添加内容
    ```bash
    [user]
    default=root
    ```
4. 重启WSL
    ```powershell
    wsl --shutdown
    wsl
    ```
至此我们已经在windows上安装了Ubuntu环境，后续请在`WSL-Ubuntu:24.04`虚拟机中参照[安装Docker-CE](#Docker-CE)章节的内容安装Docker-CE。

## <span id="Docker-CE">安装`Docker-CE`(Ubuntu、其他Linux发行版用户推荐)</span>

`Docker-CE`是Docker在Linux上的版本。大部分Linux发行版本身的镜像仓中并没有直接的安装包，因此需要将Docker的镜像来源添加后才可安装。

此处以Ubuntu amd64架构作为例子，其他Linux发行版请参考Docker官方文档[https://docs.docker.com/engine/install/](https://docs.docker.com/engine/install/)

### 方式一：通过华为云开源镜像站进行安装（推荐）

> 安装流程来源于[https://mirrors.huaweicloud.com/mirrorDetail/5ea14d84b58d16ef329c5c13](https://mirrors.huaweicloud.com/mirrorDetail/5ea14d84b58d16ef329c5c13)

1. 如果之前安装了非docker-ce的Docker引擎，则需要卸载非`docker-ce`的Docker引擎。通常可以通过执行`docker version`来查看是否存在`Server: Docker Engine - Community`字段，若存在则可跳过`docker-ce`的安装。

    ```bash
    sudo apt-get remove docker docker-engine docker.io
    ```
2. 安装Docker引擎的依赖
    ```bash
    sudo apt-get install apt-transport-https ca-certificates curl gnupg2 software-properties-common
    ```

3. 信任Docker的GPG公钥:

    ```bash
    curl -fsSL https://mirrors.huaweicloud.com/docker-ce/linux/ubuntu/gpg | sudo apt-key add -
    ```

4. 添加软件仓库：

    ```bash
    sudo add-apt-repository "deb [arch=amd64] https://mirrors.huaweicloud.com/docker-ce/linux/ubuntu $(lsb_release -cs) stable"
    ```

5. 安装`docker-ce`

    ```bash
    sudo apt-get update
    sudo apt-get install docker-ce
    ```

6. 安装成功后，可以打开命令行，输入`docker ps`验证Docker是否安装成功

    ```bash
    > docker ps
    CONTAINER ID   IMAGE     COMMAND   CREATED   STATUS    PORTS     NAMES
    ```

### 方式二：通过Docker官方镜像站进行安装

当然您可以根据需求选用Docker官方的镜像进行安装。详情请参考Docker官网进行安装[https://docs.docker.com/engine/install/ubuntu/](https://docs.docker.com/engine/install/ubuntu/)


# 拉取openUBMC开发Docker镜像
在完成Docker安装后，可以通过拉取openUBMC的Docker镜像快速完成环境的搭建。


1. 打开命令行，运行`docker pull`拉取镜像

    ```bash
    docker pull swr.cn-north-4.myhuaweicloud.com/openubmc/ubuntu:24.04.1
    ```

2. 运行`docker image ls`查看镜像是否加载成功

    ```bash
    > docker image ls
    REPOSITORY                                         TAG       IMAGE ID       CREATED       SIZE
    swr.cn-north-4.myhuaweicloud.com/openubmc/ubuntu   24.04.1   --   3 days ago    2.33GB
    ```

# 创建Container实例

1. 在主机侧先创建工作文件夹，作为主机侧和Container侧共享的文件夹，方便代码和构建产物管理。以Linux环境为例：

    ```bash
    mkdir /root/workspace
    ```
    如果您使用的是windows+docker_desktop方案，您可以在windows电脑中创建一个类似的文件夹，便于代码的管理。

2. 运行`docker run`创建Container实例`openubmc`

    ```bash
    docker run -d --privileged=true --mount type=bind,source=/root/workspace,target=/home/workspace  --name openubmc swr.cn-north-4.myhuaweicloud.com/openubmc/ubuntu:24.04.1 conan_server &
    ```

    参数说明：  
    - `-d` 让container在后台运行，需要构建BMC时可以复用Container，避免每次构建都重复创建Container.
    - `--privileged=true` 使容器内的root用户真正拥有了root权限，否则容器中的root用户只是一个外部普通用户权限。
    - `--mount` 将上述在宿主机创建的工作文件夹`/root/workspace`与Container中的`/home/workspace`链接作为同步文件夹。

3. 通过`docker ps`查看创建的实例，可以看到`container id`对应的Container状态

    ```bash
    > docker ps
    CONTAINER ID   IMAGE                                                      COMMAND          CREATED              STATUS              PORTS     NAMES
    7e83bed8fcfe   swr.cn-north-4.myhuaweicloud.com/openubmc/ubuntu:24.04.1   "conan_server"   About a minute ago   Up About a minute             openubmc
    ```

4. 通过`docker exec -it`进入Container进行操作

    ```bash
    docker exec -it openubmc /bin/bash
    ```

    ```bash
    > ls
    bin  boot  dev  etc  home  lib  lib32  lib64  libx32  media  mnt  opt  proc  root  run  sbin  srv  sys  tmp  usr  var
    ```

    必要时，可输入`exit`退出Container。之后可通过`docker exec -it`再次进入Container

    ```bash
    exit
    ```

# 控制Container的运行状态

在重新启动os后，Container便会停止操作，此时可以通过`docker start`重新拉起Container

```bash
docker start openubmc
```

执行完毕后，可以通过`docker ps`查询状态

```bash
> docker ps
CONTAINER ID   IMAGE                                                      COMMAND          CREATED              STATUS              PORTS     NAMES
7e83bed8fcfe   swr.cn-north-4.myhuaweicloud.com/openubmc/ubuntu:24.04.1   "conan_server"   About a minute ago   Up About a minute             openubmc
```

# Container内部署远程conan服务
openUBMC升级包和组件构建需要依赖已构建的conan制品，这部分制品放置在远程conan服务器中，需要在Container内配置，以连接远程conan服务器  
```bash
conan config init
conan remote add openubmc_dev "https://devrepo.devcloud.cn-north-4.huaweicloud.com/artgalaxy/api/conan/cn-north-4_ad268a13b93c480087c8a1e4b0fe8b15_conan_1/" false
conan user cn-north-4_ad268a13b93c480087c8a1e4b0fe8b15_2eb25cae2cfc433298c5b7c5dc24ca34 -p="Sj9^V^l02H" -r openubmc_dev
```