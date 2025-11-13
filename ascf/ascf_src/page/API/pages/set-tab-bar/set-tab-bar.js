Component({
  data: {
    isShowTab: true,
    textValue: '',
  },
  methods: {
    textChange(e) {
      this.setData({
        textValue: e.detail.value,
      });
    },
    showTabChange(e) {
      let isShowTab = this.data.isShowTab;
      if (isShowTab) {
        isShowTab = false;
        has.hideTabBar();
      } else {
        isShowTab = true;
        has.showTabBar();
      }
      this.setData({
        isShowTab,
      });
    },
    addTips() {
      has.setTabBarBadge({
        index: 0,
        text: this.data.textValue,
      });
    },
    removeTips() {
      has.removeTabBarBadge({
        index: 0,
      });
    },
    navigateBack() {
      this.removeTips()
      this.triggerEvent('hideSetTabBarPage');
    },
  },
});
