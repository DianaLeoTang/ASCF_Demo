Page({
  data: {
    inputKey: '',
    inputValue: '',
  },

  bindKeyInput(e) {
    const inputKey = e.currentTarget.id;
    const inputValue = e.detail.value;
    if (inputKey === 'input1') {
      this.setData({
        inputKey: e.detail.value,
      });
    } else if (inputKey === 'input2') {
      this.setData({
        inputValue: e.detail.value,
      });
    }
  },

  setStorageSync() {
    const key = this.data.inputKey;
    const value = this.data.inputValue;
    if (key.length === 0) {
      has.showModal({
        title: '存储数据失败',
        content: 'key不能为空',
        confirmColor: '#0A59F7',
        showCancel: false
      })
    } else {
      has.setStorageSync(key, value)
      has.showModal({
        content: '存储数据成功',
        confirmColor: '#0A59F7',
        showCancel: false
      })
    }
  },

  getStorageSync() {
    const key = this.data.inputKey;
    if (key.length === 0) {
      has.showModal({
        title: '读取数据失败',
        content: 'key不能为空',
        confirmColor: '#0A59F7',
        showCancel: false
      })
    } else {
      const storageData = has.getStorageSync(key);
      if (storageData === null) {
        has.showModal({
          title: '读取数据失败',
          content: '找不到key对应的数据',
          confirmColor: '#0A59F7',
          showCancel: false
        })
      } else {
        has.showModal({
          title: '读取数据成功',
          content: "value = '" + storageData + "'",
          confirmColor: '#0A59F7',
          showCancel: false
        })
      }
    }
  },

  getStorageInfoSync() {
    try {
      const storageInfo = has.getStorageInfoSync();
      has.showModal({
        title: '获取缓存信息成功',
        content: '本地缓存的key值: ' + JSON.stringify(storageInfo.keys) + '\t\n' +
          '当前已申请缓存大小(kb): ' + JSON.stringify(storageInfo.currentSize) + '\t\n' + '最大允许缓存大小(kb): ' + JSON.stringify(storageInfo.limitSize),
        confirmColor: '#0A59F7',
        showCancel: false
      })
    }
    catch (e) {
      has.showModal({
        title: '获取缓存信息失败',
        content: JSON.stringify(e),
        confirmColor: '#0A59F7',
        showCancel: false
      })
    }
  },

  removeStorageSync() {
    const key = this.data.inputKey;
    if (key.length === 0) {
      has.showModal({
        title: '删除数据失败',
        content: 'key不能为空',
        confirmColor: '#0A59F7',
        showCancel: false
      })
    } else {
      const storageData = has.getStorageSync(key);
      if (storageData === null) {
        has.showModal({
          title: '删除数据失败',
          content: '找不到key对应的数据',
          confirmColor: '#0A59F7',
          showCancel: false
        })
      } else {
        has.removeStorageSync(key)
        has.showModal({
          title: '删除数据成功',
          content: "删除key=" + key + "对应数据",
          confirmColor: '#0A59F7',
          showCancel: false
        })
      }
    }
  },


  clearStorageSync() {
    try {
      has.clearStorageSync();
      has.showModal({
        title: '清空本地缓存数据成功',
        confirmColor: '#0A59F7',
        showCancel: false
      })

    } catch (e) {
      has.showModal({
        title: '清空本地缓存数据失败',
        content: JSON.stringify(e),
        confirmColor: '#0A59F7',
        showCancel: false
      })
    }
  },
})
