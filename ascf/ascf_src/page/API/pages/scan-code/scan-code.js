Page({
  data:{
    res:'',
  },
  scanCode() {
    const that = this
    has.scanCode({
      success(res) {
        that.setData({
          res:res.result
        })
        console.log('scanCode success',e);
      },
    });
  },
});
