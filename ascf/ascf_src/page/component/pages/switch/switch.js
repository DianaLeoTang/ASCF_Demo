Page({
  data:{
    isChecked:false,
    isDisabled:false
  },

  switch1Change(e) {
    console.log('switch1 发生改变，携带值为', e.detail.value)
    this.setData({
      isChecked: !this.data.isChecked
    })
  },

  switch2Change(e) {
    console.log('switch2 发生改变，携带值为', e.detail.value)
    this.setData({
      isDisabled: !this.data.isDisabled
    })
  }
})
