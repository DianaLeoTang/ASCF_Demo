let patternStr = new RegExp('[\u4E00-\u9FA5]+');
let patternLetters = /^[A-Za-z]+$/;
Page({
  data: {
    Avatar: -1,
    name: '',
    phoneNumber: '',
  },
  getCharacter(str) {
    let index = 0;
    for (let i = 0; i < str.length; i++) {
      if (patternStr.test(str[i])) {
        index = i;
      }
    }
    return str[index];
  },
  getAvatar(str) {
    if (patternStr.test(str)) {
      return this.getCharacter(str);
    } else {
      if (patternLetters.test(str)) {
        return str[0];
      } else {
        return -1;
      }
    }
  },
  addPhoneContact() {
    has.navigateTo({
      url: '/page/API/pages/contact/add-contact/add-contact',
    });
  },
  choose() {
    const that = this;
    has.chooseContact({
      success(res) {
        that.setData({
          name: res.displayName,
          phoneNumber: res.phoneNumber || res.phoneNumberList,
          Avatar:that.getAvatar(res.displayName)
        });
        console.log('chooseContact success', res);
      },
    });
  },
});
