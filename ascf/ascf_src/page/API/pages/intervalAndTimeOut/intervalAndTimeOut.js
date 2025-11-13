const sourceType = [['camera'], ['album'], ['camera', 'album']]
const sizeType = [['compressed'], ['original'], ['compressed', 'original']]
const downloadExampleUrl = require('../../../../config/global.config').downloadExampleUrl

Page({
    data: {
        value1:1,
        value2:100,
        param1:'',
        param2:'',
        param11:'',
        param22:'',
        intervalId:0,
        timeOutId:0,
    },
    setInterval1(){

        let intervalId=setInterval((p1,p2) => {
            console.log('setInterval success');
            this.setData({
                value1:this.data.value1+1,
                param1:p1,
                param2:p2,
            })
        }, 1000, 'param1', 'param2');
        console.log('hc1'+intervalId)
        this.setData({
            intervalId:intervalId
        })
    },
    clearInterval(){
        console.log('hc2'+this.data.intervalId)
        clearInterval(this.data.intervalId);
    },


    setTimeout(){

        let timeOutId=setTimeout((p1,p2) => {
            console.log('setTimeout success');
            this.setData({
                value2:this.data.value2+1,
                param11:p1,
                param22:p2,
            })
        }, 3000, 'param1', 'param2');
        this.setData({
            timeOutId:timeOutId
        })
    },
    clearTimeout(){
        clearTimeout(this.data.timeOutId);
    }
})
