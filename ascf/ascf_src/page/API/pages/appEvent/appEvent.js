// page/API/pages/appEvent/appEvent.js

Page({

  /**
   * 页面的初始数据
   */
  data: {
    appShow: '',
    appHide: '',
    appOnPageNotFound: '',
    appOnError: '',
    isappShow: 'false',
    isappHide: 'false',
    isonPageNotFound: 'false',
    isonError: 'false',
    onAppShowListener: '',
    onAppHideListener: '',
    onPageNotFoundListener: '',
  },

  openone() {
    this.onAppShow()
  },
  opentwo() {
    this.onAppHide()
  },
  openthree() {
    this.offAppShow()
  },
  openfour() {
    this.offAppHide()
  },
  openfive() {
    this.onPageNotFound()
  },
  opensix() {
    this.offPageNotFound()
  },
  openseven() {
    this.onError()
  },
  openeight() {
    this.offError()
  },
  clear() {
    this.setData({
      appShow: '',
      appHide: '',
      appOnPageNotFound: '',
      appOnError: '',
    })
  },
  /**跳转到不存在页面 */
  navigateToNotFound: function () {
    const that = this
    has.navigateTo({
      url: '/page123/test456/test789',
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
  /**调用不存在的方法 */
  funcNotFind: function () {
    has.idsoaji()
  },

  /**
   * 正常传入
   */
  onAppShow: function () {
    let onAppShowListener = (res) => {
      this.setData({
        appShow: '切前台'
      })
      console.log('监听快应用切前台事件', JSON.stringify(res))
    }
    this.setData({
      isappShow: 'true',
      onAppShowListener: onAppShowListener,
    })
    has.onAppShow(this.data.onAppShowListener)
  },
  offAppShow: function () {
    this.setData({
      isappShow: 'false',
      appShow: ''
    })
    has.offAppShow(this.data.onAppShowListener)
  },
  /**传入的回调不一致*/
  offAppShowInconsistent: function () {
    this.setData({
      appShow: ''
    })
    has.offAppShow(this.data.onAppHideListener)
  },
  /**传入null*/
  offAppShowNull: function () {
    this.setData({
      isappShow: 'false',
      appShow: ''
    })
    has.offAppShow()
  },
  /**
    * 正常传入
    */
  onAppHide: function () {
    let onAppHideListener = (res) => {
      this.setData({
        appHide: '切后台'
      })
      console.log('监听元服务切后台事件', JSON.stringify(res))
    }
    this.setData({
      isappHide: 'true',
      onAppHideListener: onAppHideListener
    })
    has.onAppHide(this.data.onAppHideListener)
  },
  offAppHide: function () {
    this.setData({
      isappHide: 'false',
      appHide: ''
    })
    has.offAppHide(this.data.onAppHideListener)
  },
  /**传入的回调不一致*/
  offAppHideInconsistent: function () {
    this.setData({
      appHide: ''
    })
    has.offAppHide(this.data.onAppShowListener)
  },
  /**传入null*/
  offAppHideNull: function () {
    this.setData({
      isappHide: 'false',
      appHide: ''
    })
    has.offAppHide()
  },
  /**
  * 正常传入
  */
  onPageNotFound: function () {
    let onPageNotFoundListener = (res) => {
      this.setData({
        appOnPageNotFound: '打开的页面不存在事件'
      })
      console.log('监听元服务需要打开的页面不存在事件', JSON.stringify(res))
      has.showModal({
        title: '页面不存在',
        content: '打开的页面不存在事件',
        showCancel: true
      })
    }
    this.setData({
      isonPageNotFound: 'true',
      onPageNotFoundListener: onPageNotFoundListener
    })
    has.onPageNotFound(this.data.onPageNotFoundListener)
  },
  offPageNotFound: function () {
    this.setData({
      isonPageNotFound: 'false',
      appOnPageNotFound: ''
    })
    has.offPageNotFound(this.data.onPageNotFoundListener)
  },
  /**传入的回调不一致*/
  offPageNotFoundInconsistent: function () {
    this.setData({
      appOnPageNotFound: ''
    })
    has.offPageNotFound(this.data.onAppShowListener)
  },
  /**传入null*/
  offPageNotFoundNull: function () {
    this.setData({
      isonPageNotFound: 'false',
      appOnPageNotFound: ''
    })
    has.offPageNotFound()
  },
  /**
  * 正常传入
  */
  onError: function () {
    let onErrorListener = (res) => {
      this.setData({
        appOnError: '元服务错误事件'
      })
      console.log('监听元服务错误事件', JSON.stringify(res))
      has.showModal({
        title: '发生了错误',
        content: '元服务错误事件',
        showCancel: true
      })
    }
    this.setData({
      isonError: 'true',
      onErrorListener: onErrorListener
    })
    has.onError(this.data.onErrorListener)
  },
  offError: function () {
    this.setData({
      isonError: 'false',
      appOnError: ''
    })
    has.offError(this.data.onErrorListener)
  },
  /**传入的回调不一致*/
  offErrorInconsistent: function () {
    this.setData({
      appOnError: ''
    })
    has.offError(this.data.onAppShowListener)
  },
  /**传入null*/
  offErrorNull: function () {
    this.setData({
      isonError: 'false',
      appOnError: ''
    })
    has.offError()
  },
})
