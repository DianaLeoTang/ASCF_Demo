Page({
  data: {
    isListening: false,
    alpha: '',
    beta: '',
    gamma: '',
  },
  onLoad(options) {
    has.startDeviceMotionListening({ interval: 'ui' });
  },
  onUnload() {
    has.stopDeviceMotionListening();
  },
  ListeningStatusChange(e) {
    let isListening = !this.data.isListening;
    this.setData({
      isListening,
    });
    let that = this;
    if (isListening) {
      has.onDeviceMotionChange(function (res) {
        that.setData({
          alpha: res.alpha,
          beta: res.beta,
          gamma: res.gamma,
        });
      });
    } else {
      has.offDeviceMotionChange();
      has.showToast({
        title: '停止监听',
      });
    }
  },
});
