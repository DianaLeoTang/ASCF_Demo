Page({
  navigate() {
    has.navigateTo({
      url: 'navigate/navigate',
    });
  },
  navigateToSubPackages() {
    has.navigateTo({
      url: '/packageA/index/index',
    })
  },
  redirect() {
    has.redirectTo({
      url: 'redirect/redirect',
    });
  },
  switchTab() {
    has.switchTab({
      url: '/page/open/index',
    });
  },
});
