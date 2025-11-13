Page({
  data: {
    value: {
      firstName: '',
      mobilePhoneNumber: '',
      remark: '',
      workPhoneNumber: '',
      email: '',
    },
  },
  bindFirstName: function (e) {
    this.setData({
      ['value.firstName']: e.detail.value,
    });
  },
  bindMobilePhoneNumber: function (e) {
    this.setData({
      ['value.mobilePhoneNumber']: e.detail.value,
    });
  },
  bindRemark: function (e) {
    this.setData({
      ['value.remark']: e.detail.value,
    });
  },
  bindWorkPhoneNumber: function (e) {
    this.setData({
      ['value.workPhoneNumber']: e.detail.value,
    });
  },
  bindEmail: function (e) {
    this.setData({
      ['value.email']: e.detail.value,
    });
  },
  submit() {
    const that = this;
    has.authorize({
      scope: 'scope.addPhoneContact',
      success: () => {
        has.addPhoneContact({
          ...that.data.value,
          success(e) {
            has.showToast({
              title: '添加成功',
            });
            console.log('addPhoneContact success. ', e);
          },
          fail(e) {
            console.log('addPhoneContact fail. ', e);
          },
        });
      },
      fail(e) {
        console.log('authorize fail', e);
      },
    });
  },
});
