Page({
  data: {
    // has.login返回的Id
    openID: '',
  },
  onLoad() {
    const that = this;
    has.login({
      success(e) {
        that.setData({
          openID: e.openID,
        });
        console.log('login success', e);
      },
      fail(e) {
        console.log('login fail', e);
      },
    });
  },
  requestSubscribeMessage() {
    const that = this;
    has.requestSubscribeMessage({
      // 模板Id
      tmplIds: ['162002C56C024700'],
      success(e) {
        let param = {
          // msgId为开发者自行填写，请确保此字符串唯一。
          msgId: that.getMsgId(),
          openId: that.data.openID,
        };
        that.toRequest(param);
        console.log('requestSubscribeMessage success', e);
      },
      fail(e) {
        console.log('requestSubscribeMessage fail', e);
      },
    });
  },
  getMsgId() {
    let time = Date.now().toString(36);
    let random = Math.random().toString(36);
    random = random.substring(2, random.length);
    return random + time;
  },
  toRequest(param) {
    has.request({
      // 此地址为测试用资源，请开发者根据自身需求进行替换。
      url: 'https://radui.cn/api/mocks/echo-notification',
      method: 'post',
      header: {
        'content-type': 'application/json',
      },
      data: param,
      success(e) {
        console.log('toRequest success', e);
      },
      fail(e) {
        console.log('toRequest fail', e);
      },
    });
  },
});
