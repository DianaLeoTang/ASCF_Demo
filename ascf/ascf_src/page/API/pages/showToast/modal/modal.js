Page({
  showModalWithTitle() {
    has.showModal({
      title: '弹窗标题',
      content: '弹窗应简明展示当前状态、关键信息及解决步骤，内容请尽量不超过三行文字。',
      confirmText: '确认',
      showCancel: false,
      confirmColor: '#0A59F7',
      success(e) {
        console.log('showModalWithTitle success', e)
      },
      fail() {
        console.log('showModalWithTitle fail')
      },
      complete() {
        console.log('showModalWithTitle complete')
      },
    })
  },

  showModalWithoutTitle() {
    has.showModal({
      content: '弹窗应简明展示当前状态、关键信息及解决步骤，内容请尽量不超过三行文字。',
      confirmText: '确认',
      confirmColor: '#0A59F7',
      cancelText: '取消',
      success(e) {
        console.log('showModalWithoutTitle success', e)
      },
      fail() {
        console.log('showModalWithoutTitle fail')
      },
      complete() {
        console.log('showModalWithoutTitle complete')
      },
    })
  },
})
