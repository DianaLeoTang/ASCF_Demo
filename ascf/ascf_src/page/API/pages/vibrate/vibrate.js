Page({
  vibrateShort(e) {
    let type = e.currentTarget.dataset.type;
    has.vibrateShort({
      type,
    });
  },
  vibrateLong() {
    has.vibrateLong();
  },
});
