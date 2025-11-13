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

/***/ "./page/component/pages/camera/camera.css?type=page":
/*!**********************************************************!*\
  !*** ./page/component/pages/camera/camera.css?type=page ***!
  \**********************************************************/
/***/ ((module) => {

eval("module.exports = {\n            segs:[\".con_camera {\\n  padding: \",[2,50],\" \",[2,33],\" 0;\\n}\\nq-camera {\\n  width: 100%;\\n  height: \",[2,500],\";\\n  margin-bottom: \",[2,50],\";\\n}\\n.btnclasss {\\n  width: 100%;\\n  margin-bottom: \",[2,25],\";\\n}\\n\"],\n            info:{path:\"page/component/pages/camera/camera\", type:\"page\"}\n        }//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9wYWdlL2NvbXBvbmVudC9wYWdlcy9jYW1lcmEvY2FtZXJhLmNzcz90eXBlPXBhZ2UuanMiLCJtYXBwaW5ncyI6IkFBQUE7QUFDQTtBQUNBO0FBQ0EiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vLi9wYWdlL2NvbXBvbmVudC9wYWdlcy9jYW1lcmEvY2FtZXJhLmNzcz9jMWQ4Il0sInNvdXJjZXNDb250ZW50IjpbIm1vZHVsZS5leHBvcnRzID0ge1xuICAgICAgICAgICAgc2VnczpbXCIuY29uX2NhbWVyYSB7XFxuICBwYWRkaW5nOiBcIixbMiw1MF0sXCIgXCIsWzIsMzNdLFwiIDA7XFxufVxcbnEtY2FtZXJhIHtcXG4gIHdpZHRoOiAxMDAlO1xcbiAgaGVpZ2h0OiBcIixbMiw1MDBdLFwiO1xcbiAgbWFyZ2luLWJvdHRvbTogXCIsWzIsNTBdLFwiO1xcbn1cXG4uYnRuY2xhc3NzIHtcXG4gIHdpZHRoOiAxMDAlO1xcbiAgbWFyZ2luLWJvdHRvbTogXCIsWzIsMjVdLFwiO1xcbn1cXG5cIl0sXG4gICAgICAgICAgICBpbmZvOntwYXRoOlwicGFnZS9jb21wb25lbnQvcGFnZXMvY2FtZXJhL2NhbWVyYVwiLCB0eXBlOlwicGFnZVwifVxuICAgICAgICB9Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./page/component/pages/camera/camera.css?type=page\n");

/***/ }),

/***/ "./page/component/pages/camera/camera.hxml":
/*!*************************************************!*\
  !*** ./page/component/pages/camera/camera.hxml ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

eval("var render = function () {\n  var _vm = this,\n    _o = _vm._o,\n    _n = _vm._n,\n    _s = _vm._s,\n    _l = _vm._l,\n    _t = _vm._t,\n    _q = _vm._q,\n    _i = _vm._i,\n    _m = _vm._m,\n    _f = _vm._f,\n    _k = _vm._k,\n    _b = _vm._b,\n    _v = _vm._v,\n    _e = _vm._e,\n    _u = _vm._u,\n    _g = _vm._g,\n    _d = _vm._d,\n    _p = _vm._p,\n    _c = _vm._c,\n    $style = _vm.$style,\n    $class = _vm.$class,\n    $slots = _vm.$slots,\n    eventHappen = _vm.eventHappen;\n  return _c('q-page', {\n    attrs: {\n      \"data-internal-update-trigger\": _vm.$dataprops.internal__updateTrigger\n    }\n  }, [_c('q-view', {\n    staticClass: \"con_camera\"\n  }, [_c('q-camera', {\n    attrs: {\n      \"flash\": \"auto\",\n      \"resolution\": \"low\",\n      \"device-position\": \"back\"\n    },\n    on: {\n      \"error\": function ($event) {\n        return eventHappen('error', $event);\n      },\n      \"stop\": function ($event) {\n        return eventHappen('stop', $event);\n      },\n      \"initdone\": function ($event) {\n        return eventHappen('initdone', $event);\n      }\n    }\n  }), _c('q-button', {\n    directives: [{\n      name: \"touch\",\n      rawName: \"v-touch:tap\",\n      value: 'takePhoto',\n      expression: \"'takePhoto'\",\n      arg: \"tap\"\n    }],\n    staticClass: \"btnclasss\",\n    on: {\n      \"tap\": function ($event) {\n        return eventHappen('takePhoto', $event);\n      }\n    }\n  }, [_v(\"拍照并保存\")]), _c('q-button', {\n    directives: [{\n      name: \"touch\",\n      rawName: \"v-touch:tap\",\n      value: 'startRecord',\n      expression: \"'startRecord'\",\n      arg: \"tap\"\n    }],\n    staticClass: \"btnclasss\",\n    on: {\n      \"tap\": function ($event) {\n        return eventHappen('startRecord', $event);\n      }\n    }\n  }, [_v(\"开始录像\")]), _c('q-button', {\n    directives: [{\n      name: \"touch\",\n      rawName: \"v-touch:tap\",\n      value: 'stopRecord',\n      expression: \"'stopRecord'\",\n      arg: \"tap\"\n    }],\n    staticClass: \"btnclasss\",\n    attrs: {\n      \"type\": \"primary\"\n    },\n    on: {\n      \"tap\": function ($event) {\n        return eventHappen('stopRecord', $event);\n      }\n    }\n  }, [_v(\"结束录像并保存\")])], 1)], 1);\n};\nvar staticRenderFns = [];\nrender._withStripped = true;\nconst pageConfig = {\n  path: \"page/component/pages/camera/camera\",\n  globalComponents: {\n    \"q-as-cell\": __pageComponentInfos['asui/as-cell/as-cell']\n  },\n  jsonData: {},\n  components: {},\n  render: render,\n  type: \"page\",\n  staticRenderFns: staticRenderFns,\n  _scopeId: \"data-q-e999da3e\",\n  asyncComponents: {},\n  placeholderComponents: {}\n};\nglobal.pageLoaded(pageConfig);\nconst cssData = __webpack_require__(/*! ./page/component/pages/camera/camera.css?type=page */ \"./page/component/pages/camera/camera.css?type=page\");\ninjectStyle(cssData.segs, cssData.sourcemap, cssData.info);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9wYWdlL2NvbXBvbmVudC9wYWdlcy9jYW1lcmEvY2FtZXJhLmh4bWwuanMiLCJtYXBwaW5ncyI6IkFBQUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSIsInNvdXJjZXMiOlsid2VicGFjazovLy8uL3BhZ2UvY29tcG9uZW50L3BhZ2VzL2NhbWVyYS9jYW1lcmEuaHhtbD84Y2RlIl0sInNvdXJjZXNDb250ZW50IjpbInZhciByZW5kZXIgPSBmdW5jdGlvbiAoKSB7XG4gIHZhciBfdm0gPSB0aGlzLFxuICAgIF9vID0gX3ZtLl9vLFxuICAgIF9uID0gX3ZtLl9uLFxuICAgIF9zID0gX3ZtLl9zLFxuICAgIF9sID0gX3ZtLl9sLFxuICAgIF90ID0gX3ZtLl90LFxuICAgIF9xID0gX3ZtLl9xLFxuICAgIF9pID0gX3ZtLl9pLFxuICAgIF9tID0gX3ZtLl9tLFxuICAgIF9mID0gX3ZtLl9mLFxuICAgIF9rID0gX3ZtLl9rLFxuICAgIF9iID0gX3ZtLl9iLFxuICAgIF92ID0gX3ZtLl92LFxuICAgIF9lID0gX3ZtLl9lLFxuICAgIF91ID0gX3ZtLl91LFxuICAgIF9nID0gX3ZtLl9nLFxuICAgIF9kID0gX3ZtLl9kLFxuICAgIF9wID0gX3ZtLl9wLFxuICAgIF9jID0gX3ZtLl9jLFxuICAgICRzdHlsZSA9IF92bS4kc3R5bGUsXG4gICAgJGNsYXNzID0gX3ZtLiRjbGFzcyxcbiAgICAkc2xvdHMgPSBfdm0uJHNsb3RzLFxuICAgIGV2ZW50SGFwcGVuID0gX3ZtLmV2ZW50SGFwcGVuO1xuICByZXR1cm4gX2MoJ3EtcGFnZScsIHtcbiAgICBhdHRyczoge1xuICAgICAgXCJkYXRhLWludGVybmFsLXVwZGF0ZS10cmlnZ2VyXCI6IF92bS4kZGF0YXByb3BzLmludGVybmFsX191cGRhdGVUcmlnZ2VyXG4gICAgfVxuICB9LCBbX2MoJ3EtdmlldycsIHtcbiAgICBzdGF0aWNDbGFzczogXCJjb25fY2FtZXJhXCJcbiAgfSwgW19jKCdxLWNhbWVyYScsIHtcbiAgICBhdHRyczoge1xuICAgICAgXCJmbGFzaFwiOiBcImF1dG9cIixcbiAgICAgIFwicmVzb2x1dGlvblwiOiBcImxvd1wiLFxuICAgICAgXCJkZXZpY2UtcG9zaXRpb25cIjogXCJiYWNrXCJcbiAgICB9LFxuICAgIG9uOiB7XG4gICAgICBcImVycm9yXCI6IGZ1bmN0aW9uICgkZXZlbnQpIHtcbiAgICAgICAgcmV0dXJuIGV2ZW50SGFwcGVuKCdlcnJvcicsICRldmVudCk7XG4gICAgICB9LFxuICAgICAgXCJzdG9wXCI6IGZ1bmN0aW9uICgkZXZlbnQpIHtcbiAgICAgICAgcmV0dXJuIGV2ZW50SGFwcGVuKCdzdG9wJywgJGV2ZW50KTtcbiAgICAgIH0sXG4gICAgICBcImluaXRkb25lXCI6IGZ1bmN0aW9uICgkZXZlbnQpIHtcbiAgICAgICAgcmV0dXJuIGV2ZW50SGFwcGVuKCdpbml0ZG9uZScsICRldmVudCk7XG4gICAgICB9XG4gICAgfVxuICB9KSwgX2MoJ3EtYnV0dG9uJywge1xuICAgIGRpcmVjdGl2ZXM6IFt7XG4gICAgICBuYW1lOiBcInRvdWNoXCIsXG4gICAgICByYXdOYW1lOiBcInYtdG91Y2g6dGFwXCIsXG4gICAgICB2YWx1ZTogJ3Rha2VQaG90bycsXG4gICAgICBleHByZXNzaW9uOiBcIid0YWtlUGhvdG8nXCIsXG4gICAgICBhcmc6IFwidGFwXCJcbiAgICB9XSxcbiAgICBzdGF0aWNDbGFzczogXCJidG5jbGFzc3NcIixcbiAgICBvbjoge1xuICAgICAgXCJ0YXBcIjogZnVuY3Rpb24gKCRldmVudCkge1xuICAgICAgICByZXR1cm4gZXZlbnRIYXBwZW4oJ3Rha2VQaG90bycsICRldmVudCk7XG4gICAgICB9XG4gICAgfVxuICB9LCBbX3YoXCLmi43nhaflubbkv53lrZhcIildKSwgX2MoJ3EtYnV0dG9uJywge1xuICAgIGRpcmVjdGl2ZXM6IFt7XG4gICAgICBuYW1lOiBcInRvdWNoXCIsXG4gICAgICByYXdOYW1lOiBcInYtdG91Y2g6dGFwXCIsXG4gICAgICB2YWx1ZTogJ3N0YXJ0UmVjb3JkJyxcbiAgICAgIGV4cHJlc3Npb246IFwiJ3N0YXJ0UmVjb3JkJ1wiLFxuICAgICAgYXJnOiBcInRhcFwiXG4gICAgfV0sXG4gICAgc3RhdGljQ2xhc3M6IFwiYnRuY2xhc3NzXCIsXG4gICAgb246IHtcbiAgICAgIFwidGFwXCI6IGZ1bmN0aW9uICgkZXZlbnQpIHtcbiAgICAgICAgcmV0dXJuIGV2ZW50SGFwcGVuKCdzdGFydFJlY29yZCcsICRldmVudCk7XG4gICAgICB9XG4gICAgfVxuICB9LCBbX3YoXCLlvIDlp4vlvZXlg49cIildKSwgX2MoJ3EtYnV0dG9uJywge1xuICAgIGRpcmVjdGl2ZXM6IFt7XG4gICAgICBuYW1lOiBcInRvdWNoXCIsXG4gICAgICByYXdOYW1lOiBcInYtdG91Y2g6dGFwXCIsXG4gICAgICB2YWx1ZTogJ3N0b3BSZWNvcmQnLFxuICAgICAgZXhwcmVzc2lvbjogXCInc3RvcFJlY29yZCdcIixcbiAgICAgIGFyZzogXCJ0YXBcIlxuICAgIH1dLFxuICAgIHN0YXRpY0NsYXNzOiBcImJ0bmNsYXNzc1wiLFxuICAgIGF0dHJzOiB7XG4gICAgICBcInR5cGVcIjogXCJwcmltYXJ5XCJcbiAgICB9LFxuICAgIG9uOiB7XG4gICAgICBcInRhcFwiOiBmdW5jdGlvbiAoJGV2ZW50KSB7XG4gICAgICAgIHJldHVybiBldmVudEhhcHBlbignc3RvcFJlY29yZCcsICRldmVudCk7XG4gICAgICB9XG4gICAgfVxuICB9LCBbX3YoXCLnu5PmnZ/lvZXlg4/lubbkv53lrZhcIildKV0sIDEpXSwgMSk7XG59O1xudmFyIHN0YXRpY1JlbmRlckZucyA9IFtdO1xucmVuZGVyLl93aXRoU3RyaXBwZWQgPSB0cnVlO1xuY29uc3QgcGFnZUNvbmZpZyA9IHtcbiAgcGF0aDogXCJwYWdlL2NvbXBvbmVudC9wYWdlcy9jYW1lcmEvY2FtZXJhXCIsXG4gIGdsb2JhbENvbXBvbmVudHM6IHtcbiAgICBcInEtYXMtY2VsbFwiOiBfX3BhZ2VDb21wb25lbnRJbmZvc1snYXN1aS9hcy1jZWxsL2FzLWNlbGwnXVxuICB9LFxuICBqc29uRGF0YToge30sXG4gIGNvbXBvbmVudHM6IHt9LFxuICByZW5kZXI6IHJlbmRlcixcbiAgdHlwZTogXCJwYWdlXCIsXG4gIHN0YXRpY1JlbmRlckZuczogc3RhdGljUmVuZGVyRm5zLFxuICBfc2NvcGVJZDogXCJkYXRhLXEtZTk5OWRhM2VcIixcbiAgYXN5bmNDb21wb25lbnRzOiB7fSxcbiAgcGxhY2Vob2xkZXJDb21wb25lbnRzOiB7fVxufTtcbmdsb2JhbC5wYWdlTG9hZGVkKHBhZ2VDb25maWcpO1xuY29uc3QgY3NzRGF0YSA9IHJlcXVpcmUoXCIvVXNlcnMvdGMwMzEzMzgvdGNDb2RlL0FTQ0ZfZGVtb18yMDI1MTExMS9hc2NmL2FzY2Zfc3JjL3BhZ2UvY29tcG9uZW50L3BhZ2VzL2NhbWVyYS9jYW1lcmEuY3NzP3R5cGU9cGFnZVwiKTtcbmluamVjdFN0eWxlKGNzc0RhdGEuc2VncywgY3NzRGF0YS5zb3VyY2VtYXAsIGNzc0RhdGEuaW5mbyk7Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./page/component/pages/camera/camera.hxml\n");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./page/component/pages/camera/camera.hxml");
/******/ 	
/******/ })()
;