Page({
  data: {
    src: '/video/tempVideo.mp4',
    isPlay: false,
    videoContext: '',
  },
  onReady: function (res) {
    this.data.videoContext = has.createVideoContext('nativeVideo_same');
  },
  statusChange() {
    let isPlay = this.data.isPlay;
    isPlay = !isPlay;
    if (isPlay) {
      this.data.videoContext.play();
    } else {
      this.data.videoContext.pause();
    }
    this.setData({
      isPlay,
    });
  },
});
