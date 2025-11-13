Page({
  data: {
    systemInfo: {},
    brand:'',
    model:'',
    screenWidth:'',
    screenHeight:'',
    windowWidth:'',
    windowHeight:'',
    statusBarHeight:'',
    indicatorHeight:'',
    language:'',
    SDKVersion:'',
    OSApiVersion:'',
    fontSizeSetting:'',
    bluetoothEnabled:'',
    locationEnabled:'',
    wifiEnabled:'',
    deviceOrientation:'',
    theme:''
  },
  getSystemInfo() {
    const that = this
    has.getSystemInfo({
      success(res) {
        console.log('getsysteminfokk')
        console.log(JSON.stringify(res))
        that.setData({
          systemInfo: JSON.stringify(res),
          brand:res.brand,
          model:res.model,
          screenWidth:res.screenWidth,
          screenHeight:res.screenHeight,
          windowWidth:res.windowWidth,
          windowHeight:res.windowHeight,
          statusBarHeight:res.statusBarHeight,
          indicatorHeight:res.indicatorHeight,
          language:res.language,
          SDKVersion:res.SDKVersion,
          OSApiVersion:res.OSApiVersion,
          fontSizeSetting:res.fontSizeSetting,
          bluetoothEnabled:res.bluetoothEnabled,
          locationEnabled:res.locationEnabled,
          wifiEnabled:res.wifiEnabled,
          deviceOrientation:res.deviceOrientation,
          theme:res.theme
        })
      }
    })
  }
})
