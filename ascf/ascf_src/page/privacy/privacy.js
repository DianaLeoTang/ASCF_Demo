Page({
  data: {
    // 页面数据
  },

  onLoad() {
    // 页面加载时检查是否已同意隐私协议
    this.checkPrivacyAgreement();
  },

  checkPrivacyAgreement() {
    // 检查本地存储中是否已同意隐私协议
    const hasAgreed = has.getStorageSync('privacyAgreed');
    if (hasAgreed === 'true') {
      // 如果已同意，直接跳转到主页面
      this.navigateToMain();
    }
    // 如果未同意，显示隐私协议页面
  },

  // 跳转到主页面
  navigateToMain() {
    has.reLaunch({
      url: '/page/component/index',
      success: () => {
        console.log('跳转到主页面成功');
      },
      fail: (err) => {
        console.error('跳转到主页面失败', err);
      }
    });
  },

  // 点击取消按钮
  handleCancel() {
    // 取消操作，可以退出应用或显示提示
    has.showModal({
      title: '提示',
      content: '您需要同意隐私协议才能使用本应用',
      confirmText: '确定',
      showCancel: false,
      confirmColor: '#0A59F7'
    });
  },

  // 点击同意按钮
  handleAgree() {
    // 保存用户同意状态
    has.setStorageSync('privacyAgreed', 'true');
    
    // 获取用户信息（如果需要）
    this.getUserInfo();
    
    // 跳转到主页面
    this.navigateToMain();
  },

  // 获取用户信息
  getUserInfo() {
    // 尝试获取用户信息
    if (has.getUserInfo) {
      has.getUserInfo({
        success: (res) => {
          console.log('获取用户信息成功', res);
          // 可以在这里保存用户信息
          if (res.userInfo) {
            has.setStorageSync('userInfo', JSON.stringify(res.userInfo));
          }
        },
        fail: (err) => {
          console.error('获取用户信息失败', err);
        }
      });
    } else if (has.login) {
      // 如果需要登录才能获取用户信息
      has.login({
        success: (res) => {
          console.log('登录成功', res);
          // 登录后可以获取用户信息
        },
        fail: (err) => {
          console.error('登录失败', err);
        }
      });
    }
  },

  // 点击隐私声明链接
  handlePrivacyStatement() {
    // 可以跳转到隐私声明详情页面，或打开外部链接
    has.showModal({
      title: '关于播客与隐私的声明',
      content: '这里是隐私声明的详细内容...',
      confirmText: '我知道了',
      showCancel: false,
      confirmColor: '#0A59F7'
    });
  },

  // 点击服务条款链接
  handleTermsOfService() {
    // 可以跳转到服务条款详情页面，或打开外部链接
    has.showModal({
      title: '用户服务条款与条件',
      content: '这里是服务条款的详细内容...',
      confirmText: '我知道了',
      showCancel: false,
      confirmColor: '#0A59F7'
    });
  }
});

