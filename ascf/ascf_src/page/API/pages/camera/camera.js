Page({
  onReady: function () {
        this.ctx = has.createCameraContext()
      },

  data: {
    src: '',
    videoSrc: '',
    position: 'back',
    mode: 'scanCode',
    enableflash: 'off',
    result: {},
    type: 'photo'
  },
  onLoad() {
    let CameraContext = has.createCameraContext()
    console.error("onLoad called. begin to create camera context");
    this.ctx = has.createCameraContext();
    this.type = 'video'
  },
  onShow() {
    console.error("onShow called. begin to create camera context");
    this.ctx = has.createCameraContext()
  },
  takePhoto() {
    this.ctx.takePhoto({
      quality: 'MEDIUM',
      success: (res) => {
        this.setData({
          src: res.tempImagePath
        })
      },
      fail: (res) => {
        console.log('takePhoto normal fail', res)
      },
      complete: (res) => {
        console.log('takePhoto normal complete')
      }
    })
  },
  takePhoto1() {
    this.ctx.takePhoto({
      quality: 'HIGH',
      success: (res) => {
        this.setData({
          src: res.tempImagePath
        })
      },
      fail: (res) => {
        console.log('takePhoto high fail', res)
      },
      complete: (res) => {
        console.log('takePhoto high complete')
      }
    })
  },
  takePhoto2() {
    this.ctx.takePhoto({
      quality: 'LOW',
      success: (res) => {
        this.setData({
          src: res.tempImagePath
        })
      },
      fail: (res) => {
        console.log('takePhoto low fail', res)
      },
      complete: (res) => {
        console.log('takePhoto low complete')
      }
    })
  },
  startRecord() {
    const that = this
    this.ctx.startRecord({
      timeoutCallback: (res) => {
        console.log('startRecord 超时', JSON.stringify(res))
        that.setData({
          timeoutlog: JSON.stringify(res),
          videoSrc: res.tempVideoPath
        })
      },
      success: () => {
        console.log('startRecord success')
      },
      fail: (res) => {
        console.log('startRecord fail', res)
      },
      complete: (res) => {
        console.log('startRecord complete')
      },
    })
  },
  stopRecord() {
    this.ctx.stopRecord({
      success: (res) => {
        console.log('stopRecord success', JSON.stringify(res))
        this.setData({
          src: res.tempThumbPath,
          videoSrc: res.tempVideoPath
        })
      },
      fail: (res) => {
        console.log('stopRecord fail', res)
      },
      complete: (res) => {
        console.log('stopRecord complete')
      },
    })
  },
  togglePosition() {
    this.setData({
      position: this.data.position === 'front'
        ? 'back' : 'front'
    })
  },
  toggleFlash() {
    const that = this
    that.setData({
      enableflash: !that.data.enableflash
    })
  },
  toggleFlash1() {
    const that = this
    that.setData({
      enableflash: 'auto'
    })
  },
  error(e) {
    const that = this
    that.setData({
      cameraerror: '用户不允许使用摄像头:' + JSON.stringify(e.detail)
    })
    console.log('用户不允许使用摄像头:', e.detail)
  },
  stop(e) {
    const that = this
    that.setData({
      camerastop: '摄像头在非正常终止' + JSON.stringify(e.detail)
    })
    console.log('摄像头在非正常终止:', e.detail)
  },
  initdone(e) {
    const that = this
    that.setData({
      camerainitdone: '相机初始化完成:' + JSON.stringify(e.detail)
    })
    console.log('相机初始化完成:', e.detail)
  },
  scancode(e) {
    console.log('扫码识别成功:', e.detail)
  },
})
