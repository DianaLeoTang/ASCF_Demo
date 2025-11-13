Page({
  showLoading() {
    has.showLoading({
      title: '加载中',
      success() {
        console.log('showLoading success')
      },
      fail() {
        console.log('showLoading fail')
      },
      complete() {
        console.log('showLoading complete')
      }
    })
  },

  hideLoading() {
    has.hideLoading({
      success() {
        console.log('hideLoading success')
      },
      fail(s) {
        console.log('hideLoading fail')
      },
      complete() {
        console.log('hideLoading complete')
      }
    })
  }
})
