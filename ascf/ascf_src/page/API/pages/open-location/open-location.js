Page({
  data: {
    value: {
      name: '中国(南京)软件谷',
      address: '江苏省南京市雨花台区中国(南京)软件谷华为云楼',
      longitude: 118.76625379397866,
      latitude: 31.984410259206815,
    },
  },
  bindNameInput: function (e) {
    this.setData({
      ['value.name']: e.detail.value,
    });
  },
  bindAddressInput: function (e) {
    this.setData({
      ['value.address']: e.detail.value,
    });
  },
  bindLongitudeInput: function (e) {
    this.setData({
      ['value.longitude']: +e.detail.value,
    });
  },
  bindLatitudeInput: function (e) {
    this.setData({
      ['value.latitude']: +e.detail.value,
    });
  },
  openLocation(e) {
    const value = this.data.value;
    try {
      console.log(value, 'openLocation');
      has.openLocation({
        longitude: Number(value.longitude),
        latitude: Number(value.latitude),
        name: value.name,
        address: value.address,
      });
    } catch (err) {
      console.log('openLocation err', err);
    }
  },
});
