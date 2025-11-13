import config from '../../config/open.config';

Page({
  onLoad() {
    const toggle = this.selectComponent('.toggle');
    toggle?.onCategoryTap();
  },
  data: {
    title: config.title,
    logo: config.logo,
    desc: config.desc,
    route: config.route
  }
})
