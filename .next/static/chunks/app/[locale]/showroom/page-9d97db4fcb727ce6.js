(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[3792],{

/***/ 42926:
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 8876));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 32651));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 22699));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 2697));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 1048));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 56669));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 41123));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 83401));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 78193));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 88379));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.t.bind(__webpack_require__, 87970, 23));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 29648));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 48544));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 22375));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 52929));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 5966));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 60943));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 52706));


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

/***/ 22375:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ FAQSection)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(95155);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(12115);
/* harmony import */ var _mui_material_Accordion__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(90662);
/* harmony import */ var _mui_material_AccordionSummary__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(28222);
/* harmony import */ var _mui_material_AccordionDetails__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(65330);
/* harmony import */ var _mui_icons_material_ExpandMore__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(51644);
/* harmony import */ var react_markdown__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(99150);
/* harmony import */ var remark_gfm__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(63976);
/* __next_internal_client_entry_do_not_use__ default auto */ 







function FAQSection(param) {
    let { title, items } = param;
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("section", {
        className: "faq-section section",
        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
            className: "container",
            children: [
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                    className: "faq-header",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("h3", {
                            className: "faq-subtitle",
                            children: title
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                            className: "divider"
                        })
                    ]
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                    children: items.map((item, index)=>/*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_mui_material_Accordion__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A, {
                            className: "faq-item",
                            disableGutters: true,
                            children: [
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_mui_material_AccordionSummary__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A, {
                                    expandIcon: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_mui_icons_material_ExpandMore__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A, {}),
                                    "aria-controls": "panel".concat(index, "-content"),
                                    id: "panel".concat(index, "-header"),
                                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                        className: "faq-question",
                                        children: item.question
                                    })
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_mui_material_AccordionDetails__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .A, {
                                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                        className: "faq-answer",
                                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(react_markdown__WEBPACK_IMPORTED_MODULE_6__/* .Markdown */ .oz, {
                                            remarkPlugins: [
                                                remark_gfm__WEBPACK_IMPORTED_MODULE_7__/* ["default"] */ .A
                                            ],
                                            components: {
                                                p: (param)=>{
                                                    let { node, ...props } = param;
                                                    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                                                        style: {
                                                            marginBottom: '1rem',
                                                            lineHeight: '1.6',
                                                            fontSize: '1rem'
                                                        },
                                                        ...props
                                                    });
                                                },
                                                ul: (param)=>{
                                                    let { node, ...props } = param;
                                                    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("ul", {
                                                        style: {
                                                            listStyle: 'disc',
                                                            paddingLeft: '1.5rem',
                                                            margin: '1rem 0'
                                                        },
                                                        ...props
                                                    });
                                                },
                                                li: (param)=>{
                                                    let { node, ...props } = param;
                                                    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                                        style: {
                                                            marginBottom: '0.5rem'
                                                        },
                                                        ...props
                                                    });
                                                }
                                            },
                                            children: item.answer
                                        })
                                    })
                                })
                            ]
                        }, index))
                })
            ]
        })
    });
}


/***/ }),

/***/ 47091:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(95155);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(12115);
/* harmony import */ var _barrel_optimize_names_FormControl_MenuItem_OutlinedInput_Select_mui_material__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(12111);
/* harmony import */ var _barrel_optimize_names_FormControl_MenuItem_OutlinedInput_Select_mui_material__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(31264);
/* harmony import */ var _barrel_optimize_names_FormControl_MenuItem_OutlinedInput_Select_mui_material__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(280);
/* harmony import */ var _barrel_optimize_names_FormControl_MenuItem_OutlinedInput_Select_mui_material__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(64448);
/* harmony import */ var _mui_icons_material_ExpandMore__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(51644);
/* harmony import */ var clsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(43463);
/* harmony import */ var _selectUI_module_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(74042);
/* harmony import */ var _selectUI_module_scss__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_selectUI_module_scss__WEBPACK_IMPORTED_MODULE_2__);
/* __next_internal_client_entry_do_not_use__ default auto */ 





const SelectUI = (param)=>{
    let { id, name, label, value, onChange, options, placeholder, required } = param;
    const [open, setOpen] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
    const handleOpen = ()=>setOpen(true);
    const handleClose = ()=>setOpen(false);
    // Используем кастомную иконку с поворотом (если требуется)
    const IconComponent = (props)=>/*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_mui_icons_material_ExpandMore__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A, {
            ...props,
            className: (0,clsx__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A)(props.className, {
                [(_selectUI_module_scss__WEBPACK_IMPORTED_MODULE_2___default().rotated)]: open
            })
        });
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
        className: (_selectUI_module_scss__WEBPACK_IMPORTED_MODULE_2___default().selectGroup),
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("label", {
                htmlFor: id,
                className: (_selectUI_module_scss__WEBPACK_IMPORTED_MODULE_2___default().selectLabel),
                children: label
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_barrel_optimize_names_FormControl_MenuItem_OutlinedInput_Select_mui_material__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .A, {
                fullWidth: true,
                variant: "outlined",
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_barrel_optimize_names_FormControl_MenuItem_OutlinedInput_Select_mui_material__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .A, {
                    id: id,
                    name: name,
                    value: value,
                    onChange: onChange,
                    onOpen: handleOpen,
                    onClose: handleClose,
                    IconComponent: IconComponent,
                    displayEmpty: true,
                    input: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_barrel_optimize_names_FormControl_MenuItem_OutlinedInput_Select_mui_material__WEBPACK_IMPORTED_MODULE_7__/* ["default"] */ .A, {
                        classes: {
                            root: (_selectUI_module_scss__WEBPACK_IMPORTED_MODULE_2___default().selectInput),
                            notchedOutline: (_selectUI_module_scss__WEBPACK_IMPORTED_MODULE_2___default().notchedOutline)
                        },
                        id: id
                    }),
                    required: required,
                    children: [
                        placeholder && /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_barrel_optimize_names_FormControl_MenuItem_OutlinedInput_Select_mui_material__WEBPACK_IMPORTED_MODULE_8__/* ["default"] */ .A, {
                            value: "",
                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("em", {
                                children: placeholder
                            })
                        }),
                        options.map((option)=>/*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_barrel_optimize_names_FormControl_MenuItem_OutlinedInput_Select_mui_material__WEBPACK_IMPORTED_MODULE_8__/* ["default"] */ .A, {
                                value: option.value,
                                children: option.label
                            }, option.value))
                    ]
                })
            })
        ]
    });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (SelectUI);


/***/ }),

/***/ 5966:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ HowItWorks)
});

// EXTERNAL MODULE: ./node_modules/next/dist/compiled/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(95155);
// EXTERNAL MODULE: ./node_modules/next/dist/compiled/react/index.js
var react = __webpack_require__(12115);
// EXTERNAL MODULE: ./node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs + 172 modules
var proxy = __webpack_require__(46423);
// EXTERNAL MODULE: ./node_modules/react-intersection-observer/dist/index.mjs
var dist = __webpack_require__(95083);
// EXTERNAL MODULE: ./node_modules/next-intl/dist/production/index.react-client.js
var index_react_client = __webpack_require__(7266);
// EXTERNAL MODULE: ./src/app/[locale]/showroom/components/VisitFormModal.tsx
var VisitFormModal = __webpack_require__(24171);
// EXTERNAL MODULE: ./src/app/[locale]/components/UI/ButtonUI.tsx
var ButtonUI = __webpack_require__(29463);
;// ./src/app/[locale]/showroom/components/ModalButton.tsx
/* __next_internal_client_entry_do_not_use__ default auto */ 



function ModalButton(param) {
    let { buttonText, buttonVariant = "primary", className = "" } = param;
    const [openModal, setOpenModal] = (0,react.useState)(false);
    const handleOpenModal = ()=>setOpenModal(true);
    const handleCloseModal = ()=>setOpenModal(false);
    return /*#__PURE__*/ (0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
        children: [
            /*#__PURE__*/ (0,jsx_runtime.jsx)(ButtonUI/* default */.A, {
                onClick: handleOpenModal,
                variant: buttonVariant,
                className: className,
                children: buttonText
            }),
            /*#__PURE__*/ (0,jsx_runtime.jsx)(VisitFormModal/* default */.A, {
                open: openModal,
                onClose: handleCloseModal
            })
        ]
    });
}

// EXTERNAL MODULE: ./node_modules/next/dist/api/image.js
var api_image = __webpack_require__(5565);
// EXTERNAL MODULE: ./src/app/[locale]/showroom/components/TypingText.module.scss
var TypingText_module = __webpack_require__(14652);
var TypingText_module_default = /*#__PURE__*/__webpack_require__.n(TypingText_module);
;// ./src/app/[locale]/showroom/components/HowItWorks.tsx
/* __next_internal_client_entry_do_not_use__ default auto */ 







const steps = [
    "howItWorks.step1",
    "howItWorks.step2",
    "howItWorks.step3",
    "howItWorks.step4"
];
const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.4
        }
    }
};
const stepVariants = {
    hidden: {
        opacity: 0,
        x: -50
    },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            type: "spring",
            stiffness: 50
        }
    }
};
function TypingText(param) {
    let { text } = param;
    return /*#__PURE__*/ (0,jsx_runtime.jsx)(proxy/* motion */.P.span, {
        className: (TypingText_module_default()).typingText,
        initial: {
            width: 0
        },
        animate: {
            width: "100%"
        },
        transition: {
            duration: 2,
            ease: "linear"
        },
        children: text
    });
}
function HowItWorks() {
    const t = (0,index_react_client.useTranslations)("ShowroomPage");
    const { ref, inView } = (0,dist/* useInView */.Wx)({
        threshold: 0.2,
        triggerOnce: true
    });
    return /*#__PURE__*/ (0,jsx_runtime.jsx)("section", {
        className: "showroom__how-it-works section",
        ref: ref,
        children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
            className: "container",
            children: [
                /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                    className: "showroom__how-it-works-header",
                    children: [
                        /*#__PURE__*/ (0,jsx_runtime.jsx)("h3", {
                            className: "showroom__how-it-works-subtitle",
                            children: t('howItWorks.subtitle')
                        }),
                        /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                            className: "divider"
                        })
                    ]
                }),
                /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                    className: "showroom__how-it-works-inner",
                    children: [
                        /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                            className: "showroom__how-it-works-image",
                            children: /*#__PURE__*/ (0,jsx_runtime.jsx)(api_image["default"], {
                                src: "/assets/images/showroom-images/Sunerise-showroom-9.jpg",
                                alt: "img",
                                layout: "responsive",
                                width: 513,
                                height: 356,
                                objectFit: "cover",
                                className: "showroom__how-it-works-image"
                            })
                        }),
                        /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                            className: "showroom__how-it-works-content",
                            children: [
                                /*#__PURE__*/ (0,jsx_runtime.jsx)("h2", {
                                    className: "showroom__how-it-works-title",
                                    children: t("howItWorks.title")
                                }),
                                /*#__PURE__*/ (0,jsx_runtime.jsx)(proxy/* motion */.P.ol, {
                                    className: "showroom__how-it-works-list",
                                    variants: containerVariants,
                                    initial: "hidden",
                                    animate: inView ? "visible" : "hidden",
                                    children: steps.map((stepKey, index)=>/*#__PURE__*/ (0,jsx_runtime.jsxs)(proxy/* motion */.P.li, {
                                            variants: stepVariants,
                                            children: [
                                                /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                                                    className: "step-number",
                                                    children: index + 1
                                                }),
                                                /*#__PURE__*/ (0,jsx_runtime.jsx)(TypingText, {
                                                    text: t(stepKey)
                                                })
                                            ]
                                        }, index))
                                }),
                                /*#__PURE__*/ (0,jsx_runtime.jsx)(ModalButton, {
                                    className: "showroom__how-it-works-button mobile__button",
                                    buttonText: t('howItWorks.button')
                                })
                            ]
                        })
                    ]
                })
            ]
        })
    });
}


/***/ }),

/***/ 60943:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ PhotoGallery)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(95155);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(12115);
/* harmony import */ var yet_another_react_lightbox__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(46660);
/* harmony import */ var yet_another_react_lightbox_styles_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(58561);
/* harmony import */ var yet_another_react_lightbox_styles_css__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(yet_another_react_lightbox_styles_css__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _PhotoGallery_module_scss__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(95470);
/* harmony import */ var _PhotoGallery_module_scss__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_PhotoGallery_module_scss__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var next_image__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(5565);
/* __next_internal_client_entry_do_not_use__ default auto */ 





const slides = [
    {
        src: '/assets/images/showroom-images/Sunerise-showroom-1.jpg'
    },
    {
        src: '/assets/images/showroom-images/Sunerise-showroom-2.jpg'
    },
    {
        src: '/assets/images/showroom-images/Sunerise-showroom-3.jpg'
    },
    {
        src: '/assets/images/showroom-images/Sunerise-showroom-4.jpg'
    },
    {
        src: '/assets/images/showroom-images/Sunerise-showroom-5.jpg'
    },
    {
        src: '/assets/images/showroom-images/Sunerise-showroom-6.jpg'
    },
    {
        src: '/assets/images/showroom-images/Sunerise-showroom-7.jpg'
    },
    {
        src: '/assets/images/showroom-images/Sunerise-showroom-8.jpg'
    },
    {
        src: '/assets/images/showroom-images/Sunerise-showroom-9.jpg'
    }
];
function PhotoGallery() {
    const [index, setIndex] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(-1);
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
        className: (_PhotoGallery_module_scss__WEBPACK_IMPORTED_MODULE_3___default().gallery),
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                className: (_PhotoGallery_module_scss__WEBPACK_IMPORTED_MODULE_3___default().galleryGrid),
                children: slides.map((slide, i)=>/*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                        className: i === 0 ? (_PhotoGallery_module_scss__WEBPACK_IMPORTED_MODULE_3___default().galleryItemLarge) : (_PhotoGallery_module_scss__WEBPACK_IMPORTED_MODULE_3___default().galleryItem),
                        onClick: ()=>setIndex(i),
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                className: (_PhotoGallery_module_scss__WEBPACK_IMPORTED_MODULE_3___default().imageWrapper),
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(next_image__WEBPACK_IMPORTED_MODULE_4__["default"], {
                                    src: slide.src,
                                    alt: "Фото ".concat(i + 1),
                                    fill: true,
                                    style: {
                                        objectFit: 'cover'
                                    }
                                })
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                className: (_PhotoGallery_module_scss__WEBPACK_IMPORTED_MODULE_3___default().magnifierOverlay),
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", {
                                    width: "24",
                                    height: "24",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
                                        d: "M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zM9.5 14C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z",
                                        fill: "#fff"
                                    })
                                })
                            })
                        ]
                    }, i))
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(yet_another_react_lightbox__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .Ay, {
                slides: slides,
                open: index >= 0,
                index: index,
                close: ()=>setIndex(-1)
            })
        ]
    });
}


/***/ }),

/***/ 52706:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ ShowroomHeroWithModal)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(95155);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(12115);
/* harmony import */ var _VisitFormModal__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(24171);
/* harmony import */ var next_intl__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(7266);
/* harmony import */ var next_intl__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(next_intl__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _locale_components_Common_Hero__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(16902);
// ShowroomHeroWithModal.tsx
/* __next_internal_client_entry_do_not_use__ default auto */ 




function ShowroomHeroWithModal() {
    const t = (0,next_intl__WEBPACK_IMPORTED_MODULE_4__.useTranslations)("ShowroomPage");
    const [openModal, setOpenModal] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
    const handleOpenModal = ()=>{
        setOpenModal(true);
    };
    const handleCloseModal = ()=>{
        setOpenModal(false);
    };
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_locale_components_Common_Hero__WEBPACK_IMPORTED_MODULE_3__["default"], {
                className: "showroom-hero common-hero",
                title: t('hero.title'),
                description: t('hero.description'),
                backgroundImage: "/assets/images/showroom-images/Sunerise-showroom-1.jpg",
                overlayOpacity: 0.7,
                buttons: [
                    {
                        label: t('hero.button'),
                        variant: 'primary',
                        onClick: handleOpenModal
                    }
                ]
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_VisitFormModal__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A, {
                open: openModal,
                onClose: handleCloseModal
            })
        ]
    });
}


/***/ }),

/***/ 24171:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(95155);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(12115);
/* harmony import */ var _barrel_optimize_names_Dialog_DialogActions_DialogContent_DialogTitle_mui_material__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(78416);
/* harmony import */ var _barrel_optimize_names_Dialog_DialogActions_DialogContent_DialogTitle_mui_material__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(36417);
/* harmony import */ var _barrel_optimize_names_Dialog_DialogActions_DialogContent_DialogTitle_mui_material__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(27753);
/* harmony import */ var _barrel_optimize_names_Dialog_DialogActions_DialogContent_DialogTitle_mui_material__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(26214);
/* harmony import */ var _mui_icons_material_Close__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(6327);
/* harmony import */ var react_toastify__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(14046);
/* harmony import */ var react_toastify_dist_ReactToastify_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(85716);
/* harmony import */ var react_toastify_dist_ReactToastify_css__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_toastify_dist_ReactToastify_css__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var next_intl__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(7266);
/* harmony import */ var next_intl__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(next_intl__WEBPACK_IMPORTED_MODULE_11__);
/* harmony import */ var _locale_components_UI_ButtonUI__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(29463);
/* harmony import */ var _locale_components_Common_Form__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(48112);
/* harmony import */ var _locale_components_UI_InputUI__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(80837);
/* harmony import */ var _locale_components_Common_PhoneInput__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(24902);
/* harmony import */ var _locale_components_Common_EmailInput__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(23946);
/* harmony import */ var _locale_components_UI_SelectUI__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(47091);
/* harmony import */ var _visit_form_modal_module_scss__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(79940);
/* harmony import */ var _visit_form_modal_module_scss__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(_visit_form_modal_module_scss__WEBPACK_IMPORTED_MODULE_10__);
/* __next_internal_client_entry_do_not_use__ default auto */ 













const VisitFormModal = (param)=>{
    let { open, onClose } = param;
    const t = (0,next_intl__WEBPACK_IMPORTED_MODULE_11__.useTranslations)('ShowroomPage');
    const m = (0,next_intl__WEBPACK_IMPORTED_MODULE_11__.useTranslations)('FormError');
    const [name, setName] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)('');
    const [phone, setPhone] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)('+38');
    const [email, setEmail] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)('');
    const [visitDate, setVisitDate] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)('');
    const [visitTime, setVisitTime] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)('');
    const [objectType, setObjectType] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)('');
    const [comments, setComments] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)('');
    const [phoneError, setPhoneError] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);
    const [isPhoneValid, setIsPhoneValid] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
    const [isLoading, setIsLoading] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
    const [submitted, setSubmitted] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
    const objectTypeOptions = [
        {
            value: t('VisitForm.objectTypeOptions.privateHouse') || 'Частный дом',
            label: t('VisitForm.objectTypeOptions.privateHouse') || 'Частный дом'
        },
        {
            value: t('VisitForm.objectTypeOptions.business') || 'Бизнес',
            label: t('VisitForm.objectTypeOptions.business') || 'Бизнес'
        },
        {
            value: t('VisitForm.objectTypeOptions.industrial') || 'Промышленный объект',
            label: t('VisitForm.objectTypeOptions.industrial') || 'Промышленный объект'
        },
        {
            value: t('VisitForm.objectTypeOptions.other') || 'Другое',
            label: t('VisitForm.objectTypeOptions.other') || 'Другое'
        }
    ];
    const handleSubmit = async (e)=>{
        e.preventDefault();
        if (!isPhoneValid) {
            setPhoneError(m('phoneError'));
            return;
        }
        if (!name.trim() || !phone.trim() || !visitDate.trim() || !visitTime.trim() || !objectType.trim()) {
            react_toastify__WEBPACK_IMPORTED_MODULE_2__/* .toast */ .oR.error(m('requiredFields'));
            return;
        }
        const formData = {
            formType: "visitForm",
            name: name.trim(),
            phone: phone.trim(),
            email: email.trim(),
            visitDate: visitDate.trim(),
            visitTime: visitTime.trim(),
            objectType: objectType.trim(),
            comments: comments.trim(),
            website: ""
        };
        setIsLoading(true);
        try {
            const response = await fetch('/api/send-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });
            if (response.ok) {
                setSubmitted(true);
            } else {
                await response.json();
                react_toastify__WEBPACK_IMPORTED_MODULE_2__/* .toast */ .oR.error(m('requestError'));
            }
        } catch (error) {
            react_toastify__WEBPACK_IMPORTED_MODULE_2__/* .toast */ .oR.error(m('apiError'));
        } finally{
            setIsLoading(false);
        }
    };
    const handleClose = ()=>{
        onClose(); // Закрываем модальное окно сразу
        setTimeout(()=>{
            setSubmitted(false); // Сбрасываем submitted с задержкой
            setName('');
            setPhone('+38');
            setEmail('');
            setVisitDate('');
            setVisitTime('');
            setObjectType('');
            setComments('');
            setPhoneError(null);
            setIsPhoneValid(false);
        }, 300); // Задержка 300 мс
    };
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_barrel_optimize_names_Dialog_DialogActions_DialogContent_DialogTitle_mui_material__WEBPACK_IMPORTED_MODULE_12__/* ["default"] */ .A, {
        open: open,
        onClose: handleClose,
        fullWidth: true,
        maxWidth: "sm",
        children: [
            submitted ? /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_barrel_optimize_names_Dialog_DialogActions_DialogContent_DialogTitle_mui_material__WEBPACK_IMPORTED_MODULE_13__/* ["default"] */ .A, {
                        className: "text-center",
                        children: t('VisitForm.successTitle') || "Дякуємо за вашу заявку!"
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_barrel_optimize_names_Dialog_DialogActions_DialogContent_DialogTitle_mui_material__WEBPACK_IMPORTED_MODULE_14__/* ["default"] */ .A, {
                        className: "text-center",
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                            children: t('VisitForm.successMessage') || "Наш менеджер зв’яжеться з вами найближчим часом для уточнення деталей вашого візиту."
                        })
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_barrel_optimize_names_Dialog_DialogActions_DialogContent_DialogTitle_mui_material__WEBPACK_IMPORTED_MODULE_15__/* ["default"] */ .A, {
                        className: "m-auto",
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_locale_components_UI_ButtonUI__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A, {
                            className: "mobile__button",
                            variant: "primary",
                            onClick: handleClose,
                            children: t('VisitForm.closeButton') || "Закрити"
                        })
                    })
                ]
            }) : /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_locale_components_Common_Form__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .A, {
                onSubmit: handleSubmit,
                className: (_visit_form_modal_module_scss__WEBPACK_IMPORTED_MODULE_10___default().visitForm),
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_barrel_optimize_names_Dialog_DialogActions_DialogContent_DialogTitle_mui_material__WEBPACK_IMPORTED_MODULE_13__/* ["default"] */ .A, {
                        sx: {
                            p: 0
                        },
                        className: (_visit_form_modal_module_scss__WEBPACK_IMPORTED_MODULE_10___default().dialogTitle),
                        children: [
                            t('VisitForm.title') || "Запишіться на візит до нашого шоу-руму",
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", {
                                onClick: handleClose,
                                className: (_visit_form_modal_module_scss__WEBPACK_IMPORTED_MODULE_10___default().closeButton),
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_mui_icons_material_Close__WEBPACK_IMPORTED_MODULE_16__/* ["default"] */ .A, {})
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_barrel_optimize_names_Dialog_DialogActions_DialogContent_DialogTitle_mui_material__WEBPACK_IMPORTED_MODULE_14__/* ["default"] */ .A, {
                        sx: {
                            p: 0
                        },
                        className: "space-y-4",
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                                children: t('VisitForm.description') || "Залиште свої контактні дані, і наш менеджер зв’яжеться з вами, щоб підтвердити дату та час візиту."
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_locale_components_UI_InputUI__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .A, {
                                id: "modal-name",
                                name: "name",
                                label: t('VisitForm.nameLabel') || "Ваш ПІБ",
                                placeholder: t('VisitForm.namePlaceholder') || "Введіть ваш ПІБ",
                                required: true,
                                value: name,
                                onChange: (e)=>setName(e.target.value)
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_locale_components_Common_PhoneInput__WEBPACK_IMPORTED_MODULE_7__/* ["default"] */ .A, {
                                id: "modal-phone",
                                name: "phone",
                                label: t('VisitForm.phoneLabel') || "Номер телефону",
                                placeholder: t('VisitForm.phonePlaceholder') || "Наприклад, +380 99 123 45 67",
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
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_locale_components_Common_EmailInput__WEBPACK_IMPORTED_MODULE_8__/* ["default"] */ .A, {
                                id: "modal-email",
                                name: "email",
                                label: t('VisitForm.emailLabel') || "Email",
                                placeholder: t('VisitForm.emailPlaceholder') || "Введіть вашу електронну адресу",
                                value: email,
                                required: true,
                                onChange: (e)=>setEmail(e.target.value)
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_locale_components_UI_InputUI__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .A, {
                                id: "visitDate",
                                name: "visitDate",
                                label: t('VisitForm.visitDateLabel') || "Бажана дата візиту",
                                placeholder: t('VisitForm.visitDatePlaceholder') || "Оберіть дату",
                                required: true,
                                type: "date",
                                value: visitDate,
                                onChange: (e)=>setVisitDate(e.target.value)
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_locale_components_UI_SelectUI__WEBPACK_IMPORTED_MODULE_9__/* ["default"] */ .A, {
                                id: "visitTime",
                                name: "visitTime",
                                label: t('VisitForm.visitTimeLabel') || "Час візиту",
                                value: visitTime,
                                onChange: (e)=>setVisitTime(e.target.value),
                                placeholder: t('VisitForm.visitTimePlaceholder') || "Оберіть зручний час",
                                required: true,
                                options: [
                                    {
                                        value: '10:00-12:00',
                                        label: '10:00–12:00'
                                    },
                                    {
                                        value: '12:00-14:00',
                                        label: '12:00–14:00'
                                    },
                                    {
                                        value: '14:00-16:00',
                                        label: '14:00–16:00'
                                    },
                                    {
                                        value: '16:00-18:00',
                                        label: '16:00–18:00'
                                    }
                                ]
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_locale_components_UI_SelectUI__WEBPACK_IMPORTED_MODULE_9__/* ["default"] */ .A, {
                                id: "objectType",
                                name: "objectType",
                                label: t('VisitForm.objectTypeLabel'),
                                value: objectType,
                                onChange: (e)=>setObjectType(e.target.value),
                                placeholder: t('VisitForm.objectTypePlaceholder'),
                                required: true,
                                options: objectTypeOptions
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_locale_components_UI_InputUI__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .A, {
                                id: "comments",
                                name: "comments",
                                as: "textarea",
                                label: t('VisitForm.commentsLabel') || "Коментарі або додаткова інформація",
                                placeholder: t('VisitForm.commentsPlaceholder') || "Напишіть ваші запитання чи побажання",
                                value: comments,
                                onChange: (e)=>setComments(e.target.value)
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                style: {
                                    display: 'none'
                                },
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_locale_components_UI_InputUI__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .A, {
                                    id: "website",
                                    name: "website",
                                    type: "text",
                                    label: "Website",
                                    placeholder: "",
                                    value: "",
                                    onChange: ()=>{}
                                })
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_barrel_optimize_names_Dialog_DialogActions_DialogContent_DialogTitle_mui_material__WEBPACK_IMPORTED_MODULE_15__/* ["default"] */ .A, {
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_locale_components_UI_ButtonUI__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A, {
                            variant: "orange",
                            type: "submit",
                            className: (_visit_form_modal_module_scss__WEBPACK_IMPORTED_MODULE_10___default().visitForm__button),
                            children: isLoading ? /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                className: "spinner"
                            }) : t('VisitForm.submitButton') || "Надіслати заявку"
                        })
                    })
                ]
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(react_toastify__WEBPACK_IMPORTED_MODULE_2__/* .ToastContainer */ .N9, {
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
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (VisitFormModal);


/***/ }),

/***/ 74042:
/***/ ((module) => {

// extracted by mini-css-extract-plugin
module.exports = {"selectGroup":"selectUI_selectGroup__IZCmK","selectLabel":"selectUI_selectLabel__3XVpu","selectInput":"selectUI_selectInput__tsc1s","notchedOutline":"selectUI_notchedOutline__KPZI9","rotated":"selectUI_rotated__dIG26"};

/***/ }),

/***/ 95470:
/***/ ((module) => {

// extracted by mini-css-extract-plugin
module.exports = {"gallery":"PhotoGallery_gallery__5VLBo","galleryGrid":"PhotoGallery_galleryGrid__QWf2s","galleryItemLarge":"PhotoGallery_galleryItemLarge__Aofrn","galleryItem":"PhotoGallery_galleryItem__kN_h2","imageWrapper":"PhotoGallery_imageWrapper__5QGXR","magnifierOverlay":"PhotoGallery_magnifierOverlay__dnl0s"};

/***/ }),

/***/ 14652:
/***/ ((module) => {

// extracted by mini-css-extract-plugin
module.exports = {"typingText":"TypingText_typingText__IzpIf"};

/***/ }),

/***/ 79940:
/***/ ((module) => {

// extracted by mini-css-extract-plugin
module.exports = {"visitForm":"visit-form-modal_visitForm__bFwpz","visitForm__button":"visit-form-modal_visitForm__button__qqg6p","dialogTitle":"visit-form-modal_dialogTitle__ugrpz","closeButton":"visit-form-modal_closeButton__rTcTS","dialogWrapper":"visit-form-modal_dialogWrapper__V96eT"};

/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, [5771,4797,5781,7036,6280,7970,3640,4412,7057,3948,2305,5059,8150,5904,8589,8441,1517,7358], () => (__webpack_exec__(42926)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ _N_E = __webpack_exports__;
/******/ }
]);