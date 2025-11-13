Page({
  data: {
    enabled: false,
    direction: 0,
    resData: ''
  },
  onReady() {
    const that = this
    has.onCompassChange(function(res) {
      that.setData({
        direction: parseInt(res.direction, 10),
        resData: JSON.stringify(res),
        enabled: true
      })
    })
  },
  startCompass() {
    if (this.data.enabled) {
      return
    }
    const that = this
    has.startCompass({
      success(res) {
        console.log("startCompass success: ", JSON.stringify(res))
        that.setData({
          enabled: true
        })
        has.showModal({
          title: '开启成功',
          content: '开启监听事件后可监听数据变化',
        })
      },
      fail(res) {
        console.log("startCompass fail: ", JSON.stringify(res))
        has.showModal({
          title: '开启失败',
          content: JSON.stringify(res),
        })
      },
      complete(res) {
        console.log("startCompass complete: ", JSON.stringify(res))
      }
    })
  },
  stopCompass() {
    if (!this.data.enabled) {
      return
    }
    const that = this
    has.stopCompass({
      success() {
        that.setData({
          enabled: false
        })
      },
      fail(res) {
        console.log("stopCompass fail: ", JSON.stringify(res))
        has.showModal({
          title: '停止失败',
          content: JSON.stringify(res),
        })
      },
      complete(res) {
        console.log("stopCompass complete: ", JSON.stringify(res))
      }
    })
  },
  onCompassChange() {
    const that = this
    has.onCompassChange(function(res) {
      that.setData({
        direction: parseInt(res.direction, 10),
        resData: JSON.stringify(res),
        enabled: true
      })
    })
  },
  offCompassChange() {
    has.offCompassChange()
    this.setData({
      enabled: false
    })
  }
})