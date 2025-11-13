Page({
  data: {
    alpha: 0,
    beta: 0,
    gamma: 0,
    enabled: false,
    onenabled: false,
    setInterval: 'normal',  //执行频率
    idx: 1
  },
  changeInterval() {
    if (this.data.idx % 3 === 1) {
      this.setData({
        setInterval: 'game',
        idx: 2
      })
      has.showModal({
        title: '当前回调频率为game',
        content: '重现点击开始监听后生效',
      })
    } else if (this.data.idx % 3 === 2) {
      this.setData({
        setInterval: 'ui',
        idx: 3
      })
      has.showModal({
        title: '当前回调频率为ui',
        content: '重现点击开始监听后生效',
      })
    } else {
      this.setData({
        setInterval: 'normal',
        idx: 1
      })
      has.showModal({
        title: '当前回调频率为normal',
        content: '重现点击开始监听后生效',
      })
    }
  },
  startGyroscope() {
    if (this.data.enabled) {
      return
    }
    const that = this
    has.startGyroscope({
      interval: this.data.setInterval,
      success() {
        that.setData({
          enabled: true
        })
        has.showModal({
          title: '开启成功',
          content: '开启监听事件后可监听数据变化',
        })
      },
      fail(res) {
        has.showModal({
          title: '开启失败',
          content: JSON.stringify(res),
        })
      },
      complete() {
        console.log("开启完成")
      }
    })
  },
  stopGyroscope() {
    if (!this.data.enabled) {
      return
    }
    const that = this
    has.stopGyroscope({
      success() {
        that.setData({
          enabled: false
        })
      },
      fail(res) {
        has.showModal({
          title: '停止失败',
          content: JSON.stringify(res),
        })
      },
      complete() {
        console.log("停止完成")
      }
    })
  },

  onGyroscopeChange() {
    const that = this
    has.onGyroscopeChange(function (res) {
      that.setData({
        x: res.x,
        y: res.y,
        z: res.z
      })
    })
    this.setData({
      onenabled: true
    })
  },
  offGyroscopeChange() {
    has.offGyroscopeChange()
    this.setData({
      onenabled: false
    })
  }
})
