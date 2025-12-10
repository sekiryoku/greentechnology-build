(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[1607],{

/***/ 25167:
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 83401));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 78193));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 50122));


/***/ }),

/***/ 97481:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   _: () => (/* binding */ n)
/* harmony export */ });
function n(){return n=Object.assign?Object.assign.bind():function(n){for(var r=1;r<arguments.length;r++){var t=arguments[r];for(var a in t)({}).hasOwnProperty.call(t,a)&&(n[a]=t[a])}return n},n.apply(null,arguments)}


/***/ }),

/***/ 83401:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ p)
});

// EXTERNAL MODULE: ./node_modules/next-intl/dist/esm/_virtual/_rollupPluginBabelHelpers.js
var _rollupPluginBabelHelpers = __webpack_require__(97481);
// EXTERNAL MODULE: ./node_modules/next/dist/client/app-dir/link.js
var app_dir_link = __webpack_require__(48173);
var link_default = /*#__PURE__*/__webpack_require__.n(app_dir_link);
// EXTERNAL MODULE: ./node_modules/next/dist/api/navigation.js
var navigation = __webpack_require__(76046);
// EXTERNAL MODULE: ./node_modules/next/dist/compiled/react/index.js
var react = __webpack_require__(12115);
// EXTERNAL MODULE: ./node_modules/next-intl/dist/esm/react-client/useLocale.js + 1 modules
var useLocale = __webpack_require__(707);
;// ./node_modules/next-intl/dist/esm/navigation/shared/utils.js
function i(e){return"string"==typeof e?{pathname:e}:e}function c(e){function n(e){return String(e)}const t=new URLSearchParams;for(const[r,o]of Object.entries(e))Array.isArray(o)?o.forEach((e=>{t.append(r,n(e))})):t.set(r,n(o));return"?"+t.toString()}function f(e){let{pathname:n,locale:t,params:r,pathnames:o,query:i}=e;function f(e){let n=o[e];return n||(n=e),n}function s(e){const n="string"==typeof e?e:e[t];let o=n;if(r&&Object.entries(r).forEach((e=>{let n,t,[r,a]=e;Array.isArray(a)?(n="(\\[)?\\[...".concat(r,"\\](\\])?"),t=a.map((e=>String(e))).join("/")):(n="\\[".concat(r,"\\]"),t=String(a)),o=o.replace(new RegExp(n,"g"),t)})),o=o.replace(/\[\[\.\.\..+\]\]/g,""),o=a(o),o.includes("["))throw new Error("Insufficient params provided for localized pathname.\nTemplate: ".concat(n,"\nParams: ").concat(JSON.stringify(r)));return i&&(o+=c(i)),o}if("string"==typeof n){return s(f(n))}{const{pathname:e,...t}=n;return{...t,pathname:s(f(e))}}}function s(t,r,o){const a=e(Object.keys(o)),i=decodeURI(r);for(const e of a){const r=o[e];if("string"==typeof r){if(n(r,i))return e}else if(n(r[t],i))return e}return r}function utils_l(e){let n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:window.location.pathname;return"/"===e?n:n.replace(e,"")}function d(e,n,a,i,c){const{mode:f}=a.localePrefix;let s;if(void 0!==c)s=c;else if(t(e))if("always"===f)s=!0;else if("as-needed"===f){let e=a.defaultLocale;if(a.domains){const n=a.domains.find((e=>e.domain===i));n?e=n.defaultLocale:i||console.error("You're using a routing configuration with `localePrefix: 'as-needed'` in combination with `domains`. In order to compute a correct pathname, you need to provide a `domain` parameter.\n\nSee: https://next-intl.dev/docs/routing#domains-localeprefix-asneeded")}s=e!==n}return s?r(o(n,a.localePrefix),e):e}function u(e){var n;if("as-needed"===(null===(n=e.localePrefix)||void 0===n?void 0:n.mode)&&!("defaultLocale"in e))throw new Error("`localePrefix: 'as-needed' requires a `defaultLocale`.")}

;// ./node_modules/next-intl/dist/esm/navigation/shared/syncLocaleCookie.js
function syncLocaleCookie_o(o,e,n,a){if(!o||!(a!==n&&null!=a)||!e)return;const c=utils_l(e),f=""!==c?c:"/",{name:r,...i}=o;i.path||(i.path=f);let l="".concat(r,"=").concat(a,";");for(const[t,o]of Object.entries(i)){l+="".concat("maxAge"===t?"max-age":t),"boolean"!=typeof o&&(l+="="+o),l+=";"}document.cookie=l}

;// ./node_modules/next-intl/dist/esm/navigation/shared/BaseLink.js
/* __next_internal_client_entry_do_not_use__ default auto */ 





function BaseLink_s(n, s) {
    let { defaultLocale: p, href: f, locale: u, localeCookie: m, onClick: h, prefetch: d, unprefixed: k, ...x } = n;
    const L = (0,useLocale/* default */.A)(), g = null != u && u !== L, j = u || L, v = function() {
        const [e, o] = (0,react.useState)();
        return (0,react.useEffect)(()=>{
            o(window.location.host);
        }, []), e;
    }(), w = v && k && (k.domains[v] === j || !Object.keys(k.domains).includes(v) && L === p && !u) ? k.pathname : f, C = (0,navigation.usePathname)();
    return g && (d && console.error("The `prefetch` prop is currently not supported when using the `locale` prop on `Link` to switch the locale.`"), d = !1), /*#__PURE__*/ react.createElement((link_default()), (0,_rollupPluginBabelHelpers/* extends */._)({
        ref: s,
        href: w,
        hrefLang: g ? u : void 0,
        onClick: function(e) {
            syncLocaleCookie_o(m, C, L, u), h && h(e);
        },
        prefetch: d
    }, x));
}
var p = /*#__PURE__*/ (0,react.forwardRef)(BaseLink_s);



/***/ }),

/***/ 78193:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ LegacyBaseLink_p)
});

// EXTERNAL MODULE: ./node_modules/next-intl/dist/esm/_virtual/_rollupPluginBabelHelpers.js
var _rollupPluginBabelHelpers = __webpack_require__(97481);
// EXTERNAL MODULE: ./node_modules/next/dist/api/navigation.js
var navigation = __webpack_require__(76046);
// EXTERNAL MODULE: ./node_modules/next/dist/compiled/react/index.js
var react = __webpack_require__(12115);
// EXTERNAL MODULE: ./node_modules/next-intl/dist/esm/react-client/useLocale.js + 1 modules
var useLocale = __webpack_require__(707);
;// ./node_modules/next-intl/dist/esm/shared/utils.js
/* provided dependency */ var process = __webpack_require__(87358);
function n(n){return function(n){return"object"==typeof n?null==n.host&&null==n.hostname:!/^[a-z]+:/i.test(n)}(n)&&!function(n){const t="object"==typeof n?n.pathname:n;return null!=t&&!t.startsWith("/")}(n)}function t(t,r){let u=arguments.length>2&&void 0!==arguments[2]?arguments[2]:r,o=arguments.length>3?arguments[3]:void 0,c=arguments.length>4?arguments[4]:void 0;if(!n(t))return t;const f=r!==u,l=i(c,o);return(f||l)&&null!=c?e(t,c):t}function e(n,t){let e;return"string"==typeof n?e=u(t,n):(e={...n},n.pathname&&(e.pathname=u(t,n.pathname))),e}function r(n,t){return n.replace(new RegExp("^".concat(t)),"")||"/"}function u(n,t){let e=n;return/^\/(\?.*)?$/.test(t)&&(t=t.slice(1)),e+=t,e}function i(n,t){return t===n||t.startsWith("".concat(n,"/"))}function o(n){const t=function(){try{return"true"===process.env._next_intl_trailing_slash}catch(n){return!1}}();if("/"!==n){const e=n.endsWith("/");t&&!e?n+="/":!t&&e&&(n=n.slice(0,-1))}return n}function c(n,t){const e=o(n),r=o(t);return s(e).test(r)}function f(n,t){var e;return"never"!==t.mode&&(null===(e=t.prefixes)||void 0===e?void 0:e[n])||l(n)}function l(n){return"/"+n}function s(n){const t=n.replace(/\[\[(\.\.\.[^\]]+)\]\]/g,"?(.*)").replace(/\[(\.\.\.[^\]]+)\]/g,"(.+)").replace(/\[([^\]]+)\]/g,"([^/]+)");return new RegExp("^".concat(t,"$"))}function a(n){return n.includes("[[...")}function p(n){return n.includes("[...")}function h(n){return n.includes("[")}function g(n,t){const e=n.split("/"),r=t.split("/"),u=Math.max(e.length,r.length);for(let n=0;n<u;n++){const t=e[n],u=r[n];if(!t&&u)return-1;if(t&&!u)return 1;if(t||u){if(!h(t)&&h(u))return-1;if(h(t)&&!h(u))return 1;if(!p(t)&&p(u))return-1;if(p(t)&&!p(u))return 1;if(!a(t)&&a(u))return-1;if(a(t)&&!a(u))return 1}}return 0}function d(n){return n.sort(g)}function v(n){return"function"==typeof n.then}

// EXTERNAL MODULE: ./node_modules/next-intl/dist/esm/navigation/shared/BaseLink.js + 2 modules
var BaseLink = __webpack_require__(83401);
;// ./node_modules/next-intl/dist/esm/navigation/shared/LegacyBaseLink.js
/* __next_internal_client_entry_do_not_use__ default auto */ 





function LegacyBaseLink_f(l, f) {
    let { href: p, locale: u, localeCookie: d, localePrefixMode: x, prefix: j, ...k } = l;
    const h = (0,navigation.usePathname)(), v = (0,useLocale/* default */.A)(), C = u !== v, [L, g] = (0,react.useState)(()=>n(p) && ("never" !== x || C) ? e(p, j) : p);
    return (0,react.useEffect)(()=>{
        h && g(t(p, u, v, h, j));
    }, [
        v,
        p,
        u,
        h,
        j
    ]), /*#__PURE__*/ react.createElement(BaseLink["default"], (0,_rollupPluginBabelHelpers/* extends */._)({
        ref: f,
        href: L,
        locale: u,
        localeCookie: d
    }, k));
}
const LegacyBaseLink_p = /*#__PURE__*/ (0,react.forwardRef)(LegacyBaseLink_f);
LegacyBaseLink_p.displayName = "ClientLink";



/***/ }),

/***/ 707:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  A: () => (/* binding */ r)
});

// EXTERNAL MODULE: ./node_modules/next/dist/api/navigation.js
var navigation = __webpack_require__(76046);
// EXTERNAL MODULE: ./node_modules/use-intl/dist/production/_useLocale.js
var _useLocale = __webpack_require__(30985);
;// ./node_modules/next-intl/dist/esm/shared/constants.js
const o="X-NEXT-INTL-LOCALE",L="locale";

;// ./node_modules/next-intl/dist/esm/react-client/useLocale.js
let useLocale_o=!1;function r(){const r=(0,navigation.useParams)();let a;try{a=(0,_useLocale.useLocale)()}catch(e){if("string"!=typeof(null==r?void 0:r[L]))throw e;useLocale_o||(console.warn("Deprecation warning: `useLocale` has returned a default from `useParams().locale` since no `NextIntlClientProvider` ancestor was found for the calling component. This behavior will be removed in the next major version. Please ensure all Client Components that use `next-intl` are wrapped in a `NextIntlClientProvider`."),useLocale_o=!0),a=r[L]}return a}


/***/ }),

/***/ 48544:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(95155);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(12115);
/* harmony import */ var next_intl__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(7266);
/* harmony import */ var next_intl__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(next_intl__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(48173);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var next_navigation__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(76046);
/* __next_internal_client_entry_do_not_use__ default auto */ 




const Breadcrumbs = (param)=>{
    let { variant = 'white', projectTitle } = param;
    const pathname = (0,next_navigation__WEBPACK_IMPORTED_MODULE_3__.usePathname)();
    const t = (0,next_intl__WEBPACK_IMPORTED_MODULE_4__.useTranslations)('Breadcrumbs');
    const supportedLocales = [
        'ua',
        'en',
        'ru'
    ];
    const segments = pathname.split('/').filter(Boolean);
    const hasLocalePrefix = segments.length > 0 && supportedLocales.includes(segments[0].toLowerCase());
    const locale = hasLocalePrefix ? segments[0] : null;
    const pathSegments = hasLocalePrefix ? segments.slice(1) : segments;
    const breadcrumbs = pathSegments.map((segment, index)=>{
        const hrefSegments = [];
        if (locale) hrefSegments.push(locale);
        hrefSegments.push(...pathSegments.slice(0, index + 1));
        const href = '/' + hrefSegments.join('/');
        let label = segment.replace(/-/g, ' ').replace(/^\w/, (c)=>c.toUpperCase());
        const lowerSegment = segment.toLowerCase();
        if (lowerSegment === 'about') label = t('about');
        if (lowerSegment === 'news') label = t('news');
        if (lowerSegment === 'contacts') label = t('contacts');
        if (lowerSegment === 'projects') label = t('projects');
        if (lowerSegment === 'services') label = t('services');
        if (lowerSegment === 'installation') label = t('installation');
        if (lowerSegment === 'repair') label = t('repair');
        if (lowerSegment === 'consulting') label = t('consulting');
        if (lowerSegment === 'solutions') label = t('solutions');
        if (lowerSegment === 'partners') label = t('partners');
        if (lowerSegment === 'shop') label = t('shop');
        if (lowerSegment === 'showroom') label = t('showroom');
        // Если передано локализованное название проекта, заменяем последний сегмент
        if (index === pathSegments.length - 1 && projectTitle) {
            label = projectTitle;
        }
        return {
            href,
            label
        };
    });
    // Определяем, маленький ли экран (например, мобильное устройство)
    const [isMobile, setIsMobile] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);
    (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{
        const handleResize = ()=>{
            setIsMobile(window.innerWidth < 640); // breakpoint для мобильных устройств (Tailwind sm: 640px)
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return ()=>window.removeEventListener('resize', handleResize);
    }, []);
    // Если на мобильном устройстве и крошек больше двух, показываем сокращённый вариант
    let renderedBreadcrumbs = breadcrumbs;
    if (isMobile === true && breadcrumbs.length > 3) {
        renderedBreadcrumbs = [
            breadcrumbs[0],
            {
                href: '',
                label: '...'
            },
            breadcrumbs[breadcrumbs.length - 1]
        ];
    }
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("nav", {
        "aria-label": "Breadcrumb",
        className: "breadcrumbs absolute top-20 480:top-24 1055:top-36 bg-transparent z-20 ".concat(variant === 'black' ? 'breadcrumbs--black' : ''),
        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("ol", {
                className: "flex flex-wrap items-center text-sm",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)((next_link__WEBPACK_IMPORTED_MODULE_2___default()), {
                            href: "/",
                            className: "hover:text-[#09C388]",
                            children: t('home') || 'Главная'
                        })
                    }),
                    renderedBreadcrumbs.map((crumb, idx)=>/*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("li", {
                            className: "flex items-center",
                            children: [
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                    className: "mx-2",
                                    "aria-hidden": "true",
                                    children: "/"
                                }),
                                idx === renderedBreadcrumbs.length - 1 || crumb.label === '...' ? /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                    "aria-current": "page",
                                    className: "text-gray-400",
                                    children: crumb.label
                                }) : /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)((next_link__WEBPACK_IMPORTED_MODULE_2___default()), {
                                    href: crumb.href,
                                    className: "hover:text-[#09C388]",
                                    children: crumb.label
                                })
                            ]
                        }, crumb.href + idx))
                ]
            })
        })
    });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Breadcrumbs);


/***/ }),

/***/ 23946:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(95155);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(12115);
/* harmony import */ var _UI_InputUI__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(80837);
/* harmony import */ var next_intl__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(7266);
/* harmony import */ var next_intl__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(next_intl__WEBPACK_IMPORTED_MODULE_3__);
/* __next_internal_client_entry_do_not_use__ default auto */ 



const EmailInput = (param)=>{
    let { onChange, ...props } = param;
    const t = (0,next_intl__WEBPACK_IMPORTED_MODULE_3__.useTranslations)();
    const [error, setError] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)("");
    const handleBlur = (e)=>{
        const value = e.target.value;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (value && !emailRegex.test(value)) {
            setError(t("FormError.emailError"));
        } else {
            setError("");
        }
    };
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
        className: "email-input-wrapper",
        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_UI_InputUI__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A, {
            ...props,
            type: "email",
            onBlur: handleBlur,
            onChange: onChange,
            error: error
        })
    });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (EmailInput);


/***/ }),

/***/ 48112:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(95155);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(12115);


const Form = (param)=>{
    let { onSubmit, children, className = "" } = param;
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("form", {
        onSubmit: onSubmit,
        className: "form-component ".concat(className),
        children: children
    });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Form);


/***/ }),

/***/ 24902:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(95155);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(12115);
/* harmony import */ var imask__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(37140);
/* harmony import */ var _UI_InputUI__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(80837);
/* __next_internal_client_entry_do_not_use__ default auto */ 



const PhoneInput = (param)=>{
    let { error, showError, onValidationChange, value = "", onChange, className = "", ...props } = param;
    const inputRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
    const [imaskInstance, setImaskInstance] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);
    const [isTouched, setIsTouched] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
    // Пустой обработчик для подавления предупреждения, если onChange не передан
    const handleDummyChange = ()=>{};
    (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{
        if (inputRef.current) {
            const maskOptions = {
                mask: "+38 000 000 00 00",
                lazy: true
            };
            const mask = (0,imask__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .Ay)(inputRef.current, maskOptions);
            setImaskInstance(mask);
            mask.on("accept", ()=>{
                // Вызываем onChange, если он передан, иначе ничего не делаем
                (onChange || handleDummyChange)({
                    target: {
                        value: mask.value
                    }
                });
            });
        }
        return ()=>{
            imaskInstance === null || imaskInstance === void 0 ? void 0 : imaskInstance.destroy();
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{
        if (imaskInstance) {
            if (imaskInstance.value !== value) {
                imaskInstance.value = value;
            }
        }
        const numericPart = value.replace(/\D/g, "").slice(2);
        const isValid = numericPart.length === 10;
        onValidationChange === null || onValidationChange === void 0 ? void 0 : onValidationChange(isValid);
    }, [
        value,
        imaskInstance,
        onValidationChange
    ]);
    const handleBlur = ()=>{
        setIsTouched(true);
    };
    const shouldShowError = error && (isTouched || showError);
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
        className: "phone-input-wrapper",
        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_UI_InputUI__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A, {
            ...props,
            type: "tel",
            ref: inputRef,
            value: value,
            // Передаем обработчик onChange: либо из пропсов, либо пустую функцию
            onChange: onChange || handleDummyChange,
            onBlur: handleBlur,
            className: className,
            error: shouldShowError ? error : null,
            id: props.id
        })
    });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (PhoneInput);


/***/ }),

/***/ 29463:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(95155);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(12115);
/* harmony import */ var _Button_module_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(68404);
/* harmony import */ var _Button_module_scss__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_Button_module_scss__WEBPACK_IMPORTED_MODULE_2__);
// components/Button.tsx



const ButtonUI = (param)=>{
    let { variant = 'primary', children, className = '', ...rest } = param;
    // Объединяем базовый класс и модификатор для варианта
    const btnClass = "".concat((_Button_module_scss__WEBPACK_IMPORTED_MODULE_2___default().button), " ").concat((_Button_module_scss__WEBPACK_IMPORTED_MODULE_2___default())[variant], " ").concat(className);
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", {
        className: btnClass,
        ...rest,
        children: children
    });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (ButtonUI);


/***/ }),

/***/ 80837:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(95155);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(12115);
/* __next_internal_client_entry_do_not_use__ default auto */ 

const InputUI = /*#__PURE__*/ (0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)((param, ref)=>{
    let { id, label, name, type = "text", placeholder, value, onChange, onBlur, as = "input", className = "", children, error, ...rest } = param;
    // Формируем класс для инпута с учётом ошибки
    let inputClassName = "input-ui__input";
    if (as === "textarea") {
        inputClassName += " input-ui__textarea";
    } else if (as === "select") {
        inputClassName += " input-ui__select";
    }
    if (error) {
        inputClassName += " input-error";
    }
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
        className: "input-ui__group ".concat(className),
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("label", {
                htmlFor: id,
                className: "input-ui__label",
                children: label
            }),
            as === "textarea" ? /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("textarea", {
                id: id,
                className: inputClassName,
                placeholder: placeholder,
                value: value,
                onChange: onChange,
                onBlur: onBlur,
                ref: ref,
                ...rest
            }) : as === "select" ? /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("select", {
                id: id,
                className: inputClassName,
                value: value,
                onChange: onChange,
                onBlur: onBlur,
                ref: ref,
                ...rest,
                children: children
            }) : /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("input", {
                id: id,
                type: type,
                className: inputClassName,
                placeholder: placeholder,
                value: value,
                onChange: onChange,
                onBlur: onBlur,
                ref: ref,
                ...rest
            }),
            error && /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                className: "input-ui__error",
                children: error
            })
        ]
    });
});
InputUI.displayName = "InputUI";
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (InputUI);


/***/ }),

/***/ 50122:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ ContactsPageClient)
});

// EXTERNAL MODULE: ./node_modules/next/dist/compiled/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(95155);
// EXTERNAL MODULE: ./node_modules/next-intl/dist/production/index.react-client.js
var index_react_client = __webpack_require__(7266);
// EXTERNAL MODULE: ./src/app/[locale]/components/Common/Breadcrumbs.tsx
var Breadcrumbs = __webpack_require__(48544);
// EXTERNAL MODULE: ./node_modules/next/dist/compiled/react/index.js
var react = __webpack_require__(12115);
// EXTERNAL MODULE: ./src/app/[locale]/components/Common/Form.tsx
var Form = __webpack_require__(48112);
// EXTERNAL MODULE: ./src/app/[locale]/components/UI/InputUI.tsx
var InputUI = __webpack_require__(80837);
// EXTERNAL MODULE: ./src/app/[locale]/components/Common/PhoneInput.tsx
var PhoneInput = __webpack_require__(24902);
// EXTERNAL MODULE: ./src/app/[locale]/components/Common/EmailInput.tsx
var EmailInput = __webpack_require__(23946);
// EXTERNAL MODULE: ./src/app/[locale]/components/UI/ButtonUI.tsx
var ButtonUI = __webpack_require__(29463);
// EXTERNAL MODULE: ./node_modules/react-toastify/dist/index.mjs
var dist = __webpack_require__(14046);
// EXTERNAL MODULE: ./node_modules/react-toastify/dist/ReactToastify.css
var ReactToastify = __webpack_require__(85716);
;// ./src/app/[locale]/contacts/components/ContactForm.tsx
/* __next_internal_client_entry_do_not_use__ default auto */ 









const ContactForm = ()=>{
    const t = (0,index_react_client.useTranslations)();
    const [name, setName] = (0,react.useState)("");
    const [phone, setPhone] = (0,react.useState)("+38"); // начальное значение для телефона
    const [email, setEmail] = (0,react.useState)("");
    const [comment, setComment] = (0,react.useState)("");
    const [website, setWebsite] = (0,react.useState)(""); // Honeypot-поле
    const [phoneError, setPhoneError] = (0,react.useState)(null);
    const [isPhoneValid, setIsPhoneValid] = (0,react.useState)(false);
    const [isLoading, setIsLoading] = (0,react.useState)(false);
    const handleSubmit = async (e)=>{
        e.preventDefault();
        if (!isPhoneValid) {
            setPhoneError(t("FormError.phoneError"));
            return;
        }
        // Проверка обязательных полей
        if (!name.trim() || !phone.trim() || !email.trim()) {
            dist/* toast */.oR.error(t("FormError.requiredFields"));
            return;
        }
        const formData = {
            formType: "contactForm",
            name: name.trim(),
            phone: phone.trim(),
            email: email.trim(),
            comment: comment.trim(),
            website: website.trim()
        };
        setIsLoading(true);
        try {
            const response = await fetch("/api/send-email", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });
            if (response.ok) {
                // Сброс полей после успешной отправки
                setName("");
                setPhone("+38");
                setEmail("");
                setComment("");
                setWebsite("");
                setIsPhoneValid(false);
                setPhoneError(null);
                dist/* toast */.oR.success(t("FormSuccess.requestSuccess"));
            } else {
                dist/* toast */.oR.error(t("FormError.requestError"));
            }
        } catch (error) {
            dist/* toast */.oR.error(t("FormError.apiError"));
        } finally{
            setIsLoading(false);
        }
    };
    return /*#__PURE__*/ (0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
        children: [
            /*#__PURE__*/ (0,jsx_runtime.jsxs)(Form/* default */.A, {
                onSubmit: handleSubmit,
                className: "contact__form",
                children: [
                    /*#__PURE__*/ (0,jsx_runtime.jsx)(InputUI/* default */.A, {
                        id: "name",
                        name: "name",
                        label: t("ContactsPage.nameLabel"),
                        placeholder: t("ContactsPage.namePlaceholder"),
                        required: true,
                        value: name,
                        onChange: (e)=>setName(e.target.value)
                    }),
                    /*#__PURE__*/ (0,jsx_runtime.jsx)(PhoneInput/* default */.A, {
                        id: "phone",
                        name: "phone",
                        label: t("ContactsPage.phoneLabel"),
                        placeholder: t("ContactsPage.phonePlaceholder"),
                        required: true,
                        error: phoneError,
                        showError: !!phoneError,
                        value: phone,
                        onChange: (e)=>setPhone(e.target.value),
                        onValidationChange: (isValid)=>{
                            setIsPhoneValid(isValid);
                            if (isValid) setPhoneError(null);
                        }
                    }),
                    /*#__PURE__*/ (0,jsx_runtime.jsx)(EmailInput/* default */.A, {
                        id: "email",
                        name: "email",
                        label: t("ContactsPage.emailLabel"),
                        placeholder: t("ContactsPage.emailPlaceholder"),
                        required: true,
                        value: email,
                        onChange: (e)=>setEmail(e.target.value)
                    }),
                    /*#__PURE__*/ (0,jsx_runtime.jsx)(InputUI/* default */.A, {
                        id: "comment",
                        name: "comment",
                        as: "textarea",
                        label: t("ContactsPage.commentLabel"),
                        placeholder: t("ContactsPage.commentPlaceholder"),
                        value: comment,
                        onChange: (e)=>setComment(e.target.value)
                    }),
                    /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                        style: {
                            display: "none"
                        },
                        children: /*#__PURE__*/ (0,jsx_runtime.jsx)(InputUI/* default */.A, {
                            id: "website",
                            name: "website",
                            type: "text",
                            label: "Website",
                            placeholder: "",
                            value: website,
                            onChange: (e)=>setWebsite(e.target.value)
                        })
                    }),
                    /*#__PURE__*/ (0,jsx_runtime.jsx)(ButtonUI/* default */.A, {
                        variant: "orange",
                        type: "submit",
                        className: "contact__button",
                        children: isLoading ? /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                            className: "spinner"
                        }) : t("ContactsPage.button")
                    })
                ]
            }),
            /*#__PURE__*/ (0,jsx_runtime.jsx)(dist/* ToastContainer */.N9, {
                position: "top-center",
                autoClose: 5000,
                hideProgressBar: false,
                newestOnTop: true,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                theme: "colored"
            })
        ]
    });
};
/* harmony default export */ const components_ContactForm = (ContactForm);

;// ./src/app/[locale]/contacts/ContactsPageClient.tsx
/* __next_internal_client_entry_do_not_use__ default auto */ 





function ContactsPageClient() {
    const t = (0,index_react_client.useTranslations)();
    const [isLoading, setIsLoading] = (0,react.useState)(false);
    const handleSubmit = (0,react.useCallback)(async (e)=>{
        e.preventDefault();
        setIsLoading(true);
        try {
            const formData = new FormData(e.currentTarget);
            const data = {};
            formData.forEach((value, key)=>{
                data[key] = value;
            });
            const response = await fetch('/api/send-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            if (response.ok) {
                dist/* toast */.oR.success(t('FormSuccess.requestSuccess'));
                e.currentTarget.reset();
            } else {
                dist/* toast */.oR.error(t('FormError.requestError'));
            }
        } catch (error) {
            dist/* toast */.oR.error(t('FormError.apiError'));
        } finally{
            setIsLoading(false);
        }
    }, [
        t
    ]);
    return /*#__PURE__*/ (0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
        children: [
            /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                className: "breadcrumbs",
                children: /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                    className: "container",
                    children: /*#__PURE__*/ (0,jsx_runtime.jsx)(Breadcrumbs["default"], {
                        variant: "black"
                    })
                })
            }),
            /*#__PURE__*/ (0,jsx_runtime.jsx)("h1", {
                className: "text-center text-4xl font-bold text-gray-900 mt-40 mb-8",
                children: t('ContactsPage.title')
            }),
            /*#__PURE__*/ (0,jsx_runtime.jsx)("section", {
                className: "contact section",
                children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                    className: "container contact__container",
                    children: [
                        /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                            className: "contact__form-wrapper",
                            children: /*#__PURE__*/ (0,jsx_runtime.jsx)(components_ContactForm, {})
                        }),
                        /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                            className: "contact__info",
                            children: [
                                /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                                    className: "contact__info-box",
                                    children: [
                                        /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                                            className: "contact__info-icon",
                                            children: /*#__PURE__*/ (0,jsx_runtime.jsx)("img", {
                                                src: "/assets/images/icons/phone.svg",
                                                alt: "Телефон"
                                            })
                                        }),
                                        /*#__PURE__*/ (0,jsx_runtime.jsx)("h4", {
                                            className: "contact__info-title",
                                            children: t('ContactsPage.phoneTitle')
                                        }),
                                        /*#__PURE__*/ (0,jsx_runtime.jsxs)("ul", {
                                            children: [
                                                /*#__PURE__*/ (0,jsx_runtime.jsx)("li", {
                                                    children: /*#__PURE__*/ (0,jsx_runtime.jsx)("a", {
                                                        href: "tel:0800339508",
                                                        children: "0-800-339-508"
                                                    })
                                                }),
                                                /*#__PURE__*/ (0,jsx_runtime.jsx)("li", {
                                                    children: /*#__PURE__*/ (0,jsx_runtime.jsx)("a", {
                                                        href: "tel:+380778880838",
                                                        children: "+38 (077) 888-08-38"
                                                    })
                                                }),
                                                /*#__PURE__*/ (0,jsx_runtime.jsx)("li", {
                                                    children: /*#__PURE__*/ (0,jsx_runtime.jsx)("a", {
                                                        href: "tel:+380938880838",
                                                        children: "+38 (093) 888-08-38"
                                                    })
                                                }),
                                                /*#__PURE__*/ (0,jsx_runtime.jsx)("li", {
                                                    children: /*#__PURE__*/ (0,jsx_runtime.jsx)("a", {
                                                        href: "tel:+380958880838",
                                                        children: "+38 (095) 888-08-38"
                                                    })
                                                })
                                            ]
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                                    className: "contact__info-box",
                                    children: [
                                        /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                                            className: "contact__info-icon",
                                            children: /*#__PURE__*/ (0,jsx_runtime.jsx)("img", {
                                                src: "/assets/images/icons/location.svg",
                                                alt: "Адреса"
                                            })
                                        }),
                                        /*#__PURE__*/ (0,jsx_runtime.jsx)("h4", {
                                            className: "contact__info-title",
                                            children: t('ContactsPage.addressTitle')
                                        }),
                                        /*#__PURE__*/ (0,jsx_runtime.jsx)("address", {
                                            children: /*#__PURE__*/ (0,jsx_runtime.jsx)("p", {
                                                children: t('ContactsPage.address')
                                            })
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                                    className: "contact__info-box",
                                    children: [
                                        /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                                            className: "contact__info-icon",
                                            children: /*#__PURE__*/ (0,jsx_runtime.jsx)("img", {
                                                src: "/assets/images/icons/email.svg",
                                                alt: "Пошта"
                                            })
                                        }),
                                        /*#__PURE__*/ (0,jsx_runtime.jsx)("h4", {
                                            className: "contact__info-title",
                                            children: t('ContactsPage.emailTitle')
                                        }),
                                        /*#__PURE__*/ (0,jsx_runtime.jsx)("p", {
                                            children: /*#__PURE__*/ (0,jsx_runtime.jsx)("a", {
                                                href: "mailto:".concat(t('ContactsPage.email')),
                                                children: t('ContactsPage.email')
                                            })
                                        })
                                    ]
                                })
                            ]
                        })
                    ]
                })
            }),
            /*#__PURE__*/ (0,jsx_runtime.jsx)("section", {
                className: "location section",
                children: /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                    className: "location__map-wrapper",
                    children: /*#__PURE__*/ (0,jsx_runtime.jsx)("iframe", {
                        src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2748.275446959716!2d30.703489076672415!3d46.46305176624192!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40c63224b325e3df%3A0x26a4a3a8abd6a9f2!2z0YPQuy4g0JHQsNC70LrQvtCy0YHQutCw0Y8sIDEyMCwg0J7QtNC10YHRgdCwLCDQntC00LXRgdGB0LrQsNGPINC-0LHQu9Cw0YHRgtGMLCA2NTAwMA!5e0!3m2!1sru!2sua!4v1741279270220!5m2!1sru!2sua",
                        className: "location__map",
                        allowFullScreen: true,
                        loading: "lazy",
                        referrerPolicy: "no-referrer-when-downgrade"
                    })
                })
            }),
            isLoading && /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                className: "spinner"
            })
        ]
    });
}


/***/ }),

/***/ 68404:
/***/ ((module) => {

// extracted by mini-css-extract-plugin
module.exports = {"button":"Button_button___T1Ne","orange":"Button_orange__1qHV_"};

/***/ }),

/***/ 43463:
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* unused harmony export clsx */
function r(e){var t,f,n="";if("string"==typeof e||"number"==typeof e)n+=e;else if("object"==typeof e)if(Array.isArray(e)){var o=e.length;for(t=0;t<o;t++)e[t]&&(f=r(e[t]))&&(n&&(n+=" "),n+=f)}else for(f in e)e[f]&&(n&&(n+=" "),n+=f);return n}function clsx(){for(var e,t,f=0,n="",o=arguments.length;f<o;f++)(e=arguments[f])&&(t=r(e))&&(n&&(n+=" "),n+=t);return n}/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (clsx);

/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, [5771,4797,6280,4412,8441,1517,7358], () => (__webpack_exec__(25167)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ _N_E = __webpack_exports__;
/******/ }
]);