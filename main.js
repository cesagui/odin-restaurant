/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/styles.css":
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/styles.css ***!
  \**************************************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n___CSS_LOADER_EXPORT___.push([module.id, \"@import url(https://fonts.googleapis.com/css2?family=DM+Serif+Text:ital@0;1&family=Open+Sans:ital,wght@0,300..800;1,300..800&display=swap);\"]);\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `:root{\n    --background-color:#FDF7F2;\n    --primary-color: #FCB414;\n    --secondary-color:#183D55;\n}\n\nhtml, body{\n    margin: 0;\n    padding: 0;\n    height: 100vh;\n    width: 100vw;\n    background-color: var(--background-color);\n    font-family: 'Open Sans', sans-serif;\n}\n\nbody {\n    display: grid;\n    grid-template-columns: 1fr 5fr;\n    grid-template-areas:\n        \"nav content\";\n}\n\n#sidebar {\n    display: flex;\n    flex-direction: column;\n    justify-content: center;\n    align-items: flex-start;\n    gap: 0.125em;\n    height: 100vh;\n    grid-area: nav;\n    margin-left: 1.5em;\n}\n\n#content {\n    grid-area: content;\n    padding: 2em;\n    display: flex;\n    flex-direction: column;\n}\n\n#sidebar > button {\n    padding: 0;\n    background: none;\n    font-size: 2.5em;\n    font-family: 'DM Serif Text', serif;\n    transition: transform 0.25s ease-in-out;\n    border: none;\n    color: var(--secondary-color);\n}\n\n#sidebar > .current-button {\n    color: var(--primary-color);\n}\n#sidebar>button:hover {\n    transform: translateX(0.5em);\n    /* padding-left: 2em; */\n    font-style:italic;\n    cursor:pointer;\n}\n\n#content>img {\n    display: flex;\n    height: 400px;\n    align-self: center;\n}\n#drink-nav{\n    display:flex;\n    align-items: center;\n    justify-content: space-evenly;\n    gap: 1em;\n}\n#drink-nav > * {\n    font-family: 'DM Serif Text', serif;\n    font-size: 1.5em;\n    border: none;\n    background: none;\n    text-decoration: none;\n    color: var(--secondary-color);\n    margin: 2px;\n}\n\n#drink-nav > *:hover{\n    cursor: pointer;\n    transform: translateY(-0.125em);\n    border-bottom: 2px solid currentColor;\n    margin: 0;\n} \n#drink-nav > .current-button{\n    color: var(--primary-color);\n}\n\n#menu{\n    display: flex;\n    flex-direction:column;\n    padding: 1em;\n    flex-wrap:wrap;\n    gap: 1em;\n    \n}\n.entry {\n    color: var(--background-color);\n    background-color:var(--secondary-color);\n    padding: 1em;\n    border-radius: 4px;\n    /* width: 11em; */\n    font-size: 1em;\n    font-weight: 400;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    text-align: center;\n}\n.entry>*:first-child{\n    font-weight: bold;\n    font-size: 1.5em;\n}\n\nh3 {\n    align-self: center;\n    font-family: 'DM Serif Text', serif;\n    font-weight: 400;\n    font-size: 2em;\n    margin-bottom: 0.5em;\n}\n#form-text{\n    align-self: center;\n    text-align: centerl\n}\nform {\n    display: flex;\n    flex-direction: column;\n    justify-content: center;\n    align-items: center;\n    gap: 4px;\n    margin-top: 1em;\n}\n\nform > * {\n    width: 50%;\n    padding: 0.5em;\n    font-size: 0.75em;\n    font-family: 'Open Sans', serif;\n}\nform > div {\n    align-self: center;\n    text-align: center;\n}\n\n.flex-row {\n    display: flex;\n    justify-content: space-between;\n    width: 66%;\n    align-self: center;\n    align-items: center;\n}\n\n.flex-row > * {\n    height: 2em;\n    font-size: 1.75em;\n    font-family: 'DM Serif Text', serif;\n}`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://odin-restaurant/./src/styles.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/api.js":
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
/***/ ((module) => {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://odin-restaurant/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js":
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
/***/ ((module) => {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://odin-restaurant/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js":
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
/***/ ((module) => {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://odin-restaurant/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js":
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
/***/ ((module) => {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://odin-restaurant/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js":
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
/***/ ((module) => {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://odin-restaurant/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://odin-restaurant/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js":
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
/***/ ((module) => {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://odin-restaurant/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js":
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
/***/ ((module) => {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://odin-restaurant/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ }),

/***/ "./src/about.js":
/*!**********************!*\
  !*** ./src/about.js ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ loadPageContent)\n/* harmony export */ });\nfunction loadPageContent(){\n    const contentDiv = document.getElementById('content');\n    contentDiv.innerHTML = \"\";\n\n    const mtRow = document.createElement('div');\n    mtRow.classList.add('flex-row');\n    const mt = document.createElement('div');\n    mt.textContent = 'Monday - Tuesday:';\n    const mtHours = document.createElement('div');\n    mtHours.textContent = 'Closed';\n    mtRow.appendChild(mt);\n    mtRow.appendChild(mtHours);\n    contentDiv.appendChild(mtRow);\n\n    const wtRow = document.createElement('div');\n    wtRow.classList.add('flex-row');\n    const wt = document.createElement('div');\n    wt.textContent = 'Wednesday - Thursday:';\n    const wtHours = document.createElement('div');\n    wtHours.textContent = '3pm - 11pm';\n    wtRow.appendChild(wt);\n    wtRow.appendChild(wtHours);\n    contentDiv.appendChild(wtRow);\n\n    const fsRow = document.createElement('div');\n    fsRow.classList.add('flex-row');\n    const fs = document.createElement('div');\n    fs.textContent = 'Friday - Saturday:';\n    const fsHours = document.createElement('div');\n    fsHours.textContent = '3pm - 12am';\n    fsRow.appendChild(fs);\n    fsRow.appendChild(fsHours);\n    contentDiv.appendChild(fsRow);\n\n    const sRow = document.createElement('div');\n    sRow.classList.add('flex-row');\n    const s = document.createElement('div');\n    s.textContent = 'Sunday:';\n    const sHours = document.createElement('div');\n    sHours.textContent = '3pm - 8pm';\n    sRow.appendChild(s);\n    sRow.appendChild(sHours);\n    contentDiv.appendChild(sRow);\n\n    // get currentButton\n    const currButton = document.querySelector('.current-button');\n    if (currButton){\n        currButton.classList.remove('current-button');\n    }\n    const aboutButton = document.getElementById(\"about-button\");\n    aboutButton.classList.add('current-button');\n}\n\n//# sourceURL=webpack://odin-restaurant/./src/about.js?\n}");

/***/ }),

/***/ "./src/contact.js":
/*!************************!*\
  !*** ./src/contact.js ***!
  \************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ loadPageContent)\n/* harmony export */ });\nfunction loadPageContent(){\n    const contentDiv = document.getElementById('content');\n    contentDiv.innerHTML = \"\";\n    const title = document.createElement('h3');\n    title.textContent = 'Sound Off - Say Hello!';\n    contentDiv.appendChild(title);\n\n    const desc = document.createElement('div');\n    desc.id = \"form-text\";\n    desc.textContent = 'Thank you for reaching out to Legend Has It. Please take a minute and fill out the form below to give us a better understanding of how we can help.';\n    contentDiv.appendChild(desc);\n\n    const form = document.createElement('form');\n    const nameInput = document.createElement('input');\n    nameInput.setAttribute(\"placeholder\", 'Name');\n    const emailInput = document.createElement('input');\n    emailInput.setAttribute(\"placeholder\", 'E-mail');\n    const phoneInput = document.createElement('input');\n    phoneInput.setAttribute(\"placeholder\", 'Phone Number');\n    const messageInput = document.createElement('textarea');\n    messageInput.setAttribute(\"placeholder\", 'Message');\n    messageInput.setAttribute(\"rows\", '16');\n    form.appendChild(nameInput);\n    form.appendChild(emailInput);\n    form.appendChild(phoneInput);\n    form.appendChild(messageInput);\n\n    contentDiv.appendChild(form);\n\n    // get currentButton\n    const currButton = document.querySelector('.current-button');\n    if (currButton){\n        currButton.classList.remove('current-button');\n    }\n    const contactButton = document.getElementById(\"contact-button\");\n    contactButton.classList.add('current-button');\n}\n\n//# sourceURL=webpack://odin-restaurant/./src/contact.js?\n}");

/***/ }),

/***/ "./src/index.js":
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _legendhasit_png__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./legendhasit.png */ \"./src/legendhasit.png\");\n/* harmony import */ var _styles_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./styles.css */ \"./src/styles.css\");\n/* harmony import */ var _menu_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./menu.js */ \"./src/menu.js\");\n/* harmony import */ var _about_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./about.js */ \"./src/about.js\");\n/* harmony import */ var _contact_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./contact.js */ \"./src/contact.js\");\n// alert('MEOW');\n\n\n\n\n\n\nloadHomeContent();\ninitializeButtons();\n\nfunction loadHomeContent(){\n    const contentDiv = document.getElementById('content');\n    contentDiv.innerHTML = '';\n    const image = document.createElement('img');\n    image.src = _legendhasit_png__WEBPACK_IMPORTED_MODULE_0__;\n\n    const descOne = document.createElement('p');\n    descOne.textContent = \"Welcome to Legend Has It, Sacramento's first hi-fi listening bar, where music meets the art of sound. We offer an immersive experience for audiophiles and music lovers, celebrating the warmth of vinyl records and the richness of high-fidelity sound.\";\n\n    const descTwo = document.createElement('p');\n    descTwo.textContent = \"We curate a space where the ordinary becomes extraordinary. We don't just play sound; we make you feel it. Every beat, every conversation, every moment crafted to build something deeper, something unforgettable. It's not about passing the time; it's about engaging with the energy of the room, the people, and the music. We foster transformation in the quiet moments and connection in the noise. Here, the world slows down, and every interaction lingers, leaving you with something that stays with you long after the night ends.\";\n\n    contentDiv.appendChild(image);\n    contentDiv.appendChild(descOne);\n    contentDiv.appendChild(descTwo);\n\n    // get currentButton\n    const currButton = document.querySelector('.current-button');\n    if (currButton){\n        currButton.classList.remove('current-button');\n    }\n    const homeButton = document.getElementById(\"home-button\");\n    homeButton.classList.add('current-button');\n}\n\nfunction initializeButtons(){\n    const homeButton = document.getElementById(\"home-button\");\n    homeButton.addEventListener('click', loadHomeContent);\n    const menuButton = document.getElementById('menu-button');\n    menuButton.addEventListener('click', _menu_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"]);\n    const aboutButton = document.getElementById('about-button');\n    aboutButton.addEventListener('click', _about_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"]);\n    const contactButton = document.getElementById('contact-button');\n    contactButton.addEventListener('click', _contact_js__WEBPACK_IMPORTED_MODULE_4__[\"default\"]);\n}\n\n//# sourceURL=webpack://odin-restaurant/./src/index.js?\n}");

/***/ }),

/***/ "./src/legendhasit.png":
/*!*****************************!*\
  !*** ./src/legendhasit.png ***!
  \*****************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"1e0d3ffb9515d6c7c7ae.png\";\n\n//# sourceURL=webpack://odin-restaurant/./src/legendhasit.png?\n}");

/***/ }),

/***/ "./src/menu.js":
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ loadPageContent)\n/* harmony export */ });\n/* harmony import */ var _menus_beer_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./menus/beer.js */ \"./src/menus/beer.js\");\n/* harmony import */ var _menus_canned_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./menus/canned.js */ \"./src/menus/canned.js\");\n/* harmony import */ var _menus_wine_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./menus/wine.js */ \"./src/menus/wine.js\");\n\n\n\n\nfunction loadPageContent(){\n    const contentDiv = document.getElementById('content');\n    contentDiv.innerHTML = '';\n    \n    const drinkNav = document.createElement('nav');\n    drinkNav.id = 'drink-nav';\n\n    const beerButton = document.createElement('button');\n    beerButton.id = 'beer-button';\n    beerButton.textContent = 'BEER'\n    beerButton.addEventListener('click', _menus_beer_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"]);\n    drinkNav.appendChild(beerButton);\n\n    const cannedButton = document.createElement('button');\n    cannedButton.id = 'canned-button';\n    cannedButton.textContent = 'CANNED'\n    cannedButton.addEventListener('click', _menus_canned_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"]);\n    drinkNav.appendChild(cannedButton);\n\n    const wineButton = document.createElement('button');\n    wineButton.id = 'wine-button';\n    wineButton.textContent = 'WINE';\n    wineButton.addEventListener('click', _menus_wine_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"]);\n    drinkNav.appendChild(wineButton);\n\n\n    contentDiv.appendChild(drinkNav);\n\n    const menuField = document.createElement('div');\n    menuField.id = 'menu';\n    contentDiv.appendChild(menuField);\n\n    // get currentButton\n    const currButton = document.querySelector('.current-button');\n    if (currButton){\n        currButton.classList.remove('current-button');\n    }\n    const menuButton = document.getElementById(\"menu-button\");\n    menuButton.classList.add('current-button');\n}\n\n//# sourceURL=webpack://odin-restaurant/./src/menu.js?\n}");

/***/ }),

/***/ "./src/menus/beer.js":
/*!***************************!*\
  !*** ./src/menus/beer.js ***!
  \***************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ loadMenu)\n/* harmony export */ });\nfunction loadMenu(){\n    let beers = [];\n    beers.push([\"Ballesta No.21\",\"Alaro\", \"Hazy IPA\", \"Sacramento, CA\", \"7%\"]);\n    beers.push([\"La Fuerza\",\"Berryessa\", \"Lager\", \"Winters, CA\", \"5%\"]);\n    beers.push([\"Crossroads\",\"Alaro\", \"King Cong x OPB\", \"Sacramento, CA\", \"6.8%\"]);\n    beers.push([\"1887\",\"LogOff\", \"Cold IPA\", \"Sacramento, CA\", \"6.5%\"]);\n\n    const menuDiv = document.getElementById(\"menu\");\n    menuDiv.innerHTML = '';\n    console.log(beers);\n    for (let i = 0; i < beers.length; i++){\n        console.log('beer ' + i);\n        const newBeer = document.createElement('div');\n        newBeer.classList.add('entry');\n            for (let j = 0; j < beers[i].length; j++){\n                const entry = document.createElement('div');\n                entry.textContent = beers[i][j];\n                newBeer.appendChild(entry);\n            }\n        menu.appendChild(newBeer);\n    }\n    const drinkNav = document.getElementById('drink-nav');\n    const currButton = drinkNav.querySelector('.current-button');\n    if (currButton){\n        currButton.classList.remove('current-button');\n    }\n    const beerButton = document.getElementById('beer-button');\n    beerButton.classList.add('current-button');\n}\n\n//# sourceURL=webpack://odin-restaurant/./src/menus/beer.js?\n}");

/***/ }),

/***/ "./src/menus/canned.js":
/*!*****************************!*\
  !*** ./src/menus/canned.js ***!
  \*****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ loadMenu)\n/* harmony export */ });\nfunction loadMenu(){\n    const menuDiv = document.getElementById(\"menu\");\n    menuDiv.innerHTML = '';\n\n    let beers = [];\n    beers.push([\"Campione\",\"Barebottle\", \"Italian Pilsner\", \"SF, CA\", \"5.1%\"]);\n    beers.push([\"Califormulation\",\"Barebottle\", \"WC Pilsner\", \"SF, CA\", \"5.7%\"]);\n    beers.push([\"Midnight Silk\",\"Cellarmaker\", \"Dark Lager\", \"Oakland, CA\", \"5%\"]);\n    beers.push([\"Dun' Workin'\",\"Jackrabbit\", \"Pilsner\", \"West Sac, CA\", \"4.7%\"]);\n\n    for (let i = 0; i < beers.length; i++){\n        console.log('beer ' + i);\n        const newBeer = document.createElement('div');\n        newBeer.classList.add('entry');\n            for (let j = 0; j < beers[i].length; j++){\n                const entry = document.createElement('div');\n                entry.textContent = beers[i][j];\n                newBeer.appendChild(entry);\n            }\n        menu.appendChild(newBeer);\n    }\n    const drinkNav = document.getElementById('drink-nav');\n    const currButton = drinkNav.querySelector('.current-button');\n    if (currButton){\n        currButton.classList.remove('current-button');\n    }\n    const cannedButton = document.getElementById('canned-button');\n    cannedButton.classList.add('current-button');\n}\n\n//# sourceURL=webpack://odin-restaurant/./src/menus/canned.js?\n}");

/***/ }),

/***/ "./src/menus/wine.js":
/*!***************************!*\
  !*** ./src/menus/wine.js ***!
  \***************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ loadMenu)\n/* harmony export */ });\nfunction loadMenu(){\n    const menuDiv = document.getElementById(\"menu\");\n    menuDiv.innerHTML = '';\n\n    let wines = [];\n    wines.push([\"Chardonnay\",\"Ellsworth\", \"Chardonnay\", \"Sierra Foothills, CA\"]);\n    wines.push([\"Ultraviolet\",\"Ultraviolet\", \"Sparkling Rose\"]);\n    wines.push([\"Soundtrack 2023\",\"A Gardener's Path\", \"Cabernet Sauvignon\", \"Napa Valley \", \"5%\"]);\n\n    for (let i = 0; i < wines.length; i++){\n        console.log('wine ' + i);\n        const newBeer = document.createElement('div');\n        newBeer.classList.add('entry');\n            for (let j = 0; j < wines[i].length; j++){\n                const entry = document.createElement('div');\n                entry.textContent = wines[i][j];\n                newBeer.appendChild(entry);\n            }\n        menu.appendChild(newBeer);\n    }\n\n\n    const drinkNav = document.getElementById('drink-nav');\n    const currButton = drinkNav.querySelector('.current-button');\n    if (currButton){\n        currButton.classList.remove('current-button');\n    }\n    const wineButton = document.getElementById('wine-button');\n    wineButton.classList.add('current-button');\n}\n\n//# sourceURL=webpack://odin-restaurant/./src/menus/wine.js?\n}");

/***/ }),

/***/ "./src/styles.css":
/*!************************!*\
  !*** ./src/styles.css ***!
  \************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./styles.css */ \"./node_modules/css-loader/dist/cjs.js!./src/styles.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://odin-restaurant/./src/styles.css?\n}");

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
/******/ 			id: moduleId,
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
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;