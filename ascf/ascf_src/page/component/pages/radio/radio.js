Page({
  data: {
    items: [
      {value: 'A', name: 'A', checked: 'true'},
      {value: 'B', name: 'B'},
      {value: 'C', name: 'C'},
      {value: 'D', name: 'D', isdisabled:'true'}
    ],
    ischecked:true,
    isdisabled:false,
    setColor:'#09BB07',
    enableColor:false,
    eventData:'A'
  },

  radioChange(e) {
    console.log('radio发生change事件，携带value值为：', e.detail.value)

    const items = this.data.items
    for (let i = 0, len = items.length; i < len; ++i) {
      items[i].checked = items[i].value === e.detail.value
    }

    this.setData({
      items,
      eventData: e.detail.value
    })
  }
})
