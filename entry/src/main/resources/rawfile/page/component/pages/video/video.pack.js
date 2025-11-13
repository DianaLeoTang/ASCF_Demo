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

/***/ "./page/component/pages/video/video.css?type=page":
/*!********************************************************!*\
  !*** ./page/component/pages/video/video.css?type=page ***!
  \********************************************************/
/***/ ((module) => {

eval("module.exports = {\n            segs:[\".video {\\n  width: 100%;\\n}\\n\\n.switch-box {\\n  display: flex;\\n  justify-content: space-between;\\n  margin-top: 24px;\\n  margin-left: 16px;\\n}\\n\\n.switch-label {\\n  font-size: 14px;\\n  color: rgba(0, 0, 0, 0.6);\\n}\\n\\n.switch-ui {\\n  margin-right: 10px;\\n}\"],\n            info:{path:\"page/component/pages/video/video\", type:\"page\"}\n        }//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9wYWdlL2NvbXBvbmVudC9wYWdlcy92aWRlby92aWRlby5jc3M/dHlwZT1wYWdlLmpzIiwibWFwcGluZ3MiOiJBQUFBO0FBQ0E7QUFDQTtBQUNBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vLy4vcGFnZS9jb21wb25lbnQvcGFnZXMvdmlkZW8vdmlkZW8uY3NzP2ExMWIiXSwic291cmNlc0NvbnRlbnQiOlsibW9kdWxlLmV4cG9ydHMgPSB7XG4gICAgICAgICAgICBzZWdzOltcIi52aWRlbyB7XFxuICB3aWR0aDogMTAwJTtcXG59XFxuXFxuLnN3aXRjaC1ib3gge1xcbiAgZGlzcGxheTogZmxleDtcXG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcXG4gIG1hcmdpbi10b3A6IDI0cHg7XFxuICBtYXJnaW4tbGVmdDogMTZweDtcXG59XFxuXFxuLnN3aXRjaC1sYWJlbCB7XFxuICBmb250LXNpemU6IDE0cHg7XFxuICBjb2xvcjogcmdiYSgwLCAwLCAwLCAwLjYpO1xcbn1cXG5cXG4uc3dpdGNoLXVpIHtcXG4gIG1hcmdpbi1yaWdodDogMTBweDtcXG59XCJdLFxuICAgICAgICAgICAgaW5mbzp7cGF0aDpcInBhZ2UvY29tcG9uZW50L3BhZ2VzL3ZpZGVvL3ZpZGVvXCIsIHR5cGU6XCJwYWdlXCJ9XG4gICAgICAgIH0iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./page/component/pages/video/video.css?type=page\n");

/***/ }),

/***/ "./page/component/pages/video/video.hxml":
/*!***********************************************!*\
  !*** ./page/component/pages/video/video.hxml ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

eval("var render = function () {\n  var _vm = this,\n    _o = _vm._o,\n    _n = _vm._n,\n    _s = _vm._s,\n    _l = _vm._l,\n    _t = _vm._t,\n    _q = _vm._q,\n    _i = _vm._i,\n    _m = _vm._m,\n    _f = _vm._f,\n    _k = _vm._k,\n    _b = _vm._b,\n    _v = _vm._v,\n    _e = _vm._e,\n    _u = _vm._u,\n    _g = _vm._g,\n    _d = _vm._d,\n    _p = _vm._p,\n    _c = _vm._c,\n    $style = _vm.$style,\n    $class = _vm.$class,\n    $slots = _vm.$slots,\n    eventHappen = _vm.eventHappen;\n  return _c('q-page', {\n    attrs: {\n      \"data-internal-update-trigger\": _vm.$dataprops.internal__updateTrigger\n    }\n  }, [_c('q-as-cell', [_c('q-video', {\n    staticClass: \"video\",\n    attrs: {\n      \"src\": _vm.$dataprops.videoSrc,\n      \"id\": \"myVideo\",\n      \"object-fit\": \"contain\",\n      \"controls\": _vm.$dataprops.controls,\n      \"loop\": _vm.$dataprops.loop\n    },\n    on: {\n      \"play\": function ($event) {\n        return eventHappen('onPlay', $event);\n      },\n      \"pause\": function ($event) {\n        return eventHappen('onPause', $event);\n      },\n      \"ended\": function ($event) {\n        return eventHappen('onEnded', $event);\n      }\n    }\n  })], 1), _c('q-view', {\n    staticClass: \"switch-box\"\n  }, [_c('q-view', {\n    staticClass: \"switch-label\"\n  }, [_v(\"循环播放\")]), _c('q-switch', {\n    staticClass: \"switch-ui\",\n    attrs: {\n      \"checked\": _vm.$dataprops.loop\n    },\n    on: {\n      \"change\": function ($event) {\n        return eventHappen('loopSwitchChange', $event);\n      },\n      \"syncViewEvent\": function ($event) {\n        eventHappen('_syncViewEvent', $event, {\n          \"checked\": \"loop\"\n        });\n      }\n    }\n  })], 1)], 1);\n};\nvar staticRenderFns = [];\nrender._withStripped = true;\nconst pageConfig = {\n  path: \"page/component/pages/video/video\",\n  globalComponents: {\n    \"q-as-cell\": __pageComponentInfos['asui/as-cell/as-cell']\n  },\n  jsonData: {},\n  components: {},\n  render: render,\n  type: \"page\",\n  staticRenderFns: staticRenderFns,\n  _scopeId: \"data-q-08646a8e\",\n  asyncComponents: {},\n  placeholderComponents: {}\n};\nglobal.pageLoaded(pageConfig);\nconst cssData = __webpack_require__(/*! ./page/component/pages/video/video.css?type=page */ \"./page/component/pages/video/video.css?type=page\");\ninjectStyle(cssData.segs, cssData.sourcemap, cssData.info);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9wYWdlL2NvbXBvbmVudC9wYWdlcy92aWRlby92aWRlby5oeG1sLmpzIiwibWFwcGluZ3MiOiJBQUFBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vLy4vcGFnZS9jb21wb25lbnQvcGFnZXMvdmlkZW8vdmlkZW8uaHhtbD9kMTM1Il0sInNvdXJjZXNDb250ZW50IjpbInZhciByZW5kZXIgPSBmdW5jdGlvbiAoKSB7XG4gIHZhciBfdm0gPSB0aGlzLFxuICAgIF9vID0gX3ZtLl9vLFxuICAgIF9uID0gX3ZtLl9uLFxuICAgIF9zID0gX3ZtLl9zLFxuICAgIF9sID0gX3ZtLl9sLFxuICAgIF90ID0gX3ZtLl90LFxuICAgIF9xID0gX3ZtLl9xLFxuICAgIF9pID0gX3ZtLl9pLFxuICAgIF9tID0gX3ZtLl9tLFxuICAgIF9mID0gX3ZtLl9mLFxuICAgIF9rID0gX3ZtLl9rLFxuICAgIF9iID0gX3ZtLl9iLFxuICAgIF92ID0gX3ZtLl92LFxuICAgIF9lID0gX3ZtLl9lLFxuICAgIF91ID0gX3ZtLl91LFxuICAgIF9nID0gX3ZtLl9nLFxuICAgIF9kID0gX3ZtLl9kLFxuICAgIF9wID0gX3ZtLl9wLFxuICAgIF9jID0gX3ZtLl9jLFxuICAgICRzdHlsZSA9IF92bS4kc3R5bGUsXG4gICAgJGNsYXNzID0gX3ZtLiRjbGFzcyxcbiAgICAkc2xvdHMgPSBfdm0uJHNsb3RzLFxuICAgIGV2ZW50SGFwcGVuID0gX3ZtLmV2ZW50SGFwcGVuO1xuICByZXR1cm4gX2MoJ3EtcGFnZScsIHtcbiAgICBhdHRyczoge1xuICAgICAgXCJkYXRhLWludGVybmFsLXVwZGF0ZS10cmlnZ2VyXCI6IF92bS4kZGF0YXByb3BzLmludGVybmFsX191cGRhdGVUcmlnZ2VyXG4gICAgfVxuICB9LCBbX2MoJ3EtYXMtY2VsbCcsIFtfYygncS12aWRlbycsIHtcbiAgICBzdGF0aWNDbGFzczogXCJ2aWRlb1wiLFxuICAgIGF0dHJzOiB7XG4gICAgICBcInNyY1wiOiBfdm0uJGRhdGFwcm9wcy52aWRlb1NyYyxcbiAgICAgIFwiaWRcIjogXCJteVZpZGVvXCIsXG4gICAgICBcIm9iamVjdC1maXRcIjogXCJjb250YWluXCIsXG4gICAgICBcImNvbnRyb2xzXCI6IF92bS4kZGF0YXByb3BzLmNvbnRyb2xzLFxuICAgICAgXCJsb29wXCI6IF92bS4kZGF0YXByb3BzLmxvb3BcbiAgICB9LFxuICAgIG9uOiB7XG4gICAgICBcInBsYXlcIjogZnVuY3Rpb24gKCRldmVudCkge1xuICAgICAgICByZXR1cm4gZXZlbnRIYXBwZW4oJ29uUGxheScsICRldmVudCk7XG4gICAgICB9LFxuICAgICAgXCJwYXVzZVwiOiBmdW5jdGlvbiAoJGV2ZW50KSB7XG4gICAgICAgIHJldHVybiBldmVudEhhcHBlbignb25QYXVzZScsICRldmVudCk7XG4gICAgICB9LFxuICAgICAgXCJlbmRlZFwiOiBmdW5jdGlvbiAoJGV2ZW50KSB7XG4gICAgICAgIHJldHVybiBldmVudEhhcHBlbignb25FbmRlZCcsICRldmVudCk7XG4gICAgICB9XG4gICAgfVxuICB9KV0sIDEpLCBfYygncS12aWV3Jywge1xuICAgIHN0YXRpY0NsYXNzOiBcInN3aXRjaC1ib3hcIlxuICB9LCBbX2MoJ3EtdmlldycsIHtcbiAgICBzdGF0aWNDbGFzczogXCJzd2l0Y2gtbGFiZWxcIlxuICB9LCBbX3YoXCLlvqrnjq/mkq3mlL5cIildKSwgX2MoJ3Etc3dpdGNoJywge1xuICAgIHN0YXRpY0NsYXNzOiBcInN3aXRjaC11aVwiLFxuICAgIGF0dHJzOiB7XG4gICAgICBcImNoZWNrZWRcIjogX3ZtLiRkYXRhcHJvcHMubG9vcFxuICAgIH0sXG4gICAgb246IHtcbiAgICAgIFwiY2hhbmdlXCI6IGZ1bmN0aW9uICgkZXZlbnQpIHtcbiAgICAgICAgcmV0dXJuIGV2ZW50SGFwcGVuKCdsb29wU3dpdGNoQ2hhbmdlJywgJGV2ZW50KTtcbiAgICAgIH0sXG4gICAgICBcInN5bmNWaWV3RXZlbnRcIjogZnVuY3Rpb24gKCRldmVudCkge1xuICAgICAgICBldmVudEhhcHBlbignX3N5bmNWaWV3RXZlbnQnLCAkZXZlbnQsIHtcbiAgICAgICAgICBcImNoZWNrZWRcIjogXCJsb29wXCJcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuICB9KV0sIDEpXSwgMSk7XG59O1xudmFyIHN0YXRpY1JlbmRlckZucyA9IFtdO1xucmVuZGVyLl93aXRoU3RyaXBwZWQgPSB0cnVlO1xuY29uc3QgcGFnZUNvbmZpZyA9IHtcbiAgcGF0aDogXCJwYWdlL2NvbXBvbmVudC9wYWdlcy92aWRlby92aWRlb1wiLFxuICBnbG9iYWxDb21wb25lbnRzOiB7XG4gICAgXCJxLWFzLWNlbGxcIjogX19wYWdlQ29tcG9uZW50SW5mb3NbJ2FzdWkvYXMtY2VsbC9hcy1jZWxsJ11cbiAgfSxcbiAganNvbkRhdGE6IHt9LFxuICBjb21wb25lbnRzOiB7fSxcbiAgcmVuZGVyOiByZW5kZXIsXG4gIHR5cGU6IFwicGFnZVwiLFxuICBzdGF0aWNSZW5kZXJGbnM6IHN0YXRpY1JlbmRlckZucyxcbiAgX3Njb3BlSWQ6IFwiZGF0YS1xLTA4NjQ2YThlXCIsXG4gIGFzeW5jQ29tcG9uZW50czoge30sXG4gIHBsYWNlaG9sZGVyQ29tcG9uZW50czoge31cbn07XG5nbG9iYWwucGFnZUxvYWRlZChwYWdlQ29uZmlnKTtcbmNvbnN0IGNzc0RhdGEgPSByZXF1aXJlKFwiL1VzZXJzL3RjMDMxMzM4L3RjQ29kZS9BU0NGX2RlbW9fMjAyNTExMTEvYXNjZi9hc2NmX3NyYy9wYWdlL2NvbXBvbmVudC9wYWdlcy92aWRlby92aWRlby5jc3M/dHlwZT1wYWdlXCIpO1xuaW5qZWN0U3R5bGUoY3NzRGF0YS5zZWdzLCBjc3NEYXRhLnNvdXJjZW1hcCwgY3NzRGF0YS5pbmZvKTsiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./page/component/pages/video/video.hxml\n");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./page/component/pages/video/video.hxml");
/******/ 	
/******/ })()
;