Page({
  data: {
    setting: {}
  },

  getSetting() {
    has.getSetting({
      success: (res) => {
        console.log(res)
        this.setData({setting: res.authSetting})
      }
    })
  },
  toAuthorize(){
    has.navigateTo({
      url: '../authorize/authorize',
    })
  }
})
