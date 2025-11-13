
Page({
  data: {
    formSubmitResult: '',
    formResetResult: '',
    startDay: '2015-01-01',
    endDay: '2030-01-01',
    date: '2024-12-01',
    activeColor: '#0A59F7'
  },

  bindDateChange(e) {
    console.log('日期选择器发生改变，携带值为', e.detail.value)
    this.setData({
      date: e.detail.value
    })
  },

  formSubmit(e) {
    console.log('form submit:', e.detail.value)
    this.setData({
      formSubmitResult: e.detail.value,
    })
  },

  formReset(e) {
    console.log('form reset:', e.detail.value)
    this.setData({
      formResetResult: e.detail.value,
      date: '2024-12-01'
    })
  }
})