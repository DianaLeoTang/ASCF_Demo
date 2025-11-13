const fileSystemManager = has.getFileSystemManager();
Page({
  data: {
    value: '',
  },
  valueChange(e) {
    this.setData({
      value: e.detail.value,
    });
  },
  writeFile() {
    fileSystemManager.writeFile({
      filePath: 'internal://cache/demo.txt',
      data: this.data.value,
      encoding: 'utf-8',
      success(e) {
        has.showToast({
          title: '添加成功',
          icon: 'none',
        });
        console.log('writeFile success', e);
      },
      fail(e) {
        console.log('writeFile fail', e);
      },
    });
  },
  readFile() {
    fileSystemManager.readFile({
      filePath: 'internal://cache/demo.txt',
      encoding: 'utf-8',
      position: 0,
      success(e) {
        has.showModal({
          title: '读取成功',
          content: e.data,
          confirmColor: '#0A59F7',
          showCancel: false,
          confirmText: '确认',
        });
        console.log('readFile success', e);
      },
      fail(e) {
        has.showToast({
          title: '读取失败，请先添加文件',
          icon: 'none',
        });
        console.log('readFile fail', e);
      },
      complete() {},
    });
  },
  unlink() {
    fileSystemManager.unlink({
      filePath: 'internal://cache/demo.txt',
      success(e) {
        has.showToast({
          title: '删除成功',
          icon: 'none',
        });
        console.log('unlink success', e);
      },
      fail(e) {
        has.showToast({
          title: '删除失败，请先添加文件',
          icon: 'none',
        });
        console.log('unlink fail', e);
      },
    });
  },
});
