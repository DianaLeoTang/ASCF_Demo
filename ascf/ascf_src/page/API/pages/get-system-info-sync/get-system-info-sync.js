Page({
  data: {
    systemInfo: {},
    brand:'',
    model:'',
    screenWidth:-1,
    screenHeight:-1,
    windowWidth:-1,
    windowHeight:-1,
    statusBarHeight:-1,
    indicatorHeight:-1,
    language:'',
    SDKVersion:'',
    OSApiVersion:'',
    fontSizeSetting:-1,
    bluetoothEnabled:'',
    locationEnabled:'',
    wifiEnabled:'',
    deviceOrientation:'',
    theme:''
  },
  getSystemInfoSync() {
    let res = has.getSystemInfoSync();
    console.log(res)
    this.setData({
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
      wifiEnabled:res.wifiEnabled,
      deviceOrientation:res.deviceOrientation,
      theme:res.theme
    })
  }
})
