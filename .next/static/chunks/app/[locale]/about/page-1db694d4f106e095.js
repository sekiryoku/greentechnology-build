(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[8111],{

/***/ 94996:
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 56463));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 83401));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 78193));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 88379));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.t.bind(__webpack_require__, 48173, 23));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.t.bind(__webpack_require__, 87970, 23));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 30703));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 80873));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 29648));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 48544));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 16902));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 52929));
;
Promise.resolve(/* import() eager */).then(__webpack_require__.t.bind(__webpack_require__, 68404, 23));


/***/ }),

/***/ 30703:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(95155);
/* harmony import */ var next_intl__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(7266);
/* harmony import */ var next_intl__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_intl__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(12115);
/* harmony import */ var framer_motion__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(46423);
/* __next_internal_client_entry_do_not_use__ default auto */ 



const AchievementsSection = ()=>{
    const t = (0,next_intl__WEBPACK_IMPORTED_MODULE_2__.useTranslations)();
    const cards = [
        {
            id: 1,
            caption: t('AboutPage.achievements.card1.caption'),
            icon: '/assets/images/about-images/project-manager.svg',
            image: '/assets/images/about-images/180-projects.jpg'
        },
        {
            id: 2,
            caption: t('AboutPage.achievements.card2.caption'),
            icon: '/assets/images/about-images/electricity.svg',
            image: '/assets/images/about-images/gigawatt.jpg'
        },
        {
            id: 3,
            caption: t('AboutPage.achievements.card3.caption'),
            icon: '/assets/images/about-images/reward.svg',
            image: '/assets/images/example.png'
        }
    ];
    const overlayVariants = {
        initial: {
            opacity: 0.7
        },
        hover: {
            opacity: 0
        }
    };
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("section", {
        className: "achievements section",
        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
            className: "container",
            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                className: "achievements__inner",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                        className: "achievements__header",
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("h3", {
                                className: "achievements__subtitle",
                                children: t('AboutPage.achievements.subtitle')
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                className: "divider"
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                        className: "achievements__grid",
                        children: cards.map((card)=>/*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                className: "achievements__card",
                                style: {
                                    '--card-bg': "url(".concat(card.image, ")")
                                },
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(framer_motion__WEBPACK_IMPORTED_MODULE_3__/* .motion */ .P.div, {
                                    className: "achievements__card-overlay",
                                    variants: overlayVariants,
                                    transition: {
                                        duration: 0.3
                                    },
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("img", {
                                            src: card.icon,
                                            alt: "Icon ".concat(card.id),
                                            className: "achievements__icon"
                                        }),
                                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                            className: "achievements__caption",
                                            children: card.caption
                                        })
                                    ]
                                })
                            }, card.id))
                    })
                ]
            })
        })
    });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (AchievementsSection);


/***/ }),

/***/ 80873:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CompanyHistory)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(95155);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(12115);
/* harmony import */ var next_intl__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(7266);
/* harmony import */ var next_intl__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(next_intl__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var next_image__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(5565);
/* harmony import */ var framer_motion__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(7468);
/* harmony import */ var framer_motion__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(34420);
/* harmony import */ var framer_motion__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(23160);
/* harmony import */ var framer_motion__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(46423);
/* __next_internal_client_entry_do_not_use__ default auto */ 




function CompanyHistory() {
    const t = (0,next_intl__WEBPACK_IMPORTED_MODULE_3__.useTranslations)();
    // Пример данных
    const events = [
        {
            year: '2009',
            description: t('AboutPage.history.event2009'),
            image: '/assets/images/about-images/2009.jpg'
        },
        {
            year: '2013',
            description: t('AboutPage.history.event2013'),
            image: '/assets/images/about-images/2013.jpg'
        },
        {
            year: '2020',
            description: t('AboutPage.history.event2020'),
            image: '/assets/images/about-images/2020.jpg'
        },
        {
            year: '2023',
            description: t('AboutPage.history.event2023'),
            image: '/assets/images/about-images/2023.jpg'
        },
        {
            year: '2024',
            description: t('AboutPage.history.event2024'),
            image: '/assets/images/about-images/2024.jpg'
        }
    ];
    // Анимация карточек
    const cardVariants = {
        hidden: {
            opacity: 0,
            y: 50,
            scale: 0.95
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1
        }
    };
    // Ссылка на контейнер для useScroll
    const containerRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
    // Следим за прокруткой внутри контейнера
    const { scrollYProgress } = (0,framer_motion__WEBPACK_IMPORTED_MODULE_4__/* .useScroll */ .L)({
        target: containerRef,
        offset: [
            'start end',
            'end start'
        ]
    });
    // Храним максимальное достигнутое значение scrollYProgress
    const lineProgress = (0,framer_motion__WEBPACK_IMPORTED_MODULE_5__/* .useMotionValue */ .d)(0);
    (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{
        const unsubscribe = scrollYProgress.onChange((latest)=>{
            if (latest > lineProgress.get()) {
                lineProgress.set(latest);
            }
        });
        return ()=>unsubscribe();
    }, [
        scrollYProgress,
        lineProgress
    ]);
    // Превращаем lineProgress (0..1) в scaleY (0..1)
    const scaleY = (0,framer_motion__WEBPACK_IMPORTED_MODULE_6__/* .useTransform */ .G)(lineProgress, [
        0,
        1
    ], [
        0,
        1
    ]);
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("section", {
        className: "company-history section",
        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
            className: "company-history__container container",
            ref: containerRef,
            children: [
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("header", {
                    className: "company-history__header",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                            className: "company-history__subtitle",
                            children: t('AboutPage.history.subtitle')
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                            className: "divider"
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("h2", {
                            className: "company-history__title",
                            children: t('AboutPage.history.title')
                        })
                    ]
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                    className: "company-history__timeline",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(framer_motion__WEBPACK_IMPORTED_MODULE_7__/* .motion */ .P.div, {
                            className: "company-history__line",
                            style: {
                                scaleY,
                                transformOrigin: 'top'
                            }
                        }),
                        events.map((event, index)=>/*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(framer_motion__WEBPACK_IMPORTED_MODULE_7__/* .motion */ .P.div, {
                                className: "company-history__item",
                                variants: cardVariants,
                                initial: "hidden",
                                whileInView: "visible",
                                transition: {
                                    duration: 0.6,
                                    delay: index * 0.1,
                                    ease: 'easeOut'
                                },
                                viewport: {
                                    once: true,
                                    amount: 0.2
                                },
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                        className: "company-history__dot"
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                        className: "company-history__card",
                                        children: [
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                                className: "company-history__arrow"
                                            }),
                                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                                className: "company-history__card-content",
                                                children: [
                                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                                        className: "company-history__date",
                                                        children: event.year
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                                        className: "company-history__image-container",
                                                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(next_image__WEBPACK_IMPORTED_MODULE_2__["default"], {
                                                            src: event.image,
                                                            alt: "Event ".concat(event.year),
                                                            fill: true,
                                                            style: {
                                                                objectFit: 'cover'
                                                            },
                                                            className: "company-history__image"
                                                        })
                                                    }),
                                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                                                        className: "company-history__description",
                                                        children: event.description
                                                    })
                                                ]
                                            })
                                        ]
                                    })
                                ]
                            }, index))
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


/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, [5771,4797,6280,7970,3640,4412,7057,3980,8589,8441,1517,7358], () => (__webpack_exec__(94996)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ _N_E = __webpack_exports__;
/******/ }
]);