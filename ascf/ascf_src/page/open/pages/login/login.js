Page({
  data: {
    isLogin: false,
  },
  login() {
    let that = this;
    has.login({
      success(res) {
        that.setData({
          isLogin: true,
        });
        console.log('login success', JSON.stringify(res));
      },

      fail(res) {
        console.log('login fail', JSON.stringify(res));
      },
    });
  },
});
