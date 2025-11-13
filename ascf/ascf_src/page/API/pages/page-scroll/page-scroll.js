Page({
  scrollToTop() {
    has.pageScrollTo({
      scrollTop: 0,
      duration: 300,
      success(res) {
        console.log('scrollToTop success');
      },
      fail(res) {
        console.log('scrollToTop fail');
      },
      complete(res) {
        console.log('scrollToTop complete');
      },
    });
  },

  scrollToBottom() {
    has.pageScrollTo({
      scrollTop: 3000,
      duration: 300,
    });
  },
  scrollTo1() {
    has.pageScrollTo({
      selector: '#container',
      offsetTop: 10,
    });
  },
  scrollTo2() {
    has.pageScrollTo({
      selector: '#container',
    });
  },
});
