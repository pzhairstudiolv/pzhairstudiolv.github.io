(function (C, A, L) {
    let p = function (a, ar) { a.q.push(ar); };
    let d = C.document;
    C.Cal = C.Cal || function () {
        let cal = C.Cal;
        let ar = arguments;
        if (!cal.loaded) {
            cal.ns = {};
            cal.q = cal.q || [];
            d.head.appendChild(d.createElement("script")).src = A;
            cal.loaded = true;
        }
        if (ar[0] === L) {
            const api = function () { p(api, arguments); };
            const namespace = ar[1];
            api.q = api.q || [];
            if (typeof namespace === "string") {
                cal.ns[namespace] = cal.ns[namespace] || api;
                p(cal.ns[namespace], ar);
                p(cal, ["initNamespace", namespace]);
            } else {
                p(cal, ar);
            }
            return;
        }
        p(cal, ar);
    };
})(window, "https://app.cal.com/embed/embed.js", "init");

Cal("init", "pzhairstudio", { origin: "https://app.cal.com" });
Cal.config = Cal.config || {};
Cal.config.forwardQueryParams = true;

Cal.ns["pzhairstudio"]("inline", {
    elementOrSelector: "#my-cal-inline-pzhairstudio",
    config: {
        "layout": "month_view",
        "useSlotsViewOnSmallScreen": "true",
        "theme": "dark",
        "timezone": "America/Los_Angeles"
    },
    calLink: "pzhairstudio?timezone=America/Los_Angeles"
});

Cal.ns["pzhairstudio"]("ui", {
    "theme": "dark",
    "cssVarsPerTheme": {
        "dark": { "cal-brand": "#c5a059" }
    },
    "hideEventTypeDetails": false,
    "layout": "month_view",
    "timezone": "America/Los_Angeles"
});