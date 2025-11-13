Page({
  data: {
    addressInfo: null,
  },
  chooseAddress() {
    let that = this;
    has.chooseAddress({
      success: (res) => {
        console.log('chooseAddress', res);
        that.setData({
          addressInfo: res,
        });
      },
      fail(err) {
        console.log('chooseAddress', err);
      },
    });
  },
});
