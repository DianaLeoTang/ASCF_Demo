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

/***/ "./page/component/pages/canvas/canvas.css?type=page":
/*!**********************************************************!*\
  !*** ./page/component/pages/canvas/canvas.css?type=page ***!
  \**********************************************************/
/***/ ((module) => {

eval("module.exports = {\n            segs:[\".canvas {\\n  height: 300px;\\n  width: 100%;\\n  background-color: rgba(0, 0, 0, 0.1);\\n}\\n\\n.btn-ui {\\n  margin-top: 24px;\\n  justify-content: center;\\n}\"],\n            info:{path:\"page/component/pages/canvas/canvas\", type:\"page\"}\n        }//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9wYWdlL2NvbXBvbmVudC9wYWdlcy9jYW52YXMvY2FudmFzLmNzcz90eXBlPXBhZ2UuanMiLCJtYXBwaW5ncyI6IkFBQUE7QUFDQTtBQUNBO0FBQ0EiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vLi9wYWdlL2NvbXBvbmVudC9wYWdlcy9jYW52YXMvY2FudmFzLmNzcz8wNTYyIl0sInNvdXJjZXNDb250ZW50IjpbIm1vZHVsZS5leHBvcnRzID0ge1xuICAgICAgICAgICAgc2VnczpbXCIuY2FudmFzIHtcXG4gIGhlaWdodDogMzAwcHg7XFxuICB3aWR0aDogMTAwJTtcXG4gIGJhY2tncm91bmQtY29sb3I6IHJnYmEoMCwgMCwgMCwgMC4xKTtcXG59XFxuXFxuLmJ0bi11aSB7XFxuICBtYXJnaW4tdG9wOiAyNHB4O1xcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XFxufVwiXSxcbiAgICAgICAgICAgIGluZm86e3BhdGg6XCJwYWdlL2NvbXBvbmVudC9wYWdlcy9jYW52YXMvY2FudmFzXCIsIHR5cGU6XCJwYWdlXCJ9XG4gICAgICAgIH0iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./page/component/pages/canvas/canvas.css?type=page\n");

/***/ }),

/***/ "./page/component/pages/canvas/canvas.hxml":
/*!*************************************************!*\
  !*** ./page/component/pages/canvas/canvas.hxml ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

eval("var render = function () {\n  var _vm = this,\n    _o = _vm._o,\n    _n = _vm._n,\n    _s = _vm._s,\n    _l = _vm._l,\n    _t = _vm._t,\n    _q = _vm._q,\n    _i = _vm._i,\n    _m = _vm._m,\n    _f = _vm._f,\n    _k = _vm._k,\n    _b = _vm._b,\n    _v = _vm._v,\n    _e = _vm._e,\n    _u = _vm._u,\n    _g = _vm._g,\n    _d = _vm._d,\n    _p = _vm._p,\n    _c = _vm._c,\n    $style = _vm.$style,\n    $class = _vm.$class,\n    $slots = _vm.$slots,\n    eventHappen = _vm.eventHappen;\n  return _c('q-page', {\n    attrs: {\n      \"data-internal-update-trigger\": _vm.$dataprops.internal__updateTrigger\n    }\n  }, [_c('q-as-cell', [_c('q-canvas', {\n    staticClass: \"canvas\",\n    attrs: {\n      \"canvas-id\": \"myCanvas\",\n      \"type\": \"2d\"\n    }\n  }), _c('q-button', {\n    directives: [{\n      name: \"touch\",\n      rawName: \"v-touch:tap\",\n      value: 'drawRectangle',\n      expression: \"'drawRectangle'\",\n      arg: \"tap\"\n    }],\n    staticClass: \"btn-ui\",\n    attrs: {\n      \"type\": \"primary\"\n    },\n    on: {\n      \"tap\": function ($event) {\n        return eventHappen('drawRectangle', $event);\n      }\n    }\n  }, [_v(\"点击在画布绘制矩形\")]), _c('q-button', {\n    directives: [{\n      name: \"touch\",\n      rawName: \"v-touch:tap\",\n      value: 'canvasToTempFilePath',\n      expression: \"'canvasToTempFilePath'\",\n      arg: \"tap\"\n    }],\n    staticClass: \"btn-ui\",\n    attrs: {\n      \"type\": \"primary\"\n    },\n    on: {\n      \"tap\": function ($event) {\n        return eventHappen('canvasToTempFilePath', $event);\n      }\n    }\n  }, [_v(\"点击保存至相册\")])], 1)], 1);\n};\nvar staticRenderFns = [];\nrender._withStripped = true;\nconst pageConfig = {\n  path: \"page/component/pages/canvas/canvas\",\n  globalComponents: {\n    \"q-as-cell\": __pageComponentInfos['asui/as-cell/as-cell']\n  },\n  jsonData: {},\n  components: {},\n  render: render,\n  type: \"page\",\n  staticRenderFns: staticRenderFns,\n  _scopeId: \"data-q-67b97381\",\n  asyncComponents: {},\n  placeholderComponents: {}\n};\nglobal.pageLoaded(pageConfig);\nconst cssData = __webpack_require__(/*! ./page/component/pages/canvas/canvas.css?type=page */ \"./page/component/pages/canvas/canvas.css?type=page\");\ninjectStyle(cssData.segs, cssData.sourcemap, cssData.info);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9wYWdlL2NvbXBvbmVudC9wYWdlcy9jYW52YXMvY2FudmFzLmh4bWwuanMiLCJtYXBwaW5ncyI6IkFBQUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSIsInNvdXJjZXMiOlsid2VicGFjazovLy8uL3BhZ2UvY29tcG9uZW50L3BhZ2VzL2NhbnZhcy9jYW52YXMuaHhtbD8wN2I0Il0sInNvdXJjZXNDb250ZW50IjpbInZhciByZW5kZXIgPSBmdW5jdGlvbiAoKSB7XG4gIHZhciBfdm0gPSB0aGlzLFxuICAgIF9vID0gX3ZtLl9vLFxuICAgIF9uID0gX3ZtLl9uLFxuICAgIF9zID0gX3ZtLl9zLFxuICAgIF9sID0gX3ZtLl9sLFxuICAgIF90ID0gX3ZtLl90LFxuICAgIF9xID0gX3ZtLl9xLFxuICAgIF9pID0gX3ZtLl9pLFxuICAgIF9tID0gX3ZtLl9tLFxuICAgIF9mID0gX3ZtLl9mLFxuICAgIF9rID0gX3ZtLl9rLFxuICAgIF9iID0gX3ZtLl9iLFxuICAgIF92ID0gX3ZtLl92LFxuICAgIF9lID0gX3ZtLl9lLFxuICAgIF91ID0gX3ZtLl91LFxuICAgIF9nID0gX3ZtLl9nLFxuICAgIF9kID0gX3ZtLl9kLFxuICAgIF9wID0gX3ZtLl9wLFxuICAgIF9jID0gX3ZtLl9jLFxuICAgICRzdHlsZSA9IF92bS4kc3R5bGUsXG4gICAgJGNsYXNzID0gX3ZtLiRjbGFzcyxcbiAgICAkc2xvdHMgPSBfdm0uJHNsb3RzLFxuICAgIGV2ZW50SGFwcGVuID0gX3ZtLmV2ZW50SGFwcGVuO1xuICByZXR1cm4gX2MoJ3EtcGFnZScsIHtcbiAgICBhdHRyczoge1xuICAgICAgXCJkYXRhLWludGVybmFsLXVwZGF0ZS10cmlnZ2VyXCI6IF92bS4kZGF0YXByb3BzLmludGVybmFsX191cGRhdGVUcmlnZ2VyXG4gICAgfVxuICB9LCBbX2MoJ3EtYXMtY2VsbCcsIFtfYygncS1jYW52YXMnLCB7XG4gICAgc3RhdGljQ2xhc3M6IFwiY2FudmFzXCIsXG4gICAgYXR0cnM6IHtcbiAgICAgIFwiY2FudmFzLWlkXCI6IFwibXlDYW52YXNcIixcbiAgICAgIFwidHlwZVwiOiBcIjJkXCJcbiAgICB9XG4gIH0pLCBfYygncS1idXR0b24nLCB7XG4gICAgZGlyZWN0aXZlczogW3tcbiAgICAgIG5hbWU6IFwidG91Y2hcIixcbiAgICAgIHJhd05hbWU6IFwidi10b3VjaDp0YXBcIixcbiAgICAgIHZhbHVlOiAnZHJhd1JlY3RhbmdsZScsXG4gICAgICBleHByZXNzaW9uOiBcIidkcmF3UmVjdGFuZ2xlJ1wiLFxuICAgICAgYXJnOiBcInRhcFwiXG4gICAgfV0sXG4gICAgc3RhdGljQ2xhc3M6IFwiYnRuLXVpXCIsXG4gICAgYXR0cnM6IHtcbiAgICAgIFwidHlwZVwiOiBcInByaW1hcnlcIlxuICAgIH0sXG4gICAgb246IHtcbiAgICAgIFwidGFwXCI6IGZ1bmN0aW9uICgkZXZlbnQpIHtcbiAgICAgICAgcmV0dXJuIGV2ZW50SGFwcGVuKCdkcmF3UmVjdGFuZ2xlJywgJGV2ZW50KTtcbiAgICAgIH1cbiAgICB9XG4gIH0sIFtfdihcIueCueWHu+WcqOeUu+W4g+e7mOWItuefqeW9olwiKV0pLCBfYygncS1idXR0b24nLCB7XG4gICAgZGlyZWN0aXZlczogW3tcbiAgICAgIG5hbWU6IFwidG91Y2hcIixcbiAgICAgIHJhd05hbWU6IFwidi10b3VjaDp0YXBcIixcbiAgICAgIHZhbHVlOiAnY2FudmFzVG9UZW1wRmlsZVBhdGgnLFxuICAgICAgZXhwcmVzc2lvbjogXCInY2FudmFzVG9UZW1wRmlsZVBhdGgnXCIsXG4gICAgICBhcmc6IFwidGFwXCJcbiAgICB9XSxcbiAgICBzdGF0aWNDbGFzczogXCJidG4tdWlcIixcbiAgICBhdHRyczoge1xuICAgICAgXCJ0eXBlXCI6IFwicHJpbWFyeVwiXG4gICAgfSxcbiAgICBvbjoge1xuICAgICAgXCJ0YXBcIjogZnVuY3Rpb24gKCRldmVudCkge1xuICAgICAgICByZXR1cm4gZXZlbnRIYXBwZW4oJ2NhbnZhc1RvVGVtcEZpbGVQYXRoJywgJGV2ZW50KTtcbiAgICAgIH1cbiAgICB9XG4gIH0sIFtfdihcIueCueWHu+S/neWtmOiHs+ebuOWGjFwiKV0pXSwgMSldLCAxKTtcbn07XG52YXIgc3RhdGljUmVuZGVyRm5zID0gW107XG5yZW5kZXIuX3dpdGhTdHJpcHBlZCA9IHRydWU7XG5jb25zdCBwYWdlQ29uZmlnID0ge1xuICBwYXRoOiBcInBhZ2UvY29tcG9uZW50L3BhZ2VzL2NhbnZhcy9jYW52YXNcIixcbiAgZ2xvYmFsQ29tcG9uZW50czoge1xuICAgIFwicS1hcy1jZWxsXCI6IF9fcGFnZUNvbXBvbmVudEluZm9zWydhc3VpL2FzLWNlbGwvYXMtY2VsbCddXG4gIH0sXG4gIGpzb25EYXRhOiB7fSxcbiAgY29tcG9uZW50czoge30sXG4gIHJlbmRlcjogcmVuZGVyLFxuICB0eXBlOiBcInBhZ2VcIixcbiAgc3RhdGljUmVuZGVyRm5zOiBzdGF0aWNSZW5kZXJGbnMsXG4gIF9zY29wZUlkOiBcImRhdGEtcS02N2I5NzM4MVwiLFxuICBhc3luY0NvbXBvbmVudHM6IHt9LFxuICBwbGFjZWhvbGRlckNvbXBvbmVudHM6IHt9XG59O1xuZ2xvYmFsLnBhZ2VMb2FkZWQocGFnZUNvbmZpZyk7XG5jb25zdCBjc3NEYXRhID0gcmVxdWlyZShcIi9Vc2Vycy90YzAzMTMzOC90Y0NvZGUvQVNDRl9kZW1vXzIwMjUxMTExL2FzY2YvYXNjZl9zcmMvcGFnZS9jb21wb25lbnQvcGFnZXMvY2FudmFzL2NhbnZhcy5jc3M/dHlwZT1wYWdlXCIpO1xuaW5qZWN0U3R5bGUoY3NzRGF0YS5zZWdzLCBjc3NEYXRhLnNvdXJjZW1hcCwgY3NzRGF0YS5pbmZvKTsiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./page/component/pages/canvas/canvas.hxml\n");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./page/component/pages/canvas/canvas.hxml");
/******/ 	
/******/ })()
;