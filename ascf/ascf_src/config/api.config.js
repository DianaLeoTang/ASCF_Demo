
module.exports = {
  "title": "接口",
  "logo": "/image/logo_api.svg",
  "desc": "本页面旨在呈现ASCF框架中的元服务官方接口功能，开发者可以根据自身需求调整属性参数。如需深入了解，请查阅官方文档",
  "route": [
    {
      "category": "基础",
      "list": [
        {
          "name": "API可用判断",
          "url": "/page/API/pages/canIUse/canIUse"
        }
      ]
    },
    {
      "category": "通知消息",
      "list": [
        {
          "name": "显示消息提示框",
          "url": "/page/API/pages/showToast/toast/toast"
        },
        {
          "name": "显示模态对话框",
          "url": "/page/API/pages/showToast/modal/modal"
        },
        {
          "name": "显示loading提示框",
          "url": "/page/API/pages/showToast/loading/loading"
        }
      ]
    },
    {
      "category": "网络",
      "list": [
        {
          "name": "发起HTTPS请求",
          "url": "/page/API/pages/request/request"
        },
        {
          "name": "上传文件",
          "url": "/page/API/pages/upload-file/upload-file"
        },
        {
          "name": "下载文件",
          "url": "/page/API/pages/download-file/download-file"
        },
        {
          "name": "WebSocket",
          "url": "/page/API/pages/webSocket/webSocket"
        },
      ]
    },
    {
      "category": "缓存",
      "list": [
        {
          "name": "本地缓存",
          "url": "/page/API/pages/storage/storage"
        }
      ]
    },
    {
      "category": "媒体",
      "list": [
        {
          "name": "图片",
          "url": "/page/API/pages/image/image"
        },
        {
          "name": "视频",
          "url": "/page/API/pages/video/video"
        }
      ]
    },
    {
      "category": "位置",
      "list": [
        {
          "name": "获取当前位置",
          "url": "/page/API/pages/get-location/get-location"
        },
        {
          "name": "使用引擎内置地图查看位置",
          "url": "/page/API/pages/open-location/open-location"
        },
        {
          "name": "获取模糊地理位置",
          "url": "/page/API/pages/get-fuzzy-location/get-fuzzy-location"
        },
        {
          "name": "选择位置",
          "url": "/page/API/pages/choose-location/choose-location"
        }
      ]
    },
    {
      "category": "设备",
      "list": [
        {
          "name": "获取设备网络状态",
          "url": "/page/API/pages/getNetworkType/getNetworkType"
        },
        {
          "name": "拨打电话",
          "url": "/page/API/pages/make-phone-call/make-phone-call"
        },
        {
          "name": "监听设备方向",
          "url": "/page/API/pages/deviceMotionListening/deviceMotionListening"
        },
        {
          "name": "扫码",
          "url": "/page/API/pages/scan-code/scan-code"
        },
        {
          "name": "振动",
          "url": "/page/API/pages/vibrate/vibrate"
        },
        {
          "name": "日历",
          "url":  "/page/API/pages/calendar/calendar"
        },
        {
          "name": "蓝牙",
          "url":  "/page/API/pages/bluetooth/bluetooth"
        },
        {
          "name": "联系人",
          "url":  "/page/API/pages/contact/contact"
        },
        {
          "name": "屏幕",
          "url":  "/page/API/pages/setScreenBrightness/setScreenBrightness"
        },
        {
          "name": "Wi-Fi",
          "url":  "/page/API/pages/wifi/wifi"
        }
      ]
    },
    {
      "category": "界面",
      "list": [
        {
          "name": "设置页面标题",
          "url": "/page/API/pages/setNavigationBarTitle/setNavigationBarTitle"
        },
        {
          "name": "设置TabBar",
          "url":  "@set-tab-bar",
        },
        {
          "name": "下拉刷新",
          "url": "/page/API/pages/downRefresh/downRefresh"
        },
        {
          "name": "页面滚动",
          "url": "/page/API/pages/page-scroll/page-scroll"
        },
        {
          "name": "获取HXML页面节点信息",
          "url": "/page/API/pages/get-hxml-info/get-hxml-info"
        },
      ]
    },
    {
      "category": "文件",
      "list": [
        {
          "name": "文件管理",
          "url": "/page/API/pages/file/file"
        }
      ]
    },
    {
      "category": "三方平台",
      "list": [
        {
          "name": "获取第三方平台自定义数据",
          "url": "/page/API/pages/get-ext-config/get-ext-config"
        }
      ]
    },
    {
      "category": "导航",
      "list": [
        {
          "name": "路由",
          "url": "/page/API/pages/navigator/navigator"
        }
      ]
    },
  ]
}