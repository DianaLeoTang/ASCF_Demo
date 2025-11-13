// page/API/pages/env/env.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    BatteryInfo:'',
    BatteryInfoSync:''
  },
  getBatteryInfo(){
    const that = this;
    has.getBatteryInfo({
      success: function (res) {
        that.setData({
          BatteryInfo: JSON.stringify(res)
        })
        console.log(res)
      },
      fail: function (res) {
        console.log(res)
        console.log("接口调用失败")
      },
      complete: function () {
        console.log("接口调用结束")
      }
    })
  },
  getBatteryInfoSync(){
    this.setData({
      BatteryInfoSync: JSON.stringify(has.getBatteryInfoSync())
    })
  }
})