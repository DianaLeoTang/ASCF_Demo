Page({
  onReady: function (res) {
    this.videoContext = has.createVideoContext('nativeVideo')
  },
  data: {
    src: 'https://consumer.huawei.com/content/dam/huawei-cbg-site/common/mkt/pdp/phones/mate50-pro/video/mate50-pro-tvc.mp4'
  },

  ToOnlyVideo() {
    has.navigateTo({
      url:'./onlyVideo/video',
      success(res) {
        console.log("navigateTo success: ", res)
      },
      fail(res) {
        console.log("navigateTo fail: ", res)
      },
      complete(res) {
        console.log("navigateTo complete: ", res)
      }
    })
  },
  ToMoreVideo() {
    has.navigateTo({
      url:'./moreVideo/video',
      success(res) {
        console.log("navigateTo success: ", res)
      },
      fail(res) {
        console.log("navigateTo fail: ", res)
      },
      complete(res) {
        console.log("navigateTo complete: ", res)
      }
    })
  }
})
