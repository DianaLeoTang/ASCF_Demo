Page({
  getExtConfig() {
    has.getExtConfig({
      success(res) {
        has.showModal({
          title: '获取成功',
          content: 'CustomData:' + res.extConfig.env.CustomData,
          confirmText: '确认',
          confirmColor: '#0A59F7',
          showCancel: false,
        });
        console.log('getExtConfig success', res);
      },
      fail(res) {
        console.log('getExtConfig fail', res);
      },
      complete(res) {
        console.log('getExtConfig complete');
      },
    });
  },
});
