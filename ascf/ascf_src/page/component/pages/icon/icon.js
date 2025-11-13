Page({
  data: {
    items: [
      { value: '40', name: '40' },
      { value: '60', name: '60', checked: 'true' },
      { value: '80', name: '80' }
    ],
    eventData: '60'
  },
  radioChange(e) {
    const items = this.data.items
    for (let i = 0, len = items.length; i < len; ++i) {
      items[i].checked = items[i].value === e.detail.value
    }

    this.setData({
      items,
      eventData: e.detail.value
    })
  },

})
