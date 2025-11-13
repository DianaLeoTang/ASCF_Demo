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

/***/ "./page/component/pages/navigator/navigator.css?type=page":
/*!****************************************************************!*\
  !*** ./page/component/pages/navigator/navigator.css?type=page ***!
  \****************************************************************/
/***/ ((module) => {

eval("module.exports = {\n            segs:[\".navigator-text {\\n  display: flex;\\n  font-size: 16px;\\n  color: #0A59F7;\\n  background-color: rgba(0, 0, 0, 0.06);\\n  text-align: center;\\n  justify-content: center;\\n  align-items: center;\\n  border-radius: 20px;\\n  height: 40px;\\n  margin-bottom: 12px;\\n}\"],\n            info:{path:\"page/component/pages/navigator/navigator\", type:\"page\"}\n        }//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9wYWdlL2NvbXBvbmVudC9wYWdlcy9uYXZpZ2F0b3IvbmF2aWdhdG9yLmNzcz90eXBlPXBhZ2UuanMiLCJtYXBwaW5ncyI6IkFBQUE7QUFDQTtBQUNBO0FBQ0EiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vLi9wYWdlL2NvbXBvbmVudC9wYWdlcy9uYXZpZ2F0b3IvbmF2aWdhdG9yLmNzcz9hMGRmIl0sInNvdXJjZXNDb250ZW50IjpbIm1vZHVsZS5leHBvcnRzID0ge1xuICAgICAgICAgICAgc2VnczpbXCIubmF2aWdhdG9yLXRleHQge1xcbiAgZGlzcGxheTogZmxleDtcXG4gIGZvbnQtc2l6ZTogMTZweDtcXG4gIGNvbG9yOiAjMEE1OUY3O1xcbiAgYmFja2dyb3VuZC1jb2xvcjogcmdiYSgwLCAwLCAwLCAwLjA2KTtcXG4gIHRleHQtYWxpZ246IGNlbnRlcjtcXG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcXG4gIGJvcmRlci1yYWRpdXM6IDIwcHg7XFxuICBoZWlnaHQ6IDQwcHg7XFxuICBtYXJnaW4tYm90dG9tOiAxMnB4O1xcbn1cIl0sXG4gICAgICAgICAgICBpbmZvOntwYXRoOlwicGFnZS9jb21wb25lbnQvcGFnZXMvbmF2aWdhdG9yL25hdmlnYXRvclwiLCB0eXBlOlwicGFnZVwifVxuICAgICAgICB9Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./page/component/pages/navigator/navigator.css?type=page\n");

/***/ }),

/***/ "./page/component/pages/navigator/navigator.hxml":
/*!*******************************************************!*\
  !*** ./page/component/pages/navigator/navigator.hxml ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

eval("var render = function () {\n  var _vm = this,\n    _o = _vm._o,\n    _n = _vm._n,\n    _s = _vm._s,\n    _l = _vm._l,\n    _t = _vm._t,\n    _q = _vm._q,\n    _i = _vm._i,\n    _m = _vm._m,\n    _f = _vm._f,\n    _k = _vm._k,\n    _b = _vm._b,\n    _v = _vm._v,\n    _e = _vm._e,\n    _u = _vm._u,\n    _g = _vm._g,\n    _d = _vm._d,\n    _p = _vm._p,\n    _c = _vm._c,\n    $style = _vm.$style,\n    $class = _vm.$class,\n    $slots = _vm.$slots,\n    eventHappen = _vm.eventHappen;\n  return _c('q-page', {\n    attrs: {\n      \"data-internal-update-trigger\": _vm.$dataprops.internal__updateTrigger\n    }\n  }, [_c('q-as-cell', [_c('q-navigator', {\n    attrs: {\n      \"url\": \"navigate/navigate\",\n      \"open-type\": \"navigate\"\n    }\n  }, [_c('q-view', {\n    staticClass: \"navigator-text\"\n  }, [_v(\"保留当前页面,跳转到新页面\")])], 1), _c('q-navigator', {\n    attrs: {\n      \"url\": \"redirect/redirect\",\n      \"open-type\": \"redirect\"\n    }\n  }, [_c('q-view', {\n    staticClass: \"navigator-text\"\n  }, [_v(\"关闭当前页面,跳转到新页面\")])], 1), _c('q-navigator', {\n    attrs: {\n      \"url\": \"/page/API/index\",\n      \"open-type\": \"switchTab\"\n    }\n  }, [_c('q-view', {\n    staticClass: \"navigator-text\"\n  }, [_v(\"跳转到tabBar页面\")])], 1)], 1)], 1);\n};\nvar staticRenderFns = [];\nrender._withStripped = true;\nconst pageConfig = {\n  path: \"page/component/pages/navigator/navigator\",\n  globalComponents: {\n    \"q-as-cell\": __pageComponentInfos['asui/as-cell/as-cell']\n  },\n  jsonData: {},\n  components: {},\n  render: render,\n  type: \"page\",\n  staticRenderFns: staticRenderFns,\n  _scopeId: \"data-q-25121471\",\n  asyncComponents: {},\n  placeholderComponents: {}\n};\nglobal.pageLoaded(pageConfig);\nconst cssData = __webpack_require__(/*! ./page/component/pages/navigator/navigator.css?type=page */ \"./page/component/pages/navigator/navigator.css?type=page\");\ninjectStyle(cssData.segs, cssData.sourcemap, cssData.info);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9wYWdlL2NvbXBvbmVudC9wYWdlcy9uYXZpZ2F0b3IvbmF2aWdhdG9yLmh4bWwuanMiLCJtYXBwaW5ncyI6IkFBQUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vLi9wYWdlL2NvbXBvbmVudC9wYWdlcy9uYXZpZ2F0b3IvbmF2aWdhdG9yLmh4bWw/YWJjZCJdLCJzb3VyY2VzQ29udGVudCI6WyJ2YXIgcmVuZGVyID0gZnVuY3Rpb24gKCkge1xuICB2YXIgX3ZtID0gdGhpcyxcbiAgICBfbyA9IF92bS5fbyxcbiAgICBfbiA9IF92bS5fbixcbiAgICBfcyA9IF92bS5fcyxcbiAgICBfbCA9IF92bS5fbCxcbiAgICBfdCA9IF92bS5fdCxcbiAgICBfcSA9IF92bS5fcSxcbiAgICBfaSA9IF92bS5faSxcbiAgICBfbSA9IF92bS5fbSxcbiAgICBfZiA9IF92bS5fZixcbiAgICBfayA9IF92bS5fayxcbiAgICBfYiA9IF92bS5fYixcbiAgICBfdiA9IF92bS5fdixcbiAgICBfZSA9IF92bS5fZSxcbiAgICBfdSA9IF92bS5fdSxcbiAgICBfZyA9IF92bS5fZyxcbiAgICBfZCA9IF92bS5fZCxcbiAgICBfcCA9IF92bS5fcCxcbiAgICBfYyA9IF92bS5fYyxcbiAgICAkc3R5bGUgPSBfdm0uJHN0eWxlLFxuICAgICRjbGFzcyA9IF92bS4kY2xhc3MsXG4gICAgJHNsb3RzID0gX3ZtLiRzbG90cyxcbiAgICBldmVudEhhcHBlbiA9IF92bS5ldmVudEhhcHBlbjtcbiAgcmV0dXJuIF9jKCdxLXBhZ2UnLCB7XG4gICAgYXR0cnM6IHtcbiAgICAgIFwiZGF0YS1pbnRlcm5hbC11cGRhdGUtdHJpZ2dlclwiOiBfdm0uJGRhdGFwcm9wcy5pbnRlcm5hbF9fdXBkYXRlVHJpZ2dlclxuICAgIH1cbiAgfSwgW19jKCdxLWFzLWNlbGwnLCBbX2MoJ3EtbmF2aWdhdG9yJywge1xuICAgIGF0dHJzOiB7XG4gICAgICBcInVybFwiOiBcIm5hdmlnYXRlL25hdmlnYXRlXCIsXG4gICAgICBcIm9wZW4tdHlwZVwiOiBcIm5hdmlnYXRlXCJcbiAgICB9XG4gIH0sIFtfYygncS12aWV3Jywge1xuICAgIHN0YXRpY0NsYXNzOiBcIm5hdmlnYXRvci10ZXh0XCJcbiAgfSwgW192KFwi5L+d55WZ5b2T5YmN6aG16Z2iLOi3s+i9rOWIsOaWsOmhtemdolwiKV0pXSwgMSksIF9jKCdxLW5hdmlnYXRvcicsIHtcbiAgICBhdHRyczoge1xuICAgICAgXCJ1cmxcIjogXCJyZWRpcmVjdC9yZWRpcmVjdFwiLFxuICAgICAgXCJvcGVuLXR5cGVcIjogXCJyZWRpcmVjdFwiXG4gICAgfVxuICB9LCBbX2MoJ3EtdmlldycsIHtcbiAgICBzdGF0aWNDbGFzczogXCJuYXZpZ2F0b3ItdGV4dFwiXG4gIH0sIFtfdihcIuWFs+mXreW9k+WJjemhtemdoizot7PovazliLDmlrDpobXpnaJcIildKV0sIDEpLCBfYygncS1uYXZpZ2F0b3InLCB7XG4gICAgYXR0cnM6IHtcbiAgICAgIFwidXJsXCI6IFwiL3BhZ2UvQVBJL2luZGV4XCIsXG4gICAgICBcIm9wZW4tdHlwZVwiOiBcInN3aXRjaFRhYlwiXG4gICAgfVxuICB9LCBbX2MoJ3EtdmlldycsIHtcbiAgICBzdGF0aWNDbGFzczogXCJuYXZpZ2F0b3ItdGV4dFwiXG4gIH0sIFtfdihcIui3s+i9rOWIsHRhYkJhcumhtemdolwiKV0pXSwgMSldLCAxKV0sIDEpO1xufTtcbnZhciBzdGF0aWNSZW5kZXJGbnMgPSBbXTtcbnJlbmRlci5fd2l0aFN0cmlwcGVkID0gdHJ1ZTtcbmNvbnN0IHBhZ2VDb25maWcgPSB7XG4gIHBhdGg6IFwicGFnZS9jb21wb25lbnQvcGFnZXMvbmF2aWdhdG9yL25hdmlnYXRvclwiLFxuICBnbG9iYWxDb21wb25lbnRzOiB7XG4gICAgXCJxLWFzLWNlbGxcIjogX19wYWdlQ29tcG9uZW50SW5mb3NbJ2FzdWkvYXMtY2VsbC9hcy1jZWxsJ11cbiAgfSxcbiAganNvbkRhdGE6IHt9LFxuICBjb21wb25lbnRzOiB7fSxcbiAgcmVuZGVyOiByZW5kZXIsXG4gIHR5cGU6IFwicGFnZVwiLFxuICBzdGF0aWNSZW5kZXJGbnM6IHN0YXRpY1JlbmRlckZucyxcbiAgX3Njb3BlSWQ6IFwiZGF0YS1xLTI1MTIxNDcxXCIsXG4gIGFzeW5jQ29tcG9uZW50czoge30sXG4gIHBsYWNlaG9sZGVyQ29tcG9uZW50czoge31cbn07XG5nbG9iYWwucGFnZUxvYWRlZChwYWdlQ29uZmlnKTtcbmNvbnN0IGNzc0RhdGEgPSByZXF1aXJlKFwiL1VzZXJzL3RjMDMxMzM4L3RjQ29kZS9BU0NGX2RlbW9fMjAyNTExMTEvYXNjZi9hc2NmX3NyYy9wYWdlL2NvbXBvbmVudC9wYWdlcy9uYXZpZ2F0b3IvbmF2aWdhdG9yLmNzcz90eXBlPXBhZ2VcIik7XG5pbmplY3RTdHlsZShjc3NEYXRhLnNlZ3MsIGNzc0RhdGEuc291cmNlbWFwLCBjc3NEYXRhLmluZm8pOyJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./page/component/pages/navigator/navigator.hxml\n");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./page/component/pages/navigator/navigator.hxml");
/******/ 	
/******/ })()
;