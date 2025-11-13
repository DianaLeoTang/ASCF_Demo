// as-toggle-list/as-toggle-list.js
Component({

  /**
   * 组件的属性列表
   */
  properties: {
    category: {
      type: String
    },
    list: {
      type: Array
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    isToggle: false
  },

  /**
   * 组件的方法列表
   */
  methods: {
    onCategoryTap() {
      this.setData({
        isToggle: !this.data.isToggle
      })
    },
    onItemTap(e) {
      const url = e.currentTarget.dataset.url;
      if(url === '@set-tab-bar'){
        this.triggerEvent('showSetTabBarPage');
      }else{
        has.navigateTo({ url });
      }
    }
  }
})