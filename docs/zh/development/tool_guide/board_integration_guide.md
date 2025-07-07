---
date: 2025/07/02
title: BMC Studio板卡适配指南
---
---
本文档主要介绍如何适配板卡。

# 使用前准备

- 已安装bingo工具。

- BMC Studio工具能正常启动。

- 已创建工作空间并进行一键仓库部署或手动导入业务组件的`MDS`文件、`vpd`、`mdb_interface`和`rackmount`代码仓到工作空间。

# 拓扑视图化

当前将CSR页面划分为“管理视图”，“业务视图”和“告警事件”三大板块，大大提升了配置页面的易用性。

# 板卡适配

以[适配一款硬件](../quick_start/integrate_a_device.md)为例：

1. 在BMC Studio首页，选择CSR，进入CSR配置界面。

    ![进入CSR](../images/board_integration_guide/CSR.png)

2. 在vpd仓库进入`vendor/Huawei/Server/Kunpeng/openUBMC`路径，选择`root.sr`文件。

    ![root.sr文件](../images/board_integration_guide/root.sr文件.png)

3. 将LM75芯片拖拽到I2c_8上。

    ![拖拽LM75](../images/board_integration_guide/拖拽LM75.png)

4. 拖拽完成后，单击M75芯片上方的扳手图标，配置参数，鼠标停在对应字段的"?"图标上即可查看字段类型和描述。

    ![点击扳手图标进行配置](../images/board_integration_guide/点击扳手图标进行配置.png)

    ![描述信息显示](../images/board_integration_guide/描述信息显示.png)

    - 配置基本信息：填写“器件别名”,并自定义`properties`中的`Address`、`AddrWidth`、`OffsetWidth`参数。
    ![配置LM75](../images/board_integration_guide/配置LM75.png)
    - 配置传感器读数：按照属性进行配置，选择`Scanner`，配置“名称”、“偏移”、“长度”、“掩码”、“扫描周期”，配置完成后，单击“操作”列下的“保存”按钮。
    ![配置LM75的读取器](../images/board_integration_guide/配置LM75的读取器.png)

5. 选择业务视图，进入软件对象配置页面。

    ![功能器件配置](../images/board_integration_guide/功能器件配置.png)

6. 单击左上角“+新增”按钮，弹出“新增功能器件”窗口。
7. 搜索`Entity`，并进行配置。

    ![新增Entity](../images/board_integration_guide/新增Entity.png)

    ![配置Entity](../images/board_integration_guide/配置Entity.png)

8. 新增`ThresholdSensor`进行配置。
    - 对于需要使用动态应用的场景，在下拉框中选择动态引用，并关联到对应的对象。
    - 对于需要使用数据同步的场景，在下拉框中选择数据同步，并关联到对应`Scanner`的`value`值。

    ![配置动态引用](../images/board_integration_guide/配置动态引用.png)

    ![配置数据同步](../images/board_integration_guide/配置数据同步.png)

9. 配置完成后，在管理视图中单击“查看代码”，即可查看新增CSR配置的内容。

    ![点击查看代码](../images/board_integration_guide/点击查看代码.png)

    ![查看代码结果](../images/board_integration_guide/查看代码结果.png)

# CSR可视化配置

以[板卡适配](../develop_guide/feature_development/board_integration.md)为例：

1. 在BMC Studio首页，选择CSR，进入CSR配置界面。

    ![进入CSR](../images/board_integration_guide/CSR.png)

2. 新增组件，模板选择"RiserCard"，具体操作方法可参考《[BMC Studio用户指南](bmc_studio_tool.md)》中的“配置CSR模块”章节。
3. 添加“I2c总线”。

    ![添加I2c总线](../images/board_integration_guide/添加I2c总线.png)

4. 将器件和连接器拖拽到总线上或9545芯片的不同`channel`上，创建拓扑并进行配置，配置完成后，拓扑和Riser卡拓扑图一致。

    ![拓扑生成结果](../images/board_integration_guide/拓扑生成结果.png)

    > **说明**：<br>
    > 如果需要将总线传到`Connector`中，可以拖拽总线连接到`Connector`。<br>
    ![将总线传入Connector](../images/board_integration_guide/将总线传入Connector.png)
    > 将光标移动到总线上，并单击红色叉号，可以删除这条传入的总线。<br>
    ![删除传入Connector的总线](../images/board_integration_guide/删除传入Connector的总线.png)
    > 单击右侧“查看代码”可查看生成的CSR内容。<br>
    ![拓扑生成代码](../images/board_integration_guide/拓扑生成代码.png)

5. 双击框图的空白处配置板卡对象`RiserCard_1`。

    ![配置RiserCard](../images/board_integration_guide/配置RiserCard.png)

6. 在页面上方选择“业务视图”配置`Chip_MCU`和`MCU`升级的对象。

    ![MCUFirmware添加](../images/board_integration_guide/MCUFirmware添加.png)

    ![配置MCU升级对象](../images/board_integration_guide/配置MCU升级对象.png)

7. 配置`Eeprom_IEU`并在业务视图中配置`SRUpgrade_1`对象，由于`SRUpgrade_1`对象的`WriteProtect`需要从`Pca9555`芯片获取，因此需要在`pca9555`芯片上配置读取器`Scanner`类型对象。

    ![配置MCUAccessor](../images/board_integration_guide/配置MCUAccessor.png)

    ![配置MCUScanner](../images/board_integration_guide/配置MCUScanner.png)

# 事件定制

以[板卡适配](../develop_guide/feature_development/board_integration.md)中配置Riser卡电源失效事件为例：

配置事件前，需先配置要关联的组件，
当前组件为Riser卡，如果配置Riser卡的电子标签信息和部件信息，需要在业务视图中完成`Fru_IEU`对象和`FruDate_IEU`对象的配置。
> **说明**：<br>
> `Fru_IEU`对象的每个属性的配置描述可以参考[板卡适配](../develop_guide/feature_development/board_integration.md)中的“对象配置 > fru类”中的`Fur`。<br>
> `FruData_IEU`对象的每个属性的配置描述可参考[板卡适配](../develop_guide/feature_development/board_integration.md)中的“对象配置 > fru类”中的`FruData`。

    ![告警所需对象配置](../images/board_integration_guide/告警所需对象配置.png)

1. 在CSR配置页面选择“告警事件”，并选择需要配置的告警项。

    ![选择告警事件模板](../images/board_integration_guide/选择告警事件模板.png)

2. 对内容进行配置，Reading字段取值可以从Scanner对象获取。

    ![配置告警读值](../images/board_integration_guide/配置告警读值.png)

    ![配置告警内容](../images/board_integration_guide/配置告警内容.png)

3. 创建事件需要关联`Component`，在事件配置中选择`Component`配置关联。

    ![告警与器件关联](../images/board_integration_guide/告警与器件关联.png)

4. 如果需要配置新的事件告警，可以在页面右上角选择自定义添加，手动配置告警。`EvenKeyld`需要手动配置，告警信息和修复信息分别支持10个参数。
    
    ![自定义告警配置](../images/board_integration_guide/自定义告警配置.png) 

# 告警可视化配置

告警事件页面支持查看现有告警定义及告警描述信息，同时也可以直观查看当前板卡中已配置的告警内容。

![告警事件总览](../images/board_integration_guide/告警事件总览.png) 

> **说明**：<br>
> 特性需要较高版本的社区vpd仓，对于历史版本的工作空间，可以手动下载社区[vpd仓库](https://gitcode.com/openUBMC/vpd)中`vendor`路径下的`event_def.json`文件，放在工作空间中的`vpd/vendor`路径下。<br>
> 支持从预定义模板添加现有事件，添加事件自动关联事件ID和类型。



 
  