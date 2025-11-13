Page({
  onReady: function () {
    this.ctx = has.createCameraContext();
  },
  takePhoto() {
    const that = this;
    this.ctx.takePhoto({
      quality: 'medium',
      success: (res) => {
        that.toSaveImage(res.tempImagePath);
        console.log('takePhoto normal success', res);
      },
      fail: (res) => {
        console.log('takePhoto normal fail', res);
      },
      complete: (res) => {
        console.log('takePhoto normal complete');
      },
    });
  },
  toSaveImage(path) {
    has.saveImageToPhotosAlbum({
      filePath: path,
      success(res) {
        console.log('saveImageToPhotosAlbum success', res);
        has.showToast({
          title: '保存图片成功',
          icon: 'none',
        });
      },
      fail(res) {
        console.log('saveImageToPhotosAlbum fail', res);
        has.showToast({
          title: '保存图片失败',
          icon: 'none',
        });
      },
      complete(res) {
        console.log('saveImageToPhotosAlbum complete');
      },
    });
  },
  startRecord() {
    const that = this;
    that.ctx.startRecord({
      timeout: 30,
      timeoutCallback: (res) => {
        has.showToast({
          title: '录制时长达到上限',
          icon: 'none',
        });
        that.toSaveVideo(res.tempVideoPath);
        console.log('timeoutCallback Result', JSON.stringify(res));
      },
      success: () => {
        has.showToast({
          title: '开始录像',
          icon: 'none',
        });
        console.log('startRecord success');
      },
      fail: (res) => {
        console.log('startRecord fail', res);
      },
    });
  },
  stopRecord() {
    const that = this;
    this.ctx.stopRecord({
      success: (res) => {
        that.toSaveVideo(res.tempVideoPath);
        console.log('stopRecord success', JSON.stringify(res));
      },
      fail: (res) => {
        console.log('stopRecord fail', res);
      },
    });
  },
  toSaveVideo(path) {
    has.saveVideoToPhotosAlbum({
      filePath: path,
      success() {
        has.showToast({
          title: '保存视频成功',
          icon: 'none',
        });
        console.log('saveVideoToPhotosAlbum success');
      },
      fail(res) {
        has.showToast({
          title: '保存视频失败',
          icon: 'none',
        });
        console.log('saveVideoToPhotosAlbum fail');
      },
      complete() {
        console.log('saveVideoToPhotosAlbum complete');
      },
    });
  },
  error(e) {
    console.log('用户不允许使用摄像头:', e.detail);
  },
  stop(e) {
    console.log('摄像头非正常终止:', e.detail);
  },
  initdone(e) {
    console.log('相机初始化完成:', e.detail);
  },
  scancode(e) {
    console.log('扫码识别成功:', e.detail);
  },
});
