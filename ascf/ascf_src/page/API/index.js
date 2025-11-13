import config from '../../config/api.config';

Page({
  data: {
    title: config.title,
    logo: config.logo,
    desc: config.desc,
    route: config.route,
    isSetTabBarPage: false,
  },
  showSetTabBarPage() {
    this.setData({
      isSetTabBarPage: true,
      title: '设置TabBar',
    });
  },
  hideSetTabBarPage() {
    this.setData({
      isSetTabBarPage: false,
      title: config.title,
    });
  }
});
