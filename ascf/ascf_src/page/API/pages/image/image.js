Page({
  data: {
    imageSrc:
      'https://h5hosting-drcn.dbankcdn.cn/cch5/wallet/ascf-cn/landscape.jpg',
    imageInfo: '',
  },
  chooseImage() {
    const that = this;
    has.chooseImage({
      count: 1,
      success(res) {
        that.getImageInfo(res.tempFilePaths[0]);
        that.previewImage(res.tempFilePaths);
        console.log('chooseImage success compressed', res);
      },
      fail(res) {
        console.log('chooseImage fail', res);
      },
      complete(res) {
        console.log('chooseImage fail');
      },
    });
  },
  previewImage(urls) {
    has.previewImage({
      urls,
    });
  },
  saveImageToPhotosAlbum() {
    let that = this;
    has.getImageInfo({
      src: that.data.imageSrc,
      success(res) {
        console.log('getImageInfo success, res is', res);
        that.toSave(res.path);
      },
      fail(err) {
        console.log('getImageInfo fail', err);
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
  getImageInfo(url) {
    const that = this;
    has.getImageInfo({
      src: url,
      success(res) {
        console.log('getImageInfo success', JSON.stringify(res));
        that.setData({
          imageInfo: res,
        });
      },
      fail(res) {
        console.log('getImageInfo fail', res);
      },
      complete(res) {
        console.log('getImageInfo complete');
      },
    });
  },
});
