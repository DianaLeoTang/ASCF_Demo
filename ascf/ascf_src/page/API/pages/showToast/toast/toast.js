Page({
  showToast() {
    has.showToast({
      title: '默认提示框',
      success() {
        console.log('showToast success')
      },
      fail() {
        console.log('showToast fail')
      },
      complete() {
        console.log('showToast complete')
      },
    })
  },
})
