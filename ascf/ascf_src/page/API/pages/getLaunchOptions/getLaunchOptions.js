// page/API/pages/getLaunchOptions/getLaunchOptions.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    lanunchOptions:'',
  },

  getLaunchOptionsSync(){
    
    this.setData({
      lanunchOptions: JSON.stringify(has.getLaunchOptionsSync())
    })
  }
})