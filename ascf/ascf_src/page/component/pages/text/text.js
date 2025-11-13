const lines = [
  '元服务具备以下特征：',
  '秒开直达，纯净清爽。',
  '服务相伴，恰合时宜。',
  '即用即走，账号相随。',
  '一体两面，嵌入运行。',
  '原生智能，全域搜索。',
  '高效开发，生而可信。'
];

Page({
  data: {
    text: '',
    canAdd: true,
    canRemove: false
  },
  count: 0,

  add() {
    this.count++;
    this.setData({
      text: lines.slice(0, this.count).join('\n'),
      canAdd: this.count <= 6,
      canRemove: this.count > 0
    })
  },
  remove() {
    if (this.count > 0) {
      this.count--;
      this.setData({
        text: lines.slice(0, this.count).join('\n'),
        canAdd: this.count <= 6,
        canRemove: this.count > 0
      })
    }
  }
})
