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

/***/ "./page/component/pages/text/text.css?type=page":
/*!******************************************************!*\
  !*** ./page/component/pages/text/text.css?type=page ***!
  \******************************************************/
/***/ ((module) => {

eval("module.exports = {\n            segs:[\".text-box {\\n  display: flex;\\n  justify-content: center;\\n  align-items: center;\\n  text-align: right;\\n  line-height: 2em;\\n  height: 200px;\\n  border: 1px solid rgba(0, 0, 0, 0.4);\\n  border-radius: 8px;\\n}\\n\\n.btn-ui {\\n  justify-content: center;\\n}\"],\n            info:{path:\"page/component/pages/text/text\", type:\"page\"}\n        }//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9wYWdlL2NvbXBvbmVudC9wYWdlcy90ZXh0L3RleHQuY3NzP3R5cGU9cGFnZS5qcyIsIm1hcHBpbmdzIjoiQUFBQTtBQUNBO0FBQ0E7QUFDQSIsInNvdXJjZXMiOlsid2VicGFjazovLy8uL3BhZ2UvY29tcG9uZW50L3BhZ2VzL3RleHQvdGV4dC5jc3M/ODI1ZCJdLCJzb3VyY2VzQ29udGVudCI6WyJtb2R1bGUuZXhwb3J0cyA9IHtcbiAgICAgICAgICAgIHNlZ3M6W1wiLnRleHQtYm94IHtcXG4gIGRpc3BsYXk6IGZsZXg7XFxuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XFxuICB0ZXh0LWFsaWduOiByaWdodDtcXG4gIGxpbmUtaGVpZ2h0OiAyZW07XFxuICBoZWlnaHQ6IDIwMHB4O1xcbiAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgwLCAwLCAwLCAwLjQpO1xcbiAgYm9yZGVyLXJhZGl1czogOHB4O1xcbn1cXG5cXG4uYnRuLXVpIHtcXG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xcbn1cIl0sXG4gICAgICAgICAgICBpbmZvOntwYXRoOlwicGFnZS9jb21wb25lbnQvcGFnZXMvdGV4dC90ZXh0XCIsIHR5cGU6XCJwYWdlXCJ9XG4gICAgICAgIH0iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./page/component/pages/text/text.css?type=page\n");

/***/ }),

/***/ "./page/component/pages/text/text.hxml":
/*!*********************************************!*\
  !*** ./page/component/pages/text/text.hxml ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

eval("var render = function () {\n  var _vm = this,\n    _o = _vm._o,\n    _n = _vm._n,\n    _s = _vm._s,\n    _l = _vm._l,\n    _t = _vm._t,\n    _q = _vm._q,\n    _i = _vm._i,\n    _m = _vm._m,\n    _f = _vm._f,\n    _k = _vm._k,\n    _b = _vm._b,\n    _v = _vm._v,\n    _e = _vm._e,\n    _u = _vm._u,\n    _g = _vm._g,\n    _d = _vm._d,\n    _p = _vm._p,\n    _c = _vm._c,\n    $style = _vm.$style,\n    $class = _vm.$class,\n    $slots = _vm.$slots,\n    eventHappen = _vm.eventHappen;\n  return _c('q-page', {\n    attrs: {\n      \"data-internal-update-trigger\": _vm.$dataprops.internal__updateTrigger\n    }\n  }, [_c('q-as-cell', [_c('q-view', {\n    staticClass: \"text-box\"\n  }, [_c('q-text', {\n    attrs: {\n      \"decode\": true,\n      \"user-select\": true\n    }\n  }, [_v(_s(_vm.$dataprops.text))])], 1)], 1), _c('q-as-cell', [_c('q-button', {\n    directives: [{\n      name: \"touch\",\n      rawName: \"v-touch:tap\",\n      value: 'add',\n      expression: \"'add'\",\n      arg: \"tap\"\n    }],\n    staticClass: \"btn-ui\",\n    attrs: {\n      \"type\": \"primary\",\n      \"disabled\": !_vm.$dataprops.canAdd\n    },\n    on: {\n      \"tap\": function ($event) {\n        return eventHappen('add', $event);\n      }\n    }\n  }, [_v(\"add line\")]), _c('q-button', {\n    directives: [{\n      name: \"touch\",\n      rawName: \"v-touch:tap\",\n      value: 'remove',\n      expression: \"'remove'\",\n      arg: \"tap\"\n    }],\n    staticClass: \"btn-ui\",\n    attrs: {\n      \"disabled\": !_vm.$dataprops.canRemove\n    },\n    on: {\n      \"tap\": function ($event) {\n        return eventHappen('remove', $event);\n      }\n    }\n  }, [_v(\"remove line\")])], 1)], 1);\n};\nvar staticRenderFns = [];\nrender._withStripped = true;\nconst pageConfig = {\n  path: \"page/component/pages/text/text\",\n  globalComponents: {\n    \"q-as-cell\": __pageComponentInfos['asui/as-cell/as-cell']\n  },\n  jsonData: {},\n  components: {},\n  render: render,\n  type: \"page\",\n  staticRenderFns: staticRenderFns,\n  _scopeId: \"data-q-509e60e1\",\n  asyncComponents: {},\n  placeholderComponents: {}\n};\nglobal.pageLoaded(pageConfig);\nconst cssData = __webpack_require__(/*! ./page/component/pages/text/text.css?type=page */ \"./page/component/pages/text/text.css?type=page\");\ninjectStyle(cssData.segs, cssData.sourcemap, cssData.info);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9wYWdlL2NvbXBvbmVudC9wYWdlcy90ZXh0L3RleHQuaHhtbC5qcyIsIm1hcHBpbmdzIjoiQUFBQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSIsInNvdXJjZXMiOlsid2VicGFjazovLy8uL3BhZ2UvY29tcG9uZW50L3BhZ2VzL3RleHQvdGV4dC5oeG1sPzgzOGEiXSwic291cmNlc0NvbnRlbnQiOlsidmFyIHJlbmRlciA9IGZ1bmN0aW9uICgpIHtcbiAgdmFyIF92bSA9IHRoaXMsXG4gICAgX28gPSBfdm0uX28sXG4gICAgX24gPSBfdm0uX24sXG4gICAgX3MgPSBfdm0uX3MsXG4gICAgX2wgPSBfdm0uX2wsXG4gICAgX3QgPSBfdm0uX3QsXG4gICAgX3EgPSBfdm0uX3EsXG4gICAgX2kgPSBfdm0uX2ksXG4gICAgX20gPSBfdm0uX20sXG4gICAgX2YgPSBfdm0uX2YsXG4gICAgX2sgPSBfdm0uX2ssXG4gICAgX2IgPSBfdm0uX2IsXG4gICAgX3YgPSBfdm0uX3YsXG4gICAgX2UgPSBfdm0uX2UsXG4gICAgX3UgPSBfdm0uX3UsXG4gICAgX2cgPSBfdm0uX2csXG4gICAgX2QgPSBfdm0uX2QsXG4gICAgX3AgPSBfdm0uX3AsXG4gICAgX2MgPSBfdm0uX2MsXG4gICAgJHN0eWxlID0gX3ZtLiRzdHlsZSxcbiAgICAkY2xhc3MgPSBfdm0uJGNsYXNzLFxuICAgICRzbG90cyA9IF92bS4kc2xvdHMsXG4gICAgZXZlbnRIYXBwZW4gPSBfdm0uZXZlbnRIYXBwZW47XG4gIHJldHVybiBfYygncS1wYWdlJywge1xuICAgIGF0dHJzOiB7XG4gICAgICBcImRhdGEtaW50ZXJuYWwtdXBkYXRlLXRyaWdnZXJcIjogX3ZtLiRkYXRhcHJvcHMuaW50ZXJuYWxfX3VwZGF0ZVRyaWdnZXJcbiAgICB9XG4gIH0sIFtfYygncS1hcy1jZWxsJywgW19jKCdxLXZpZXcnLCB7XG4gICAgc3RhdGljQ2xhc3M6IFwidGV4dC1ib3hcIlxuICB9LCBbX2MoJ3EtdGV4dCcsIHtcbiAgICBhdHRyczoge1xuICAgICAgXCJkZWNvZGVcIjogdHJ1ZSxcbiAgICAgIFwidXNlci1zZWxlY3RcIjogdHJ1ZVxuICAgIH1cbiAgfSwgW192KF9zKF92bS4kZGF0YXByb3BzLnRleHQpKV0pXSwgMSldLCAxKSwgX2MoJ3EtYXMtY2VsbCcsIFtfYygncS1idXR0b24nLCB7XG4gICAgZGlyZWN0aXZlczogW3tcbiAgICAgIG5hbWU6IFwidG91Y2hcIixcbiAgICAgIHJhd05hbWU6IFwidi10b3VjaDp0YXBcIixcbiAgICAgIHZhbHVlOiAnYWRkJyxcbiAgICAgIGV4cHJlc3Npb246IFwiJ2FkZCdcIixcbiAgICAgIGFyZzogXCJ0YXBcIlxuICAgIH1dLFxuICAgIHN0YXRpY0NsYXNzOiBcImJ0bi11aVwiLFxuICAgIGF0dHJzOiB7XG4gICAgICBcInR5cGVcIjogXCJwcmltYXJ5XCIsXG4gICAgICBcImRpc2FibGVkXCI6ICFfdm0uJGRhdGFwcm9wcy5jYW5BZGRcbiAgICB9LFxuICAgIG9uOiB7XG4gICAgICBcInRhcFwiOiBmdW5jdGlvbiAoJGV2ZW50KSB7XG4gICAgICAgIHJldHVybiBldmVudEhhcHBlbignYWRkJywgJGV2ZW50KTtcbiAgICAgIH1cbiAgICB9XG4gIH0sIFtfdihcImFkZCBsaW5lXCIpXSksIF9jKCdxLWJ1dHRvbicsIHtcbiAgICBkaXJlY3RpdmVzOiBbe1xuICAgICAgbmFtZTogXCJ0b3VjaFwiLFxuICAgICAgcmF3TmFtZTogXCJ2LXRvdWNoOnRhcFwiLFxuICAgICAgdmFsdWU6ICdyZW1vdmUnLFxuICAgICAgZXhwcmVzc2lvbjogXCIncmVtb3ZlJ1wiLFxuICAgICAgYXJnOiBcInRhcFwiXG4gICAgfV0sXG4gICAgc3RhdGljQ2xhc3M6IFwiYnRuLXVpXCIsXG4gICAgYXR0cnM6IHtcbiAgICAgIFwiZGlzYWJsZWRcIjogIV92bS4kZGF0YXByb3BzLmNhblJlbW92ZVxuICAgIH0sXG4gICAgb246IHtcbiAgICAgIFwidGFwXCI6IGZ1bmN0aW9uICgkZXZlbnQpIHtcbiAgICAgICAgcmV0dXJuIGV2ZW50SGFwcGVuKCdyZW1vdmUnLCAkZXZlbnQpO1xuICAgICAgfVxuICAgIH1cbiAgfSwgW192KFwicmVtb3ZlIGxpbmVcIildKV0sIDEpXSwgMSk7XG59O1xudmFyIHN0YXRpY1JlbmRlckZucyA9IFtdO1xucmVuZGVyLl93aXRoU3RyaXBwZWQgPSB0cnVlO1xuY29uc3QgcGFnZUNvbmZpZyA9IHtcbiAgcGF0aDogXCJwYWdlL2NvbXBvbmVudC9wYWdlcy90ZXh0L3RleHRcIixcbiAgZ2xvYmFsQ29tcG9uZW50czoge1xuICAgIFwicS1hcy1jZWxsXCI6IF9fcGFnZUNvbXBvbmVudEluZm9zWydhc3VpL2FzLWNlbGwvYXMtY2VsbCddXG4gIH0sXG4gIGpzb25EYXRhOiB7fSxcbiAgY29tcG9uZW50czoge30sXG4gIHJlbmRlcjogcmVuZGVyLFxuICB0eXBlOiBcInBhZ2VcIixcbiAgc3RhdGljUmVuZGVyRm5zOiBzdGF0aWNSZW5kZXJGbnMsXG4gIF9zY29wZUlkOiBcImRhdGEtcS01MDllNjBlMVwiLFxuICBhc3luY0NvbXBvbmVudHM6IHt9LFxuICBwbGFjZWhvbGRlckNvbXBvbmVudHM6IHt9XG59O1xuZ2xvYmFsLnBhZ2VMb2FkZWQocGFnZUNvbmZpZyk7XG5jb25zdCBjc3NEYXRhID0gcmVxdWlyZShcIi9Vc2Vycy90YzAzMTMzOC90Y0NvZGUvQVNDRl9kZW1vXzIwMjUxMTExL2FzY2YvYXNjZl9zcmMvcGFnZS9jb21wb25lbnQvcGFnZXMvdGV4dC90ZXh0LmNzcz90eXBlPXBhZ2VcIik7XG5pbmplY3RTdHlsZShjc3NEYXRhLnNlZ3MsIGNzc0RhdGEuc291cmNlbWFwLCBjc3NEYXRhLmluZm8pOyJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./page/component/pages/text/text.hxml\n");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./page/component/pages/text/text.hxml");
/******/ 	
/******/ })()
;