Page({
  data: {
    background: ['demo-text-1', 'demo-text-2', 'demo-text-3'],
    indicatorDots: true,
    autoplay: false,
    interval: 1000,
    duration: 500,
    current: 0
  },

  changeIndicatorDots() {
    this.setData({
      indicatorDots: !this.data.indicatorDots
    })
  },

  changeAutoplay() {
    this.setData({
      autoplay: !this.data.autoplay
    })
  },
  changeVertical() {
    this.setData({
      vertical: !this.data.vertical
    })
  }

})
