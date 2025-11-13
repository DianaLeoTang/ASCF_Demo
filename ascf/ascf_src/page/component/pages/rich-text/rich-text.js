const htmlData =
  `<div class="div_class">
  <h1>Title</h1>
  <p class="p">
      该文本框支持&nbsp;<i>修改内容</i>&nbsp;,通过使用rich-text组件,<b>修改的内容会实时渲染为</b><em>HTML</em>
  </p>
</div>`

Page({
  data: {
    htmlSnip: htmlData,
    renderedByHtml: false,
  },

  bindKeyInput(e) {
    this.setData({
      htmlSnip: e.detail.value,
    });
  },


  renderHtml() {
    this.setData({
      renderedByHtml: true
    })
  },

  enterCode(e) {
    console.log(e.detail.value)
    this.setData({
      htmlSnip: e.detail.value
    })
  }

})
