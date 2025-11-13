Page({
  authorizeUserLocation: function () {
    has.authorize({
      scope: 'scope.userLocation',
      success() {
        has.showToast({
          title: '已获取授权',
        });
      },
      fail(res) {
        console.log('authorize: fail');
      },
      complete() {
        console.log('authorize: complete');
      },
    });
  },
});
