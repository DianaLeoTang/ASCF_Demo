Page({
  data: {
    hasLocation: false,
    location: null,
  },
  chooseLocation() {
    let that = this;
    has.chooseLocation({
      longitude: 114.52845090013192,
      latitude: 30.497287768914163,
      success: function (res) {
        that.setData({
          location: res,
          hasLocation: true,
        });
        console.log('chooselocation success res = ' + JSON.stringify(res));
      },
      fail: function (res) {
        console.log('chooselocation fail' + JSON.stringify(res));
      },
      complete: function (res) {
        console.log('chooselocation complete' + JSON.stringify(res));
      },
    });
  },
});
