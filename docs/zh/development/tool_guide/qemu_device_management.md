---
date: 2025/06/28
title: BMC Studio Qemu设备管理使用指南
---
---
本文档主要介绍如何管理Qemu虚拟机。

# 使用前准备

- 安装QEemu

    - 使用VS Code插件安装。具体操作方法请参考[BMC Studio插件使用说明](plugin_usage.md)。

- 准备镜像文件


    - 通过openUBMC应用市场下载预制镜像：在“Qemu设备管理”配置虚拟机参数时，仿真镜像来源选择“应用市场”。

    - 本地下载：单击[Qemu镜像](https://www.openubmc.cn/marketplace/QEMU)，下载对应版本的镜像文件到本地（镜像文件通常以`.cpio.gz`为后缀）。

# 配置Qemu虚拟机

1. 在BMC Studio首页，单击右上角“设备管理”按钮，进入“接入设备管理”界面。

    ![接入设备管理按钮](../images/qemu_device_management/接入设备管理按钮.png)

2. 在“Qemu设备管理”区域单击“配置”。

    ![QEMU配置页面](../images/qemu_device_management/QEMU配置页面.png)

3. 参考以下内容设置虚拟机参数。

    - **机型**：自定义标识名称，例如：`MyUbuntuVM`。
    - **模拟环境CPU核心数**：分配的计算核心（建议 ≤ 物理核心数），例如：`2`。
    - **模拟环境内存**：分配的内存（单位：GB），例如：`4`。
    - **仿真镜像来源**：选“应用市场/Ubuntu镜像/本地文件”，例如：`ubuntu-22.04.iso`。   

        > **说明**：<br>
        > 应用市场：连接openUBMC应用市场自动预装系统的官方镜像。<br>
        > 本地镜像：需要提前上传至BMC Studio的镜像目录。
        > Ubuntu镜像：如果您已经通过“应用市场”预装了镜像或通过“本地镜像”方式上传了镜像，可选择此项。

    - **网络端口**：设置SSH/HTTPS/IPMI/SNMP访问端口，例如：`SSH:2222`。

# 启动和使用虚拟机

启动虚拟机的操作方法如下：

1. 在BMC Studio首页，单击右上角第一个图标“设备管理”按钮，进入“接入设备管理”界面。
2. 在“Qemu设备管理”区域选择虚拟机，单击“启动”，启动时间预计需要3~5分钟左右。

    ![QEMU启动中](../images/qemu_device_management/QEMU启动中.png)

3. 等待状态显示为蓝色时，表示启动成功。启动完成后，相关参数含义请参考以下内容：

    ![QEMU已启动](../images/qemu_device_management/QEMU已启动.png)

    - **重新启动**：重启虚拟机。
    - **停止**：强制关闭虚拟机。长时间不使用虚拟机时，可以使用此功能释放CUP/内存。
    - **连接**：通过SSH终端访问（需配置端口），具体SSH连接方法请参考[BMC Studio SSH连接功能指南](ssh_connection.md)。
    - **BMC登录**：通过浏览器访问仿真BMC设备Web图形界面。  

> **说明**：<br>
> 删除虚拟机的配置不会清除镜像文件。