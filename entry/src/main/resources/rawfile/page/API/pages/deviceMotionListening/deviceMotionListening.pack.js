/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./page/API/pages/deviceMotionListening/deviceMotionListening.css?type=page":
/*!**********************************************************************************!*\
  !*** ./page/API/pages/deviceMotionListening/deviceMotionListening.css?type=page ***!
  \**********************************************************************************/
/***/ ((module) => {

eval("module.exports = {\n            segs:[\".container_directions {\\n  padding: 24px 16px 0;\\n}\\n.coordinate_key {\\n  font-size: 16px;\\n  color: rgba(0, 0, 0, 0.6);\\n  margin-right: 8px;\\n}\\n.coordinate_value {\\n  font-size: 16px;\\n  color: rgba(0, 0, 0, 0.9);\\n}\\n.coordinate_item {\\n  display: flex;\\n  margin-bottom: 12px;\\n  line-height: 1;\\n}\\n.coordinate_switch {\\n  display: flex;\\n  margin-top: 24px;\\n}\\n\"],\n            info:{path:\"page/API/pages/deviceMotionListening/deviceMotionListening\", type:\"page\"}\n        }//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9wYWdlL0FQSS9wYWdlcy9kZXZpY2VNb3Rpb25MaXN0ZW5pbmcvZGV2aWNlTW90aW9uTGlzdGVuaW5nLmNzcz90eXBlPXBhZ2UuanMiLCJtYXBwaW5ncyI6IkFBQUE7QUFDQTtBQUNBO0FBQ0EiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vLi9wYWdlL0FQSS9wYWdlcy9kZXZpY2VNb3Rpb25MaXN0ZW5pbmcvZGV2aWNlTW90aW9uTGlzdGVuaW5nLmNzcz84YjcyIl0sInNvdXJjZXNDb250ZW50IjpbIm1vZHVsZS5leHBvcnRzID0ge1xuICAgICAgICAgICAgc2VnczpbXCIuY29udGFpbmVyX2RpcmVjdGlvbnMge1xcbiAgcGFkZGluZzogMjRweCAxNnB4IDA7XFxufVxcbi5jb29yZGluYXRlX2tleSB7XFxuICBmb250LXNpemU6IDE2cHg7XFxuICBjb2xvcjogcmdiYSgwLCAwLCAwLCAwLjYpO1xcbiAgbWFyZ2luLXJpZ2h0OiA4cHg7XFxufVxcbi5jb29yZGluYXRlX3ZhbHVlIHtcXG4gIGZvbnQtc2l6ZTogMTZweDtcXG4gIGNvbG9yOiByZ2JhKDAsIDAsIDAsIDAuOSk7XFxufVxcbi5jb29yZGluYXRlX2l0ZW0ge1xcbiAgZGlzcGxheTogZmxleDtcXG4gIG1hcmdpbi1ib3R0b206IDEycHg7XFxuICBsaW5lLWhlaWdodDogMTtcXG59XFxuLmNvb3JkaW5hdGVfc3dpdGNoIHtcXG4gIGRpc3BsYXk6IGZsZXg7XFxuICBtYXJnaW4tdG9wOiAyNHB4O1xcbn1cXG5cIl0sXG4gICAgICAgICAgICBpbmZvOntwYXRoOlwicGFnZS9BUEkvcGFnZXMvZGV2aWNlTW90aW9uTGlzdGVuaW5nL2RldmljZU1vdGlvbkxpc3RlbmluZ1wiLCB0eXBlOlwicGFnZVwifVxuICAgICAgICB9Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./page/API/pages/deviceMotionListening/deviceMotionListening.css?type=page\n");

/***/ }),

/***/ "./page/API/pages/deviceMotionListening/deviceMotionListening.hxml":
/*!*************************************************************************!*\
  !*** ./page/API/pages/deviceMotionListening/deviceMotionListening.hxml ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

eval("var render = function () {\n  var _vm = this,\n    _o = _vm._o,\n    _n = _vm._n,\n    _s = _vm._s,\n    _l = _vm._l,\n    _t = _vm._t,\n    _q = _vm._q,\n    _i = _vm._i,\n    _m = _vm._m,\n    _f = _vm._f,\n    _k = _vm._k,\n    _b = _vm._b,\n    _v = _vm._v,\n    _e = _vm._e,\n    _u = _vm._u,\n    _g = _vm._g,\n    _d = _vm._d,\n    _p = _vm._p,\n    _c = _vm._c,\n    $style = _vm.$style,\n    $class = _vm.$class,\n    $slots = _vm.$slots,\n    eventHappen = _vm.eventHappen;\n  return _c('q-page', {\n    attrs: {\n      \"data-internal-update-trigger\": _vm.$dataprops.internal__updateTrigger\n    }\n  }, [_c('q-view', {\n    staticClass: \"container_directions\"\n  }, [_c('q-view', {\n    staticClass: \"coordinate_item\"\n  }, [_c('q-view', {\n    staticClass: \"coordinate_key\"\n  }, [_v(\"偏航角:\")]), _c('q-view', {\n    staticClass: \"coordinate_value\"\n  }, [_v(_s(_vm.$dataprops.alpha)), _vm.$dataprops.alpha != '' ? _c('q-text', [_v(\"°\")]) : _e()], 1)], 1), _c('q-view', {\n    staticClass: \"coordinate_item\"\n  }, [_c('q-view', {\n    staticClass: \"coordinate_key\"\n  }, [_v(\"俯仰角:\")]), _c('q-view', {\n    staticClass: \"coordinate_value\"\n  }, [_v(_s(_vm.$dataprops.beta)), _vm.$dataprops.beta != '' ? _c('q-text', [_v(\"°\")]) : _e()], 1)], 1), _c('q-view', {\n    staticClass: \"coordinate_item\"\n  }, [_c('q-view', {\n    staticClass: \"coordinate_key\"\n  }, [_v(\"横滚角:\")]), _c('q-view', {\n    staticClass: \"coordinate_value\"\n  }, [_v(_s(_vm.$dataprops.gamma)), _vm.$dataprops.gamma != '' ? _c('q-text', [_v(\"°\")]) : _e()], 1)], 1), _c('q-view', {\n    staticClass: \"coordinate_switch\"\n  }, [_c('q-view', {\n    staticClass: \"coordinate_key\"\n  }, [_v(\"监听设备方向\")]), _c('q-view', {\n    staticClass: \"coordinate_value\"\n  }, [_c('q-switch', {\n    attrs: {\n      \"checked\": _vm.$dataprops.isListening\n    },\n    on: {\n      \"change\": function ($event) {\n        return eventHappen('ListeningStatusChange', $event);\n      },\n      \"syncViewEvent\": function ($event) {\n        eventHappen('_syncViewEvent', $event, {\n          \"checked\": \"isListening\"\n        });\n      }\n    }\n  })], 1)], 1)], 1)], 1);\n};\nvar staticRenderFns = [];\nrender._withStripped = true;\nconst pageConfig = {\n  path: \"page/API/pages/deviceMotionListening/deviceMotionListening\",\n  globalComponents: {\n    \"q-as-cell\": __pageComponentInfos['asui/as-cell/as-cell']\n  },\n  jsonData: {},\n  components: {},\n  render: render,\n  type: \"page\",\n  staticRenderFns: staticRenderFns,\n  _scopeId: \"data-q-64ca905e\",\n  asyncComponents: {},\n  placeholderComponents: {}\n};\nglobal.pageLoaded(pageConfig);\nconst cssData = __webpack_require__(/*! ./page/API/pages/deviceMotionListening/deviceMotionListening.css?type=page */ \"./page/API/pages/deviceMotionListening/deviceMotionListening.css?type=page\");\ninjectStyle(cssData.segs, cssData.sourcemap, cssData.info);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9wYWdlL0FQSS9wYWdlcy9kZXZpY2VNb3Rpb25MaXN0ZW5pbmcvZGV2aWNlTW90aW9uTGlzdGVuaW5nLmh4bWwuanMiLCJtYXBwaW5ncyI6IkFBQUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSIsInNvdXJjZXMiOlsid2VicGFjazovLy8uL3BhZ2UvQVBJL3BhZ2VzL2RldmljZU1vdGlvbkxpc3RlbmluZy9kZXZpY2VNb3Rpb25MaXN0ZW5pbmcuaHhtbD81NjFlIl0sInNvdXJjZXNDb250ZW50IjpbInZhciByZW5kZXIgPSBmdW5jdGlvbiAoKSB7XG4gIHZhciBfdm0gPSB0aGlzLFxuICAgIF9vID0gX3ZtLl9vLFxuICAgIF9uID0gX3ZtLl9uLFxuICAgIF9zID0gX3ZtLl9zLFxuICAgIF9sID0gX3ZtLl9sLFxuICAgIF90ID0gX3ZtLl90LFxuICAgIF9xID0gX3ZtLl9xLFxuICAgIF9pID0gX3ZtLl9pLFxuICAgIF9tID0gX3ZtLl9tLFxuICAgIF9mID0gX3ZtLl9mLFxuICAgIF9rID0gX3ZtLl9rLFxuICAgIF9iID0gX3ZtLl9iLFxuICAgIF92ID0gX3ZtLl92LFxuICAgIF9lID0gX3ZtLl9lLFxuICAgIF91ID0gX3ZtLl91LFxuICAgIF9nID0gX3ZtLl9nLFxuICAgIF9kID0gX3ZtLl9kLFxuICAgIF9wID0gX3ZtLl9wLFxuICAgIF9jID0gX3ZtLl9jLFxuICAgICRzdHlsZSA9IF92bS4kc3R5bGUsXG4gICAgJGNsYXNzID0gX3ZtLiRjbGFzcyxcbiAgICAkc2xvdHMgPSBfdm0uJHNsb3RzLFxuICAgIGV2ZW50SGFwcGVuID0gX3ZtLmV2ZW50SGFwcGVuO1xuICByZXR1cm4gX2MoJ3EtcGFnZScsIHtcbiAgICBhdHRyczoge1xuICAgICAgXCJkYXRhLWludGVybmFsLXVwZGF0ZS10cmlnZ2VyXCI6IF92bS4kZGF0YXByb3BzLmludGVybmFsX191cGRhdGVUcmlnZ2VyXG4gICAgfVxuICB9LCBbX2MoJ3EtdmlldycsIHtcbiAgICBzdGF0aWNDbGFzczogXCJjb250YWluZXJfZGlyZWN0aW9uc1wiXG4gIH0sIFtfYygncS12aWV3Jywge1xuICAgIHN0YXRpY0NsYXNzOiBcImNvb3JkaW5hdGVfaXRlbVwiXG4gIH0sIFtfYygncS12aWV3Jywge1xuICAgIHN0YXRpY0NsYXNzOiBcImNvb3JkaW5hdGVfa2V5XCJcbiAgfSwgW192KFwi5YGP6Iiq6KeSOlwiKV0pLCBfYygncS12aWV3Jywge1xuICAgIHN0YXRpY0NsYXNzOiBcImNvb3JkaW5hdGVfdmFsdWVcIlxuICB9LCBbX3YoX3MoX3ZtLiRkYXRhcHJvcHMuYWxwaGEpKSwgX3ZtLiRkYXRhcHJvcHMuYWxwaGEgIT0gJycgPyBfYygncS10ZXh0JywgW192KFwiwrBcIildKSA6IF9lKCldLCAxKV0sIDEpLCBfYygncS12aWV3Jywge1xuICAgIHN0YXRpY0NsYXNzOiBcImNvb3JkaW5hdGVfaXRlbVwiXG4gIH0sIFtfYygncS12aWV3Jywge1xuICAgIHN0YXRpY0NsYXNzOiBcImNvb3JkaW5hdGVfa2V5XCJcbiAgfSwgW192KFwi5L+v5Luw6KeSOlwiKV0pLCBfYygncS12aWV3Jywge1xuICAgIHN0YXRpY0NsYXNzOiBcImNvb3JkaW5hdGVfdmFsdWVcIlxuICB9LCBbX3YoX3MoX3ZtLiRkYXRhcHJvcHMuYmV0YSkpLCBfdm0uJGRhdGFwcm9wcy5iZXRhICE9ICcnID8gX2MoJ3EtdGV4dCcsIFtfdihcIsKwXCIpXSkgOiBfZSgpXSwgMSldLCAxKSwgX2MoJ3EtdmlldycsIHtcbiAgICBzdGF0aWNDbGFzczogXCJjb29yZGluYXRlX2l0ZW1cIlxuICB9LCBbX2MoJ3EtdmlldycsIHtcbiAgICBzdGF0aWNDbGFzczogXCJjb29yZGluYXRlX2tleVwiXG4gIH0sIFtfdihcIuaoqua7muinkjpcIildKSwgX2MoJ3EtdmlldycsIHtcbiAgICBzdGF0aWNDbGFzczogXCJjb29yZGluYXRlX3ZhbHVlXCJcbiAgfSwgW192KF9zKF92bS4kZGF0YXByb3BzLmdhbW1hKSksIF92bS4kZGF0YXByb3BzLmdhbW1hICE9ICcnID8gX2MoJ3EtdGV4dCcsIFtfdihcIsKwXCIpXSkgOiBfZSgpXSwgMSldLCAxKSwgX2MoJ3EtdmlldycsIHtcbiAgICBzdGF0aWNDbGFzczogXCJjb29yZGluYXRlX3N3aXRjaFwiXG4gIH0sIFtfYygncS12aWV3Jywge1xuICAgIHN0YXRpY0NsYXNzOiBcImNvb3JkaW5hdGVfa2V5XCJcbiAgfSwgW192KFwi55uR5ZCs6K6+5aSH5pa55ZCRXCIpXSksIF9jKCdxLXZpZXcnLCB7XG4gICAgc3RhdGljQ2xhc3M6IFwiY29vcmRpbmF0ZV92YWx1ZVwiXG4gIH0sIFtfYygncS1zd2l0Y2gnLCB7XG4gICAgYXR0cnM6IHtcbiAgICAgIFwiY2hlY2tlZFwiOiBfdm0uJGRhdGFwcm9wcy5pc0xpc3RlbmluZ1xuICAgIH0sXG4gICAgb246IHtcbiAgICAgIFwiY2hhbmdlXCI6IGZ1bmN0aW9uICgkZXZlbnQpIHtcbiAgICAgICAgcmV0dXJuIGV2ZW50SGFwcGVuKCdMaXN0ZW5pbmdTdGF0dXNDaGFuZ2UnLCAkZXZlbnQpO1xuICAgICAgfSxcbiAgICAgIFwic3luY1ZpZXdFdmVudFwiOiBmdW5jdGlvbiAoJGV2ZW50KSB7XG4gICAgICAgIGV2ZW50SGFwcGVuKCdfc3luY1ZpZXdFdmVudCcsICRldmVudCwge1xuICAgICAgICAgIFwiY2hlY2tlZFwiOiBcImlzTGlzdGVuaW5nXCJcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuICB9KV0sIDEpXSwgMSldLCAxKV0sIDEpO1xufTtcbnZhciBzdGF0aWNSZW5kZXJGbnMgPSBbXTtcbnJlbmRlci5fd2l0aFN0cmlwcGVkID0gdHJ1ZTtcbmNvbnN0IHBhZ2VDb25maWcgPSB7XG4gIHBhdGg6IFwicGFnZS9BUEkvcGFnZXMvZGV2aWNlTW90aW9uTGlzdGVuaW5nL2RldmljZU1vdGlvbkxpc3RlbmluZ1wiLFxuICBnbG9iYWxDb21wb25lbnRzOiB7XG4gICAgXCJxLWFzLWNlbGxcIjogX19wYWdlQ29tcG9uZW50SW5mb3NbJ2FzdWkvYXMtY2VsbC9hcy1jZWxsJ11cbiAgfSxcbiAganNvbkRhdGE6IHt9LFxuICBjb21wb25lbnRzOiB7fSxcbiAgcmVuZGVyOiByZW5kZXIsXG4gIHR5cGU6IFwicGFnZVwiLFxuICBzdGF0aWNSZW5kZXJGbnM6IHN0YXRpY1JlbmRlckZucyxcbiAgX3Njb3BlSWQ6IFwiZGF0YS1xLTY0Y2E5MDVlXCIsXG4gIGFzeW5jQ29tcG9uZW50czoge30sXG4gIHBsYWNlaG9sZGVyQ29tcG9uZW50czoge31cbn07XG5nbG9iYWwucGFnZUxvYWRlZChwYWdlQ29uZmlnKTtcbmNvbnN0IGNzc0RhdGEgPSByZXF1aXJlKFwiL1VzZXJzL3RjMDMxMzM4L3RjQ29kZS9BU0NGX2RlbW9fMjAyNTExMTEvYXNjZi9hc2NmX3NyYy9wYWdlL0FQSS9wYWdlcy9kZXZpY2VNb3Rpb25MaXN0ZW5pbmcvZGV2aWNlTW90aW9uTGlzdGVuaW5nLmNzcz90eXBlPXBhZ2VcIik7XG5pbmplY3RTdHlsZShjc3NEYXRhLnNlZ3MsIGNzc0RhdGEuc291cmNlbWFwLCBjc3NEYXRhLmluZm8pOyJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./page/API/pages/deviceMotionListening/deviceMotionListening.hxml\n");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval-source-map devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./page/API/pages/deviceMotionListening/deviceMotionListening.hxml");
/******/ 	
/******/ })()
;