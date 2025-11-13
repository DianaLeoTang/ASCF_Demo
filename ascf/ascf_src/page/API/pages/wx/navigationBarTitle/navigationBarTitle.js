// page/API/pages/showToast/showToast.js
Page({
  setNavigationBarTitle() {
    has.setNavigationBarTitle({
      title: '当前页面',
      success: () =>{
      },
      fail: () => {
      }
  });
},

  setNavigationBarColor() {
    has.setNavigationBarColor({
      frontColor: '#ffffff',
      backgroundColor: '#ff0000',
      animation: {
        duration: 400,
        timingFunc: 'easeIn'
      }
    });
  },

  startPullDownRefresh(){
    has.startPullDownRefresh()
    setTimeout ( function() {
      has.stopPullDownRefresh()
    }, 5000)
  },
  stopPullDownRefresh(){
    has.stopPullDownRefresh()
  },

  chooseMedia() {
    has.chooseMedia({
      count: 15,
      mediaType: ['image', 'video'],
      sourceType: ['album', 'camera'],
      maxDuration: 10,
      sizeType: ['original', 'compressed'],
      camera: 'front',
      success(res) {
        console.log("chooseMedia 调用成功" ,res)
        console.log(res.tempFiles[0].tempFilePath)
        console.log(res.tempFiles[0].size)
      },
      fail(err) {
        console.error("chooseMedia 调用失败",err)
      },
      complete() {
        console.log('completed')
      }
  })
},
  chooseMedia1() {
    has.chooseMedia({
      count: 15,
      mediaType: ['video'],
      sourceType: ['album', 'camera'],
      maxDuration: 10,
      sizeType: ['original', 'compressed'],
      camera: 'front',
      success(res) {
        console.log("chooseMedia1 调用成功" ,res)
        console.log(res.tempFiles[0].tempFilePath)
        console.log(res.tempFiles[0].size)
      },
      fail(err) {
        console.error("chooseMedia1 调用失败",err)
      },
      complete() {
        console.log('completed')
      }
    })
  },
  chooseMedia2() {
    has.chooseMedia({
      count: 15,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      maxDuration: 10,
      sizeType: ['original', 'compressed'],
      camera: 'front',
      success(res) {
        console.log("chooseMedia2 调用成功" ,res)
        console.log(res.tempFiles[0].tempFilePath)
        console.log(res.tempFiles[0].size)
      },
      fail(err) {
        console.error("chooseMedia2 调用失败",err)
      },
      complete() {
        console.log('completed')
      }
    })
  },
  chooseMedia3() {
    has.chooseMedia({
      count: 15,
      mediaType: ['video'],
      sourceType: ['album'],
      maxDuration: 10,
      sizeType: ['original', 'compressed'],
      camera: 'front',
      success(res) {
        console.log("chooseMedia3 调用成功" ,res)
        console.log(res.tempFiles[0].tempFilePath)
        console.log(res.tempFiles[0].size)
      },
      fail(err) {
        console.error("chooseMedia3 调用失败",err)
      },
      complete() {
        console.log('completed')
      }
    })
  },
  chooseMedia4() {
    has.chooseMedia({
      count: 15,
      mediaType: ['image'],
      sourceType: ['album'],
      maxDuration: 10,
      sizeType: ['original', 'compressed'],
      camera: 'front',
      success(res) {
        console.log("chooseMedia4 调用成功" ,res)
        console.log(res.tempFiles[0].tempFilePath)
        console.log(res.tempFiles[0].size)
      },
      fail(err) {
        console.error("chooseMedia4 调用失败",err)
      },
      complete() {
        console.log('completed')
      }
    })
  },
  chooseMedia5() {
      has.chooseMedia({
        count: 15,
        mediaType: ['image'],
        sourceType: ['camera'],
        maxDuration: 10,
        sizeType: ['original', 'compressed'],
        camera: 'front',
        success(res) {
          console.log("chooseMedia5 调用成功" ,res)
          console.log(res.tempFiles[0].tempFilePath)
          console.log(res.tempFiles[0].size)
        },
        fail(err) {
          console.error("chooseMedia5 调用失败",err)
        },
        complete() {
          console.log('completed')
        }
      })
  },
  chooseMedia6() {
    has.chooseMedia({
      count: 15,
      mediaType: ['video'],
      sourceType: ['camera'],
      maxDuration: 10,
      sizeType: ['original', 'compressed'],
      camera: 'front',
      success(res) {
        console.log("chooseMedia6 调用成功" ,res)
        console.log(res.tempFiles[0].tempFilePath)
        console.log(res.tempFiles[0].size)
      },
      fail(err) {
        console.error("chooseMedia6 调用失败",err)
      },
      complete() {
        console.log('completed')
      }
    })
  }

})
