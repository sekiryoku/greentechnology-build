(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[5989],{

/***/ 5883:
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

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
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 16902));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 52929));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.t.bind(__webpack_require__, 68404, 23));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 20452));


/***/ }),

/***/ 6327:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _utils_createSvgIcon_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(12983);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(95155);
/* __next_internal_client_entry_do_not_use__ default auto */ 

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,_utils_createSvgIcon_js__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A)(/*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
    d: "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
}), 'Close'));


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

/***/ 20452:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ components_PartnerModalOpener)
});

// EXTERNAL MODULE: ./node_modules/next/dist/compiled/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(95155);
// EXTERNAL MODULE: ./node_modules/next/dist/compiled/react/index.js
var react = __webpack_require__(12115);
// EXTERNAL MODULE: ./node_modules/@mui/material/Dialog/Dialog.js + 1 modules
var Dialog = __webpack_require__(78416);
// EXTERNAL MODULE: ./node_modules/@mui/material/DialogTitle/DialogTitle.js
var DialogTitle = __webpack_require__(36417);
// EXTERNAL MODULE: ./node_modules/@mui/material/DialogContent/DialogContent.js + 1 modules
var DialogContent = __webpack_require__(27753);
// EXTERNAL MODULE: ./node_modules/@mui/material/DialogActions/DialogActions.js + 1 modules
var DialogActions = __webpack_require__(26214);
// EXTERNAL MODULE: ./node_modules/@mui/icons-material/esm/Close.js
var Close = __webpack_require__(6327);
// EXTERNAL MODULE: ./node_modules/react-toastify/dist/index.mjs
var dist = __webpack_require__(14046);
// EXTERNAL MODULE: ./node_modules/react-toastify/dist/ReactToastify.css
var ReactToastify = __webpack_require__(85716);
// EXTERNAL MODULE: ./node_modules/next-intl/dist/production/index.react-client.js
var index_react_client = __webpack_require__(7266);
// EXTERNAL MODULE: ./src/app/[locale]/components/UI/ButtonUI.tsx
var ButtonUI = __webpack_require__(29463);
// EXTERNAL MODULE: ./src/app/[locale]/components/Common/Form.tsx
var Form = __webpack_require__(48112);
// EXTERNAL MODULE: ./src/app/[locale]/components/UI/InputUI.tsx
var InputUI = __webpack_require__(80837);
// EXTERNAL MODULE: ./src/app/[locale]/components/Common/PhoneInput.tsx
var PhoneInput = __webpack_require__(24902);
// EXTERNAL MODULE: ./src/app/[locale]/components/Common/EmailInput.tsx
var EmailInput = __webpack_require__(23946);
// EXTERNAL MODULE: ./src/app/[locale]/components/UI/SelectUI.tsx
var SelectUI = __webpack_require__(47091);
// EXTERNAL MODULE: ./src/app/[locale]/partners/components/partners-form-modal.module.scss
var partners_form_modal_module = __webpack_require__(69171);
var partners_form_modal_module_default = /*#__PURE__*/__webpack_require__.n(partners_form_modal_module);
;// ./src/app/[locale]/partners/components/PartnerFormModal.tsx
/* __next_internal_client_entry_do_not_use__ default auto */ 













const PartnerFormModal = (param)=>{
    let { open, onClose } = param;
    const t = (0,index_react_client.useTranslations)('PartnersForm');
    const m = (0,index_react_client.useTranslations)('FormError');
    // Поля формы
    const [name, setName] = (0,react.useState)('');
    const [company, setCompany] = (0,react.useState)('');
    const [phone, setPhone] = (0,react.useState)('+38');
    const [email, setEmail] = (0,react.useState)('');
    const [partnershipType, setPartnershipType] = (0,react.useState)('');
    const [comments, setComments] = (0,react.useState)('');
    const [phoneError, setPhoneError] = (0,react.useState)(null);
    const [isPhoneValid, setIsPhoneValid] = (0,react.useState)(false);
    const [isLoading, setIsLoading] = (0,react.useState)(false);
    const [submitted, setSubmitted] = (0,react.useState)(false);
    // Опции для селекта партнерства – значение и отображаемый текст – полное название
    const partnershipOptions = [
        {
            value: t('partnershipTypeOptions.supplier') || "Постачальник",
            label: t('partnershipTypeOptions.supplier') || "Постачальник"
        },
        {
            value: t('partnershipTypeOptions.dealer') || "Дилер",
            label: t('partnershipTypeOptions.dealer') || "Дилер"
        },
        {
            value: t('partnershipTypeOptions.project') || "Партнер в проектуванні",
            label: t('partnershipTypeOptions.project') || "Партнер в проектуванні"
        },
        {
            value: t('partnershipTypeOptions.installation') || "Партнер в монтажі",
            label: t('partnershipTypeOptions.installation') || "Партнер в монтажі"
        },
        {
            value: t('partnershipTypeOptions.investment') || "Інвестиційний партнер",
            label: t('partnershipTypeOptions.investment') || "Інвестиційний партнер"
        },
        {
            value: t('partnershipTypeOptions.another') || "Інше",
            label: t('partnershipTypeOptions.another') || "Інше"
        }
    ];
    const handleSubmit = async (e)=>{
        e.preventDefault();
        if (!isPhoneValid) {
            setPhoneError(m('phoneError'));
            return;
        }
        if (!name.trim() || !company.trim() || !phone.trim() || !email.trim() || !partnershipType.trim()) {
            dist/* toast */.oR.error(m('requiredFields'));
            return;
        }
        // Формируем данные – теперь в поле partnershipType придёт полное название
        const formData = {
            formType: "partnerForm",
            name: name.trim(),
            phone: phone.trim(),
            email: email.trim(),
            company: company.trim(),
            partnershipType: partnershipType.trim(),
            comment: comments.trim(),
            website: "" // Honeypot-поле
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
                const res = await response.json();
                dist/* toast */.oR.error(res.message || m('requestError'));
            }
        } catch (error) {
            dist/* toast */.oR.error(m('apiError'));
        } finally{
            setIsLoading(false);
        }
    };
    const handleClose = ()=>{
        onClose();
        setTimeout(()=>{
            setSubmitted(false);
            setName('');
            setCompany('');
            setPhone('+38');
            setEmail('');
            setPartnershipType('');
            setComments('');
            setPhoneError(null);
            setIsPhoneValid(false);
        }, 300);
    };
    return /*#__PURE__*/ (0,jsx_runtime.jsxs)(Dialog/* default */.A, {
        open: open,
        onClose: handleClose,
        fullWidth: true,
        maxWidth: "sm",
        children: [
            submitted ? /*#__PURE__*/ (0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
                children: [
                    /*#__PURE__*/ (0,jsx_runtime.jsx)(DialogTitle/* default */.A, {
                        className: "text-center",
                        children: t('successTitle') || "Дякуємо за вашу заявку!"
                    }),
                    /*#__PURE__*/ (0,jsx_runtime.jsx)(DialogContent/* default */.A, {
                        className: "text-center",
                        children: /*#__PURE__*/ (0,jsx_runtime.jsx)("p", {
                            children: t('successMessage') || "Вашу заявку успішно отримано. Наш менеджер зв’яжеться з вами найближчим часом."
                        })
                    }),
                    /*#__PURE__*/ (0,jsx_runtime.jsx)(DialogActions/* default */.A, {
                        className: "mx-auto",
                        children: /*#__PURE__*/ (0,jsx_runtime.jsx)(ButtonUI/* default */.A, {
                            variant: "primary",
                            onClick: handleClose,
                            children: t('closeButton') || "Закрити"
                        })
                    })
                ]
            }) : /*#__PURE__*/ (0,jsx_runtime.jsxs)(Form/* default */.A, {
                onSubmit: handleSubmit,
                className: (partners_form_modal_module_default()).partnerForm,
                children: [
                    /*#__PURE__*/ (0,jsx_runtime.jsxs)(DialogTitle/* default */.A, {
                        sx: {
                            p: 0
                        },
                        className: (partners_form_modal_module_default()).dialogTitle,
                        children: [
                            t('title') || "Хочете стати нашим партнером? Залиште заявку!",
                            /*#__PURE__*/ (0,jsx_runtime.jsx)("button", {
                                onClick: handleClose,
                                className: (partners_form_modal_module_default()).closeButton,
                                children: /*#__PURE__*/ (0,jsx_runtime.jsx)(Close/* default */.A, {})
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,jsx_runtime.jsxs)(DialogContent/* default */.A, {
                        sx: {
                            p: 0
                        },
                        className: "space-y-4",
                        children: [
                            /*#__PURE__*/ (0,jsx_runtime.jsx)(InputUI/* default */.A, {
                                id: "partner-name",
                                name: "name",
                                label: t('nameLabel') || "Ім'я",
                                placeholder: t('namePlaceholder') || "Введіть ваше ім'я",
                                required: true,
                                value: name,
                                onChange: (e)=>setName(e.target.value)
                            }),
                            /*#__PURE__*/ (0,jsx_runtime.jsx)(InputUI/* default */.A, {
                                id: "partner-company",
                                name: "company",
                                label: t('companyLabel') || "Назва компанії",
                                placeholder: t('companyPlaceholder') || "Введіть назву компанії",
                                required: true,
                                value: company,
                                onChange: (e)=>setCompany(e.target.value)
                            }),
                            /*#__PURE__*/ (0,jsx_runtime.jsx)(PhoneInput/* default */.A, {
                                id: "partner-phone",
                                name: "phone",
                                label: t('phoneLabel') || "Телефон",
                                placeholder: t('phonePlaceholder') || "Наприклад, +380 99 123 45 67",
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
                                id: "partner-email",
                                name: "email",
                                label: t('emailLabel') || "Email",
                                placeholder: t('emailPlaceholder') || "Введіть вашу електронну адресу",
                                required: true,
                                value: email,
                                onChange: (e)=>setEmail(e.target.value)
                            }),
                            /*#__PURE__*/ (0,jsx_runtime.jsx)(SelectUI/* default */.A, {
                                id: "partner-partnershipType",
                                name: "partnershipType",
                                label: t('partnershipTypeLabel') || "Тип партнерства",
                                value: partnershipType,
                                onChange: (e)=>setPartnershipType(e.target.value),
                                placeholder: t('partnershipTypePlaceholder') || "Оберіть тип партнерства",
                                required: true,
                                options: partnershipOptions
                            }),
                            /*#__PURE__*/ (0,jsx_runtime.jsx)(InputUI/* default */.A, {
                                id: "partner-comments",
                                name: "comments",
                                as: "textarea",
                                label: t('commentsLabel') || "Коментарі",
                                placeholder: t('commentsPlaceholder') || "Напишіть ваші запитання чи побажання",
                                value: comments,
                                onChange: (e)=>setComments(e.target.value)
                            }),
                            /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                                style: {
                                    display: 'none'
                                },
                                children: /*#__PURE__*/ (0,jsx_runtime.jsx)(InputUI/* default */.A, {
                                    id: "partner-website",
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
                    /*#__PURE__*/ (0,jsx_runtime.jsx)(DialogActions/* default */.A, {
                        children: /*#__PURE__*/ (0,jsx_runtime.jsx)(ButtonUI/* default */.A, {
                            variant: "orange",
                            type: "submit",
                            className: (partners_form_modal_module_default()).partnerForm__button,
                            children: isLoading ? /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                                className: "spinner"
                            }) : t('submitButton') || "Надіслати заявку"
                        })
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
/* harmony default export */ const components_PartnerFormModal = (PartnerFormModal);

;// ./src/app/[locale]/partners/components/PartnerModalOpener.tsx
/* __next_internal_client_entry_do_not_use__ default auto */ 


const PartnerModalOpener = ()=>{
    const [open, setOpen] = (0,react.useState)(false);
    (0,react.useEffect)(()=>{
        const openModal = ()=>setOpen(true);
        const heroBtn = document.getElementById('open-partner-modal-hero');
        const howtoBtn = document.getElementById('open-partner-modal-howto');
        heroBtn === null || heroBtn === void 0 ? void 0 : heroBtn.addEventListener('click', openModal);
        howtoBtn === null || howtoBtn === void 0 ? void 0 : howtoBtn.addEventListener('click', openModal);
        return ()=>{
            heroBtn === null || heroBtn === void 0 ? void 0 : heroBtn.removeEventListener('click', openModal);
            howtoBtn === null || howtoBtn === void 0 ? void 0 : howtoBtn.removeEventListener('click', openModal);
        };
    }, []);
    return /*#__PURE__*/ (0,jsx_runtime.jsx)(components_PartnerFormModal, {
        open: open,
        onClose: ()=>setOpen(false)
    });
};
/* harmony default export */ const components_PartnerModalOpener = (PartnerModalOpener);


/***/ }),

/***/ 74042:
/***/ ((module) => {

// extracted by mini-css-extract-plugin
module.exports = {"selectGroup":"selectUI_selectGroup__IZCmK","selectLabel":"selectUI_selectLabel__3XVpu","selectInput":"selectUI_selectInput__tsc1s","notchedOutline":"selectUI_notchedOutline__KPZI9","rotated":"selectUI_rotated__dIG26"};

/***/ }),

/***/ 69171:
/***/ ((module) => {

// extracted by mini-css-extract-plugin
module.exports = {"partnerForm":"partners-form-modal_partnerForm__sDTW7","partnerForm__button":"partners-form-modal_partnerForm__button__iunXI","dialogTitle":"partners-form-modal_dialogTitle__BffdF","closeButton":"partners-form-modal_closeButton__F8mdX","dialogWrapper":"partners-form-modal_dialogWrapper__K8zqT"};

/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, [5771,4797,5781,6304,6280,7970,3640,4412,7057,3948,2305,5059,8150,8589,8441,1517,7358], () => (__webpack_exec__(5883)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ _N_E = __webpack_exports__;
/******/ }
]);