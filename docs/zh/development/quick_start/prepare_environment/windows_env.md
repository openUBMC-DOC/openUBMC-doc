---
date: 2025/3/29
title: Windows开发环境搭建
---
---

WSL 是Windows提供的在同一计算机上同时访问 Windows 和 Linux 的强大功能。 通过适用于 Linux 的 Windows 子系统 (WSL)，开发人员可以安装 Linux 发行版（例如 Ubuntu、OpenSUSE、Kali、Debian、Arch Linux 等），并直接在 Windows 上使用 Linux 应用程序、实用程序和 Bash 命令行工具，不用进行任何修改，也无需承担传统虚拟机或双启动设置的费用。

利用WSL安装Ubuntu，即可在Windows环境上进行openUBMC研发。

## 安装WSL+Ubuntu

在Windows环境中安装WSL，推荐参考[如何使用 WSL 在 Windows 上安装 Linux](https://learn.microsoft.com/zh-cn/windows/wsl/install)
```powershell
wsl --set-default-version 2
wsl --install -d Ubuntu-24.04
```
## Ubuntu中安装openUBMC
完成Ubuntu-24.04后，剩余的openUBMC的环境搭建可参考[Ubuntu开发环境搭建](./ubuntu_env.md)