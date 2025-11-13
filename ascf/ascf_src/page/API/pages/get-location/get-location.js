Page({
  data: {
    hasLocation: false,
  },
  getLocation() {
    const that = this;
    has.authorize({
      scope: 'scope.userLocation',
      success(res) {
        has.getLocation({
          success(res) {
            console.log('成功获取位置');
            console.log(res);
            that.setData({
              hasLocation: true,
              location: res,
            });
          },
        });
      },
    });
  },
});
