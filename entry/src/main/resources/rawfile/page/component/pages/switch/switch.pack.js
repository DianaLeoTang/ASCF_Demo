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

/***/ "./page/component/pages/switch/switch.css?type=page":
/*!**********************************************************!*\
  !*** ./page/component/pages/switch/switch.css?type=page ***!
  \**********************************************************/
/***/ ((module) => {

eval("module.exports = {\n            segs:[\".switch-box {\\n    display: flex;\\n    justify-content: start;\\n    align-items: center;\\n    margin-bottom: 8px;\\n}\\n\\n.switch-label {\\n    font-size: 14px;\\n    color: rgba(0, 0, 0, 0.6);\\n    margin-right: 16px;\\n    text-align: center;\\n}\"],\n            info:{path:\"page/component/pages/switch/switch\", type:\"page\"}\n        }//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9wYWdlL2NvbXBvbmVudC9wYWdlcy9zd2l0Y2gvc3dpdGNoLmNzcz90eXBlPXBhZ2UuanMiLCJtYXBwaW5ncyI6IkFBQUE7QUFDQTtBQUNBO0FBQ0EiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vLi9wYWdlL2NvbXBvbmVudC9wYWdlcy9zd2l0Y2gvc3dpdGNoLmNzcz81Njk3Il0sInNvdXJjZXNDb250ZW50IjpbIm1vZHVsZS5leHBvcnRzID0ge1xuICAgICAgICAgICAgc2VnczpbXCIuc3dpdGNoLWJveCB7XFxuICAgIGRpc3BsYXk6IGZsZXg7XFxuICAgIGp1c3RpZnktY29udGVudDogc3RhcnQ7XFxuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XFxuICAgIG1hcmdpbi1ib3R0b206IDhweDtcXG59XFxuXFxuLnN3aXRjaC1sYWJlbCB7XFxuICAgIGZvbnQtc2l6ZTogMTRweDtcXG4gICAgY29sb3I6IHJnYmEoMCwgMCwgMCwgMC42KTtcXG4gICAgbWFyZ2luLXJpZ2h0OiAxNnB4O1xcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XFxufVwiXSxcbiAgICAgICAgICAgIGluZm86e3BhdGg6XCJwYWdlL2NvbXBvbmVudC9wYWdlcy9zd2l0Y2gvc3dpdGNoXCIsIHR5cGU6XCJwYWdlXCJ9XG4gICAgICAgIH0iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./page/component/pages/switch/switch.css?type=page\n");

/***/ }),

/***/ "./page/component/pages/switch/switch.hxml":
/*!*************************************************!*\
  !*** ./page/component/pages/switch/switch.hxml ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

eval("var render = function () {\n  var _vm = this,\n    _o = _vm._o,\n    _n = _vm._n,\n    _s = _vm._s,\n    _l = _vm._l,\n    _t = _vm._t,\n    _q = _vm._q,\n    _i = _vm._i,\n    _m = _vm._m,\n    _f = _vm._f,\n    _k = _vm._k,\n    _b = _vm._b,\n    _v = _vm._v,\n    _e = _vm._e,\n    _u = _vm._u,\n    _g = _vm._g,\n    _d = _vm._d,\n    _p = _vm._p,\n    _c = _vm._c,\n    $style = _vm.$style,\n    $class = _vm.$class,\n    $slots = _vm.$slots,\n    eventHappen = _vm.eventHappen;\n  return _c('q-page', {\n    attrs: {\n      \"data-internal-update-trigger\": _vm.$dataprops.internal__updateTrigger\n    }\n  }, [_c('q-as-cell', {\n    attrs: {\n      \"title\": '当前状态：' + (_vm.$dataprops.isChecked ? `开启` : `关闭`)\n    }\n  }, [_c('q-view', {\n    staticClass: \"switch-box\"\n  }, [_c('q-view', {\n    staticClass: \"switch-label\"\n  }, [_v(\"状态\")]), _c('q-switch', {\n    attrs: {\n      \"checked\": _vm.$dataprops.isChecked,\n      \"disabled\": _vm.$dataprops.isDisabled\n    },\n    on: {\n      \"change\": function ($event) {\n        return eventHappen('switch1Change', $event);\n      },\n      \"syncViewEvent\": function ($event) {\n        eventHappen('_syncViewEvent', $event, {\n          \"checked\": \"isChecked\"\n        });\n      }\n    }\n  })], 1), _c('q-view', {\n    staticClass: \"switch-box\"\n  }, [_c('q-view', {\n    staticClass: \"switch-label\",\n    on: {\n      \"change\": function ($event) {\n        return eventHappen('switch2Change', $event);\n      }\n    }\n  }, [_v(\"禁用Switch\")]), _c('q-switch', {\n    on: {\n      \"change\": function ($event) {\n        return eventHappen('switch2Change', $event);\n      }\n    }\n  })], 1)], 1)], 1);\n};\nvar staticRenderFns = [];\nrender._withStripped = true;\nconst pageConfig = {\n  path: \"page/component/pages/switch/switch\",\n  globalComponents: {\n    \"q-as-cell\": __pageComponentInfos['asui/as-cell/as-cell']\n  },\n  jsonData: {},\n  components: {},\n  render: render,\n  type: \"page\",\n  staticRenderFns: staticRenderFns,\n  _scopeId: \"data-q-6c54a401\",\n  asyncComponents: {},\n  placeholderComponents: {}\n};\nglobal.pageLoaded(pageConfig);\nconst cssData = __webpack_require__(/*! ./page/component/pages/switch/switch.css?type=page */ \"./page/component/pages/switch/switch.css?type=page\");\ninjectStyle(cssData.segs, cssData.sourcemap, cssData.info);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9wYWdlL2NvbXBvbmVudC9wYWdlcy9zd2l0Y2gvc3dpdGNoLmh4bWwuanMiLCJtYXBwaW5ncyI6IkFBQUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vLy4vcGFnZS9jb21wb25lbnQvcGFnZXMvc3dpdGNoL3N3aXRjaC5oeG1sPzYzOTIiXSwic291cmNlc0NvbnRlbnQiOlsidmFyIHJlbmRlciA9IGZ1bmN0aW9uICgpIHtcbiAgdmFyIF92bSA9IHRoaXMsXG4gICAgX28gPSBfdm0uX28sXG4gICAgX24gPSBfdm0uX24sXG4gICAgX3MgPSBfdm0uX3MsXG4gICAgX2wgPSBfdm0uX2wsXG4gICAgX3QgPSBfdm0uX3QsXG4gICAgX3EgPSBfdm0uX3EsXG4gICAgX2kgPSBfdm0uX2ksXG4gICAgX20gPSBfdm0uX20sXG4gICAgX2YgPSBfdm0uX2YsXG4gICAgX2sgPSBfdm0uX2ssXG4gICAgX2IgPSBfdm0uX2IsXG4gICAgX3YgPSBfdm0uX3YsXG4gICAgX2UgPSBfdm0uX2UsXG4gICAgX3UgPSBfdm0uX3UsXG4gICAgX2cgPSBfdm0uX2csXG4gICAgX2QgPSBfdm0uX2QsXG4gICAgX3AgPSBfdm0uX3AsXG4gICAgX2MgPSBfdm0uX2MsXG4gICAgJHN0eWxlID0gX3ZtLiRzdHlsZSxcbiAgICAkY2xhc3MgPSBfdm0uJGNsYXNzLFxuICAgICRzbG90cyA9IF92bS4kc2xvdHMsXG4gICAgZXZlbnRIYXBwZW4gPSBfdm0uZXZlbnRIYXBwZW47XG4gIHJldHVybiBfYygncS1wYWdlJywge1xuICAgIGF0dHJzOiB7XG4gICAgICBcImRhdGEtaW50ZXJuYWwtdXBkYXRlLXRyaWdnZXJcIjogX3ZtLiRkYXRhcHJvcHMuaW50ZXJuYWxfX3VwZGF0ZVRyaWdnZXJcbiAgICB9XG4gIH0sIFtfYygncS1hcy1jZWxsJywge1xuICAgIGF0dHJzOiB7XG4gICAgICBcInRpdGxlXCI6ICflvZPliY3nirbmgIHvvJonICsgKF92bS4kZGF0YXByb3BzLmlzQ2hlY2tlZCA/IGDlvIDlkK9gIDogYOWFs+mXrWApXG4gICAgfVxuICB9LCBbX2MoJ3EtdmlldycsIHtcbiAgICBzdGF0aWNDbGFzczogXCJzd2l0Y2gtYm94XCJcbiAgfSwgW19jKCdxLXZpZXcnLCB7XG4gICAgc3RhdGljQ2xhc3M6IFwic3dpdGNoLWxhYmVsXCJcbiAgfSwgW192KFwi54q25oCBXCIpXSksIF9jKCdxLXN3aXRjaCcsIHtcbiAgICBhdHRyczoge1xuICAgICAgXCJjaGVja2VkXCI6IF92bS4kZGF0YXByb3BzLmlzQ2hlY2tlZCxcbiAgICAgIFwiZGlzYWJsZWRcIjogX3ZtLiRkYXRhcHJvcHMuaXNEaXNhYmxlZFxuICAgIH0sXG4gICAgb246IHtcbiAgICAgIFwiY2hhbmdlXCI6IGZ1bmN0aW9uICgkZXZlbnQpIHtcbiAgICAgICAgcmV0dXJuIGV2ZW50SGFwcGVuKCdzd2l0Y2gxQ2hhbmdlJywgJGV2ZW50KTtcbiAgICAgIH0sXG4gICAgICBcInN5bmNWaWV3RXZlbnRcIjogZnVuY3Rpb24gKCRldmVudCkge1xuICAgICAgICBldmVudEhhcHBlbignX3N5bmNWaWV3RXZlbnQnLCAkZXZlbnQsIHtcbiAgICAgICAgICBcImNoZWNrZWRcIjogXCJpc0NoZWNrZWRcIlxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG4gIH0pXSwgMSksIF9jKCdxLXZpZXcnLCB7XG4gICAgc3RhdGljQ2xhc3M6IFwic3dpdGNoLWJveFwiXG4gIH0sIFtfYygncS12aWV3Jywge1xuICAgIHN0YXRpY0NsYXNzOiBcInN3aXRjaC1sYWJlbFwiLFxuICAgIG9uOiB7XG4gICAgICBcImNoYW5nZVwiOiBmdW5jdGlvbiAoJGV2ZW50KSB7XG4gICAgICAgIHJldHVybiBldmVudEhhcHBlbignc3dpdGNoMkNoYW5nZScsICRldmVudCk7XG4gICAgICB9XG4gICAgfVxuICB9LCBbX3YoXCLnpoHnlKhTd2l0Y2hcIildKSwgX2MoJ3Etc3dpdGNoJywge1xuICAgIG9uOiB7XG4gICAgICBcImNoYW5nZVwiOiBmdW5jdGlvbiAoJGV2ZW50KSB7XG4gICAgICAgIHJldHVybiBldmVudEhhcHBlbignc3dpdGNoMkNoYW5nZScsICRldmVudCk7XG4gICAgICB9XG4gICAgfVxuICB9KV0sIDEpXSwgMSldLCAxKTtcbn07XG52YXIgc3RhdGljUmVuZGVyRm5zID0gW107XG5yZW5kZXIuX3dpdGhTdHJpcHBlZCA9IHRydWU7XG5jb25zdCBwYWdlQ29uZmlnID0ge1xuICBwYXRoOiBcInBhZ2UvY29tcG9uZW50L3BhZ2VzL3N3aXRjaC9zd2l0Y2hcIixcbiAgZ2xvYmFsQ29tcG9uZW50czoge1xuICAgIFwicS1hcy1jZWxsXCI6IF9fcGFnZUNvbXBvbmVudEluZm9zWydhc3VpL2FzLWNlbGwvYXMtY2VsbCddXG4gIH0sXG4gIGpzb25EYXRhOiB7fSxcbiAgY29tcG9uZW50czoge30sXG4gIHJlbmRlcjogcmVuZGVyLFxuICB0eXBlOiBcInBhZ2VcIixcbiAgc3RhdGljUmVuZGVyRm5zOiBzdGF0aWNSZW5kZXJGbnMsXG4gIF9zY29wZUlkOiBcImRhdGEtcS02YzU0YTQwMVwiLFxuICBhc3luY0NvbXBvbmVudHM6IHt9LFxuICBwbGFjZWhvbGRlckNvbXBvbmVudHM6IHt9XG59O1xuZ2xvYmFsLnBhZ2VMb2FkZWQocGFnZUNvbmZpZyk7XG5jb25zdCBjc3NEYXRhID0gcmVxdWlyZShcIi9Vc2Vycy90YzAzMTMzOC90Y0NvZGUvQVNDRl9kZW1vXzIwMjUxMTExL2FzY2YvYXNjZl9zcmMvcGFnZS9jb21wb25lbnQvcGFnZXMvc3dpdGNoL3N3aXRjaC5jc3M/dHlwZT1wYWdlXCIpO1xuaW5qZWN0U3R5bGUoY3NzRGF0YS5zZWdzLCBjc3NEYXRhLnNvdXJjZW1hcCwgY3NzRGF0YS5pbmZvKTsiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./page/component/pages/switch/switch.hxml\n");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./page/component/pages/switch/switch.hxml");
/******/ 	
/******/ })()
;