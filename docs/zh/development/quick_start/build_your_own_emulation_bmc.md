---
date: 2025/3/21
title: 构建仿真BMC
---
---
openUBMC提供仿真环境，用户可以基于这个平台进行开发测试。
> 说明：
> 
> 为了保证该章节学习的完整性，请确保您已经完成了，如下两盘文章的学习：
> 
> 1、[《安装Docker镜像》](https://gitcode.com/openUBMC/docs/blob/main/docs/zh/development/quick_start/prepare_environment/docker_env.md)，使用openUBMC社区提供的研发Docker镜像，利用Docker强大的能力，开发者可以跳过复杂的开发环境准备工作，直接开展业务开发。我们为不同操作系统的开发者提供了不同的安装docker的教程。
> 
> 2、[《构建你的BMC》](https://gitcode.com/openUBMC/docs/blob/main/docs/zh/development/quick_start/build_your_own_bmc.md)，本文假设用户已创建docker容器，以下操作均在docker容器中进行。

1. 仿真包构建
    ```bash
    cd /home/workspace/manifest/build
    bingo build -q
    ```
	查看manifest/output/packet/inner文件夹下存在openUBMC_qemu_default.cpio.gz和zImage_openUBMC即为构建成功。
    ![image](../images/emulation/仿真包构建.png) 
1. 仿真环境拉起
    ```bash
    cd /home/workspace/manifest/build/works/packet/qemu_shells
    python3 VEmake_1711.py -w 1711 -d manifest项目地址 -b openUBMC -q manifest项目地址/temp/qemu
    ```
    ![image](../images/emulation/仿真环境拉起.png) 
	- qemu启动后，会自动进入仿真BMC的串口环境及打印，和真实环境操作一致，这时可以通过串口登录BMC系统。
    ![image](../images/emulation/仿真串口日志.png)
    5-7分钟，仿真环境可以正常访问：
    - web登录形式：https://ip:10443，用户名：Administrator，密码：********
    - ssh登录方式：ssh Administrator@ip -p 10022
    ![image](../images/emulation/仿真ssh登录.png)
    - telnet登录方式：telnet ip 10023
     ![image](../images/emulation/仿真telnet登录.png)
    - 仿真各端口映射：
    
      |ssh  |web  |ipmi  |snmp  |  telnet|
      |--|--|--|--|--|
      | 10022 |10443  |10623  |10161  |10023  |
 1. qemu进程退出方式
 
 	摁下`ctrl + a`后松开按键，再次摁下`x`即可推出qemu串口打印进程。