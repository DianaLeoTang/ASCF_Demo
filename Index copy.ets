/**
 * 使用 Web 组件加载 H5 页面
 * 集成 ASCF 框架的三方支付功能
 */

import { webview } from '@kit.ArkWeb';

@Entry
@Component
struct Index {
  controller: webview.WebviewController = new webview.WebviewController();
  @State useDev: boolean = true; // 开发期走本地，发布期切到线上

  private getTargetUrl(): string {
    return this.useDev ? 'http://10.59.207.193:10086/#/home' : 'https://shopic.sf-express.com';
  }

  /**
   * 注入支付拦截和封装的 JavaScript 代码
   * 拦截H5页面的支付URL跳转，改为调用has.requestPayment
   */
  private getPaymentInterceptorScript(): string {
    return `
      (function() {
        console.log('[PaymentInterceptor] 开始注入支付拦截脚本');
        
        // 封装 has.requestPayment，方便H5页面直接调用
        if (typeof window.requestHuaweiPayment === 'undefined') {
          window.requestHuaweiPayment = function(options) {
            if (typeof has === 'undefined' || !has.requestPayment) {
              console.error('[PaymentInterceptor] has.requestPayment API 不可用');
              if (options && options.fail) {
                options.fail({ error: 'has.requestPayment API 不可用' });
              }
              return;
            }
            
            has.requestPayment({
              orderStr: options.orderStr,
              payload: options.payload,
              success: function(res) {
                console.log('[PaymentInterceptor] 支付成功', JSON.stringify(res));
                if (options && options.success) {
                  options.success(res);
                }
              },
              fail: function(err) {
                console.error('[PaymentInterceptor] 支付失败', JSON.stringify(err));
                if (options && options.fail) {
                  options.fail(err);
                }
              },
              complete: function(res) {
                console.log('[PaymentInterceptor] 支付完成', JSON.stringify(res));
                if (options && options.complete) {
                  options.complete(res);
                }
              }
            });
          };
        }
        
        // 拦截支付URL跳转
        function interceptPaymentUrl(url) {
          if (!url || typeof url !== 'string') {
            return false;
          }
          
          // 检测支付宝支付URL
          const alipayPatterns = [
            /alipays?:\/\//i,
            /https?:\/\/.*alipay.*\/h5pay/i,
            /https?:\/\/.*alipay.*\/gateway/i,
            /https?:\/\/.*alipay.*\/pay/i
          ];
          
          // 检测微信支付URL
          const wechatPatterns = [
            /weixin:\/\/wap\/pay/i,
            /https?:\/\/.*weixin\.qq\.com.*\/pay/i,
            /https?:\/\/.*wechat.*\/pay/i
          ];
          
          // 检测其他支付URL（可以根据实际情况扩展）
          const otherPaymentPatterns = [
            /https?:\/\/.*pay.*\/h5pay/i,
            /https?:\/\/.*payment.*\/pay/i
          ];
          
          const allPatterns = [...alipayPatterns, ...wechatPatterns, ...otherPaymentPatterns];
          
          for (let pattern of allPatterns) {
            if (pattern.test(url)) {
              console.log('[PaymentInterceptor] 检测到支付URL:', url);
              return true;
            }
          }
          
          return false;
        }
        
        // 拦截 window.location.href 跳转
        // 由于 location 对象在某些环境中不可配置，我们使用代理方式
        const originalLocation = window.location;
        let isIntercepting = false;
        
        // 尝试拦截 location.href 的 setter
        try {
          const locationDescriptor = Object.getOwnPropertyDescriptor(window, 'location');
          if (locationDescriptor && locationDescriptor.configurable) {
            Object.defineProperty(window, 'location', {
              get: function() {
                return originalLocation;
              },
              set: function(url) {
                if (interceptPaymentUrl(url)) {
                  console.log('[PaymentInterceptor] 拦截 location.href 跳转:', url);
                  isIntercepting = true;
                  
                  // 构建跳转三方支付的订单信息
                  const orderStr = JSON.stringify({
                    nextAction: 'L',
                    linkUrl: url,
                    scheme: '',
                    clientToken: ''
                  });
                  
                  if (typeof has !== 'undefined' && has.requestPayment) {
                    has.requestPayment({
                      orderStr: orderStr,
                      payload: 'AP',
                      success: function(res) {
                        console.log('[PaymentInterceptor] 支付成功', JSON.stringify(res));
                        isIntercepting = false;
                      },
                      fail: function(err) {
                        console.error('[PaymentInterceptor] 支付失败', JSON.stringify(err));
                        isIntercepting = false;
                        // 如果支付失败，可以选择是否继续跳转
                        // window.location.href = url;
                      },
                      complete: function(res) {
                        console.log('[PaymentInterceptor] 支付完成', JSON.stringify(res));
                        isIntercepting = false;
                      }
                    });
                  } else {
                    console.warn('[PaymentInterceptor] has.requestPayment 不可用，允许原始跳转');
                    isIntercepting = false;
                    window.location.href = url;
                  }
                } else {
                  // 非支付URL，正常跳转
                  window.location.href = url;
                }
              },
              configurable: true
            });
          }
        } catch (e) {
          console.warn('[PaymentInterceptor] 无法拦截 location.href，使用备用方案:', e);
          // 备用方案：拦截 location.assign 和 location.replace
          const originalAssign = window.location.assign;
          const originalReplace = window.location.replace;
          
          window.location.assign = function(url) {
            if (interceptPaymentUrl(url)) {
              console.log('[PaymentInterceptor] 拦截 location.assign:', url);
              const orderStr = JSON.stringify({
                nextAction: 'L',
                linkUrl: url,
                scheme: '',
                clientToken: ''
              });
              
              if (typeof has !== 'undefined' && has.requestPayment) {
                has.requestPayment({
                  orderStr: orderStr,
                  payload: 'AP',
                  success: function(res) {
                    console.log('[PaymentInterceptor] 支付成功', JSON.stringify(res));
                  },
                  fail: function(err) {
                    console.error('[PaymentInterceptor] 支付失败', JSON.stringify(err));
                  },
                  complete: function(res) {
                    console.log('[PaymentInterceptor] 支付完成', JSON.stringify(res));
                  }
                });
              } else {
                originalAssign.call(window.location, url);
              }
            } else {
              originalAssign.call(window.location, url);
            }
          };
          
          window.location.replace = function(url) {
            if (interceptPaymentUrl(url)) {
              console.log('[PaymentInterceptor] 拦截 location.replace:', url);
              const orderStr = JSON.stringify({
                nextAction: 'L',
                linkUrl: url,
                scheme: '',
                clientToken: ''
              });
              
              if (typeof has !== 'undefined' && has.requestPayment) {
                has.requestPayment({
                  orderStr: orderStr,
                  payload: 'AP',
                  success: function(res) {
                    console.log('[PaymentInterceptor] 支付成功', JSON.stringify(res));
                  },
                  fail: function(err) {
                    console.error('[PaymentInterceptor] 支付失败', JSON.stringify(err));
                  },
                  complete: function(res) {
                    console.log('[PaymentInterceptor] 支付完成', JSON.stringify(res));
                  }
                });
              } else {
                originalReplace.call(window.location, url);
              }
            } else {
              originalReplace.call(window.location, url);
            }
          };
        }
        
        // 拦截 window.open
        const originalWindowOpen = window.open;
        window.open = function(url, target, features) {
          if (interceptPaymentUrl(url)) {
            console.log('[PaymentInterceptor] 拦截 window.open 跳转:', url);
            const orderStr = JSON.stringify({
              nextAction: 'L',
              linkUrl: url,
              scheme: '',
              clientToken: ''
            });
            
            if (typeof has !== 'undefined' && has.requestPayment) {
              has.requestPayment({
                orderStr: orderStr,
                payload: 'AP',
                success: function(res) {
                  console.log('[PaymentInterceptor] 支付成功', JSON.stringify(res));
                },
                fail: function(err) {
                  console.error('[PaymentInterceptor] 支付失败', JSON.stringify(err));
                },
                complete: function(res) {
                  console.log('[PaymentInterceptor] 支付完成', JSON.stringify(res));
                }
              });
              return null;
            }
          }
          return originalWindowOpen.call(window, url, target, features);
        };
        
        // 拦截 <a> 标签点击
        document.addEventListener('click', function(e) {
          const target = e.target;
          let link = target;
          
          // 向上查找 <a> 标签
          while (link && link.tagName !== 'A') {
            link = link.parentElement;
          }
          
          if (link && link.href) {
            if (interceptPaymentUrl(link.href)) {
              console.log('[PaymentInterceptor] 拦截 <a> 标签点击:', link.href);
              e.preventDefault();
              e.stopPropagation();
              
              const orderStr = JSON.stringify({
                nextAction: 'L',
                linkUrl: link.href,
                scheme: '',
                clientToken: ''
              });
              
              if (typeof has !== 'undefined' && has.requestPayment) {
                has.requestPayment({
                  orderStr: orderStr,
                  payload: 'AP',
                  success: function(res) {
                    console.log('[PaymentInterceptor] 支付成功', JSON.stringify(res));
                  },
                  fail: function(err) {
                    console.error('[PaymentInterceptor] 支付失败', JSON.stringify(err));
                  },
                  complete: function(res) {
                    console.log('[PaymentInterceptor] 支付完成', JSON.stringify(res));
                  }
                });
              }
              return false;
            }
          }
        }, true);
        
        console.log('[PaymentInterceptor] 支付拦截脚本注入完成');
      })();
    `;
  }

  /**
   * 注入 localStorage polyfill 和 platform 对象的 JavaScript 代码
   * 这个代码会在页面任何脚本执行前注入
   */
  private getLocalStoragePolyfillScript(): string {
    return `
      (function() {
        // 注入 platform 对象，用于H5页面识别平台
        if (typeof window.platform === 'undefined') {
          window.platform = {
            client: 'h5',
            channel: 'harmonyos'
          };
          console.log('[Platform] 注入 platform 对象:', window.platform);
        }
        
        if (typeof window.localStorage === 'undefined' || window.localStorage === null) {
          let storage = {};
          window.localStorage = {
            getItem: function(key) {
              return storage[key] || null;
            },
            setItem: function(key, value) {
              storage[key] = String(value);
            },
            removeItem: function(key) {
              delete storage[key];
            },
            clear: function() {
              storage = {};
            },
            get length() {
              return Object.keys(storage).length;
            },
            key: function(index) {
              const keys = Object.keys(storage);
              return keys[index] || null;
            }
          };
        }
        if (typeof window.sessionStorage === 'undefined' || window.sessionStorage === null) {
          let sessionStorage = {};
          window.sessionStorage = {
            getItem: function(key) {
              return sessionStorage[key] || null;
            },
            setItem: function(key, value) {
              sessionStorage[key] = String(value);
            },
            removeItem: function(key) {
              delete sessionStorage[key];
            },
            clear: function() {
              sessionStorage = {};
            },
            get length() {
              return Object.keys(sessionStorage).length;
            },
            key: function(index) {
              const keys = Object.keys(sessionStorage);
              return keys[index] || null;
            }
          };
        }
      })();
    `;
  }

  build() {
    Column() {
      Row({ space: 8 }) {
        
      }
      .width('100%')
      .padding(8)

      Web({ src: '', controller: this.controller })
        .javaScriptAccess(true)
        .databaseAccess(true)
        .fileAccess(true)
        .domStorageAccess(true)
        .onlineImageAccess(true)
        .onControllerAttached(() => {
          // 设置自定义 UserAgent，追加 ASCF 标识
          try {
            const defaultUserAgent = this.controller.getUserAgent();
            const customUserAgent = `${defaultUserAgent} ASCF/6917587620139342496`;
            this.controller.setCustomUserAgent(customUserAgent);
            console.info(`[Web] 设置自定义 UserAgent: ${customUserAgent}`);
          } catch (error) {
            console.error(`[Web] 设置 UserAgent 失败: ${JSON.stringify(error)}`);
          }
          
          // 加载目标 URL（默认加载本地地址）
          const targetUrl = this.getTargetUrl();
          console.info(`[Web] 准备加载 URL: ${targetUrl}, useDev: ${this.useDev}`);
          this.controller.loadUrl(targetUrl);
        })
        .onPageBegin(() => {
          // 页面开始加载时立即注入 polyfill 和支付拦截
          const polyfillScript = this.getLocalStoragePolyfillScript();
          const paymentScript = this.getPaymentInterceptorScript();
          const combinedScript = polyfillScript + '\n' + paymentScript;
          
          try {
            this.controller.runJavaScript(combinedScript, (result) => {
              console.info('[Web] localStorage polyfill 和支付拦截脚本注入成功 (onPageBegin)');
            });
          } catch (error) {
            console.error(`[Web] 页面开始加载时注入脚本失败: ${JSON.stringify(error)}`);
          }
        })
        .onPageEnd(() => {
          // 页面加载完成后再次注入，确保可用
          const polyfillScript = this.getLocalStoragePolyfillScript();
          const paymentScript = this.getPaymentInterceptorScript();
          const combinedScript = polyfillScript + '\n' + paymentScript;
          
          try {
            this.controller.runJavaScript(combinedScript, (result) => {
              console.info('[Web] localStorage polyfill 和支付拦截脚本注入成功 (onPageEnd)');
            });
          } catch (error) {
            console.error(`[Web] 页面加载完成时注入脚本失败: ${JSON.stringify(error)}`);
          }
        })
        .layoutWeight(1)
    }.width('100%').height('100%')
  }
}