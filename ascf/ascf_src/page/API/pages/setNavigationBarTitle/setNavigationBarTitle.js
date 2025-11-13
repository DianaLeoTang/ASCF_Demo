Page({
  data: {
    title: '',
  },
  titleChange(e) {
    this.setData({
      title: e.detail.value,
    });
  },
  setTitle() {
    has.setNavigationBarTitle({
      title: this.data.title,
    });
  },
});
