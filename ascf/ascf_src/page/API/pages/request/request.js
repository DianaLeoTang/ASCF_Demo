const requestUrl = require('../../../../config/global.config').requestUrl;

Page({
  requestTask() {
    has.request({
      // 此地址为测试用资源，请开发者根据自身需求进行替换。
      url: requestUrl,
      method: 'GET',
      header: {
        'content-type': 'application/json',
      },
      dataType: 'json',
      responseType: 'text',
      success(result) {
        console.log('request success', JSON.stringify(result.data));
        has.showModal({
          content: '成功发送请求。',
          showCancel:false,
          confirmText:'确认',
          confirmColor:'#0a59f7'
        });
      },
      fail({ errMsg }) {
        console.log('request fail ', errMsg);
        has.showModal({
          content: '发送请求失败,请检查网络配置。',
          showCancel:false,
          confirmText:'确认',
          confirmColor:'#0a59f7'
        });
      },
    });
  },
});
