Page({
  data: {
    videoSrc: "/video/tempVideo.mp4",
    posterSrc: "",
    controls: true,
    loop: true
  },

  onPlay(e) {
    console.log("video start play.");
  },

  onPause(e) {
    console.log("video pause.");
  },

  onEnded(e) {
    console.log("video end.");
  },

  loopSwitchChange(e) {
    this.setData({
      loop: !this.data.loop
    })
  },
})
