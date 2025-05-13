# IPMI 标准命令

## App 类命令（NetFN：06h）

|命令描述|网络功能码（NetFN）|命令字（Cmd）|备注|
|:--|:--|:--|:--|
|Get Device ID|App 06h|01h||
|Cold Reset|App 06h|02h||
|Get Self Test Results|App 06h|04h|
|Set SCPI Power State|App 06h|06h|
|Get SCPI Power State|App 06h|07h|
|Get Device GUID|App 06h|08h|
|Reset Watchdog Timer|App 06h|22h|
|Set Watchdog Timer|App 06h|24h|
|Get Watchdog Timer|App 06h|25h|
|Set BMC Global Enables|App 06h|2Eh|
|Get BMC Global Enables|App 06h|2Fh|
|Clear Message Flags|App 06h|30h|
|Get Message Flags|App 06h|31h|
|Get Message|App 06h|33h|
|Send Message|App 06h|33h|
|Read Event Message Buffer|App 06h|35h|
|Get BT Interface Capabilities|App 06h|36h|
|Get System GUID|App 06h|37h|
|Get Channel Authentication Capabilities|App 06h|38h|
|Get Session Chanllenge|App 06h|39h|
|Activate Session|App 06h|3Ah|
|Set Session Privilege Level|App 06h|3Bh|
|Close Session|App 06h|3Ch|
|Get Session Info|App 06h|3Dh|
|Set Channel Access|App 06h|40h|
|Get Channel Access|App 06h|41h|
|Get Channel Info|App 06h|42h|
|Set User Access|App 06h|43h|
|Get User Access|App 06h|44h|
|Set User Password|App 06h|47h|
|Activate Payload|App 06h|48h|
|Deactivate Payload|App 06h|49h|
|Get Payload Activation Status|App 06h|4Ah|
|Get Payload Instance Info|App 06h|4Bh|
|Set User Payload Access|App 06h|4Ch|
|Get User Payload Access|App 06h|4Dh|
|Get Channel Payload Support|App 06h|4Eh|
|Get Channel Payload Version|App 06h|4Fh|
|Master Write-Read Command|App 06h|52h|
|Get Channel Cipher Suites|App 06h|54h|
|Suspeng/Resume Payload Encryption|App 06h|55h|
|Set Channel Security Keys|App 06h|56h|
|Get System Interface Capabilities|App 06h|57h|
|Set System Info Parameters|App 06h|58h|
|Get System Info Parameters|App 06h|59h|

## Chassis 类命令（NetFN：00h）

|命令描述|网络功能码（NetFN）|命令字（Cmd）|备注|
|:--|:--|:--|:--|
|Get Chassis Capabilities|Chassis 00h|00h|
|Get Chassis Status|Chassis 00h|01h|
|Chassis Control|Chassis 00h|02h|
|Chassis Identify|Chassis 00h|04h|
|Set Chassis Capabilities|Chassis 00h|05h|
|Set Power Restore Policy|Chassis 00h|06h|
|Get System Restart Cause|Chassis 00h|07h|
|Set System Boot Options|Chassis 00h|08h|
|Get System Boot Options|Chassis 00h|09h|
|Set Front Panel Button Enables|Chassis 00h|0Ah|
|Set Power Cycle Interval|Chassis 00h|0Bh|

## S/E 类命令（NetFN：04h）

|命令描述|网络功能码（NetFN）|命令字（Cmd）|备注|
|:--|:--|:--|:--|
|Set Event Receiver|S/E 04h|00h|
|Get Event Receiver|S/E 04h|01h|
|Platform Event (a.k.a "Event Message")|S/E 04h|02h|
|Get PEF Capabilities|S/E 04h|10h|
|Arm PEF Postpone Timer|S/E 04h|11h|
|Set PEF Configuration Parameters|S/E 04h|12h|
|Get PEF Configuration Parameters|S/E 04h|13h|
|Set Last Processed Event ID|S/E 04h|14h|
|Get Last Processed Event ID|S/E 04h|15h|
|Alert Immediate|S/E 04h|16h|
|PET Acknowledge|S/E 04h|17h|
|Get Device SDR Info|S/E 04h|20h|
|Get Device SDR|S/E 04h|21h|
|Reserve Device SDR Repository|S/E 04h|22h|
|Get Sensor Reading Factors|S/E 04h|23h|
|Set Sensor Hysteresis|S/E 04h|24h|
|Get Sensor Hysteresis|S/E 04h|25h|
|Set Sensor Threshold|S/E 04h|26h|
|Get Sensor Threshold|S/E 04h|27h|
|Set Sensor Event Enable|S/E 04h|28h|
|Get Sensor Event Enable|S/E 04h|29h|
|Re-arm Sensor Events|S/E 04h|2Ah|
|Get Sensor Event Status|S/E 04h|2Bh|
|Get Sensor Reading|S/E 04h|2Dh|
|Get Sensor Type|S/E 04h|2Fh|

## Storage 类命令（NetFN：0Ah）

|命令描述|网络功能码（NetFN）|命令字（Cmd）|备注|
|:--|:--|:--|:--|
|Get FRU Inventory Area Info|Storage 0Ah|10h|
|Read FRU Data|Storage 0Ah|11h|
|Write FRU Data|Storage 0Ah|12h|
|Get SDR Repository Info|Storage 0Ah|20h|
|Get SDR Repository Allocation Info|Storage 0Ah|21h|
|Reserve SDR Repository|Storage 0Ah|22h|
|Get SDR|Storage 0Ah|23h|
|Add SDR|Storage 0Ah|24h|
|Partial Add SDR|Storage 0Ah|25h|
|Delete SDR|Storage 0Ah|26h|
|Clear SDR Repository|Storage 0Ah|27h|
|Get SDR Repository Time|Storage 0Ah|28h|
|Set SDR Repository Time|Storage 0Ah|29h|
|Enter SDR Repository Update Mode|Storage 0Ah|2Ah|
|Exit SDR Repository Update Mode|Storage 0Ah|2Bh|
|Run Initialization Agent|Storage 0Ah|2Ch|
|Get SEL Info|Storage 0Ah|40h|
|Get SEL Allocation Info|Storage 0Ah|41h|
|Reserve SEL|Storage 0Ah|42h|
|Get SEL Entry|Storage 0Ah|43h|
|Add SEL Entry|Storage 0Ah|44h|
|Clear SEL|Storage 0Ah|47h|
|Get SEL Time|Storage 0Ah|48h|
|Set SEL Time|Storage 0Ah|49h|
|Get SEL Time UTC Offset|Storage 0Ah|5Ch|
|Set SEL Time UTC Offset|Storage 0Ah|5Dh|

## Transport 类命令（NetFN：0Ch）

|命令描述|网络功能码（NetFN）|命令字（Cmd）|备注|
|:--|:--|:--|:--|
|Set LAN Configuration Patameters|Transport 0Ch|01h|
|Get LAN Configuration Patameters|Transport 0Ch|02h|
|Set SOL Configuration Patameters|Transport 0Ch|21h|
|Get COL Configuration Patameters|Transport 0Ch|22h|

## PICMG 类命令（NetFN：2Ch）

|命令描述|网络功能码（NetFN）|命令字（Cmd）|备注|
|:--|:--|:--|:--|
|Get PICMG Properties|PICMG 2Ch|00h|
|Get Address Info|PICMG 2Ch|01h|
|FRU Control|PICMG 2Ch|04h|
|Get FRU LED Properties|PICMG 2Ch|05h|
|Get LED Color Capabilities|PICMG 2Ch|06h|
|Set FRU LED State|PICMG 2Ch|07h|
|Get FRU LED State|PICMG 2Ch|08h|
|Set IPMB State|PICMG 2Ch|09h|
|Set FRU Activation Policy|PICMG 2Ch|0Ah|
|Get FRU Activation Policy|PICMG 2Ch|0Bh|
|Set FRU Activation|PICMG 2Ch|0Ch|
|Get Device Locator Record ID|PICMG 2Ch|0Dh|
|Set Port State|PICMG 2Ch|0Eh|
|Get Port State|PICMG 2Ch|0Fh|
|Compute Power Properties|PICMG 2Ch|10h|
|Set Power Level|PICMG 2Ch|11h|
|Get Power Level|PICMG 2Ch|12h|
|Renegotiate Power|PICMG 2Ch|13h|
|Get Fan Speed Properties|PICMG 2Ch|14h|
|Set Fan Level|PICMG 2Ch|15h|
|Get Fan Level|PICMG 2Ch|16h|
|FRU Control Capabilities|PICMG 2Ch|1Eh|
|Get Target Upgrade Capabilities|PICMG 2Ch|2Eh|
|Get Component Properties|PICMG 2Ch|2Fh|
|Abort Firmware Upgrade|PICMG 2Ch|30h|
|Initial Upgrade Action|PICMG 2Ch|31h|
|Upload Firmware Block|PICMG 2Ch|32h|
|Finish Firmware Upload|PICMG 2Ch|33h|
|Get Upgrade Status|PICMG 2Ch|34h|
|Activate Firmware|PICMG 2Ch|35h|
|Query Self Test Results|PICMG 2Ch|36h|
|Query Rollback Status|PICMG 2Ch|37h|
|Initiate Manual Rollback|PICMG 2Ch|38h|

# OEM 自定义命令

当前 OEM 类命令统一使用 NetFN 为 **30h**，根据不同的命令字进行区分。

## 装备类命令（Cmd：90h）

|命令描述|网络功能码（NetFN）|命令字（Cmd）|子命令字（SubCmd）|备注|
|:--|:--|:--|:--|:--|
|Write MAC Address|30h|90h|00h||
|Read MAC Address|30h|90h|01h||
|Physical Led Test|30h|90h|02h||
|Clear E-lable Data|30h|90h|03h||
|Write E-lable Data|30h|90h|04h||
|Read E-lable Data|30h|90h|05h||
|Update E-lable Data|30h|90h|06h||
|Get E-label Reservation ID|30h|90h|07h||
|Read Version Data|30h|90h|08h||
|Start Device Test|30h|90h|09h||
|Get Device Test Result|30h|90h|0Ah||
|Start IPMB Test|30h|90h|0Ch||
|Read Video Data|30h|90h|10h||
|Set Serial Port|30h|90h|12h||
|Get Handle State|30h|90h|13h||
|Reset FRU|30h|90h|14h||
|Set Ethernet Mode|30h|90h|15h||
|Get Ethernet Mode|30h|90h|16h||
|Get DFT Mode|30h|90h|1Fh||
|Set DFT Mode|30h|90h|20h||
|Set Global Configurations|30h|90h|21h||
|Get Global Configurations|30h|90h|22h||
|Set LAN Configurations|30h|90h|23h||
|Get LAN Configurations|30h|90h|24h||
|Start Port Test|30h|90h|25h||
|Get Port Test Result|30h|90h|26h||
|Regenerate Device GUID|30h|90h|27h||
|Set Keyboard Value|30h|90h|28h||
|Get Component Info|30h|90h|29h||
|Dft Get System Health|30h|90h|2Ah||
|Dft Get System Health Event|30h|90h|2Bh||
|Dft Get Component Properities|30h|90h|2Ch||
|Dft Get Interface Version|30h|90h|2Dh||
|Get Device Info|30h|90h|2Eh||
|Partial Write E-lable|30h|90h|2Fh||
|Read Version Release Date|30h|90h|30h||
|Set Test Count|30h|90h|31h||
|Get Test Count|30h|90h|32h||
|Set Target level|30h|90h|33h||
|LCD Test|30h|90h|34h||
|Get Chip Status|30h|90h|35h||
|Set UFCA/UFCB flag|30h|90h|36h||
|Read UFCA/UFCB flag|30h|90h|37h||
|Set test type|30h|90h|38h||
|Get test type|30h|90h|39h||
|Set BMC IP ADDRESS|30h|90h|3Ah||
|Get CPLD Register Value|30h|90h|3Bh||
|Load Device Firmware|30h|90h|3Ch||
|Get Component Position Info|30h|90h|3Fh||
|Get DFT Test Item cnt|30h|90h|40h||
|Get DFT Test Item|30h|90h|41h||
|Start DFT Test|30h|90h|42h||
|Get DFT Test Result|30h|90h|43h||
|Set BMC MAC Address|30h|90h|44h||
|Get BMC MAC Address|30h|90h|45h||
|Load Default Setting|30h|90h|46h||
|Get BMC Net Speed|30h|90h|47h||
|Get BMC Process Time|30h|90h|50h||
|Get Chip DIEID Info|30h|90h|51h||
|Set Chip Info|30h|90h|52h||
|Get Chip Info|30h|90h|53h||
|Get Device Health|30h|90h|54h||
|Get FDM Info|30h|90h|55h||
|Get RFID Info|30h|90h|56h||
|Set RFID Info|30h|90h|57h||
|Set System Event Configuration|30h|90h|58h||
|Get Global Configurations (new)|30h|90h|59h||
|Set Lan Switch Loopback Test Mode|30h|90h|5Ah||
|Get Loadline Parameters|30h|90h|5Bh||
|Set Loadline State|30h|90h|5Ch||
|Set Bias Voltage|30h|90h|5Dh||
|Set PSU Serial Number|30h|90h|5Eh||
|Get PSU Serial Number|30h|90h|5Fh||
|Update PSU Serial Number|30h|90h|60h||
|Set Chassis Location Info|30h|90h|61h||
|Get Chassis Location Info|30h|90h|62h||
|Set Cpld Channel|30h|90h|63h||
|Get Cpld Manufacturer ID|30h|90h|64h||
|Start Cpld Space Test|30h|90h|65h||
|Get Cpld Space Test Result|30h|90h|66h||
|Get Power Rack Elabel|30h|90h|67h||
|Active TSB License|30h|90h|68h||
|Set Fru E-lable MfgDateTime Length|30h|90h|69h||
|Get Eye Diagram Test Infomation|30h|90h|6Ah||
|Erase Teeos Flash|30h|90h|70h||
|Set ComponentCustomization Infomation|30h|90h|71h||
|Get Component Customization Infomation|30h|90h|72h||
|Set Hardware registers Information|30h|90h|73h||
|Set System LockDown Status of Multiple Nodes|30h|90h|74h||
|Get LockDown System Id of Multiple Nodes|30h|90h|75h||
|Get Bios Allowed Package Type|30h|90h|76h||
|Set Bios AllowedPackage Type|30h|90h|77h||

## 通用类命令（Cmd：91h）

|命令描述|网络功能码（NetFN）|命令字（Cmd）|子命令字（SubCmd）|备注|
|:--|:--|:--|:--|:--|
|Set Fan Mode|30h|91h|01h||
|Get Fan Mode|30h|91h|02h||
|Get Component Info Properties|30h|91h|03h||
|Get IP Mode|30h|91h|04h||
|Upgrade Component|30h|91h|06h||
|Get Port80 Data|30h|91h|07h||
|Get System Health|30h|91h|08h||
|Get System Health Event|30h|91h|09h||
|Set Sensor Reading|30h|91h|0Ch||
|Stop Hardware Watchdog|30h|91h|0Dh||
|User Authencation|30h|91h|11h||
|Get Component Present Info|30h|91h|12h||
|Get Backup SEL Entry|30h|91h|14h||
|Get Backup SEL Info|30h|91h|15h||
|Set Serial Connection|30h|91h|17h||
|Get Serial Connection|30h|91h|18h||
|Get Firmware Info Properties|30h|91h|1Eh||
|Set Slot Extend-string|30h|91h|1Fh||
|Get Slot Extend-string|30h|91h|20h||
|Set Event Severity Level|30h|91h|21h||
|Get Event Severity Level|30h|91h|22h||
|Set Cooling Device Mode|30h|91h|23h||
|Get Cooling Device Mode|30h|91h|24h||
|Set Cooling Device Level|30h|91h|25h||
|Get Cooling Device Level|30h|91h|26h||
|Set Cooling Info|30h|91h|27h||
|Get Cooling Info|30h|91h|28h||

## BIOS 类命令（Cmd：92h）

|命令描述|网络功能码（NetFN）|命令字（Cmd）|子命令字（SubCmd）|备注|
|:--|:--|:--|:--|:--|
|Set CPU Tcontrol|30h|92h|01h||
|Set BIOS Version|30h|92h|02h||
|Update BIOS status|30h|92h|03h||
|Write SMBIOS Data|30h|92h|04h||
|Set Device Status|30h|92h|05h||
|Get Device Status|30h|92h|06h||
|Set HBA Card Configuration|30h|92h|07h||
|Get HBA Card Configuration|30h|92h|08h||
|Write File to BMC|30h|92h|09h||
|Read File From BMC|30h|92h|0Ah||
|Set File Changed|30h|92h|0Bh||
|Get File Changed|30h|92h|0Ch||
|Get CPU Reading|30h|92h|0Dh||
|Get iMana OEM Revision|30h|92h|0Eh||
|Add Syslog Entry|30h|92h|0Fh||
|Set Desired Fan Speed|30h|92h|10h||
|Get System Restart Cause|30h|92h|11h||
|Set upgrade ROM SKU number|30h|92h|12h||
|Set thermal enforce policy|30h|92h|13h||
|Get thermal enforce policy|30h|92h|14h||
|Set System Information|30h|92h|15h||
|Get System Information|30h|92h|16h||
|Set FDM Info|30h|92h|17h||
|Set FDM errinfo|30h|92h|18h||
|Get FDM info|30h|92h|19h||
|Get BIOS File Property|30h|92h|1ah||
|Get Ras Mission|30h|92h|20h||
|Get FDM Info|30h|92h|21h||
|Get Hardware registers Information|30h|92h|22h||
|Create/Get/Close USB Mass Storage|30h|92h|25h||
|Set Cooling Policy|30h|92h|26h||
|Get Cooling Policy|30h|92h|27h||
|Set NetCard Port Status|30h|92h|28h||
|Get NetCard Port Status|30h|92h|29h||
|Set DIMM Info|30h|92h|2Ah||
|Get DIMM Info|30h|92h|2Bh||
|Set VRD Parameter|30h|92h|2Ch||
|Get VRD Parameter|30h|92h|2Dh||
|Get Dynamic Configuration SMI Command|30h|92h|2Eh||
|Set Dynamic Configuration Result|30h|92h|2Fh||
|Get age test flag|30h|92h|30h||
|Set age test flag|30h|92h|31h||
|Age test start repor|30h|92h|32h||
|Get age test process rate|30h|92h|33h||
|Set age test process rate|30h|92h|34h||
|Age test result report|30h|92h|35h||
|Get age test result|30h|92h|36h||
|Get Memory Soft Isolation Address|30h|92h|38h||
|Clear Memory Soft Isolation Address|30h|92h|39h||
|Get Hard Isolation Address|30h|92h|40h||
|Set Hard Isolation Address Results|30h|92h|41h||
|Set/Get MSP switch|30h|92h|42h||
|Set/Get Cached BIOS Upgrade Mode|30h|92h|43h||
|Set Chip Bitwidth|30h|92h|44h||
|Get Name of BMC|30h|92h|45h||
|FDM Record Count Operate|30h|92h|46h||
|Update BIOS Password|30h|92h|47h||
|Set PPR Result|30h|92h|48h||
|Get Row Fault Isolation Address|30h|92h|49h||
|Set TEE OS Version|30h|92h|4Ah||
|Get Device Present Status|30h|92h|4Bh||
|Get Smart Provisioning Info|30h|92h|4Ch||
|Set Smart Provisioning Info|30h|92h|4Dh||
|Get Device Capabilities|30h|92h|4Eh||
|Set Device Capabilities|30h|92h|4Fh||
|Report Trusted Module Info|30h|92h|50h||
|Get BMC Two Factor Auth State|30h|92h|51h||
|Set BMC Two Factor Auth State|30h|92h|52h||
|Set BIOS Firmware Version|30h|92h|53h||
|Get BIOS Firmware Version|30h|92h|54h||
|Get BCU diagnosis data|30h|92h|55h||
|Set Chip Bitwidth|30h|92h|56h||
|Set Host Standard Digest|30h|92h|57h||
|Get Host Digest Result|30h|92h|58h||
|Get TPCM Measurement Status|30h|92h|59h||
|Get SMBIOS Info|30h|92h|5Ah||
|Set SMBIOS Info|30h|92h|5Bh||
|Get Bios Boot Info|30h|92h|5Ch||
|Set Bios Boot Info|30h|92h|5Dh||
|Set Smbios ext Info|30h|92h|5Eh||
|Get CPU Capabilities|30h|92h|5Fh||
|Set DIMM Manufacturer Info|30h|92h|60h||
|Reserved|30h|92h|61h||
|Get Trusted Module Info|30h|92h|62h||
|Report 80 Port Info|30h|92h|63h||
|Get CE Storm Info|30h|92h|64h||
|Report DDR Fault Isolation Result|30h|92h|65h||
|Get Memory HPPR Address|30h|92h|66h||

## 通用类命令（Cmd：93h）

|命令描述|网络功能码（NetFN）|命令字（Cmd）|子命令字（SubCmd）|备注|
|:--|:--|:--|:--|:--|
|Send Trap Event|30h|93h|01h||
|Get Sensor Name|30h|93h|02h||
|Get Screen Snapshot|30h|93h|03h||
|Set Authentication Key|30h|93h|04h||
|Set IPMC Configuration|30h|93h|05h||
|Get IPMC Configuration|30h|93h|06h||
|Set Mgnt Configuration Recover Point|30h|93h|07h||
|Recover Mgnt Configuration|30h|93h|08h||
|Get Sensor Max Event Severity|30h|93h|09h||
|Get Smbios Info|30h|93h|0Ah||
|Set Web Auth Code|30h|93h|0Bh||
|Get User Group Configuration|30h|93h|0Ch||
|Set User Group Configuration|30h|93h|0Dh||
|Set Fan Speed|30h|93h|0Eh||
|Set Service Configuration|30h|93h|0Fh||
|Get Service Configuration|30h|93h|10h||
|Get Power Statistic|30h|93h|11h||
|Clear Power Statistic|30h|93h|12h||
|Set Power Capping Configuration|30h|93h|13h||
|Get Power Capping Configuration|30h|93h|14h||
|Set Alert Configuration|30h|93h|15h||
|Get Alert Configuration|30h|93h|16h||
|Get Log Entry Size|30h|93h|17h||
|Get Kinescpe Bits|30h|93h|18h||
|Set Kinescope Bits|30h|93h|19h||
|Get Power Supply Info Configuration|30h|93h|1Eh||
|Get SOL Blackbox Data|30h|93h|1Fh||
|Get Desired Speed|30h|93h|20h||
|Get Local User password complexity check Enable|30h|93h|21h||
|Set Local User password complexity check Enable|30h|93h|22h||
|Get upgrade ROM SKU number|30h|93h|23h||
|Set Power Saving Configuration|30h|93h|24h||
|Get Power Saving Configuration|30h|93h|25h||
|Get total Temperature|30h|93h|26h||
|Get Device Info|30h|93h|27h||
|Get Sensors Info|30h|93h|28h||
|Set SNMP MIB Configuration|30h|93h|29h||
|Get SNMP MIB Configuration|30h|93h|2Ah||
|Set Power Supply Info Configuration|30h|93h|2Dh||
|Set Access Rule Configuration|30h|93h|2Eh||
|Get Access Rule Configuration|30h|93h|2Fh||
|Get BMA State|30h|93h|30h||
|Get Threshold Sensor Reading|30h|93h|31h||
|Set Power Supply Info Configuration|30h|93h|32h||
|Set Raid parameter Command|30h|93h|34h||
|Set Property Value Common Command|30h|93h|35h||
|Get Property Value Common Command|30h|93h|36h||
|Get Property Value For All Object Common Command|30h|93h|38h||
|Clear Event|30h|93h|39h||
|Get Hdd Plug Cnt|30h|93h|3Ah||
|Get Fruid Info|30h|93h|3Bh||
|Set Device Info|30h|93h|3Ch||
|Get Storage Configurations|30h|93h|3Dh||
|Set Storage Configurations|30h|93h|3Eh||
|Set shied IPMI command|30h|93h|3Fh||
|Get Device Name|30h|93h|40h||
|File Effective|30h|93h|41h||
|Get Raid parameter Command|30h|93h|42h||
|Get Device Location Name|30h|93h|43h||
|Set User SNMP V3 privacy password|30h|93h|44h||
|Set SmartCooling Customized Inlet Environmen Range info|30h|93h|45h||
|Get SmartCooling Customized Inlet Environmen Range info|30h|93h|46h||
|Set SmartProvision Deply Info|30h|93h|47h||
|Get Lisence Info|30h|93h|48h||
|Set Lisence Info|30h|93h|49h||
|Set Firmware Firewall|30h|93h|4Ah||
|Query Black or White List IPMI|30h|93h|4Bh||
|Get Firmware Firewall|30h|93h|4Ch||
|Set BoB Channel Type|30h|93h|51h||
|Get BoB Channel Type|30h|93h|52h||
|Set Device Action|30h|93h|53h||
|Get Device Action Result|30h|93h|54h||
|Get BBU/Power Info|30h|93h|55h||
|Set BBU/Power Info|30h|93h|56h||
|File Action|30h|93h|57h||
|Set System LockDown Status|30h|93h|58h||
|Get System LockDown Status|30h|93h|59h||
|Set BMC Configuration|30h|93h|5Ah||
|Get BMC Configuration|30h|93h|5Bh||
|BIOS Post Host Restart/Power Off Type|30h|93h|5Ch||
|Get BusinessPort's BDF and MAC Info|30h|93h|5Eh||
|Get Lsw Info Parameters|30h|93h|60h||
|Set Lsw Info Parameters|30h|93h|61h||
|Get Hdd Power Status|30h|93h|62h||
|Set Hdd Power Status|30h|93h|63h||
|Get BMC Auxiliary Firmware Info|30h|93h|65h||
|Obtaining Device Bit Error Information|30h|93h|66h||
|Set VNC Configuration|30h|93h|67h||
|Set Account Interface|30h|93h|68h||
|File Upload|30h|93h|69h||
|Set Area Alarm Info|30h|93h|6Ah||
|Register Product Arbitration Info|30h|93h|6Bh|2Dh|
|Deregister Product Arbitration Info|30h|93h|6Bh|2Eh|
|Get Product Arbitration Info|30h|93h|6Bh|2Fh|
|Set Product CCDB Info|30h|93h|6Bh|30h|
|Get Product CCDB Info|30h|93h|6Bh|31h|
|Set Watch Dog Status|30h|93h|6Bh||
|Check whether the cache package to take effect exists|30h|93h|6Ch||
|Get Component Fruid By Uid|30h|93h|6Dh||
|Get Sensor Over Temp Power Off Threshold|30h|93h|6Eh||
|Get Syslog Server Info|30h|93h|6Fh||
|Set Syslog Server Info|30h|93h|70h||
|Set RMCP+ Cipher Suites|30h|93h|71h||
|Get RMCP+ Cipher Suites|30h|93h|72h||
|Set Resource Usage Alarm Threshold|30h|93h|73h||
|Set SNMP Configuration|30h|93h|74h||
|Get SNMP Configuration|30h|93h|75h||
|Get Account Service Configuration|30h|93h|76h||
|Set Account Service Configuration|30h|93h|77h||
|Ipmi Check Upgrade Channel Health|30h|93h|78h||
|Get Account Interface|30h|93h|79h||
|BridgedRequestMessage|30h|93h|7Ah||
|Screenshot|30h|93h|7Bh||
|OEM Account|30h|93h|7Ch||
|Get Valve Information|30h|93h|7Dh||
|Set Valve Information|30h|93h|7Eh||
|Set User SNMP V3 authentication algorithm|30h|93h|7Fh||
|Get authentication algorithm|30h|93h|80h||
|Set NTP Configuration|30h|93h|81h||
|Get NTP Configuration|30h|93h|82h||
|Set LDAP Configuration|30h|93h|83h||
|Get LDAP Configuration|30h|93h|84h||
|预留|30h|93h|85h||
|预留|30h|93h|86h||
|Get Statistics for Event Subscription Messages|30h|93h|87h||
|预留|30h|93h|88h||
|预留|30h|93h|89h||
|预留|30h|93h|8Ah||

## SMM和多节点 类命令（Cmd：94h）

|命令描述|网络功能码（NetFN）|命令字（Cmd）|子命令字（SubCmd）|备注|
|:--|:--|:--|:--|:--|
|Get Blade Configuration|30h|94h|01h||
|Get Switch Info Parameters Command|30h|94h|02h||
|Set Switch Info Parameters Command|30h|94h|03h||
|Get FCoE Port Map|30h|94h|04h||
|Upload resource to iMana|30h|94h|05h||
|Download resource from iMana|30h|94h|06h||
|Set Chassis Number|30h|94h|07h||
|Get Chassis Number|30h|94h|08h||
|Get OEM support|30h|94h|09h||
|Get span slot mapping|30h|94h|0Ah||
|Get board license|30h|94h|0Bh||
|Trigger debug info collection|30h|94h|0Ch||
|Get SOL Dest Number|30h|94h|0Dh||
|Get SOL Dest Name|30h|94h|0Eh||
|Get Power Unit Configuration|30h|94h|0Fh||
|Set Power Unit Configuration|30h|94h|10h||
|Set Device GUID|30h|94h|11h||
|Set EXDisk Power State|30h|94h|13h||
|Set Firmware Active|30h|94h|14h||
|Set Capacitance Discharge State|30h|94h|15h||
|Get Disk Present State|30h|94h|16h||
|Get Cooling Policy record|30h|94h|17h||
|Get Master SMM ID|30h|94h|18h||
|Get Cooling Policy State|30h|94h|19h||
|Get Port Info Parameters|30h|94h|1Ah||
|Set Port Info Parameters|30h|94h|1Bh||
|Get Blade Info Parameters|30h|94h|1Ch||
|Set Blade Info Parameters|30h|94h|1Dh||
|Set Blade MEZZ Card Present|30h|94h|1Eh||
|Set Blade Global Configuration|30h|94h|1Fh||
|Get KVM Parameter|30h|94h|20h||
|Set KVM Parameter|30h|94h|21h||
|Get Stateless Compute Parameter|30h|94h|22h||
|Set Stateless Compute Parameter|30h|94h|23h||
|Get Shelf Info|30h|94h|30h||
|Set Shelf Info|30h|94h|31h||
|Rearm Events|30h|94h|32h||
|Receive Event|30h|94h|33h||
|Get Event Management|30h|94h|34h||
|Set Event Management|30h|94h|35h||
|Get Event Entry|30h|94h|37h||
|Get Current Asserted Event|30h|94h|38h||
|Get auth token|30h|94h|39h|包括机框SSO和内部redfish会话的token获取|
|Set BMC Forward|30h|94h|3Ah||
|SSO User Secondary Authencation Request|30h|94h|3Bh||
|Get SSO User Secondary Authencation Result|30h|94h|3Ch||
|Get event descripion|30h|94h|3Dh||
|Get File Checksum From iMana|30h|94h|3Eh||
|Destroy SSO Token|30h|94h|3Fh||
|Get Event Record|30h|94h|40h||
|Set VNC password|30h|94h|67h||
|Shelf Device Power State Control|30h|94h|68h||
|Get Shelf Device Power State|30h|94h|69h||
|Get Rack Info|30h|94h|6Ah||
|Set Rack Info|30h|94h|6Bh||
|Get Chassis Info|30h|94h|6Ch||
|Set Chassis Info|30h|94h|6Dh||
|Get System Id|30h|94h|6Eh||

## SMM和交换类命令（Cmd：95h）

|命令描述|网络功能码（NetFN）|命令字（Cmd）|子命令字（SubCmd）|备注|
|:--|:--|:--|:--|:--|
|Get Upgrade Support|30h|95h|01h||
|Get Upgrade File Size|30h|95h|02h||
|Set SAS Configuration|30h|95h|03h||
|Get SAS DiskInfo|30h|95h|04h||
|Set Expander ready|30h|95h|05h||
|Get Port Mapping|30h|95h|08h||
|Get Stacking Status|30h|95h|09h||
|Set VLAN IP|30h|95h|0Ah||
|Get VLAN IP|30h|95h|0Bh||
|Save Configuration|30h|95h|0Ch||
|Get NIC Map|30h|95h|0Dh||
|Set NIC Map|30h|95h|0Eh||

## SMM内部通信类命令（Cmd：96h）

|命令描述|网络功能码（NetFN）|命令字（Cmd）|子命令字（SubCmd）|备注|
|:--|:--|:--|:--|:--|
|Set CPLD Register|30h|96h|01h||

## 其他限制类命令（禁用）

### 特定主从限制类命令（Cmd：97h，禁用）

|命令描述|网络功能码（NetFN）|命令字（Cmd）|子命令字（SubCmd）|备注|
|:--|:--|:--|:--|:--|
|Get Multi-host Parameter|30h|97h|02h|禁用|
|Get expander mode Command|30h|97h|03h|禁用|
|Set expander mode Command|30h|97h|04h|禁用|
|Get partition config Command|30h|97h|05h|禁用|
|Set partition config Command|30h|97h|06h|禁用|
|Get Node Configuration|30h|97h|07h|禁用|
|Set Node Global Configuration|30h|97h|08h|禁用|
|Set NC collect enable Command|30h|97h|08h|禁用|
|Get preshared key|30h|97h|09h|禁用|
|Update preshared key|30h|97h|0Ah|禁用|
|Set VMA network|30h|97h|0Bh|禁用|
|Get VMA network|30h|97h|0Ch|禁用|
|Get Lpar DFT config|30h|97h|0Dh|禁用|
|Set Lpar DFT config|30h|97h|0Eh|禁用|
|Get Pcie Switch Upgrade Status|30h|97h|0Fh|禁用|
|Set ACLost status|30h|97h|15h|禁用|
|Get ACLost status|30h|97h|16h|禁用|
|Get bio type|30h|97h|17h|禁用|
|Get system boot register|30h|97h|A1h|禁用|

### 其他限制类命令（禁用）

|命令描述|网络功能码（NetFN）|命令字（Cmd）|子命令字（SubCmd）|备注|
|:--|:--|:--|:--|:--|
|Get Components Version Info|30h|15h|--|禁用|
|Set Info|30h|40h|--|禁用|
|Get Info|30h|40h|--|禁用|
|Port Loop Test|30h|B0h|F0h|禁用|
|Get Energy Information|30h|E2h|00h/10h/30h|禁用|
|Switch Config|30h|E5h|--|禁用|