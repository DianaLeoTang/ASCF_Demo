Page({
  data: {
    type: '',
    title: '',
    taxNumber: '',
    bankAccount: '',
    companyAddress: '',
    telephone: '',
    bankName: '',
  },
  chooseInvoiceTitle() {
    has.chooseInvoiceTitle({
      success: (res) => {
        this.setData({
          type: res.type,
          title: res.title,
          taxNumber: res.taxNumber,
          bankAccount: res.bankAccount,
          companyAddress: res.companyAddress,
          telephone: res.telephone,
          bankName: res.bankName,
        });
      },
      fail: (err) => {},
    });
  },
});
