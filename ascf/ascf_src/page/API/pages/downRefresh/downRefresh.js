Page({
  onPullDownRefresh() {
    has.showToast({
      title: '刷新持续4s',
      duration: 1500
    })
    console.log('onPullDownRefresh', new Date());
  },
  stopPullDownRefresh() {
    has.stopPullDownRefresh({
      complete(res) {
        console.log(res, new Date());
      },
    });
  },
});
