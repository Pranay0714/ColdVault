module.exports=[(()=>{"use strict";return["[project]/app/api/workspace/route.js [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST,
    "runtime",
    ()=>runtime
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$model$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/model.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$auth$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/server/auth.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/server/http.mjs [app-route] (ecmascript)");
;
;
;
const runtime = 'nodejs';
async function GET(request) {
    try {
        const user = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$auth$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["identity"])(request);
        if (!user) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
            error: 'Sign in to access ColdVault.'
        }, 401);
        if (user.role !== 'admin') return (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
            error: 'Sign in with a practice account to use this dashboard.'
        }, 403);
        const { db, id } = user;
        const row = await db.read(id);
        return row ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])(row.data) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
            error: 'Account unavailable.'
        }, 403);
    } catch  {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
            error: 'The database is unavailable.'
        }, 503);
    }
}
async function POST(request) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["validOrigin"])(request)) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
        error: 'Invalid request origin.'
    }, 403);
    try {
        const user = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$auth$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["identity"])(request);
        if (!user) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
            error: 'Sign in to access ColdVault.'
        }, 401);
        if (user.role !== 'admin') return (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
            error: 'Sign in with a practice account to use this dashboard.'
        }, 403);
        const { db, id } = user;
        const action = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["readJson"])(request);
        const row = await db.read(id);
        if (!row) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
            error: 'Account unavailable.'
        }, 403);
        const { revision, data } = row;
        const mutation = action?.mutation;
        const recent = data.recentMutations ?? [];
        if (mutation && recent.includes(mutation)) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])(data);
        try {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$model$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["apply"])(data, action, user.email);
        } catch (error) {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
                error: error.message
            }, error.code === 'STALE_RECORD' ? 409 : 400);
        }
        if (mutation) data.recentMutations = [
            mutation,
            ...recent
        ].slice(0, 100);
        if (!await db.write(id, revision, data)) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
            error: 'A newer update was saved. Refresh and try again.'
        }, 409);
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])(data);
    } catch  {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
            error: 'The database is unavailable.'
        }, 503);
    }
}
}),"[project]/app/model.mjs [app-route] (ecmascript)",((__turbopack_context__) => {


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
}),"[project]/server/auth.mjs [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "identity",
    ()=>identity,
    "login",
    ()=>login,
    "logout",
    ()=>logout,
    "register",
    ()=>register
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$util__$5b$external$5d$__$28$node$3a$util$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:util [external] (node:util, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$model$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/model.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/server/http.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$storage$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/server/storage.mjs [app-route] (ecmascript)");
;
;
;
;
;
const derive = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$util__$5b$external$5d$__$28$node$3a$util$2c$__cjs$29$__["promisify"])(__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["scrypt"]);
const cookieName = 'coldvault_session';
const sessionSeconds = 8 * 60 * 60;
const digest = (value)=>(0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["createHash"])('sha256').update(value).digest('hex');
const emailValue = (value)=>typeof value === 'string' ? value.trim().toLowerCase() : '';
const validEmail = (value)=>value.length <= 254 && /^[a-z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(value);
function ownerAccount() {
    const email = emailValue(process.env.COLDVAULT_OWNER_EMAIL);
    const password_hash = process.env.COLDVAULT_OWNER_PASSWORD_HASH ?? '';
    if (!validEmail(email) || !/^[a-f0-9]{32}:[a-f0-9]{128}$/.test(password_hash)) return null;
    return {
        id: 'owner',
        email,
        password_hash,
        enabled: true,
        access_version: digest(email + ':' + password_hash)
    };
}
function getToken(request) {
    const token = request.cookies.get(cookieName)?.value;
    return /^[a-f0-9]{64}$/.test(token ?? '') ? token : null;
}
function cookie(request, value, maxAge) {
    const secure = new URL(request.headers.get('origin')).protocol === 'https:';
    return cookieName + '=' + value + '; Path=/; HttpOnly; SameSite=Lax; Max-Age=' + maxAge + (secure ? '; Secure' : '');
}
async function identity(request) {
    const token = getToken(request);
    if (!token) return null;
    const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$storage$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["storage"])();
    const session = db.session(digest(token));
    if (!session) return null;
    const isOwner = session.account === 'owner';
    const account = isOwner ? ownerAccount() : await db.byId(session.account);
    if (!account?.enabled || account.access_version !== session.version) return null;
    return {
        id: account.id,
        email: account.email,
        role: isOwner ? 'owner' : 'admin',
        db
    };
}
function startSession(request, db, account, role) {
    const old = getToken(request);
    if (old) db.removeSession(digest(old));
    const token = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomBytes"])(32).toString('hex');
    db.addSession(digest(token), account.id, account.access_version, Date.now() + sessionSeconds * 1000);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
        ok: true,
        role
    }, 200, {
        'set-cookie': cookie(request, token, sessionSeconds)
    });
}
async function passwordHash(password, salt = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomBytes"])(16).toString('hex')) {
    const hash = await derive(password, salt, 64);
    return salt + ':' + hash.toString('hex');
}
async function register(request) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["validOrigin"])(request)) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
        error: 'Invalid request origin.'
    }, 403);
    const input = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["readJson"])(request);
    const email = emailValue(input?.email);
    const password = input?.password;
    if (!validEmail(email) || typeof password !== 'string' || password.length < 8 || password.length > 256) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
            error: 'Enter a valid email and a password of 8 to 256 characters.'
        }, 400);
    }
    try {
        const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$storage$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["storage"])();
        const signupBucket = 'signup:' + digest((request.headers.get('x-forwarded-for') ?? 'local').split(',').at(-1).trim());
        if (db.attempt(signupBucket, Date.now(), 300000) > 15) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
            error: 'Too many registration attempts. Try again in five minutes.'
        }, 429);
        if (email === emailValue(process.env.COLDVAULT_OWNER_EMAIL)) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
            error: 'This email is unavailable for registration.'
        }, 409);
        const account = {
            id: (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomUUID"])(),
            email,
            password_hash: await passwordHash(password),
            access_version: (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomUUID"])(),
            created_at: new Date().toISOString(),
            data: structuredClone(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$model$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["seed"])
        };
        if (!await db.create(account)) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
            error: 'This email is already registered. Sign in instead.'
        }, 409);
        return startSession(request, db, account, 'admin');
    } catch  {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
            error: 'Could not create the account. Check database configuration and try again.'
        }, 503);
    }
}
async function login(request) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["validOrigin"])(request)) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
        error: 'Invalid request origin.'
    }, 403);
    const input = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["readJson"])(request);
    const email = emailValue(input?.email);
    if (!validEmail(email) || typeof input?.password !== 'string' || input.password.length > 256) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
            error: 'Enter an email and password.'
        }, 400);
    }
    const owner = input.owner === true;
    try {
        const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$storage$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["storage"])();
        const bucket = 'login:' + digest((owner ? 'owner:' : 'admin:') + email);
        if (db.attempt(bucket, Date.now(), 300000) > 12) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
            error: 'Too many attempts. Try again in five minutes.'
        }, 429);
        const account = owner ? ownerAccount() : await db.byEmail(email);
        if (owner && !account) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
            error: 'Owner access needs to be configured on the server.'
        }, 503);
        const [salt, expected] = (account?.password_hash ?? '0'.repeat(32) + ':' + '0'.repeat(128)).split(':');
        const [, actual] = (await passwordHash(input.password, salt)).split(':');
        if (!(0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["timingSafeEqual"])(Buffer.from(expected, 'hex'), Buffer.from(actual, 'hex')) || !account?.enabled || account.email !== email) {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
                error: 'Invalid email or password, or the account is disabled.'
            }, 401);
        }
        db.clearAttempts(bucket);
        return startSession(request, db, account, owner ? 'owner' : 'admin');
    } catch  {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
            error: 'The database is unavailable.'
        }, 503);
    }
}
async function logout(request) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["validOrigin"])(request)) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
        error: 'Invalid request origin.'
    }, 403);
    try {
        const token = getToken(request);
        if (token) (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$storage$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["storage"])().removeSession(digest(token));
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
            ok: true
        }, 200, {
            'set-cookie': cookie(request, '', 0)
        });
    } catch  {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$http$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
            error: 'Could not sign out. Try again.'
        }, 503);
    }
}
}),"[project]/server/http.mjs [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "json",
    ()=>json,
    "readJson",
    ()=>readJson,
    "validOrigin",
    ()=>validOrigin
]);
const json = (value, status = 200, headers = {})=>Response.json(value, {
        status,
        headers: {
            'cache-control': 'no-store',
            ...headers
        }
    });
function validOrigin(request) {
    const origin = request.headers.get('origin');
    const host = request.headers.get('host');
    if (!origin || !host) return false;
    try {
        const url = new URL(origin);
        const expectedProtocol = request.headers.get('x-forwarded-proto') || new URL(request.url).protocol.slice(0, -1);
        return url.host === host && url.protocol === expectedProtocol + ':';
    } catch  {
        return false;
    }
}
async function readJson(request) {
    if (!request.headers.get('content-type')?.startsWith('application/json') || !request.body) return null;
    const reader = request.body.getReader();
    const decoder = new TextDecoder();
    let size = 0;
    let text = '';
    try {
        for(;;){
            const { done, value } = await reader.read();
            if (done) return JSON.parse(text + decoder.decode());
            size += value.length;
            if (size > 4096) {
                await reader.cancel();
                return null;
            }
            text += decoder.decode(value, {
                stream: true
            });
        }
    } catch  {
        return null;
    } finally{
        reader.releaseLock();
    }
}
}),"[project]/server/storage.mjs [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "storage",
    ()=>storage
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:fs [external] (node:fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:path [external] (node:path, cjs)");
var __TURBOPACK__url__external__node$3a$sqlite__ = __turbopack_context__.x("node:sqlite", ()=>require("node:sqlite"), true);
;
;
;
const slot = Symbol.for('coldvault.practice.storage');
function storage() {
    return globalThis[slot] ??= openStorage();
}
function openStorage() {
    const directory = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["join"])(process.cwd(), '.storage');
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["mkdirSync"])(directory, {
        recursive: true,
        mode: 0o700
    });
    const db = new __TURBOPACK__url__external__node$3a$sqlite__["DatabaseSync"]((0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["join"])(directory, 'coldvault.sqlite'));
    db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS practice_accounts (
      id TEXT PRIMARY KEY, email TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL,
      enabled INTEGER NOT NULL DEFAULT 1, access_version TEXT NOT NULL, created_at TEXT NOT NULL,
      revision INTEGER NOT NULL DEFAULT 0, data TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS practice_sessions (id TEXT PRIMARY KEY, account TEXT NOT NULL, version TEXT NOT NULL, expires INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS practice_attempts (bucket TEXT PRIMARY KEY, count INTEGER NOT NULL, expires INTEGER NOT NULL);
  `);
    const local = {
        create (account) {
            return db.prepare('INSERT OR IGNORE INTO practice_accounts (id,email,password_hash,access_version,created_at,data) VALUES (?,?,?,?,?,?)').run(account.id, account.email, account.password_hash, account.access_version, account.created_at, JSON.stringify(account.data)).changes === 1;
        },
        byEmail: (email)=>db.prepare('SELECT id,email,password_hash,enabled,access_version FROM practice_accounts WHERE email=?').get(email),
        byId: (id)=>db.prepare('SELECT id,email,enabled,access_version FROM practice_accounts WHERE id=?').get(id),
        list: ()=>db.prepare('SELECT id,email,enabled,created_at FROM practice_accounts ORDER BY created_at DESC').all(),
        setAccess: (id, enabled, version)=>db.prepare('UPDATE practice_accounts SET enabled=?,access_version=? WHERE id=?').run(Number(enabled), version, id).changes === 1,
        read (id) {
            const row = db.prepare('SELECT revision,data FROM practice_accounts WHERE id=? AND enabled=1').get(id);
            return row ? {
                revision: row.revision,
                data: JSON.parse(row.data)
            } : null;
        },
        write: (id, revision, data)=>db.prepare('UPDATE practice_accounts SET data=?,revision=revision+1 WHERE id=? AND revision=? AND enabled=1').run(JSON.stringify(data), id, revision).changes === 1
    };
    const accounts = process.env.SUPABASE_URL || process.env.SUPABASE_SECRET_KEY ? supabase(process.env) : local;
    return {
        ...accounts,
        addSession (id, account, version, expires) {
            db.prepare('DELETE FROM practice_sessions WHERE expires<=?').run(Date.now());
            db.prepare('INSERT INTO practice_sessions VALUES (?,?,?,?)').run(id, account, version, expires);
        },
        session: (id)=>db.prepare('SELECT account,version FROM practice_sessions WHERE id=? AND expires>?').get(id, Date.now()),
        removeSession: (id)=>db.prepare('DELETE FROM practice_sessions WHERE id=?').run(id),
        attempt (bucket, now, window) {
            db.prepare('DELETE FROM practice_attempts WHERE expires<=?').run(now);
            return db.prepare(`INSERT INTO practice_attempts VALUES (?,1,?)
        ON CONFLICT(bucket) DO UPDATE SET count=count+1 RETURNING count`).get(bucket, now + window).count;
        },
        clearAttempts: (bucket)=>db.prepare('DELETE FROM practice_attempts WHERE bucket=?').run(bucket)
    };
}
function supabase(env) {
    const url = new URL('/rest/v1/coldvault_practice_accounts', env.SUPABASE_URL);
    if (url.protocol !== 'https:' || !/^[a-z0-9]+[.]supabase[.]co$/.test(url.hostname) || url.port || !env.SUPABASE_SECRET_KEY?.startsWith('sb_secret_')) throw Error('Supabase configuration is incomplete.');
    const headers = {
        apikey: env.SUPABASE_SECRET_KEY,
        'content-type': 'application/json'
    };
    async function request(method, query, body, prefer) {
        const target = new URL(url);
        target.search = new URLSearchParams(query).toString();
        const controller = new AbortController();
        const timer = setTimeout(()=>controller.abort(), 10000);
        try {
            const options = {
                method,
                headers: prefer ? {
                    ...headers,
                    prefer
                } : headers,
                body: body ? JSON.stringify(body) : undefined,
                redirect: 'manual',
                signal: controller.signal
            };
            let res = await fetch(target.href, options);
            if (res.status >= 300 && res.status < 400) {
                const location = res.headers.get('location');
                const next = location ? new URL(location, target) : null;
                const sameEndpoint = next?.origin === target.origin && next.pathname.replace(/\/$/, '') === target.pathname;
                if (!sameEndpoint || method !== 'GET' && ![
                    307,
                    308
                ].includes(res.status)) {
                    const host = next && /^[a-z0-9.-]+$/i.test(next.hostname) ? next.hostname : 'unknown';
                    throw Error('Supabase redirect refused (' + res.status + ' ' + host + ').');
                }
                if (res.body) await res.body.cancel();
                next.search = target.search;
                res = await fetch(next.href, options);
            }
            if (!res.ok) throw Error('Supabase workspace request failed (' + res.status + ').');
            if (res.status !== 204 && (method !== 'POST' || prefer?.includes('return=representation'))) return await res.json();
        } finally{
            clearTimeout(timer);
        }
    }
    const fields = 'id,email,enabled,access_version';
    const one = async (query)=>(await request('GET', query))[0];
    return {
        async create (account) {
            const rows = await request('POST', {
                on_conflict: 'email',
                select: 'id'
            }, account, 'resolution=ignore-duplicates,return=representation');
            return rows.length === 1;
        },
        byEmail: (email)=>one({
                email: 'eq.' + email,
                select: fields + ',password_hash'
            }),
        byId: (id)=>one({
                id: 'eq.' + id,
                select: fields
            }),
        list: ()=>request('GET', {
                select: 'id,email,enabled,created_at',
                order: 'created_at.desc'
            }),
        async setAccess (id, enabled, version) {
            return (await request('PATCH', {
                id: 'eq.' + id,
                select: 'id'
            }, {
                enabled,
                access_version: version
            }, 'return=representation')).length === 1;
        },
        read: (id)=>one({
                id: 'eq.' + id,
                enabled: 'eq.true',
                select: 'revision,data'
            }),
        async write (id, revision, data) {
            return (await request('PATCH', {
                id: 'eq.' + id,
                revision: 'eq.' + revision,
                enabled: 'eq.true',
                select: 'id'
            }, {
                revision: revision + 1,
                data
            }, 'return=representation')).length === 1;
        }
    };
}
})]})(),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[externals]/node:crypto [external] (node:crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}),"[externals]/node:fs [external] (node:fs, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:fs", () => require("node:fs"));

module.exports = mod;
}),"[externals]/node:path [external] (node:path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:path", () => require("node:path"));

module.exports = mod;
}),"[externals]/node:stream [external] (node:stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),"[externals]/node:util [external] (node:util, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:util", () => require("node:util"));

module.exports = mod;
}),"[externals]/path [external] (path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1rxer0hokcsl7._.js.map