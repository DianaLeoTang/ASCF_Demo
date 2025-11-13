Page({
  data: {
    items: [
      { value: 'A', name: 'A', checked: true },
      { value: 'B', name: 'B' },
      { value: 'C', name: 'C', checked: true },
      { value: 'D', name: 'D', disabled: true },
    ],
    changeData: ['A', 'C']
  },

  checkboxChange(e) {
    this.setData({
      changeData: e.detail.value
    })
  }
})
