Page({
  data: {
    number: 0,
  },
  numberChange(e) {
    this.setData({
      number: e.detail.value,
    });
  },
  phoneCall() {
    has.makePhoneCall({
      phoneNumber: this.data.number,
    });
  },
});
