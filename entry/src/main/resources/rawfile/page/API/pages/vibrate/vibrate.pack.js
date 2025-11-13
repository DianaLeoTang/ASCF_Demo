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

/***/ "./page/API/pages/vibrate/vibrate.css?type=page":
/*!******************************************************!*\
  !*** ./page/API/pages/vibrate/vibrate.css?type=page ***!
  \******************************************************/
/***/ ((module) => {

eval("module.exports = {\n            segs:[\".btn_item {\\n  margin-bottom: 12px;\\n  width: 100%;\\n}\\n.btn_area {\\n  width: 100%;\\n}\\n\"],\n            info:{path:\"page/API/pages/vibrate/vibrate\", type:\"page\"}\n        }//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9wYWdlL0FQSS9wYWdlcy92aWJyYXRlL3ZpYnJhdGUuY3NzP3R5cGU9cGFnZS5qcyIsIm1hcHBpbmdzIjoiQUFBQTtBQUNBO0FBQ0E7QUFDQSIsInNvdXJjZXMiOlsid2VicGFjazovLy8uL3BhZ2UvQVBJL3BhZ2VzL3ZpYnJhdGUvdmlicmF0ZS5jc3M/ZGNmMSJdLCJzb3VyY2VzQ29udGVudCI6WyJtb2R1bGUuZXhwb3J0cyA9IHtcbiAgICAgICAgICAgIHNlZ3M6W1wiLmJ0bl9pdGVtIHtcXG4gIG1hcmdpbi1ib3R0b206IDEycHg7XFxuICB3aWR0aDogMTAwJTtcXG59XFxuLmJ0bl9hcmVhIHtcXG4gIHdpZHRoOiAxMDAlO1xcbn1cXG5cIl0sXG4gICAgICAgICAgICBpbmZvOntwYXRoOlwicGFnZS9BUEkvcGFnZXMvdmlicmF0ZS92aWJyYXRlXCIsIHR5cGU6XCJwYWdlXCJ9XG4gICAgICAgIH0iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./page/API/pages/vibrate/vibrate.css?type=page\n");

/***/ }),

/***/ "./page/API/pages/vibrate/vibrate.hxml":
/*!*********************************************!*\
  !*** ./page/API/pages/vibrate/vibrate.hxml ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

eval("var render = function () {\n  var _vm = this,\n    _o = _vm._o,\n    _n = _vm._n,\n    _s = _vm._s,\n    _l = _vm._l,\n    _t = _vm._t,\n    _q = _vm._q,\n    _i = _vm._i,\n    _m = _vm._m,\n    _f = _vm._f,\n    _k = _vm._k,\n    _b = _vm._b,\n    _v = _vm._v,\n    _e = _vm._e,\n    _u = _vm._u,\n    _g = _vm._g,\n    _d = _vm._d,\n    _p = _vm._p,\n    _c = _vm._c,\n    $style = _vm.$style,\n    $class = _vm.$class,\n    $slots = _vm.$slots,\n    eventHappen = _vm.eventHappen;\n  return _c('q-page', {\n    attrs: {\n      \"data-internal-update-trigger\": _vm.$dataprops.internal__updateTrigger\n    }\n  }, [_c('q-view', {\n    staticClass: \"container_x\"\n  }, [_c('q-view', {\n    staticClass: \"btn_area\"\n  }, [_c('q-button', {\n    directives: [{\n      name: \"dataset\",\n      rawName: \"v-dataset:type\",\n      value: 'heavy',\n      expression: \"'heavy'\",\n      arg: \"type\"\n    }, {\n      name: \"touch\",\n      rawName: \"v-touch:tap\",\n      value: 'vibrateShort',\n      expression: \"'vibrateShort'\",\n      arg: \"tap\"\n    }],\n    staticClass: \"btn_item\",\n    on: {\n      \"tap\": function ($event) {\n        return eventHappen('vibrateShort', $event);\n      }\n    }\n  }, [_v(\"点击发起短振动（强）\")]), _c('q-button', {\n    directives: [{\n      name: \"dataset\",\n      rawName: \"v-dataset:type\",\n      value: 'medium',\n      expression: \"'medium'\",\n      arg: \"type\"\n    }, {\n      name: \"touch\",\n      rawName: \"v-touch:tap\",\n      value: 'vibrateShort',\n      expression: \"'vibrateShort'\",\n      arg: \"tap\"\n    }],\n    staticClass: \"btn_item\",\n    on: {\n      \"tap\": function ($event) {\n        return eventHappen('vibrateShort', $event);\n      }\n    }\n  }, [_v(\"点击发起短振动（中）\")]), _c('q-button', {\n    directives: [{\n      name: \"dataset\",\n      rawName: \"v-dataset:type\",\n      value: 'light',\n      expression: \"'light'\",\n      arg: \"type\"\n    }, {\n      name: \"touch\",\n      rawName: \"v-touch:tap\",\n      value: 'vibrateShort',\n      expression: \"'vibrateShort'\",\n      arg: \"tap\"\n    }],\n    staticClass: \"btn_item\",\n    on: {\n      \"tap\": function ($event) {\n        return eventHappen('vibrateShort', $event);\n      }\n    }\n  }, [_v(\"点击发起短振动（弱）\")]), _c('q-button', {\n    directives: [{\n      name: \"touch\",\n      rawName: \"v-touch:tap\",\n      value: 'vibrateLong',\n      expression: \"'vibrateLong'\",\n      arg: \"tap\"\n    }],\n    staticClass: \"btn_item\",\n    attrs: {\n      \"type\": \"primary\"\n    },\n    on: {\n      \"tap\": function ($event) {\n        return eventHappen('vibrateLong', $event);\n      }\n    }\n  }, [_v(\"点击发起长振动\")])], 1)], 1)], 1);\n};\nvar staticRenderFns = [];\nrender._withStripped = true;\nconst pageConfig = {\n  path: \"page/API/pages/vibrate/vibrate\",\n  globalComponents: {\n    \"q-as-cell\": __pageComponentInfos['asui/as-cell/as-cell']\n  },\n  jsonData: {},\n  components: {},\n  render: render,\n  type: \"page\",\n  staticRenderFns: staticRenderFns,\n  _scopeId: \"data-q-a851c544\",\n  asyncComponents: {},\n  placeholderComponents: {}\n};\nglobal.pageLoaded(pageConfig);\nconst cssData = __webpack_require__(/*! ./page/API/pages/vibrate/vibrate.css?type=page */ \"./page/API/pages/vibrate/vibrate.css?type=page\");\ninjectStyle(cssData.segs, cssData.sourcemap, cssData.info);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9wYWdlL0FQSS9wYWdlcy92aWJyYXRlL3ZpYnJhdGUuaHhtbC5qcyIsIm1hcHBpbmdzIjoiQUFBQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSIsInNvdXJjZXMiOlsid2VicGFjazovLy8uL3BhZ2UvQVBJL3BhZ2VzL3ZpYnJhdGUvdmlicmF0ZS5oeG1sP2M5NzIiXSwic291cmNlc0NvbnRlbnQiOlsidmFyIHJlbmRlciA9IGZ1bmN0aW9uICgpIHtcbiAgdmFyIF92bSA9IHRoaXMsXG4gICAgX28gPSBfdm0uX28sXG4gICAgX24gPSBfdm0uX24sXG4gICAgX3MgPSBfdm0uX3MsXG4gICAgX2wgPSBfdm0uX2wsXG4gICAgX3QgPSBfdm0uX3QsXG4gICAgX3EgPSBfdm0uX3EsXG4gICAgX2kgPSBfdm0uX2ksXG4gICAgX20gPSBfdm0uX20sXG4gICAgX2YgPSBfdm0uX2YsXG4gICAgX2sgPSBfdm0uX2ssXG4gICAgX2IgPSBfdm0uX2IsXG4gICAgX3YgPSBfdm0uX3YsXG4gICAgX2UgPSBfdm0uX2UsXG4gICAgX3UgPSBfdm0uX3UsXG4gICAgX2cgPSBfdm0uX2csXG4gICAgX2QgPSBfdm0uX2QsXG4gICAgX3AgPSBfdm0uX3AsXG4gICAgX2MgPSBfdm0uX2MsXG4gICAgJHN0eWxlID0gX3ZtLiRzdHlsZSxcbiAgICAkY2xhc3MgPSBfdm0uJGNsYXNzLFxuICAgICRzbG90cyA9IF92bS4kc2xvdHMsXG4gICAgZXZlbnRIYXBwZW4gPSBfdm0uZXZlbnRIYXBwZW47XG4gIHJldHVybiBfYygncS1wYWdlJywge1xuICAgIGF0dHJzOiB7XG4gICAgICBcImRhdGEtaW50ZXJuYWwtdXBkYXRlLXRyaWdnZXJcIjogX3ZtLiRkYXRhcHJvcHMuaW50ZXJuYWxfX3VwZGF0ZVRyaWdnZXJcbiAgICB9XG4gIH0sIFtfYygncS12aWV3Jywge1xuICAgIHN0YXRpY0NsYXNzOiBcImNvbnRhaW5lcl94XCJcbiAgfSwgW19jKCdxLXZpZXcnLCB7XG4gICAgc3RhdGljQ2xhc3M6IFwiYnRuX2FyZWFcIlxuICB9LCBbX2MoJ3EtYnV0dG9uJywge1xuICAgIGRpcmVjdGl2ZXM6IFt7XG4gICAgICBuYW1lOiBcImRhdGFzZXRcIixcbiAgICAgIHJhd05hbWU6IFwidi1kYXRhc2V0OnR5cGVcIixcbiAgICAgIHZhbHVlOiAnaGVhdnknLFxuICAgICAgZXhwcmVzc2lvbjogXCInaGVhdnknXCIsXG4gICAgICBhcmc6IFwidHlwZVwiXG4gICAgfSwge1xuICAgICAgbmFtZTogXCJ0b3VjaFwiLFxuICAgICAgcmF3TmFtZTogXCJ2LXRvdWNoOnRhcFwiLFxuICAgICAgdmFsdWU6ICd2aWJyYXRlU2hvcnQnLFxuICAgICAgZXhwcmVzc2lvbjogXCIndmlicmF0ZVNob3J0J1wiLFxuICAgICAgYXJnOiBcInRhcFwiXG4gICAgfV0sXG4gICAgc3RhdGljQ2xhc3M6IFwiYnRuX2l0ZW1cIixcbiAgICBvbjoge1xuICAgICAgXCJ0YXBcIjogZnVuY3Rpb24gKCRldmVudCkge1xuICAgICAgICByZXR1cm4gZXZlbnRIYXBwZW4oJ3ZpYnJhdGVTaG9ydCcsICRldmVudCk7XG4gICAgICB9XG4gICAgfVxuICB9LCBbX3YoXCLngrnlh7vlj5Hotbfnn63mjK/liqjvvIjlvLrvvIlcIildKSwgX2MoJ3EtYnV0dG9uJywge1xuICAgIGRpcmVjdGl2ZXM6IFt7XG4gICAgICBuYW1lOiBcImRhdGFzZXRcIixcbiAgICAgIHJhd05hbWU6IFwidi1kYXRhc2V0OnR5cGVcIixcbiAgICAgIHZhbHVlOiAnbWVkaXVtJyxcbiAgICAgIGV4cHJlc3Npb246IFwiJ21lZGl1bSdcIixcbiAgICAgIGFyZzogXCJ0eXBlXCJcbiAgICB9LCB7XG4gICAgICBuYW1lOiBcInRvdWNoXCIsXG4gICAgICByYXdOYW1lOiBcInYtdG91Y2g6dGFwXCIsXG4gICAgICB2YWx1ZTogJ3ZpYnJhdGVTaG9ydCcsXG4gICAgICBleHByZXNzaW9uOiBcIid2aWJyYXRlU2hvcnQnXCIsXG4gICAgICBhcmc6IFwidGFwXCJcbiAgICB9XSxcbiAgICBzdGF0aWNDbGFzczogXCJidG5faXRlbVwiLFxuICAgIG9uOiB7XG4gICAgICBcInRhcFwiOiBmdW5jdGlvbiAoJGV2ZW50KSB7XG4gICAgICAgIHJldHVybiBldmVudEhhcHBlbigndmlicmF0ZVNob3J0JywgJGV2ZW50KTtcbiAgICAgIH1cbiAgICB9XG4gIH0sIFtfdihcIueCueWHu+WPkei1t+efreaMr+WKqO+8iOS4re+8iVwiKV0pLCBfYygncS1idXR0b24nLCB7XG4gICAgZGlyZWN0aXZlczogW3tcbiAgICAgIG5hbWU6IFwiZGF0YXNldFwiLFxuICAgICAgcmF3TmFtZTogXCJ2LWRhdGFzZXQ6dHlwZVwiLFxuICAgICAgdmFsdWU6ICdsaWdodCcsXG4gICAgICBleHByZXNzaW9uOiBcIidsaWdodCdcIixcbiAgICAgIGFyZzogXCJ0eXBlXCJcbiAgICB9LCB7XG4gICAgICBuYW1lOiBcInRvdWNoXCIsXG4gICAgICByYXdOYW1lOiBcInYtdG91Y2g6dGFwXCIsXG4gICAgICB2YWx1ZTogJ3ZpYnJhdGVTaG9ydCcsXG4gICAgICBleHByZXNzaW9uOiBcIid2aWJyYXRlU2hvcnQnXCIsXG4gICAgICBhcmc6IFwidGFwXCJcbiAgICB9XSxcbiAgICBzdGF0aWNDbGFzczogXCJidG5faXRlbVwiLFxuICAgIG9uOiB7XG4gICAgICBcInRhcFwiOiBmdW5jdGlvbiAoJGV2ZW50KSB7XG4gICAgICAgIHJldHVybiBldmVudEhhcHBlbigndmlicmF0ZVNob3J0JywgJGV2ZW50KTtcbiAgICAgIH1cbiAgICB9XG4gIH0sIFtfdihcIueCueWHu+WPkei1t+efreaMr+WKqO+8iOW8se+8iVwiKV0pLCBfYygncS1idXR0b24nLCB7XG4gICAgZGlyZWN0aXZlczogW3tcbiAgICAgIG5hbWU6IFwidG91Y2hcIixcbiAgICAgIHJhd05hbWU6IFwidi10b3VjaDp0YXBcIixcbiAgICAgIHZhbHVlOiAndmlicmF0ZUxvbmcnLFxuICAgICAgZXhwcmVzc2lvbjogXCIndmlicmF0ZUxvbmcnXCIsXG4gICAgICBhcmc6IFwidGFwXCJcbiAgICB9XSxcbiAgICBzdGF0aWNDbGFzczogXCJidG5faXRlbVwiLFxuICAgIGF0dHJzOiB7XG4gICAgICBcInR5cGVcIjogXCJwcmltYXJ5XCJcbiAgICB9LFxuICAgIG9uOiB7XG4gICAgICBcInRhcFwiOiBmdW5jdGlvbiAoJGV2ZW50KSB7XG4gICAgICAgIHJldHVybiBldmVudEhhcHBlbigndmlicmF0ZUxvbmcnLCAkZXZlbnQpO1xuICAgICAgfVxuICAgIH1cbiAgfSwgW192KFwi54K55Ye75Y+R6LW36ZW/5oyv5YqoXCIpXSldLCAxKV0sIDEpXSwgMSk7XG59O1xudmFyIHN0YXRpY1JlbmRlckZucyA9IFtdO1xucmVuZGVyLl93aXRoU3RyaXBwZWQgPSB0cnVlO1xuY29uc3QgcGFnZUNvbmZpZyA9IHtcbiAgcGF0aDogXCJwYWdlL0FQSS9wYWdlcy92aWJyYXRlL3ZpYnJhdGVcIixcbiAgZ2xvYmFsQ29tcG9uZW50czoge1xuICAgIFwicS1hcy1jZWxsXCI6IF9fcGFnZUNvbXBvbmVudEluZm9zWydhc3VpL2FzLWNlbGwvYXMtY2VsbCddXG4gIH0sXG4gIGpzb25EYXRhOiB7fSxcbiAgY29tcG9uZW50czoge30sXG4gIHJlbmRlcjogcmVuZGVyLFxuICB0eXBlOiBcInBhZ2VcIixcbiAgc3RhdGljUmVuZGVyRm5zOiBzdGF0aWNSZW5kZXJGbnMsXG4gIF9zY29wZUlkOiBcImRhdGEtcS1hODUxYzU0NFwiLFxuICBhc3luY0NvbXBvbmVudHM6IHt9LFxuICBwbGFjZWhvbGRlckNvbXBvbmVudHM6IHt9XG59O1xuZ2xvYmFsLnBhZ2VMb2FkZWQocGFnZUNvbmZpZyk7XG5jb25zdCBjc3NEYXRhID0gcmVxdWlyZShcIi9Vc2Vycy90YzAzMTMzOC90Y0NvZGUvQVNDRl9kZW1vXzIwMjUxMTExL2FzY2YvYXNjZl9zcmMvcGFnZS9BUEkvcGFnZXMvdmlicmF0ZS92aWJyYXRlLmNzcz90eXBlPXBhZ2VcIik7XG5pbmplY3RTdHlsZShjc3NEYXRhLnNlZ3MsIGNzc0RhdGEuc291cmNlbWFwLCBjc3NEYXRhLmluZm8pOyJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./page/API/pages/vibrate/vibrate.hxml\n");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./page/API/pages/vibrate/vibrate.hxml");
/******/ 	
/******/ })()
;