Page({
  data: {
    hasLocation: false,
  },
  getFuzzyLocation() {
    const that = this;
    has.authorize({
      scope: 'scope.userFuzzyLocation',
      success(res) {
        has.getFuzzyLocation({
          success(res) {
            console.log('getFuzzyLocation success', res);
            that.setData({
              hasLocation: true,
              location: res,
            });
          },
          fail(res) {
            console.log('getFuzzyLocation fail', res);
          },
        });
      },
    });
  },
});
