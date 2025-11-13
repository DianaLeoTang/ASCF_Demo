Page({
  getPhoneNumber(e) {
    console.log('getPhoneNumber',e.detail.code); // 动态令牌
    console.log('getPhoneNumber',e.detail.errMsg); // 回调信息（成功失败都会返回）
    console.log('getPhoneNumber',e.detail.errCode); // 错误码（失败时返回）
    if (e.detail.code) {
      has.showToast({
        title: '已获取手机号',
      });
    }
  },
});
