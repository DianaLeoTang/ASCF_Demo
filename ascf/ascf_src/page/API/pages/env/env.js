// page/API/pages/env/env.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    envData:''
  },
  getenv(){
    this.setData({
      envData: has.env.USER_DATA_PATH
    })
  }
})