/**
 * ASCF配置文件
 */

const host = 'radui.cn'

const config = {

  host,

  // 发送请求接口
  requestUrl: `https://${host}/api/upload`,

  // 服务通知接口
  subscribeMessageUrl: `https://${host}/serviceNotification`,

  // 上传文件接口
  uploadFileUrl: `https://${host}/upload`,

  // 下载示例接口
  downloadExampleUrl: 'https://h5hosting-drcn.dbankcdn.cn/cch5/wallet/ascf-cn/landscape.jpg',
}

module.exports = config
