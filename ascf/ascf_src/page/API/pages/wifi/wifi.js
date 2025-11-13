Page({
  data: {
    wifiList: [],
    showPopup: false,
    password: '',
    SSID: '',
  },
  onLoad() {
    const that = this;
    has.authorize({
      scope: 'scope.userLocation',
      success: () => {
        has.getWifiList({
          success(res) {
            has.onGetWifiList(function (res) {
              console.log(
                'onGetWifiList res = ' + JSON.stringify(res.wifiList)
              );
              that.setData({
                wifiList: res.wifiList.sort(
                  (a, b) => b.signalStrength - a.signalStrength
                ),
              });
            });
            console.log('getWifiList success res = ' + JSON.stringify(res));
          },
          fail(error) {
            console.log('getWifiList fail error = ' + JSON.stringify(error));
          },
          complete() {
            console.log('getWifiList complete');
          },
        });
      },
    });
  },
  onUnload() {
    console.log('onUnload');
    has.offGetWifiList();
  },
});
