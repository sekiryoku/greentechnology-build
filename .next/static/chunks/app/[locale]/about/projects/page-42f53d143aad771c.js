(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[3462],{

/***/ 66047:
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 83401));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 78193));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 88379));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 91526));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 5103));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 48544));


/***/ }),

/***/ 34807:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  A: () => (/* binding */ utils_useControlled)
});

// EXTERNAL MODULE: ./node_modules/next/dist/compiled/react/index.js
var react = __webpack_require__(12115);
;// ./node_modules/@mui/utils/esm/useControlled/useControlled.js
/* __next_internal_client_entry_do_not_use__ default auto */ // TODO: uncomment once we enable eslint-plugin-react-compiler // eslint-disable-next-line react-compiler/react-compiler -- process.env never changes, dependency arrays are intentionally ignored
/* eslint-disable react-hooks/rules-of-hooks, react-hooks/exhaustive-deps */ 
function useControlled(param) {
    let { controlled, default: defaultProp, name, state = 'value' } = param;
    // isControlled is ignored in the hook dependency lists as it should never change.
    const { current: isControlled } = react.useRef(controlled !== undefined);
    const [valueState, setValue] = react.useState(defaultProp);
    const value = isControlled ? controlled : valueState;
    if (false) {}
    const setValueIfUncontrolled = react.useCallback((newValue)=>{
        if (!isControlled) {
            setValue(newValue);
        }
    }, []);
    return [
        value,
        setValueIfUncontrolled
    ];
}

;// ./node_modules/@mui/material/utils/useControlled.js
/* __next_internal_client_entry_do_not_use__ default auto */ 
/* harmony default export */ const utils_useControlled = (useControlled);


/***/ }),

/***/ 91526:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ ClientHero)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(95155);
/* harmony import */ var next_intl__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(7266);
/* harmony import */ var next_intl__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_intl__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _components_Common_Hero__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(16902);
/* __next_internal_client_entry_do_not_use__ default auto */ 


function ClientHero() {
    const t = (0,next_intl__WEBPACK_IMPORTED_MODULE_2__.useTranslations)();
    const scrollToGallery = ()=>{
        const gallerySection = document.getElementById('gallery');
        if (gallerySection) {
            gallerySection.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }
    };
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_components_Common_Hero__WEBPACK_IMPORTED_MODULE_1__["default"], {
        title: t('ProjectsPage.hero.title'),
        description: t('ProjectsPage.hero.description'),
        backgroundImage: "/assets/images/projects-images/projects-hero.jpg",
        buttons: [
            {
                label: t('ProjectsPage.hero.button'),
                variant: 'primary',
                onClick: scrollToGallery
            }
        ],
        className: "projects-hero common-hero"
    });
}


/***/ }),

/***/ 5103:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ ProjectsGalleryClient)
});

// EXTERNAL MODULE: ./node_modules/next/dist/compiled/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(95155);
// EXTERNAL MODULE: ./node_modules/next/dist/compiled/react/index.js
var react = __webpack_require__(12115);
// EXTERNAL MODULE: ./node_modules/next/dist/api/image.js
var api_image = __webpack_require__(5565);
// EXTERNAL MODULE: ./node_modules/next/dist/client/app-dir/link.js
var app_dir_link = __webpack_require__(48173);
var link_default = /*#__PURE__*/__webpack_require__.n(app_dir_link);
// EXTERNAL MODULE: ./node_modules/swr/dist/index/index.mjs
var index = __webpack_require__(69402);
// EXTERNAL MODULE: ./node_modules/swr/dist/_internal/config-context-client-Cm1JTDEP.mjs + 1 modules
var config_context_client_Cm1JTDEP = __webpack_require__(75898);
// EXTERNAL MODULE: ./node_modules/swr/dist/_internal/constants.mjs
var constants = __webpack_require__(20233);
// EXTERNAL MODULE: ./node_modules/swr/dist/_internal/index.mjs
var _internal = __webpack_require__(1862);
// EXTERNAL MODULE: ./node_modules/use-sync-external-store/shim/index.js
var shim = __webpack_require__(94236);
;// ./node_modules/swr/dist/infinite/index.mjs






// Shared state between server components and client components
const noop = ()=>{};
// Using noop() as the undefined value as undefined can be replaced
// by something else. Prettier ignore and extra parentheses are necessary here
// to ensure that tsc doesn't remove the __NOINLINE__ comment.
// prettier-ignore
const UNDEFINED = /*#__NOINLINE__*/ noop();
const OBJECT = Object;
const isUndefined = (v)=>v === UNDEFINED;
const isFunction = (v)=>typeof v == 'function';

// use WeakMap to store the object->key mapping
// so the objects can be garbage collected.
// WeakMap uses a hashtable under the hood, so the lookup
// complexity is almost O(1).
const table = new WeakMap();
const isObjectType = (value, type)=>OBJECT.prototype.toString.call(value) === `[object ${type}]`;
// counter of the key
let counter = 0;
// A stable hash implementation that supports:
// - Fast and ensures unique hash properties
// - Handles unserializable values
// - Handles object key ordering
// - Generates short results
//
// This is not a serialization function, and the result is not guaranteed to be
// parsable.
const stableHash = (arg)=>{
    const type = typeof arg;
    const isDate = isObjectType(arg, 'Date');
    const isRegex = isObjectType(arg, 'RegExp');
    const isPlainObject = isObjectType(arg, 'Object');
    let result;
    let index;
    if (OBJECT(arg) === arg && !isDate && !isRegex) {
        // Object/function, not null/date/regexp. Use WeakMap to store the id first.
        // If it's already hashed, directly return the result.
        result = table.get(arg);
        if (result) return result;
        // Store the hash first for circular reference detection before entering the
        // recursive `stableHash` calls.
        // For other objects like set and map, we use this id directly as the hash.
        result = ++counter + '~';
        table.set(arg, result);
        if (Array.isArray(arg)) {
            // Array.
            result = '@';
            for(index = 0; index < arg.length; index++){
                result += stableHash(arg[index]) + ',';
            }
            table.set(arg, result);
        }
        if (isPlainObject) {
            // Object, sort keys.
            result = '#';
            const keys = OBJECT.keys(arg).sort();
            while(!isUndefined(index = keys.pop())){
                if (!isUndefined(arg[index])) {
                    result += index + ':' + stableHash(arg[index]) + ',';
                }
            }
            table.set(arg, result);
        }
    } else {
        result = isDate ? arg.toJSON() : type == 'symbol' ? arg.toString() : type == 'string' ? JSON.stringify(arg) : '' + arg;
    }
    return result;
};

const serialize = (key)=>{
    if (isFunction(key)) {
        try {
            key = key();
        } catch (err) {
            // dependencies not ready
            key = '';
        }
    }
    // Use the original key as the argument of fetcher. This can be a string or an
    // array of values.
    const args = key;
    // If key is not falsy, or not an empty array, hash it.
    key = typeof key == 'string' ? key : (Array.isArray(key) ? key.length : key) ? stableHash(key) : '';
    return [
        key,
        args
    ];
};

const getFirstPageKey = (getKey)=>{
    return serialize(getKey ? getKey(0, null) : null)[0];
};
const unstable_serialize = (getKey)=>{
    return INFINITE_PREFIX + getFirstPageKey(getKey);
};

// We have to several type castings here because `useSWRInfinite` is a special
// hook where `key` and return type are not like the normal `useSWR` types.
const EMPTY_PROMISE = Promise.resolve();
const infinite = (useSWRNext)=>(getKey, fn, config)=>{
        const didMountRef = (0,react.useRef)(false);
        const { cache: cache$1, initialSize = 1, revalidateAll = false, persistSize = false, revalidateFirstPage = true, revalidateOnMount = false, parallel = false } = config;
        const [, , , PRELOAD] = config_context_client_Cm1JTDEP.b.get(config_context_client_Cm1JTDEP.c);
        // The serialized key of the first page. This key will be used to store
        // metadata of this SWR infinite hook.
        let infiniteKey;
        try {
            infiniteKey = getFirstPageKey(getKey);
            if (infiniteKey) infiniteKey = constants/* INFINITE_PREFIX */.q + infiniteKey;
        } catch (err) {
        // Not ready yet.
        }
        const [get, set, subscribeCache] = (0,config_context_client_Cm1JTDEP.z)(cache$1, infiniteKey);
        const getSnapshot = (0,react.useCallback)(()=>{
            const size = (0,config_context_client_Cm1JTDEP.e)(get()._l) ? initialSize : get()._l;
            return size;
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [
            cache$1,
            infiniteKey,
            initialSize
        ]);
        (0,shim.useSyncExternalStore)((0,react.useCallback)((callback)=>{
            if (infiniteKey) return subscribeCache(infiniteKey, ()=>{
                callback();
            });
            return ()=>{};
        }, // eslint-disable-next-line react-hooks/exhaustive-deps
        [
            cache$1,
            infiniteKey
        ]), getSnapshot, getSnapshot);
        const resolvePageSize = (0,react.useCallback)(()=>{
            const cachedPageSize = get()._l;
            return (0,config_context_client_Cm1JTDEP.e)(cachedPageSize) ? initialSize : cachedPageSize;
        // `cache` isn't allowed to change during the lifecycle
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [
            infiniteKey,
            initialSize
        ]);
        // keep the last page size to restore it with the persistSize option
        const lastPageSizeRef = (0,react.useRef)(resolvePageSize());
        // When the page key changes, we reset the page size if it's not persisted
        (0,config_context_client_Cm1JTDEP.u)(()=>{
            if (!didMountRef.current) {
                didMountRef.current = true;
                return;
            }
            if (infiniteKey) {
                // If the key has been changed, we keep the current page size if persistSize is enabled
                // Otherwise, we reset the page size to cached pageSize
                set({
                    _l: persistSize ? lastPageSizeRef.current : resolvePageSize()
                });
            }
        // `initialSize` isn't allowed to change during the lifecycle
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [
            infiniteKey,
            cache$1
        ]);
        // Needs to check didMountRef during mounting, not in the fetcher
        const shouldRevalidateOnMount = revalidateOnMount && !didMountRef.current;
        // Actual SWR hook to load all pages in one fetcher.
        const swr = useSWRNext(infiniteKey, async (key)=>{
            // get the revalidate context
            const forceRevalidateAll = get()._i;
            const shouldRevalidatePage = get()._r;
            set({
                _r: config_context_client_Cm1JTDEP.U
            });
            // return an array of page data
            const data = [];
            const pageSize = resolvePageSize();
            const [getCache] = (0,config_context_client_Cm1JTDEP.z)(cache$1, key);
            const cacheData = getCache().data;
            const revalidators = [];
            let previousPageData = null;
            for(let i = 0; i < pageSize; ++i){
                const [pageKey, pageArg] = (0,config_context_client_Cm1JTDEP.s)(getKey(i, parallel ? null : previousPageData));
                if (!pageKey) {
                    break;
                }
                const [getSWRCache, setSWRCache] = (0,config_context_client_Cm1JTDEP.z)(cache$1, pageKey);
                // Get the cached page data.
                let pageData = getSWRCache().data;
                // should fetch (or revalidate) if:
                // - `revalidateAll` is enabled
                // - `mutate()` called
                // - the cache is missing
                // - it's the first page and it's not the initial render
                // - `revalidateOnMount` is enabled and it's on mount
                // - cache for that page has changed
                const shouldFetchPage = revalidateAll || forceRevalidateAll || (0,config_context_client_Cm1JTDEP.e)(pageData) || revalidateFirstPage && !i && !(0,config_context_client_Cm1JTDEP.e)(cacheData) || shouldRevalidateOnMount || cacheData && !(0,config_context_client_Cm1JTDEP.e)(cacheData[i]) && !config.compare(cacheData[i], pageData);
                if (fn && (typeof shouldRevalidatePage === 'function' ? shouldRevalidatePage(pageData, pageArg) : shouldFetchPage)) {
                    const revalidate = async ()=>{
                        const hasPreloadedRequest = pageKey in PRELOAD;
                        if (!hasPreloadedRequest) {
                            pageData = await fn(pageArg);
                        } else {
                            const req = PRELOAD[pageKey];
                            // delete the preload cache key before resolving it
                            // in case there's an error
                            delete PRELOAD[pageKey];
                            // get the page data from the preload cache
                            pageData = await req;
                        }
                        setSWRCache({
                            data: pageData,
                            _k: pageArg
                        });
                        data[i] = pageData;
                    };
                    if (parallel) {
                        revalidators.push(revalidate);
                    } else {
                        await revalidate();
                    }
                } else {
                    data[i] = pageData;
                }
                if (!parallel) {
                    previousPageData = pageData;
                }
            }
            // flush all revalidateions in parallel
            if (parallel) {
                await Promise.all(revalidators.map((r)=>r()));
            }
            // once we executed the data fetching based on the context, clear the context
            set({
                _i: config_context_client_Cm1JTDEP.U
            });
            // return the data
            return data;
        }, config);
        const mutate = (0,react.useCallback)(// eslint-disable-next-line func-names
        function(data, opts) {
            // When passing as a boolean, it's explicitly used to disable/enable
            // revalidation.
            const options = typeof opts === 'boolean' ? {
                revalidate: opts
            } : opts || {};
            // Default to true.
            const shouldRevalidate = options.revalidate !== false;
            // It is possible that the key is still falsy.
            if (!infiniteKey) return EMPTY_PROMISE;
            if (shouldRevalidate) {
                if (!(0,config_context_client_Cm1JTDEP.e)(data)) {
                    // We only revalidate the pages that are changed
                    set({
                        _i: false,
                        _r: options.revalidate
                    });
                } else {
                    // Calling `mutate()`, we revalidate all pages
                    set({
                        _i: true,
                        _r: options.revalidate
                    });
                }
            }
            return arguments.length ? swr.mutate(data, {
                ...options,
                revalidate: shouldRevalidate
            }) : swr.mutate();
        }, // swr.mutate is always the same reference
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [
            infiniteKey,
            cache$1
        ]);
        // Extend the SWR API
        const setSize = (0,react.useCallback)((arg)=>{
            // It is possible that the key is still falsy.
            if (!infiniteKey) return EMPTY_PROMISE;
            const [, changeSize] = (0,config_context_client_Cm1JTDEP.z)(cache$1, infiniteKey);
            let size;
            if ((0,config_context_client_Cm1JTDEP.a)(arg)) {
                size = arg(resolvePageSize());
            } else if (typeof arg == 'number') {
                size = arg;
            }
            if (typeof size != 'number') return EMPTY_PROMISE;
            changeSize({
                _l: size
            });
            lastPageSizeRef.current = size;
            // Calculate the page data after the size change.
            const data = [];
            const [getInfiniteCache] = (0,config_context_client_Cm1JTDEP.z)(cache$1, infiniteKey);
            let previousPageData = null;
            for(let i = 0; i < size; ++i){
                const [pageKey] = (0,config_context_client_Cm1JTDEP.s)(getKey(i, previousPageData));
                const [getCache] = (0,config_context_client_Cm1JTDEP.z)(cache$1, pageKey);
                // Get the cached page data.
                const pageData = pageKey ? getCache().data : config_context_client_Cm1JTDEP.U;
                // Call `mutate` with infinte cache data if we can't get it from the page cache.
                if ((0,config_context_client_Cm1JTDEP.e)(pageData)) {
                    return mutate(getInfiniteCache().data);
                }
                data.push(pageData);
                previousPageData = pageData;
            }
            return mutate(data);
        }, // exclude getKey from the dependencies, which isn't allowed to change during the lifecycle
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [
            infiniteKey,
            cache$1,
            mutate,
            resolvePageSize
        ]);
        // Use getter functions to avoid unnecessary re-renders caused by triggering
        // all the getters of the returned swr object.
        return {
            size: resolvePageSize(),
            setSize,
            mutate,
            get data () {
                return swr.data;
            },
            get error () {
                return swr.error;
            },
            get isValidating () {
                return swr.isValidating;
            },
            get isLoading () {
                return swr.isLoading;
            }
        };
    };
const useSWRInfinite = (0,_internal/* withMiddleware */.Ht)(index/* default */.Ay, infinite);



// EXTERNAL MODULE: ./node_modules/next-intl/dist/production/index.react-client.js
var index_react_client = __webpack_require__(7266);
// EXTERNAL MODULE: ./src/app/lib/sanity.ts
var sanity = __webpack_require__(23324);
// EXTERNAL MODULE: ./node_modules/@mui/material/FormControl/FormControl.js + 3 modules
var FormControl = __webpack_require__(12111);
// EXTERNAL MODULE: ./node_modules/@mui/material/Select/Select.js + 9 modules
var Select = __webpack_require__(31264);
// EXTERNAL MODULE: ./node_modules/@mui/material/MenuItem/MenuItem.js + 3 modules
var MenuItem = __webpack_require__(64448);
// EXTERNAL MODULE: ./node_modules/@mui/material/styles/styled.js + 1 modules
var styled = __webpack_require__(32710);
// EXTERNAL MODULE: ./node_modules/@mui/material/colors/green.js
var green = __webpack_require__(67882);
;// ./src/app/[locale]/about/projects/components/CategoryDropdown.tsx
/* __next_internal_client_entry_do_not_use__ default auto */ 




const StyledFormControl = (0,styled/* default */.Ay)(FormControl/* default */.A)((param)=>{
    let { theme } = param;
    return {
        '& .Mui-focused': {
            '& .MuiInputLabel-root': {
                color: green/* default */.A[700]
            },
            '& .MuiSelect-icon': {
                color: green/* default */.A[700]
            }
        }
    };
});
const StyledSelect = (0,styled/* default */.Ay)(Select/* default */.A)((param)=>{
    let { theme } = param;
    return {
        '&.Mui-focused': {
            '& .MuiOutlinedInput-notchedOutline': {
                borderColor: "".concat(green/* default */.A[700], " !important")
            }
        },
        '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: green/* default */.A[500]
        }
    };
});
const CustomMenuItem = (0,styled/* default */.Ay)(MenuItem/* default */.A)((param)=>{
    let { theme } = param;
    return {
        '&:hover': {
            backgroundColor: green/* default */.A[700],
            color: theme.palette.common.white
        }
    };
});
const CategoryDropdown = (param)=>{
    let { categories, selected, onChange } = param;
    const handleChange = (event)=>{
        onChange(event.target.value);
    };
    return /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
        className: "flex justify-end",
        children: /*#__PURE__*/ (0,jsx_runtime.jsx)(StyledFormControl, {
            variant: "outlined",
            size: "small",
            sx: {
                minWidth: 120
            },
            children: /*#__PURE__*/ (0,jsx_runtime.jsxs)(StyledSelect, {
                id: "category-select",
                value: selected,
                onChange: handleChange,
                sx: {
                    '& .MuiOutlinedInput-input': {
                        textAlign: 'left'
                    }
                },
                children: [
                    /*#__PURE__*/ (0,jsx_runtime.jsx)(CustomMenuItem, {
                        value: "all",
                        children: "All"
                    }),
                    categories.map((cat)=>/*#__PURE__*/ (0,jsx_runtime.jsx)(CustomMenuItem, {
                            value: cat.slug,
                            children: cat.title
                        }, cat.slug))
                ]
            })
        })
    });
};
/* harmony default export */ const components_CategoryDropdown = (CategoryDropdown);

// EXTERNAL MODULE: ./src/app/[locale]/components/UI/ButtonUI.tsx
var ButtonUI = __webpack_require__(29463);
;// ./src/app/[locale]/about/projects/components/ProjectsGalleryClient.tsx
/* __next_internal_client_entry_do_not_use__ default auto */ 








const PAGE_SIZE = 3;
function Spinner() {
    return /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
        className: "flex justify-center items-center py-10",
        children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("svg", {
            className: "animate-spin h-8 w-8 text-green-600",
            xmlns: "http://www.w3.org/2000/svg",
            fill: "none",
            viewBox: "0 0 24 24",
            children: [
                /*#__PURE__*/ (0,jsx_runtime.jsx)("circle", {
                    className: "opacity-25",
                    cx: "12",
                    cy: "12",
                    r: "10",
                    stroke: "currentColor",
                    strokeWidth: "4"
                }),
                /*#__PURE__*/ (0,jsx_runtime.jsx)("path", {
                    className: "opacity-75",
                    fill: "currentColor",
                    d: "M4 12a8 8 0 018-8v8z"
                })
            ]
        })
    });
}
function ProjectsGalleryClient(param) {
    let { initialCategory, initialCategories, initialProjects } = param;
    var _data_;
    const locale = (0,index_react_client.useLocale)();
    const t = (0,index_react_client.useTranslations)();
    const [selectedCategory, setSelectedCategory] = (0,react.useState)(initialCategory);
    const getKey = (pageIndex, previousPageData)=>{
        if (previousPageData && previousPageData.length < PAGE_SIZE) return null;
        return "/api/projects?category=".concat(selectedCategory, "&skip=").concat(pageIndex * PAGE_SIZE, "&limit=").concat(PAGE_SIZE, "&locale=").concat(locale);
    };
    const fetcher = (url)=>fetch(url).then((res)=>res.json());
    const { data, error, size, setSize, isValidating } = useSWRInfinite(getKey, fetcher, {
        fallbackData: selectedCategory === initialCategory ? [
            initialProjects
        ] : undefined,
        revalidateOnFocus: false
    });
    (0,react.useEffect)(()=>{
        setSize(1);
    }, [
        selectedCategory,
        locale,
        setSize
    ]);
    const projects = data ? data.slice(0, size).flat() : [];
    const loadMore = (0,react.useCallback)(()=>{
        if (!isValidating) {
            setSize(size + 1);
        }
    }, [
        isValidating,
        setSize,
        size
    ]);
    if (error) {
        return /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
            className: "text-center text-red-600",
            children: "Error loading projects"
        });
    }
    const allLoaded = data && ((_data_ = data[data.length - 1]) === null || _data_ === void 0 ? void 0 : _data_.length) < PAGE_SIZE;
    return /*#__PURE__*/ (0,jsx_runtime.jsx)("section", {
        className: "projects-gallery section",
        children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "container",
            children: [
                /*#__PURE__*/ (0,jsx_runtime.jsxs)("header", {
                    className: "projects-gallery__header text-center mb-6",
                    children: [
                        /*#__PURE__*/ (0,jsx_runtime.jsx)("h3", {
                            className: "projects-gallery__subtitle text-2xl font-semibold",
                            children: t('ProjectsPage.gallery.subtitle')
                        }),
                        /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                            className: "divider w-16 h-1 bg-green-600 mx-auto mt-2"
                        }),
                        /*#__PURE__*/ (0,jsx_runtime.jsx)(components_CategoryDropdown, {
                            categories: initialCategories,
                            selected: selectedCategory,
                            onChange: (value)=>setSelectedCategory(value)
                        })
                    ]
                }),
                projects.length === 0 ? /*#__PURE__*/ (0,jsx_runtime.jsx)(Spinner, {}) : /*#__PURE__*/ (0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
                    children: [
                        /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                            className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
                            children: projects.map((project)=>/*#__PURE__*/ (0,jsx_runtime.jsx)((link_default()), {
                                    href: "/".concat(locale, "/about/projects/").concat(project.currentSlug),
                                    className: "text-sm block !underline",
                                    children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                                        className: "relative bg-white rounded-lg overflow-hidden shadow-md h-80 group transition-transform hover:scale-105 duration-300",
                                        children: [
                                            /*#__PURE__*/ (0,jsx_runtime.jsx)(api_image["default"], {
                                                src: (0,sanity/* urlFor */.d)(project.titleImage).url(),
                                                alt: project.title,
                                                width: 400,
                                                height: 320,
                                                className: "object-cover w-full h-full"
                                            }),
                                            /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                                                className: "absolute bottom-0 left-0 right-0 bg-green-600 bg-opacity-70 text-white p-5 text-center transform translate-y-full group-hover:translate-y-0 transition-transform duration-300",
                                                children: [
                                                    /*#__PURE__*/ (0,jsx_runtime.jsx)("h4", {
                                                        className: "text-lg font-bold mb-2",
                                                        children: project.title
                                                    }),
                                                    /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
                                                        className: "text-sm block !underline",
                                                        children: t('ProjectsPage.gallery.readMore')
                                                    })
                                                ]
                                            })
                                        ]
                                    })
                                }, project.currentSlug))
                        }),
                        /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                            className: "mt-12 text-center",
                            children: !allLoaded && /*#__PURE__*/ (0,jsx_runtime.jsx)(ButtonUI/* default */.A, {
                                onClick: loadMore,
                                disabled: isValidating,
                                className: "mobile__button",
                                children: isValidating ? t('ProjectsPage.gallery.loading') : t('ProjectsPage.gallery.showMoreButton')
                            })
                        })
                    ]
                })
            ]
        })
    });
}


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

/***/ 16902:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(95155);
/* harmony import */ var framer_motion__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(46423);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(12115);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(48173);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var next_image__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(5565);
/* harmony import */ var _UI_ButtonUI__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(29463);
/* __next_internal_client_entry_do_not_use__ default auto */ 





const Hero = (param)=>{
    let { title, description, backgroundImage = 'https://placehold.co/1920x1080', buttons = [], className, style, overlayOpacity = 0.5 } = param;
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("section", {
        className: "relative hero section ".concat(className || ''),
        style: style,
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                className: "absolute inset-0",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(next_image__WEBPACK_IMPORTED_MODULE_3__["default"], {
                        src: backgroundImage,
                        alt: "Hero Background",
                        layout: "fill",
                        objectFit: "cover",
                        priority: true
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                        className: "absolute inset-0 bg-black",
                        style: {
                            backgroundColor: "rgba(0, 0, 0, ".concat(overlayOpacity, ")")
                        }
                    })
                ]
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                className: "relative z-10 container",
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                    className: "hero__inner",
                    children: [
                        title && /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(framer_motion__WEBPACK_IMPORTED_MODULE_5__/* .motion */ .P.h1, {
                            initial: {
                                x: -100,
                                opacity: 0
                            },
                            animate: {
                                x: 0,
                                opacity: 1
                            },
                            transition: {
                                duration: 0.6,
                                delay: 0
                            },
                            className: "hero__title",
                            children: title
                        }),
                        description && /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(framer_motion__WEBPACK_IMPORTED_MODULE_5__/* .motion */ .P.p, {
                            initial: {
                                x: -100,
                                opacity: 0
                            },
                            animate: {
                                x: 0,
                                opacity: 1
                            },
                            transition: {
                                duration: 0.6,
                                delay: 0.2
                            },
                            className: "hero__description",
                            children: description
                        }),
                        buttons && buttons.length > 0 && /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(framer_motion__WEBPACK_IMPORTED_MODULE_5__/* .motion */ .P.div, {
                            initial: {
                                x: -100,
                                opacity: 0
                            },
                            animate: {
                                x: 0,
                                opacity: 1
                            },
                            transition: {
                                duration: 0.6,
                                delay: 0.4
                            },
                            children: buttons.map((btn, idx)=>btn.href ? /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)((next_link__WEBPACK_IMPORTED_MODULE_2___default()), {
                                    href: btn.href,
                                    passHref: true,
                                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_UI_ButtonUI__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A, {
                                        variant: btn.variant || 'primary',
                                        className: "mobile__button",
                                        children: btn.label
                                    })
                                }, idx) : /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_UI_ButtonUI__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A, {
                                    variant: btn.variant || 'primary',
                                    onClick: btn.onClick,
                                    className: "mobile__button",
                                    id: btn.id,
                                    children: btn.label
                                }, idx))
                        })
                    ]
                })
            })
        ]
    });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Hero);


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

/***/ 23324:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   d: () => (/* binding */ urlFor)
/* harmony export */ });
/* unused harmony export client */
/* harmony import */ var _sanity_client__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(52789);
/* harmony import */ var _sanity_image_url__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(59371);
/* harmony import */ var _sanity_image_url__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_sanity_image_url__WEBPACK_IMPORTED_MODULE_1__);


const client = (0,_sanity_client__WEBPACK_IMPORTED_MODULE_0__/* .createClient */ .UU)({
    projectId: 'q7pzdolh',
    dataset: 'production',
    useCdn: false,
    apiVersion: '2025-03-01'
});
const builder = _sanity_image_url__WEBPACK_IMPORTED_MODULE_1___default()(client);
function urlFor(source) {
    return builder.image(source);
}


/***/ }),

/***/ 68404:
/***/ ((module) => {

// extracted by mini-css-extract-plugin
module.exports = {"button":"Button_button___T1Ne","orange":"Button_orange__1qHV_"};

/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, [5771,6280,7970,3640,3948,9402,643,5059,8150,8441,1517,7358], () => (__webpack_exec__(66047)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ _N_E = __webpack_exports__;
/******/ }
]);