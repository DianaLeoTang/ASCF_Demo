Page({
  data: {
    items: [
      {value: 'USA', name: '美国'},
      {value: 'CHN', name: '中国'},
      {value: 'BRA', name: '巴西'},
      {value: 'JPN', name: '日本'},
      {value: 'ENG', name: '英国'},
      {value: 'FRA', name: '法国'}
    ],
    changeDataValue:''
  },

  checkboxChange(e) {
    const values = e.detail.value;

    this.setData({
      changeDataValue: JSON.stringify(values)
    })
  }
})
