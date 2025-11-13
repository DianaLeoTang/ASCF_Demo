Page({
  data: {
    inputValue: "",
  },

  bindKeyInput(e) {
    this.setData({
      inputValue: e.detail.value,
    });
  },
})
