function inArray(arr, key, val) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i][key] === val) {
      return i;
    }
  }
  return -1;
}

Page({
  data: {
    devices: [],
    available: false,
  },
  onLoad() {
    const that = this;
    has.authorize({
      scope: 'scope.bluetooth',
      success: () => {
        has.onBluetoothAdapterStateChange(function (res) {
          console.log('adapterState changed, now is', res);
          that.setData({
            available: res.available,
          });
          if (res.available) {
            that.openBluetoothAdapter();
          } else {
            that.stopBluetoothDevicesDiscovery();
          }
        });
      },
    });
    this.openBluetoothAdapter();
  },
  onUnload() {
    has.offBluetoothAdapterStateChange();
    this.stopBluetoothDevicesDiscovery();
  },
  getBluetoothAdapterState() {
    const that = this;
    has.authorize({
      scope: 'scope.bluetooth',
      success: () => {
        has.getBluetoothAdapterState({
          success: (res) => {
            that.setData({
              available: res.available,
            });
            console.log('getBluetoothAdapterState success', res);
          },
          fail: (res) => {
            console.log('getBluetoothAdapterState fail', res);
          },
        });
      },
    });
  },
  openBluetoothAdapter() {
    const that = this;
    has.authorize({
      scope: 'scope.bluetooth',
      success: () => {
        has.openBluetoothAdapter({
          success: (res) => {
            console.log('openBluetoothAdapter success', res);
            that.startBluetoothDevicesDiscovery();
            that.getBluetoothAdapterState();
          },
          fail: (res) => {
            console.log('openBluetoothAdapter fail', res);
          },
        });
      },
    });
  },
  startBluetoothDevicesDiscovery() {
    if (this._discoveryStarted) {
      return;
    }
    this._discoveryStarted = true;
    const that = this;
    has.startBluetoothDevicesDiscovery({
      success: (res) => {
        console.log('startBluetoothDevicesDiscovery success', res);
        that.onBluetoothDeviceFound();
      },
      fail: (res) => {
        console.log('startBluetoothDevicesDiscovery fail', res);
      },
    });
  },
  onBluetoothDeviceFound() {
    has.onBluetoothDeviceFound((res) => {
      console.log('onBluetoothDeviceFound', res.devices);
      console.log('onBluetoothDeviceFoundlen', res.devices.length);
      res.devices.forEach((device) => {
        if (!device.name || !device.localName) {
          return;
        }
        const data = {};
        const foundDevices = this.data.devices;
        const idx = inArray(foundDevices, 'deviceId', device.deviceId);
        if (idx !== -1) {
          data[`devices[${idx}]`] = device;
        } else {
          data[`devices[${foundDevices.length}]`] = device;
        }
        console.log(data);
        this.setData(data);
      });
    });
  },
  stopBluetoothDevicesDiscovery() {
    const that = this;
    has.stopBluetoothDevicesDiscovery({
      success: (res) => {
        console.log('stopBluetoothDevicesDiscovery success', res);
      },
      fail: (res) => {
        console.log('stopBluetoothDevicesDiscovery fail', res);
      },
      complete: () => {
        that._discoveryStarted = false;
      },
    });
  },
  createBLEConnection(e) {
    let deviceId = e.currentTarget.dataset.deviceid;
    console.log('createBLEConnection deviceId', deviceId);
    has.createBLEConnection({
      deviceId,
      success(res) {
        has.showToast({
          title: '创建链接成功,仅支持BLE设备',
        });
        console.log('createBLEConnection success', res);
      },
      fail(res) {
        console.log('createBLEConnection fail', res);
      },
    });
  }
});
