Page({
  data: {
    left: '',
    right: '',
    top: '',
    bottom: '',
    width: '',
    height: '',
  },
  onLoad(){
    this.select()
  },
  select() {
    const query = has.createSelectorQuery();
    query
      .select('#movabletarget')
      .boundingClientRect()
      .exec((res) => {
        this.setData({
          left: Math.round(res[0].left),
          right: Math.round(res[0].right),
          top: Math.round(res[0].top),
          bottom: Math.round(res[0].bottom),
          width: Math.round(res[0].width),
          height: Math.round(res[0].height),
        });
      });
  },
});
