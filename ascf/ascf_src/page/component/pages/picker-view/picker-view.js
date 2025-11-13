const years = [];
const months = [];
const periodsIdx = [];
const periods = ["上旬", "中旬", "下旬"];

for (let i = 2018; i <= 2030; i++) {
  years.push(i);
}

for (let i = 1; i <= 12; i++) {
  months.push(i);
}

for (let i = 0; i <= 2; i++) {
  periodsIdx.push(i);
}


Page({
  data: {
    years,
    year: 2024,
    months,
    month: 2,
    periodsIdx,
    periods,
    period: "上旬",
    value: [6, 1, 0]
  },

  bindChange(e) {
    const val = e.detail.value;
    this.setData({
      year: this.data.years[val[0]],
      month: this.data.months[val[1]],
      period: this.data.periods[this.data.periodsIdx[val[2]]]
    })
  }
})