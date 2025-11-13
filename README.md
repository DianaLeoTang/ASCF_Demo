# ASCF元服务 DEMO
## 简介
本项目基于ASCF框架搭建了一个元服务demo，其中包含ASCF框架下组件、接口、开放能力等使用方法展示。开发者可以打开该元服务体验使用，选择适合自己业务场景的方式参考开发。

## 效果预览

![preview](preview_img.png)

## 使用说明
- 点击“组件”Tab标签切换到“组件列表”点击下拉列表后点击进入选定组件展示页面，体验使用ASCF框架中组件功能。
- 点击“接口”Tab标签切换到“接口列表”点击下拉列表后点击进入选定接口展示页面，体验使用ASCF框架中接口功能。
- 点击“开放能力”Tab标签切换到“开放能力列表”点击下拉列表后点击进入选定开放能力场景展示页面，体验使用ASCF框架中接入开放能力。

## 如何运行

1. 设备安装ascf运行时
2. 编辑Configuration，勾选Deploy Multi Hap，勾选entry和packagea
3. 配置在线签名
4. 点击Run 'entry'

## 配置后端
**本示例中依赖后台服务器的接口、组件功能提供官方服务器进行体验。如开发者有相关需求请自行替换。**
修改涉及后端调用的url，涉及文件：

| 文件路径 | 描述 |
| --- | --- |
| ascf/ascf_src/page/API/pages/download-file/download-file.js | 下载文件 |
| ascf/ascf_src/page/API/pages/request/request.js | 发起 HTTP 请求 |
| ascf/ascf_src/page/API/pages/upload-file/upload-file.js | 上传文件 |
| ascf/ascf_src/page/API/pages/webSocket/webSocket.js | WebSocket |
| ascf/ascf_src/page/open/pages/message/message.js | 开启消息订阅 |

## 相关权限
为了支持项目的组件与接口的正常使用，本项目将在src/main/module.json5文件中申请以下权限：

| 权限名称 | 描述 |
| --- | --- |
| ohos.permission.INTERNET | 网络权限 |
| ohos.permission.GET_NETWORK_INFO | 获取网络状态权限 |
| ohos.permission.VIBRATE | 振动权限 |
| ohos.permission.LOCATION | 位置权限 |
| ohos.permission.APPROXIMATELY_LOCATION | 模糊地址权限 |
| ohos.permission.CAMERA | 摄像头权限 |
| ohos.permission.MICROPHONE | 麦克风权限 |
| ohos.permission.READ_CALENDAR | 读取日历权限 |
| ohos.permission.WRITE_CALENDAR | 写入日历权限 |
| ohos.permission.ACCESS_BLUETOOTH | 蓝牙权限 |
| ohos.permission.GET_WIFI_INFO | 获取WIFI信息权限 |
| ohos.permission.SET_WIFI_INFO | 设置WIFI信息权限 |

**注意**
>- 本项目中“接口”展示部分“设备”列表中“联系人”功能需要申请受限ACL权限，具体请参考[申请使用受限权限](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides-V13/declare-permissions-in-acl-V13)。
>- 需要权限：
>  1. 在AGC侧申请Profile文件时，申请权限选项中选择受限ACL权限，并选择申请"ohos.permission.WRITE_CONTACTS"权限。
>  2. 在module.json5文件中声明ohos.permission.WRITE_CONTACTS。
>  3. 使用has.authorize()中申请scope.addPhoneContact。



## 约束与限制

本示例中打印日志仅用于调试，请在正式上架发布前删除相关日志打印代码。  
本示例仅支持标准系统上运行，支持设备：华为手机/华为平板。  
HarmonyOS系统：HarmonyOS 5.0.0 Release及以上。  
DevEco Studio版本：DevEco Studio 5.0.0 Release及以上。  
HarmonyOS SDK版本：HarmonyOS 5.0.0 Release SDK及以上。  
ASCF运行时版本：1.0.6及以上。  
ASCF Plugin版本：1.0.2.200及以上。  
ASCF Toolkit版本：1.0.3-beta.0及以上。

## 项目版本信息
### 1.0.0
**发布日期**：2025/2/28
**该版本特性与功能**：ASCF元服务demos模板首版本发布。