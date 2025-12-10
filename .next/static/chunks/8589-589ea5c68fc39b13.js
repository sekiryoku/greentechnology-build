(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[8589],{

/***/ 29648:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AnimatedSection)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(95155);
/* harmony import */ var framer_motion__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(46423);
/* __next_internal_client_entry_do_not_use__ default auto */ 

function AnimatedSection(param) {
    let { children, delay = 0 } = param;
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(framer_motion__WEBPACK_IMPORTED_MODULE_1__/* .motion */ .P.section, {
        initial: {
            opacity: 0,
            y: 50,
            scale: 0.95
        },
        whileInView: {
            opacity: 1,
            y: 0,
            scale: 1,
            rotate: 0
        },
        transition: {
            duration: 0.6,
            delay,
            ease: "easeOut" // Плавное завершение
        },
        viewport: {
            once: true,
            amount: 0.1 // Точка срабатывания анимации
        },
        style: {
            willChange: "transform, opacity"
        },
        children: children
    });
}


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

/***/ 52929:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(95155);
/* harmony import */ var next_intl__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(7266);
/* harmony import */ var next_intl__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(next_intl__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(12115);
/* harmony import */ var _Common_Form__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(48112);
/* harmony import */ var _UI_InputUI__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(80837);
/* harmony import */ var _UI_ButtonUI__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(29463);
/* harmony import */ var _PhoneInput__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(24902);
/* harmony import */ var _EmailInput__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(23946);
/* harmony import */ var react_toastify__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(14046);
/* harmony import */ var react_toastify_dist_ReactToastify_css__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(85716);
/* harmony import */ var react_toastify_dist_ReactToastify_css__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(react_toastify_dist_ReactToastify_css__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var _SuccessMessage__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(56236);
/* __next_internal_client_entry_do_not_use__ default auto */ 










const QuoteRequest = ()=>{
    const t = (0,next_intl__WEBPACK_IMPORTED_MODULE_10__.useTranslations)();
    const [name, setName] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)('');
    const [phone, setPhone] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)('+38'); // начальное значение для телефона
    const [email, setEmail] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)('');
    const [comment, setComment] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)('');
    const [website, setWebsite] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)('');
    const [phoneError, setPhoneError] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);
    const [isPhoneValid, setIsPhoneValid] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
    const [isLoading, setIsLoading] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
    const [isSuccessOpen, setIsSuccessOpen] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
    const handleSubmit = async (e)=>{
        e.preventDefault();
        if (!isPhoneValid) {
            setPhoneError(t('FormError.phoneError'));
            return;
        }
        // Проверка обязательных полей
        if (!name.trim() || !phone.trim() || !email.trim()) {
            react_toastify__WEBPACK_IMPORTED_MODULE_7__/* .toast */ .oR.error(t('FormError.requiredFields'));
            return;
        }
        const formData = {
            formType: "quoteRequest",
            name: name.trim(),
            phone: phone.trim(),
            email: email.trim(),
            comment: comment.trim(),
            website: website.trim()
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
                setName('');
                setPhone('+38');
                setEmail('');
                setComment('');
                setWebsite('');
                setIsPhoneValid(false);
                setPhoneError(null);
                setIsSuccessOpen(true);
            } else {
                react_toastify__WEBPACK_IMPORTED_MODULE_7__/* .toast */ .oR.error(t('FormError.requestError'));
            }
        } catch (error) {
            react_toastify__WEBPACK_IMPORTED_MODULE_7__/* .toast */ .oR.error(t('FormError.apiError'));
        } finally{
            setIsLoading(false);
        }
    };
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("section", {
                className: "quote-request section",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                        className: "container",
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                            className: "quote-request__inner",
                            children: [
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                    className: "quote-request__header",
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("h3", {
                                            className: "quote-request__subtitle",
                                            children: t('HomePage.quoteRequest.subtitle')
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                            className: "divider"
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                    className: "quote-request__content",
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                            className: "quote-request__cta",
                                            children: [
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("h2", {
                                                    className: "quote-request__title",
                                                    children: t('HomePage.quoteRequest.title')
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                                                    className: "quote-request__description",
                                                    children: t('HomePage.quoteRequest.description').split('\n').map((line, index)=>/*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, {
                                                            children: [
                                                                line,
                                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("br", {})
                                                            ]
                                                        }, index))
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_Common_Form__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A, {
                                            onSubmit: handleSubmit,
                                            className: "quote-request__form",
                                            children: [
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_UI_InputUI__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A, {
                                                    id: "name",
                                                    name: "name",
                                                    label: t('HomePage.quoteRequest.nameLabel'),
                                                    placeholder: t('HomePage.quoteRequest.namePlaceholder'),
                                                    required: true,
                                                    value: name,
                                                    onChange: (e)=>setName(e.target.value)
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_PhoneInput__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .A, {
                                                    id: "phone",
                                                    name: "phone",
                                                    type: "tel",
                                                    label: t('HomePage.quoteRequest.phoneLabel'),
                                                    placeholder: t('HomePage.quoteRequest.phonePlaceholder'),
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
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_EmailInput__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .A, {
                                                    id: "email",
                                                    name: "email",
                                                    type: "email",
                                                    label: t('HomePage.quoteRequest.emailLabel'),
                                                    placeholder: t('HomePage.quoteRequest.emailPlaceholder'),
                                                    required: true,
                                                    value: email,
                                                    onChange: (e)=>setEmail(e.target.value)
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_UI_InputUI__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A, {
                                                    id: "comment",
                                                    name: "comment",
                                                    as: "textarea",
                                                    label: t('HomePage.quoteRequest.commentLabel'),
                                                    placeholder: t('HomePage.quoteRequest.commentPlaceholder'),
                                                    value: comment,
                                                    onChange: (e)=>setComment(e.target.value)
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                                    style: {
                                                        display: 'none'
                                                    },
                                                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_UI_InputUI__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A, {
                                                        id: "website",
                                                        name: "website",
                                                        type: "text",
                                                        label: "Website",
                                                        placeholder: "",
                                                        value: website,
                                                        onChange: (e)=>setWebsite(e.target.value)
                                                    })
                                                }),
                                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_UI_ButtonUI__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A, {
                                                    variant: "orange",
                                                    type: "submit",
                                                    className: "quote-request__button mobile__button",
                                                    children: isLoading ? /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                                        className: "spinner"
                                                    }) : t('HomePage.quoteRequest.button')
                                                })
                                            ]
                                        })
                                    ]
                                })
                            ]
                        })
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(react_toastify__WEBPACK_IMPORTED_MODULE_7__/* .ToastContainer */ .N9, {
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
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_SuccessMessage__WEBPACK_IMPORTED_MODULE_9__/* ["default"] */ .A, {
                open: isSuccessOpen,
                onClose: ()=>setIsSuccessOpen(false)
            })
        ]
    });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (QuoteRequest);


/***/ }),

/***/ 56236:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(95155);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(12115);
/* harmony import */ var _barrel_optimize_names_Dialog_DialogActions_DialogContent_DialogTitle_mui_material__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(78416);
/* harmony import */ var _barrel_optimize_names_Dialog_DialogActions_DialogContent_DialogTitle_mui_material__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(36417);
/* harmony import */ var _barrel_optimize_names_Dialog_DialogActions_DialogContent_DialogTitle_mui_material__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(27753);
/* harmony import */ var _barrel_optimize_names_Dialog_DialogActions_DialogContent_DialogTitle_mui_material__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(26214);
/* harmony import */ var _locale_components_UI_ButtonUI__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(29463);
/* harmony import */ var next_intl__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(7266);
/* harmony import */ var next_intl__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(next_intl__WEBPACK_IMPORTED_MODULE_3__);





const SuccessMessage = (param)=>{
    let { open, onClose } = param;
    const t = (0,next_intl__WEBPACK_IMPORTED_MODULE_3__.useTranslations)('SuccessModal');
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_barrel_optimize_names_Dialog_DialogActions_DialogContent_DialogTitle_mui_material__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .A, {
        open: open,
        onClose: onClose,
        fullWidth: true,
        maxWidth: "sm",
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_barrel_optimize_names_Dialog_DialogActions_DialogContent_DialogTitle_mui_material__WEBPACK_IMPORTED_MODULE_5__/* ["default"] */ .A, {
                className: "text-center",
                children: t('successTitle') || "Дякуємо за вашу заявку!"
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_barrel_optimize_names_Dialog_DialogActions_DialogContent_DialogTitle_mui_material__WEBPACK_IMPORTED_MODULE_6__/* ["default"] */ .A, {
                className: "text-center",
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                    children: t('successMessage') || "Наш менеджер зв’яжеться з вами найближчим часом для уточнення деталей."
                })
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_barrel_optimize_names_Dialog_DialogActions_DialogContent_DialogTitle_mui_material__WEBPACK_IMPORTED_MODULE_7__/* ["default"] */ .A, {
                className: "m-auto",
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_locale_components_UI_ButtonUI__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A, {
                    className: "mobile__button",
                    variant: "primary",
                    onClick: onClose,
                    children: t('closeButton') || "Закрити"
                })
            })
        ]
    });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (SuccessMessage);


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

/***/ 68404:
/***/ ((module) => {

// extracted by mini-css-extract-plugin
module.exports = {"button":"Button_button___T1Ne","orange":"Button_orange__1qHV_"};

/***/ })

}]);