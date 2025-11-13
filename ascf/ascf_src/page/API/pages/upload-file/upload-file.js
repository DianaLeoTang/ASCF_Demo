const uploadFileUrl = require('../../../../config/global.config').uploadFileUrl;

Page({
  chooseImage() {
    const self = this;

    has.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album'],
      success(res) {
        console.log('chooseImage success, temp path is', res.tempFilePaths[0])

        const imageSrc = res.tempFilePaths[0]

        const uploadTask = has.uploadFile({
          // 此地址为测试用资源，请开发者根据自身需求进行替换。
          url: 'https://radui.cn/api/upload',
          filePath: imageSrc,
          name: 'file',
          success(res) {
            console.log('uploadImage success, res is:', res);
            has.showToast({
              title: '上传成功',
              icon: 'success',
              duration: 1000
            })
            const data = JSON.parse(res.data);
            self.setData({
              imageSrc: data.url
            });
          },
          fail(res) {
            console.log('uploadImage fail, errMsg is', res)
          },
          complete() {
            console.log('uploadImage complete')
          }
        })
      },
      fail(res) {
        console.log('chooseImage fail, err is', res)
      }
    })
  }
})
