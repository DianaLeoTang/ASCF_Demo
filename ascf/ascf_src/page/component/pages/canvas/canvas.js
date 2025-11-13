Page({
  drawRectangle() {
    const ctx = has.createCanvasContext('myCanvas');
    ctx.setFillStyle('#0A59F7');
    ctx.fillRect(30, 30, 200, 100);
    ctx.draw();
  },
  canvasToTempFilePath() {
    const that = this;
    has.canvasToTempFilePath({
      canvasId: 'myCanvas',
      x: 0,
      y: 0,
      width: 300,
      height: 200,
      destWidth: 80,
      destHeight: 80,
      success(e) {
        that.toSave(e.tempFilePath);
        console.log('canvasToTempFilePath success', e);
      },
      fail(e) {
        console.log('canvasToTempFilePath fail', e);
      },
    });
  },
  toSave(url) {
    has.saveImageToPhotosAlbum({
      filePath: url,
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
});
