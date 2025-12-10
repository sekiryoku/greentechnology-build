"use strict";
(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[8306],{

/***/ 28306:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ NewsListPaginated)
});

// EXTERNAL MODULE: ./node_modules/next/dist/compiled/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(95155);
// EXTERNAL MODULE: ./node_modules/next/dist/compiled/react/index.js
var react = __webpack_require__(12115);
// EXTERNAL MODULE: ./node_modules/next/dist/client/app-dir/link.js
var app_dir_link = __webpack_require__(48173);
var link_default = /*#__PURE__*/__webpack_require__.n(app_dir_link);
// EXTERNAL MODULE: ./node_modules/next-intl/dist/production/index.react-client.js
var index_react_client = __webpack_require__(7266);
;// ./src/app/[locale]/components/Common/NewsCard.tsx
// components/NewsCard.tsx



function NewsCard(param) {
    let { item } = param;
    const locale = (0,index_react_client.useLocale)();
    const t = (0,index_react_client.useTranslations)('HomePage');
    // Форматирование даты публикации
    const formattedDate = item.pubDate ? new Date(item.pubDate).toLocaleDateString(locale) : '';
    return /*#__PURE__*/ (0,jsx_runtime.jsxs)("article", {
        className: "news-card",
        children: [
            item.image && /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                className: "news-card__image",
                children: /*#__PURE__*/ (0,jsx_runtime.jsx)("img", {
                    src: item.image,
                    alt: item.title
                })
            }),
            /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                className: "news-card__body",
                children: [
                    formattedDate && /*#__PURE__*/ (0,jsx_runtime.jsx)("p", {
                        className: "news-card__date",
                        children: formattedDate
                    }),
                    /*#__PURE__*/ (0,jsx_runtime.jsx)("h3", {
                        className: "news-card__title",
                        children: item.title
                    }),
                    /*#__PURE__*/ (0,jsx_runtime.jsx)("p", {
                        className: "news-card__description",
                        children: item.description
                    }),
                    /*#__PURE__*/ (0,jsx_runtime.jsxs)((link_default()), {
                        href: item.link,
                        className: "news-card__link",
                        children: [
                            t('news.cta'),
                            " →"
                        ]
                    })
                ]
            })
        ]
    });
}

// EXTERNAL MODULE: ./node_modules/swr/dist/index/index.mjs
var index = __webpack_require__(69402);
;// ./src/app/hooks/useNews.ts
// hooks/useNews.ts

const fetcher = (url)=>fetch(url).then((res)=>res.json());
function useNews(page) {
    const { data, error } = (0,index/* default */.Ay)("/api/news?page=".concat(page), fetcher);
    return {
        news: (data === null || data === void 0 ? void 0 : data.news) || [],
        totalPages: (data === null || data === void 0 ? void 0 : data.totalPages) || 0,
        isLoading: !error && !data,
        isError: error
    };
}

// EXTERNAL MODULE: ./src/app/[locale]/news/components/NewsListSkeleton.tsx
var NewsListSkeleton = __webpack_require__(29250);
;// ./src/app/[locale]/news/components/NewsListPaginated.tsx
// components/NewsListPaginated.tsx
/* __next_internal_client_entry_do_not_use__ default auto */ 




function NewsListPaginated() {
    const [currentPage, setCurrentPage] = (0,react.useState)(1);
    const { news, totalPages, isLoading } = useNews(currentPage);
    (0,react.useEffect)(()=>{
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }, [
        currentPage
    ]);
    if (isLoading) {
        return /*#__PURE__*/ (0,jsx_runtime.jsx)(NewsListSkeleton/* default */.A, {});
    }
    return /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
        className: "mx-auto py-8",
        children: [
            /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8",
                children: news.map((item)=>/*#__PURE__*/ (0,jsx_runtime.jsx)(NewsCard, {
                        item: item
                    }, item.id))
            }),
            totalPages > 1 && /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                className: "flex justify-center mt-8 space-x-2",
                children: [
                    /*#__PURE__*/ (0,jsx_runtime.jsx)("button", {
                        onClick: ()=>setCurrentPage((prev)=>Math.max(prev - 1, 1)),
                        disabled: currentPage === 1,
                        className: "p-2 bg-gray-200 rounded disabled:opacity-50",
                        children: "←"
                    }),
                    Array.from({
                        length: totalPages
                    }, (_, i)=>i + 1).map((page)=>/*#__PURE__*/ (0,jsx_runtime.jsx)("button", {
                            onClick: ()=>setCurrentPage(page),
                            className: "p-2 rounded ".concat(currentPage === page ? "bg-emerald-500 text-white" : "bg-gray-200 text-gray-700"),
                            children: page
                        }, page)),
                    /*#__PURE__*/ (0,jsx_runtime.jsx)("button", {
                        onClick: ()=>setCurrentPage((prev)=>Math.min(prev + 1, totalPages)),
                        disabled: currentPage === totalPages,
                        className: "p-2 bg-gray-200 rounded disabled:opacity-50",
                        children: "→"
                    })
                ]
            })
        ]
    });
}


/***/ })

}]);