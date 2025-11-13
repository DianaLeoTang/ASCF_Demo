Page({
  submit(e) {
    const formData = e.detail.value
    has.addPhoneContact({
      ...formData,
      success() {
        has.showToast({
          title: '联系人创建成功'
        })
      },
      fail() {
        has.showToast({
          title: '联系人创建失败'
        })
      }
    })
  },
  choose() {
    has.chooseContact({
      success(res) {
        has.showToast({
          title: JSON.stringify(res)
        })
      }
    });
  }
})
