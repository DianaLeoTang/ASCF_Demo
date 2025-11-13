Page({

  navigateToNextPage: function() {
    // 跳转到页面B
    has.navigateTo({
      url: '/page/API/pages/navigationBarNextPage/navigationBarNextPage'
    });
  },

  setNavigationBarTitle() {

    // // 正常情况
    has.setNavigationBarTitle({
      title: '当前页面',
      success: () => {
        console.log('####setNavigationBarTitle成功')
      },
      fail: () => {
        console.log('####setNavigationBarTitle失败')
      }
    });

    // // 不传必填参数title
    // has.setNavigationBarTitle({
    //   success: () => {
    //     console.log('####setNavigationBarTitle成功')
    //   },
    //   fail: () => {
    //     console.log('####setNavigationBarTitle失败')
    //   }
    // });
  },

  setNavigationBarColor() {
    // 正常情况
    has.setNavigationBarColor({
      frontColor: '#ffffff',
      backgroundColor: '#ff0000',
      success: () => {
        console.log('####setNavigationBarColor成功')
      },
      fail: () => {
        console.log('####setNavigationBarColor失败')
      }
    });

    // // frontColor非法值
    // has.setNavigationBarColor({
    //   frontColor: '#FFFF00',
    //   backgroundColor: '#ff0000',
    //   success: () => {
    //     console.log('####setNavigationBarColor成功')
    //   },
    //   fail: () => {
    //     console.log('####setNavigationBarColor失败')
    //   }
    // });

    // // backgroundColor非法值
    // has.setNavigationBarColor({
    //   frontColor: '#000000',
    //   backgroundColor: '&&*',
    //   success: () => {
    //     console.log('####setNavigationBarColor成功')
    //   },
    //   fail: () => {
    //     console.log('####setNavigationBarColor失败')
    //   }
    // });

    // // frontColor不传
    // has.setNavigationBarColor({
    //   backgroundColor: '#ff0000',
    //   success: () => {
    //     console.log('####setNavigationBarColor成功')
    //   },
    //   fail: () => {
    //     console.log('####setNavigationBarColor失败')
    //   }
    // });

    // // backgroundColor不传
    // has.setNavigationBarColor({
    //   frontColor: '#000000',
    //   success: () => {
    //     console.log('####setNavigationBarColor成功')
    //   },
    //   fail: () => {
    //     console.log('####setNavigationBarColor失败')
    //   }
    // });
  }
})
