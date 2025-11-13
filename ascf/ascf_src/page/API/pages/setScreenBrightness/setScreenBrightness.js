Page({
  data: {
    brightness: 50,
  },
  onLoad() {
    has.onUserCaptureScreen(() => {
      has.showToast({
        title: '截图成功',
      });
    });
  },
  onUnload() {
    has.offUserCaptureScreen(() => {
      console.log('取消监听用户主动截屏事件');
    });
  },
  brightnessChanging(e) {
    this.setScreenBrightness(e.detail.value / 100);
    console.log('brightnessChanging', e);
  },
  setScreenBrightness(brightness) {
    has.setScreenBrightness({
      value: brightness,
      success(e) {
        console.log('setScreenBrightness success', e);
      },
      fail(e) {
        console.log('setScreenBrightness fail', e);
      },
    });
  },
  statusChange(e) {
    this.setKeepScreenOn(e.detail.value);
    console.log('statusChange', e);
  },
  setKeepScreenOn(status) {
    has.setKeepScreenOn({
      keepScreenOn: status,
      success(e) {
        console.log('setKeepScreenOn success', e);
      },
      fail(e) {
        console.log('setKeepScreenOn fail', e);
      },
    });
  },
});
