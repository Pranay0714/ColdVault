(()=>{"use strict";module.exports=["[project]/app/facility-preview.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>FacilityPreview
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$thermometer$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Thermometer$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/thermometer.mjs [app-ssr] (ecmascript) <export default as Thermometer>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$model$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/model.mjs [app-ssr] (ecmascript)");
'use client';
;
;
;
;
const kg = new Intl.NumberFormat('en-IN');
const chambers = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$model$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["seed"].chambers.map((chamber)=>({
        ...chamber,
        occupied: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$model$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["load"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$model$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["seed"], chamber.id)
    }));
const totalFree = chambers.reduce((sum, chamber)=>sum + chamber.capacity - chamber.occupied, 0);
function FacilityPreview() {
    const [selected, setSelected] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(chambers[0]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "floorPreview",
        id: "facility",
        "aria-labelledby": "floor-title",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "floorHeading",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "floor-title",
                        children: "Storage floor"
                    }, void 0, false, {
                        fileName: "[project]/app/facility-preview.js",
                        lineNumber: 14,
                        columnNumber: 35
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "Sample data"
                    }, void 0, false, {
                        fileName: "[project]/app/facility-preview.js",
                        lineNumber: 14,
                        columnNumber: 74
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/facility-preview.js",
                lineNumber: 14,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "floorSummary",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: [
                                    kg.format(totalFree),
                                    " kg"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/facility-preview.js",
                                lineNumber: 15,
                                columnNumber: 40
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "available across the facility"
                            }, void 0, false, {
                                fileName: "[project]/app/facility-preview.js",
                                lineNumber: 15,
                                columnNumber: 82
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/facility-preview.js",
                        lineNumber: 15,
                        columnNumber: 35
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            chambers.length,
                            " chambers"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/facility-preview.js",
                        lineNumber: 15,
                        columnNumber: 130
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/facility-preview.js",
                lineNumber: 15,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "floorGrid",
                "aria-label": "Select a chamber",
                children: chambers.map((chamber)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "floorRoom",
                        type: "button",
                        onClick: ()=>setSelected(chamber),
                        "aria-pressed": selected.id === chamber.id,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "roomName",
                                children: chamber.name
                            }, void 0, false, {
                                fileName: "[project]/app/facility-preview.js",
                                lineNumber: 18,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "roomTemp",
                                children: [
                                    chamber.temp,
                                    " °C"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/facility-preview.js",
                                lineNumber: 18,
                                columnNumber: 57
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("progress", {
                                value: chamber.occupied,
                                max: chamber.capacity,
                                "aria-label": chamber.name + ' occupied capacity'
                            }, void 0, false, {
                                fileName: "[project]/app/facility-preview.js",
                                lineNumber: 19,
                                columnNumber: 9
                            }, this)
                        ]
                    }, chamber.id, true, {
                        fileName: "[project]/app/facility-preview.js",
                        lineNumber: 17,
                        columnNumber: 30
                    }, this))
            }, void 0, false, {
                fileName: "[project]/app/facility-preview.js",
                lineNumber: 16,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "roomDetails",
                "aria-live": "polite",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$thermometer$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Thermometer$3e$__["Thermometer"], {
                                size: 17,
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/app/facility-preview.js",
                                lineNumber: 23,
                                columnNumber: 12
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: selected.name
                            }, void 0, false, {
                                fileName: "[project]/app/facility-preview.js",
                                lineNumber: 23,
                                columnNumber: 55
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    selected.temp,
                                    " °C setpoint"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/facility-preview.js",
                                lineNumber: 23,
                                columnNumber: 87
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/facility-preview.js",
                        lineNumber: 23,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: [
                                    kg.format(selected.capacity - selected.occupied),
                                    " kg"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/facility-preview.js",
                                lineNumber: 24,
                                columnNumber: 13
                            }, this),
                            " free"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/facility-preview.js",
                        lineNumber: 24,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/facility-preview.js",
                lineNumber: 22,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/facility-preview.js",
        lineNumber: 13,
        columnNumber: 10
    }, this);
}
}),"[project]/app/model.mjs [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "apply",
    ()=>apply,
    "bookingRevision",
    ()=>bookingRevision,
    "cost",
    ()=>cost,
    "holding",
    ()=>holding,
    "load",
    ()=>load,
    "receiptTimestamp",
    ()=>receiptTimestamp,
    "remaining",
    ()=>remaining,
    "seed",
    ()=>seed,
    "statusLabel",
    ()=>statusLabel,
    "stock",
    ()=>stock,
    "storageCharge",
    ()=>storageCharge
]);
const seed = {
    chambers: [
        {
            id: 'a',
            name: 'Arctic A1',
            temp: -18,
            capacity: 1200
        },
        {
            id: 'b',
            name: 'Glacier B2',
            temp: -22,
            capacity: 1000
        },
        {
            id: 'c',
            name: 'Produce C3',
            temp: 4,
            capacity: 1500
        },
        {
            id: 'd',
            name: 'Deep Freeze D4',
            temp: -35,
            capacity: 800
        }
    ],
    customers: [
        {
            id: 'p',
            name: 'Northstar Foods'
        },
        {
            id: 'q',
            name: 'FreshField Co.'
        },
        {
            id: 'r',
            name: 'Blue Coast Seafood'
        },
        {
            id: 's',
            name: 'Orchard Supply'
        }
    ],
    bookings: [
        {
            id: 'CV-1048',
            customer: 'p',
            chamber: 'a',
            product: 'Frozen peas',
            quantity: 840,
            days: 12,
            rate: 2,
            status: 'Active'
        },
        {
            id: 'CV-1047',
            customer: 'q',
            chamber: 'c',
            product: 'Green apples',
            quantity: 615,
            days: 7,
            rate: 1.5,
            status: 'Active'
        },
        {
            id: 'CV-1046',
            customer: 'r',
            chamber: 'b',
            product: 'Frozen prawns',
            quantity: 610,
            days: 10,
            rate: 3,
            status: 'Active'
        },
        {
            id: 'CV-1045',
            customer: 's',
            chamber: 'd',
            product: 'Mixed berries',
            quantity: 520,
            days: 8,
            rate: 2.5,
            status: 'Active'
        },
        {
            id: 'CV-1044',
            customer: 'q',
            chamber: 'c',
            product: 'Fresh herbs',
            quantity: 80,
            days: 4,
            rate: 2,
            status: 'Released'
        }
    ]
};
const holding = (b)=>b.status === 'Active' || b.status === 'Reserved';
const remaining = (b)=>holding(b) ? b.remaining ?? b.quantity : 0;
const statusLabel = (status)=>status === 'Active' ? 'In storage' : status;
const load = (data, id)=>data.bookings.reduce((total, b)=>total + (b.chamber === id ? remaining(b) : 0), 0);
const cost = (b)=>b.status === 'Cancelled' ? 0 : b.quantity * b.days * b.rate;
function stock(data, chamber) {
    let stored = 0, reserved = 0;
    for (const booking of data.bookings){
        if (chamber && booking.chamber !== chamber) continue;
        if (booking.status === 'Active') stored += remaining(booking);
        if (booking.status === 'Reserved') reserved += remaining(booking);
    }
    return {
        stored,
        reserved
    };
}
function bookingRevision(record) {
    return record.revision ?? 0;
}
function checkRevision(record, expectedRevision) {
    if (bookingRevision(record) !== expectedRevision) {
        throw Object.assign(Error('This record changed. Review the latest values before saving again.'), {
            code: 'STALE_RECORD'
        });
    }
}
function currencyParts(amount) {
    return typeof amount === 'number' && Number.isFinite(amount) && /^\d+(?:\.\d{1,2})?$/.test(String(amount));
}
function validDate(value) {
    return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && new Date(value).toJSON()?.slice(0, 10) === value;
}
function receiptTimestamp(date) {
    return validDate(date) ? new Date(date + 'T00:00:00+05:30').toISOString() : null;
}
function storageCharge(quantity, rate, receivedAt, asOf) {
    const start = Date.parse(receivedAt);
    const end = Date.parse(asOf);
    if (!Number.isSafeInteger(quantity) || quantity < 1 || !Number.isFinite(rate) || rate < 0 || !Number.isFinite(start) || !Number.isFinite(end) || end < start) return null;
    const istOffset = 330 * 60000;
    const day = (milliseconds)=>Math.floor((milliseconds + istOffset) / 86400000);
    const days = day(end) - day(start) + 1;
    const total = currencyParts(rate) ? quantity * days * Math.round(rate * 100) : Math.round(quantity * days * rate * 100);
    return Number.isSafeInteger(total) ? {
        days,
        total
    } : null;
}
function recordMotion(data, booking, actor, type, quantity, from, to, at = new Date().toISOString()) {
    (data.movements ??= []).unshift({
        id: crypto.randomUUID(),
        booking: booking.id,
        product: booking.product,
        actor,
        type,
        quantity,
        from,
        to,
        at,
        customer: booking.customer,
        fromName: data.chambers.find((chamber)=>chamber.id === from)?.name,
        toName: data.chambers.find((chamber)=>chamber.id === to)?.name
    });
}
function apply(data, action, actor = 'Local admin') {
    const { type, input, id, expectedRevision } = action ?? {};
    if (type === 'payment') {
        const invoice = (data.invoices ?? []).find((record)=>record.id === id);
        if (!invoice) throw Error('Invoice could not be found.');
        checkRevision(invoice, expectedRevision);
        const amount = Math.round(input?.amount * 100);
        if (!currencyParts(input?.amount) || !Number.isSafeInteger(amount) || amount < 1 || amount > invoice.total - invoice.paid) {
            throw Error('Enter a payment within the outstanding balance.');
        }
        invoice.paid += amount;
        invoice.revision = bookingRevision(invoice) + 1;
        (invoice.payments ??= []).push({
            amount,
            at: new Date().toISOString(),
            actor
        });
        return;
    }
    if ([
        'receive',
        'release',
        'cancel'
    ].includes(type)) {
        const booking = data.bookings.find((b)=>b.id === id);
        const required = type === 'release' ? 'Active' : 'Reserved';
        if (!booking) throw Error('Booking could not be found.');
        checkRevision(booking, expectedRevision);
        if (booking.status !== required) throw Error('This action is unavailable for the current booking status.');
        const now = new Date().toISOString();
        const left = remaining(booking);
        if (input?.expectedRemaining !== undefined && input.expectedRemaining !== left) throw Error('Remaining weight changed. Reload and try again.');
        const quantity = type === 'release' ? input?.quantity : left;
        if (!Number.isInteger(quantity) || quantity < 1 || quantity > left) {
            throw Error('Enter a whole number between 1 and the remaining weight.');
        }
        if (type === 'receive') {
            booking.status = 'Active';
            booking.receivedAt = now;
            recordMotion(data, booking, actor, 'Received', quantity, null, booking.chamber, now);
        } else if (type === 'cancel') {
            booking.status = 'Cancelled';
            booking.remaining = 0;
            recordMotion(data, booking, actor, 'Reservation cancelled', quantity, booking.chamber, null);
        } else {
            const receivedAt = booking.receivedAt ?? receiptTimestamp(input?.receivedDate);
            if (!receivedAt) throw Error('Enter the original receipt date to price this release.');
            const charge = storageCharge(quantity, booking.rate, receivedAt, now);
            if (!charge) throw Error('Cannot calculate this release charge. Check the receipt date, rate, and weight.');
            const releaseType = quantity < left ? 'Partial release' : left < booking.quantity ? 'Final release' : 'Full release';
            (data.invoices ??= []).unshift({
                id: crypto.randomUUID(),
                booking: booking.id,
                customer: booking.customer,
                product: booking.product,
                quantity,
                receivedAt,
                releasedAt: now,
                releaseType,
                days: charge.days,
                rate: booking.rate,
                total: charge.total,
                paid: 0,
                revision: 0
            });
            booking.receivedAt = receivedAt;
            booking.remaining = left - quantity;
            if (!booking.remaining) booking.status = 'Released';
            recordMotion(data, booking, actor, booking.remaining ? 'Partial release' : 'Released', quantity, booking.chamber, null, now);
        }
        booking.revision = bookingRevision(booking) + 1;
        return;
    }
    if (![
        'chambers',
        'customers',
        'bookings'
    ].includes(type) || !input) throw Error('Invalid action.');
    const label = (value, field)=>{
        if (typeof value !== 'string' || !value.trim() || value.trim().length > 80) throw Error(field + ' must be 1–80 characters.');
        return value.trim();
    };
    const number = (value, min, max, field, integer = false)=>{
        if (typeof value !== 'number' || !Number.isFinite(value) || value < min || value > max || integer && !Number.isInteger(value)) {
            throw Error(field + ' is outside the allowed range.');
        }
        return value;
    };
    const editing = id !== undefined;
    const index = editing ? data[type].findIndex((record)=>record.id === id) : -1;
    if (editing && index < 0) throw Error('This record no longer exists.');
    const previous = data[type][index];
    if (editing) checkRevision(previous, expectedRevision);
    const revision = editing ? bookingRevision(previous) + 1 : 0;
    const recordId = previous?.id ?? crypto.randomUUID();
    const validateRate = (value)=>{
        const rate = number(value, 0, 100000, 'Daily rate');
        if (!currencyParts(rate)) throw Error('Enter a daily rate with at most two decimal places.');
        return rate;
    };
    if (type === 'bookings') {
        const chamber = data.chambers.find((c)=>c.id === input.chamber);
        if (!chamber || !data.customers.some((c)=>c.id === input.customer)) throw Error('Choose a chamber and customer.');
        const quantity = number(input.quantity, 1, 1000000, 'Weight', true);
        if (editing && !holding(previous)) throw Error('Closed bookings cannot be edited.');
        const receiveNow = !editing && input.intake === 'received';
        const status = previous?.status ?? (receiveNow ? 'Active' : 'Reserved');
        const released = previous ? previous.quantity - remaining(previous) : 0;
        if (editing && status === 'Active' && quantity !== previous.quantity) throw Error('Received weight is locked. Release stock through Bookings or reserve new stock separately.');
        const left = quantity - released;
        const previousWeight = previous?.chamber === chamber.id ? remaining(previous) : 0;
        if (load(data, chamber.id) - previousWeight + left > chamber.capacity) {
            throw Error('This chamber has insufficient free capacity.');
        }
        const pickup = input.pickup ?? previous?.pickup ?? '';
        if (pickup && !validDate(pickup)) throw Error('Enter a valid pickup date.');
        if (released && input.customer !== previous.customer) throw Error('Customer cannot change after a release has been recorded.');
        const rate = previous?.status === 'Active' ? input.rate ?? previous.rate : validateRate(input.rate ?? chamber.dailyRate);
        if (previous?.status === 'Active' && rate !== previous.rate) throw Error('The agreed rate is locked after stock is received.');
        let receivedAt = receiveNow ? new Date().toISOString() : previous?.receivedAt;
        if (status === 'Active' && !receivedAt && input.receivedDate) {
            receivedAt = receiptTimestamp(input.receivedDate);
            if (!receivedAt || Date.parse(receivedAt) > Date.now()) throw Error('Enter a valid receipt date that is not in the future.');
        }
        const booking = {
            id: editing ? recordId : 'CV-' + recordId.replaceAll('-', '').slice(0, 16).toUpperCase(),
            customer: input.customer,
            chamber: chamber.id,
            product: label(input.product, 'Product'),
            quantity,
            remaining: left,
            pickup,
            days: number(input.days, 1, 3650, 'Days', true),
            rate,
            status,
            revision,
            receivedAt
        };
        if (editing) {
            if (previous.chamber !== chamber.id) recordMotion(data, booking, actor, status === 'Reserved' ? 'Reservation moved' : 'Transferred', remaining(previous), previous.chamber, chamber.id);
            const difference = left - remaining(previous);
            if (difference) recordMotion(data, booking, actor, 'Reservation adjusted', Math.abs(difference), difference < 0 ? chamber.id : null, difference > 0 ? chamber.id : null);
            data.bookings[index] = booking;
        } else {
            data.bookings.unshift(booking);
            recordMotion(data, booking, actor, receiveNow ? 'Received' : 'Reserved', left, null, chamber.id, receivedAt);
        }
        return;
    }
    const name = label(input.name, 'Name');
    if (data[type].some((record)=>record.id !== recordId && record.name.toLowerCase() === name.toLowerCase())) throw Error('This name is already in use.');
    const record = {
        id: recordId,
        name,
        revision
    };
    if (type === 'customers') {
        for (const [field, title, max] of [
            [
                'phone',
                'Phone number',
                30
            ],
            [
                'email',
                'Email',
                254
            ],
            [
                'business',
                'Business name',
                120
            ],
            [
                'address',
                'Address',
                300
            ]
        ]){
            const value = input[field] ?? previous?.[field] ?? '';
            if (typeof value !== 'string' || value.trim().length > max) throw Error(title + ' is too long or invalid.');
            record[field] = value.trim();
        }
        const phoneDigits = record.phone.replace(/[^0-9]/g, '').length;
        if (!/^\+?[0-9(). -]+$/.test(record.phone) || phoneDigits < 7 || phoneDigits > 15) {
            throw Error('Enter a valid phone number with 7 to 15 digits.');
        }
        if (record.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(record.email)) {
            throw Error('Enter a valid email address.');
        }
    }
    if (type === 'chambers') {
        const dailyRate = input.dailyRate;
        if (dailyRate === undefined && previous?.dailyRate !== undefined) record.dailyRate = previous.dailyRate;
        if (dailyRate !== undefined && dailyRate !== null) record.dailyRate = validateRate(dailyRate);
        record.temp = number(input.temp, -100, 40, 'Temperature');
        record.capacity = number(input.capacity, 1, 1000000, 'Capacity', true);
        if (editing && record.capacity < load(data, recordId)) throw Error('Capacity cannot be lower than reserved and stored weight.');
        if (editing && previous.name !== name) {
            for (const movement of data.movements ?? []){
                if (movement.from === recordId) movement.fromName ??= previous.name;
                if (movement.to === recordId) movement.toName ??= previous.name;
            }
        }
    }
    if (editing) data[type][index] = record;
    else data[type].push(record);
}
}),"[project]/app/storage-estimate.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>StorageEstimate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$model$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/model.mjs [app-ssr] (ecmascript)");
'use client';
;
;
;
const currency = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2
});
const number = new Intl.NumberFormat('en-IN');
function StorageEstimate() {
    const [quantity, setQuantity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(250);
    const [days, setDays] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(7);
    const rate = 2;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "estimateForm",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                htmlFor: "estimate-weight",
                children: [
                    "Shipment weight ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        children: [
                            number.format(quantity),
                            " kg"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/storage-estimate.js",
                        lineNumber: 14,
                        columnNumber: 54
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/storage-estimate.js",
                lineNumber: 14,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                id: "estimate-weight",
                type: "range",
                min: "50",
                max: "1000",
                step: "50",
                value: quantity,
                onChange: (e)=>setQuantity(Number(e.target.value))
            }, void 0, false, {
                fileName: "[project]/app/storage-estimate.js",
                lineNumber: 15,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                htmlFor: "estimate-days",
                children: [
                    "Storage duration ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        children: [
                            days,
                            " days"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/storage-estimate.js",
                        lineNumber: 16,
                        columnNumber: 53
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/storage-estimate.js",
                lineNumber: 16,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                id: "estimate-days",
                type: "range",
                min: "1",
                max: "30",
                value: days,
                onChange: (e)=>setDays(Number(e.target.value))
            }, void 0, false, {
                fileName: "[project]/app/storage-estimate.js",
                lineNumber: 17,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "estimateTotal",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            "Example storage fee",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: [
                                    currency.format(rate),
                                    " per kg per day"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/storage-estimate.js",
                                lineNumber: 18,
                                columnNumber: 61
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/storage-estimate.js",
                        lineNumber: 18,
                        columnNumber: 36
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("output", {
                        htmlFor: "estimate-weight estimate-days",
                        children: currency.format((0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$model$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cost"])({
                            quantity,
                            days,
                            rate
                        }))
                    }, void 0, false, {
                        fileName: "[project]/app/storage-estimate.js",
                        lineNumber: 18,
                        columnNumber: 121
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/storage-estimate.js",
                lineNumber: 18,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/storage-estimate.js",
        lineNumber: 13,
        columnNumber: 10
    }, this);
}
})];})()

//# sourceMappingURL=app_1hj05n35xs1zo._.js.map