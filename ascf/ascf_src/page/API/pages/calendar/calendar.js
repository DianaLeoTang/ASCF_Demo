Page({
  addPhoneCalendar() {
    const unixTimestamp = Math.floor(Date.now() / 1000) + 5;
    has.authorize({
      scope: 'scope.addPhoneCalendar',
      success: () => {
        has.addPhoneCalendar({
          title: 'ASCF示例添加日程',
          startTime: unixTimestamp,
          success: () => {
            has.showToast({
              title: '添加成功',
            });
          },
        });
      },
    });
  },
  addPhoneRepeatCalendar() {
    const unixTimestamp = Math.floor(Date.now() / 1000) + 5;
    has.authorize({
      scope: 'scope.addPhoneCalendar',
      success: () => {
        has.addPhoneRepeatCalendar({
          title: 'ASCF示例添加重复日程',
          startTime: unixTimestamp,
          success: () => {
            has.showToast({
              title: '添加成功',
            });
            console.log('####success回调');
          },
        });
      },
    });
  },
});
