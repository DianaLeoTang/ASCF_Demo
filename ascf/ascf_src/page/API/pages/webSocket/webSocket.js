Page({
  data: {
    message: '',
    status: false,
  },
  onUnload() {
    if (this.data.status) {
      this.closeSocket();
    }
  },
  messageChange(e) {
    this.setData({
      message: e.detail.value,
    });
  },
  statusChange() {
    if (!this.data.status) {
      this.connectSocket();
    } else {
      this.closeSocket();
    }
  },
  connectSocket() {
    const that = this;
    has.onSocketOpen(function (res) {
      console.log('WebSocket:连接成功', res);
      that.setData({
        status: true,
      });
      has.showToast({
        title: 'WebSocket已连接',
      });
    });
    has.connectSocket({
      // 此地址为测试用资源，请开发者根据自身需求进行替换。
      url: 'wss://radui.cn/proxyws',
      success(e) {
        console.log('WebSocket:开始连接', e);
      },
      fail(e) {
        that.setData({
          status: false,
        });
        has.showToast({
          title: 'WebSocket连接失败,请检查网络配置',
        });
        console.log('WebSocket:开始连接失败', e);
      },
    });
  },
  closeSocket() {
    const that = this;
    has.onSocketClose(function (res) {
      console.log('WebSocket:关闭成功', res);
      that.setData({
        status: false,
      });
      has.showToast({
        title: 'WebSocket已关闭',
      });
    });
    has.closeSocket({
      success(e) {
        console.log('WebSocket:开始关闭', e);
      },
      fail(e) {
        that.setData({
          status: true,
        });
        has.showToast({
          title: 'WebSocket关闭失败,请检查网络配置',
        });
        console.log('WebSocket:开始关闭失败', e);
      },
    });
  },
  sendMessage() {
    const that = this;
    has.onSocketMessage(function (res) {
      has.showModal({
        title: '发送成功',
        content: res.data,
        showCancel: false,
        confirmText: '确认',
        confirmColor: '#0a59f7',
      });
      console.log('WebSocket:发送成功', res.data);
    });
    has.sendSocketMessage({
      data: that.data.message,
      success(e) {
        console.log('WebSocket 开始发送', e);
      },
      fail(e) {
        has.showToast({
          title: '发送失败,请检查网络配置',
        });
        console.log('sendSocketMessage fail', e);
      },
    });
  },
});
