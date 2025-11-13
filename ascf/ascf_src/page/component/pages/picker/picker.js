
Page({
  data: {
    index: 0,
    array: ['苹果', '橙子', '草莓', '樱桃', '火龙果'],
    multiArray: [['短袖', '裤子', '长裙', '短裙', '连衣裙'], ['白色', '蓝色', '黄色', '红色'], ['XS', 'S', 'M', 'L']],
    multiIndex: [0, 0, 0],
    index: 0,
    startDay: '2015-01-01',
    endDay: '2030-01-01',
    date: '2025-01-01',
    startTime: '00:00',
    endTime: '23:59',
    time: '14:05',
    region: ['广东省', '广州市', '海珠区']
  },
  bindChange(e) {
    console.log('普通选择器发生改变，携带值为', e.detail.value)
    this.setData({
      index: e.detail.value,
    })
  },

  bindMultiPickerChange(e) {
    console.log('多列选择器发生改变，携带值为', e.detail.value)
    this.setData({
      multiIndex: e.detail.value
    })
  },

  bindTimeChange(e) {
    console.log('时间选择器发生改变，携带值为', e.detail.value)
    this.setData({
      time: e.detail.value
    })
  },

  bindDateChange(e) {
    console.log('日期选择器发生改变，携带值为', e.detail.value)
    this.setData({
      date: e.detail.value
    })
  },

  bindRegionChange(e) {
    console.log('省市区选择器发生改变，携带值为', e.detail.value)
    this.setData({
      region: e.detail.value
    })
  },

  bindCancel(e) {
    has.showToast({
      title: '取消选择',
      icon: 'none'
    })
  }
})
