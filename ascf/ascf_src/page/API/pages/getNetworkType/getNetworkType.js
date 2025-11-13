Page({
  data: {
    networkType: '',
  },
  getNetWorkType() {
    let that = this;
    has.getNetworkType({
      success: function success(res) {
        that.setData({
          networkType: res.networkType,
        });
      },
      fail: function success(res) {
        that.setData({
          networkType: res.networkType,
        });
      },
    });
  },
});
