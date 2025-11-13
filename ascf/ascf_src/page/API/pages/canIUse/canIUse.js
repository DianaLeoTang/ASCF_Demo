Page({
  data: {
    value: '',
  },

  valueChange(e) {
    if (e.detail.value === '') {
      this.setData({
        canIUse: '',
      });
    }
    this.setData({
      value: e.detail.value,
    });
  },
  canIuse() {
    const that = this;
    that.setData({
      canIUse: has.canIUse(this.data.value),
    });
  },
});
