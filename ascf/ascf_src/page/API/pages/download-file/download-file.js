const downloadExampleUrl = require('../../../../config/global.config').downloadExampleUrl;

Page({
  data: {
    src: downloadExampleUrl
  },
  saveImage(filePath) {
    has.saveImageToPhotosAlbum({
      filePath,
      success(res) {
        console.log('saveImageToPhotosAlbum success')
      },
      fail(res) {
        console.log('saveImageToPhotosAlbum fail')
      },
      complete(res) {
        console.log('saveImageToPhotosAlbum complete')
      }
    });
  },
  downloadImage() {
    const self = this;
    has.downloadFile({
      // 此地址为测试用资源，请开发者根据自身需求进行替换。
      url: downloadExampleUrl,
      timeout: 5000,
      success(res) {
        has.showToast({
          title: '下载成功'
        });
        console.log('downloadFile success, res is:', res);
        self.saveImage(res.tempFilePath);
      },
      fail(err) {
        has.showToast({
          title: '下载失败'
        });
        console.log('downloadFile fail, err is:', err);
      }
    })
  },

})
