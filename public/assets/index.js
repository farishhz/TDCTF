var _v = Object.defineProperty;
var vv = (a, n, r) => n in a ? _v(a, n, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: r
}) : a[n] = r;
var te = (a, n, r) => vv(a, typeof n != "symbol" ? n + "" : n, r);
(function() {
    const n = document.createElement("link").relList;
    if (n && n.supports && n.supports("modulepreload"))
        return;
    for (const o of document.querySelectorAll('link[rel="modulepreload"]'))
        i(o);
    new MutationObserver(o => {
        for (const u of o)
            if (u.type === "childList")
                for (const c of u.addedNodes)
                    c.tagName === "LINK" && c.rel === "modulepreload" && i(c)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function r(o) {
        const u = {};
        return o.integrity && (u.integrity = o.integrity),
        o.referrerPolicy && (u.referrerPolicy = o.referrerPolicy),
        o.crossOrigin === "use-credentials" ? u.credentials = "include" : o.crossOrigin === "anonymous" ? u.credentials = "omit" : u.credentials = "same-origin",
        u
    }
    function i(o) {
        if (o.ep)
            return;
        o.ep = !0;
        const u = r(o);
        fetch(o.href, u)
    }
}
)();
var jf = {
    exports: {}
}
  , vl = {}
  , Of = {
    exports: {}
}
  , Ae = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Lm;
function yv() {
    if (Lm)
        return Ae;
    Lm = 1;
    var a = Symbol.for("react.element")
      , n = Symbol.for("react.portal")
      , r = Symbol.for("react.fragment")
      , i = Symbol.for("react.strict_mode")
      , o = Symbol.for("react.profiler")
      , u = Symbol.for("react.provider")
      , c = Symbol.for("react.context")
      , d = Symbol.for("react.forward_ref")
      , p = Symbol.for("react.suspense")
      , m = Symbol.for("react.memo")
      , _ = Symbol.for("react.lazy")
      , y = Symbol.iterator;
    function x(N) {
        return N === null || typeof N != "object" ? null : (N = y && N[y] || N["@@iterator"],
        typeof N == "function" ? N : null)
    }
    var w = {
        isMounted: function() {
            return !1
        },
        enqueueForceUpdate: function() {},
        enqueueReplaceState: function() {},
        enqueueSetState: function() {}
    }
      , S = Object.assign
      , k = {};
    function E(N, W, ge) {
        this.props = N,
        this.context = W,
        this.refs = k,
        this.updater = ge || w
    }
    E.prototype.isReactComponent = {},
    E.prototype.setState = function(N, W) {
        if (typeof N != "object" && typeof N != "function" && N != null)
            throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, N, W, "setState")
    }
    ,
    E.prototype.forceUpdate = function(N) {
        this.updater.enqueueForceUpdate(this, N, "forceUpdate")
    }
    ;
    function R() {}
    R.prototype = E.prototype;
    function O(N, W, ge) {
        this.props = N,
        this.context = W,
        this.refs = k,
        this.updater = ge || w
    }
    var z = O.prototype = new R;
    z.constructor = O,
    S(z, E.prototype),
    z.isPureReactComponent = !0;
    var j = Array.isArray
      , F = Object.prototype.hasOwnProperty
      , H = {
        current: null
    }
      , D = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
    };
    function X(N, W, ge) {
        var ae, ve = {}, ye = null, Te = null;
        if (W != null)
            for (ae in W.ref !== void 0 && (Te = W.ref),
            W.key !== void 0 && (ye = "" + W.key),
            W)
                F.call(W, ae) && !D.hasOwnProperty(ae) && (ve[ae] = W[ae]);
        var Ne = arguments.length - 2;
        if (Ne === 1)
            ve.children = ge;
        else if (1 < Ne) {
            for (var be = Array(Ne), gt = 0; gt < Ne; gt++)
                be[gt] = arguments[gt + 2];
            ve.children = be
        }
        if (N && N.defaultProps)
            for (ae in Ne = N.defaultProps,
            Ne)
                ve[ae] === void 0 && (ve[ae] = Ne[ae]);
        return {
            $$typeof: a,
            type: N,
            key: ye,
            ref: Te,
            props: ve,
            _owner: H.current
        }
    }
    function V(N, W) {
        return {
            $$typeof: a,
            type: N.type,
            key: W,
            ref: N.ref,
            props: N.props,
            _owner: N._owner
        }
    }
    function B(N) {
        return typeof N == "object" && N !== null && N.$$typeof === a
    }
    function ke(N) {
        var W = {
            "=": "=0",
            ":": "=2"
        };
        return "$" + N.replace(/[=:]/g, function(ge) {
            return W[ge]
        })
    }
    var Q = /\/+/g;
    function Se(N, W) {
        return typeof N == "object" && N !== null && N.key != null ? ke("" + N.key) : W.toString(36)
    }
    function ce(N, W, ge, ae, ve) {
        var ye = typeof N;
        (ye === "undefined" || ye === "boolean") && (N = null);
        var Te = !1;
        if (N === null)
            Te = !0;
        else
            switch (ye) {
            case "string":
            case "number":
                Te = !0;
                break;
            case "object":
                switch (N.$$typeof) {
                case a:
                case n:
                    Te = !0
                }
            }
        if (Te)
            return Te = N,
            ve = ve(Te),
            N = ae === "" ? "." + Se(Te, 0) : ae,
            j(ve) ? (ge = "",
            N != null && (ge = N.replace(Q, "$&/") + "/"),
            ce(ve, W, ge, "", function(gt) {
                return gt
            })) : ve != null && (B(ve) && (ve = V(ve, ge + (!ve.key || Te && Te.key === ve.key ? "" : ("" + ve.key).replace(Q, "$&/") + "/") + N)),
            W.push(ve)),
            1;
        if (Te = 0,
        ae = ae === "" ? "." : ae + ":",
        j(N))
            for (var Ne = 0; Ne < N.length; Ne++) {
                ye = N[Ne];
                var be = ae + Se(ye, Ne);
                Te += ce(ye, W, ge, be, ve)
            }
        else if (be = x(N),
        typeof be == "function")
            for (N = be.call(N),
            Ne = 0; !(ye = N.next()).done; )
                ye = ye.value,
                be = ae + Se(ye, Ne++),
                Te += ce(ye, W, ge, be, ve);
        else if (ye === "object")
            throw W = String(N),
            Error("Objects are not valid as a React child (found: " + (W === "[object Object]" ? "object with keys {" + Object.keys(N).join(", ") + "}" : W) + "). If you meant to render a collection of children, use an array instead.");
        return Te
    }
    function Pe(N, W, ge) {
        if (N == null)
            return N;
        var ae = []
          , ve = 0;
        return ce(N, ae, "", "", function(ye) {
            return W.call(ge, ye, ve++)
        }),
        ae
    }
    function _e(N) {
        if (N._status === -1) {
            var W = N._result;
            W = W(),
            W.then(function(ge) {
                (N._status === 0 || N._status === -1) && (N._status = 1,
                N._result = ge)
            }, function(ge) {
                (N._status === 0 || N._status === -1) && (N._status = 2,
                N._result = ge)
            }),
            N._status === -1 && (N._status = 0,
            N._result = W)
        }
        if (N._status === 1)
            return N._result.default;
        throw N._result
    }
    var ee = {
        current: null
    }
      , U = {
        transition: null
    }
      , K = {
        ReactCurrentDispatcher: ee,
        ReactCurrentBatchConfig: U,
        ReactCurrentOwner: H
    };
    function C() {
        throw Error("act(...) is not supported in production builds of React.")
    }
    return Ae.Children = {
        map: Pe,
        forEach: function(N, W, ge) {
            Pe(N, function() {
                W.apply(this, arguments)
            }, ge)
        },
        count: function(N) {
            var W = 0;
            return Pe(N, function() {
                W++
            }),
            W
        },
        toArray: function(N) {
            return Pe(N, function(W) {
                return W
            }) || []
        },
        only: function(N) {
            if (!B(N))
                throw Error("React.Children.only expected to receive a single React element child.");
            return N
        }
    },
    Ae.Component = E,
    Ae.Fragment = r,
    Ae.Profiler = o,
    Ae.PureComponent = O,
    Ae.StrictMode = i,
    Ae.Suspense = p,
    Ae.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = K,
    Ae.act = C,
    Ae.cloneElement = function(N, W, ge) {
        if (N == null)
            throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + N + ".");
        var ae = S({}, N.props)
          , ve = N.key
          , ye = N.ref
          , Te = N._owner;
        if (W != null) {
            if (W.ref !== void 0 && (ye = W.ref,
            Te = H.current),
            W.key !== void 0 && (ve = "" + W.key),
            N.type && N.type.defaultProps)
                var Ne = N.type.defaultProps;
            for (be in W)
                F.call(W, be) && !D.hasOwnProperty(be) && (ae[be] = W[be] === void 0 && Ne !== void 0 ? Ne[be] : W[be])
        }
        var be = arguments.length - 2;
        if (be === 1)
            ae.children = ge;
        else if (1 < be) {
            Ne = Array(be);
            for (var gt = 0; gt < be; gt++)
                Ne[gt] = arguments[gt + 2];
            ae.children = Ne
        }
        return {
            $$typeof: a,
            type: N.type,
            key: ve,
            ref: ye,
            props: ae,
            _owner: Te
        }
    }
    ,
    Ae.createContext = function(N) {
        return N = {
            $$typeof: c,
            _currentValue: N,
            _currentValue2: N,
            _threadCount: 0,
            Provider: null,
            Consumer: null,
            _defaultValue: null,
            _globalName: null
        },
        N.Provider = {
            $$typeof: u,
            _context: N
        },
        N.Consumer = N
    }
    ,
    Ae.createElement = X,
    Ae.createFactory = function(N) {
        var W = X.bind(null, N);
        return W.type = N,
        W
    }
    ,
    Ae.createRef = function() {
        return {
            current: null
        }
    }
    ,
    Ae.forwardRef = function(N) {
        return {
            $$typeof: d,
            render: N
        }
    }
    ,
    Ae.isValidElement = B,
    Ae.lazy = function(N) {
        return {
            $$typeof: _,
            _payload: {
                _status: -1,
                _result: N
            },
            _init: _e
        }
    }
    ,
    Ae.memo = function(N, W) {
        return {
            $$typeof: m,
            type: N,
            compare: W === void 0 ? null : W
        }
    }
    ,
    Ae.startTransition = function(N) {
        var W = U.transition;
        U.transition = {};
        try {
            N()
        } finally {
            U.transition = W
        }
    }
    ,
    Ae.unstable_act = C,
    Ae.useCallback = function(N, W) {
        return ee.current.useCallback(N, W)
    }
    ,
    Ae.useContext = function(N) {
        return ee.current.useContext(N)
    }
    ,
    Ae.useDebugValue = function() {}
    ,
    Ae.useDeferredValue = function(N) {
        return ee.current.useDeferredValue(N)
    }
    ,
    Ae.useEffect = function(N, W) {
        return ee.current.useEffect(N, W)
    }
    ,
    Ae.useId = function() {
        return ee.current.useId()
    }
    ,
    Ae.useImperativeHandle = function(N, W, ge) {
        return ee.current.useImperativeHandle(N, W, ge)
    }
    ,
    Ae.useInsertionEffect = function(N, W) {
        return ee.current.useInsertionEffect(N, W)
    }
    ,
    Ae.useLayoutEffect = function(N, W) {
        return ee.current.useLayoutEffect(N, W)
    }
    ,
    Ae.useMemo = function(N, W) {
        return ee.current.useMemo(N, W)
    }
    ,
    Ae.useReducer = function(N, W, ge) {
        return ee.current.useReducer(N, W, ge)
    }
    ,
    Ae.useRef = function(N) {
        return ee.current.useRef(N)
    }
    ,
    Ae.useState = function(N) {
        return ee.current.useState(N)
    }
    ,
    Ae.useSyncExternalStore = function(N, W, ge) {
        return ee.current.useSyncExternalStore(N, W, ge)
    }
    ,
    Ae.useTransition = function() {
        return ee.current.useTransition()
    }
    ,
    Ae.version = "18.3.1",
    Ae
}
var jm;
function Rd() {
    return jm || (jm = 1,
    Of.exports = yv()),
    Of.exports
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Om;
function wv() {
    if (Om)
        return vl;
    Om = 1;
    var a = Rd()
      , n = Symbol.for("react.element")
      , r = Symbol.for("react.fragment")
      , i = Object.prototype.hasOwnProperty
      , o = a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner
      , u = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
    };
    function c(d, p, m) {
        var _, y = {}, x = null, w = null;
        m !== void 0 && (x = "" + m),
        p.key !== void 0 && (x = "" + p.key),
        p.ref !== void 0 && (w = p.ref);
        for (_ in p)
            i.call(p, _) && !u.hasOwnProperty(_) && (y[_] = p[_]);
        if (d && d.defaultProps)
            for (_ in p = d.defaultProps,
            p)
                y[_] === void 0 && (y[_] = p[_]);
        return {
            $$typeof: n,
            type: d,
            key: x,
            ref: w,
            props: y,
            _owner: o.current
        }
    }
    return vl.Fragment = r,
    vl.jsx = c,
    vl.jsxs = c,
    vl
}
var Am;
function xv() {
    return Am || (Am = 1,
    jf.exports = wv()),
    jf.exports
}
var g = xv()
  , J = Rd()
  , ru = {}
  , Af = {
    exports: {}
}
  , In = {}
  , Df = {
    exports: {}
}
  , If = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Dm;
function kv() {
    return Dm || (Dm = 1,
    (function(a) {
        function n(U, K) {
            var C = U.length;
            U.push(K);
            e: for (; 0 < C; ) {
                var N = C - 1 >>> 1
                  , W = U[N];
                if (0 < o(W, K))
                    U[N] = K,
                    U[C] = W,
                    C = N;
                else
                    break e
            }
        }
        function r(U) {
            return U.length === 0 ? null : U[0]
        }
        function i(U) {
            if (U.length === 0)
                return null;
            var K = U[0]
              , C = U.pop();
            if (C !== K) {
                U[0] = C;
                e: for (var N = 0, W = U.length, ge = W >>> 1; N < ge; ) {
                    var ae = 2 * (N + 1) - 1
                      , ve = U[ae]
                      , ye = ae + 1
                      , Te = U[ye];
                    if (0 > o(ve, C))
                        ye < W && 0 > o(Te, ve) ? (U[N] = Te,
                        U[ye] = C,
                        N = ye) : (U[N] = ve,
                        U[ae] = C,
                        N = ae);
                    else if (ye < W && 0 > o(Te, C))
                        U[N] = Te,
                        U[ye] = C,
                        N = ye;
                    else
                        break e
                }
            }
            return K
        }
        function o(U, K) {
            var C = U.sortIndex - K.sortIndex;
            return C !== 0 ? C : U.id - K.id
        }
        if (typeof performance == "object" && typeof performance.now == "function") {
            var u = performance;
            a.unstable_now = function() {
                return u.now()
            }
        } else {
            var c = Date
              , d = c.now();
            a.unstable_now = function() {
                return c.now() - d
            }
        }
        var p = []
          , m = []
          , _ = 1
          , y = null
          , x = 3
          , w = !1
          , S = !1
          , k = !1
          , E = typeof setTimeout == "function" ? setTimeout : null
          , R = typeof clearTimeout == "function" ? clearTimeout : null
          , O = typeof setImmediate < "u" ? setImmediate : null;
        typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
        function z(U) {
            for (var K = r(m); K !== null; ) {
                if (K.callback === null)
                    i(m);
                else if (K.startTime <= U)
                    i(m),
                    K.sortIndex = K.expirationTime,
                    n(p, K);
                else
                    break;
                K = r(m)
            }
        }
        function j(U) {
            if (k = !1,
            z(U),
            !S)
                if (r(p) !== null)
                    S = !0,
                    _e(F);
                else {
                    var K = r(m);
                    K !== null && ee(j, K.startTime - U)
                }
        }
        function F(U, K) {
            S = !1,
            k && (k = !1,
            R(X),
            X = -1),
            w = !0;
            var C = x;
            try {
                for (z(K),
                y = r(p); y !== null && (!(y.expirationTime > K) || U && !ke()); ) {
                    var N = y.callback;
                    if (typeof N == "function") {
                        y.callback = null,
                        x = y.priorityLevel;
                        var W = N(y.expirationTime <= K);
                        K = a.unstable_now(),
                        typeof W == "function" ? y.callback = W : y === r(p) && i(p),
                        z(K)
                    } else
                        i(p);
                    y = r(p)
                }
                if (y !== null)
                    var ge = !0;
                else {
                    var ae = r(m);
                    ae !== null && ee(j, ae.startTime - K),
                    ge = !1
                }
                return ge
            } finally {
                y = null,
                x = C,
                w = !1
            }
        }
        var H = !1
          , D = null
          , X = -1
          , V = 5
          , B = -1;
        function ke() {
            return !(a.unstable_now() - B < V)
        }
        function Q() {
            if (D !== null) {
                var U = a.unstable_now();
                B = U;
                var K = !0;
                try {
                    K = D(!0, U)
                } finally {
                    K ? Se() : (H = !1,
                    D = null)
                }
            } else
                H = !1
        }
        var Se;
        if (typeof O == "function")
            Se = function() {
                O(Q)
            }
            ;
        else if (typeof MessageChannel < "u") {
            var ce = new MessageChannel
              , Pe = ce.port2;
            ce.port1.onmessage = Q,
            Se = function() {
                Pe.postMessage(null)
            }
        } else
            Se = function() {
                E(Q, 0)
            }
            ;
        function _e(U) {
            D = U,
            H || (H = !0,
            Se())
        }
        function ee(U, K) {
            X = E(function() {
                U(a.unstable_now())
            }, K)
        }
        a.unstable_IdlePriority = 5,
        a.unstable_ImmediatePriority = 1,
        a.unstable_LowPriority = 4,
        a.unstable_NormalPriority = 3,
        a.unstable_Profiling = null,
        a.unstable_UserBlockingPriority = 2,
        a.unstable_cancelCallback = function(U) {
            U.callback = null
        }
        ,
        a.unstable_continueExecution = function() {
            S || w || (S = !0,
            _e(F))
        }
        ,
        a.unstable_forceFrameRate = function(U) {
            0 > U || 125 < U ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : V = 0 < U ? Math.floor(1e3 / U) : 5
        }
        ,
        a.unstable_getCurrentPriorityLevel = function() {
            return x
        }
        ,
        a.unstable_getFirstCallbackNode = function() {
            return r(p)
        }
        ,
        a.unstable_next = function(U) {
            switch (x) {
            case 1:
            case 2:
            case 3:
                var K = 3;
                break;
            default:
                K = x
            }
            var C = x;
            x = K;
            try {
                return U()
            } finally {
                x = C
            }
        }
        ,
        a.unstable_pauseExecution = function() {}
        ,
        a.unstable_requestPaint = function() {}
        ,
        a.unstable_runWithPriority = function(U, K) {
            switch (U) {
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
                break;
            default:
                U = 3
            }
            var C = x;
            x = U;
            try {
                return K()
            } finally {
                x = C
            }
        }
        ,
        a.unstable_scheduleCallback = function(U, K, C) {
            var N = a.unstable_now();
            switch (typeof C == "object" && C !== null ? (C = C.delay,
            C = typeof C == "number" && 0 < C ? N + C : N) : C = N,
            U) {
            case 1:
                var W = -1;
                break;
            case 2:
                W = 250;
                break;
            case 5:
                W = 1073741823;
                break;
            case 4:
                W = 1e4;
                break;
            default:
                W = 5e3
            }
            return W = C + W,
            U = {
                id: _++,
                callback: K,
                priorityLevel: U,
                startTime: C,
                expirationTime: W,
                sortIndex: -1
            },
            C > N ? (U.sortIndex = C,
            n(m, U),
            r(p) === null && U === r(m) && (k ? (R(X),
            X = -1) : k = !0,
            ee(j, C - N))) : (U.sortIndex = W,
            n(p, U),
            S || w || (S = !0,
            _e(F))),
            U
        }
        ,
        a.unstable_shouldYield = ke,
        a.unstable_wrapCallback = function(U) {
            var K = x;
            return function() {
                var C = x;
                x = K;
                try {
                    return U.apply(this, arguments)
                } finally {
                    x = C
                }
            }
        }
    }
    )(If)),
    If
}
var Im;
function Sv() {
    return Im || (Im = 1,
    Df.exports = kv()),
    Df.exports
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var zm;
function Tv() {
    if (zm)
        return In;
    zm = 1;
    var a = Rd()
      , n = Sv();
    function r(e) {
        for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, s = 1; s < arguments.length; s++)
            t += "&args[]=" + encodeURIComponent(arguments[s]);
        return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }
    var i = new Set
      , o = {};
    function u(e, t) {
        c(e, t),
        c(e + "Capture", t)
    }
    function c(e, t) {
        for (o[e] = t,
        e = 0; e < t.length; e++)
            i.add(t[e])
    }
    var d = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
      , p = Object.prototype.hasOwnProperty
      , m = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/
      , _ = {}
      , y = {};
    function x(e) {
        return p.call(y, e) ? !0 : p.call(_, e) ? !1 : m.test(e) ? y[e] = !0 : (_[e] = !0,
        !1)
    }
    function w(e, t, s, l) {
        if (s !== null && s.type === 0)
            return !1;
        switch (typeof t) {
        case "function":
        case "symbol":
            return !0;
        case "boolean":
            return l ? !1 : s !== null ? !s.acceptsBooleans : (e = e.toLowerCase().slice(0, 5),
            e !== "data-" && e !== "aria-");
        default:
            return !1
        }
    }
    function S(e, t, s, l) {
        if (t === null || typeof t > "u" || w(e, t, s, l))
            return !0;
        if (l)
            return !1;
        if (s !== null)
            switch (s.type) {
            case 3:
                return !t;
            case 4:
                return t === !1;
            case 5:
                return isNaN(t);
            case 6:
                return isNaN(t) || 1 > t
            }
        return !1
    }
    function k(e, t, s, l, f, h, v) {
        this.acceptsBooleans = t === 2 || t === 3 || t === 4,
        this.attributeName = l,
        this.attributeNamespace = f,
        this.mustUseProperty = s,
        this.propertyName = e,
        this.type = t,
        this.sanitizeURL = h,
        this.removeEmptyString = v
    }
    var E = {};
    "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
        E[e] = new k(e,0,!1,e,null,!1,!1)
    }),
    [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
        var t = e[0];
        E[t] = new k(t,1,!1,e[1],null,!1,!1)
    }),
    ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
        E[e] = new k(e,2,!1,e.toLowerCase(),null,!1,!1)
    }),
    ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
        E[e] = new k(e,2,!1,e,null,!1,!1)
    }),
    "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
        E[e] = new k(e,3,!1,e.toLowerCase(),null,!1,!1)
    }),
    ["checked", "multiple", "muted", "selected"].forEach(function(e) {
        E[e] = new k(e,3,!0,e,null,!1,!1)
    }),
    ["capture", "download"].forEach(function(e) {
        E[e] = new k(e,4,!1,e,null,!1,!1)
    }),
    ["cols", "rows", "size", "span"].forEach(function(e) {
        E[e] = new k(e,6,!1,e,null,!1,!1)
    }),
    ["rowSpan", "start"].forEach(function(e) {
        E[e] = new k(e,5,!1,e.toLowerCase(),null,!1,!1)
    });
    var R = /[\-:]([a-z])/g;
    function O(e) {
        return e[1].toUpperCase()
    }
    "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
        var t = e.replace(R, O);
        E[t] = new k(t,1,!1,e,null,!1,!1)
    }),
    "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
        var t = e.replace(R, O);
        E[t] = new k(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)
    }),
    ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
        var t = e.replace(R, O);
        E[t] = new k(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)
    }),
    ["tabIndex", "crossOrigin"].forEach(function(e) {
        E[e] = new k(e,1,!1,e.toLowerCase(),null,!1,!1)
    }),
    E.xlinkHref = new k("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),
    ["src", "href", "action", "formAction"].forEach(function(e) {
        E[e] = new k(e,1,!1,e.toLowerCase(),null,!0,!0)
    });
    function z(e, t, s, l) {
        var f = E.hasOwnProperty(t) ? E[t] : null;
        (f !== null ? f.type !== 0 : l || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (S(t, s, f, l) && (s = null),
        l || f === null ? x(t) && (s === null ? e.removeAttribute(t) : e.setAttribute(t, "" + s)) : f.mustUseProperty ? e[f.propertyName] = s === null ? f.type === 3 ? !1 : "" : s : (t = f.attributeName,
        l = f.attributeNamespace,
        s === null ? e.removeAttribute(t) : (f = f.type,
        s = f === 3 || f === 4 && s === !0 ? "" : "" + s,
        l ? e.setAttributeNS(l, t, s) : e.setAttribute(t, s))))
    }
    var j = a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED
      , F = Symbol.for("react.element")
      , H = Symbol.for("react.portal")
      , D = Symbol.for("react.fragment")
      , X = Symbol.for("react.strict_mode")
      , V = Symbol.for("react.profiler")
      , B = Symbol.for("react.provider")
      , ke = Symbol.for("react.context")
      , Q = Symbol.for("react.forward_ref")
      , Se = Symbol.for("react.suspense")
      , ce = Symbol.for("react.suspense_list")
      , Pe = Symbol.for("react.memo")
      , _e = Symbol.for("react.lazy")
      , ee = Symbol.for("react.offscreen")
      , U = Symbol.iterator;
    function K(e) {
        return e === null || typeof e != "object" ? null : (e = U && e[U] || e["@@iterator"],
        typeof e == "function" ? e : null)
    }
    var C = Object.assign, N;
    function W(e) {
        if (N === void 0)
            try {
                throw Error()
            } catch (s) {
                var t = s.stack.trim().match(/\n( *(at )?)/);
                N = t && t[1] || ""
            }
        return `
` + N + e
    }
    var ge = !1;
    function ae(e, t) {
        if (!e || ge)
            return "";
        ge = !0;
        var s = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
            if (t)
                if (t = function() {
                    throw Error()
                }
                ,
                Object.defineProperty(t.prototype, "props", {
                    set: function() {
                        throw Error()
                    }
                }),
                typeof Reflect == "object" && Reflect.construct) {
                    try {
                        Reflect.construct(t, [])
                    } catch (A) {
                        var l = A
                    }
                    Reflect.construct(e, [], t)
                } else {
                    try {
                        t.call()
                    } catch (A) {
                        l = A
                    }
                    e.call(t.prototype)
                }
            else {
                try {
                    throw Error()
                } catch (A) {
                    l = A
                }
                e()
            }
        } catch (A) {
            if (A && l && typeof A.stack == "string") {
                for (var f = A.stack.split(`
`), h = l.stack.split(`
`), v = f.length - 1, T = h.length - 1; 1 <= v && 0 <= T && f[v] !== h[T]; )
                    T--;
                for (; 1 <= v && 0 <= T; v--,
                T--)
                    if (f[v] !== h[T]) {
                        if (v !== 1 || T !== 1)
                            do
                                if (v--,
                                T--,
                                0 > T || f[v] !== h[T]) {
                                    var P = `
` + f[v].replace(" at new ", " at ");
                                    return e.displayName && P.includes("<anonymous>") && (P = P.replace("<anonymous>", e.displayName)),
                                    P
                                }
                            while (1 <= v && 0 <= T);
                        break
                    }
            }
        } finally {
            ge = !1,
            Error.prepareStackTrace = s
        }
        return (e = e ? e.displayName || e.name : "") ? W(e) : ""
    }
    function ve(e) {
        switch (e.tag) {
        case 5:
            return W(e.type);
        case 16:
            return W("Lazy");
        case 13:
            return W("Suspense");
        case 19:
            return W("SuspenseList");
        case 0:
        case 2:
        case 15:
            return e = ae(e.type, !1),
            e;
        case 11:
            return e = ae(e.type.render, !1),
            e;
        case 1:
            return e = ae(e.type, !0),
            e;
        default:
            return ""
        }
    }
    function ye(e) {
        if (e == null)
            return null;
        if (typeof e == "function")
            return e.displayName || e.name || null;
        if (typeof e == "string")
            return e;
        switch (e) {
        case D:
            return "Fragment";
        case H:
            return "Portal";
        case V:
            return "Profiler";
        case X:
            return "StrictMode";
        case Se:
            return "Suspense";
        case ce:
            return "SuspenseList"
        }
        if (typeof e == "object")
            switch (e.$$typeof) {
            case ke:
                return (e.displayName || "Context") + ".Consumer";
            case B:
                return (e._context.displayName || "Context") + ".Provider";
            case Q:
                var t = e.render;
                return e = e.displayName,
                e || (e = t.displayName || t.name || "",
                e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"),
                e;
            case Pe:
                return t = e.displayName || null,
                t !== null ? t : ye(e.type) || "Memo";
            case _e:
                t = e._payload,
                e = e._init;
                try {
                    return ye(e(t))
                } catch {}
            }
        return null
    }
    function Te(e) {
        var t = e.type;
        switch (e.tag) {
        case 24:
            return "Cache";
        case 9:
            return (t.displayName || "Context") + ".Consumer";
        case 10:
            return (t._context.displayName || "Context") + ".Provider";
        case 18:
            return "DehydratedFragment";
        case 11:
            return e = t.render,
            e = e.displayName || e.name || "",
            t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
        case 7:
            return "Fragment";
        case 5:
            return t;
        case 4:
            return "Portal";
        case 3:
            return "Root";
        case 6:
            return "Text";
        case 16:
            return ye(t);
        case 8:
            return t === X ? "StrictMode" : "Mode";
        case 22:
            return "Offscreen";
        case 12:
            return "Profiler";
        case 21:
            return "Scope";
        case 13:
            return "Suspense";
        case 19:
            return "SuspenseList";
        case 25:
            return "TracingMarker";
        case 1:
        case 0:
        case 17:
        case 2:
        case 14:
        case 15:
            if (typeof t == "function")
                return t.displayName || t.name || null;
            if (typeof t == "string")
                return t
        }
        return null
    }
    function Ne(e) {
        switch (typeof e) {
        case "boolean":
        case "number":
        case "string":
        case "undefined":
            return e;
        case "object":
            return e;
        default:
            return ""
        }
    }
    function be(e) {
        var t = e.type;
        return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
    }
    function gt(e) {
        var t = be(e) ? "checked" : "value"
          , s = Object.getOwnPropertyDescriptor(e.constructor.prototype, t)
          , l = "" + e[t];
        if (!e.hasOwnProperty(t) && typeof s < "u" && typeof s.get == "function" && typeof s.set == "function") {
            var f = s.get
              , h = s.set;
            return Object.defineProperty(e, t, {
                configurable: !0,
                get: function() {
                    return f.call(this)
                },
                set: function(v) {
                    l = "" + v,
                    h.call(this, v)
                }
            }),
            Object.defineProperty(e, t, {
                enumerable: s.enumerable
            }),
            {
                getValue: function() {
                    return l
                },
                setValue: function(v) {
                    l = "" + v
                },
                stopTracking: function() {
                    e._valueTracker = null,
                    delete e[t]
                }
            }
        }
    }
    function Et(e) {
        e._valueTracker || (e._valueTracker = gt(e))
    }
    function It(e) {
        if (!e)
            return !1;
        var t = e._valueTracker;
        if (!t)
            return !0;
        var s = t.getValue()
          , l = "";
        return e && (l = be(e) ? e.checked ? "true" : "false" : e.value),
        e = l,
        e !== s ? (t.setValue(e),
        !0) : !1
    }
    function je(e) {
        if (e = e || (typeof document < "u" ? document : void 0),
        typeof e > "u")
            return null;
        try {
            return e.activeElement || e.body
        } catch {
            return e.body
        }
    }
    function tt(e, t) {
        var s = t.checked;
        return C({}, t, {
            defaultChecked: void 0,
            defaultValue: void 0,
            value: void 0,
            checked: s ?? e._wrapperState.initialChecked
        })
    }
    function Gt(e, t) {
        var s = t.defaultValue == null ? "" : t.defaultValue
          , l = t.checked != null ? t.checked : t.defaultChecked;
        s = Ne(t.value != null ? t.value : s),
        e._wrapperState = {
            initialChecked: l,
            initialValue: s,
            controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
        }
    }
    function tn(e, t) {
        t = t.checked,
        t != null && z(e, "checked", t, !1)
    }
    function I(e, t) {
        tn(e, t);
        var s = Ne(t.value)
          , l = t.type;
        if (s != null)
            l === "number" ? (s === 0 && e.value === "" || e.value != s) && (e.value = "" + s) : e.value !== "" + s && (e.value = "" + s);
        else if (l === "submit" || l === "reset") {
            e.removeAttribute("value");
            return
        }
        t.hasOwnProperty("value") ? Yn(e, t.type, s) : t.hasOwnProperty("defaultValue") && Yn(e, t.type, Ne(t.defaultValue)),
        t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
    }
    function nn(e, t, s) {
        if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
            var l = t.type;
            if (!(l !== "submit" && l !== "reset" || t.value !== void 0 && t.value !== null))
                return;
            t = "" + e._wrapperState.initialValue,
            s || t === e.value || (e.value = t),
            e.defaultValue = t
        }
        s = e.name,
        s !== "" && (e.name = ""),
        e.defaultChecked = !!e._wrapperState.initialChecked,
        s !== "" && (e.name = s)
    }
    function Yn(e, t, s) {
        (t !== "number" || je(e.ownerDocument) !== e) && (s == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + s && (e.defaultValue = "" + s))
    }
    var Nn = Array.isArray;
    function $e(e, t, s, l) {
        if (e = e.options,
        t) {
            t = {};
            for (var f = 0; f < s.length; f++)
                t["$" + s[f]] = !0;
            for (s = 0; s < e.length; s++)
                f = t.hasOwnProperty("$" + e[s].value),
                e[s].selected !== f && (e[s].selected = f),
                f && l && (e[s].defaultSelected = !0)
        } else {
            for (s = "" + Ne(s),
            t = null,
            f = 0; f < e.length; f++) {
                if (e[f].value === s) {
                    e[f].selected = !0,
                    l && (e[f].defaultSelected = !0);
                    return
                }
                t !== null || e[f].disabled || (t = e[f])
            }
            t !== null && (t.selected = !0)
        }
    }
    function Xn(e, t) {
        if (t.dangerouslySetInnerHTML != null)
            throw Error(r(91));
        return C({}, t, {
            value: void 0,
            defaultValue: void 0,
            children: "" + e._wrapperState.initialValue
        })
    }
    function br(e, t) {
        var s = t.value;
        if (s == null) {
            if (s = t.children,
            t = t.defaultValue,
            s != null) {
                if (t != null)
                    throw Error(r(92));
                if (Nn(s)) {
                    if (1 < s.length)
                        throw Error(r(93));
                    s = s[0]
                }
                t = s
            }
            t == null && (t = ""),
            s = t
        }
        e._wrapperState = {
            initialValue: Ne(s)
        }
    }
    function Hr(e, t) {
        var s = Ne(t.value)
          , l = Ne(t.defaultValue);
        s != null && (s = "" + s,
        s !== e.value && (e.value = s),
        t.defaultValue == null && e.defaultValue !== s && (e.defaultValue = s)),
        l != null && (e.defaultValue = "" + l)
    }
    function wt(e) {
        var t = e.textContent;
        t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t)
    }
    function Mr(e) {
        switch (e) {
        case "svg":
            return "http://www.w3.org/2000/svg";
        case "math":
            return "http://www.w3.org/1998/Math/MathML";
        default:
            return "http://www.w3.org/1999/xhtml"
        }
    }
    function nt(e, t) {
        return e == null || e === "http://www.w3.org/1999/xhtml" ? Mr(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e
    }
    var rn, mn = (function(e) {
        return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, s, l, f) {
            MSApp.execUnsafeLocalFunction(function() {
                return e(t, s, l, f)
            })
        }
        : e
    }
    )(function(e, t) {
        if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
            e.innerHTML = t;
        else {
            for (rn = rn || document.createElement("div"),
            rn.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
            t = rn.firstChild; e.firstChild; )
                e.removeChild(e.firstChild);
            for (; t.firstChild; )
                e.appendChild(t.firstChild)
        }
    });
    function gn(e, t) {
        if (t) {
            var s = e.firstChild;
            if (s && s === e.lastChild && s.nodeType === 3) {
                s.nodeValue = t;
                return
            }
        }
        e.textContent = t
    }
    var Rr = {
        animationIterationCount: !0,
        aspectRatio: !0,
        borderImageOutset: !0,
        borderImageSlice: !0,
        borderImageWidth: !0,
        boxFlex: !0,
        boxFlexGroup: !0,
        boxOrdinalGroup: !0,
        columnCount: !0,
        columns: !0,
        flex: !0,
        flexGrow: !0,
        flexPositive: !0,
        flexShrink: !0,
        flexNegative: !0,
        flexOrder: !0,
        gridArea: !0,
        gridRow: !0,
        gridRowEnd: !0,
        gridRowSpan: !0,
        gridRowStart: !0,
        gridColumn: !0,
        gridColumnEnd: !0,
        gridColumnSpan: !0,
        gridColumnStart: !0,
        fontWeight: !0,
        lineClamp: !0,
        lineHeight: !0,
        opacity: !0,
        order: !0,
        orphans: !0,
        tabSize: !0,
        widows: !0,
        zIndex: !0,
        zoom: !0,
        fillOpacity: !0,
        floodOpacity: !0,
        stopOpacity: !0,
        strokeDasharray: !0,
        strokeDashoffset: !0,
        strokeMiterlimit: !0,
        strokeOpacity: !0,
        strokeWidth: !0
    }
      , _t = ["Webkit", "ms", "Moz", "O"];
    Object.keys(Rr).forEach(function(e) {
        _t.forEach(function(t) {
            t = t + e.charAt(0).toUpperCase() + e.substring(1),
            Rr[t] = Rr[e]
        })
    });
    function us(e, t, s) {
        return t == null || typeof t == "boolean" || t === "" ? "" : s || typeof t != "number" || t === 0 || Rr.hasOwnProperty(e) && Rr[e] ? ("" + t).trim() : t + "px"
    }
    function dr(e, t) {
        e = e.style;
        for (var s in t)
            if (t.hasOwnProperty(s)) {
                var l = s.indexOf("--") === 0
                  , f = us(s, t[s], l);
                s === "float" && (s = "cssFloat"),
                l ? e.setProperty(s, f) : e[s] = f
            }
    }
    var Ci = C({
        menuitem: !0
    }, {
        area: !0,
        base: !0,
        br: !0,
        col: !0,
        embed: !0,
        hr: !0,
        img: !0,
        input: !0,
        keygen: !0,
        link: !0,
        meta: !0,
        param: !0,
        source: !0,
        track: !0,
        wbr: !0
    });
    function Vr(e, t) {
        if (t) {
            if (Ci[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
                throw Error(r(137, e));
            if (t.dangerouslySetInnerHTML != null) {
                if (t.children != null)
                    throw Error(r(60));
                if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML))
                    throw Error(r(61))
            }
            if (t.style != null && typeof t.style != "object")
                throw Error(r(62))
        }
    }
    function hr(e, t) {
        if (e.indexOf("-") === -1)
            return typeof t.is == "string";
        switch (e) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
            return !1;
        default:
            return !0
        }
    }
    var Lr = null;
    function Me(e) {
        return e = e.target || e.srcElement || window,
        e.correspondingUseElement && (e = e.correspondingUseElement),
        e.nodeType === 3 ? e.parentNode : e
    }
    var jr = null
      , zt = null
      , Ft = null;
    function bn(e) {
        if (e = rl(e)) {
            if (typeof jr != "function")
                throw Error(r(280));
            var t = e.stateNode;
            t && (t = va(t),
            jr(e.stateNode, e.type, t))
        }
    }
    function $r(e) {
        zt ? Ft ? Ft.push(e) : Ft = [e] : zt = e
    }
    function ai() {
        if (zt) {
            var e = zt
              , t = Ft;
            if (Ft = zt = null,
            bn(e),
            t)
                for (e = 0; e < t.length; e++)
                    bn(t[e])
        }
    }
    function pr(e, t) {
        return e(t)
    }
    function Ei() {}
    var Ee = !1;
    function he(e, t, s) {
        if (Ee)
            return e(t, s);
        Ee = !0;
        try {
            return pr(e, t, s)
        } finally {
            Ee = !1,
            (zt !== null || Ft !== null) && (Ei(),
            ai())
        }
    }
    function ze(e, t) {
        var s = e.stateNode;
        if (s === null)
            return null;
        var l = va(s);
        if (l === null)
            return null;
        s = l[t];
        e: switch (t) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
            (l = !l.disabled) || (e = e.type,
            l = !(e === "button" || e === "input" || e === "select" || e === "textarea")),
            e = !l;
            break e;
        default:
            e = !1
        }
        if (e)
            return null;
        if (s && typeof s != "function")
            throw Error(r(231, t, typeof s));
        return s
    }
    var Z = !1;
    if (d)
        try {
            var we = {};
            Object.defineProperty(we, "passive", {
                get: function() {
                    Z = !0
                }
            }),
            window.addEventListener("test", we, we),
            window.removeEventListener("test", we, we)
        } catch {
            Z = !1
        }
    function fe(e, t, s, l, f, h, v, T, P) {
        var A = Array.prototype.slice.call(arguments, 3);
        try {
            t.apply(s, A)
        } catch (Y) {
            this.onError(Y)
        }
    }
    var xe = !1
      , ut = null
      , Re = !1
      , rt = null
      , Wt = {
        onError: function(e) {
            xe = !0,
            ut = e
        }
    };
    function ot(e, t, s, l, f, h, v, T, P) {
        xe = !1,
        ut = null,
        fe.apply(Wt, arguments)
    }
    function Ze(e, t, s, l, f, h, v, T, P) {
        if (ot.apply(this, arguments),
        xe) {
            if (xe) {
                var A = ut;
                xe = !1,
                ut = null
            } else
                throw Error(r(198));
            Re || (Re = !0,
            rt = A)
        }
    }
    function Fe(e) {
        var t = e
          , s = e;
        if (e.alternate)
            for (; t.return; )
                t = t.return;
        else {
            e = t;
            do
                t = e,
                (t.flags & 4098) !== 0 && (s = t.return),
                e = t.return;
            while (e)
        }
        return t.tag === 3 ? s : null
    }
    function Mn(e) {
        if (e.tag === 13) {
            var t = e.memoizedState;
            if (t === null && (e = e.alternate,
            e !== null && (t = e.memoizedState)),
            t !== null)
                return t.dehydrated
        }
        return null
    }
    function Je(e) {
        if (Fe(e) !== e)
            throw Error(r(188))
    }
    function _n(e) {
        var t = e.alternate;
        if (!t) {
            if (t = Fe(e),
            t === null)
                throw Error(r(188));
            return t !== e ? null : e
        }
        for (var s = e, l = t; ; ) {
            var f = s.return;
            if (f === null)
                break;
            var h = f.alternate;
            if (h === null) {
                if (l = f.return,
                l !== null) {
                    s = l;
                    continue
                }
                break
            }
            if (f.child === h.child) {
                for (h = f.child; h; ) {
                    if (h === s)
                        return Je(f),
                        e;
                    if (h === l)
                        return Je(f),
                        t;
                    h = h.sibling
                }
                throw Error(r(188))
            }
            if (s.return !== l.return)
                s = f,
                l = h;
            else {
                for (var v = !1, T = f.child; T; ) {
                    if (T === s) {
                        v = !0,
                        s = f,
                        l = h;
                        break
                    }
                    if (T === l) {
                        v = !0,
                        l = f,
                        s = h;
                        break
                    }
                    T = T.sibling
                }
                if (!v) {
                    for (T = h.child; T; ) {
                        if (T === s) {
                            v = !0,
                            s = h,
                            l = f;
                            break
                        }
                        if (T === l) {
                            v = !0,
                            l = h,
                            s = f;
                            break
                        }
                        T = T.sibling
                    }
                    if (!v)
                        throw Error(r(189))
                }
            }
            if (s.alternate !== l)
                throw Error(r(190))
        }
        if (s.tag !== 3)
            throw Error(r(188));
        return s.stateNode.current === s ? e : t
    }
    function qn(e) {
        return e = _n(e),
        e !== null ? Pt(e) : null
    }
    function Pt(e) {
        if (e.tag === 5 || e.tag === 6)
            return e;
        for (e = e.child; e !== null; ) {
            var t = Pt(e);
            if (t !== null)
                return t;
            e = e.sibling
        }
        return null
    }
    var Nt = n.unstable_scheduleCallback
      , Lt = n.unstable_cancelCallback
      , ui = n.unstable_shouldYield
      , Hs = n.unstable_requestPaint
      , Oe = n.unstable_now
      , xt = n.unstable_getCurrentPriorityLevel
      , Rn = n.unstable_ImmediatePriority
      , Vs = n.unstable_UserBlockingPriority
      , cs = n.unstable_NormalPriority
      , fs = n.unstable_LowPriority
      , Gn = n.unstable_IdlePriority
      , Yr = null
      , vn = null;
    function Xr(e) {
        if (vn && typeof vn.onCommitFiberRoot == "function")
            try {
                vn.onCommitFiberRoot(Yr, e, void 0, (e.current.flags & 128) === 128)
            } catch {}
    }
    var Or = Math.clz32 ? Math.clz32 : A1
      , j1 = Math.log
      , O1 = Math.LN2;
    function A1(e) {
        return e >>>= 0,
        e === 0 ? 32 : 31 - (j1(e) / O1 | 0) | 0
    }
    var ea = 64
      , ta = 4194304;
    function Fo(e) {
        switch (e & -e) {
        case 1:
            return 1;
        case 2:
            return 2;
        case 4:
            return 4;
        case 8:
            return 8;
        case 16:
            return 16;
        case 32:
            return 32;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return e & 4194240;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
            return e & 130023424;
        case 134217728:
            return 134217728;
        case 268435456:
            return 268435456;
        case 536870912:
            return 536870912;
        case 1073741824:
            return 1073741824;
        default:
            return e
        }
    }
    function na(e, t) {
        var s = e.pendingLanes;
        if (s === 0)
            return 0;
        var l = 0
          , f = e.suspendedLanes
          , h = e.pingedLanes
          , v = s & 268435455;
        if (v !== 0) {
            var T = v & ~f;
            T !== 0 ? l = Fo(T) : (h &= v,
            h !== 0 && (l = Fo(h)))
        } else
            v = s & ~f,
            v !== 0 ? l = Fo(v) : h !== 0 && (l = Fo(h));
        if (l === 0)
            return 0;
        if (t !== 0 && t !== l && (t & f) === 0 && (f = l & -l,
        h = t & -t,
        f >= h || f === 16 && (h & 4194240) !== 0))
            return t;
        if ((l & 4) !== 0 && (l |= s & 16),
        t = e.entangledLanes,
        t !== 0)
            for (e = e.entanglements,
            t &= l; 0 < t; )
                s = 31 - Or(t),
                f = 1 << s,
                l |= e[s],
                t &= ~f;
        return l
    }
    function D1(e, t) {
        switch (e) {
        case 1:
        case 2:
        case 4:
            return t + 250;
        case 8:
        case 16:
        case 32:
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
            return -1;
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
            return -1;
        default:
            return -1
        }
    }
    function I1(e, t) {
        for (var s = e.suspendedLanes, l = e.pingedLanes, f = e.expirationTimes, h = e.pendingLanes; 0 < h; ) {
            var v = 31 - Or(h)
              , T = 1 << v
              , P = f[v];
            P === -1 ? ((T & s) === 0 || (T & l) !== 0) && (f[v] = D1(T, t)) : P <= t && (e.expiredLanes |= T),
            h &= ~T
        }
    }
    function Ju(e) {
        return e = e.pendingLanes & -1073741825,
        e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
    }
    function uh() {
        var e = ea;
        return ea <<= 1,
        (ea & 4194240) === 0 && (ea = 64),
        e
    }
    function ec(e) {
        for (var t = [], s = 0; 31 > s; s++)
            t.push(e);
        return t
    }
    function Wo(e, t, s) {
        e.pendingLanes |= t,
        t !== 536870912 && (e.suspendedLanes = 0,
        e.pingedLanes = 0),
        e = e.eventTimes,
        t = 31 - Or(t),
        e[t] = s
    }
    function z1(e, t) {
        var s = e.pendingLanes & ~t;
        e.pendingLanes = t,
        e.suspendedLanes = 0,
        e.pingedLanes = 0,
        e.expiredLanes &= t,
        e.mutableReadLanes &= t,
        e.entangledLanes &= t,
        t = e.entanglements;
        var l = e.eventTimes;
        for (e = e.expirationTimes; 0 < s; ) {
            var f = 31 - Or(s)
              , h = 1 << f;
            t[f] = 0,
            l[f] = -1,
            e[f] = -1,
            s &= ~h
        }
    }
    function tc(e, t) {
        var s = e.entangledLanes |= t;
        for (e = e.entanglements; s; ) {
            var l = 31 - Or(s)
              , f = 1 << l;
            f & t | e[l] & t && (e[l] |= t),
            s &= ~f
        }
    }
    var Ye = 0;
    function ch(e) {
        return e &= -e,
        1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1
    }
    var fh, nc, dh, hh, ph, rc = !1, ra = [], Pi = null, Ni = null, bi = null, Bo = new Map, Uo = new Map, Mi = [], F1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
    function mh(e, t) {
        switch (e) {
        case "focusin":
        case "focusout":
            Pi = null;
            break;
        case "dragenter":
        case "dragleave":
            Ni = null;
            break;
        case "mouseover":
        case "mouseout":
            bi = null;
            break;
        case "pointerover":
        case "pointerout":
            Bo.delete(t.pointerId);
            break;
        case "gotpointercapture":
        case "lostpointercapture":
            Uo.delete(t.pointerId)
        }
    }
    function Ho(e, t, s, l, f, h) {
        return e === null || e.nativeEvent !== h ? (e = {
            blockedOn: t,
            domEventName: s,
            eventSystemFlags: l,
            nativeEvent: h,
            targetContainers: [f]
        },
        t !== null && (t = rl(t),
        t !== null && nc(t)),
        e) : (e.eventSystemFlags |= l,
        t = e.targetContainers,
        f !== null && t.indexOf(f) === -1 && t.push(f),
        e)
    }
    function W1(e, t, s, l, f) {
        switch (t) {
        case "focusin":
            return Pi = Ho(Pi, e, t, s, l, f),
            !0;
        case "dragenter":
            return Ni = Ho(Ni, e, t, s, l, f),
            !0;
        case "mouseover":
            return bi = Ho(bi, e, t, s, l, f),
            !0;
        case "pointerover":
            var h = f.pointerId;
            return Bo.set(h, Ho(Bo.get(h) || null, e, t, s, l, f)),
            !0;
        case "gotpointercapture":
            return h = f.pointerId,
            Uo.set(h, Ho(Uo.get(h) || null, e, t, s, l, f)),
            !0
        }
        return !1
    }
    function gh(e) {
        var t = ds(e.target);
        if (t !== null) {
            var s = Fe(t);
            if (s !== null) {
                if (t = s.tag,
                t === 13) {
                    if (t = Mn(s),
                    t !== null) {
                        e.blockedOn = t,
                        ph(e.priority, function() {
                            dh(s)
                        });
                        return
                    }
                } else if (t === 3 && s.stateNode.current.memoizedState.isDehydrated) {
                    e.blockedOn = s.tag === 3 ? s.stateNode.containerInfo : null;
                    return
                }
            }
        }
        e.blockedOn = null
    }
    function ia(e) {
        if (e.blockedOn !== null)
            return !1;
        for (var t = e.targetContainers; 0 < t.length; ) {
            var s = sc(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
            if (s === null) {
                s = e.nativeEvent;
                var l = new s.constructor(s.type,s);
                Lr = l,
                s.target.dispatchEvent(l),
                Lr = null
            } else
                return t = rl(s),
                t !== null && nc(t),
                e.blockedOn = s,
                !1;
            t.shift()
        }
        return !0
    }
    function _h(e, t, s) {
        ia(e) && s.delete(t)
    }
    function B1() {
        rc = !1,
        Pi !== null && ia(Pi) && (Pi = null),
        Ni !== null && ia(Ni) && (Ni = null),
        bi !== null && ia(bi) && (bi = null),
        Bo.forEach(_h),
        Uo.forEach(_h)
    }
    function Vo(e, t) {
        e.blockedOn === t && (e.blockedOn = null,
        rc || (rc = !0,
        n.unstable_scheduleCallback(n.unstable_NormalPriority, B1)))
    }
    function $o(e) {
        function t(f) {
            return Vo(f, e)
        }
        if (0 < ra.length) {
            Vo(ra[0], e);
            for (var s = 1; s < ra.length; s++) {
                var l = ra[s];
                l.blockedOn === e && (l.blockedOn = null)
            }
        }
        for (Pi !== null && Vo(Pi, e),
        Ni !== null && Vo(Ni, e),
        bi !== null && Vo(bi, e),
        Bo.forEach(t),
        Uo.forEach(t),
        s = 0; s < Mi.length; s++)
            l = Mi[s],
            l.blockedOn === e && (l.blockedOn = null);
        for (; 0 < Mi.length && (s = Mi[0],
        s.blockedOn === null); )
            gh(s),
            s.blockedOn === null && Mi.shift()
    }
    var $s = j.ReactCurrentBatchConfig
      , sa = !0;
    function U1(e, t, s, l) {
        var f = Ye
          , h = $s.transition;
        $s.transition = null;
        try {
            Ye = 1,
            ic(e, t, s, l)
        } finally {
            Ye = f,
            $s.transition = h
        }
    }
    function H1(e, t, s, l) {
        var f = Ye
          , h = $s.transition;
        $s.transition = null;
        try {
            Ye = 4,
            ic(e, t, s, l)
        } finally {
            Ye = f,
            $s.transition = h
        }
    }
    function ic(e, t, s, l) {
        if (sa) {
            var f = sc(e, t, s, l);
            if (f === null)
                kc(e, t, l, oa, s),
                mh(e, l);
            else if (W1(f, e, t, s, l))
                l.stopPropagation();
            else if (mh(e, l),
            t & 4 && -1 < F1.indexOf(e)) {
                for (; f !== null; ) {
                    var h = rl(f);
                    if (h !== null && fh(h),
                    h = sc(e, t, s, l),
                    h === null && kc(e, t, l, oa, s),
                    h === f)
                        break;
                    f = h
                }
                f !== null && l.stopPropagation()
            } else
                kc(e, t, l, null, s)
        }
    }
    var oa = null;
    function sc(e, t, s, l) {
        if (oa = null,
        e = Me(l),
        e = ds(e),
        e !== null)
            if (t = Fe(e),
            t === null)
                e = null;
            else if (s = t.tag,
            s === 13) {
                if (e = Mn(t),
                e !== null)
                    return e;
                e = null
            } else if (s === 3) {
                if (t.stateNode.current.memoizedState.isDehydrated)
                    return t.tag === 3 ? t.stateNode.containerInfo : null;
                e = null
            } else
                t !== e && (e = null);
        return oa = e,
        null
    }
    function vh(e) {
        switch (e) {
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "resize":
        case "seeked":
        case "submit":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
            return 1;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "scroll":
        case "toggle":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
            return 4;
        case "message":
            switch (xt()) {
            case Rn:
                return 1;
            case Vs:
                return 4;
            case cs:
            case fs:
                return 16;
            case Gn:
                return 536870912;
            default:
                return 16
            }
        default:
            return 16
        }
    }
    var Ri = null
      , oc = null
      , la = null;
    function yh() {
        if (la)
            return la;
        var e, t = oc, s = t.length, l, f = "value" in Ri ? Ri.value : Ri.textContent, h = f.length;
        for (e = 0; e < s && t[e] === f[e]; e++)
            ;
        var v = s - e;
        for (l = 1; l <= v && t[s - l] === f[h - l]; l++)
            ;
        return la = f.slice(e, 1 < l ? 1 - l : void 0)
    }
    function aa(e) {
        var t = e.keyCode;
        return "charCode" in e ? (e = e.charCode,
        e === 0 && t === 13 && (e = 13)) : e = t,
        e === 10 && (e = 13),
        32 <= e || e === 13 ? e : 0
    }
    function ua() {
        return !0
    }
    function wh() {
        return !1
    }
    function Qn(e) {
        function t(s, l, f, h, v) {
            this._reactName = s,
            this._targetInst = f,
            this.type = l,
            this.nativeEvent = h,
            this.target = v,
            this.currentTarget = null;
            for (var T in e)
                e.hasOwnProperty(T) && (s = e[T],
                this[T] = s ? s(h) : h[T]);
            return this.isDefaultPrevented = (h.defaultPrevented != null ? h.defaultPrevented : h.returnValue === !1) ? ua : wh,
            this.isPropagationStopped = wh,
            this
        }
        return C(t.prototype, {
            preventDefault: function() {
                this.defaultPrevented = !0;
                var s = this.nativeEvent;
                s && (s.preventDefault ? s.preventDefault() : typeof s.returnValue != "unknown" && (s.returnValue = !1),
                this.isDefaultPrevented = ua)
            },
            stopPropagation: function() {
                var s = this.nativeEvent;
                s && (s.stopPropagation ? s.stopPropagation() : typeof s.cancelBubble != "unknown" && (s.cancelBubble = !0),
                this.isPropagationStopped = ua)
            },
            persist: function() {},
            isPersistent: ua
        }),
        t
    }
    var Ys = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function(e) {
            return e.timeStamp || Date.now()
        },
        defaultPrevented: 0,
        isTrusted: 0
    }, lc = Qn(Ys), Yo = C({}, Ys, {
        view: 0,
        detail: 0
    }), V1 = Qn(Yo), ac, uc, Xo, ca = C({}, Yo, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: fc,
        button: 0,
        buttons: 0,
        relatedTarget: function(e) {
            return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
        },
        movementX: function(e) {
            return "movementX" in e ? e.movementX : (e !== Xo && (Xo && e.type === "mousemove" ? (ac = e.screenX - Xo.screenX,
            uc = e.screenY - Xo.screenY) : uc = ac = 0,
            Xo = e),
            ac)
        },
        movementY: function(e) {
            return "movementY" in e ? e.movementY : uc
        }
    }), xh = Qn(ca), $1 = C({}, ca, {
        dataTransfer: 0
    }), Y1 = Qn($1), X1 = C({}, Yo, {
        relatedTarget: 0
    }), cc = Qn(X1), q1 = C({}, Ys, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }), G1 = Qn(q1), Q1 = C({}, Ys, {
        clipboardData: function(e) {
            return "clipboardData" in e ? e.clipboardData : window.clipboardData
        }
    }), K1 = Qn(Q1), Z1 = C({}, Ys, {
        data: 0
    }), kh = Qn(Z1), J1 = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified"
    }, e_ = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta"
    }, t_ = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey"
    };
    function n_(e) {
        var t = this.nativeEvent;
        return t.getModifierState ? t.getModifierState(e) : (e = t_[e]) ? !!t[e] : !1
    }
    function fc() {
        return n_
    }
    var r_ = C({}, Yo, {
        key: function(e) {
            if (e.key) {
                var t = J1[e.key] || e.key;
                if (t !== "Unidentified")
                    return t
            }
            return e.type === "keypress" ? (e = aa(e),
            e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? e_[e.keyCode] || "Unidentified" : ""
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: fc,
        charCode: function(e) {
            return e.type === "keypress" ? aa(e) : 0
        },
        keyCode: function(e) {
            return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        },
        which: function(e) {
            return e.type === "keypress" ? aa(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        }
    })
      , i_ = Qn(r_)
      , s_ = C({}, ca, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0
    })
      , Sh = Qn(s_)
      , o_ = C({}, Yo, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: fc
    })
      , l_ = Qn(o_)
      , a_ = C({}, Ys, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    })
      , u_ = Qn(a_)
      , c_ = C({}, ca, {
        deltaX: function(e) {
            return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0
        },
        deltaY: function(e) {
            return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0
        },
        deltaZ: 0,
        deltaMode: 0
    })
      , f_ = Qn(c_)
      , d_ = [9, 13, 27, 32]
      , dc = d && "CompositionEvent" in window
      , qo = null;
    d && "documentMode" in document && (qo = document.documentMode);
    var h_ = d && "TextEvent" in window && !qo
      , Th = d && (!dc || qo && 8 < qo && 11 >= qo)
      , Ch = " "
      , Eh = !1;
    function Ph(e, t) {
        switch (e) {
        case "keyup":
            return d_.indexOf(t.keyCode) !== -1;
        case "keydown":
            return t.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
            return !0;
        default:
            return !1
        }
    }
    function Nh(e) {
        return e = e.detail,
        typeof e == "object" && "data" in e ? e.data : null
    }
    var Xs = !1;
    function p_(e, t) {
        switch (e) {
        case "compositionend":
            return Nh(t);
        case "keypress":
            return t.which !== 32 ? null : (Eh = !0,
            Ch);
        case "textInput":
            return e = t.data,
            e === Ch && Eh ? null : e;
        default:
            return null
        }
    }
    function m_(e, t) {
        if (Xs)
            return e === "compositionend" || !dc && Ph(e, t) ? (e = yh(),
            la = oc = Ri = null,
            Xs = !1,
            e) : null;
        switch (e) {
        case "paste":
            return null;
        case "keypress":
            if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
                if (t.char && 1 < t.char.length)
                    return t.char;
                if (t.which)
                    return String.fromCharCode(t.which)
            }
            return null;
        case "compositionend":
            return Th && t.locale !== "ko" ? null : t.data;
        default:
            return null
        }
    }
    var g_ = {
        color: !0,
        date: !0,
        datetime: !0,
        "datetime-local": !0,
        email: !0,
        month: !0,
        number: !0,
        password: !0,
        range: !0,
        search: !0,
        tel: !0,
        text: !0,
        time: !0,
        url: !0,
        week: !0
    };
    function bh(e) {
        var t = e && e.nodeName && e.nodeName.toLowerCase();
        return t === "input" ? !!g_[e.type] : t === "textarea"
    }
    function Mh(e, t, s, l) {
        $r(l),
        t = ma(t, "onChange"),
        0 < t.length && (s = new lc("onChange","change",null,s,l),
        e.push({
            event: s,
            listeners: t
        }))
    }
    var Go = null
      , Qo = null;
    function __(e) {
        qh(e, 0)
    }
    function fa(e) {
        var t = Zs(e);
        if (It(t))
            return e
    }
    function v_(e, t) {
        if (e === "change")
            return t
    }
    var Rh = !1;
    if (d) {
        var hc;
        if (d) {
            var pc = "oninput" in document;
            if (!pc) {
                var Lh = document.createElement("div");
                Lh.setAttribute("oninput", "return;"),
                pc = typeof Lh.oninput == "function"
            }
            hc = pc
        } else
            hc = !1;
        Rh = hc && (!document.documentMode || 9 < document.documentMode)
    }
    function jh() {
        Go && (Go.detachEvent("onpropertychange", Oh),
        Qo = Go = null)
    }
    function Oh(e) {
        if (e.propertyName === "value" && fa(Qo)) {
            var t = [];
            Mh(t, Qo, e, Me(e)),
            he(__, t)
        }
    }
    function y_(e, t, s) {
        e === "focusin" ? (jh(),
        Go = t,
        Qo = s,
        Go.attachEvent("onpropertychange", Oh)) : e === "focusout" && jh()
    }
    function w_(e) {
        if (e === "selectionchange" || e === "keyup" || e === "keydown")
            return fa(Qo)
    }
    function x_(e, t) {
        if (e === "click")
            return fa(t)
    }
    function k_(e, t) {
        if (e === "input" || e === "change")
            return fa(t)
    }
    function S_(e, t) {
        return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
    }
    var Ar = typeof Object.is == "function" ? Object.is : S_;
    function Ko(e, t) {
        if (Ar(e, t))
            return !0;
        if (typeof e != "object" || e === null || typeof t != "object" || t === null)
            return !1;
        var s = Object.keys(e)
          , l = Object.keys(t);
        if (s.length !== l.length)
            return !1;
        for (l = 0; l < s.length; l++) {
            var f = s[l];
            if (!p.call(t, f) || !Ar(e[f], t[f]))
                return !1
        }
        return !0
    }
    function Ah(e) {
        for (; e && e.firstChild; )
            e = e.firstChild;
        return e
    }
    function Dh(e, t) {
        var s = Ah(e);
        e = 0;
        for (var l; s; ) {
            if (s.nodeType === 3) {
                if (l = e + s.textContent.length,
                e <= t && l >= t)
                    return {
                        node: s,
                        offset: t - e
                    };
                e = l
            }
            e: {
                for (; s; ) {
                    if (s.nextSibling) {
                        s = s.nextSibling;
                        break e
                    }
                    s = s.parentNode
                }
                s = void 0
            }
            s = Ah(s)
        }
    }
    function Ih(e, t) {
        return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Ih(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
    }
    function zh() {
        for (var e = window, t = je(); t instanceof e.HTMLIFrameElement; ) {
            try {
                var s = typeof t.contentWindow.location.href == "string"
            } catch {
                s = !1
            }
            if (s)
                e = t.contentWindow;
            else
                break;
            t = je(e.document)
        }
        return t
    }
    function mc(e) {
        var t = e && e.nodeName && e.nodeName.toLowerCase();
        return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
    }
    function T_(e) {
        var t = zh()
          , s = e.focusedElem
          , l = e.selectionRange;
        if (t !== s && s && s.ownerDocument && Ih(s.ownerDocument.documentElement, s)) {
            if (l !== null && mc(s)) {
                if (t = l.start,
                e = l.end,
                e === void 0 && (e = t),
                "selectionStart" in s)
                    s.selectionStart = t,
                    s.selectionEnd = Math.min(e, s.value.length);
                else if (e = (t = s.ownerDocument || document) && t.defaultView || window,
                e.getSelection) {
                    e = e.getSelection();
                    var f = s.textContent.length
                      , h = Math.min(l.start, f);
                    l = l.end === void 0 ? h : Math.min(l.end, f),
                    !e.extend && h > l && (f = l,
                    l = h,
                    h = f),
                    f = Dh(s, h);
                    var v = Dh(s, l);
                    f && v && (e.rangeCount !== 1 || e.anchorNode !== f.node || e.anchorOffset !== f.offset || e.focusNode !== v.node || e.focusOffset !== v.offset) && (t = t.createRange(),
                    t.setStart(f.node, f.offset),
                    e.removeAllRanges(),
                    h > l ? (e.addRange(t),
                    e.extend(v.node, v.offset)) : (t.setEnd(v.node, v.offset),
                    e.addRange(t)))
                }
            }
            for (t = [],
            e = s; e = e.parentNode; )
                e.nodeType === 1 && t.push({
                    element: e,
                    left: e.scrollLeft,
                    top: e.scrollTop
                });
            for (typeof s.focus == "function" && s.focus(),
            s = 0; s < t.length; s++)
                e = t[s],
                e.element.scrollLeft = e.left,
                e.element.scrollTop = e.top
        }
    }
    var C_ = d && "documentMode" in document && 11 >= document.documentMode
      , qs = null
      , gc = null
      , Zo = null
      , _c = !1;
    function Fh(e, t, s) {
        var l = s.window === s ? s.document : s.nodeType === 9 ? s : s.ownerDocument;
        _c || qs == null || qs !== je(l) || (l = qs,
        "selectionStart" in l && mc(l) ? l = {
            start: l.selectionStart,
            end: l.selectionEnd
        } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(),
        l = {
            anchorNode: l.anchorNode,
            anchorOffset: l.anchorOffset,
            focusNode: l.focusNode,
            focusOffset: l.focusOffset
        }),
        Zo && Ko(Zo, l) || (Zo = l,
        l = ma(gc, "onSelect"),
        0 < l.length && (t = new lc("onSelect","select",null,t,s),
        e.push({
            event: t,
            listeners: l
        }),
        t.target = qs)))
    }
    function da(e, t) {
        var s = {};
        return s[e.toLowerCase()] = t.toLowerCase(),
        s["Webkit" + e] = "webkit" + t,
        s["Moz" + e] = "moz" + t,
        s
    }
    var Gs = {
        animationend: da("Animation", "AnimationEnd"),
        animationiteration: da("Animation", "AnimationIteration"),
        animationstart: da("Animation", "AnimationStart"),
        transitionend: da("Transition", "TransitionEnd")
    }
      , vc = {}
      , Wh = {};
    d && (Wh = document.createElement("div").style,
    "AnimationEvent" in window || (delete Gs.animationend.animation,
    delete Gs.animationiteration.animation,
    delete Gs.animationstart.animation),
    "TransitionEvent" in window || delete Gs.transitionend.transition);
    function ha(e) {
        if (vc[e])
            return vc[e];
        if (!Gs[e])
            return e;
        var t = Gs[e], s;
        for (s in t)
            if (t.hasOwnProperty(s) && s in Wh)
                return vc[e] = t[s];
        return e
    }
    var Bh = ha("animationend")
      , Uh = ha("animationiteration")
      , Hh = ha("animationstart")
      , Vh = ha("transitionend")
      , $h = new Map
      , Yh = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    function Li(e, t) {
        $h.set(e, t),
        u(t, [e])
    }
    for (var yc = 0; yc < Yh.length; yc++) {
        var wc = Yh[yc]
          , E_ = wc.toLowerCase()
          , P_ = wc[0].toUpperCase() + wc.slice(1);
        Li(E_, "on" + P_)
    }
    Li(Bh, "onAnimationEnd"),
    Li(Uh, "onAnimationIteration"),
    Li(Hh, "onAnimationStart"),
    Li("dblclick", "onDoubleClick"),
    Li("focusin", "onFocus"),
    Li("focusout", "onBlur"),
    Li(Vh, "onTransitionEnd"),
    c("onMouseEnter", ["mouseout", "mouseover"]),
    c("onMouseLeave", ["mouseout", "mouseover"]),
    c("onPointerEnter", ["pointerout", "pointerover"]),
    c("onPointerLeave", ["pointerout", "pointerover"]),
    u("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")),
    u("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),
    u("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    u("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")),
    u("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")),
    u("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var Jo = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
      , N_ = new Set("cancel close invalid load scroll toggle".split(" ").concat(Jo));
    function Xh(e, t, s) {
        var l = e.type || "unknown-event";
        e.currentTarget = s,
        Ze(l, t, void 0, e),
        e.currentTarget = null
    }
    function qh(e, t) {
        t = (t & 4) !== 0;
        for (var s = 0; s < e.length; s++) {
            var l = e[s]
              , f = l.event;
            l = l.listeners;
            e: {
                var h = void 0;
                if (t)
                    for (var v = l.length - 1; 0 <= v; v--) {
                        var T = l[v]
                          , P = T.instance
                          , A = T.currentTarget;
                        if (T = T.listener,
                        P !== h && f.isPropagationStopped())
                            break e;
                        Xh(f, T, A),
                        h = P
                    }
                else
                    for (v = 0; v < l.length; v++) {
                        if (T = l[v],
                        P = T.instance,
                        A = T.currentTarget,
                        T = T.listener,
                        P !== h && f.isPropagationStopped())
                            break e;
                        Xh(f, T, A),
                        h = P
                    }
            }
        }
        if (Re)
            throw e = rt,
            Re = !1,
            rt = null,
            e
    }
    function it(e, t) {
        var s = t[Nc];
        s === void 0 && (s = t[Nc] = new Set);
        var l = e + "__bubble";
        s.has(l) || (Gh(t, e, 2, !1),
        s.add(l))
    }
    function xc(e, t, s) {
        var l = 0;
        t && (l |= 4),
        Gh(s, e, l, t)
    }
    var pa = "_reactListening" + Math.random().toString(36).slice(2);
    function el(e) {
        if (!e[pa]) {
            e[pa] = !0,
            i.forEach(function(s) {
                s !== "selectionchange" && (N_.has(s) || xc(s, !1, e),
                xc(s, !0, e))
            });
            var t = e.nodeType === 9 ? e : e.ownerDocument;
            t === null || t[pa] || (t[pa] = !0,
            xc("selectionchange", !1, t))
        }
    }
    function Gh(e, t, s, l) {
        switch (vh(t)) {
        case 1:
            var f = U1;
            break;
        case 4:
            f = H1;
            break;
        default:
            f = ic
        }
        s = f.bind(null, t, s, e),
        f = void 0,
        !Z || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (f = !0),
        l ? f !== void 0 ? e.addEventListener(t, s, {
            capture: !0,
            passive: f
        }) : e.addEventListener(t, s, !0) : f !== void 0 ? e.addEventListener(t, s, {
            passive: f
        }) : e.addEventListener(t, s, !1)
    }
    function kc(e, t, s, l, f) {
        var h = l;
        if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
            e: for (; ; ) {
                if (l === null)
                    return;
                var v = l.tag;
                if (v === 3 || v === 4) {
                    var T = l.stateNode.containerInfo;
                    if (T === f || T.nodeType === 8 && T.parentNode === f)
                        break;
                    if (v === 4)
                        for (v = l.return; v !== null; ) {
                            var P = v.tag;
                            if ((P === 3 || P === 4) && (P = v.stateNode.containerInfo,
                            P === f || P.nodeType === 8 && P.parentNode === f))
                                return;
                            v = v.return
                        }
                    for (; T !== null; ) {
                        if (v = ds(T),
                        v === null)
                            return;
                        if (P = v.tag,
                        P === 5 || P === 6) {
                            l = h = v;
                            continue e
                        }
                        T = T.parentNode
                    }
                }
                l = l.return
            }
        he(function() {
            var A = h
              , Y = Me(s)
              , q = [];
            e: {
                var $ = $h.get(e);
                if ($ !== void 0) {
                    var ne = lc
                      , se = e;
                    switch (e) {
                    case "keypress":
                        if (aa(s) === 0)
                            break e;
                    case "keydown":
                    case "keyup":
                        ne = i_;
                        break;
                    case "focusin":
                        se = "focus",
                        ne = cc;
                        break;
                    case "focusout":
                        se = "blur",
                        ne = cc;
                        break;
                    case "beforeblur":
                    case "afterblur":
                        ne = cc;
                        break;
                    case "click":
                        if (s.button === 2)
                            break e;
                    case "auxclick":
                    case "dblclick":
                    case "mousedown":
                    case "mousemove":
                    case "mouseup":
                    case "mouseout":
                    case "mouseover":
                    case "contextmenu":
                        ne = xh;
                        break;
                    case "drag":
                    case "dragend":
                    case "dragenter":
                    case "dragexit":
                    case "dragleave":
                    case "dragover":
                    case "dragstart":
                    case "drop":
                        ne = Y1;
                        break;
                    case "touchcancel":
                    case "touchend":
                    case "touchmove":
                    case "touchstart":
                        ne = l_;
                        break;
                    case Bh:
                    case Uh:
                    case Hh:
                        ne = G1;
                        break;
                    case Vh:
                        ne = u_;
                        break;
                    case "scroll":
                        ne = V1;
                        break;
                    case "wheel":
                        ne = f_;
                        break;
                    case "copy":
                    case "cut":
                    case "paste":
                        ne = K1;
                        break;
                    case "gotpointercapture":
                    case "lostpointercapture":
                    case "pointercancel":
                    case "pointerdown":
                    case "pointermove":
                    case "pointerout":
                    case "pointerover":
                    case "pointerup":
                        ne = Sh
                    }
                    var le = (t & 4) !== 0
                      , kt = !le && e === "scroll"
                      , M = le ? $ !== null ? $ + "Capture" : null : $;
                    le = [];
                    for (var b = A, L; b !== null; ) {
                        L = b;
                        var G = L.stateNode;
                        if (L.tag === 5 && G !== null && (L = G,
                        M !== null && (G = ze(b, M),
                        G != null && le.push(tl(b, G, L)))),
                        kt)
                            break;
                        b = b.return
                    }
                    0 < le.length && ($ = new ne($,se,null,s,Y),
                    q.push({
                        event: $,
                        listeners: le
                    }))
                }
            }
            if ((t & 7) === 0) {
                e: {
                    if ($ = e === "mouseover" || e === "pointerover",
                    ne = e === "mouseout" || e === "pointerout",
                    $ && s !== Lr && (se = s.relatedTarget || s.fromElement) && (ds(se) || se[ci]))
                        break e;
                    if ((ne || $) && ($ = Y.window === Y ? Y : ($ = Y.ownerDocument) ? $.defaultView || $.parentWindow : window,
                    ne ? (se = s.relatedTarget || s.toElement,
                    ne = A,
                    se = se ? ds(se) : null,
                    se !== null && (kt = Fe(se),
                    se !== kt || se.tag !== 5 && se.tag !== 6) && (se = null)) : (ne = null,
                    se = A),
                    ne !== se)) {
                        if (le = xh,
                        G = "onMouseLeave",
                        M = "onMouseEnter",
                        b = "mouse",
                        (e === "pointerout" || e === "pointerover") && (le = Sh,
                        G = "onPointerLeave",
                        M = "onPointerEnter",
                        b = "pointer"),
                        kt = ne == null ? $ : Zs(ne),
                        L = se == null ? $ : Zs(se),
                        $ = new le(G,b + "leave",ne,s,Y),
                        $.target = kt,
                        $.relatedTarget = L,
                        G = null,
                        ds(Y) === A && (le = new le(M,b + "enter",se,s,Y),
                        le.target = L,
                        le.relatedTarget = kt,
                        G = le),
                        kt = G,
                        ne && se)
                            t: {
                                for (le = ne,
                                M = se,
                                b = 0,
                                L = le; L; L = Qs(L))
                                    b++;
                                for (L = 0,
                                G = M; G; G = Qs(G))
                                    L++;
                                for (; 0 < b - L; )
                                    le = Qs(le),
                                    b--;
                                for (; 0 < L - b; )
                                    M = Qs(M),
                                    L--;
                                for (; b--; ) {
                                    if (le === M || M !== null && le === M.alternate)
                                        break t;
                                    le = Qs(le),
                                    M = Qs(M)
                                }
                                le = null
                            }
                        else
                            le = null;
                        ne !== null && Qh(q, $, ne, le, !1),
                        se !== null && kt !== null && Qh(q, kt, se, le, !0)
                    }
                }
                e: {
                    if ($ = A ? Zs(A) : window,
                    ne = $.nodeName && $.nodeName.toLowerCase(),
                    ne === "select" || ne === "input" && $.type === "file")
                        var ue = v_;
                    else if (bh($))
                        if (Rh)
                            ue = k_;
                        else {
                            ue = w_;
                            var pe = y_
                        }
                    else
                        (ne = $.nodeName) && ne.toLowerCase() === "input" && ($.type === "checkbox" || $.type === "radio") && (ue = x_);
                    if (ue && (ue = ue(e, A))) {
                        Mh(q, ue, s, Y);
                        break e
                    }
                    pe && pe(e, $, A),
                    e === "focusout" && (pe = $._wrapperState) && pe.controlled && $.type === "number" && Yn($, "number", $.value)
                }
                switch (pe = A ? Zs(A) : window,
                e) {
                case "focusin":
                    (bh(pe) || pe.contentEditable === "true") && (qs = pe,
                    gc = A,
                    Zo = null);
                    break;
                case "focusout":
                    Zo = gc = qs = null;
                    break;
                case "mousedown":
                    _c = !0;
                    break;
                case "contextmenu":
                case "mouseup":
                case "dragend":
                    _c = !1,
                    Fh(q, s, Y);
                    break;
                case "selectionchange":
                    if (C_)
                        break;
                case "keydown":
                case "keyup":
                    Fh(q, s, Y)
                }
                var me;
                if (dc)
                    e: {
                        switch (e) {
                        case "compositionstart":
                            var Ce = "onCompositionStart";
                            break e;
                        case "compositionend":
                            Ce = "onCompositionEnd";
                            break e;
                        case "compositionupdate":
                            Ce = "onCompositionUpdate";
                            break e
                        }
                        Ce = void 0
                    }
                else
                    Xs ? Ph(e, s) && (Ce = "onCompositionEnd") : e === "keydown" && s.keyCode === 229 && (Ce = "onCompositionStart");
                Ce && (Th && s.locale !== "ko" && (Xs || Ce !== "onCompositionStart" ? Ce === "onCompositionEnd" && Xs && (me = yh()) : (Ri = Y,
                oc = "value" in Ri ? Ri.value : Ri.textContent,
                Xs = !0)),
                pe = ma(A, Ce),
                0 < pe.length && (Ce = new kh(Ce,e,null,s,Y),
                q.push({
                    event: Ce,
                    listeners: pe
                }),
                me ? Ce.data = me : (me = Nh(s),
                me !== null && (Ce.data = me)))),
                (me = h_ ? p_(e, s) : m_(e, s)) && (A = ma(A, "onBeforeInput"),
                0 < A.length && (Y = new kh("onBeforeInput","beforeinput",null,s,Y),
                q.push({
                    event: Y,
                    listeners: A
                }),
                Y.data = me))
            }
            qh(q, t)
        })
    }
    function tl(e, t, s) {
        return {
            instance: e,
            listener: t,
            currentTarget: s
        }
    }
    function ma(e, t) {
        for (var s = t + "Capture", l = []; e !== null; ) {
            var f = e
              , h = f.stateNode;
            f.tag === 5 && h !== null && (f = h,
            h = ze(e, s),
            h != null && l.unshift(tl(e, h, f)),
            h = ze(e, t),
            h != null && l.push(tl(e, h, f))),
            e = e.return
        }
        return l
    }
    function Qs(e) {
        if (e === null)
            return null;
        do
            e = e.return;
        while (e && e.tag !== 5);
        return e || null
    }
    function Qh(e, t, s, l, f) {
        for (var h = t._reactName, v = []; s !== null && s !== l; ) {
            var T = s
              , P = T.alternate
              , A = T.stateNode;
            if (P !== null && P === l)
                break;
            T.tag === 5 && A !== null && (T = A,
            f ? (P = ze(s, h),
            P != null && v.unshift(tl(s, P, T))) : f || (P = ze(s, h),
            P != null && v.push(tl(s, P, T)))),
            s = s.return
        }
        v.length !== 0 && e.push({
            event: t,
            listeners: v
        })
    }
    var b_ = /\r\n?/g
      , M_ = /\u0000|\uFFFD/g;
    function Kh(e) {
        return (typeof e == "string" ? e : "" + e).replace(b_, `
`).replace(M_, "")
    }
    function ga(e, t, s) {
        if (t = Kh(t),
        Kh(e) !== t && s)
            throw Error(r(425))
    }
    function _a() {}
    var Sc = null
      , Tc = null;
    function Cc(e, t) {
        return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
    }
    var Ec = typeof setTimeout == "function" ? setTimeout : void 0
      , R_ = typeof clearTimeout == "function" ? clearTimeout : void 0
      , Zh = typeof Promise == "function" ? Promise : void 0
      , L_ = typeof queueMicrotask == "function" ? queueMicrotask : typeof Zh < "u" ? function(e) {
        return Zh.resolve(null).then(e).catch(j_)
    }
    : Ec;
    function j_(e) {
        setTimeout(function() {
            throw e
        })
    }
    function Pc(e, t) {
        var s = t
          , l = 0;
        do {
            var f = s.nextSibling;
            if (e.removeChild(s),
            f && f.nodeType === 8)
                if (s = f.data,
                s === "/$") {
                    if (l === 0) {
                        e.removeChild(f),
                        $o(t);
                        return
                    }
                    l--
                } else
                    s !== "$" && s !== "$?" && s !== "$!" || l++;
            s = f
        } while (s);
        $o(t)
    }
    function ji(e) {
        for (; e != null; e = e.nextSibling) {
            var t = e.nodeType;
            if (t === 1 || t === 3)
                break;
            if (t === 8) {
                if (t = e.data,
                t === "$" || t === "$!" || t === "$?")
                    break;
                if (t === "/$")
                    return null
            }
        }
        return e
    }
    function Jh(e) {
        e = e.previousSibling;
        for (var t = 0; e; ) {
            if (e.nodeType === 8) {
                var s = e.data;
                if (s === "$" || s === "$!" || s === "$?") {
                    if (t === 0)
                        return e;
                    t--
                } else
                    s === "/$" && t++
            }
            e = e.previousSibling
        }
        return null
    }
    var Ks = Math.random().toString(36).slice(2)
      , qr = "__reactFiber$" + Ks
      , nl = "__reactProps$" + Ks
      , ci = "__reactContainer$" + Ks
      , Nc = "__reactEvents$" + Ks
      , O_ = "__reactListeners$" + Ks
      , A_ = "__reactHandles$" + Ks;
    function ds(e) {
        var t = e[qr];
        if (t)
            return t;
        for (var s = e.parentNode; s; ) {
            if (t = s[ci] || s[qr]) {
                if (s = t.alternate,
                t.child !== null || s !== null && s.child !== null)
                    for (e = Jh(e); e !== null; ) {
                        if (s = e[qr])
                            return s;
                        e = Jh(e)
                    }
                return t
            }
            e = s,
            s = e.parentNode
        }
        return null
    }
    function rl(e) {
        return e = e[qr] || e[ci],
        !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e
    }
    function Zs(e) {
        if (e.tag === 5 || e.tag === 6)
            return e.stateNode;
        throw Error(r(33))
    }
    function va(e) {
        return e[nl] || null
    }
    var bc = []
      , Js = -1;
    function Oi(e) {
        return {
            current: e
        }
    }
    function st(e) {
        0 > Js || (e.current = bc[Js],
        bc[Js] = null,
        Js--)
    }
    function et(e, t) {
        Js++,
        bc[Js] = e.current,
        e.current = t
    }
    var Ai = {}
      , sn = Oi(Ai)
      , Ln = Oi(!1)
      , hs = Ai;
    function eo(e, t) {
        var s = e.type.contextTypes;
        if (!s)
            return Ai;
        var l = e.stateNode;
        if (l && l.__reactInternalMemoizedUnmaskedChildContext === t)
            return l.__reactInternalMemoizedMaskedChildContext;
        var f = {}, h;
        for (h in s)
            f[h] = t[h];
        return l && (e = e.stateNode,
        e.__reactInternalMemoizedUnmaskedChildContext = t,
        e.__reactInternalMemoizedMaskedChildContext = f),
        f
    }
    function jn(e) {
        return e = e.childContextTypes,
        e != null
    }
    function ya() {
        st(Ln),
        st(sn)
    }
    function ep(e, t, s) {
        if (sn.current !== Ai)
            throw Error(r(168));
        et(sn, t),
        et(Ln, s)
    }
    function tp(e, t, s) {
        var l = e.stateNode;
        if (t = t.childContextTypes,
        typeof l.getChildContext != "function")
            return s;
        l = l.getChildContext();
        for (var f in l)
            if (!(f in t))
                throw Error(r(108, Te(e) || "Unknown", f));
        return C({}, s, l)
    }
    function wa(e) {
        return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Ai,
        hs = sn.current,
        et(sn, e),
        et(Ln, Ln.current),
        !0
    }
    function np(e, t, s) {
        var l = e.stateNode;
        if (!l)
            throw Error(r(169));
        s ? (e = tp(e, t, hs),
        l.__reactInternalMemoizedMergedChildContext = e,
        st(Ln),
        st(sn),
        et(sn, e)) : st(Ln),
        et(Ln, s)
    }
    var fi = null
      , xa = !1
      , Mc = !1;
    function rp(e) {
        fi === null ? fi = [e] : fi.push(e)
    }
    function D_(e) {
        xa = !0,
        rp(e)
    }
    function Di() {
        if (!Mc && fi !== null) {
            Mc = !0;
            var e = 0
              , t = Ye;
            try {
                var s = fi;
                for (Ye = 1; e < s.length; e++) {
                    var l = s[e];
                    do
                        l = l(!0);
                    while (l !== null)
                }
                fi = null,
                xa = !1
            } catch (f) {
                throw fi !== null && (fi = fi.slice(e + 1)),
                Nt(Rn, Di),
                f
            } finally {
                Ye = t,
                Mc = !1
            }
        }
        return null
    }
    var to = []
      , no = 0
      , ka = null
      , Sa = 0
      , mr = []
      , gr = 0
      , ps = null
      , di = 1
      , hi = "";
    function ms(e, t) {
        to[no++] = Sa,
        to[no++] = ka,
        ka = e,
        Sa = t
    }
    function ip(e, t, s) {
        mr[gr++] = di,
        mr[gr++] = hi,
        mr[gr++] = ps,
        ps = e;
        var l = di;
        e = hi;
        var f = 32 - Or(l) - 1;
        l &= ~(1 << f),
        s += 1;
        var h = 32 - Or(t) + f;
        if (30 < h) {
            var v = f - f % 5;
            h = (l & (1 << v) - 1).toString(32),
            l >>= v,
            f -= v,
            di = 1 << 32 - Or(t) + f | s << f | l,
            hi = h + e
        } else
            di = 1 << h | s << f | l,
            hi = e
    }
    function Rc(e) {
        e.return !== null && (ms(e, 1),
        ip(e, 1, 0))
    }
    function Lc(e) {
        for (; e === ka; )
            ka = to[--no],
            to[no] = null,
            Sa = to[--no],
            to[no] = null;
        for (; e === ps; )
            ps = mr[--gr],
            mr[gr] = null,
            hi = mr[--gr],
            mr[gr] = null,
            di = mr[--gr],
            mr[gr] = null
    }
    var Kn = null
      , Zn = null
      , lt = !1
      , Dr = null;
    function sp(e, t) {
        var s = wr(5, null, null, 0);
        s.elementType = "DELETED",
        s.stateNode = t,
        s.return = e,
        t = e.deletions,
        t === null ? (e.deletions = [s],
        e.flags |= 16) : t.push(s)
    }
    function op(e, t) {
        switch (e.tag) {
        case 5:
            var s = e.type;
            return t = t.nodeType !== 1 || s.toLowerCase() !== t.nodeName.toLowerCase() ? null : t,
            t !== null ? (e.stateNode = t,
            Kn = e,
            Zn = ji(t.firstChild),
            !0) : !1;
        case 6:
            return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t,
            t !== null ? (e.stateNode = t,
            Kn = e,
            Zn = null,
            !0) : !1;
        case 13:
            return t = t.nodeType !== 8 ? null : t,
            t !== null ? (s = ps !== null ? {
                id: di,
                overflow: hi
            } : null,
            e.memoizedState = {
                dehydrated: t,
                treeContext: s,
                retryLane: 1073741824
            },
            s = wr(18, null, null, 0),
            s.stateNode = t,
            s.return = e,
            e.child = s,
            Kn = e,
            Zn = null,
            !0) : !1;
        default:
            return !1
        }
    }
    function jc(e) {
        return (e.mode & 1) !== 0 && (e.flags & 128) === 0
    }
    function Oc(e) {
        if (lt) {
            var t = Zn;
            if (t) {
                var s = t;
                if (!op(e, t)) {
                    if (jc(e))
                        throw Error(r(418));
                    t = ji(s.nextSibling);
                    var l = Kn;
                    t && op(e, t) ? sp(l, s) : (e.flags = e.flags & -4097 | 2,
                    lt = !1,
                    Kn = e)
                }
            } else {
                if (jc(e))
                    throw Error(r(418));
                e.flags = e.flags & -4097 | 2,
                lt = !1,
                Kn = e
            }
        }
    }
    function lp(e) {
        for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
            e = e.return;
        Kn = e
    }
    function Ta(e) {
        if (e !== Kn)
            return !1;
        if (!lt)
            return lp(e),
            lt = !0,
            !1;
        var t;
        if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type,
        t = t !== "head" && t !== "body" && !Cc(e.type, e.memoizedProps)),
        t && (t = Zn)) {
            if (jc(e))
                throw ap(),
                Error(r(418));
            for (; t; )
                sp(e, t),
                t = ji(t.nextSibling)
        }
        if (lp(e),
        e.tag === 13) {
            if (e = e.memoizedState,
            e = e !== null ? e.dehydrated : null,
            !e)
                throw Error(r(317));
            e: {
                for (e = e.nextSibling,
                t = 0; e; ) {
                    if (e.nodeType === 8) {
                        var s = e.data;
                        if (s === "/$") {
                            if (t === 0) {
                                Zn = ji(e.nextSibling);
                                break e
                            }
                            t--
                        } else
                            s !== "$" && s !== "$!" && s !== "$?" || t++
                    }
                    e = e.nextSibling
                }
                Zn = null
            }
        } else
            Zn = Kn ? ji(e.stateNode.nextSibling) : null;
        return !0
    }
    function ap() {
        for (var e = Zn; e; )
            e = ji(e.nextSibling)
    }
    function ro() {
        Zn = Kn = null,
        lt = !1
    }
    function Ac(e) {
        Dr === null ? Dr = [e] : Dr.push(e)
    }
    var I_ = j.ReactCurrentBatchConfig;
    function il(e, t, s) {
        if (e = s.ref,
        e !== null && typeof e != "function" && typeof e != "object") {
            if (s._owner) {
                if (s = s._owner,
                s) {
                    if (s.tag !== 1)
                        throw Error(r(309));
                    var l = s.stateNode
                }
                if (!l)
                    throw Error(r(147, e));
                var f = l
                  , h = "" + e;
                return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === h ? t.ref : (t = function(v) {
                    var T = f.refs;
                    v === null ? delete T[h] : T[h] = v
                }
                ,
                t._stringRef = h,
                t)
            }
            if (typeof e != "string")
                throw Error(r(284));
            if (!s._owner)
                throw Error(r(290, e))
        }
        return e
    }
    function Ca(e, t) {
        throw e = Object.prototype.toString.call(t),
        Error(r(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e))
    }
    function up(e) {
        var t = e._init;
        return t(e._payload)
    }
    function cp(e) {
        function t(M, b) {
            if (e) {
                var L = M.deletions;
                L === null ? (M.deletions = [b],
                M.flags |= 16) : L.push(b)
            }
        }
        function s(M, b) {
            if (!e)
                return null;
            for (; b !== null; )
                t(M, b),
                b = b.sibling;
            return null
        }
        function l(M, b) {
            for (M = new Map; b !== null; )
                b.key !== null ? M.set(b.key, b) : M.set(b.index, b),
                b = b.sibling;
            return M
        }
        function f(M, b) {
            return M = Vi(M, b),
            M.index = 0,
            M.sibling = null,
            M
        }
        function h(M, b, L) {
            return M.index = L,
            e ? (L = M.alternate,
            L !== null ? (L = L.index,
            L < b ? (M.flags |= 2,
            b) : L) : (M.flags |= 2,
            b)) : (M.flags |= 1048576,
            b)
        }
        function v(M) {
            return e && M.alternate === null && (M.flags |= 2),
            M
        }
        function T(M, b, L, G) {
            return b === null || b.tag !== 6 ? (b = Pf(L, M.mode, G),
            b.return = M,
            b) : (b = f(b, L),
            b.return = M,
            b)
        }
        function P(M, b, L, G) {
            var ue = L.type;
            return ue === D ? Y(M, b, L.props.children, G, L.key) : b !== null && (b.elementType === ue || typeof ue == "object" && ue !== null && ue.$$typeof === _e && up(ue) === b.type) ? (G = f(b, L.props),
            G.ref = il(M, b, L),
            G.return = M,
            G) : (G = Ga(L.type, L.key, L.props, null, M.mode, G),
            G.ref = il(M, b, L),
            G.return = M,
            G)
        }
        function A(M, b, L, G) {
            return b === null || b.tag !== 4 || b.stateNode.containerInfo !== L.containerInfo || b.stateNode.implementation !== L.implementation ? (b = Nf(L, M.mode, G),
            b.return = M,
            b) : (b = f(b, L.children || []),
            b.return = M,
            b)
        }
        function Y(M, b, L, G, ue) {
            return b === null || b.tag !== 7 ? (b = Ss(L, M.mode, G, ue),
            b.return = M,
            b) : (b = f(b, L),
            b.return = M,
            b)
        }
        function q(M, b, L) {
            if (typeof b == "string" && b !== "" || typeof b == "number")
                return b = Pf("" + b, M.mode, L),
                b.return = M,
                b;
            if (typeof b == "object" && b !== null) {
                switch (b.$$typeof) {
                case F:
                    return L = Ga(b.type, b.key, b.props, null, M.mode, L),
                    L.ref = il(M, null, b),
                    L.return = M,
                    L;
                case H:
                    return b = Nf(b, M.mode, L),
                    b.return = M,
                    b;
                case _e:
                    var G = b._init;
                    return q(M, G(b._payload), L)
                }
                if (Nn(b) || K(b))
                    return b = Ss(b, M.mode, L, null),
                    b.return = M,
                    b;
                Ca(M, b)
            }
            return null
        }
        function $(M, b, L, G) {
            var ue = b !== null ? b.key : null;
            if (typeof L == "string" && L !== "" || typeof L == "number")
                return ue !== null ? null : T(M, b, "" + L, G);
            if (typeof L == "object" && L !== null) {
                switch (L.$$typeof) {
                case F:
                    return L.key === ue ? P(M, b, L, G) : null;
                case H:
                    return L.key === ue ? A(M, b, L, G) : null;
                case _e:
                    return ue = L._init,
                    $(M, b, ue(L._payload), G)
                }
                if (Nn(L) || K(L))
                    return ue !== null ? null : Y(M, b, L, G, null);
                Ca(M, L)
            }
            return null
        }
        function ne(M, b, L, G, ue) {
            if (typeof G == "string" && G !== "" || typeof G == "number")
                return M = M.get(L) || null,
                T(b, M, "" + G, ue);
            if (typeof G == "object" && G !== null) {
                switch (G.$$typeof) {
                case F:
                    return M = M.get(G.key === null ? L : G.key) || null,
                    P(b, M, G, ue);
                case H:
                    return M = M.get(G.key === null ? L : G.key) || null,
                    A(b, M, G, ue);
                case _e:
                    var pe = G._init;
                    return ne(M, b, L, pe(G._payload), ue)
                }
                if (Nn(G) || K(G))
                    return M = M.get(L) || null,
                    Y(b, M, G, ue, null);
                Ca(b, G)
            }
            return null
        }
        function se(M, b, L, G) {
            for (var ue = null, pe = null, me = b, Ce = b = 0, Ht = null; me !== null && Ce < L.length; Ce++) {
                me.index > Ce ? (Ht = me,
                me = null) : Ht = me.sibling;
                var Ue = $(M, me, L[Ce], G);
                if (Ue === null) {
                    me === null && (me = Ht);
                    break
                }
                e && me && Ue.alternate === null && t(M, me),
                b = h(Ue, b, Ce),
                pe === null ? ue = Ue : pe.sibling = Ue,
                pe = Ue,
                me = Ht
            }
            if (Ce === L.length)
                return s(M, me),
                lt && ms(M, Ce),
                ue;
            if (me === null) {
                for (; Ce < L.length; Ce++)
                    me = q(M, L[Ce], G),
                    me !== null && (b = h(me, b, Ce),
                    pe === null ? ue = me : pe.sibling = me,
                    pe = me);
                return lt && ms(M, Ce),
                ue
            }
            for (me = l(M, me); Ce < L.length; Ce++)
                Ht = ne(me, M, Ce, L[Ce], G),
                Ht !== null && (e && Ht.alternate !== null && me.delete(Ht.key === null ? Ce : Ht.key),
                b = h(Ht, b, Ce),
                pe === null ? ue = Ht : pe.sibling = Ht,
                pe = Ht);
            return e && me.forEach(function($i) {
                return t(M, $i)
            }),
            lt && ms(M, Ce),
            ue
        }
        function le(M, b, L, G) {
            var ue = K(L);
            if (typeof ue != "function")
                throw Error(r(150));
            if (L = ue.call(L),
            L == null)
                throw Error(r(151));
            for (var pe = ue = null, me = b, Ce = b = 0, Ht = null, Ue = L.next(); me !== null && !Ue.done; Ce++,
            Ue = L.next()) {
                me.index > Ce ? (Ht = me,
                me = null) : Ht = me.sibling;
                var $i = $(M, me, Ue.value, G);
                if ($i === null) {
                    me === null && (me = Ht);
                    break
                }
                e && me && $i.alternate === null && t(M, me),
                b = h($i, b, Ce),
                pe === null ? ue = $i : pe.sibling = $i,
                pe = $i,
                me = Ht
            }
            if (Ue.done)
                return s(M, me),
                lt && ms(M, Ce),
                ue;
            if (me === null) {
                for (; !Ue.done; Ce++,
                Ue = L.next())
                    Ue = q(M, Ue.value, G),
                    Ue !== null && (b = h(Ue, b, Ce),
                    pe === null ? ue = Ue : pe.sibling = Ue,
                    pe = Ue);
                return lt && ms(M, Ce),
                ue
            }
            for (me = l(M, me); !Ue.done; Ce++,
            Ue = L.next())
                Ue = ne(me, M, Ce, Ue.value, G),
                Ue !== null && (e && Ue.alternate !== null && me.delete(Ue.key === null ? Ce : Ue.key),
                b = h(Ue, b, Ce),
                pe === null ? ue = Ue : pe.sibling = Ue,
                pe = Ue);
            return e && me.forEach(function(gv) {
                return t(M, gv)
            }),
            lt && ms(M, Ce),
            ue
        }
        function kt(M, b, L, G) {
            if (typeof L == "object" && L !== null && L.type === D && L.key === null && (L = L.props.children),
            typeof L == "object" && L !== null) {
                switch (L.$$typeof) {
                case F:
                    e: {
                        for (var ue = L.key, pe = b; pe !== null; ) {
                            if (pe.key === ue) {
                                if (ue = L.type,
                                ue === D) {
                                    if (pe.tag === 7) {
                                        s(M, pe.sibling),
                                        b = f(pe, L.props.children),
                                        b.return = M,
                                        M = b;
                                        break e
                                    }
                                } else if (pe.elementType === ue || typeof ue == "object" && ue !== null && ue.$$typeof === _e && up(ue) === pe.type) {
                                    s(M, pe.sibling),
                                    b = f(pe, L.props),
                                    b.ref = il(M, pe, L),
                                    b.return = M,
                                    M = b;
                                    break e
                                }
                                s(M, pe);
                                break
                            } else
                                t(M, pe);
                            pe = pe.sibling
                        }
                        L.type === D ? (b = Ss(L.props.children, M.mode, G, L.key),
                        b.return = M,
                        M = b) : (G = Ga(L.type, L.key, L.props, null, M.mode, G),
                        G.ref = il(M, b, L),
                        G.return = M,
                        M = G)
                    }
                    return v(M);
                case H:
                    e: {
                        for (pe = L.key; b !== null; ) {
                            if (b.key === pe)
                                if (b.tag === 4 && b.stateNode.containerInfo === L.containerInfo && b.stateNode.implementation === L.implementation) {
                                    s(M, b.sibling),
                                    b = f(b, L.children || []),
                                    b.return = M,
                                    M = b;
                                    break e
                                } else {
                                    s(M, b);
                                    break
                                }
                            else
                                t(M, b);
                            b = b.sibling
                        }
                        b = Nf(L, M.mode, G),
                        b.return = M,
                        M = b
                    }
                    return v(M);
                case _e:
                    return pe = L._init,
                    kt(M, b, pe(L._payload), G)
                }
                if (Nn(L))
                    return se(M, b, L, G);
                if (K(L))
                    return le(M, b, L, G);
                Ca(M, L)
            }
            return typeof L == "string" && L !== "" || typeof L == "number" ? (L = "" + L,
            b !== null && b.tag === 6 ? (s(M, b.sibling),
            b = f(b, L),
            b.return = M,
            M = b) : (s(M, b),
            b = Pf(L, M.mode, G),
            b.return = M,
            M = b),
            v(M)) : s(M, b)
        }
        return kt
    }
    var io = cp(!0)
      , fp = cp(!1)
      , Ea = Oi(null)
      , Pa = null
      , so = null
      , Dc = null;
    function Ic() {
        Dc = so = Pa = null
    }
    function zc(e) {
        var t = Ea.current;
        st(Ea),
        e._currentValue = t
    }
    function Fc(e, t, s) {
        for (; e !== null; ) {
            var l = e.alternate;
            if ((e.childLanes & t) !== t ? (e.childLanes |= t,
            l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t),
            e === s)
                break;
            e = e.return
        }
    }
    function oo(e, t) {
        Pa = e,
        Dc = so = null,
        e = e.dependencies,
        e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (On = !0),
        e.firstContext = null)
    }
    function _r(e) {
        var t = e._currentValue;
        if (Dc !== e)
            if (e = {
                context: e,
                memoizedValue: t,
                next: null
            },
            so === null) {
                if (Pa === null)
                    throw Error(r(308));
                so = e,
                Pa.dependencies = {
                    lanes: 0,
                    firstContext: e
                }
            } else
                so = so.next = e;
        return t
    }
    var gs = null;
    function Wc(e) {
        gs === null ? gs = [e] : gs.push(e)
    }
    function dp(e, t, s, l) {
        var f = t.interleaved;
        return f === null ? (s.next = s,
        Wc(t)) : (s.next = f.next,
        f.next = s),
        t.interleaved = s,
        pi(e, l)
    }
    function pi(e, t) {
        e.lanes |= t;
        var s = e.alternate;
        for (s !== null && (s.lanes |= t),
        s = e,
        e = e.return; e !== null; )
            e.childLanes |= t,
            s = e.alternate,
            s !== null && (s.childLanes |= t),
            s = e,
            e = e.return;
        return s.tag === 3 ? s.stateNode : null
    }
    var Ii = !1;
    function Bc(e) {
        e.updateQueue = {
            baseState: e.memoizedState,
            firstBaseUpdate: null,
            lastBaseUpdate: null,
            shared: {
                pending: null,
                interleaved: null,
                lanes: 0
            },
            effects: null
        }
    }
    function hp(e, t) {
        e = e.updateQueue,
        t.updateQueue === e && (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            effects: e.effects
        })
    }
    function mi(e, t) {
        return {
            eventTime: e,
            lane: t,
            tag: 0,
            payload: null,
            callback: null,
            next: null
        }
    }
    function zi(e, t, s) {
        var l = e.updateQueue;
        if (l === null)
            return null;
        if (l = l.shared,
        (Be & 2) !== 0) {
            var f = l.pending;
            return f === null ? t.next = t : (t.next = f.next,
            f.next = t),
            l.pending = t,
            pi(e, s)
        }
        return f = l.interleaved,
        f === null ? (t.next = t,
        Wc(l)) : (t.next = f.next,
        f.next = t),
        l.interleaved = t,
        pi(e, s)
    }
    function Na(e, t, s) {
        if (t = t.updateQueue,
        t !== null && (t = t.shared,
        (s & 4194240) !== 0)) {
            var l = t.lanes;
            l &= e.pendingLanes,
            s |= l,
            t.lanes = s,
            tc(e, s)
        }
    }
    function pp(e, t) {
        var s = e.updateQueue
          , l = e.alternate;
        if (l !== null && (l = l.updateQueue,
        s === l)) {
            var f = null
              , h = null;
            if (s = s.firstBaseUpdate,
            s !== null) {
                do {
                    var v = {
                        eventTime: s.eventTime,
                        lane: s.lane,
                        tag: s.tag,
                        payload: s.payload,
                        callback: s.callback,
                        next: null
                    };
                    h === null ? f = h = v : h = h.next = v,
                    s = s.next
                } while (s !== null);
                h === null ? f = h = t : h = h.next = t
            } else
                f = h = t;
            s = {
                baseState: l.baseState,
                firstBaseUpdate: f,
                lastBaseUpdate: h,
                shared: l.shared,
                effects: l.effects
            },
            e.updateQueue = s;
            return
        }
        e = s.lastBaseUpdate,
        e === null ? s.firstBaseUpdate = t : e.next = t,
        s.lastBaseUpdate = t
    }
    function ba(e, t, s, l) {
        var f = e.updateQueue;
        Ii = !1;
        var h = f.firstBaseUpdate
          , v = f.lastBaseUpdate
          , T = f.shared.pending;
        if (T !== null) {
            f.shared.pending = null;
            var P = T
              , A = P.next;
            P.next = null,
            v === null ? h = A : v.next = A,
            v = P;
            var Y = e.alternate;
            Y !== null && (Y = Y.updateQueue,
            T = Y.lastBaseUpdate,
            T !== v && (T === null ? Y.firstBaseUpdate = A : T.next = A,
            Y.lastBaseUpdate = P))
        }
        if (h !== null) {
            var q = f.baseState;
            v = 0,
            Y = A = P = null,
            T = h;
            do {
                var $ = T.lane
                  , ne = T.eventTime;
                if ((l & $) === $) {
                    Y !== null && (Y = Y.next = {
                        eventTime: ne,
                        lane: 0,
                        tag: T.tag,
                        payload: T.payload,
                        callback: T.callback,
                        next: null
                    });
                    e: {
                        var se = e
                          , le = T;
                        switch ($ = t,
                        ne = s,
                        le.tag) {
                        case 1:
                            if (se = le.payload,
                            typeof se == "function") {
                                q = se.call(ne, q, $);
                                break e
                            }
                            q = se;
                            break e;
                        case 3:
                            se.flags = se.flags & -65537 | 128;
                        case 0:
                            if (se = le.payload,
                            $ = typeof se == "function" ? se.call(ne, q, $) : se,
                            $ == null)
                                break e;
                            q = C({}, q, $);
                            break e;
                        case 2:
                            Ii = !0
                        }
                    }
                    T.callback !== null && T.lane !== 0 && (e.flags |= 64,
                    $ = f.effects,
                    $ === null ? f.effects = [T] : $.push(T))
                } else
                    ne = {
                        eventTime: ne,
                        lane: $,
                        tag: T.tag,
                        payload: T.payload,
                        callback: T.callback,
                        next: null
                    },
                    Y === null ? (A = Y = ne,
                    P = q) : Y = Y.next = ne,
                    v |= $;
                if (T = T.next,
                T === null) {
                    if (T = f.shared.pending,
                    T === null)
                        break;
                    $ = T,
                    T = $.next,
                    $.next = null,
                    f.lastBaseUpdate = $,
                    f.shared.pending = null
                }
            } while (!0);
            if (Y === null && (P = q),
            f.baseState = P,
            f.firstBaseUpdate = A,
            f.lastBaseUpdate = Y,
            t = f.shared.interleaved,
            t !== null) {
                f = t;
                do
                    v |= f.lane,
                    f = f.next;
                while (f !== t)
            } else
                h === null && (f.shared.lanes = 0);
            ys |= v,
            e.lanes = v,
            e.memoizedState = q
        }
    }
    function mp(e, t, s) {
        if (e = t.effects,
        t.effects = null,
        e !== null)
            for (t = 0; t < e.length; t++) {
                var l = e[t]
                  , f = l.callback;
                if (f !== null) {
                    if (l.callback = null,
                    l = s,
                    typeof f != "function")
                        throw Error(r(191, f));
                    f.call(l)
                }
            }
    }
    var sl = {}
      , Gr = Oi(sl)
      , ol = Oi(sl)
      , ll = Oi(sl);
    function _s(e) {
        if (e === sl)
            throw Error(r(174));
        return e
    }
    function Uc(e, t) {
        switch (et(ll, t),
        et(ol, e),
        et(Gr, sl),
        e = t.nodeType,
        e) {
        case 9:
        case 11:
            t = (t = t.documentElement) ? t.namespaceURI : nt(null, "");
            break;
        default:
            e = e === 8 ? t.parentNode : t,
            t = e.namespaceURI || null,
            e = e.tagName,
            t = nt(t, e)
        }
        st(Gr),
        et(Gr, t)
    }
    function lo() {
        st(Gr),
        st(ol),
        st(ll)
    }
    function gp(e) {
        _s(ll.current);
        var t = _s(Gr.current)
          , s = nt(t, e.type);
        t !== s && (et(ol, e),
        et(Gr, s))
    }
    function Hc(e) {
        ol.current === e && (st(Gr),
        st(ol))
    }
    var ct = Oi(0);
    function Ma(e) {
        for (var t = e; t !== null; ) {
            if (t.tag === 13) {
                var s = t.memoizedState;
                if (s !== null && (s = s.dehydrated,
                s === null || s.data === "$?" || s.data === "$!"))
                    return t
            } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
                if ((t.flags & 128) !== 0)
                    return t
            } else if (t.child !== null) {
                t.child.return = t,
                t = t.child;
                continue
            }
            if (t === e)
                break;
            for (; t.sibling === null; ) {
                if (t.return === null || t.return === e)
                    return null;
                t = t.return
            }
            t.sibling.return = t.return,
            t = t.sibling
        }
        return null
    }
    var Vc = [];
    function $c() {
        for (var e = 0; e < Vc.length; e++)
            Vc[e]._workInProgressVersionPrimary = null;
        Vc.length = 0
    }
    var Ra = j.ReactCurrentDispatcher
      , Yc = j.ReactCurrentBatchConfig
      , vs = 0
      , ft = null
      , jt = null
      , Bt = null
      , La = !1
      , al = !1
      , ul = 0
      , z_ = 0;
    function on() {
        throw Error(r(321))
    }
    function Xc(e, t) {
        if (t === null)
            return !1;
        for (var s = 0; s < t.length && s < e.length; s++)
            if (!Ar(e[s], t[s]))
                return !1;
        return !0
    }
    function qc(e, t, s, l, f, h) {
        if (vs = h,
        ft = t,
        t.memoizedState = null,
        t.updateQueue = null,
        t.lanes = 0,
        Ra.current = e === null || e.memoizedState === null ? U_ : H_,
        e = s(l, f),
        al) {
            h = 0;
            do {
                if (al = !1,
                ul = 0,
                25 <= h)
                    throw Error(r(301));
                h += 1,
                Bt = jt = null,
                t.updateQueue = null,
                Ra.current = V_,
                e = s(l, f)
            } while (al)
        }
        if (Ra.current = Aa,
        t = jt !== null && jt.next !== null,
        vs = 0,
        Bt = jt = ft = null,
        La = !1,
        t)
            throw Error(r(300));
        return e
    }
    function Gc() {
        var e = ul !== 0;
        return ul = 0,
        e
    }
    function Qr() {
        var e = {
            memoizedState: null,
            baseState: null,
            baseQueue: null,
            queue: null,
            next: null
        };
        return Bt === null ? ft.memoizedState = Bt = e : Bt = Bt.next = e,
        Bt
    }
    function vr() {
        if (jt === null) {
            var e = ft.alternate;
            e = e !== null ? e.memoizedState : null
        } else
            e = jt.next;
        var t = Bt === null ? ft.memoizedState : Bt.next;
        if (t !== null)
            Bt = t,
            jt = e;
        else {
            if (e === null)
                throw Error(r(310));
            jt = e,
            e = {
                memoizedState: jt.memoizedState,
                baseState: jt.baseState,
                baseQueue: jt.baseQueue,
                queue: jt.queue,
                next: null
            },
            Bt === null ? ft.memoizedState = Bt = e : Bt = Bt.next = e
        }
        return Bt
    }
    function cl(e, t) {
        return typeof t == "function" ? t(e) : t
    }
    function Qc(e) {
        var t = vr()
          , s = t.queue;
        if (s === null)
            throw Error(r(311));
        s.lastRenderedReducer = e;
        var l = jt
          , f = l.baseQueue
          , h = s.pending;
        if (h !== null) {
            if (f !== null) {
                var v = f.next;
                f.next = h.next,
                h.next = v
            }
            l.baseQueue = f = h,
            s.pending = null
        }
        if (f !== null) {
            h = f.next,
            l = l.baseState;
            var T = v = null
              , P = null
              , A = h;
            do {
                var Y = A.lane;
                if ((vs & Y) === Y)
                    P !== null && (P = P.next = {
                        lane: 0,
                        action: A.action,
                        hasEagerState: A.hasEagerState,
                        eagerState: A.eagerState,
                        next: null
                    }),
                    l = A.hasEagerState ? A.eagerState : e(l, A.action);
                else {
                    var q = {
                        lane: Y,
                        action: A.action,
                        hasEagerState: A.hasEagerState,
                        eagerState: A.eagerState,
                        next: null
                    };
                    P === null ? (T = P = q,
                    v = l) : P = P.next = q,
                    ft.lanes |= Y,
                    ys |= Y
                }
                A = A.next
            } while (A !== null && A !== h);
            P === null ? v = l : P.next = T,
            Ar(l, t.memoizedState) || (On = !0),
            t.memoizedState = l,
            t.baseState = v,
            t.baseQueue = P,
            s.lastRenderedState = l
        }
        if (e = s.interleaved,
        e !== null) {
            f = e;
            do
                h = f.lane,
                ft.lanes |= h,
                ys |= h,
                f = f.next;
            while (f !== e)
        } else
            f === null && (s.lanes = 0);
        return [t.memoizedState, s.dispatch]
    }
    function Kc(e) {
        var t = vr()
          , s = t.queue;
        if (s === null)
            throw Error(r(311));
        s.lastRenderedReducer = e;
        var l = s.dispatch
          , f = s.pending
          , h = t.memoizedState;
        if (f !== null) {
            s.pending = null;
            var v = f = f.next;
            do
                h = e(h, v.action),
                v = v.next;
            while (v !== f);
            Ar(h, t.memoizedState) || (On = !0),
            t.memoizedState = h,
            t.baseQueue === null && (t.baseState = h),
            s.lastRenderedState = h
        }
        return [h, l]
    }
    function _p() {}
    function vp(e, t) {
        var s = ft
          , l = vr()
          , f = t()
          , h = !Ar(l.memoizedState, f);
        if (h && (l.memoizedState = f,
        On = !0),
        l = l.queue,
        Zc(xp.bind(null, s, l, e), [e]),
        l.getSnapshot !== t || h || Bt !== null && Bt.memoizedState.tag & 1) {
            if (s.flags |= 2048,
            fl(9, wp.bind(null, s, l, f, t), void 0, null),
            Ut === null)
                throw Error(r(349));
            (vs & 30) !== 0 || yp(s, t, f)
        }
        return f
    }
    function yp(e, t, s) {
        e.flags |= 16384,
        e = {
            getSnapshot: t,
            value: s
        },
        t = ft.updateQueue,
        t === null ? (t = {
            lastEffect: null,
            stores: null
        },
        ft.updateQueue = t,
        t.stores = [e]) : (s = t.stores,
        s === null ? t.stores = [e] : s.push(e))
    }
    function wp(e, t, s, l) {
        t.value = s,
        t.getSnapshot = l,
        kp(t) && Sp(e)
    }
    function xp(e, t, s) {
        return s(function() {
            kp(t) && Sp(e)
        })
    }
    function kp(e) {
        var t = e.getSnapshot;
        e = e.value;
        try {
            var s = t();
            return !Ar(e, s)
        } catch {
            return !0
        }
    }
    function Sp(e) {
        var t = pi(e, 1);
        t !== null && Wr(t, e, 1, -1)
    }
    function Tp(e) {
        var t = Qr();
        return typeof e == "function" && (e = e()),
        t.memoizedState = t.baseState = e,
        e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: cl,
            lastRenderedState: e
        },
        t.queue = e,
        e = e.dispatch = B_.bind(null, ft, e),
        [t.memoizedState, e]
    }
    function fl(e, t, s, l) {
        return e = {
            tag: e,
            create: t,
            destroy: s,
            deps: l,
            next: null
        },
        t = ft.updateQueue,
        t === null ? (t = {
            lastEffect: null,
            stores: null
        },
        ft.updateQueue = t,
        t.lastEffect = e.next = e) : (s = t.lastEffect,
        s === null ? t.lastEffect = e.next = e : (l = s.next,
        s.next = e,
        e.next = l,
        t.lastEffect = e)),
        e
    }
    function Cp() {
        return vr().memoizedState
    }
    function ja(e, t, s, l) {
        var f = Qr();
        ft.flags |= e,
        f.memoizedState = fl(1 | t, s, void 0, l === void 0 ? null : l)
    }
    function Oa(e, t, s, l) {
        var f = vr();
        l = l === void 0 ? null : l;
        var h = void 0;
        if (jt !== null) {
            var v = jt.memoizedState;
            if (h = v.destroy,
            l !== null && Xc(l, v.deps)) {
                f.memoizedState = fl(t, s, h, l);
                return
            }
        }
        ft.flags |= e,
        f.memoizedState = fl(1 | t, s, h, l)
    }
    function Ep(e, t) {
        return ja(8390656, 8, e, t)
    }
    function Zc(e, t) {
        return Oa(2048, 8, e, t)
    }
    function Pp(e, t) {
        return Oa(4, 2, e, t)
    }
    function Np(e, t) {
        return Oa(4, 4, e, t)
    }
    function bp(e, t) {
        if (typeof t == "function")
            return e = e(),
            t(e),
            function() {
                t(null)
            }
            ;
        if (t != null)
            return e = e(),
            t.current = e,
            function() {
                t.current = null
            }
    }
    function Mp(e, t, s) {
        return s = s != null ? s.concat([e]) : null,
        Oa(4, 4, bp.bind(null, t, e), s)
    }
    function Jc() {}
    function Rp(e, t) {
        var s = vr();
        t = t === void 0 ? null : t;
        var l = s.memoizedState;
        return l !== null && t !== null && Xc(t, l[1]) ? l[0] : (s.memoizedState = [e, t],
        e)
    }
    function Lp(e, t) {
        var s = vr();
        t = t === void 0 ? null : t;
        var l = s.memoizedState;
        return l !== null && t !== null && Xc(t, l[1]) ? l[0] : (e = e(),
        s.memoizedState = [e, t],
        e)
    }
    function jp(e, t, s) {
        return (vs & 21) === 0 ? (e.baseState && (e.baseState = !1,
        On = !0),
        e.memoizedState = s) : (Ar(s, t) || (s = uh(),
        ft.lanes |= s,
        ys |= s,
        e.baseState = !0),
        t)
    }
    function F_(e, t) {
        var s = Ye;
        Ye = s !== 0 && 4 > s ? s : 4,
        e(!0);
        var l = Yc.transition;
        Yc.transition = {};
        try {
            e(!1),
            t()
        } finally {
            Ye = s,
            Yc.transition = l
        }
    }
    function Op() {
        return vr().memoizedState
    }
    function W_(e, t, s) {
        var l = Ui(e);
        if (s = {
            lane: l,
            action: s,
            hasEagerState: !1,
            eagerState: null,
            next: null
        },
        Ap(e))
            Dp(t, s);
        else if (s = dp(e, t, s, l),
        s !== null) {
            var f = wn();
            Wr(s, e, l, f),
            Ip(s, t, l)
        }
    }
    function B_(e, t, s) {
        var l = Ui(e)
          , f = {
            lane: l,
            action: s,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
        if (Ap(e))
            Dp(t, f);
        else {
            var h = e.alternate;
            if (e.lanes === 0 && (h === null || h.lanes === 0) && (h = t.lastRenderedReducer,
            h !== null))
                try {
                    var v = t.lastRenderedState
                      , T = h(v, s);
                    if (f.hasEagerState = !0,
                    f.eagerState = T,
                    Ar(T, v)) {
                        var P = t.interleaved;
                        P === null ? (f.next = f,
                        Wc(t)) : (f.next = P.next,
                        P.next = f),
                        t.interleaved = f;
                        return
                    }
                } catch {} finally {}
            s = dp(e, t, f, l),
            s !== null && (f = wn(),
            Wr(s, e, l, f),
            Ip(s, t, l))
        }
    }
    function Ap(e) {
        var t = e.alternate;
        return e === ft || t !== null && t === ft
    }
    function Dp(e, t) {
        al = La = !0;
        var s = e.pending;
        s === null ? t.next = t : (t.next = s.next,
        s.next = t),
        e.pending = t
    }
    function Ip(e, t, s) {
        if ((s & 4194240) !== 0) {
            var l = t.lanes;
            l &= e.pendingLanes,
            s |= l,
            t.lanes = s,
            tc(e, s)
        }
    }
    var Aa = {
        readContext: _r,
        useCallback: on,
        useContext: on,
        useEffect: on,
        useImperativeHandle: on,
        useInsertionEffect: on,
        useLayoutEffect: on,
        useMemo: on,
        useReducer: on,
        useRef: on,
        useState: on,
        useDebugValue: on,
        useDeferredValue: on,
        useTransition: on,
        useMutableSource: on,
        useSyncExternalStore: on,
        useId: on,
        unstable_isNewReconciler: !1
    }
      , U_ = {
        readContext: _r,
        useCallback: function(e, t) {
            return Qr().memoizedState = [e, t === void 0 ? null : t],
            e
        },
        useContext: _r,
        useEffect: Ep,
        useImperativeHandle: function(e, t, s) {
            return s = s != null ? s.concat([e]) : null,
            ja(4194308, 4, bp.bind(null, t, e), s)
        },
        useLayoutEffect: function(e, t) {
            return ja(4194308, 4, e, t)
        },
        useInsertionEffect: function(e, t) {
            return ja(4, 2, e, t)
        },
        useMemo: function(e, t) {
            var s = Qr();
            return t = t === void 0 ? null : t,
            e = e(),
            s.memoizedState = [e, t],
            e
        },
        useReducer: function(e, t, s) {
            var l = Qr();
            return t = s !== void 0 ? s(t) : t,
            l.memoizedState = l.baseState = t,
            e = {
                pending: null,
                interleaved: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: e,
                lastRenderedState: t
            },
            l.queue = e,
            e = e.dispatch = W_.bind(null, ft, e),
            [l.memoizedState, e]
        },
        useRef: function(e) {
            var t = Qr();
            return e = {
                current: e
            },
            t.memoizedState = e
        },
        useState: Tp,
        useDebugValue: Jc,
        useDeferredValue: function(e) {
            return Qr().memoizedState = e
        },
        useTransition: function() {
            var e = Tp(!1)
              , t = e[0];
            return e = F_.bind(null, e[1]),
            Qr().memoizedState = e,
            [t, e]
        },
        useMutableSource: function() {},
        useSyncExternalStore: function(e, t, s) {
            var l = ft
              , f = Qr();
            if (lt) {
                if (s === void 0)
                    throw Error(r(407));
                s = s()
            } else {
                if (s = t(),
                Ut === null)
                    throw Error(r(349));
                (vs & 30) !== 0 || yp(l, t, s)
            }
            f.memoizedState = s;
            var h = {
                value: s,
                getSnapshot: t
            };
            return f.queue = h,
            Ep(xp.bind(null, l, h, e), [e]),
            l.flags |= 2048,
            fl(9, wp.bind(null, l, h, s, t), void 0, null),
            s
        },
        useId: function() {
            var e = Qr()
              , t = Ut.identifierPrefix;
            if (lt) {
                var s = hi
                  , l = di;
                s = (l & ~(1 << 32 - Or(l) - 1)).toString(32) + s,
                t = ":" + t + "R" + s,
                s = ul++,
                0 < s && (t += "H" + s.toString(32)),
                t += ":"
            } else
                s = z_++,
                t = ":" + t + "r" + s.toString(32) + ":";
            return e.memoizedState = t
        },
        unstable_isNewReconciler: !1
    }
      , H_ = {
        readContext: _r,
        useCallback: Rp,
        useContext: _r,
        useEffect: Zc,
        useImperativeHandle: Mp,
        useInsertionEffect: Pp,
        useLayoutEffect: Np,
        useMemo: Lp,
        useReducer: Qc,
        useRef: Cp,
        useState: function() {
            return Qc(cl)
        },
        useDebugValue: Jc,
        useDeferredValue: function(e) {
            var t = vr();
            return jp(t, jt.memoizedState, e)
        },
        useTransition: function() {
            var e = Qc(cl)[0]
              , t = vr().memoizedState;
            return [e, t]
        },
        useMutableSource: _p,
        useSyncExternalStore: vp,
        useId: Op,
        unstable_isNewReconciler: !1
    }
      , V_ = {
        readContext: _r,
        useCallback: Rp,
        useContext: _r,
        useEffect: Zc,
        useImperativeHandle: Mp,
        useInsertionEffect: Pp,
        useLayoutEffect: Np,
        useMemo: Lp,
        useReducer: Kc,
        useRef: Cp,
        useState: function() {
            return Kc(cl)
        },
        useDebugValue: Jc,
        useDeferredValue: function(e) {
            var t = vr();
            return jt === null ? t.memoizedState = e : jp(t, jt.memoizedState, e)
        },
        useTransition: function() {
            var e = Kc(cl)[0]
              , t = vr().memoizedState;
            return [e, t]
        },
        useMutableSource: _p,
        useSyncExternalStore: vp,
        useId: Op,
        unstable_isNewReconciler: !1
    };
    function Ir(e, t) {
        if (e && e.defaultProps) {
            t = C({}, t),
            e = e.defaultProps;
            for (var s in e)
                t[s] === void 0 && (t[s] = e[s]);
            return t
        }
        return t
    }
    function ef(e, t, s, l) {
        t = e.memoizedState,
        s = s(l, t),
        s = s == null ? t : C({}, t, s),
        e.memoizedState = s,
        e.lanes === 0 && (e.updateQueue.baseState = s)
    }
    var Da = {
        isMounted: function(e) {
            return (e = e._reactInternals) ? Fe(e) === e : !1
        },
        enqueueSetState: function(e, t, s) {
            e = e._reactInternals;
            var l = wn()
              , f = Ui(e)
              , h = mi(l, f);
            h.payload = t,
            s != null && (h.callback = s),
            t = zi(e, h, f),
            t !== null && (Wr(t, e, f, l),
            Na(t, e, f))
        },
        enqueueReplaceState: function(e, t, s) {
            e = e._reactInternals;
            var l = wn()
              , f = Ui(e)
              , h = mi(l, f);
            h.tag = 1,
            h.payload = t,
            s != null && (h.callback = s),
            t = zi(e, h, f),
            t !== null && (Wr(t, e, f, l),
            Na(t, e, f))
        },
        enqueueForceUpdate: function(e, t) {
            e = e._reactInternals;
            var s = wn()
              , l = Ui(e)
              , f = mi(s, l);
            f.tag = 2,
            t != null && (f.callback = t),
            t = zi(e, f, l),
            t !== null && (Wr(t, e, l, s),
            Na(t, e, l))
        }
    };
    function zp(e, t, s, l, f, h, v) {
        return e = e.stateNode,
        typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, h, v) : t.prototype && t.prototype.isPureReactComponent ? !Ko(s, l) || !Ko(f, h) : !0
    }
    function Fp(e, t, s) {
        var l = !1
          , f = Ai
          , h = t.contextType;
        return typeof h == "object" && h !== null ? h = _r(h) : (f = jn(t) ? hs : sn.current,
        l = t.contextTypes,
        h = (l = l != null) ? eo(e, f) : Ai),
        t = new t(s,h),
        e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null,
        t.updater = Da,
        e.stateNode = t,
        t._reactInternals = e,
        l && (e = e.stateNode,
        e.__reactInternalMemoizedUnmaskedChildContext = f,
        e.__reactInternalMemoizedMaskedChildContext = h),
        t
    }
    function Wp(e, t, s, l) {
        e = t.state,
        typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(s, l),
        typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(s, l),
        t.state !== e && Da.enqueueReplaceState(t, t.state, null)
    }
    function tf(e, t, s, l) {
        var f = e.stateNode;
        f.props = s,
        f.state = e.memoizedState,
        f.refs = {},
        Bc(e);
        var h = t.contextType;
        typeof h == "object" && h !== null ? f.context = _r(h) : (h = jn(t) ? hs : sn.current,
        f.context = eo(e, h)),
        f.state = e.memoizedState,
        h = t.getDerivedStateFromProps,
        typeof h == "function" && (ef(e, t, h, s),
        f.state = e.memoizedState),
        typeof t.getDerivedStateFromProps == "function" || typeof f.getSnapshotBeforeUpdate == "function" || typeof f.UNSAFE_componentWillMount != "function" && typeof f.componentWillMount != "function" || (t = f.state,
        typeof f.componentWillMount == "function" && f.componentWillMount(),
        typeof f.UNSAFE_componentWillMount == "function" && f.UNSAFE_componentWillMount(),
        t !== f.state && Da.enqueueReplaceState(f, f.state, null),
        ba(e, s, f, l),
        f.state = e.memoizedState),
        typeof f.componentDidMount == "function" && (e.flags |= 4194308)
    }
    function ao(e, t) {
        try {
            var s = ""
              , l = t;
            do
                s += ve(l),
                l = l.return;
            while (l);
            var f = s
        } catch (h) {
            f = `
Error generating stack: ` + h.message + `
` + h.stack
        }
        return {
            value: e,
            source: t,
            stack: f,
            digest: null
        }
    }
    function nf(e, t, s) {
        return {
            value: e,
            source: null,
            stack: s ?? null,
            digest: t ?? null
        }
    }
    function rf(e, t) {
        try {
            console.error(t.value)
        } catch (s) {
            setTimeout(function() {
                throw s
            })
        }
    }
    var $_ = typeof WeakMap == "function" ? WeakMap : Map;
    function Bp(e, t, s) {
        s = mi(-1, s),
        s.tag = 3,
        s.payload = {
            element: null
        };
        var l = t.value;
        return s.callback = function() {
            Ha || (Ha = !0,
            yf = l),
            rf(e, t)
        }
        ,
        s
    }
    function Up(e, t, s) {
        s = mi(-1, s),
        s.tag = 3;
        var l = e.type.getDerivedStateFromError;
        if (typeof l == "function") {
            var f = t.value;
            s.payload = function() {
                return l(f)
            }
            ,
            s.callback = function() {
                rf(e, t)
            }
        }
        var h = e.stateNode;
        return h !== null && typeof h.componentDidCatch == "function" && (s.callback = function() {
            rf(e, t),
            typeof l != "function" && (Wi === null ? Wi = new Set([this]) : Wi.add(this));
            var v = t.stack;
            this.componentDidCatch(t.value, {
                componentStack: v !== null ? v : ""
            })
        }
        ),
        s
    }
    function Hp(e, t, s) {
        var l = e.pingCache;
        if (l === null) {
            l = e.pingCache = new $_;
            var f = new Set;
            l.set(t, f)
        } else
            f = l.get(t),
            f === void 0 && (f = new Set,
            l.set(t, f));
        f.has(s) || (f.add(s),
        e = sv.bind(null, e, t, s),
        t.then(e, e))
    }
    function Vp(e) {
        do {
            var t;
            if ((t = e.tag === 13) && (t = e.memoizedState,
            t = t !== null ? t.dehydrated !== null : !0),
            t)
                return e;
            e = e.return
        } while (e !== null);
        return null
    }
    function $p(e, t, s, l, f) {
        return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128,
        s.flags |= 131072,
        s.flags &= -52805,
        s.tag === 1 && (s.alternate === null ? s.tag = 17 : (t = mi(-1, 1),
        t.tag = 2,
        zi(s, t, 1))),
        s.lanes |= 1),
        e) : (e.flags |= 65536,
        e.lanes = f,
        e)
    }
    var Y_ = j.ReactCurrentOwner
      , On = !1;
    function yn(e, t, s, l) {
        t.child = e === null ? fp(t, null, s, l) : io(t, e.child, s, l)
    }
    function Yp(e, t, s, l, f) {
        s = s.render;
        var h = t.ref;
        return oo(t, f),
        l = qc(e, t, s, l, h, f),
        s = Gc(),
        e !== null && !On ? (t.updateQueue = e.updateQueue,
        t.flags &= -2053,
        e.lanes &= ~f,
        gi(e, t, f)) : (lt && s && Rc(t),
        t.flags |= 1,
        yn(e, t, l, f),
        t.child)
    }
    function Xp(e, t, s, l, f) {
        if (e === null) {
            var h = s.type;
            return typeof h == "function" && !Ef(h) && h.defaultProps === void 0 && s.compare === null && s.defaultProps === void 0 ? (t.tag = 15,
            t.type = h,
            qp(e, t, h, l, f)) : (e = Ga(s.type, null, l, t, t.mode, f),
            e.ref = t.ref,
            e.return = t,
            t.child = e)
        }
        if (h = e.child,
        (e.lanes & f) === 0) {
            var v = h.memoizedProps;
            if (s = s.compare,
            s = s !== null ? s : Ko,
            s(v, l) && e.ref === t.ref)
                return gi(e, t, f)
        }
        return t.flags |= 1,
        e = Vi(h, l),
        e.ref = t.ref,
        e.return = t,
        t.child = e
    }
    function qp(e, t, s, l, f) {
        if (e !== null) {
            var h = e.memoizedProps;
            if (Ko(h, l) && e.ref === t.ref)
                if (On = !1,
                t.pendingProps = l = h,
                (e.lanes & f) !== 0)
                    (e.flags & 131072) !== 0 && (On = !0);
                else
                    return t.lanes = e.lanes,
                    gi(e, t, f)
        }
        return sf(e, t, s, l, f)
    }
    function Gp(e, t, s) {
        var l = t.pendingProps
          , f = l.children
          , h = e !== null ? e.memoizedState : null;
        if (l.mode === "hidden")
            if ((t.mode & 1) === 0)
                t.memoizedState = {
                    baseLanes: 0,
                    cachePool: null,
                    transitions: null
                },
                et(co, Jn),
                Jn |= s;
            else {
                if ((s & 1073741824) === 0)
                    return e = h !== null ? h.baseLanes | s : s,
                    t.lanes = t.childLanes = 1073741824,
                    t.memoizedState = {
                        baseLanes: e,
                        cachePool: null,
                        transitions: null
                    },
                    t.updateQueue = null,
                    et(co, Jn),
                    Jn |= e,
                    null;
                t.memoizedState = {
                    baseLanes: 0,
                    cachePool: null,
                    transitions: null
                },
                l = h !== null ? h.baseLanes : s,
                et(co, Jn),
                Jn |= l
            }
        else
            h !== null ? (l = h.baseLanes | s,
            t.memoizedState = null) : l = s,
            et(co, Jn),
            Jn |= l;
        return yn(e, t, f, s),
        t.child
    }
    function Qp(e, t) {
        var s = t.ref;
        (e === null && s !== null || e !== null && e.ref !== s) && (t.flags |= 512,
        t.flags |= 2097152)
    }
    function sf(e, t, s, l, f) {
        var h = jn(s) ? hs : sn.current;
        return h = eo(t, h),
        oo(t, f),
        s = qc(e, t, s, l, h, f),
        l = Gc(),
        e !== null && !On ? (t.updateQueue = e.updateQueue,
        t.flags &= -2053,
        e.lanes &= ~f,
        gi(e, t, f)) : (lt && l && Rc(t),
        t.flags |= 1,
        yn(e, t, s, f),
        t.child)
    }
    function Kp(e, t, s, l, f) {
        if (jn(s)) {
            var h = !0;
            wa(t)
        } else
            h = !1;
        if (oo(t, f),
        t.stateNode === null)
            za(e, t),
            Fp(t, s, l),
            tf(t, s, l, f),
            l = !0;
        else if (e === null) {
            var v = t.stateNode
              , T = t.memoizedProps;
            v.props = T;
            var P = v.context
              , A = s.contextType;
            typeof A == "object" && A !== null ? A = _r(A) : (A = jn(s) ? hs : sn.current,
            A = eo(t, A));
            var Y = s.getDerivedStateFromProps
              , q = typeof Y == "function" || typeof v.getSnapshotBeforeUpdate == "function";
            q || typeof v.UNSAFE_componentWillReceiveProps != "function" && typeof v.componentWillReceiveProps != "function" || (T !== l || P !== A) && Wp(t, v, l, A),
            Ii = !1;
            var $ = t.memoizedState;
            v.state = $,
            ba(t, l, v, f),
            P = t.memoizedState,
            T !== l || $ !== P || Ln.current || Ii ? (typeof Y == "function" && (ef(t, s, Y, l),
            P = t.memoizedState),
            (T = Ii || zp(t, s, T, l, $, P, A)) ? (q || typeof v.UNSAFE_componentWillMount != "function" && typeof v.componentWillMount != "function" || (typeof v.componentWillMount == "function" && v.componentWillMount(),
            typeof v.UNSAFE_componentWillMount == "function" && v.UNSAFE_componentWillMount()),
            typeof v.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof v.componentDidMount == "function" && (t.flags |= 4194308),
            t.memoizedProps = l,
            t.memoizedState = P),
            v.props = l,
            v.state = P,
            v.context = A,
            l = T) : (typeof v.componentDidMount == "function" && (t.flags |= 4194308),
            l = !1)
        } else {
            v = t.stateNode,
            hp(e, t),
            T = t.memoizedProps,
            A = t.type === t.elementType ? T : Ir(t.type, T),
            v.props = A,
            q = t.pendingProps,
            $ = v.context,
            P = s.contextType,
            typeof P == "object" && P !== null ? P = _r(P) : (P = jn(s) ? hs : sn.current,
            P = eo(t, P));
            var ne = s.getDerivedStateFromProps;
            (Y = typeof ne == "function" || typeof v.getSnapshotBeforeUpdate == "function") || typeof v.UNSAFE_componentWillReceiveProps != "function" && typeof v.componentWillReceiveProps != "function" || (T !== q || $ !== P) && Wp(t, v, l, P),
            Ii = !1,
            $ = t.memoizedState,
            v.state = $,
            ba(t, l, v, f);
            var se = t.memoizedState;
            T !== q || $ !== se || Ln.current || Ii ? (typeof ne == "function" && (ef(t, s, ne, l),
            se = t.memoizedState),
            (A = Ii || zp(t, s, A, l, $, se, P) || !1) ? (Y || typeof v.UNSAFE_componentWillUpdate != "function" && typeof v.componentWillUpdate != "function" || (typeof v.componentWillUpdate == "function" && v.componentWillUpdate(l, se, P),
            typeof v.UNSAFE_componentWillUpdate == "function" && v.UNSAFE_componentWillUpdate(l, se, P)),
            typeof v.componentDidUpdate == "function" && (t.flags |= 4),
            typeof v.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof v.componentDidUpdate != "function" || T === e.memoizedProps && $ === e.memoizedState || (t.flags |= 4),
            typeof v.getSnapshotBeforeUpdate != "function" || T === e.memoizedProps && $ === e.memoizedState || (t.flags |= 1024),
            t.memoizedProps = l,
            t.memoizedState = se),
            v.props = l,
            v.state = se,
            v.context = P,
            l = A) : (typeof v.componentDidUpdate != "function" || T === e.memoizedProps && $ === e.memoizedState || (t.flags |= 4),
            typeof v.getSnapshotBeforeUpdate != "function" || T === e.memoizedProps && $ === e.memoizedState || (t.flags |= 1024),
            l = !1)
        }
        return of(e, t, s, l, h, f)
    }
    function of(e, t, s, l, f, h) {
        Qp(e, t);
        var v = (t.flags & 128) !== 0;
        if (!l && !v)
            return f && np(t, s, !1),
            gi(e, t, h);
        l = t.stateNode,
        Y_.current = t;
        var T = v && typeof s.getDerivedStateFromError != "function" ? null : l.render();
        return t.flags |= 1,
        e !== null && v ? (t.child = io(t, e.child, null, h),
        t.child = io(t, null, T, h)) : yn(e, t, T, h),
        t.memoizedState = l.state,
        f && np(t, s, !0),
        t.child
    }
    function Zp(e) {
        var t = e.stateNode;
        t.pendingContext ? ep(e, t.pendingContext, t.pendingContext !== t.context) : t.context && ep(e, t.context, !1),
        Uc(e, t.containerInfo)
    }
    function Jp(e, t, s, l, f) {
        return ro(),
        Ac(f),
        t.flags |= 256,
        yn(e, t, s, l),
        t.child
    }
    var lf = {
        dehydrated: null,
        treeContext: null,
        retryLane: 0
    };
    function af(e) {
        return {
            baseLanes: e,
            cachePool: null,
            transitions: null
        }
    }
    function em(e, t, s) {
        var l = t.pendingProps, f = ct.current, h = !1, v = (t.flags & 128) !== 0, T;
        if ((T = v) || (T = e !== null && e.memoizedState === null ? !1 : (f & 2) !== 0),
        T ? (h = !0,
        t.flags &= -129) : (e === null || e.memoizedState !== null) && (f |= 1),
        et(ct, f & 1),
        e === null)
            return Oc(t),
            e = t.memoizedState,
            e !== null && (e = e.dehydrated,
            e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824,
            null) : (v = l.children,
            e = l.fallback,
            h ? (l = t.mode,
            h = t.child,
            v = {
                mode: "hidden",
                children: v
            },
            (l & 1) === 0 && h !== null ? (h.childLanes = 0,
            h.pendingProps = v) : h = Qa(v, l, 0, null),
            e = Ss(e, l, s, null),
            h.return = t,
            e.return = t,
            h.sibling = e,
            t.child = h,
            t.child.memoizedState = af(s),
            t.memoizedState = lf,
            e) : uf(t, v));
        if (f = e.memoizedState,
        f !== null && (T = f.dehydrated,
        T !== null))
            return X_(e, t, v, l, T, f, s);
        if (h) {
            h = l.fallback,
            v = t.mode,
            f = e.child,
            T = f.sibling;
            var P = {
                mode: "hidden",
                children: l.children
            };
            return (v & 1) === 0 && t.child !== f ? (l = t.child,
            l.childLanes = 0,
            l.pendingProps = P,
            t.deletions = null) : (l = Vi(f, P),
            l.subtreeFlags = f.subtreeFlags & 14680064),
            T !== null ? h = Vi(T, h) : (h = Ss(h, v, s, null),
            h.flags |= 2),
            h.return = t,
            l.return = t,
            l.sibling = h,
            t.child = l,
            l = h,
            h = t.child,
            v = e.child.memoizedState,
            v = v === null ? af(s) : {
                baseLanes: v.baseLanes | s,
                cachePool: null,
                transitions: v.transitions
            },
            h.memoizedState = v,
            h.childLanes = e.childLanes & ~s,
            t.memoizedState = lf,
            l
        }
        return h = e.child,
        e = h.sibling,
        l = Vi(h, {
            mode: "visible",
            children: l.children
        }),
        (t.mode & 1) === 0 && (l.lanes = s),
        l.return = t,
        l.sibling = null,
        e !== null && (s = t.deletions,
        s === null ? (t.deletions = [e],
        t.flags |= 16) : s.push(e)),
        t.child = l,
        t.memoizedState = null,
        l
    }
    function uf(e, t) {
        return t = Qa({
            mode: "visible",
            children: t
        }, e.mode, 0, null),
        t.return = e,
        e.child = t
    }
    function Ia(e, t, s, l) {
        return l !== null && Ac(l),
        io(t, e.child, null, s),
        e = uf(t, t.pendingProps.children),
        e.flags |= 2,
        t.memoizedState = null,
        e
    }
    function X_(e, t, s, l, f, h, v) {
        if (s)
            return t.flags & 256 ? (t.flags &= -257,
            l = nf(Error(r(422))),
            Ia(e, t, v, l)) : t.memoizedState !== null ? (t.child = e.child,
            t.flags |= 128,
            null) : (h = l.fallback,
            f = t.mode,
            l = Qa({
                mode: "visible",
                children: l.children
            }, f, 0, null),
            h = Ss(h, f, v, null),
            h.flags |= 2,
            l.return = t,
            h.return = t,
            l.sibling = h,
            t.child = l,
            (t.mode & 1) !== 0 && io(t, e.child, null, v),
            t.child.memoizedState = af(v),
            t.memoizedState = lf,
            h);
        if ((t.mode & 1) === 0)
            return Ia(e, t, v, null);
        if (f.data === "$!") {
            if (l = f.nextSibling && f.nextSibling.dataset,
            l)
                var T = l.dgst;
            return l = T,
            h = Error(r(419)),
            l = nf(h, l, void 0),
            Ia(e, t, v, l)
        }
        if (T = (v & e.childLanes) !== 0,
        On || T) {
            if (l = Ut,
            l !== null) {
                switch (v & -v) {
                case 4:
                    f = 2;
                    break;
                case 16:
                    f = 8;
                    break;
                case 64:
                case 128:
                case 256:
                case 512:
                case 1024:
                case 2048:
                case 4096:
                case 8192:
                case 16384:
                case 32768:
                case 65536:
                case 131072:
                case 262144:
                case 524288:
                case 1048576:
                case 2097152:
                case 4194304:
                case 8388608:
                case 16777216:
                case 33554432:
                case 67108864:
                    f = 32;
                    break;
                case 536870912:
                    f = 268435456;
                    break;
                default:
                    f = 0
                }
                f = (f & (l.suspendedLanes | v)) !== 0 ? 0 : f,
                f !== 0 && f !== h.retryLane && (h.retryLane = f,
                pi(e, f),
                Wr(l, e, f, -1))
            }
            return Cf(),
            l = nf(Error(r(421))),
            Ia(e, t, v, l)
        }
        return f.data === "$?" ? (t.flags |= 128,
        t.child = e.child,
        t = ov.bind(null, e),
        f._reactRetry = t,
        null) : (e = h.treeContext,
        Zn = ji(f.nextSibling),
        Kn = t,
        lt = !0,
        Dr = null,
        e !== null && (mr[gr++] = di,
        mr[gr++] = hi,
        mr[gr++] = ps,
        di = e.id,
        hi = e.overflow,
        ps = t),
        t = uf(t, l.children),
        t.flags |= 4096,
        t)
    }
    function tm(e, t, s) {
        e.lanes |= t;
        var l = e.alternate;
        l !== null && (l.lanes |= t),
        Fc(e.return, t, s)
    }
    function cf(e, t, s, l, f) {
        var h = e.memoizedState;
        h === null ? e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: l,
            tail: s,
            tailMode: f
        } : (h.isBackwards = t,
        h.rendering = null,
        h.renderingStartTime = 0,
        h.last = l,
        h.tail = s,
        h.tailMode = f)
    }
    function nm(e, t, s) {
        var l = t.pendingProps
          , f = l.revealOrder
          , h = l.tail;
        if (yn(e, t, l.children, s),
        l = ct.current,
        (l & 2) !== 0)
            l = l & 1 | 2,
            t.flags |= 128;
        else {
            if (e !== null && (e.flags & 128) !== 0)
                e: for (e = t.child; e !== null; ) {
                    if (e.tag === 13)
                        e.memoizedState !== null && tm(e, s, t);
                    else if (e.tag === 19)
                        tm(e, s, t);
                    else if (e.child !== null) {
                        e.child.return = e,
                        e = e.child;
                        continue
                    }
                    if (e === t)
                        break e;
                    for (; e.sibling === null; ) {
                        if (e.return === null || e.return === t)
                            break e;
                        e = e.return
                    }
                    e.sibling.return = e.return,
                    e = e.sibling
                }
            l &= 1
        }
        if (et(ct, l),
        (t.mode & 1) === 0)
            t.memoizedState = null;
        else
            switch (f) {
            case "forwards":
                for (s = t.child,
                f = null; s !== null; )
                    e = s.alternate,
                    e !== null && Ma(e) === null && (f = s),
                    s = s.sibling;
                s = f,
                s === null ? (f = t.child,
                t.child = null) : (f = s.sibling,
                s.sibling = null),
                cf(t, !1, f, s, h);
                break;
            case "backwards":
                for (s = null,
                f = t.child,
                t.child = null; f !== null; ) {
                    if (e = f.alternate,
                    e !== null && Ma(e) === null) {
                        t.child = f;
                        break
                    }
                    e = f.sibling,
                    f.sibling = s,
                    s = f,
                    f = e
                }
                cf(t, !0, s, null, h);
                break;
            case "together":
                cf(t, !1, null, null, void 0);
                break;
            default:
                t.memoizedState = null
            }
        return t.child
    }
    function za(e, t) {
        (t.mode & 1) === 0 && e !== null && (e.alternate = null,
        t.alternate = null,
        t.flags |= 2)
    }
    function gi(e, t, s) {
        if (e !== null && (t.dependencies = e.dependencies),
        ys |= t.lanes,
        (s & t.childLanes) === 0)
            return null;
        if (e !== null && t.child !== e.child)
            throw Error(r(153));
        if (t.child !== null) {
            for (e = t.child,
            s = Vi(e, e.pendingProps),
            t.child = s,
            s.return = t; e.sibling !== null; )
                e = e.sibling,
                s = s.sibling = Vi(e, e.pendingProps),
                s.return = t;
            s.sibling = null
        }
        return t.child
    }
    function q_(e, t, s) {
        switch (t.tag) {
        case 3:
            Zp(t),
            ro();
            break;
        case 5:
            gp(t);
            break;
        case 1:
            jn(t.type) && wa(t);
            break;
        case 4:
            Uc(t, t.stateNode.containerInfo);
            break;
        case 10:
            var l = t.type._context
              , f = t.memoizedProps.value;
            et(Ea, l._currentValue),
            l._currentValue = f;
            break;
        case 13:
            if (l = t.memoizedState,
            l !== null)
                return l.dehydrated !== null ? (et(ct, ct.current & 1),
                t.flags |= 128,
                null) : (s & t.child.childLanes) !== 0 ? em(e, t, s) : (et(ct, ct.current & 1),
                e = gi(e, t, s),
                e !== null ? e.sibling : null);
            et(ct, ct.current & 1);
            break;
        case 19:
            if (l = (s & t.childLanes) !== 0,
            (e.flags & 128) !== 0) {
                if (l)
                    return nm(e, t, s);
                t.flags |= 128
            }
            if (f = t.memoizedState,
            f !== null && (f.rendering = null,
            f.tail = null,
            f.lastEffect = null),
            et(ct, ct.current),
            l)
                break;
            return null;
        case 22:
        case 23:
            return t.lanes = 0,
            Gp(e, t, s)
        }
        return gi(e, t, s)
    }
    var rm, ff, im, sm;
    rm = function(e, t) {
        for (var s = t.child; s !== null; ) {
            if (s.tag === 5 || s.tag === 6)
                e.appendChild(s.stateNode);
            else if (s.tag !== 4 && s.child !== null) {
                s.child.return = s,
                s = s.child;
                continue
            }
            if (s === t)
                break;
            for (; s.sibling === null; ) {
                if (s.return === null || s.return === t)
                    return;
                s = s.return
            }
            s.sibling.return = s.return,
            s = s.sibling
        }
    }
    ,
    ff = function() {}
    ,
    im = function(e, t, s, l) {
        var f = e.memoizedProps;
        if (f !== l) {
            e = t.stateNode,
            _s(Gr.current);
            var h = null;
            switch (s) {
            case "input":
                f = tt(e, f),
                l = tt(e, l),
                h = [];
                break;
            case "select":
                f = C({}, f, {
                    value: void 0
                }),
                l = C({}, l, {
                    value: void 0
                }),
                h = [];
                break;
            case "textarea":
                f = Xn(e, f),
                l = Xn(e, l),
                h = [];
                break;
            default:
                typeof f.onClick != "function" && typeof l.onClick == "function" && (e.onclick = _a)
            }
            Vr(s, l);
            var v;
            s = null;
            for (A in f)
                if (!l.hasOwnProperty(A) && f.hasOwnProperty(A) && f[A] != null)
                    if (A === "style") {
                        var T = f[A];
                        for (v in T)
                            T.hasOwnProperty(v) && (s || (s = {}),
                            s[v] = "")
                    } else
                        A !== "dangerouslySetInnerHTML" && A !== "children" && A !== "suppressContentEditableWarning" && A !== "suppressHydrationWarning" && A !== "autoFocus" && (o.hasOwnProperty(A) ? h || (h = []) : (h = h || []).push(A, null));
            for (A in l) {
                var P = l[A];
                if (T = f != null ? f[A] : void 0,
                l.hasOwnProperty(A) && P !== T && (P != null || T != null))
                    if (A === "style")
                        if (T) {
                            for (v in T)
                                !T.hasOwnProperty(v) || P && P.hasOwnProperty(v) || (s || (s = {}),
                                s[v] = "");
                            for (v in P)
                                P.hasOwnProperty(v) && T[v] !== P[v] && (s || (s = {}),
                                s[v] = P[v])
                        } else
                            s || (h || (h = []),
                            h.push(A, s)),
                            s = P;
                    else
                        A === "dangerouslySetInnerHTML" ? (P = P ? P.__html : void 0,
                        T = T ? T.__html : void 0,
                        P != null && T !== P && (h = h || []).push(A, P)) : A === "children" ? typeof P != "string" && typeof P != "number" || (h = h || []).push(A, "" + P) : A !== "suppressContentEditableWarning" && A !== "suppressHydrationWarning" && (o.hasOwnProperty(A) ? (P != null && A === "onScroll" && it("scroll", e),
                        h || T === P || (h = [])) : (h = h || []).push(A, P))
            }
            s && (h = h || []).push("style", s);
            var A = h;
            (t.updateQueue = A) && (t.flags |= 4)
        }
    }
    ,
    sm = function(e, t, s, l) {
        s !== l && (t.flags |= 4)
    }
    ;
    function dl(e, t) {
        if (!lt)
            switch (e.tailMode) {
            case "hidden":
                t = e.tail;
                for (var s = null; t !== null; )
                    t.alternate !== null && (s = t),
                    t = t.sibling;
                s === null ? e.tail = null : s.sibling = null;
                break;
            case "collapsed":
                s = e.tail;
                for (var l = null; s !== null; )
                    s.alternate !== null && (l = s),
                    s = s.sibling;
                l === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : l.sibling = null
            }
    }
    function ln(e) {
        var t = e.alternate !== null && e.alternate.child === e.child
          , s = 0
          , l = 0;
        if (t)
            for (var f = e.child; f !== null; )
                s |= f.lanes | f.childLanes,
                l |= f.subtreeFlags & 14680064,
                l |= f.flags & 14680064,
                f.return = e,
                f = f.sibling;
        else
            for (f = e.child; f !== null; )
                s |= f.lanes | f.childLanes,
                l |= f.subtreeFlags,
                l |= f.flags,
                f.return = e,
                f = f.sibling;
        return e.subtreeFlags |= l,
        e.childLanes = s,
        t
    }
    function G_(e, t, s) {
        var l = t.pendingProps;
        switch (Lc(t),
        t.tag) {
        case 2:
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
            return ln(t),
            null;
        case 1:
            return jn(t.type) && ya(),
            ln(t),
            null;
        case 3:
            return l = t.stateNode,
            lo(),
            st(Ln),
            st(sn),
            $c(),
            l.pendingContext && (l.context = l.pendingContext,
            l.pendingContext = null),
            (e === null || e.child === null) && (Ta(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024,
            Dr !== null && (kf(Dr),
            Dr = null))),
            ff(e, t),
            ln(t),
            null;
        case 5:
            Hc(t);
            var f = _s(ll.current);
            if (s = t.type,
            e !== null && t.stateNode != null)
                im(e, t, s, l, f),
                e.ref !== t.ref && (t.flags |= 512,
                t.flags |= 2097152);
            else {
                if (!l) {
                    if (t.stateNode === null)
                        throw Error(r(166));
                    return ln(t),
                    null
                }
                if (e = _s(Gr.current),
                Ta(t)) {
                    l = t.stateNode,
                    s = t.type;
                    var h = t.memoizedProps;
                    switch (l[qr] = t,
                    l[nl] = h,
                    e = (t.mode & 1) !== 0,
                    s) {
                    case "dialog":
                        it("cancel", l),
                        it("close", l);
                        break;
                    case "iframe":
                    case "object":
                    case "embed":
                        it("load", l);
                        break;
                    case "video":
                    case "audio":
                        for (f = 0; f < Jo.length; f++)
                            it(Jo[f], l);
                        break;
                    case "source":
                        it("error", l);
                        break;
                    case "img":
                    case "image":
                    case "link":
                        it("error", l),
                        it("load", l);
                        break;
                    case "details":
                        it("toggle", l);
                        break;
                    case "input":
                        Gt(l, h),
                        it("invalid", l);
                        break;
                    case "select":
                        l._wrapperState = {
                            wasMultiple: !!h.multiple
                        },
                        it("invalid", l);
                        break;
                    case "textarea":
                        br(l, h),
                        it("invalid", l)
                    }
                    Vr(s, h),
                    f = null;
                    for (var v in h)
                        if (h.hasOwnProperty(v)) {
                            var T = h[v];
                            v === "children" ? typeof T == "string" ? l.textContent !== T && (h.suppressHydrationWarning !== !0 && ga(l.textContent, T, e),
                            f = ["children", T]) : typeof T == "number" && l.textContent !== "" + T && (h.suppressHydrationWarning !== !0 && ga(l.textContent, T, e),
                            f = ["children", "" + T]) : o.hasOwnProperty(v) && T != null && v === "onScroll" && it("scroll", l)
                        }
                    switch (s) {
                    case "input":
                        Et(l),
                        nn(l, h, !0);
                        break;
                    case "textarea":
                        Et(l),
                        wt(l);
                        break;
                    case "select":
                    case "option":
                        break;
                    default:
                        typeof h.onClick == "function" && (l.onclick = _a)
                    }
                    l = f,
                    t.updateQueue = l,
                    l !== null && (t.flags |= 4)
                } else {
                    v = f.nodeType === 9 ? f : f.ownerDocument,
                    e === "http://www.w3.org/1999/xhtml" && (e = Mr(s)),
                    e === "http://www.w3.org/1999/xhtml" ? s === "script" ? (e = v.createElement("div"),
                    e.innerHTML = "<script><\/script>",
                    e = e.removeChild(e.firstChild)) : typeof l.is == "string" ? e = v.createElement(s, {
                        is: l.is
                    }) : (e = v.createElement(s),
                    s === "select" && (v = e,
                    l.multiple ? v.multiple = !0 : l.size && (v.size = l.size))) : e = v.createElementNS(e, s),
                    e[qr] = t,
                    e[nl] = l,
                    rm(e, t, !1, !1),
                    t.stateNode = e;
                    e: {
                        switch (v = hr(s, l),
                        s) {
                        case "dialog":
                            it("cancel", e),
                            it("close", e),
                            f = l;
                            break;
                        case "iframe":
                        case "object":
                        case "embed":
                            it("load", e),
                            f = l;
                            break;
                        case "video":
                        case "audio":
                            for (f = 0; f < Jo.length; f++)
                                it(Jo[f], e);
                            f = l;
                            break;
                        case "source":
                            it("error", e),
                            f = l;
                            break;
                        case "img":
                        case "image":
                        case "link":
                            it("error", e),
                            it("load", e),
                            f = l;
                            break;
                        case "details":
                            it("toggle", e),
                            f = l;
                            break;
                        case "input":
                            Gt(e, l),
                            f = tt(e, l),
                            it("invalid", e);
                            break;
                        case "option":
                            f = l;
                            break;
                        case "select":
                            e._wrapperState = {
                                wasMultiple: !!l.multiple
                            },
                            f = C({}, l, {
                                value: void 0
                            }),
                            it("invalid", e);
                            break;
                        case "textarea":
                            br(e, l),
                            f = Xn(e, l),
                            it("invalid", e);
                            break;
                        default:
                            f = l
                        }
                        Vr(s, f),
                        T = f;
                        for (h in T)
                            if (T.hasOwnProperty(h)) {
                                var P = T[h];
                                h === "style" ? dr(e, P) : h === "dangerouslySetInnerHTML" ? (P = P ? P.__html : void 0,
                                P != null && mn(e, P)) : h === "children" ? typeof P == "string" ? (s !== "textarea" || P !== "") && gn(e, P) : typeof P == "number" && gn(e, "" + P) : h !== "suppressContentEditableWarning" && h !== "suppressHydrationWarning" && h !== "autoFocus" && (o.hasOwnProperty(h) ? P != null && h === "onScroll" && it("scroll", e) : P != null && z(e, h, P, v))
                            }
                        switch (s) {
                        case "input":
                            Et(e),
                            nn(e, l, !1);
                            break;
                        case "textarea":
                            Et(e),
                            wt(e);
                            break;
                        case "option":
                            l.value != null && e.setAttribute("value", "" + Ne(l.value));
                            break;
                        case "select":
                            e.multiple = !!l.multiple,
                            h = l.value,
                            h != null ? $e(e, !!l.multiple, h, !1) : l.defaultValue != null && $e(e, !!l.multiple, l.defaultValue, !0);
                            break;
                        default:
                            typeof f.onClick == "function" && (e.onclick = _a)
                        }
                        switch (s) {
                        case "button":
                        case "input":
                        case "select":
                        case "textarea":
                            l = !!l.autoFocus;
                            break e;
                        case "img":
                            l = !0;
                            break e;
                        default:
                            l = !1
                        }
                    }
                    l && (t.flags |= 4)
                }
                t.ref !== null && (t.flags |= 512,
                t.flags |= 2097152)
            }
            return ln(t),
            null;
        case 6:
            if (e && t.stateNode != null)
                sm(e, t, e.memoizedProps, l);
            else {
                if (typeof l != "string" && t.stateNode === null)
                    throw Error(r(166));
                if (s = _s(ll.current),
                _s(Gr.current),
                Ta(t)) {
                    if (l = t.stateNode,
                    s = t.memoizedProps,
                    l[qr] = t,
                    (h = l.nodeValue !== s) && (e = Kn,
                    e !== null))
                        switch (e.tag) {
                        case 3:
                            ga(l.nodeValue, s, (e.mode & 1) !== 0);
                            break;
                        case 5:
                            e.memoizedProps.suppressHydrationWarning !== !0 && ga(l.nodeValue, s, (e.mode & 1) !== 0)
                        }
                    h && (t.flags |= 4)
                } else
                    l = (s.nodeType === 9 ? s : s.ownerDocument).createTextNode(l),
                    l[qr] = t,
                    t.stateNode = l
            }
            return ln(t),
            null;
        case 13:
            if (st(ct),
            l = t.memoizedState,
            e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
                if (lt && Zn !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0)
                    ap(),
                    ro(),
                    t.flags |= 98560,
                    h = !1;
                else if (h = Ta(t),
                l !== null && l.dehydrated !== null) {
                    if (e === null) {
                        if (!h)
                            throw Error(r(318));
                        if (h = t.memoizedState,
                        h = h !== null ? h.dehydrated : null,
                        !h)
                            throw Error(r(317));
                        h[qr] = t
                    } else
                        ro(),
                        (t.flags & 128) === 0 && (t.memoizedState = null),
                        t.flags |= 4;
                    ln(t),
                    h = !1
                } else
                    Dr !== null && (kf(Dr),
                    Dr = null),
                    h = !0;
                if (!h)
                    return t.flags & 65536 ? t : null
            }
            return (t.flags & 128) !== 0 ? (t.lanes = s,
            t) : (l = l !== null,
            l !== (e !== null && e.memoizedState !== null) && l && (t.child.flags |= 8192,
            (t.mode & 1) !== 0 && (e === null || (ct.current & 1) !== 0 ? Ot === 0 && (Ot = 3) : Cf())),
            t.updateQueue !== null && (t.flags |= 4),
            ln(t),
            null);
        case 4:
            return lo(),
            ff(e, t),
            e === null && el(t.stateNode.containerInfo),
            ln(t),
            null;
        case 10:
            return zc(t.type._context),
            ln(t),
            null;
        case 17:
            return jn(t.type) && ya(),
            ln(t),
            null;
        case 19:
            if (st(ct),
            h = t.memoizedState,
            h === null)
                return ln(t),
                null;
            if (l = (t.flags & 128) !== 0,
            v = h.rendering,
            v === null)
                if (l)
                    dl(h, !1);
                else {
                    if (Ot !== 0 || e !== null && (e.flags & 128) !== 0)
                        for (e = t.child; e !== null; ) {
                            if (v = Ma(e),
                            v !== null) {
                                for (t.flags |= 128,
                                dl(h, !1),
                                l = v.updateQueue,
                                l !== null && (t.updateQueue = l,
                                t.flags |= 4),
                                t.subtreeFlags = 0,
                                l = s,
                                s = t.child; s !== null; )
                                    h = s,
                                    e = l,
                                    h.flags &= 14680066,
                                    v = h.alternate,
                                    v === null ? (h.childLanes = 0,
                                    h.lanes = e,
                                    h.child = null,
                                    h.subtreeFlags = 0,
                                    h.memoizedProps = null,
                                    h.memoizedState = null,
                                    h.updateQueue = null,
                                    h.dependencies = null,
                                    h.stateNode = null) : (h.childLanes = v.childLanes,
                                    h.lanes = v.lanes,
                                    h.child = v.child,
                                    h.subtreeFlags = 0,
                                    h.deletions = null,
                                    h.memoizedProps = v.memoizedProps,
                                    h.memoizedState = v.memoizedState,
                                    h.updateQueue = v.updateQueue,
                                    h.type = v.type,
                                    e = v.dependencies,
                                    h.dependencies = e === null ? null : {
                                        lanes: e.lanes,
                                        firstContext: e.firstContext
                                    }),
                                    s = s.sibling;
                                return et(ct, ct.current & 1 | 2),
                                t.child
                            }
                            e = e.sibling
                        }
                    h.tail !== null && Oe() > fo && (t.flags |= 128,
                    l = !0,
                    dl(h, !1),
                    t.lanes = 4194304)
                }
            else {
                if (!l)
                    if (e = Ma(v),
                    e !== null) {
                        if (t.flags |= 128,
                        l = !0,
                        s = e.updateQueue,
                        s !== null && (t.updateQueue = s,
                        t.flags |= 4),
                        dl(h, !0),
                        h.tail === null && h.tailMode === "hidden" && !v.alternate && !lt)
                            return ln(t),
                            null
                    } else
                        2 * Oe() - h.renderingStartTime > fo && s !== 1073741824 && (t.flags |= 128,
                        l = !0,
                        dl(h, !1),
                        t.lanes = 4194304);
                h.isBackwards ? (v.sibling = t.child,
                t.child = v) : (s = h.last,
                s !== null ? s.sibling = v : t.child = v,
                h.last = v)
            }
            return h.tail !== null ? (t = h.tail,
            h.rendering = t,
            h.tail = t.sibling,
            h.renderingStartTime = Oe(),
            t.sibling = null,
            s = ct.current,
            et(ct, l ? s & 1 | 2 : s & 1),
            t) : (ln(t),
            null);
        case 22:
        case 23:
            return Tf(),
            l = t.memoizedState !== null,
            e !== null && e.memoizedState !== null !== l && (t.flags |= 8192),
            l && (t.mode & 1) !== 0 ? (Jn & 1073741824) !== 0 && (ln(t),
            t.subtreeFlags & 6 && (t.flags |= 8192)) : ln(t),
            null;
        case 24:
            return null;
        case 25:
            return null
        }
        throw Error(r(156, t.tag))
    }
    function Q_(e, t) {
        switch (Lc(t),
        t.tag) {
        case 1:
            return jn(t.type) && ya(),
            e = t.flags,
            e & 65536 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 3:
            return lo(),
            st(Ln),
            st(sn),
            $c(),
            e = t.flags,
            (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 5:
            return Hc(t),
            null;
        case 13:
            if (st(ct),
            e = t.memoizedState,
            e !== null && e.dehydrated !== null) {
                if (t.alternate === null)
                    throw Error(r(340));
                ro()
            }
            return e = t.flags,
            e & 65536 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 19:
            return st(ct),
            null;
        case 4:
            return lo(),
            null;
        case 10:
            return zc(t.type._context),
            null;
        case 22:
        case 23:
            return Tf(),
            null;
        case 24:
            return null;
        default:
            return null
        }
    }
    var Fa = !1
      , an = !1
      , K_ = typeof WeakSet == "function" ? WeakSet : Set
      , re = null;
    function uo(e, t) {
        var s = e.ref;
        if (s !== null)
            if (typeof s == "function")
                try {
                    s(null)
                } catch (l) {
                    vt(e, t, l)
                }
            else
                s.current = null
    }
    function df(e, t, s) {
        try {
            s()
        } catch (l) {
            vt(e, t, l)
        }
    }
    var om = !1;
    function Z_(e, t) {
        if (Sc = sa,
        e = zh(),
        mc(e)) {
            if ("selectionStart" in e)
                var s = {
                    start: e.selectionStart,
                    end: e.selectionEnd
                };
            else
                e: {
                    s = (s = e.ownerDocument) && s.defaultView || window;
                    var l = s.getSelection && s.getSelection();
                    if (l && l.rangeCount !== 0) {
                        s = l.anchorNode;
                        var f = l.anchorOffset
                          , h = l.focusNode;
                        l = l.focusOffset;
                        try {
                            s.nodeType,
                            h.nodeType
                        } catch {
                            s = null;
                            break e
                        }
                        var v = 0
                          , T = -1
                          , P = -1
                          , A = 0
                          , Y = 0
                          , q = e
                          , $ = null;
                        t: for (; ; ) {
                            for (var ne; q !== s || f !== 0 && q.nodeType !== 3 || (T = v + f),
                            q !== h || l !== 0 && q.nodeType !== 3 || (P = v + l),
                            q.nodeType === 3 && (v += q.nodeValue.length),
                            (ne = q.firstChild) !== null; )
                                $ = q,
                                q = ne;
                            for (; ; ) {
                                if (q === e)
                                    break t;
                                if ($ === s && ++A === f && (T = v),
                                $ === h && ++Y === l && (P = v),
                                (ne = q.nextSibling) !== null)
                                    break;
                                q = $,
                                $ = q.parentNode
                            }
                            q = ne
                        }
                        s = T === -1 || P === -1 ? null : {
                            start: T,
                            end: P
                        }
                    } else
                        s = null
                }
            s = s || {
                start: 0,
                end: 0
            }
        } else
            s = null;
        for (Tc = {
            focusedElem: e,
            selectionRange: s
        },
        sa = !1,
        re = t; re !== null; )
            if (t = re,
            e = t.child,
            (t.subtreeFlags & 1028) !== 0 && e !== null)
                e.return = t,
                re = e;
            else
                for (; re !== null; ) {
                    t = re;
                    try {
                        var se = t.alternate;
                        if ((t.flags & 1024) !== 0)
                            switch (t.tag) {
                            case 0:
                            case 11:
                            case 15:
                                break;
                            case 1:
                                if (se !== null) {
                                    var le = se.memoizedProps
                                      , kt = se.memoizedState
                                      , M = t.stateNode
                                      , b = M.getSnapshotBeforeUpdate(t.elementType === t.type ? le : Ir(t.type, le), kt);
                                    M.__reactInternalSnapshotBeforeUpdate = b
                                }
                                break;
                            case 3:
                                var L = t.stateNode.containerInfo;
                                L.nodeType === 1 ? L.textContent = "" : L.nodeType === 9 && L.documentElement && L.removeChild(L.documentElement);
                                break;
                            case 5:
                            case 6:
                            case 4:
                            case 17:
                                break;
                            default:
                                throw Error(r(163))
                            }
                    } catch (G) {
                        vt(t, t.return, G)
                    }
                    if (e = t.sibling,
                    e !== null) {
                        e.return = t.return,
                        re = e;
                        break
                    }
                    re = t.return
                }
        return se = om,
        om = !1,
        se
    }
    function hl(e, t, s) {
        var l = t.updateQueue;
        if (l = l !== null ? l.lastEffect : null,
        l !== null) {
            var f = l = l.next;
            do {
                if ((f.tag & e) === e) {
                    var h = f.destroy;
                    f.destroy = void 0,
                    h !== void 0 && df(t, s, h)
                }
                f = f.next
            } while (f !== l)
        }
    }
    function Wa(e, t) {
        if (t = t.updateQueue,
        t = t !== null ? t.lastEffect : null,
        t !== null) {
            var s = t = t.next;
            do {
                if ((s.tag & e) === e) {
                    var l = s.create;
                    s.destroy = l()
                }
                s = s.next
            } while (s !== t)
        }
    }
    function hf(e) {
        var t = e.ref;
        if (t !== null) {
            var s = e.stateNode;
            switch (e.tag) {
            case 5:
                e = s;
                break;
            default:
                e = s
            }
            typeof t == "function" ? t(e) : t.current = e
        }
    }
    function lm(e) {
        var t = e.alternate;
        t !== null && (e.alternate = null,
        lm(t)),
        e.child = null,
        e.deletions = null,
        e.sibling = null,
        e.tag === 5 && (t = e.stateNode,
        t !== null && (delete t[qr],
        delete t[nl],
        delete t[Nc],
        delete t[O_],
        delete t[A_])),
        e.stateNode = null,
        e.return = null,
        e.dependencies = null,
        e.memoizedProps = null,
        e.memoizedState = null,
        e.pendingProps = null,
        e.stateNode = null,
        e.updateQueue = null
    }
    function am(e) {
        return e.tag === 5 || e.tag === 3 || e.tag === 4
    }
    function um(e) {
        e: for (; ; ) {
            for (; e.sibling === null; ) {
                if (e.return === null || am(e.return))
                    return null;
                e = e.return
            }
            for (e.sibling.return = e.return,
            e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
                if (e.flags & 2 || e.child === null || e.tag === 4)
                    continue e;
                e.child.return = e,
                e = e.child
            }
            if (!(e.flags & 2))
                return e.stateNode
        }
    }
    function pf(e, t, s) {
        var l = e.tag;
        if (l === 5 || l === 6)
            e = e.stateNode,
            t ? s.nodeType === 8 ? s.parentNode.insertBefore(e, t) : s.insertBefore(e, t) : (s.nodeType === 8 ? (t = s.parentNode,
            t.insertBefore(e, s)) : (t = s,
            t.appendChild(e)),
            s = s._reactRootContainer,
            s != null || t.onclick !== null || (t.onclick = _a));
        else if (l !== 4 && (e = e.child,
        e !== null))
            for (pf(e, t, s),
            e = e.sibling; e !== null; )
                pf(e, t, s),
                e = e.sibling
    }
    function mf(e, t, s) {
        var l = e.tag;
        if (l === 5 || l === 6)
            e = e.stateNode,
            t ? s.insertBefore(e, t) : s.appendChild(e);
        else if (l !== 4 && (e = e.child,
        e !== null))
            for (mf(e, t, s),
            e = e.sibling; e !== null; )
                mf(e, t, s),
                e = e.sibling
    }
    var Qt = null
      , zr = !1;
    function Fi(e, t, s) {
        for (s = s.child; s !== null; )
            cm(e, t, s),
            s = s.sibling
    }
    function cm(e, t, s) {
        if (vn && typeof vn.onCommitFiberUnmount == "function")
            try {
                vn.onCommitFiberUnmount(Yr, s)
            } catch {}
        switch (s.tag) {
        case 5:
            an || uo(s, t);
        case 6:
            var l = Qt
              , f = zr;
            Qt = null,
            Fi(e, t, s),
            Qt = l,
            zr = f,
            Qt !== null && (zr ? (e = Qt,
            s = s.stateNode,
            e.nodeType === 8 ? e.parentNode.removeChild(s) : e.removeChild(s)) : Qt.removeChild(s.stateNode));
            break;
        case 18:
            Qt !== null && (zr ? (e = Qt,
            s = s.stateNode,
            e.nodeType === 8 ? Pc(e.parentNode, s) : e.nodeType === 1 && Pc(e, s),
            $o(e)) : Pc(Qt, s.stateNode));
            break;
        case 4:
            l = Qt,
            f = zr,
            Qt = s.stateNode.containerInfo,
            zr = !0,
            Fi(e, t, s),
            Qt = l,
            zr = f;
            break;
        case 0:
        case 11:
        case 14:
        case 15:
            if (!an && (l = s.updateQueue,
            l !== null && (l = l.lastEffect,
            l !== null))) {
                f = l = l.next;
                do {
                    var h = f
                      , v = h.destroy;
                    h = h.tag,
                    v !== void 0 && ((h & 2) !== 0 || (h & 4) !== 0) && df(s, t, v),
                    f = f.next
                } while (f !== l)
            }
            Fi(e, t, s);
            break;
        case 1:
            if (!an && (uo(s, t),
            l = s.stateNode,
            typeof l.componentWillUnmount == "function"))
                try {
                    l.props = s.memoizedProps,
                    l.state = s.memoizedState,
                    l.componentWillUnmount()
                } catch (T) {
                    vt(s, t, T)
                }
            Fi(e, t, s);
            break;
        case 21:
            Fi(e, t, s);
            break;
        case 22:
            s.mode & 1 ? (an = (l = an) || s.memoizedState !== null,
            Fi(e, t, s),
            an = l) : Fi(e, t, s);
            break;
        default:
            Fi(e, t, s)
        }
    }
    function fm(e) {
        var t = e.updateQueue;
        if (t !== null) {
            e.updateQueue = null;
            var s = e.stateNode;
            s === null && (s = e.stateNode = new K_),
            t.forEach(function(l) {
                var f = lv.bind(null, e, l);
                s.has(l) || (s.add(l),
                l.then(f, f))
            })
        }
    }
    function Fr(e, t) {
        var s = t.deletions;
        if (s !== null)
            for (var l = 0; l < s.length; l++) {
                var f = s[l];
                try {
                    var h = e
                      , v = t
                      , T = v;
                    e: for (; T !== null; ) {
                        switch (T.tag) {
                        case 5:
                            Qt = T.stateNode,
                            zr = !1;
                            break e;
                        case 3:
                            Qt = T.stateNode.containerInfo,
                            zr = !0;
                            break e;
                        case 4:
                            Qt = T.stateNode.containerInfo,
                            zr = !0;
                            break e
                        }
                        T = T.return
                    }
                    if (Qt === null)
                        throw Error(r(160));
                    cm(h, v, f),
                    Qt = null,
                    zr = !1;
                    var P = f.alternate;
                    P !== null && (P.return = null),
                    f.return = null
                } catch (A) {
                    vt(f, t, A)
                }
            }
        if (t.subtreeFlags & 12854)
            for (t = t.child; t !== null; )
                dm(t, e),
                t = t.sibling
    }
    function dm(e, t) {
        var s = e.alternate
          , l = e.flags;
        switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
            if (Fr(t, e),
            Kr(e),
            l & 4) {
                try {
                    hl(3, e, e.return),
                    Wa(3, e)
                } catch (le) {
                    vt(e, e.return, le)
                }
                try {
                    hl(5, e, e.return)
                } catch (le) {
                    vt(e, e.return, le)
                }
            }
            break;
        case 1:
            Fr(t, e),
            Kr(e),
            l & 512 && s !== null && uo(s, s.return);
            break;
        case 5:
            if (Fr(t, e),
            Kr(e),
            l & 512 && s !== null && uo(s, s.return),
            e.flags & 32) {
                var f = e.stateNode;
                try {
                    gn(f, "")
                } catch (le) {
                    vt(e, e.return, le)
                }
            }
            if (l & 4 && (f = e.stateNode,
            f != null)) {
                var h = e.memoizedProps
                  , v = s !== null ? s.memoizedProps : h
                  , T = e.type
                  , P = e.updateQueue;
                if (e.updateQueue = null,
                P !== null)
                    try {
                        T === "input" && h.type === "radio" && h.name != null && tn(f, h),
                        hr(T, v);
                        var A = hr(T, h);
                        for (v = 0; v < P.length; v += 2) {
                            var Y = P[v]
                              , q = P[v + 1];
                            Y === "style" ? dr(f, q) : Y === "dangerouslySetInnerHTML" ? mn(f, q) : Y === "children" ? gn(f, q) : z(f, Y, q, A)
                        }
                        switch (T) {
                        case "input":
                            I(f, h);
                            break;
                        case "textarea":
                            Hr(f, h);
                            break;
                        case "select":
                            var $ = f._wrapperState.wasMultiple;
                            f._wrapperState.wasMultiple = !!h.multiple;
                            var ne = h.value;
                            ne != null ? $e(f, !!h.multiple, ne, !1) : $ !== !!h.multiple && (h.defaultValue != null ? $e(f, !!h.multiple, h.defaultValue, !0) : $e(f, !!h.multiple, h.multiple ? [] : "", !1))
                        }
                        f[nl] = h
                    } catch (le) {
                        vt(e, e.return, le)
                    }
            }
            break;
        case 6:
            if (Fr(t, e),
            Kr(e),
            l & 4) {
                if (e.stateNode === null)
                    throw Error(r(162));
                f = e.stateNode,
                h = e.memoizedProps;
                try {
                    f.nodeValue = h
                } catch (le) {
                    vt(e, e.return, le)
                }
            }
            break;
        case 3:
            if (Fr(t, e),
            Kr(e),
            l & 4 && s !== null && s.memoizedState.isDehydrated)
                try {
                    $o(t.containerInfo)
                } catch (le) {
                    vt(e, e.return, le)
                }
            break;
        case 4:
            Fr(t, e),
            Kr(e);
            break;
        case 13:
            Fr(t, e),
            Kr(e),
            f = e.child,
            f.flags & 8192 && (h = f.memoizedState !== null,
            f.stateNode.isHidden = h,
            !h || f.alternate !== null && f.alternate.memoizedState !== null || (vf = Oe())),
            l & 4 && fm(e);
            break;
        case 22:
            if (Y = s !== null && s.memoizedState !== null,
            e.mode & 1 ? (an = (A = an) || Y,
            Fr(t, e),
            an = A) : Fr(t, e),
            Kr(e),
            l & 8192) {
                if (A = e.memoizedState !== null,
                (e.stateNode.isHidden = A) && !Y && (e.mode & 1) !== 0)
                    for (re = e,
                    Y = e.child; Y !== null; ) {
                        for (q = re = Y; re !== null; ) {
                            switch ($ = re,
                            ne = $.child,
                            $.tag) {
                            case 0:
                            case 11:
                            case 14:
                            case 15:
                                hl(4, $, $.return);
                                break;
                            case 1:
                                uo($, $.return);
                                var se = $.stateNode;
                                if (typeof se.componentWillUnmount == "function") {
                                    l = $,
                                    s = $.return;
                                    try {
                                        t = l,
                                        se.props = t.memoizedProps,
                                        se.state = t.memoizedState,
                                        se.componentWillUnmount()
                                    } catch (le) {
                                        vt(l, s, le)
                                    }
                                }
                                break;
                            case 5:
                                uo($, $.return);
                                break;
                            case 22:
                                if ($.memoizedState !== null) {
                                    mm(q);
                                    continue
                                }
                            }
                            ne !== null ? (ne.return = $,
                            re = ne) : mm(q)
                        }
                        Y = Y.sibling
                    }
                e: for (Y = null,
                q = e; ; ) {
                    if (q.tag === 5) {
                        if (Y === null) {
                            Y = q;
                            try {
                                f = q.stateNode,
                                A ? (h = f.style,
                                typeof h.setProperty == "function" ? h.setProperty("display", "none", "important") : h.display = "none") : (T = q.stateNode,
                                P = q.memoizedProps.style,
                                v = P != null && P.hasOwnProperty("display") ? P.display : null,
                                T.style.display = us("display", v))
                            } catch (le) {
                                vt(e, e.return, le)
                            }
                        }
                    } else if (q.tag === 6) {
                        if (Y === null)
                            try {
                                q.stateNode.nodeValue = A ? "" : q.memoizedProps
                            } catch (le) {
                                vt(e, e.return, le)
                            }
                    } else if ((q.tag !== 22 && q.tag !== 23 || q.memoizedState === null || q === e) && q.child !== null) {
                        q.child.return = q,
                        q = q.child;
                        continue
                    }
                    if (q === e)
                        break e;
                    for (; q.sibling === null; ) {
                        if (q.return === null || q.return === e)
                            break e;
                        Y === q && (Y = null),
                        q = q.return
                    }
                    Y === q && (Y = null),
                    q.sibling.return = q.return,
                    q = q.sibling
                }
            }
            break;
        case 19:
            Fr(t, e),
            Kr(e),
            l & 4 && fm(e);
            break;
        case 21:
            break;
        default:
            Fr(t, e),
            Kr(e)
        }
    }
    function Kr(e) {
        var t = e.flags;
        if (t & 2) {
            try {
                e: {
                    for (var s = e.return; s !== null; ) {
                        if (am(s)) {
                            var l = s;
                            break e
                        }
                        s = s.return
                    }
                    throw Error(r(160))
                }
                switch (l.tag) {
                case 5:
                    var f = l.stateNode;
                    l.flags & 32 && (gn(f, ""),
                    l.flags &= -33);
                    var h = um(e);
                    mf(e, h, f);
                    break;
                case 3:
                case 4:
                    var v = l.stateNode.containerInfo
                      , T = um(e);
                    pf(e, T, v);
                    break;
                default:
                    throw Error(r(161))
                }
            } catch (P) {
                vt(e, e.return, P)
            }
            e.flags &= -3
        }
        t & 4096 && (e.flags &= -4097)
    }
    function J_(e, t, s) {
        re = e,
        hm(e)
    }
    function hm(e, t, s) {
        for (var l = (e.mode & 1) !== 0; re !== null; ) {
            var f = re
              , h = f.child;
            if (f.tag === 22 && l) {
                var v = f.memoizedState !== null || Fa;
                if (!v) {
                    var T = f.alternate
                      , P = T !== null && T.memoizedState !== null || an;
                    T = Fa;
                    var A = an;
                    if (Fa = v,
                    (an = P) && !A)
                        for (re = f; re !== null; )
                            v = re,
                            P = v.child,
                            v.tag === 22 && v.memoizedState !== null ? gm(f) : P !== null ? (P.return = v,
                            re = P) : gm(f);
                    for (; h !== null; )
                        re = h,
                        hm(h),
                        h = h.sibling;
                    re = f,
                    Fa = T,
                    an = A
                }
                pm(e)
            } else
                (f.subtreeFlags & 8772) !== 0 && h !== null ? (h.return = f,
                re = h) : pm(e)
        }
    }
    function pm(e) {
        for (; re !== null; ) {
            var t = re;
            if ((t.flags & 8772) !== 0) {
                var s = t.alternate;
                try {
                    if ((t.flags & 8772) !== 0)
                        switch (t.tag) {
                        case 0:
                        case 11:
                        case 15:
                            an || Wa(5, t);
                            break;
                        case 1:
                            var l = t.stateNode;
                            if (t.flags & 4 && !an)
                                if (s === null)
                                    l.componentDidMount();
                                else {
                                    var f = t.elementType === t.type ? s.memoizedProps : Ir(t.type, s.memoizedProps);
                                    l.componentDidUpdate(f, s.memoizedState, l.__reactInternalSnapshotBeforeUpdate)
                                }
                            var h = t.updateQueue;
                            h !== null && mp(t, h, l);
                            break;
                        case 3:
                            var v = t.updateQueue;
                            if (v !== null) {
                                if (s = null,
                                t.child !== null)
                                    switch (t.child.tag) {
                                    case 5:
                                        s = t.child.stateNode;
                                        break;
                                    case 1:
                                        s = t.child.stateNode
                                    }
                                mp(t, v, s)
                            }
                            break;
                        case 5:
                            var T = t.stateNode;
                            if (s === null && t.flags & 4) {
                                s = T;
                                var P = t.memoizedProps;
                                switch (t.type) {
                                case "button":
                                case "input":
                                case "select":
                                case "textarea":
                                    P.autoFocus && s.focus();
                                    break;
                                case "img":
                                    P.src && (s.src = P.src)
                                }
                            }
                            break;
                        case 6:
                            break;
                        case 4:
                            break;
                        case 12:
                            break;
                        case 13:
                            if (t.memoizedState === null) {
                                var A = t.alternate;
                                if (A !== null) {
                                    var Y = A.memoizedState;
                                    if (Y !== null) {
                                        var q = Y.dehydrated;
                                        q !== null && $o(q)
                                    }
                                }
                            }
                            break;
                        case 19:
                        case 17:
                        case 21:
                        case 22:
                        case 23:
                        case 25:
                            break;
                        default:
                            throw Error(r(163))
                        }
                    an || t.flags & 512 && hf(t)
                } catch ($) {
                    vt(t, t.return, $)
                }
            }
            if (t === e) {
                re = null;
                break
            }
            if (s = t.sibling,
            s !== null) {
                s.return = t.return,
                re = s;
                break
            }
            re = t.return
        }
    }
    function mm(e) {
        for (; re !== null; ) {
            var t = re;
            if (t === e) {
                re = null;
                break
            }
            var s = t.sibling;
            if (s !== null) {
                s.return = t.return,
                re = s;
                break
            }
            re = t.return
        }
    }
    function gm(e) {
        for (; re !== null; ) {
            var t = re;
            try {
                switch (t.tag) {
                case 0:
                case 11:
                case 15:
                    var s = t.return;
                    try {
                        Wa(4, t)
                    } catch (P) {
                        vt(t, s, P)
                    }
                    break;
                case 1:
                    var l = t.stateNode;
                    if (typeof l.componentDidMount == "function") {
                        var f = t.return;
                        try {
                            l.componentDidMount()
                        } catch (P) {
                            vt(t, f, P)
                        }
                    }
                    var h = t.return;
                    try {
                        hf(t)
                    } catch (P) {
                        vt(t, h, P)
                    }
                    break;
                case 5:
                    var v = t.return;
                    try {
                        hf(t)
                    } catch (P) {
                        vt(t, v, P)
                    }
                }
            } catch (P) {
                vt(t, t.return, P)
            }
            if (t === e) {
                re = null;
                break
            }
            var T = t.sibling;
            if (T !== null) {
                T.return = t.return,
                re = T;
                break
            }
            re = t.return
        }
    }
    var ev = Math.ceil
      , Ba = j.ReactCurrentDispatcher
      , gf = j.ReactCurrentOwner
      , yr = j.ReactCurrentBatchConfig
      , Be = 0
      , Ut = null
      , bt = null
      , Kt = 0
      , Jn = 0
      , co = Oi(0)
      , Ot = 0
      , pl = null
      , ys = 0
      , Ua = 0
      , _f = 0
      , ml = null
      , An = null
      , vf = 0
      , fo = 1 / 0
      , _i = null
      , Ha = !1
      , yf = null
      , Wi = null
      , Va = !1
      , Bi = null
      , $a = 0
      , gl = 0
      , wf = null
      , Ya = -1
      , Xa = 0;
    function wn() {
        return (Be & 6) !== 0 ? Oe() : Ya !== -1 ? Ya : Ya = Oe()
    }
    function Ui(e) {
        return (e.mode & 1) === 0 ? 1 : (Be & 2) !== 0 && Kt !== 0 ? Kt & -Kt : I_.transition !== null ? (Xa === 0 && (Xa = uh()),
        Xa) : (e = Ye,
        e !== 0 || (e = window.event,
        e = e === void 0 ? 16 : vh(e.type)),
        e)
    }
    function Wr(e, t, s, l) {
        if (50 < gl)
            throw gl = 0,
            wf = null,
            Error(r(185));
        Wo(e, s, l),
        ((Be & 2) === 0 || e !== Ut) && (e === Ut && ((Be & 2) === 0 && (Ua |= s),
        Ot === 4 && Hi(e, Kt)),
        Dn(e, l),
        s === 1 && Be === 0 && (t.mode & 1) === 0 && (fo = Oe() + 500,
        xa && Di()))
    }
    function Dn(e, t) {
        var s = e.callbackNode;
        I1(e, t);
        var l = na(e, e === Ut ? Kt : 0);
        if (l === 0)
            s !== null && Lt(s),
            e.callbackNode = null,
            e.callbackPriority = 0;
        else if (t = l & -l,
        e.callbackPriority !== t) {
            if (s != null && Lt(s),
            t === 1)
                e.tag === 0 ? D_(vm.bind(null, e)) : rp(vm.bind(null, e)),
                L_(function() {
                    (Be & 6) === 0 && Di()
                }),
                s = null;
            else {
                switch (ch(l)) {
                case 1:
                    s = Rn;
                    break;
                case 4:
                    s = Vs;
                    break;
                case 16:
                    s = cs;
                    break;
                case 536870912:
                    s = Gn;
                    break;
                default:
                    s = cs
                }
                s = Em(s, _m.bind(null, e))
            }
            e.callbackPriority = t,
            e.callbackNode = s
        }
    }
    function _m(e, t) {
        if (Ya = -1,
        Xa = 0,
        (Be & 6) !== 0)
            throw Error(r(327));
        var s = e.callbackNode;
        if (ho() && e.callbackNode !== s)
            return null;
        var l = na(e, e === Ut ? Kt : 0);
        if (l === 0)
            return null;
        if ((l & 30) !== 0 || (l & e.expiredLanes) !== 0 || t)
            t = qa(e, l);
        else {
            t = l;
            var f = Be;
            Be |= 2;
            var h = wm();
            (Ut !== e || Kt !== t) && (_i = null,
            fo = Oe() + 500,
            xs(e, t));
            do
                try {
                    rv();
                    break
                } catch (T) {
                    ym(e, T)
                }
            while (!0);
            Ic(),
            Ba.current = h,
            Be = f,
            bt !== null ? t = 0 : (Ut = null,
            Kt = 0,
            t = Ot)
        }
        if (t !== 0) {
            if (t === 2 && (f = Ju(e),
            f !== 0 && (l = f,
            t = xf(e, f))),
            t === 1)
                throw s = pl,
                xs(e, 0),
                Hi(e, l),
                Dn(e, Oe()),
                s;
            if (t === 6)
                Hi(e, l);
            else {
                if (f = e.current.alternate,
                (l & 30) === 0 && !tv(f) && (t = qa(e, l),
                t === 2 && (h = Ju(e),
                h !== 0 && (l = h,
                t = xf(e, h))),
                t === 1))
                    throw s = pl,
                    xs(e, 0),
                    Hi(e, l),
                    Dn(e, Oe()),
                    s;
                switch (e.finishedWork = f,
                e.finishedLanes = l,
                t) {
                case 0:
                case 1:
                    throw Error(r(345));
                case 2:
                    ks(e, An, _i);
                    break;
                case 3:
                    if (Hi(e, l),
                    (l & 130023424) === l && (t = vf + 500 - Oe(),
                    10 < t)) {
                        if (na(e, 0) !== 0)
                            break;
                        if (f = e.suspendedLanes,
                        (f & l) !== l) {
                            wn(),
                            e.pingedLanes |= e.suspendedLanes & f;
                            break
                        }
                        e.timeoutHandle = Ec(ks.bind(null, e, An, _i), t);
                        break
                    }
                    ks(e, An, _i);
                    break;
                case 4:
                    if (Hi(e, l),
                    (l & 4194240) === l)
                        break;
                    for (t = e.eventTimes,
                    f = -1; 0 < l; ) {
                        var v = 31 - Or(l);
                        h = 1 << v,
                        v = t[v],
                        v > f && (f = v),
                        l &= ~h
                    }
                    if (l = f,
                    l = Oe() - l,
                    l = (120 > l ? 120 : 480 > l ? 480 : 1080 > l ? 1080 : 1920 > l ? 1920 : 3e3 > l ? 3e3 : 4320 > l ? 4320 : 1960 * ev(l / 1960)) - l,
                    10 < l) {
                        e.timeoutHandle = Ec(ks.bind(null, e, An, _i), l);
                        break
                    }
                    ks(e, An, _i);
                    break;
                case 5:
                    ks(e, An, _i);
                    break;
                default:
                    throw Error(r(329))
                }
            }
        }
        return Dn(e, Oe()),
        e.callbackNode === s ? _m.bind(null, e) : null
    }
    function xf(e, t) {
        var s = ml;
        return e.current.memoizedState.isDehydrated && (xs(e, t).flags |= 256),
        e = qa(e, t),
        e !== 2 && (t = An,
        An = s,
        t !== null && kf(t)),
        e
    }
    function kf(e) {
        An === null ? An = e : An.push.apply(An, e)
    }
    function tv(e) {
        for (var t = e; ; ) {
            if (t.flags & 16384) {
                var s = t.updateQueue;
                if (s !== null && (s = s.stores,
                s !== null))
                    for (var l = 0; l < s.length; l++) {
                        var f = s[l]
                          , h = f.getSnapshot;
                        f = f.value;
                        try {
                            if (!Ar(h(), f))
                                return !1
                        } catch {
                            return !1
                        }
                    }
            }
            if (s = t.child,
            t.subtreeFlags & 16384 && s !== null)
                s.return = t,
                t = s;
            else {
                if (t === e)
                    break;
                for (; t.sibling === null; ) {
                    if (t.return === null || t.return === e)
                        return !0;
                    t = t.return
                }
                t.sibling.return = t.return,
                t = t.sibling
            }
        }
        return !0
    }
    function Hi(e, t) {
        for (t &= ~_f,
        t &= ~Ua,
        e.suspendedLanes |= t,
        e.pingedLanes &= ~t,
        e = e.expirationTimes; 0 < t; ) {
            var s = 31 - Or(t)
              , l = 1 << s;
            e[s] = -1,
            t &= ~l
        }
    }
    function vm(e) {
        if ((Be & 6) !== 0)
            throw Error(r(327));
        ho();
        var t = na(e, 0);
        if ((t & 1) === 0)
            return Dn(e, Oe()),
            null;
        var s = qa(e, t);
        if (e.tag !== 0 && s === 2) {
            var l = Ju(e);
            l !== 0 && (t = l,
            s = xf(e, l))
        }
        if (s === 1)
            throw s = pl,
            xs(e, 0),
            Hi(e, t),
            Dn(e, Oe()),
            s;
        if (s === 6)
            throw Error(r(345));
        return e.finishedWork = e.current.alternate,
        e.finishedLanes = t,
        ks(e, An, _i),
        Dn(e, Oe()),
        null
    }
    function Sf(e, t) {
        var s = Be;
        Be |= 1;
        try {
            return e(t)
        } finally {
            Be = s,
            Be === 0 && (fo = Oe() + 500,
            xa && Di())
        }
    }
    function ws(e) {
        Bi !== null && Bi.tag === 0 && (Be & 6) === 0 && ho();
        var t = Be;
        Be |= 1;
        var s = yr.transition
          , l = Ye;
        try {
            if (yr.transition = null,
            Ye = 1,
            e)
                return e()
        } finally {
            Ye = l,
            yr.transition = s,
            Be = t,
            (Be & 6) === 0 && Di()
        }
    }
    function Tf() {
        Jn = co.current,
        st(co)
    }
    function xs(e, t) {
        e.finishedWork = null,
        e.finishedLanes = 0;
        var s = e.timeoutHandle;
        if (s !== -1 && (e.timeoutHandle = -1,
        R_(s)),
        bt !== null)
            for (s = bt.return; s !== null; ) {
                var l = s;
                switch (Lc(l),
                l.tag) {
                case 1:
                    l = l.type.childContextTypes,
                    l != null && ya();
                    break;
                case 3:
                    lo(),
                    st(Ln),
                    st(sn),
                    $c();
                    break;
                case 5:
                    Hc(l);
                    break;
                case 4:
                    lo();
                    break;
                case 13:
                    st(ct);
                    break;
                case 19:
                    st(ct);
                    break;
                case 10:
                    zc(l.type._context);
                    break;
                case 22:
                case 23:
                    Tf()
                }
                s = s.return
            }
        if (Ut = e,
        bt = e = Vi(e.current, null),
        Kt = Jn = t,
        Ot = 0,
        pl = null,
        _f = Ua = ys = 0,
        An = ml = null,
        gs !== null) {
            for (t = 0; t < gs.length; t++)
                if (s = gs[t],
                l = s.interleaved,
                l !== null) {
                    s.interleaved = null;
                    var f = l.next
                      , h = s.pending;
                    if (h !== null) {
                        var v = h.next;
                        h.next = f,
                        l.next = v
                    }
                    s.pending = l
                }
            gs = null
        }
        return e
    }
    function ym(e, t) {
        do {
            var s = bt;
            try {
                if (Ic(),
                Ra.current = Aa,
                La) {
                    for (var l = ft.memoizedState; l !== null; ) {
                        var f = l.queue;
                        f !== null && (f.pending = null),
                        l = l.next
                    }
                    La = !1
                }
                if (vs = 0,
                Bt = jt = ft = null,
                al = !1,
                ul = 0,
                gf.current = null,
                s === null || s.return === null) {
                    Ot = 1,
                    pl = t,
                    bt = null;
                    break
                }
                e: {
                    var h = e
                      , v = s.return
                      , T = s
                      , P = t;
                    if (t = Kt,
                    T.flags |= 32768,
                    P !== null && typeof P == "object" && typeof P.then == "function") {
                        var A = P
                          , Y = T
                          , q = Y.tag;
                        if ((Y.mode & 1) === 0 && (q === 0 || q === 11 || q === 15)) {
                            var $ = Y.alternate;
                            $ ? (Y.updateQueue = $.updateQueue,
                            Y.memoizedState = $.memoizedState,
                            Y.lanes = $.lanes) : (Y.updateQueue = null,
                            Y.memoizedState = null)
                        }
                        var ne = Vp(v);
                        if (ne !== null) {
                            ne.flags &= -257,
                            $p(ne, v, T, h, t),
                            ne.mode & 1 && Hp(h, A, t),
                            t = ne,
                            P = A;
                            var se = t.updateQueue;
                            if (se === null) {
                                var le = new Set;
                                le.add(P),
                                t.updateQueue = le
                            } else
                                se.add(P);
                            break e
                        } else {
                            if ((t & 1) === 0) {
                                Hp(h, A, t),
                                Cf();
                                break e
                            }
                            P = Error(r(426))
                        }
                    } else if (lt && T.mode & 1) {
                        var kt = Vp(v);
                        if (kt !== null) {
                            (kt.flags & 65536) === 0 && (kt.flags |= 256),
                            $p(kt, v, T, h, t),
                            Ac(ao(P, T));
                            break e
                        }
                    }
                    h = P = ao(P, T),
                    Ot !== 4 && (Ot = 2),
                    ml === null ? ml = [h] : ml.push(h),
                    h = v;
                    do {
                        switch (h.tag) {
                        case 3:
                            h.flags |= 65536,
                            t &= -t,
                            h.lanes |= t;
                            var M = Bp(h, P, t);
                            pp(h, M);
                            break e;
                        case 1:
                            T = P;
                            var b = h.type
                              , L = h.stateNode;
                            if ((h.flags & 128) === 0 && (typeof b.getDerivedStateFromError == "function" || L !== null && typeof L.componentDidCatch == "function" && (Wi === null || !Wi.has(L)))) {
                                h.flags |= 65536,
                                t &= -t,
                                h.lanes |= t;
                                var G = Up(h, T, t);
                                pp(h, G);
                                break e
                            }
                        }
                        h = h.return
                    } while (h !== null)
                }
                km(s)
            } catch (ue) {
                t = ue,
                bt === s && s !== null && (bt = s = s.return);
                continue
            }
            break
        } while (!0)
    }
    function wm() {
        var e = Ba.current;
        return Ba.current = Aa,
        e === null ? Aa : e
    }
    function Cf() {
        (Ot === 0 || Ot === 3 || Ot === 2) && (Ot = 4),
        Ut === null || (ys & 268435455) === 0 && (Ua & 268435455) === 0 || Hi(Ut, Kt)
    }
    function qa(e, t) {
        var s = Be;
        Be |= 2;
        var l = wm();
        (Ut !== e || Kt !== t) && (_i = null,
        xs(e, t));
        do
            try {
                nv();
                break
            } catch (f) {
                ym(e, f)
            }
        while (!0);
        if (Ic(),
        Be = s,
        Ba.current = l,
        bt !== null)
            throw Error(r(261));
        return Ut = null,
        Kt = 0,
        Ot
    }
    function nv() {
        for (; bt !== null; )
            xm(bt)
    }
    function rv() {
        for (; bt !== null && !ui(); )
            xm(bt)
    }
    function xm(e) {
        var t = Cm(e.alternate, e, Jn);
        e.memoizedProps = e.pendingProps,
        t === null ? km(e) : bt = t,
        gf.current = null
    }
    function km(e) {
        var t = e;
        do {
            var s = t.alternate;
            if (e = t.return,
            (t.flags & 32768) === 0) {
                if (s = G_(s, t, Jn),
                s !== null) {
                    bt = s;
                    return
                }
            } else {
                if (s = Q_(s, t),
                s !== null) {
                    s.flags &= 32767,
                    bt = s;
                    return
                }
                if (e !== null)
                    e.flags |= 32768,
                    e.subtreeFlags = 0,
                    e.deletions = null;
                else {
                    Ot = 6,
                    bt = null;
                    return
                }
            }
            if (t = t.sibling,
            t !== null) {
                bt = t;
                return
            }
            bt = t = e
        } while (t !== null);
        Ot === 0 && (Ot = 5)
    }
    function ks(e, t, s) {
        var l = Ye
          , f = yr.transition;
        try {
            yr.transition = null,
            Ye = 1,
            iv(e, t, s, l)
        } finally {
            yr.transition = f,
            Ye = l
        }
        return null
    }
    function iv(e, t, s, l) {
        do
            ho();
        while (Bi !== null);
        if ((Be & 6) !== 0)
            throw Error(r(327));
        s = e.finishedWork;
        var f = e.finishedLanes;
        if (s === null)
            return null;
        if (e.finishedWork = null,
        e.finishedLanes = 0,
        s === e.current)
            throw Error(r(177));
        e.callbackNode = null,
        e.callbackPriority = 0;
        var h = s.lanes | s.childLanes;
        if (z1(e, h),
        e === Ut && (bt = Ut = null,
        Kt = 0),
        (s.subtreeFlags & 2064) === 0 && (s.flags & 2064) === 0 || Va || (Va = !0,
        Em(cs, function() {
            return ho(),
            null
        })),
        h = (s.flags & 15990) !== 0,
        (s.subtreeFlags & 15990) !== 0 || h) {
            h = yr.transition,
            yr.transition = null;
            var v = Ye;
            Ye = 1;
            var T = Be;
            Be |= 4,
            gf.current = null,
            Z_(e, s),
            dm(s, e),
            T_(Tc),
            sa = !!Sc,
            Tc = Sc = null,
            e.current = s,
            J_(s),
            Hs(),
            Be = T,
            Ye = v,
            yr.transition = h
        } else
            e.current = s;
        if (Va && (Va = !1,
        Bi = e,
        $a = f),
        h = e.pendingLanes,
        h === 0 && (Wi = null),
        Xr(s.stateNode),
        Dn(e, Oe()),
        t !== null)
            for (l = e.onRecoverableError,
            s = 0; s < t.length; s++)
                f = t[s],
                l(f.value, {
                    componentStack: f.stack,
                    digest: f.digest
                });
        if (Ha)
            throw Ha = !1,
            e = yf,
            yf = null,
            e;
        return ($a & 1) !== 0 && e.tag !== 0 && ho(),
        h = e.pendingLanes,
        (h & 1) !== 0 ? e === wf ? gl++ : (gl = 0,
        wf = e) : gl = 0,
        Di(),
        null
    }
    function ho() {
        if (Bi !== null) {
            var e = ch($a)
              , t = yr.transition
              , s = Ye;
            try {
                if (yr.transition = null,
                Ye = 16 > e ? 16 : e,
                Bi === null)
                    var l = !1;
                else {
                    if (e = Bi,
                    Bi = null,
                    $a = 0,
                    (Be & 6) !== 0)
                        throw Error(r(331));
                    var f = Be;
                    for (Be |= 4,
                    re = e.current; re !== null; ) {
                        var h = re
                          , v = h.child;
                        if ((re.flags & 16) !== 0) {
                            var T = h.deletions;
                            if (T !== null) {
                                for (var P = 0; P < T.length; P++) {
                                    var A = T[P];
                                    for (re = A; re !== null; ) {
                                        var Y = re;
                                        switch (Y.tag) {
                                        case 0:
                                        case 11:
                                        case 15:
                                            hl(8, Y, h)
                                        }
                                        var q = Y.child;
                                        if (q !== null)
                                            q.return = Y,
                                            re = q;
                                        else
                                            for (; re !== null; ) {
                                                Y = re;
                                                var $ = Y.sibling
                                                  , ne = Y.return;
                                                if (lm(Y),
                                                Y === A) {
                                                    re = null;
                                                    break
                                                }
                                                if ($ !== null) {
                                                    $.return = ne,
                                                    re = $;
                                                    break
                                                }
                                                re = ne
                                            }
                                    }
                                }
                                var se = h.alternate;
                                if (se !== null) {
                                    var le = se.child;
                                    if (le !== null) {
                                        se.child = null;
                                        do {
                                            var kt = le.sibling;
                                            le.sibling = null,
                                            le = kt
                                        } while (le !== null)
                                    }
                                }
                                re = h
                            }
                        }
                        if ((h.subtreeFlags & 2064) !== 0 && v !== null)
                            v.return = h,
                            re = v;
                        else
                            e: for (; re !== null; ) {
                                if (h = re,
                                (h.flags & 2048) !== 0)
                                    switch (h.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        hl(9, h, h.return)
                                    }
                                var M = h.sibling;
                                if (M !== null) {
                                    M.return = h.return,
                                    re = M;
                                    break e
                                }
                                re = h.return
                            }
                    }
                    var b = e.current;
                    for (re = b; re !== null; ) {
                        v = re;
                        var L = v.child;
                        if ((v.subtreeFlags & 2064) !== 0 && L !== null)
                            L.return = v,
                            re = L;
                        else
                            e: for (v = b; re !== null; ) {
                                if (T = re,
                                (T.flags & 2048) !== 0)
                                    try {
                                        switch (T.tag) {
                                        case 0:
                                        case 11:
                                        case 15:
                                            Wa(9, T)
                                        }
                                    } catch (ue) {
                                        vt(T, T.return, ue)
                                    }
                                if (T === v) {
                                    re = null;
                                    break e
                                }
                                var G = T.sibling;
                                if (G !== null) {
                                    G.return = T.return,
                                    re = G;
                                    break e
                                }
                                re = T.return
                            }
                    }
                    if (Be = f,
                    Di(),
                    vn && typeof vn.onPostCommitFiberRoot == "function")
                        try {
                            vn.onPostCommitFiberRoot(Yr, e)
                        } catch {}
                    l = !0
                }
                return l
            } finally {
                Ye = s,
                yr.transition = t
            }
        }
        return !1
    }
    function Sm(e, t, s) {
        t = ao(s, t),
        t = Bp(e, t, 1),
        e = zi(e, t, 1),
        t = wn(),
        e !== null && (Wo(e, 1, t),
        Dn(e, t))
    }
    function vt(e, t, s) {
        if (e.tag === 3)
            Sm(e, e, s);
        else
            for (; t !== null; ) {
                if (t.tag === 3) {
                    Sm(t, e, s);
                    break
                } else if (t.tag === 1) {
                    var l = t.stateNode;
                    if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Wi === null || !Wi.has(l))) {
                        e = ao(s, e),
                        e = Up(t, e, 1),
                        t = zi(t, e, 1),
                        e = wn(),
                        t !== null && (Wo(t, 1, e),
                        Dn(t, e));
                        break
                    }
                }
                t = t.return
            }
    }
    function sv(e, t, s) {
        var l = e.pingCache;
        l !== null && l.delete(t),
        t = wn(),
        e.pingedLanes |= e.suspendedLanes & s,
        Ut === e && (Kt & s) === s && (Ot === 4 || Ot === 3 && (Kt & 130023424) === Kt && 500 > Oe() - vf ? xs(e, 0) : _f |= s),
        Dn(e, t)
    }
    function Tm(e, t) {
        t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = ta,
        ta <<= 1,
        (ta & 130023424) === 0 && (ta = 4194304)));
        var s = wn();
        e = pi(e, t),
        e !== null && (Wo(e, t, s),
        Dn(e, s))
    }
    function ov(e) {
        var t = e.memoizedState
          , s = 0;
        t !== null && (s = t.retryLane),
        Tm(e, s)
    }
    function lv(e, t) {
        var s = 0;
        switch (e.tag) {
        case 13:
            var l = e.stateNode
              , f = e.memoizedState;
            f !== null && (s = f.retryLane);
            break;
        case 19:
            l = e.stateNode;
            break;
        default:
            throw Error(r(314))
        }
        l !== null && l.delete(t),
        Tm(e, s)
    }
    var Cm;
    Cm = function(e, t, s) {
        if (e !== null)
            if (e.memoizedProps !== t.pendingProps || Ln.current)
                On = !0;
            else {
                if ((e.lanes & s) === 0 && (t.flags & 128) === 0)
                    return On = !1,
                    q_(e, t, s);
                On = (e.flags & 131072) !== 0
            }
        else
            On = !1,
            lt && (t.flags & 1048576) !== 0 && ip(t, Sa, t.index);
        switch (t.lanes = 0,
        t.tag) {
        case 2:
            var l = t.type;
            za(e, t),
            e = t.pendingProps;
            var f = eo(t, sn.current);
            oo(t, s),
            f = qc(null, t, l, e, f, s);
            var h = Gc();
            return t.flags |= 1,
            typeof f == "object" && f !== null && typeof f.render == "function" && f.$$typeof === void 0 ? (t.tag = 1,
            t.memoizedState = null,
            t.updateQueue = null,
            jn(l) ? (h = !0,
            wa(t)) : h = !1,
            t.memoizedState = f.state !== null && f.state !== void 0 ? f.state : null,
            Bc(t),
            f.updater = Da,
            t.stateNode = f,
            f._reactInternals = t,
            tf(t, l, e, s),
            t = of(null, t, l, !0, h, s)) : (t.tag = 0,
            lt && h && Rc(t),
            yn(null, t, f, s),
            t = t.child),
            t;
        case 16:
            l = t.elementType;
            e: {
                switch (za(e, t),
                e = t.pendingProps,
                f = l._init,
                l = f(l._payload),
                t.type = l,
                f = t.tag = uv(l),
                e = Ir(l, e),
                f) {
                case 0:
                    t = sf(null, t, l, e, s);
                    break e;
                case 1:
                    t = Kp(null, t, l, e, s);
                    break e;
                case 11:
                    t = Yp(null, t, l, e, s);
                    break e;
                case 14:
                    t = Xp(null, t, l, Ir(l.type, e), s);
                    break e
                }
                throw Error(r(306, l, ""))
            }
            return t;
        case 0:
            return l = t.type,
            f = t.pendingProps,
            f = t.elementType === l ? f : Ir(l, f),
            sf(e, t, l, f, s);
        case 1:
            return l = t.type,
            f = t.pendingProps,
            f = t.elementType === l ? f : Ir(l, f),
            Kp(e, t, l, f, s);
        case 3:
            e: {
                if (Zp(t),
                e === null)
                    throw Error(r(387));
                l = t.pendingProps,
                h = t.memoizedState,
                f = h.element,
                hp(e, t),
                ba(t, l, null, s);
                var v = t.memoizedState;
                if (l = v.element,
                h.isDehydrated)
                    if (h = {
                        element: l,
                        isDehydrated: !1,
                        cache: v.cache,
                        pendingSuspenseBoundaries: v.pendingSuspenseBoundaries,
                        transitions: v.transitions
                    },
                    t.updateQueue.baseState = h,
                    t.memoizedState = h,
                    t.flags & 256) {
                        f = ao(Error(r(423)), t),
                        t = Jp(e, t, l, s, f);
                        break e
                    } else if (l !== f) {
                        f = ao(Error(r(424)), t),
                        t = Jp(e, t, l, s, f);
                        break e
                    } else
                        for (Zn = ji(t.stateNode.containerInfo.firstChild),
                        Kn = t,
                        lt = !0,
                        Dr = null,
                        s = fp(t, null, l, s),
                        t.child = s; s; )
                            s.flags = s.flags & -3 | 4096,
                            s = s.sibling;
                else {
                    if (ro(),
                    l === f) {
                        t = gi(e, t, s);
                        break e
                    }
                    yn(e, t, l, s)
                }
                t = t.child
            }
            return t;
        case 5:
            return gp(t),
            e === null && Oc(t),
            l = t.type,
            f = t.pendingProps,
            h = e !== null ? e.memoizedProps : null,
            v = f.children,
            Cc(l, f) ? v = null : h !== null && Cc(l, h) && (t.flags |= 32),
            Qp(e, t),
            yn(e, t, v, s),
            t.child;
        case 6:
            return e === null && Oc(t),
            null;
        case 13:
            return em(e, t, s);
        case 4:
            return Uc(t, t.stateNode.containerInfo),
            l = t.pendingProps,
            e === null ? t.child = io(t, null, l, s) : yn(e, t, l, s),
            t.child;
        case 11:
            return l = t.type,
            f = t.pendingProps,
            f = t.elementType === l ? f : Ir(l, f),
            Yp(e, t, l, f, s);
        case 7:
            return yn(e, t, t.pendingProps, s),
            t.child;
        case 8:
            return yn(e, t, t.pendingProps.children, s),
            t.child;
        case 12:
            return yn(e, t, t.pendingProps.children, s),
            t.child;
        case 10:
            e: {
                if (l = t.type._context,
                f = t.pendingProps,
                h = t.memoizedProps,
                v = f.value,
                et(Ea, l._currentValue),
                l._currentValue = v,
                h !== null)
                    if (Ar(h.value, v)) {
                        if (h.children === f.children && !Ln.current) {
                            t = gi(e, t, s);
                            break e
                        }
                    } else
                        for (h = t.child,
                        h !== null && (h.return = t); h !== null; ) {
                            var T = h.dependencies;
                            if (T !== null) {
                                v = h.child;
                                for (var P = T.firstContext; P !== null; ) {
                                    if (P.context === l) {
                                        if (h.tag === 1) {
                                            P = mi(-1, s & -s),
                                            P.tag = 2;
                                            var A = h.updateQueue;
                                            if (A !== null) {
                                                A = A.shared;
                                                var Y = A.pending;
                                                Y === null ? P.next = P : (P.next = Y.next,
                                                Y.next = P),
                                                A.pending = P
                                            }
                                        }
                                        h.lanes |= s,
                                        P = h.alternate,
                                        P !== null && (P.lanes |= s),
                                        Fc(h.return, s, t),
                                        T.lanes |= s;
                                        break
                                    }
                                    P = P.next
                                }
                            } else if (h.tag === 10)
                                v = h.type === t.type ? null : h.child;
                            else if (h.tag === 18) {
                                if (v = h.return,
                                v === null)
                                    throw Error(r(341));
                                v.lanes |= s,
                                T = v.alternate,
                                T !== null && (T.lanes |= s),
                                Fc(v, s, t),
                                v = h.sibling
                            } else
                                v = h.child;
                            if (v !== null)
                                v.return = h;
                            else
                                for (v = h; v !== null; ) {
                                    if (v === t) {
                                        v = null;
                                        break
                                    }
                                    if (h = v.sibling,
                                    h !== null) {
                                        h.return = v.return,
                                        v = h;
                                        break
                                    }
                                    v = v.return
                                }
                            h = v
                        }
                yn(e, t, f.children, s),
                t = t.child
            }
            return t;
        case 9:
            return f = t.type,
            l = t.pendingProps.children,
            oo(t, s),
            f = _r(f),
            l = l(f),
            t.flags |= 1,
            yn(e, t, l, s),
            t.child;
        case 14:
            return l = t.type,
            f = Ir(l, t.pendingProps),
            f = Ir(l.type, f),
            Xp(e, t, l, f, s);
        case 15:
            return qp(e, t, t.type, t.pendingProps, s);
        case 17:
            return l = t.type,
            f = t.pendingProps,
            f = t.elementType === l ? f : Ir(l, f),
            za(e, t),
            t.tag = 1,
            jn(l) ? (e = !0,
            wa(t)) : e = !1,
            oo(t, s),
            Fp(t, l, f),
            tf(t, l, f, s),
            of(null, t, l, !0, e, s);
        case 19:
            return nm(e, t, s);
        case 22:
            return Gp(e, t, s)
        }
        throw Error(r(156, t.tag))
    }
    ;
    function Em(e, t) {
        return Nt(e, t)
    }
    function av(e, t, s, l) {
        this.tag = e,
        this.key = s,
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
        this.index = 0,
        this.ref = null,
        this.pendingProps = t,
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
        this.mode = l,
        this.subtreeFlags = this.flags = 0,
        this.deletions = null,
        this.childLanes = this.lanes = 0,
        this.alternate = null
    }
    function wr(e, t, s, l) {
        return new av(e,t,s,l)
    }
    function Ef(e) {
        return e = e.prototype,
        !(!e || !e.isReactComponent)
    }
    function uv(e) {
        if (typeof e == "function")
            return Ef(e) ? 1 : 0;
        if (e != null) {
            if (e = e.$$typeof,
            e === Q)
                return 11;
            if (e === Pe)
                return 14
        }
        return 2
    }
    function Vi(e, t) {
        var s = e.alternate;
        return s === null ? (s = wr(e.tag, t, e.key, e.mode),
        s.elementType = e.elementType,
        s.type = e.type,
        s.stateNode = e.stateNode,
        s.alternate = e,
        e.alternate = s) : (s.pendingProps = t,
        s.type = e.type,
        s.flags = 0,
        s.subtreeFlags = 0,
        s.deletions = null),
        s.flags = e.flags & 14680064,
        s.childLanes = e.childLanes,
        s.lanes = e.lanes,
        s.child = e.child,
        s.memoizedProps = e.memoizedProps,
        s.memoizedState = e.memoizedState,
        s.updateQueue = e.updateQueue,
        t = e.dependencies,
        s.dependencies = t === null ? null : {
            lanes: t.lanes,
            firstContext: t.firstContext
        },
        s.sibling = e.sibling,
        s.index = e.index,
        s.ref = e.ref,
        s
    }
    function Ga(e, t, s, l, f, h) {
        var v = 2;
        if (l = e,
        typeof e == "function")
            Ef(e) && (v = 1);
        else if (typeof e == "string")
            v = 5;
        else
            e: switch (e) {
            case D:
                return Ss(s.children, f, h, t);
            case X:
                v = 8,
                f |= 8;
                break;
            case V:
                return e = wr(12, s, t, f | 2),
                e.elementType = V,
                e.lanes = h,
                e;
            case Se:
                return e = wr(13, s, t, f),
                e.elementType = Se,
                e.lanes = h,
                e;
            case ce:
                return e = wr(19, s, t, f),
                e.elementType = ce,
                e.lanes = h,
                e;
            case ee:
                return Qa(s, f, h, t);
            default:
                if (typeof e == "object" && e !== null)
                    switch (e.$$typeof) {
                    case B:
                        v = 10;
                        break e;
                    case ke:
                        v = 9;
                        break e;
                    case Q:
                        v = 11;
                        break e;
                    case Pe:
                        v = 14;
                        break e;
                    case _e:
                        v = 16,
                        l = null;
                        break e
                    }
                throw Error(r(130, e == null ? e : typeof e, ""))
            }
        return t = wr(v, s, t, f),
        t.elementType = e,
        t.type = l,
        t.lanes = h,
        t
    }
    function Ss(e, t, s, l) {
        return e = wr(7, e, l, t),
        e.lanes = s,
        e
    }
    function Qa(e, t, s, l) {
        return e = wr(22, e, l, t),
        e.elementType = ee,
        e.lanes = s,
        e.stateNode = {
            isHidden: !1
        },
        e
    }
    function Pf(e, t, s) {
        return e = wr(6, e, null, t),
        e.lanes = s,
        e
    }
    function Nf(e, t, s) {
        return t = wr(4, e.children !== null ? e.children : [], e.key, t),
        t.lanes = s,
        t.stateNode = {
            containerInfo: e.containerInfo,
            pendingChildren: null,
            implementation: e.implementation
        },
        t
    }
    function cv(e, t, s, l, f) {
        this.tag = t,
        this.containerInfo = e,
        this.finishedWork = this.pingCache = this.current = this.pendingChildren = null,
        this.timeoutHandle = -1,
        this.callbackNode = this.pendingContext = this.context = null,
        this.callbackPriority = 0,
        this.eventTimes = ec(0),
        this.expirationTimes = ec(-1),
        this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
        this.entanglements = ec(0),
        this.identifierPrefix = l,
        this.onRecoverableError = f,
        this.mutableSourceEagerHydrationData = null
    }
    function bf(e, t, s, l, f, h, v, T, P) {
        return e = new cv(e,t,s,T,P),
        t === 1 ? (t = 1,
        h === !0 && (t |= 8)) : t = 0,
        h = wr(3, null, null, t),
        e.current = h,
        h.stateNode = e,
        h.memoizedState = {
            element: l,
            isDehydrated: s,
            cache: null,
            transitions: null,
            pendingSuspenseBoundaries: null
        },
        Bc(h),
        e
    }
    function fv(e, t, s) {
        var l = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
        return {
            $$typeof: H,
            key: l == null ? null : "" + l,
            children: e,
            containerInfo: t,
            implementation: s
        }
    }
    function Pm(e) {
        if (!e)
            return Ai;
        e = e._reactInternals;
        e: {
            if (Fe(e) !== e || e.tag !== 1)
                throw Error(r(170));
            var t = e;
            do {
                switch (t.tag) {
                case 3:
                    t = t.stateNode.context;
                    break e;
                case 1:
                    if (jn(t.type)) {
                        t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                        break e
                    }
                }
                t = t.return
            } while (t !== null);
            throw Error(r(171))
        }
        if (e.tag === 1) {
            var s = e.type;
            if (jn(s))
                return tp(e, s, t)
        }
        return t
    }
    function Nm(e, t, s, l, f, h, v, T, P) {
        return e = bf(s, l, !0, e, f, h, v, T, P),
        e.context = Pm(null),
        s = e.current,
        l = wn(),
        f = Ui(s),
        h = mi(l, f),
        h.callback = t ?? null,
        zi(s, h, f),
        e.current.lanes = f,
        Wo(e, f, l),
        Dn(e, l),
        e
    }
    function Ka(e, t, s, l) {
        var f = t.current
          , h = wn()
          , v = Ui(f);
        return s = Pm(s),
        t.context === null ? t.context = s : t.pendingContext = s,
        t = mi(h, v),
        t.payload = {
            element: e
        },
        l = l === void 0 ? null : l,
        l !== null && (t.callback = l),
        e = zi(f, t, v),
        e !== null && (Wr(e, f, v, h),
        Na(e, f, v)),
        v
    }
    function Za(e) {
        if (e = e.current,
        !e.child)
            return null;
        switch (e.child.tag) {
        case 5:
            return e.child.stateNode;
        default:
            return e.child.stateNode
        }
    }
    function bm(e, t) {
        if (e = e.memoizedState,
        e !== null && e.dehydrated !== null) {
            var s = e.retryLane;
            e.retryLane = s !== 0 && s < t ? s : t
        }
    }
    function Mf(e, t) {
        bm(e, t),
        (e = e.alternate) && bm(e, t)
    }
    function dv() {
        return null
    }
    var Mm = typeof reportError == "function" ? reportError : function(e) {
        console.error(e)
    }
    ;
    function Rf(e) {
        this._internalRoot = e
    }
    Ja.prototype.render = Rf.prototype.render = function(e) {
        var t = this._internalRoot;
        if (t === null)
            throw Error(r(409));
        Ka(e, t, null, null)
    }
    ,
    Ja.prototype.unmount = Rf.prototype.unmount = function() {
        var e = this._internalRoot;
        if (e !== null) {
            this._internalRoot = null;
            var t = e.containerInfo;
            ws(function() {
                Ka(null, e, null, null)
            }),
            t[ci] = null
        }
    }
    ;
    function Ja(e) {
        this._internalRoot = e
    }
    Ja.prototype.unstable_scheduleHydration = function(e) {
        if (e) {
            var t = hh();
            e = {
                blockedOn: null,
                target: e,
                priority: t
            };
            for (var s = 0; s < Mi.length && t !== 0 && t < Mi[s].priority; s++)
                ;
            Mi.splice(s, 0, e),
            s === 0 && gh(e)
        }
    }
    ;
    function Lf(e) {
        return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
    }
    function eu(e) {
        return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
    }
    function Rm() {}
    function hv(e, t, s, l, f) {
        if (f) {
            if (typeof l == "function") {
                var h = l;
                l = function() {
                    var A = Za(v);
                    h.call(A)
                }
            }
            var v = Nm(t, l, e, 0, null, !1, !1, "", Rm);
            return e._reactRootContainer = v,
            e[ci] = v.current,
            el(e.nodeType === 8 ? e.parentNode : e),
            ws(),
            v
        }
        for (; f = e.lastChild; )
            e.removeChild(f);
        if (typeof l == "function") {
            var T = l;
            l = function() {
                var A = Za(P);
                T.call(A)
            }
        }
        var P = bf(e, 0, !1, null, null, !1, !1, "", Rm);
        return e._reactRootContainer = P,
        e[ci] = P.current,
        el(e.nodeType === 8 ? e.parentNode : e),
        ws(function() {
            Ka(t, P, s, l)
        }),
        P
    }
    function tu(e, t, s, l, f) {
        var h = s._reactRootContainer;
        if (h) {
            var v = h;
            if (typeof f == "function") {
                var T = f;
                f = function() {
                    var P = Za(v);
                    T.call(P)
                }
            }
            Ka(t, v, e, f)
        } else
            v = hv(s, t, e, f, l);
        return Za(v)
    }
    fh = function(e) {
        switch (e.tag) {
        case 3:
            var t = e.stateNode;
            if (t.current.memoizedState.isDehydrated) {
                var s = Fo(t.pendingLanes);
                s !== 0 && (tc(t, s | 1),
                Dn(t, Oe()),
                (Be & 6) === 0 && (fo = Oe() + 500,
                Di()))
            }
            break;
        case 13:
            ws(function() {
                var l = pi(e, 1);
                if (l !== null) {
                    var f = wn();
                    Wr(l, e, 1, f)
                }
            }),
            Mf(e, 1)
        }
    }
    ,
    nc = function(e) {
        if (e.tag === 13) {
            var t = pi(e, 134217728);
            if (t !== null) {
                var s = wn();
                Wr(t, e, 134217728, s)
            }
            Mf(e, 134217728)
        }
    }
    ,
    dh = function(e) {
        if (e.tag === 13) {
            var t = Ui(e)
              , s = pi(e, t);
            if (s !== null) {
                var l = wn();
                Wr(s, e, t, l)
            }
            Mf(e, t)
        }
    }
    ,
    hh = function() {
        return Ye
    }
    ,
    ph = function(e, t) {
        var s = Ye;
        try {
            return Ye = e,
            t()
        } finally {
            Ye = s
        }
    }
    ,
    jr = function(e, t, s) {
        switch (t) {
        case "input":
            if (I(e, s),
            t = s.name,
            s.type === "radio" && t != null) {
                for (s = e; s.parentNode; )
                    s = s.parentNode;
                for (s = s.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'),
                t = 0; t < s.length; t++) {
                    var l = s[t];
                    if (l !== e && l.form === e.form) {
                        var f = va(l);
                        if (!f)
                            throw Error(r(90));
                        It(l),
                        I(l, f)
                    }
                }
            }
            break;
        case "textarea":
            Hr(e, s);
            break;
        case "select":
            t = s.value,
            t != null && $e(e, !!s.multiple, t, !1)
        }
    }
    ,
    pr = Sf,
    Ei = ws;
    var pv = {
        usingClientEntryPoint: !1,
        Events: [rl, Zs, va, $r, ai, Sf]
    }
      , _l = {
        findFiberByHostInstance: ds,
        bundleType: 0,
        version: "18.3.1",
        rendererPackageName: "react-dom"
    }
      , mv = {
        bundleType: _l.bundleType,
        version: _l.version,
        rendererPackageName: _l.rendererPackageName,
        rendererConfig: _l.rendererConfig,
        overrideHookState: null,
        overrideHookStateDeletePath: null,
        overrideHookStateRenamePath: null,
        overrideProps: null,
        overridePropsDeletePath: null,
        overridePropsRenamePath: null,
        setErrorHandler: null,
        setSuspenseHandler: null,
        scheduleUpdate: null,
        currentDispatcherRef: j.ReactCurrentDispatcher,
        findHostInstanceByFiber: function(e) {
            return e = qn(e),
            e === null ? null : e.stateNode
        },
        findFiberByHostInstance: _l.findFiberByHostInstance || dv,
        findHostInstancesForRefresh: null,
        scheduleRefresh: null,
        scheduleRoot: null,
        setRefreshHandler: null,
        getCurrentFiber: null,
        reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
        var nu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!nu.isDisabled && nu.supportsFiber)
            try {
                Yr = nu.inject(mv),
                vn = nu
            } catch {}
    }
    return In.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = pv,
    In.createPortal = function(e, t) {
        var s = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!Lf(t))
            throw Error(r(200));
        return fv(e, t, null, s)
    }
    ,
    In.createRoot = function(e, t) {
        if (!Lf(e))
            throw Error(r(299));
        var s = !1
          , l = ""
          , f = Mm;
        return t != null && (t.unstable_strictMode === !0 && (s = !0),
        t.identifierPrefix !== void 0 && (l = t.identifierPrefix),
        t.onRecoverableError !== void 0 && (f = t.onRecoverableError)),
        t = bf(e, 1, !1, null, null, s, !1, l, f),
        e[ci] = t.current,
        el(e.nodeType === 8 ? e.parentNode : e),
        new Rf(t)
    }
    ,
    In.findDOMNode = function(e) {
        if (e == null)
            return null;
        if (e.nodeType === 1)
            return e;
        var t = e._reactInternals;
        if (t === void 0)
            throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","),
            Error(r(268, e)));
        return e = qn(t),
        e = e === null ? null : e.stateNode,
        e
    }
    ,
    In.flushSync = function(e) {
        return ws(e)
    }
    ,
    In.hydrate = function(e, t, s) {
        if (!eu(t))
            throw Error(r(200));
        return tu(null, e, t, !0, s)
    }
    ,
    In.hydrateRoot = function(e, t, s) {
        if (!Lf(e))
            throw Error(r(405));
        var l = s != null && s.hydratedSources || null
          , f = !1
          , h = ""
          , v = Mm;
        if (s != null && (s.unstable_strictMode === !0 && (f = !0),
        s.identifierPrefix !== void 0 && (h = s.identifierPrefix),
        s.onRecoverableError !== void 0 && (v = s.onRecoverableError)),
        t = Nm(t, null, e, 1, s ?? null, f, !1, h, v),
        e[ci] = t.current,
        el(e),
        l)
            for (e = 0; e < l.length; e++)
                s = l[e],
                f = s._getVersion,
                f = f(s._source),
                t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [s, f] : t.mutableSourceEagerHydrationData.push(s, f);
        return new Ja(t)
    }
    ,
    In.render = function(e, t, s) {
        if (!eu(t))
            throw Error(r(200));
        return tu(null, e, t, !1, s)
    }
    ,
    In.unmountComponentAtNode = function(e) {
        if (!eu(e))
            throw Error(r(40));
        return e._reactRootContainer ? (ws(function() {
            tu(null, null, e, !1, function() {
                e._reactRootContainer = null,
                e[ci] = null
            })
        }),
        !0) : !1
    }
    ,
    In.unstable_batchedUpdates = Sf,
    In.unstable_renderSubtreeIntoContainer = function(e, t, s, l) {
        if (!eu(s))
            throw Error(r(200));
        if (e == null || e._reactInternals === void 0)
            throw Error(r(38));
        return tu(e, t, s, !1, l)
    }
    ,
    In.version = "18.3.1-next-f1338f8080-20240426",
    In
}
var Fm;
function Cv() {
    if (Fm)
        return Af.exports;
    Fm = 1;
    function a() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
            try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)
            } catch (n) {
                console.error(n)
            }
    }
    return a(),
    Af.exports = Tv(),
    Af.exports
}
var Wm;
function Ev() {
    if (Wm)
        return ru;
    Wm = 1;
    var a = Cv();
    return ru.createRoot = a.createRoot,
    ru.hydrateRoot = a.hydrateRoot,
    ru
}
var Pv = Ev();
const Nv = "/assets/navbar-corner-left-MuLnUBYF.webp"
  , bv = "/assets/navbar-corner-right-CVVSVvP0.webp"
  , Mv = "/assets/institutional-nfsu-emblem-only-aEljA5vy.webp"
  , Rv = "/assets/institutional-nfsu-chennai-CM1VJ4n6.webp"
  , Lv = "data:image/webp;base64,UklGRqAFAABXRUJQVlA4IJQFAABwIQCdASpuAFAAPjEUiEKiISEVfAZAIAMEtIBphN619XHDG41DaJMpR/e7IWsjrvhTFm0IcM+cwpGmf6CpJlwlq4q/Df7mwQVP3uyPfkwlPuDrrD70BbKgWchrhli/fQZnRUZyiOJ7sFczPcpWKeH0+Rq15xtttvMS5nqfttvPJ/N1ahCrJWJemtAkUqwVFboC4jpp/9x8fd+ZTVuVrHCJMf1+RrRmFphluii6jHyEm0Kgvx9BckhSxRu2Wbm9Aunn1tEvSqDrBGKytiVg6MJsp6TTnKVXzldFOiKs+LWWAsK7Z+TVuRjlYbQJPajmOUc8LS66yWtmywhLDh3baCXnpbcRikjVfCVuAcekgiRjL1xWJQAA/v/SATdKiCF9K90u0qHUyA5ilGF1o2lE/i4BcSyIzFEzhUO75P00oFVLyEPB8XeRErq710Ib32wpllETRh5pR/ea14d6TwOLvAmbMqx6nw4ceVujbZ1GJvCdYpFpspfgBf4r/NNMx/hdyQWDsW2OKo8WE0HbihjvVYoyzV7t0mLYaGlUzzoEyxQC994FbzfgJvUgGOrYeuCB0o5SohYz58q4KcLEFyAyaD8MRWTlHjD6o16tbZGgq7foPMNPPjFEFcBLc3y29WKbFCScSyhuM0y+T6kIcByCvKO0i+i7eoQx+55z9TOrWMjq5MPEqUHbXE7xTFpU4oLD0+8Uc2iOiterbkZoClROjMfP7q0kkZgDQ9Q8OfQrFL+7Eh739+O/JE1tc76bmvYaMMlARaP4Zo9KVzClKmj3cn6loRHxTQCQ9dleYK4P4hlcILy0m82iRfInYA6ZcVQP4LVeHdriPxXHXpO44pBTpFCA9VkufW3oAHemSbEtEtUiU7oPBfUg7mUa8tp7pyW9M+vw/05t79eUBPrgu2ivk80aw/qHhMHk4Tyx5CBIW1ttMIOfrsWeNdvYIIuyKmaqPeHg3Z1htfkJ4r7LlZDRw4AWyVseazd9GEKGSUqz3IduzTynSHsptP37+WENmYsJrI/BS/uTM+3xJLjXlwRYpP6BWa67ncPmSHIRfDiutfDpU85RCJPwfn/zn4k6a4VZCdvW6UMVe64RIIBY61oqyT7ejuNxCUfhTCaZ/EHf26V4hJjkKWYRQkGt0Ls0wD51jlAbIa/mXMRiPFkds93o0p54pSxO3+X4MA89tTNSxiEpovbVxp4LlF3Jq4g9cLtz2o6Zr+EsUlhHyYsxAxHDrWzvecCLfBEo12ieVIpbOEsM8iToUdrb2SaQhtD0CCTmpRQmp8YK47gR5DS8z+/jc25KBrbUR28SFrUvpu1vlTVCTOfFpZLDK6BXI5uEKoWNv1+cCGhyxNc26T0CyKLvHPGiN+/9UPTYyl94fpAKlQXWPpFYJ98cblOg/l97q0hlVTvquJCn52Ty4dWIO1ut+G9ikKdjtL7p7omMspx3uANgHGVliMc9n/dOx6FphNCNbz/oxkzjkOB0Y3Pww/GgxofecDOzVFZiX1L920b+ltJ7LZVDnPAPH8oXyCxrVkFzlFGrI30t7HqOvPilgKzuB4BR4snngI0vL/9x8adOLy2PQqLmaZDeBOx7lBzrtaDbPOGQtj4kplgtAPOMqnNbgIqwxXj2Q2YAGqPHUpYPMIFHkpnJzWEZVdrX2lCfbdI1kyzKf9+79fZRkKRrNdwWkHOxgdFtu07HaEd1bjenENCPH22mIaY9u1TC7/K0CyvBPp9bpvlw8mkn/GmPNqvZJRM8A75UYMMHWvnZAC6qXAhF8HO4MHvxb7ucYev2SUryH7TO6G03zduUYqUiI0WKViDE7wDShljnet2xUZAMoGGbFS/yob8Mc1rK6kbktynGcaknkqkoCAEQ7ofkCSv9F3aoGeHt/zAAZBRN/WpbDcDF4sOIAAA=";
let Xg = null;
function Bm(a) {
    Xg = a
}
function jv() {
    return Xg
}
function Yu(a=88) {
    if (typeof document > "u")
        return {
            height: a,
            bottom: a
        };
    const n = document.querySelector("nav[aria-label='Primary']");
    if (!n)
        return {
            height: a,
            bottom: a
        };
    const r = n.getBoundingClientRect();
    return r.height === 0 ? {
        height: a,
        bottom: a
    } : {
        height: r.height,
        bottom: r.bottom
    }
}
function Ov(a) {
    const n = document.querySelector(a);
    if (!n)
        return;
    const r = -Yu().bottom
      , i = jv();
    i ? i.scrollTo(n, {
        offset: r,
        duration: 1.2
    }) : n.scrollIntoView({
        behavior: "smooth",
        block: "start"
    })
}
const Av = 200;
function Dv(a) {
    const [n,r] = J.useState(null);
    return J.useEffect( () => {
        const i = a.map(_ => document.getElementById(_)).filter(_ => _ !== null);
        if (!i.length)
            return;
        const o = new Map(i.map(_ => [_.id, _]))
          , u = new Set;
        let c;
        function d() {
            c == null || c.disconnect(),
            u.clear();
            const _ = Math.round(Yu().bottom);
            c = new IntersectionObserver(y => {
                for (const k of y)
                    k.isIntersecting ? u.add(k.target.id) : u.delete(k.target.id);
                const x = a.filter(k => u.has(k))
                  , w = x.filter(k => {
                    const E = o.get(k);
                    return !x.some(R => R !== k && E.contains(o.get(R)))
                }
                );
                if (!w.length)
                    return;
                const S = w.reduce( (k, E) => {
                    const R = o.get(k).getBoundingClientRect().top;
                    return o.get(E).getBoundingClientRect().top > R ? E : k
                }
                );
                r(S)
            }
            ,{
                rootMargin: `-${_}px 0px -70% 0px`,
                threshold: 0
            }),
            i.forEach(y => c.observe(y))
        }
        d();
        let p;
        const m = () => {
            clearTimeout(p),
            p = setTimeout(d, Av)
        }
        ;
        return window.addEventListener("resize", m),
        () => {
            clearTimeout(p),
            window.removeEventListener("resize", m),
            c == null || c.disconnect()
        }
    }
    , []),
    n
}
const Iv = "_navbar_u2r8n_10"
  , zv = "_reveal_u2r8n_42"
  , Fv = "_frame_u2r8n_32"
  , Wv = "_cornerOrnament_u2r8n_33"
  , Bv = "_cornerLeft_u2r8n_94"
  , Uv = "_cornerRight_u2r8n_98"
  , Hv = "_orgLink_u2r8n_107"
  , Vv = "_orgLogo_u2r8n_120"
  , $v = "_navSep_u2r8n_126"
  , Yv = "_orgLeft_u2r8n_141"
  , Xv = "_orgRight_u2r8n_146"
  , qv = "_brand_u2r8n_5"
  , Gv = "_wordmark_u2r8n_184"
  , Qv = "_wordmarkSub_u2r8n_198"
  , Kv = "_links_u2r8n_218"
  , Zv = "_actions_u2r8n_248"
  , Jv = "_menuButton_u2r8n_254"
  , ey = "_mobileLinks_u2r8n_33"
  , St = {
    navbar: Iv,
    reveal: zv,
    frame: Fv,
    cornerOrnament: Wv,
    cornerLeft: Bv,
    cornerRight: Uv,
    orgLink: Hv,
    orgLogo: Vv,
    navSep: $v,
    orgLeft: Yv,
    orgRight: Xv,
    brand: qv,
    wordmark: Gv,
    wordmarkSub: Qv,
    links: Kv,
    actions: Zv,
    menuButton: Jv,
    mobileLinks: ey
}
  , rd = [{
    label: "home",
    href: "#top",
    id: "top"
}, {
    label: "about",
    href: "#about",
    id: "about"
}, {
    label: "stages",
    href: "#phases",
    id: "phases"
}, {
    label: "domains",
    href: "#domains",
    id: "domains"
}, {
    label: "timeline",
    href: "#timeline",
    id: "timeline"
}, {
    label: "sponsors",
    href: "#sponsors",
    id: "sponsors"
}, {
    label: "faq",
    href: "#faq",
    id: "faq"
}, {
    label: "contact",
    href: "#contact",
    id: "contact"
}]
  , ty = rd.map(a => a.id);
function ny() {
    const [a,n] = J.useState(!1)
      , r = Dv(ty);
    function i(o, u) {
        o.preventDefault(),
        Ov(u)
    }
    return g.jsx("nav", {
        className: St.navbar,
        "aria-label": "Primary",
        style: {
            "--navbar-texture": `url(${Lv})`
        },
        children: g.jsxs("div", {
            className: St.reveal,
            children: [g.jsx("div", {
                className: St.frame,
                "aria-hidden": "true"
            }), g.jsx("img", {
                className: `${St.cornerOrnament} ${St.cornerLeft}`,
                src: Nv,
                alt: "",
                "aria-hidden": "true"
            }), g.jsx("img", {
                className: `${St.cornerOrnament} ${St.cornerRight}`,
                src: bv,
                alt: "",
                "aria-hidden": "true"
            }), g.jsx("a", {
                href: "#top",
                className: St.brand,
                children: g.jsxs("span", {
                    className: St.wordmark,
                    children: [g.jsx("strong", {
                        children: "Pinaka"
                    }), g.jsx("span", {
                        className: St.wordmarkSub,
                        children: "CTF"
                    })]
                })
            }), g.jsx("span", {
                className: St.navSep,
                "aria-hidden": "true"
            }), g.jsx("a", {
                className: `${St.orgLink} ${St.orgLeft}`,
                href: "https://nfsu.ac.in/",
                target: "_blank",
                rel: "noreferrer noopener",
                "aria-label": "National Forensic Sciences University (opens in a new tab)",
                children: g.jsx("img", {
                    className: St.orgLogo,
                    src: Mv,
                    width: 300,
                    height: 395,
                    alt: "National Forensic Sciences University"
                })
            }), g.jsx("ul", {
                className: St.links,
                children: rd.map(o => g.jsx("li", {
                    children: g.jsx("a", {
                        href: o.href,
                        "aria-current": r === o.id ? "page" : void 0,
                        onClick: u => i(u, o.href),
                        children: o.label
                    })
                }, o.label))
            }), g.jsxs("div", {
                className: St.actions,
                children: [g.jsx("a", {
                    className: `${St.orgLink} ${St.orgRight}`,
                    href: "https://chennai.nfsu.ac.in/",
                    target: "_blank",
                    rel: "noreferrer noopener",
                    "aria-label": "NFSU Chennai Campus (opens in a new tab)",
                    children: g.jsx("img", {
                        className: St.orgLogo,
                        src: Rv,
                        width: 640,
                        height: 450,
                        alt: "NFSU Chennai Campus"
                    })
                }), g.jsx("button", {
                    type: "button",
                    className: St.menuButton,
                    onClick: () => n(o => !o),
                    "aria-expanded": a,
                    "aria-controls": "mobile-nav-links",
                    "aria-label": a ? "Close menu" : "Open menu",
                    children: g.jsx(ry, {
                        open: a
                    })
                })]
            }), a && g.jsx("ul", {
                id: "mobile-nav-links",
                className: St.mobileLinks,
                children: rd.map(o => g.jsx("li", {
                    children: g.jsx("a", {
                        href: o.href,
                        "aria-current": r === o.id ? "page" : void 0,
                        onClick: u => {
                            i(u, o.href),
                            n(!1)
                        }
                        ,
                        children: o.label
                    })
                }, o.label))
            })]
        })
    })
}
function ry({open: a}) {
    return g.jsx("svg", {
        width: "18",
        height: "18",
        viewBox: "0 0 24 24",
        fill: "none",
        "aria-hidden": "true",
        children: a ? g.jsx("path", {
            d: "M5 5l14 14M19 5 5 19",
            stroke: "currentColor",
            strokeWidth: "1.8",
            strokeLinecap: "round"
        }) : g.jsx("path", {
            d: "M4 7h16M4 12h16M4 17h16",
            stroke: "currentColor",
            strokeWidth: "1.8",
            strokeLinecap: "round"
        })
    })
}
const iy = "/assets/register-cta-CIipNSlN.webp";
let ti = null;
function qg() {
    var d, p;
    if (ti)
        return ti;
    if (typeof window > "u")
        return "mid";
    const a = navigator
      , n = a.hardwareConcurrency ?? 4
      , r = a.deviceMemory ?? 4
      , i = ((d = a.connection) == null ? void 0 : d.saveData) ?? !1
      , o = window.innerWidth < 720;
    if ((((p = window.matchMedia) == null ? void 0 : p.call(window, "(prefers-reduced-motion: reduce)").matches) ?? !1) || i)
        return ti = "low",
        ti;
    let c = 0;
    return c += n >= 8 ? 2 : n >= 4 ? 1 : 0,
    c += r >= 8 ? 2 : r >= 4 ? 1 : 0,
    c += o ? -1 : 0,
    ti = c >= 3 ? "high" : c >= 1 ? "mid" : "low",
    ti
}
function sy(a) {
    if (typeof window > "u" || qg() === "low")
        return;
    const r = [];
    let i = performance.now()
      , o = 0;
    const u = 20;
    function c(d) {
        if (r.push(d - i),
        i = d,
        o += 1,
        o < u) {
            requestAnimationFrame(c);
            return
        }
        r.reduce( (m, _) => m + _, 0) / r.length > 24 && ti !== "low" && (ti = ti === "high" ? "mid" : "low",
        a(ti))
    }
    requestAnimationFrame(c)
}
function li() {
    const [a,n] = J.useState( () => typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    return J.useEffect( () => {
        const r = window.matchMedia("(prefers-reduced-motion: reduce)")
          , i = o => n(o.matches);
        return r.addEventListener("change", i),
        () => r.removeEventListener("change", i)
    }
    , []),
    a
}
function Gg() {
    const a = li()
      , [n,r] = J.useState( () => qg());
    return J.useEffect( () => {
        sy(r)
    }
    , []),
    a ? "low" : n
}
const Lu = "https://chat.whatsapp.com/K0jnq9ujRYa3cPaTXNAKax"
  , Ld = "https://discord.gg/EMCeXpdPT"
  , Gi = "support@pinakactf.com"
  , Xu = "https://unstop.com/p/pinaka-ctf-national-forensic-sciences-university-chennai-1763976"
  , Um = "National Forensic Sciences University, Chennai Campus"
  , oy = "https://maps.app.goo.gl/m5tFCfxHzeYJEFBp9"
  , ly = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3633.739945080127!2d80.1707862103164!3d13.049295587220138!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52613bd27c5e89%3A0xbced9769d8675156!2sNational%20Forensic%20Science%20University!5e1!3m2!1sen!2sin!4v1790798525215!5m2!1sen!2sin"
  , jd = "https://www.linkedin.com/in/pinaka-ctf"
  , Od = "https://www.instagram.com/pinaka_ctf"
  , ay = ""
  , uy = "_root_1o71d_1"
  , cy = "_emblem_1o71d_15"
  , fy = "_emblemStatic_1o71d_24"
  , dy = "_cta_1o71d_46"
  , hy = "_ctaImage_1o71d_46"
  , po = {
    root: uy,
    emblem: cy,
    emblemStatic: fy,
    cta: dy,
    ctaImage: hy
}
  , py = "/logo-640.webp"
  , my = /^https?:\/\//.test(Xu);
function gy() {
    const n = Gg() === "low" ? `${po.emblem} ${po.emblemStatic}` : po.emblem;
    return g.jsxs("div", {
        className: po.root,
        children: [g.jsx("img", {
            className: n,
            src: py,
            width: 500,
            height: 500,
            alt: "Pinaka CTF emblem",
            fetchpriority: "high"
        }), g.jsx("a", {
            href: Xu,
            ...my ? {
                target: "_blank",
                rel: "noreferrer noopener"
            } : null,
            className: po.cta,
            "aria-label": "Register Now",
            children: g.jsx("img", {
                className: po.ctaImage,
                src: iy,
                width: 1140,
                height: 281,
                alt: "",
                "aria-hidden": "true"
            })
        })]
    })
}
function vi(a) {
    if (a === void 0)
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return a
}
function Qg(a, n) {
    a.prototype = Object.create(n.prototype),
    a.prototype.constructor = a,
    a.__proto__ = n
}
/*!
 * GSAP 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var ur = {
    autoSleep: 120,
    force3D: "auto",
    nullTargetWarn: 1,
    units: {
        lineHeight: ""
    }
}, Hl = {
    duration: .5,
    overwrite: !1,
    delay: 0
}, Ad, en, at, Er = 1e8, Ke = 1 / Er, id = Math.PI * 2, _y = id / 4, vy = 0, Kg = Math.sqrt, yy = Math.cos, wy = Math.sin, Xt = function(n) {
    return typeof n == "string"
}, yt = function(n) {
    return typeof n == "function"
}, Si = function(n) {
    return typeof n == "number"
}, Dd = function(n) {
    return typeof n > "u"
}, oi = function(n) {
    return typeof n == "object"
}, Bn = function(n) {
    return n !== !1
}, Id = function() {
    return typeof window < "u"
}, iu = function(n) {
    return yt(n) || Xt(n)
}, Zg = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {}
, pn = Array.isArray, xy = /random\([^)]+\)/g, ky = /,\s*/g, Hm = /(?:-?\.?\d|\.)+/gi, Jg = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, ko = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, zf = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, e0 = /[+-]=-?[.\d]+/, Sy = /[^,'"\[\]\s]+/gi, Ty = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, pt, Jr, sd, zd, cr = {}, ju = {}, t0, n0 = function(n) {
    return (ju = jo(n, cr)) && $n
}, Fd = function(n, r) {
    return console.warn("Invalid property", n, "set to", r, "Missing plugin? gsap.registerPlugin()")
}, Vl = function(n, r) {
    return !r && console.warn(n)
}, r0 = function(n, r) {
    return n && (cr[n] = r) && ju && (ju[n] = r) || cr
}, $l = function() {
    return 0
}, Cy = {
    suppressEvents: !0,
    isStart: !0,
    kill: !1
}, Su = {
    suppressEvents: !0,
    kill: !1
}, Ey = {
    suppressEvents: !0
}, Wd = {}, ts = [], od = {}, i0, rr = {}, Ff = {}, Vm = 30, Tu = [], Bd = "", Ud = function(n) {
    var r = n[0], i, o;
    if (oi(r) || yt(r) || (n = [n]),
    !(i = (r._gsap || {}).harness)) {
        for (o = Tu.length; o-- && !Tu[o].targetTest(r); )
            ;
        i = Tu[o]
    }
    for (o = n.length; o--; )
        n[o] && (n[o]._gsap || (n[o]._gsap = new E0(n[o],i))) || n.splice(o, 1);
    return n
}, Ls = function(n) {
    return n._gsap || Ud(Pr(n))[0]._gsap
}, s0 = function(n, r, i) {
    return (i = n[r]) && yt(i) ? n[r]() : Dd(i) && n.getAttribute && n.getAttribute(r) || i
}, Un = function(n, r) {
    return (n = n.split(",")).forEach(r) || n
}, Tt = function(n) {
    return Math.round(n * 1e5) / 1e5 || 0
}, ht = function(n) {
    return Math.round(n * 1e7) / 1e7 || 0
}, Eo = function(n, r) {
    var i = r.charAt(0)
      , o = parseFloat(r.substr(2));
    return n = parseFloat(n),
    i === "+" ? n + o : i === "-" ? n - o : i === "*" ? n * o : n / o
}, Py = function(n, r) {
    for (var i = r.length, o = 0; n.indexOf(r[o]) < 0 && ++o < i; )
        ;
    return o < i
}, Ou = function() {
    var n = ts.length, r = ts.slice(0), i, o;
    for (od = {},
    ts.length = 0,
    i = 0; i < n; i++)
        o = r[i],
        o && o._lazy && (o.render(o._lazy[0], o._lazy[1], !0)._lazy = 0)
}, Hd = function(n) {
    return !!(n._initted || n._startAt || n.add)
}, o0 = function(n, r, i, o) {
    ts.length && !en && Ou(),
    n.render(r, i, !!(en && r < 0 && Hd(n))),
    ts.length && !en && Ou()
}, l0 = function(n) {
    var r = parseFloat(n);
    return (r || r === 0) && (n + "").match(Sy).length < 2 ? r : Xt(n) ? n.trim() : n
}, a0 = function(n) {
    return n
}, fr = function(n, r) {
    for (var i in r)
        i in n || (n[i] = r[i]);
    return n
}, Ny = function(n) {
    return function(r, i) {
        for (var o in i)
            o in r || o === "duration" && n || o === "ease" || (r[o] = i[o])
    }
}, jo = function(n, r) {
    for (var i in r)
        n[i] = r[i];
    return n
}, $m = function a(n, r) {
    for (var i in r)
        i !== "__proto__" && i !== "constructor" && i !== "prototype" && (n[i] = oi(r[i]) ? a(n[i] || (n[i] = {}), r[i]) : r[i]);
    return n
}, Au = function(n, r) {
    var i = {}, o;
    for (o in n)
        o in r || (i[o] = n[o]);
    return i
}, Rl = function(n) {
    var r = n.parent || pt
      , i = n.keyframes ? Ny(pn(n.keyframes)) : fr;
    if (Bn(n.inherit))
        for (; r; )
            i(n, r.vars.defaults),
            r = r.parent || r._dp;
    return n
}, by = function(n, r) {
    for (var i = n.length, o = i === r.length; o && i-- && n[i] === r[i]; )
        ;
    return i < 0
}, u0 = function(n, r, i, o, u) {
    var c = n[o], d;
    if (u)
        for (d = r[u]; c && c[u] > d; )
            c = c._prev;
    return c ? (r._next = c._next,
    c._next = r) : (r._next = n[i],
    n[i] = r),
    r._next ? r._next._prev = r : n[o] = r,
    r._prev = c,
    r.parent = r._dp = n,
    r
}, qu = function(n, r, i, o) {
    i === void 0 && (i = "_first"),
    o === void 0 && (o = "_last");
    var u = r._prev
      , c = r._next;
    u ? u._next = c : n[i] === r && (n[i] = c),
    c ? c._prev = u : n[o] === r && (n[o] = u),
    r._next = r._prev = r.parent = null
}, is = function(n, r) {
    n.parent && (!r || n.parent.autoRemoveChildren) && n.parent.remove && n.parent.remove(n),
    n._act = 0
}, js = function(n, r) {
    if (n && (!r || r._end > n._dur || r._start < 0))
        for (var i = n; i; )
            i._dirty = 1,
            i = i.parent;
    return n
}, My = function(n) {
    for (var r = n.parent; r && r.parent; )
        r._dirty = 1,
        r.totalDuration(),
        r = r.parent;
    return n
}, ld = function(n, r, i, o) {
    return n._startAt && (en ? n._startAt.revert(Su) : n.vars.immediateRender && !n.vars.autoRevert || n._startAt.render(r, !0, o))
}, Ry = function a(n) {
    return !n || n._ts && a(n.parent)
}, Ym = function(n) {
    return n._repeat ? Oo(n._tTime, n = n.duration() + n._rDelay) * n : 0
}, Oo = function(n, r) {
    var i = Math.floor(n = ht(n / r));
    return n && i === n ? i - 1 : i
}, Du = function(n, r) {
    return (n - r._start) * r._ts + (r._ts >= 0 ? 0 : r._dirty ? r.totalDuration() : r._tDur)
}, Gu = function(n) {
    return n._end = ht(n._start + (n._tDur / Math.abs(n._ts || n._rts || Ke) || 0))
}, Qu = function(n, r) {
    var i = n._dp;
    return i && i.smoothChildTiming && n._ts && (n._start = ht(i._time - (n._ts > 0 ? r / n._ts : ((n._dirty ? n.totalDuration() : n._tDur) - r) / -n._ts)),
    Gu(n),
    i._dirty || js(i, n)),
    n
}, c0 = function(n, r) {
    var i;
    if ((r._time || !r._dur && r._initted || r._start < n._time && (r._dur || !r.add)) && (i = Du(n.rawTime(), r),
    (!r._dur || Jl(0, r.totalDuration(), i) - r._tTime > Ke) && r.render(i, !0)),
    js(n, r)._dp && n._initted && n._time >= n._dur && n._ts) {
        if (n._dur < n.duration())
            for (i = n; i._dp; )
                i.rawTime() >= 0 && i.totalTime(i._tTime),
                i = i._dp;
        n._zTime = -Ke
    }
}, ni = function(n, r, i, o) {
    return r.parent && is(r),
    r._start = ht((Si(i) ? i : i || n !== pt ? Sr(n, i, r) : n._time) + r._delay),
    r._end = ht(r._start + (r.totalDuration() / Math.abs(r.timeScale()) || 0)),
    u0(n, r, "_first", "_last", n._sort ? "_start" : 0),
    ad(r) || (n._recent = r),
    o || c0(n, r),
    n._ts < 0 && Qu(n, n._tTime),
    n
}, f0 = function(n, r) {
    return (cr.ScrollTrigger || Fd("scrollTrigger", r)) && cr.ScrollTrigger.create(r, n)
}, d0 = function(n, r, i, o, u) {
    if ($d(n, r, u),
    !n._initted)
        return 1;
    if (!i && n._pt && !en && (n._dur && n.vars.lazy !== !1 || !n._dur && n.vars.lazy) && i0 !== sr.frame)
        return ts.push(n),
        n._lazy = [u, o],
        1
}, Ly = function a(n) {
    var r = n.parent;
    return r && r._ts && r._initted && !r._lock && (r.rawTime() < 0 || a(r))
}, ad = function(n) {
    var r = n.data;
    return r === "isFromStart" || r === "isStart"
}, jy = function(n, r, i, o) {
    var u = n.ratio, c = r < 0 || !r && (!n._start && Ly(n) && !(!n._initted && ad(n)) || (n._ts < 0 || n._dp._ts < 0) && !ad(n)) ? 0 : 1, d = n._rDelay, p = 0, m, _, y;
    if (d && n._repeat && (p = Jl(0, n._tDur, r),
    _ = Oo(p, d),
    n._yoyo && _ & 1 && (c = 1 - c),
    _ !== Oo(n._tTime, d) && (u = 1 - c,
    n.vars.repeatRefresh && n._initted && n.invalidate())),
    c !== u || en || o || n._zTime === Ke || !r && n._zTime) {
        if (!n._initted && d0(n, r, o, i, p))
            return;
        for (y = n._zTime,
        n._zTime = r || (i ? Ke : 0),
        i || (i = r && !y),
        n.ratio = c,
        n._from && (c = 1 - c),
        n._time = 0,
        n._tTime = p,
        m = n._pt; m; )
            m.r(c, m.d),
            m = m._next;
        r < 0 && ld(n, r, i, !0),
        n._onUpdate && !i && lr(n, "onUpdate"),
        p && n._repeat && !i && n.parent && lr(n, "onRepeat"),
        (r >= n._tDur || r < 0) && n.ratio === c && (c && is(n, 1),
        !i && !en && (lr(n, c ? "onComplete" : "onReverseComplete", !0),
        n._prom && n._prom()))
    } else
        n._zTime || (n._zTime = r)
}, Oy = function(n, r, i) {
    var o;
    if (i > r)
        for (o = n._first; o && o._start <= i; ) {
            if (o.data === "isPause" && o._start > r)
                return o;
            o = o._next
        }
    else
        for (o = n._last; o && o._start >= i; ) {
            if (o.data === "isPause" && o._start < r)
                return o;
            o = o._prev
        }
}, Ao = function(n, r, i, o) {
    var u = n._repeat
      , c = ht(r) || 0
      , d = n._tTime / n._tDur;
    return d && !o && (n._time *= c / n._dur),
    n._dur = c,
    n._tDur = u ? u < 0 ? 1e10 : ht(c * (u + 1) + n._rDelay * u) : c,
    d > 0 && !o && Qu(n, n._tTime = n._tDur * d),
    n.parent && Gu(n),
    i || js(n.parent, n),
    n
}, Xm = function(n) {
    return n instanceof Wn ? js(n) : Ao(n, n._dur)
}, Ay = {
    _start: 0,
    endTime: $l,
    totalDuration: $l
}, Sr = function a(n, r, i) {
    var o = n.labels, u = n._recent || Ay, c = n.duration() >= Er ? u.endTime(!1) : n._dur, d, p, m;
    return Xt(r) && (isNaN(r) || r in o) ? (p = r.charAt(0),
    m = r.substr(-1) === "%",
    d = r.indexOf("="),
    p === "<" || p === ">" ? (d >= 0 && (r = r.replace(/=/, "")),
    (p === "<" ? u._start : u.endTime(u._repeat >= 0)) + (parseFloat(r.substr(1)) || 0) * (m ? (d < 0 ? u : i).totalDuration() / 100 : 1)) : d < 0 ? (r in o || (o[r] = c),
    o[r]) : (p = parseFloat(r.charAt(d - 1) + r.substr(d + 1)),
    m && i && (p = p / 100 * (pn(i) ? i[0] : i).totalDuration()),
    d > 1 ? a(n, r.substr(0, d - 1), i) + p : c + p)) : r == null ? c : +r
}, Ll = function(n, r, i) {
    var o = Si(r[1]), u = (o ? 2 : 1) + (n < 2 ? 0 : 1), c = r[u], d, p;
    if (o && (c.duration = r[1]),
    c.parent = i,
    n) {
        for (d = c,
        p = i; p && !("immediateRender" in d); )
            d = p.vars.defaults || {},
            p = Bn(p.vars.inherit) && p.parent;
        c.immediateRender = Bn(d.immediateRender),
        n < 2 ? c.runBackwards = 1 : c.startAt = r[u - 1]
    }
    return new Rt(r[0],c,r[u + 1])
}, as = function(n, r) {
    return n || n === 0 ? r(n) : r
}, Jl = function(n, r, i) {
    return i < n ? n : i > r ? r : i
}, dn = function(n, r) {
    return !Xt(n) || !(r = Ty.exec(n)) ? "" : r[1]
}, Dy = function(n, r, i) {
    return as(i, function(o) {
        return Jl(n, r, o)
    })
}, ud = [].slice, h0 = function(n, r) {
    return n && oi(n) && "length" in n && (!r && !n.length || n.length - 1 in n && oi(n[0])) && !n.nodeType && n !== Jr
}, Iy = function(n, r, i) {
    return i === void 0 && (i = []),
    n.forEach(function(o) {
        var u;
        return Xt(o) && !r || h0(o, 1) ? (u = i).push.apply(u, Pr(o)) : i.push(o)
    }) || i
}, Pr = function(n, r, i) {
    return at && !r && at.selector ? at.selector(n) : Xt(n) && !i && (sd || !Do()) ? ud.call((r || zd).querySelectorAll(n), 0) : pn(n) ? Iy(n, i) : h0(n) ? ud.call(n, 0) : n ? [n] : []
}, cd = function(n) {
    return n = Pr(n)[0] || Vl("Invalid scope") || {},
    function(r) {
        var i = n.current || n.nativeElement || n;
        return Pr(r, i.querySelectorAll ? i : i === n ? Vl("Invalid scope") || zd.createElement("div") : n)
    }
}, p0 = function(n) {
    return n.sort(function() {
        return .5 - Math.random()
    })
}, m0 = function(n) {
    if (yt(n))
        return n;
    var r = oi(n) ? n : {
        each: n
    }
      , i = Os(r.ease)
      , o = r.from || 0
      , u = parseFloat(r.base) || 0
      , c = {}
      , d = o > 0 && o < 1
      , p = isNaN(o) || d
      , m = r.axis
      , _ = o
      , y = o;
    return Xt(o) ? _ = y = {
        center: .5,
        edges: .5,
        end: 1
    }[o] || 0 : !d && p && (_ = o[0],
    y = o[1]),
    function(x, w, S) {
        var k = (S || r).length, E = c[k], R, O, z, j, F, H, D, X, V;
        if (!E) {
            if (V = r.grid === "auto" ? 0 : (r.grid || [1, Er])[1],
            !V) {
                for (D = -Er; D < (D = S[V++].getBoundingClientRect().left) && V < k; )
                    ;
                V < k && V--
            }
            for (E = c[k] = [],
            R = p ? Math.min(V, k) * _ - .5 : o % V,
            O = V === Er ? 0 : p ? k * y / V - .5 : o / V | 0,
            D = 0,
            X = Er,
            H = 0; H < k; H++)
                z = H % V - R,
                j = O - (H / V | 0),
                E[H] = F = m ? Math.abs(m === "y" ? j : z) : Kg(z * z + j * j),
                F > D && (D = F),
                F < X && (X = F);
            o === "random" && p0(E),
            E.max = D - X,
            E.min = X,
            E.v = k = (parseFloat(r.amount) || parseFloat(r.each) * (V > k ? k - 1 : m ? m === "y" ? k / V : V : Math.max(V, k / V)) || 0) * (o === "edges" ? -1 : 1),
            E.b = k < 0 ? u - k : u,
            E.u = dn(r.amount || r.each) || 0,
            i = i && k < 0 ? Qy(i) : i
        }
        return k = (E[x] - E.min) / E.max || 0,
        ht(E.b + (i ? i(k) : k) * E.v) + E.u
    }
}, fd = function(n) {
    var r = Math.pow(10, ((n + "").split(".")[1] || "").length);
    return function(i) {
        var o = ht(Math.round(parseFloat(i) / n) * n * r);
        return (o - o % 1) / r + (Si(i) ? 0 : dn(i))
    }
}, g0 = function(n, r) {
    var i = pn(n), o, u;
    return !i && oi(n) && (o = i = n.radius || Er,
    n.values ? (n = Pr(n.values),
    (u = !Si(n[0])) && (o *= o)) : n = fd(n.increment)),
    as(r, i ? yt(n) ? function(c) {
        return u = n(c),
        Math.abs(u - c) <= o ? u : c
    }
    : function(c) {
        for (var d = parseFloat(u ? c.x : c), p = parseFloat(u ? c.y : 0), m = Er, _ = 0, y = n.length, x, w; y--; )
            u ? (x = n[y].x - d,
            w = n[y].y - p,
            x = x * x + w * w) : x = Math.abs(n[y] - d),
            x < m && (m = x,
            _ = y);
        return _ = !o || m <= o ? n[_] : c,
        u || _ === c || Si(c) ? _ : _ + dn(c)
    }
    : fd(n))
}, _0 = function(n, r, i, o) {
    return as(pn(n) ? !r : i === !0 ? !!(i = 0) : !o, function() {
        return pn(n) ? n[~~(Math.random() * n.length)] : (i = i || 1e-5) && (o = i < 1 ? Math.pow(10, (i + "").length - 2) : 1) && Math.floor(Math.round((n - i / 2 + Math.random() * (r - n + i * .99)) / i) * i * o) / o
    })
}, zy = function() {
    for (var n = arguments.length, r = new Array(n), i = 0; i < n; i++)
        r[i] = arguments[i];
    return function(o) {
        return r.reduce(function(u, c) {
            return c(u)
        }, o)
    }
}, Fy = function(n, r) {
    return function(i) {
        return n(parseFloat(i)) + (r || dn(i))
    }
}, Wy = function(n, r, i) {
    return y0(n, r, 0, 1, i)
}, v0 = function(n, r, i) {
    return as(i, function(o) {
        return n[~~r(o)]
    })
}, By = function a(n, r, i) {
    var o = r - n;
    return pn(n) ? v0(n, a(0, n.length), r) : as(i, function(u) {
        return (o + (u - n) % o) % o + n
    })
}, Uy = function a(n, r, i) {
    var o = r - n
      , u = o * 2;
    return pn(n) ? v0(n, a(0, n.length - 1), r) : as(i, function(c) {
        return c = (u + (c - n) % u) % u || 0,
        n + (c > o ? u - c : c)
    })
}, Yl = function(n) {
    return n.replace(xy, function(r) {
        var i = r.indexOf("[") + 1
          , o = r.substring(i || 7, i ? r.indexOf("]") : r.length - 1).split(ky);
        return _0(i ? o : +o[0], i ? 0 : +o[1], +o[2] || 1e-5)
    })
}, y0 = function(n, r, i, o, u) {
    var c = r - n
      , d = o - i;
    return as(u, function(p) {
        return i + ((p - n) / c * d || 0)
    })
}, Hy = function a(n, r, i, o) {
    var u = isNaN(n + r) ? 0 : function(w) {
        return (1 - w) * n + w * r
    }
    ;
    if (!u) {
        var c = Xt(n), d = {}, p, m, _, y, x;
        if (i === !0 && (o = 1) && (i = null),
        c)
            n = {
                p: n
            },
            r = {
                p: r
            };
        else if (pn(n) && !pn(r)) {
            for (_ = [],
            y = n.length,
            x = y - 2,
            m = 1; m < y; m++)
                _.push(a(n[m - 1], n[m]));
            y--,
            u = function(S) {
                S *= y;
                var k = Math.min(x, ~~S);
                return _[k](S - k)
            }
            ,
            i = r
        } else
            o || (n = jo(pn(n) ? [] : {}, n));
        if (!_) {
            for (p in r)
                Vd.call(d, n, p, "get", r[p]);
            u = function(S) {
                return qd(S, d) || (c ? n.p : n)
            }
        }
    }
    return as(i, u)
}, qm = function(n, r, i) {
    var o = n.labels, u = Er, c, d, p;
    for (c in o)
        d = o[c] - r,
        d < 0 == !!i && d && u > (d = Math.abs(d)) && (p = c,
        u = d);
    return p
}, lr = function(n, r, i) {
    var o = n.vars, u = o[r], c = at, d = n._ctx, p, m, _;
    if (u)
        return p = o[r + "Params"],
        m = o.callbackScope || n,
        i && ts.length && Ou(),
        d && (at = d),
        _ = p ? u.apply(m, p) : u.call(m),
        at = c,
        _
}, Tl = function(n) {
    return is(n),
    n.scrollTrigger && n.scrollTrigger.kill(!!en),
    n.progress() < 1 && lr(n, "onInterrupt"),
    n
}, So, w0 = [], x0 = function(n) {
    if (n)
        if (n = !n.name && n.default || n,
        Id() || n.headless) {
            var r = n.name
              , i = yt(n)
              , o = r && !i && n.init ? function() {
                this._props = []
            }
            : n
              , u = {
                init: $l,
                render: qd,
                add: Vd,
                kill: ow,
                modifier: sw,
                rawVars: 0
            }
              , c = {
                targetTest: 0,
                get: 0,
                getSetter: Xd,
                aliases: {},
                register: 0
            };
            if (Do(),
            n !== o) {
                if (rr[r])
                    return;
                fr(o, fr(Au(n, u), c)),
                jo(o.prototype, jo(u, Au(n, c))),
                rr[o.prop = r] = o,
                n.targetTest && (Tu.push(o),
                Wd[r] = 1),
                r = (r === "css" ? "CSS" : r.charAt(0).toUpperCase() + r.substr(1)) + "Plugin"
            }
            r0(r, o),
            n.register && n.register($n, o, Hn)
        } else
            w0.push(n)
}, Qe = 255, Cl = {
    aqua: [0, Qe, Qe],
    lime: [0, Qe, 0],
    silver: [192, 192, 192],
    black: [0, 0, 0],
    maroon: [128, 0, 0],
    teal: [0, 128, 128],
    blue: [0, 0, Qe],
    navy: [0, 0, 128],
    white: [Qe, Qe, Qe],
    olive: [128, 128, 0],
    yellow: [Qe, Qe, 0],
    orange: [Qe, 165, 0],
    gray: [128, 128, 128],
    purple: [128, 0, 128],
    green: [0, 128, 0],
    red: [Qe, 0, 0],
    pink: [Qe, 192, 203],
    cyan: [0, Qe, Qe],
    transparent: [Qe, Qe, Qe, 0]
}, Wf = function(n, r, i) {
    return n += n < 0 ? 1 : n > 1 ? -1 : 0,
    (n * 6 < 1 ? r + (i - r) * n * 6 : n < .5 ? i : n * 3 < 2 ? r + (i - r) * (2 / 3 - n) * 6 : r) * Qe + .5 | 0
}, k0 = function(n, r, i) {
    var o = n ? Si(n) ? [n >> 16, n >> 8 & Qe, n & Qe] : 0 : Cl.black, u, c, d, p, m, _, y, x, w, S;
    if (!o) {
        if (n.substr(-1) === "," && (n = n.substr(0, n.length - 1)),
        Cl[n])
            o = Cl[n];
        else if (n.charAt(0) === "#") {
            if (n.length < 6 && (u = n.charAt(1),
            c = n.charAt(2),
            d = n.charAt(3),
            n = "#" + u + u + c + c + d + d + (n.length === 5 ? n.charAt(4) + n.charAt(4) : "")),
            n.length === 9)
                return o = parseInt(n.substr(1, 6), 16),
                [o >> 16, o >> 8 & Qe, o & Qe, parseInt(n.substr(7), 16) / 255];
            n = parseInt(n.substr(1), 16),
            o = [n >> 16, n >> 8 & Qe, n & Qe]
        } else if (n.substr(0, 3) === "hsl") {
            if (o = S = n.match(Hm),
            !r)
                p = +o[0] % 360 / 360,
                m = +o[1] / 100,
                _ = +o[2] / 100,
                c = _ <= .5 ? _ * (m + 1) : _ + m - _ * m,
                u = _ * 2 - c,
                o.length > 3 && (o[3] *= 1),
                o[0] = Wf(p + 1 / 3, u, c),
                o[1] = Wf(p, u, c),
                o[2] = Wf(p - 1 / 3, u, c);
            else if (~n.indexOf("="))
                return o = n.match(Jg),
                i && o.length < 4 && (o[3] = 1),
                o
        } else
            o = n.match(Hm) || Cl.transparent;
        o = o.map(Number)
    }
    return r && !S && (u = o[0] / Qe,
    c = o[1] / Qe,
    d = o[2] / Qe,
    y = Math.max(u, c, d),
    x = Math.min(u, c, d),
    _ = (y + x) / 2,
    y === x ? p = m = 0 : (w = y - x,
    m = _ > .5 ? w / (2 - y - x) : w / (y + x),
    p = y === u ? (c - d) / w + (c < d ? 6 : 0) : y === c ? (d - u) / w + 2 : (u - c) / w + 4,
    p *= 60),
    o[0] = ~~(p + .5),
    o[1] = ~~(m * 100 + .5),
    o[2] = ~~(_ * 100 + .5)),
    i && o.length < 4 && (o[3] = 1),
    o
}, S0 = function(n) {
    var r = []
      , i = []
      , o = -1;
    return n.split(ns).forEach(function(u) {
        var c = u.match(ko) || [];
        r.push.apply(r, c),
        i.push(o += c.length + 1)
    }),
    r.c = i,
    r
}, Gm = function(n, r, i) {
    var o = "", u = (n + o).match(ns), c = r ? "hsla(" : "rgba(", d = 0, p, m, _, y;
    if (!u)
        return n;
    if (u = u.map(function(x) {
        return (x = k0(x, r, 1)) && c + (r ? x[0] + "," + x[1] + "%," + x[2] + "%," + x[3] : x.join(",")) + ")"
    }),
    i && (_ = S0(n),
    p = i.c,
    p.join(o) !== _.c.join(o)))
        for (m = n.replace(ns, "1").split(ko),
        y = m.length - 1; d < y; d++)
            o += m[d] + (~p.indexOf(d) ? u.shift() || c + "0,0,0,0)" : (_.length ? _ : u.length ? u : i).shift());
    if (!m)
        for (m = n.split(ns),
        y = m.length - 1; d < y; d++)
            o += m[d] + u[d];
    return o + m[y]
}, ns = (function() {
    var a = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", n;
    for (n in Cl)
        a += "|" + n + "\\b";
    return new RegExp(a + ")","gi")
}
)(), Vy = /hsl[a]?\(/, T0 = function(n) {
    var r = n.join(" "), i;
    if (ns.lastIndex = 0,
    ns.test(r))
        return i = Vy.test(r),
        n[1] = Gm(n[1], i),
        n[0] = Gm(n[0], i, S0(n[1])),
        !0
}, Xl, sr = (function() {
    var a = Date.now, n = 500, r = 33, i = a(), o = i, u = 1e3 / 240, c = u, d = [], p, m, _, y, x, w, S = function k(E) {
        var R = a() - o, O = E === !0, z, j, F, H;
        if ((R > n || R < 0) && (i += R - r),
        o += R,
        F = o - i,
        z = F - c,
        (z > 0 || O) && (H = ++y.frame,
        x = F - y.time * 1e3,
        y.time = F = F / 1e3,
        c += z + (z >= u ? 4 : u - z),
        j = 1),
        O || (p = m(k)),
        j)
            for (w = 0; w < d.length; w++)
                d[w](F, x, H, E)
    };
    return y = {
        time: 0,
        frame: 0,
        tick: function() {
            S(!0)
        },
        deltaRatio: function(E) {
            return x / (1e3 / (E || 60))
        },
        wake: function() {
            t0 && (!sd && Id() && (Jr = sd = window,
            zd = Jr.document || {},
            cr.gsap = $n,
            (Jr.gsapVersions || (Jr.gsapVersions = [])).push($n.version),
            n0(ju || Jr.GreenSockGlobals || !Jr.gsap && Jr || {}),
            w0.forEach(x0)),
            _ = typeof requestAnimationFrame < "u" && requestAnimationFrame,
            p && y.sleep(),
            m = _ || function(E) {
                return setTimeout(E, c - y.time * 1e3 + 1 | 0)
            }
            ,
            Xl = 1,
            S(2))
        },
        sleep: function() {
            (_ ? cancelAnimationFrame : clearTimeout)(p),
            Xl = 0,
            m = $l
        },
        lagSmoothing: function(E, R) {
            n = E || 1 / 0,
            r = Math.min(R || 33, n)
        },
        fps: function(E) {
            u = 1e3 / (E || 240),
            c = y.time * 1e3 + u
        },
        add: function(E, R, O) {
            var z = R ? function(j, F, H, D) {
                E(j, F, H, D),
                y.remove(z)
            }
            : E;
            return y.remove(E),
            d[O ? "unshift" : "push"](z),
            Do(),
            z
        },
        remove: function(E, R) {
            ~(R = d.indexOf(E)) && d.splice(R, 1) && w >= R && w--
        },
        _listeners: d
    },
    y
}
)(), Do = function() {
    return !Xl && sr.wake()
}, We = {}, $y = /^[\d.\-M][\d.\-,\s]/, Yy = /["']/g, Xy = function(n) {
    for (var r = {}, i = n.substr(1, n.length - 3).split(":"), o = i[0], u = 1, c = i.length, d, p, m; u < c; u++)
        p = i[u],
        d = u !== c - 1 ? p.lastIndexOf(",") : p.length,
        m = p.substr(0, d),
        r[o] = isNaN(m) ? m.replace(Yy, "").trim() : +m,
        o = p.substr(d + 1).trim();
    return r
}, qy = function(n) {
    var r = n.indexOf("(") + 1
      , i = n.indexOf(")")
      , o = n.indexOf("(", r);
    return n.substring(r, ~o && o < i ? n.indexOf(")", i + 1) : i)
}, Gy = function(n) {
    var r = (n + "").split("(")
      , i = We[r[0]];
    return i && r.length > 1 && i.config ? i.config.apply(null, ~n.indexOf("{") ? [Xy(r[1])] : qy(n).split(",").map(l0)) : We._CE && $y.test(n) ? We._CE("", n) : i
}, Qy = function(n) {
    return function(r) {
        return 1 - n(1 - r)
    }
}, Os = function(n, r) {
    return n && (yt(n) ? n : We[n] || Gy(n)) || r
}, Us = function(n, r, i, o) {
    i === void 0 && (i = function(p) {
        return 1 - r(1 - p)
    }
    ),
    o === void 0 && (o = function(p) {
        return p < .5 ? r(p * 2) / 2 : 1 - r((1 - p) * 2) / 2
    }
    );
    var u = {
        easeIn: r,
        easeOut: i,
        easeInOut: o
    }, c;
    return Un(n, function(d) {
        We[d] = cr[d] = u,
        We[c = d.toLowerCase()] = i;
        for (var p in u)
            We[c + (p === "easeIn" ? ".in" : p === "easeOut" ? ".out" : ".inOut")] = We[d + "." + p] = u[p]
    }),
    u
}, C0 = function(n) {
    return function(r) {
        return r < .5 ? (1 - n(1 - r * 2)) / 2 : .5 + n((r - .5) * 2) / 2
    }
}, Bf = function a(n, r, i) {
    var o = r >= 1 ? r : 1
      , u = (i || (n ? .3 : .45)) / (r < 1 ? r : 1)
      , c = u / id * (Math.asin(1 / o) || 0)
      , d = function(_) {
        return _ === 1 ? 1 : o * Math.pow(2, -10 * _) * wy((_ - c) * u) + 1
    }
      , p = n === "out" ? d : n === "in" ? function(m) {
        return 1 - d(1 - m)
    }
    : C0(d);
    return u = id / u,
    p.config = function(m, _) {
        return a(n, m, _)
    }
    ,
    p
}, Uf = function a(n, r) {
    r === void 0 && (r = 1.70158);
    var i = function(c) {
        return c ? --c * c * ((r + 1) * c + r) + 1 : 0
    }
      , o = n === "out" ? i : n === "in" ? function(u) {
        return 1 - i(1 - u)
    }
    : C0(i);
    return o.config = function(u) {
        return a(n, u)
    }
    ,
    o
};
Un("Linear,Quad,Cubic,Quart,Quint,Strong", function(a, n) {
    var r = n < 5 ? n + 1 : n;
    Us(a + ",Power" + (r - 1), n ? function(i) {
        return Math.pow(i, r)
    }
    : function(i) {
        return i
    }
    , function(i) {
        return 1 - Math.pow(1 - i, r)
    }, function(i) {
        return i < .5 ? Math.pow(i * 2, r) / 2 : 1 - Math.pow((1 - i) * 2, r) / 2
    })
});
We.Linear.easeNone = We.none = We.Linear.easeIn;
Us("Elastic", Bf("in"), Bf("out"), Bf());
(function(a, n) {
    var r = 1 / n
      , i = 2 * r
      , o = 2.5 * r
      , u = function(d) {
        return d < r ? a * d * d : d < i ? a * Math.pow(d - 1.5 / n, 2) + .75 : d < o ? a * (d -= 2.25 / n) * d + .9375 : a * Math.pow(d - 2.625 / n, 2) + .984375
    };
    Us("Bounce", function(c) {
        return 1 - u(1 - c)
    }, u)
}
)(7.5625, 2.75);
Us("Expo", function(a) {
    return Math.pow(2, 10 * (a - 1)) * a + a * a * a * a * a * a * (1 - a)
});
Us("Circ", function(a) {
    return -(Kg(1 - a * a) - 1)
});
Us("Sine", function(a) {
    return a === 1 ? 1 : -yy(a * _y) + 1
});
Us("Back", Uf("in"), Uf("out"), Uf());
We.SteppedEase = We.steps = cr.SteppedEase = {
    config: function(n, r) {
        n === void 0 && (n = 1);
        var i = 1 / n
          , o = n + (r ? 0 : 1)
          , u = r ? 1 : 0
          , c = 1 - Ke;
        return function(d) {
            return ((o * Jl(0, c, d) | 0) + u) * i
        }
    }
};
Hl.ease = We["quad.out"];
Un("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(a) {
    return Bd += a + "," + a + "Params,"
});
var E0 = function(n, r) {
    this.id = vy++,
    n._gsap = this,
    this.target = n,
    this.harness = r,
    this.get = r ? r.get : s0,
    this.set = r ? r.getSetter : Xd
}
  , ql = (function() {
    function a(r) {
        this.vars = r,
        this._delay = +r.delay || 0,
        (this._repeat = r.repeat === 1 / 0 ? -2 : r.repeat || 0) && (this._rDelay = r.repeatDelay || 0,
        this._yoyo = !!r.yoyo || !!r.yoyoEase),
        this._ts = 1,
        Ao(this, +r.duration, 1, 1),
        this.data = r.data,
        at && (this._ctx = at,
        at.data.push(this)),
        Xl || sr.wake()
    }
    var n = a.prototype;
    return n.delay = function(i) {
        return i || i === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + i - this._delay),
        this._delay = i,
        this) : this._delay
    }
    ,
    n.duration = function(i) {
        return arguments.length ? this.totalDuration(this._repeat > 0 ? i + (i + this._rDelay) * this._repeat : i) : this.totalDuration() && this._dur
    }
    ,
    n.totalDuration = function(i) {
        return arguments.length ? (this._dirty = 0,
        Ao(this, this._repeat < 0 ? i : (i - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur
    }
    ,
    n.totalTime = function(i, o) {
        if (Do(),
        !arguments.length)
            return this._tTime;
        var u = this._dp;
        if (u && u.smoothChildTiming && this._ts) {
            for (Qu(this, i),
            !u._dp || u.parent || c0(u, this); u && u.parent; )
                u.parent._time !== u._start + (u._ts >= 0 ? u._tTime / u._ts : (u.totalDuration() - u._tTime) / -u._ts) && u.totalTime(u._tTime, !0),
                u = u.parent;
            !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && i < this._tDur || this._ts < 0 && i > 0 || !this._tDur && !i) && ni(this._dp, this, this._start - this._delay)
        }
        return (this._tTime !== i || !this._dur && !o || this._initted && Math.abs(this._zTime) === Ke || !this._initted && this._dur && i || !i && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = i),
        o0(this, i, o)),
        this
    }
    ,
    n.time = function(i, o) {
        return arguments.length ? this.totalTime(Math.min(this.totalDuration(), i + Ym(this)) % (this._dur + this._rDelay) || (i ? this._dur : 0), o) : this._time
    }
    ,
    n.totalProgress = function(i, o) {
        return arguments.length ? this.totalTime(this.totalDuration() * i, o) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0
    }
    ,
    n.progress = function(i, o) {
        return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - i : i) + Ym(this), o) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0
    }
    ,
    n.iteration = function(i, o) {
        var u = this.duration() + this._rDelay;
        return arguments.length ? this.totalTime(this._time + (i - 1) * u, o) : this._repeat ? Oo(this._tTime, u) + 1 : 1
    }
    ,
    n.timeScale = function(i, o) {
        if (!arguments.length)
            return this._rts === -Ke ? 0 : this._rts;
        if (this._rts === i)
            return this;
        var u = this.parent && this._ts ? Du(this.parent._time, this) : this._tTime;
        return this._rts = +i || 0,
        this._ts = this._ps || i === -Ke ? 0 : this._rts,
        this.totalTime(Jl(-Math.abs(this._delay), this.totalDuration(), u), o !== !1),
        Gu(this),
        My(this)
    }
    ,
    n.paused = function(i) {
        return arguments.length ? (this._ps !== i && (this._ps = i,
        i ? (this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()),
        this._ts = this._act = 0) : (Do(),
        this._ts = this._rts,
        this.totalTime(this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, this.progress() === 1 && Math.abs(this._zTime) !== Ke && (this._tTime -= Ke)))),
        this) : this._ps
    }
    ,
    n.startTime = function(i) {
        if (arguments.length) {
            this._start = ht(i);
            var o = this.parent || this._dp;
            return o && (o._sort || !this.parent) && ni(o, this, this._start - this._delay),
            this
        }
        return this._start
    }
    ,
    n.endTime = function(i) {
        return this._start + (Bn(i) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1)
    }
    ,
    n.rawTime = function(i) {
        var o = this.parent || this._dp;
        return o ? i && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? Du(o.rawTime(i), this) : this._tTime : this._tTime
    }
    ,
    n.revert = function(i) {
        i === void 0 && (i = Ey);
        var o = en;
        return en = i,
        Hd(this) && (this.timeline && this.timeline.revert(i),
        this.totalTime(-.01, i.suppressEvents)),
        this.data !== "nested" && i.kill !== !1 && this.kill(),
        en = o,
        this
    }
    ,
    n.globalTime = function(i) {
        for (var o = this, u = arguments.length ? i : o.rawTime(); o; )
            u = o._start + u / (Math.abs(o._ts) || 1),
            o = o._dp;
        return !this.parent && this._sat ? this._sat.globalTime(i) : u
    }
    ,
    n.repeat = function(i) {
        return arguments.length ? (this._repeat = i === 1 / 0 ? -2 : i,
        Xm(this)) : this._repeat === -2 ? 1 / 0 : this._repeat
    }
    ,
    n.repeatDelay = function(i) {
        if (arguments.length) {
            var o = this._time;
            return this._rDelay = i,
            Xm(this),
            o ? this.time(o) : this
        }
        return this._rDelay
    }
    ,
    n.yoyo = function(i) {
        return arguments.length ? (this._yoyo = i,
        this) : this._yoyo
    }
    ,
    n.seek = function(i, o) {
        return this.totalTime(Sr(this, i), Bn(o))
    }
    ,
    n.restart = function(i, o) {
        return this.play().totalTime(i ? -this._delay : 0, Bn(o)),
        this._dur || (this._zTime = -Ke),
        this
    }
    ,
    n.play = function(i, o) {
        return i != null && this.seek(i, o),
        this.reversed(!1).paused(!1)
    }
    ,
    n.reverse = function(i, o) {
        return i != null && this.seek(i || this.totalDuration(), o),
        this.reversed(!0).paused(!1)
    }
    ,
    n.pause = function(i, o) {
        return i != null && this.seek(i, o),
        this.paused(!0)
    }
    ,
    n.resume = function() {
        return this.paused(!1)
    }
    ,
    n.reversed = function(i) {
        return arguments.length ? (!!i !== this.reversed() && this.timeScale(-this._rts || (i ? -Ke : 0)),
        this) : this._rts < 0
    }
    ,
    n.invalidate = function() {
        return this._initted = this._act = 0,
        this._zTime = -Ke,
        this
    }
    ,
    n.isActive = function() {
        var i = this.parent || this._dp, o = this._start, u;
        return !!(!i || this._ts && this._initted && i.isActive() && (u = i.rawTime(!0)) >= o && u < this.endTime(!0) - Ke)
    }
    ,
    n.eventCallback = function(i, o, u) {
        var c = this.vars;
        return arguments.length > 1 ? (o ? (c[i] = o,
        u && (c[i + "Params"] = u),
        i === "onUpdate" && (this._onUpdate = o)) : delete c[i],
        this) : c[i]
    }
    ,
    n.then = function(i) {
        var o = this
          , u = o._prom;
        return new Promise(function(c) {
            var d = yt(i) ? i : a0
              , p = function() {
                var _ = o.then;
                o.then = null,
                u && u(),
                yt(d) && (d = d(o)) && (d.then || d === o) && (o.then = _),
                c(d),
                o.then = _
            };
            o._initted && o.totalProgress() === 1 && o._ts >= 0 || !o._tTime && o._ts < 0 ? p() : o._prom = p
        }
        )
    }
    ,
    n.kill = function() {
        Tl(this)
    }
    ,
    a
}
)();
fr(ql.prototype, {
    _time: 0,
    _start: 0,
    _end: 0,
    _tTime: 0,
    _tDur: 0,
    _dirty: 0,
    _repeat: 0,
    _yoyo: !1,
    parent: null,
    _initted: !1,
    _rDelay: 0,
    _ts: 1,
    _dp: 0,
    ratio: 0,
    _zTime: -Ke,
    _prom: 0,
    _ps: !1,
    _rts: 1
});
var Wn = (function(a) {
    Qg(n, a);
    function n(i, o) {
        var u;
        return i === void 0 && (i = {}),
        u = a.call(this, i) || this,
        u.labels = {},
        u.smoothChildTiming = !!i.smoothChildTiming,
        u.autoRemoveChildren = !!i.autoRemoveChildren,
        u._sort = Bn(i.sortChildren),
        pt && ni(i.parent || pt, vi(u), o),
        i.reversed && u.reverse(),
        i.paused && u.paused(!0),
        i.scrollTrigger && f0(vi(u), i.scrollTrigger),
        u
    }
    var r = n.prototype;
    return r.to = function(o, u, c) {
        return Ll(0, arguments, this),
        this
    }
    ,
    r.from = function(o, u, c) {
        return Ll(1, arguments, this),
        this
    }
    ,
    r.fromTo = function(o, u, c, d) {
        return Ll(2, arguments, this),
        this
    }
    ,
    r.set = function(o, u, c) {
        return u.duration = 0,
        u.parent = this,
        Rl(u).repeatDelay || (u.repeat = 0),
        u.immediateRender = !!u.immediateRender,
        new Rt(o,u,Sr(this, c),1),
        this
    }
    ,
    r.call = function(o, u, c) {
        return ni(this, Rt.delayedCall(0, o, u), c)
    }
    ,
    r.staggerTo = function(o, u, c, d, p, m, _) {
        return c.duration = u,
        c.stagger = c.stagger || d,
        c.onComplete = m,
        c.onCompleteParams = _,
        c.parent = this,
        new Rt(o,c,Sr(this, p)),
        this
    }
    ,
    r.staggerFrom = function(o, u, c, d, p, m, _) {
        return c.runBackwards = 1,
        Rl(c).immediateRender = Bn(c.immediateRender),
        this.staggerTo(o, u, c, d, p, m, _)
    }
    ,
    r.staggerFromTo = function(o, u, c, d, p, m, _, y) {
        return d.startAt = c,
        Rl(d).immediateRender = Bn(d.immediateRender),
        this.staggerTo(o, u, d, p, m, _, y)
    }
    ,
    r.render = function(o, u, c) {
        var d = this._time, p = this._dirty ? this.totalDuration() : this._tDur, m = this._dur, _ = o <= 0 ? 0 : ht(o), y = this._zTime < 0 != o < 0 && (this._initted || !m), x, w, S, k, E, R, O, z, j, F, H, D;
        if (this !== pt && _ > p && o >= 0 && (_ = p),
        _ !== this._tTime || c || y) {
            if (d !== this._time && m && (_ += this._time - d,
            o += this._time - d),
            x = _,
            j = this._start,
            z = this._ts,
            R = !z,
            y && (m || (d = this._zTime),
            (o || !u) && (this._zTime = o)),
            this._repeat) {
                if (H = this._yoyo,
                E = m + this._rDelay,
                this._repeat < -1 && o < 0)
                    return this.totalTime(E * 100 + o, u, c);
                if (x = ht(_ % E),
                _ === p ? (k = this._repeat,
                x = m) : (F = ht(_ / E),
                k = ~~F,
                k && k === F && (x = m,
                k--),
                x > m && (x = m)),
                F = Oo(this._tTime, E),
                !d && this._tTime && F !== k && this._tTime - F * E - this._dur <= 0 && (F = k),
                H && k & 1 && (x = m - x,
                D = 1),
                k !== F && !this._lock) {
                    var X = H && F & 1
                      , V = X === (H && k & 1);
                    if (k < F && (X = !X),
                    d = X ? 0 : _ % m ? m : _,
                    this._lock = 1,
                    this.render(d || (D ? 0 : ht(k * E)), u, !m)._lock = 0,
                    this._tTime = _,
                    !u && this.parent && lr(this, "onRepeat"),
                    this.vars.repeatRefresh && !D && (this.invalidate()._lock = 1,
                    F = k),
                    d && d !== this._time || R !== !this._ts || this.vars.onRepeat && !this.parent && !this._act)
                        return this;
                    if (m = this._dur,
                    p = this._tDur,
                    V && (this._lock = 2,
                    d = X ? m : -1e-4,
                    this.render(d, !0),
                    this.vars.repeatRefresh && !D && this.invalidate()),
                    this._lock = 0,
                    !this._ts && !R)
                        return this
                }
            }
            if (this._hasPause && !this._forcing && this._lock < 2 && (O = Oy(this, ht(d), ht(x)),
            O && (_ -= x - (x = O._start))),
            this._tTime = _,
            this._time = x,
            this._act = !!z,
            this._initted || (this._onUpdate = this.vars.onUpdate,
            this._initted = 1,
            this._zTime = o,
            d = 0),
            !d && _ && m && !u && !F && (lr(this, "onStart"),
            this._tTime !== _))
                return this;
            if (x >= d && o >= 0)
                for (w = this._first; w; ) {
                    if (S = w._next,
                    (w._act || x >= w._start) && w._ts && O !== w) {
                        if (w.parent !== this)
                            return this.render(o, u, c);
                        if (w.render(w._ts > 0 ? (x - w._start) * w._ts : (w._dirty ? w.totalDuration() : w._tDur) + (x - w._start) * w._ts, u, c),
                        x !== this._time || !this._ts && !R) {
                            O = 0,
                            S && (_ += this._zTime = -Ke);
                            break
                        }
                    }
                    w = S
                }
            else {
                w = this._last;
                for (var B = o < 0 ? o : x; w; ) {
                    if (S = w._prev,
                    (w._act || B <= w._end) && w._ts && O !== w) {
                        if (w.parent !== this)
                            return this.render(o, u, c);
                        if (w.render(w._ts > 0 ? (B - w._start) * w._ts : (w._dirty ? w.totalDuration() : w._tDur) + (B - w._start) * w._ts, u, c || en && Hd(w)),
                        x !== this._time || !this._ts && !R) {
                            O = 0,
                            S && (_ += this._zTime = B ? -Ke : Ke);
                            break
                        }
                    }
                    w = S
                }
            }
            if (O && !u && (this.pause(),
            O.render(x >= d ? 0 : -Ke)._zTime = x >= d ? 1 : -1,
            this._ts))
                return this._start = j,
                Gu(this),
                this.render(o, u, c);
            this._onUpdate && !u && lr(this, "onUpdate", !0),
            (_ === p && this._tTime >= this.totalDuration() || !_ && d) && (j === this._start || Math.abs(z) !== Math.abs(this._ts)) && (this._lock || ((o || !m) && (_ === p && this._ts > 0 || !_ && this._ts < 0) && is(this, 1),
            !u && !(o < 0 && !d) && (_ || d || !p) && (lr(this, _ === p && o >= 0 ? "onComplete" : "onReverseComplete", !0),
            this._prom && !(_ < p && this.timeScale() > 0) && this._prom())))
        }
        return this
    }
    ,
    r.add = function(o, u) {
        var c = this;
        if (Si(u) || (u = Sr(this, u, o)),
        !(o instanceof ql)) {
            if (pn(o))
                return o.forEach(function(d) {
                    return c.add(d, u)
                }),
                this;
            if (Xt(o))
                return this.addLabel(o, u);
            if (yt(o))
                o = Rt.delayedCall(0, o);
            else
                return this
        }
        return this !== o ? ni(this, o, u) : this
    }
    ,
    r.getChildren = function(o, u, c, d) {
        o === void 0 && (o = !0),
        u === void 0 && (u = !0),
        c === void 0 && (c = !0),
        d === void 0 && (d = -Er);
        for (var p = [], m = this._first; m; )
            m._start >= d && (m instanceof Rt ? u && p.push(m) : (c && p.push(m),
            o && p.push.apply(p, m.getChildren(!0, u, c)))),
            m = m._next;
        return p
    }
    ,
    r.getById = function(o) {
        for (var u = this.getChildren(1, 1, 1), c = u.length; c--; )
            if (u[c].vars.id === o)
                return u[c]
    }
    ,
    r.remove = function(o) {
        return Xt(o) ? this.removeLabel(o) : yt(o) ? this.killTweensOf(o) : (o.parent === this && qu(this, o),
        o === this._recent && (this._recent = this._last),
        js(this))
    }
    ,
    r.totalTime = function(o, u) {
        return arguments.length ? (this._forcing = 1,
        !this._dp && this._ts && (this._start = ht(sr.time - (this._ts > 0 ? o / this._ts : (this.totalDuration() - o) / -this._ts))),
        a.prototype.totalTime.call(this, o, u),
        this._forcing = 0,
        this) : this._tTime
    }
    ,
    r.addLabel = function(o, u) {
        return this.labels[o] = Sr(this, u),
        this
    }
    ,
    r.removeLabel = function(o) {
        return delete this.labels[o],
        this
    }
    ,
    r.addPause = function(o, u, c) {
        var d = Rt.delayedCall(0, u || $l, c);
        return d.data = "isPause",
        this._hasPause = 1,
        ni(this, d, Sr(this, o))
    }
    ,
    r.removePause = function(o) {
        var u = this._first;
        for (o = Sr(this, o); u; )
            u._start === o && u.data === "isPause" && is(u),
            u = u._next
    }
    ,
    r.killTweensOf = function(o, u, c) {
        for (var d = this.getTweensOf(o, c), p = d.length; p--; )
            Qi !== d[p] && d[p].kill(o, u);
        return this
    }
    ,
    r.getTweensOf = function(o, u) {
        for (var c = [], d = Pr(o), p = this._first, m = Si(u), _; p; )
            p instanceof Rt ? Py(p._targets, d) && (m ? (!Qi || p._initted && p._ts) && p.globalTime(0) <= u && p.globalTime(p.totalDuration()) > u : !u || p.isActive()) && c.push(p) : (_ = p.getTweensOf(d, u)).length && c.push.apply(c, _),
            p = p._next;
        return c
    }
    ,
    r.tweenTo = function(o, u) {
        u = u || {};
        var c = this, d = Sr(c, o), p = u, m = p.startAt, _ = p.onStart, y = p.onStartParams, x = p.immediateRender, w, S = Rt.to(c, fr({
            ease: u.ease || "none",
            lazy: !1,
            immediateRender: !1,
            time: d,
            overwrite: "auto",
            duration: u.duration || Math.abs((d - (m && "time" in m ? m.time : c._time)) / c.timeScale()) || Ke,
            onStart: function() {
                if (c.pause(),
                !w) {
                    var E = u.duration || Math.abs((d - (m && "time" in m ? m.time : c._time)) / c.timeScale());
                    S._dur !== E && Ao(S, E, 0, 1).render(S._time, !0, !0),
                    w = 1
                }
                _ && _.apply(S, y || [])
            }
        }, u));
        return x ? S.render(0) : S
    }
    ,
    r.tweenFromTo = function(o, u, c) {
        return this.tweenTo(u, fr({
            startAt: {
                time: Sr(this, o)
            }
        }, c))
    }
    ,
    r.recent = function() {
        return this._recent
    }
    ,
    r.nextLabel = function(o) {
        return o === void 0 && (o = this._time),
        qm(this, Sr(this, o))
    }
    ,
    r.previousLabel = function(o) {
        return o === void 0 && (o = this._time),
        qm(this, Sr(this, o), 1)
    }
    ,
    r.currentLabel = function(o) {
        return arguments.length ? this.seek(o, !0) : this.previousLabel(this._time + Ke)
    }
    ,
    r.shiftChildren = function(o, u, c) {
        c === void 0 && (c = 0);
        var d = this._first, p = this.labels, m;
        for (o = ht(o); d; )
            d._start >= c && (d._start += o,
            d._end += o),
            d = d._next;
        if (u)
            for (m in p)
                p[m] >= c && (p[m] += o);
        return js(this)
    }
    ,
    r.invalidate = function(o) {
        var u = this._first;
        for (this._lock = 0; u; )
            u.invalidate(o),
            u = u._next;
        return a.prototype.invalidate.call(this, o)
    }
    ,
    r.clear = function(o) {
        o === void 0 && (o = !0);
        for (var u = this._first, c; u; )
            c = u._next,
            this.remove(u),
            u = c;
        return this._dp && (this._time = this._tTime = this._pTime = 0),
        o && (this.labels = {}),
        js(this)
    }
    ,
    r.totalDuration = function(o) {
        var u = 0, c = this, d = c._last, p = Er, m, _, y;
        if (arguments.length)
            return c.timeScale((c._repeat < 0 ? c.duration() : c.totalDuration()) / (c.reversed() ? -o : o));
        if (c._dirty) {
            for (y = c.parent; d; )
                m = d._prev,
                d._dirty && d.totalDuration(),
                _ = d._start,
                _ > p && c._sort && d._ts && !c._lock ? (c._lock = 1,
                ni(c, d, _ - d._delay, 1)._lock = 0) : p = _,
                _ < 0 && d._ts && (u -= _,
                (!y && !c._dp || y && y.smoothChildTiming) && (c._start += ht(_ / c._ts),
                c._time -= _,
                c._tTime -= _),
                c.shiftChildren(-_, !1, -1 / 0),
                p = 0),
                d._end > u && d._ts && (u = d._end),
                d = m;
            Ao(c, c === pt && c._time > u ? c._time : u, 1, 1),
            c._dirty = 0
        }
        return c._tDur
    }
    ,
    n.updateRoot = function(o) {
        if (pt._ts && (o0(pt, Du(o, pt)),
        i0 = sr.frame),
        sr.frame >= Vm) {
            Vm += ur.autoSleep || 120;
            var u = pt._first;
            if ((!u || !u._ts) && ur.autoSleep && sr._listeners.length < 2) {
                for (; u && !u._ts; )
                    u = u._next;
                u || sr.sleep()
            }
        }
    }
    ,
    n
}
)(ql);
fr(Wn.prototype, {
    _lock: 0,
    _hasPause: 0,
    _forcing: 0
});
var Ky = function(n, r, i, o, u, c, d) {
    var p = new Hn(this._pt,n,r,0,1,L0,null,u), m = 0, _ = 0, y, x, w, S, k, E, R, O;
    for (p.b = i,
    p.e = o,
    i += "",
    o += "",
    (R = ~o.indexOf("random(")) && (o = Yl(o)),
    c && (O = [i, o],
    c(O, n, r),
    i = O[0],
    o = O[1]),
    x = i.match(zf) || []; y = zf.exec(o); )
        S = y[0],
        k = o.substring(m, y.index),
        w ? w = (w + 1) % 5 : k.substr(-5) === "rgba(" && (w = 1),
        S !== x[_++] && (E = parseFloat(x[_ - 1]) || 0,
        p._pt = {
            _next: p._pt,
            p: k || _ === 1 ? k : ",",
            s: E,
            c: S.charAt(1) === "=" ? Eo(E, S) - E : parseFloat(S) - E,
            m: w && w < 4 ? Math.round : 0
        },
        m = zf.lastIndex);
    return p.c = m < o.length ? o.substring(m, o.length) : "",
    p.fp = d,
    (e0.test(o) || R) && (p.e = 0),
    this._pt = p,
    p
}, Vd = function(n, r, i, o, u, c, d, p, m, _) {
    yt(o) && (o = o(u || 0, n, c));
    var y = n[r], x = i !== "get" ? i : yt(y) ? m ? n[r.indexOf("set") || !yt(n["get" + r.substr(3)]) ? r : "get" + r.substr(3)](m) : n[r]() : y, w = yt(y) ? m ? nw : M0 : Yd, S;
    if (Xt(o) && (~o.indexOf("random(") && (o = Yl(o)),
    o.charAt(1) === "=" && (S = Eo(x, o) + (dn(x) || 0),
    (S || S === 0) && (o = S))),
    !_ || x !== o || dd)
        return !isNaN(x * o) && o !== "" ? (S = new Hn(this._pt,n,r,+x || 0,o - (x || 0),typeof y == "boolean" ? iw : R0,0,w),
        m && (S.fp = m),
        d && S.modifier(d, this, n),
        this._pt = S) : (!y && !(r in n) && Fd(r, o),
        Ky.call(this, n, r, x, o, w, p || ur.stringFilter, m))
}, Zy = function(n, r, i, o, u) {
    if (yt(n) && (n = jl(n, u, r, i, o)),
    !oi(n) || n.style && n.nodeType || pn(n) || Zg(n))
        return Xt(n) ? jl(n, u, r, i, o) : n;
    var c = {}, d;
    for (d in n)
        c[d] = jl(n[d], u, r, i, o);
    return c
}, P0 = function(n, r, i, o, u, c) {
    var d, p, m, _;
    if (rr[n] && (d = new rr[n]).init(u, d.rawVars ? r[n] : Zy(r[n], o, u, c, i), i, o, c) !== !1 && (i._pt = p = new Hn(i._pt,u,n,0,1,d.render,d,0,d.priority),
    i !== So))
        for (m = i._ptLookup[i._targets.indexOf(u)],
        _ = d._props.length; _--; )
            m[d._props[_]] = p;
    return d
}, Qi, dd, $d = function a(n, r, i) {
    var o = n.vars, u = o.ease, c = o.startAt, d = o.immediateRender, p = o.lazy, m = o.onUpdate, _ = o.runBackwards, y = o.yoyoEase, x = o.keyframes, w = o.autoRevert, S = n._dur, k = n._startAt, E = n._targets, R = n.parent, O = R && R.data === "nested" ? R.vars.targets : E, z = n._overwrite === "auto" && !Ad, j = n.timeline, F = o.easeReverse || y, H, D, X, V, B, ke, Q, Se, ce, Pe, _e, ee, U;
    if (j && (!x || !u) && (u = "none"),
    n._ease = Os(u, Hl.ease),
    n._rEase = F && (Os(F) || n._ease),
    n._from = !j && !!o.runBackwards,
    n._from && (n.ratio = 1),
    !j || x && !o.stagger) {
        if (Se = E[0] ? Ls(E[0]).harness : 0,
        ee = Se && o[Se.prop],
        H = Au(o, Wd),
        k && (k._zTime < 0 && k.progress(1),
        r < 0 && _ && d && !w ? k.render(-1, !0) : k.revert(_ && S ? Su : Cy),
        k._lazy = 0),
        c) {
            if (is(n._startAt = Rt.set(E, fr({
                data: "isStart",
                overwrite: !1,
                parent: R,
                immediateRender: !0,
                lazy: !k && Bn(p),
                startAt: null,
                delay: 0,
                onUpdate: m && function() {
                    return lr(n, "onUpdate")
                }
                ,
                stagger: 0
            }, c))),
            n._startAt._dp = 0,
            n._startAt._sat = n,
            r < 0 && (en || !d && !w) && n._startAt.revert(Su),
            d && S && r <= 0 && i <= 0) {
                r && (n._zTime = r);
                return
            }
        } else if (_ && S && !k) {
            if (r && (d = !1),
            X = fr({
                overwrite: !1,
                data: "isFromStart",
                lazy: d && !k && Bn(p),
                immediateRender: d,
                stagger: 0,
                parent: R
            }, H),
            ee && (X[Se.prop] = ee),
            is(n._startAt = Rt.set(E, X)),
            n._startAt._dp = 0,
            n._startAt._sat = n,
            r < 0 && (en ? n._startAt.revert(Su) : n._startAt.render(-1, !0)),
            n._zTime = r,
            !d)
                a(n._startAt, Ke, Ke);
            else if (!r)
                return
        }
        for (n._pt = n._ptCache = 0,
        p = S && Bn(p) || p && !S,
        D = 0; D < E.length; D++) {
            if (B = E[D],
            Q = B._gsap || Ud(E)[D]._gsap,
            n._ptLookup[D] = Pe = {},
            od[Q.id] && ts.length && Ou(),
            _e = O === E ? D : O.indexOf(B),
            Se && (ce = new Se).init(B, ee || H, n, _e, O) !== !1 && (n._pt = V = new Hn(n._pt,B,ce.name,0,1,ce.render,ce,0,ce.priority),
            ce._props.forEach(function(K) {
                Pe[K] = V
            }),
            ce.priority && (ke = 1)),
            !Se || ee)
                for (X in H)
                    rr[X] && (ce = P0(X, H, n, _e, B, O)) ? ce.priority && (ke = 1) : Pe[X] = V = Vd.call(n, B, X, "get", H[X], _e, O, 0, o.stringFilter);
            n._op && n._op[D] && n.kill(B, n._op[D]),
            z && n._pt && (Qi = n,
            pt.killTweensOf(B, Pe, n.globalTime(r)),
            U = !n.parent,
            Qi = 0),
            n._pt && p && (od[Q.id] = 1)
        }
        ke && j0(n),
        n._onInit && n._onInit(n)
    }
    n._onUpdate = m,
    n._initted = (!n._op || n._pt) && !U,
    x && r <= 0 && j.render(Er, !0, !0)
}, Jy = function(n, r, i, o, u, c, d, p) {
    var m = (n._pt && n._ptCache || (n._ptCache = {}))[r], _, y, x, w;
    if (!m)
        for (m = n._ptCache[r] = [],
        x = n._ptLookup,
        w = n._targets.length; w--; ) {
            if (_ = x[w][r],
            _ && _.d && _.d._pt)
                for (_ = _.d._pt; _ && _.p !== r && _.fp !== r; )
                    _ = _._next;
            if (!_)
                return dd = 1,
                n.vars[r] = "+=0",
                $d(n, d),
                dd = 0,
                p ? Vl(r + " not eligible for reset. Try splitting into individual properties") : 1;
            m.push(_)
        }
    for (w = m.length; w--; )
        y = m[w],
        _ = y._pt || y,
        _.s = (o || o === 0) && !u ? o : _.s + (o || 0) + c * _.c,
        _.c = i - _.s,
        y.e && (y.e = Tt(i) + dn(y.e)),
        y.b && (y.b = _.s + dn(y.b))
}, ew = function(n, r) {
    var i = n[0] ? Ls(n[0]).harness : 0, o = i && i.aliases, u, c, d, p;
    if (!o)
        return r;
    u = jo({}, r);
    for (c in o)
        if (c in u)
            for (p = o[c].split(","),
            d = p.length; d--; )
                u[p[d]] = u[c];
    return u
}, tw = function(n, r, i, o) {
    var u = r.ease || o || "power1.inOut", c, d;
    if (pn(r))
        d = i[n] || (i[n] = []),
        r.forEach(function(p, m) {
            return d.push({
                t: m / (r.length - 1) * 100,
                v: p,
                e: u
            })
        });
    else
        for (c in r)
            d = i[c] || (i[c] = []),
            c === "ease" || d.push({
                t: parseFloat(n),
                v: r[c],
                e: u
            })
}, jl = function(n, r, i, o, u) {
    return yt(n) ? n.call(r, i, o, u) : Xt(n) && ~n.indexOf("random(") ? Yl(n) : n
}, N0 = Bd + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert", b0 = {};
Un(N0 + ",id,stagger,delay,duration,paused,scrollTrigger", function(a) {
    return b0[a] = 1
});
var Rt = (function(a) {
    Qg(n, a);
    function n(i, o, u, c) {
        var d;
        typeof o == "number" && (u.duration = o,
        o = u,
        u = null),
        d = a.call(this, c ? o : Rl(o)) || this;
        var p = d.vars, m = p.duration, _ = p.delay, y = p.immediateRender, x = p.stagger, w = p.overwrite, S = p.keyframes, k = p.defaults, E = p.scrollTrigger, R = o.parent || pt, O = (pn(i) || Zg(i) ? Si(i[0]) : "length" in o) ? [i] : Pr(i), z, j, F, H, D, X, V, B;
        if (d._targets = O.length ? Ud(O) : Vl("GSAP target " + i + " not found. https://gsap.com", !ur.nullTargetWarn) || [],
        d._ptLookup = [],
        d._overwrite = w,
        S || x || iu(m) || iu(_)) {
            o = d.vars;
            var ke = o.easeReverse || o.yoyoEase;
            if (z = d.timeline = new Wn({
                data: "nested",
                defaults: k || {},
                targets: R && R.data === "nested" ? R.vars.targets : O
            }),
            z.kill(),
            z.parent = z._dp = vi(d),
            z._start = 0,
            x || iu(m) || iu(_)) {
                if (H = O.length,
                V = x && m0(x),
                oi(x))
                    for (D in x)
                        ~N0.indexOf(D) && (B || (B = {}),
                        B[D] = x[D]);
                for (j = 0; j < H; j++)
                    F = Au(o, b0),
                    F.stagger = 0,
                    ke && (F.easeReverse = ke),
                    B && jo(F, B),
                    X = O[j],
                    F.duration = +jl(m, vi(d), j, X, O),
                    F.delay = (+jl(_, vi(d), j, X, O) || 0) - d._delay,
                    !x && H === 1 && F.delay && (d._delay = _ = F.delay,
                    d._start += _,
                    F.delay = 0),
                    z.to(X, F, V ? V(j, X, O) : 0),
                    z._ease = We.none;
                z.duration() ? m = _ = 0 : d.timeline = 0
            } else if (S) {
                Rl(fr(z.vars.defaults, {
                    ease: "none"
                })),
                z._ease = Os(S.ease || o.ease || "none");
                var Q = 0, Se, ce, Pe;
                if (pn(S))
                    S.forEach(function(_e) {
                        return z.to(O, _e, ">")
                    }),
                    z.duration();
                else {
                    F = {};
                    for (D in S)
                        D === "ease" || D === "easeEach" || tw(D, S[D], F, S.easeEach);
                    for (D in F)
                        for (Se = F[D].sort(function(_e, ee) {
                            return _e.t - ee.t
                        }),
                        Q = 0,
                        j = 0; j < Se.length; j++)
                            ce = Se[j],
                            Pe = {
                                ease: ce.e,
                                duration: (ce.t - (j ? Se[j - 1].t : 0)) / 100 * m
                            },
                            Pe[D] = ce.v,
                            z.to(O, Pe, Q),
                            Q += Pe.duration;
                    z.duration() < m && z.to({}, {
                        duration: m - z.duration()
                    })
                }
            }
            m || d.duration(m = z.duration())
        } else
            d.timeline = 0;
        return w === !0 && !Ad && (Qi = vi(d),
        pt.killTweensOf(O),
        Qi = 0),
        ni(R, vi(d), u),
        o.reversed && d.reverse(),
        o.paused && d.paused(!0),
        (y || !m && !S && d._start === ht(R._time) && Bn(y) && Ry(vi(d)) && R.data !== "nested") && (d._tTime = -Ke,
        d.render(Math.max(0, -_) || 0)),
        E && f0(vi(d), E),
        d
    }
    var r = n.prototype;
    return r.render = function(o, u, c) {
        var d = this._time, p = this._tDur, m = this._dur, _ = o < 0, y = o > p - Ke && !_ ? p : o < Ke ? 0 : o, x, w, S, k, E, R, O, z;
        if (!m)
            jy(this, o, u, c);
        else if (y !== this._tTime || !o || c || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== _ || this._lazy) {
            if (x = y,
            z = this.timeline,
            this._repeat) {
                if (k = m + this._rDelay,
                this._repeat < -1 && _)
                    return this.totalTime(k * 100 + o, u, c);
                if (x = ht(y % k),
                y === p ? (S = this._repeat,
                x = m) : (E = ht(y / k),
                S = ~~E,
                S && S === E ? (x = m,
                S--) : x > m && (x = m)),
                R = this._yoyo && S & 1,
                R && (x = m - x),
                E = Oo(this._tTime, k),
                x === d && !c && this._initted && S === E)
                    return this._tTime = y,
                    this;
                S !== E && this.vars.repeatRefresh && !R && !this._lock && x !== k && this._initted && (this._lock = c = 1,
                this.render(ht(k * S), !0).invalidate()._lock = 0)
            }
            if (!this._initted) {
                if (d0(this, _ ? o : x, c, u, y))
                    return this._tTime = 0,
                    this;
                if (d !== this._time && !(c && this.vars.repeatRefresh && S !== E))
                    return this;
                if (m !== this._dur)
                    return this.render(o, u, c)
            }
            if (this._rEase) {
                var j = x < d;
                if (j !== this._inv) {
                    var F = j ? d : m - d;
                    this._inv = j,
                    this._from && (this.ratio = 1 - this.ratio),
                    this._invRatio = this.ratio,
                    this._invTime = d,
                    this._invRecip = F ? (j ? -1 : 1) / F : 0,
                    this._invScale = j ? -this.ratio : 1 - this.ratio,
                    this._invEase = j ? this._rEase : this._ease
                }
                this.ratio = O = this._invRatio + this._invScale * this._invEase((x - this._invTime) * this._invRecip)
            } else
                this.ratio = O = this._ease(x / m);
            if (this._from && (this.ratio = O = 1 - O),
            this._tTime = y,
            this._time = x,
            !this._act && this._ts && (this._act = 1,
            this._lazy = 0),
            !d && y && !u && !E && (lr(this, "onStart"),
            this._tTime !== y))
                return this;
            for (w = this._pt; w; )
                w.r(O, w.d),
                w = w._next;
            z && z.render(o < 0 ? o : z._dur * z._ease(x / this._dur), u, c) || this._startAt && (this._zTime = o),
            this._onUpdate && !u && (_ && ld(this, o, u, c),
            lr(this, "onUpdate")),
            this._repeat && S !== E && this.vars.onRepeat && !u && this.parent && lr(this, "onRepeat"),
            (y === this._tDur || !y) && this._tTime === y && (_ && !this._onUpdate && ld(this, o, !0, !0),
            (o || !m) && (y === this._tDur && this._ts > 0 || !y && this._ts < 0) && is(this, 1),
            !u && !(_ && !d) && (y || d || R) && (lr(this, y === p ? "onComplete" : "onReverseComplete", !0),
            this._prom && !(y < p && this.timeScale() > 0) && this._prom()))
        }
        return this
    }
    ,
    r.targets = function() {
        return this._targets
    }
    ,
    r.invalidate = function(o) {
        return (!o || !this.vars.runBackwards) && (this._startAt = 0),
        this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0,
        this._ptLookup = [],
        this.timeline && this.timeline.invalidate(o),
        a.prototype.invalidate.call(this, o)
    }
    ,
    r.resetTo = function(o, u, c, d, p) {
        Xl || sr.wake(),
        this._ts || this.play();
        var m = Math.min(this._dur, (this._dp._time - this._start) * this._ts), _;
        return this._initted || $d(this, m),
        _ = this._ease(m / this._dur),
        Jy(this, o, u, c, d, _, m, p) ? this.resetTo(o, u, c, d, 1) : (Qu(this, 0),
        this.parent || u0(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0),
        this.render(0))
    }
    ,
    r.kill = function(o, u) {
        if (u === void 0 && (u = "all"),
        !o && (!u || u === "all"))
            return this._lazy = this._pt = 0,
            this.parent ? Tl(this) : this.scrollTrigger && this.scrollTrigger.kill(!!en),
            this;
        if (this.timeline) {
            var c = this.timeline.totalDuration();
            return this.timeline.killTweensOf(o, u, Qi && Qi.vars.overwrite !== !0)._first || Tl(this),
            this.parent && c !== this.timeline.totalDuration() && Ao(this, this._dur * this.timeline._tDur / c, 0, 1),
            this
        }
        var d = this._targets, p = o ? Pr(o) : d, m = this._ptLookup, _ = this._pt, y, x, w, S, k, E, R;
        if ((!u || u === "all") && by(d, p))
            return u === "all" && (this._pt = 0),
            Tl(this);
        for (y = this._op = this._op || [],
        u !== "all" && (Xt(u) && (k = {},
        Un(u, function(O) {
            return k[O] = 1
        }),
        u = k),
        u = ew(d, u)),
        R = d.length; R--; )
            if (~p.indexOf(d[R])) {
                x = m[R],
                u === "all" ? (y[R] = u,
                S = x,
                w = {}) : (w = y[R] = y[R] || {},
                S = u);
                for (k in S)
                    E = x && x[k],
                    E && ((!("kill" in E.d) || E.d.kill(k) === !0) && qu(this, E, "_pt"),
                    delete x[k]),
                    w !== "all" && (w[k] = 1)
            }
        return this._initted && !this._pt && _ && Tl(this),
        this
    }
    ,
    n.to = function(o, u) {
        return new n(o,u,arguments[2])
    }
    ,
    n.from = function(o, u) {
        return Ll(1, arguments)
    }
    ,
    n.delayedCall = function(o, u, c, d) {
        return new n(u,0,{
            immediateRender: !1,
            lazy: !1,
            overwrite: !1,
            delay: o,
            onComplete: u,
            onReverseComplete: u,
            onCompleteParams: c,
            onReverseCompleteParams: c,
            callbackScope: d
        })
    }
    ,
    n.fromTo = function(o, u, c) {
        return Ll(2, arguments)
    }
    ,
    n.set = function(o, u) {
        return u.duration = 0,
        u.repeatDelay || (u.repeat = 0),
        new n(o,u)
    }
    ,
    n.killTweensOf = function(o, u, c) {
        return pt.killTweensOf(o, u, c)
    }
    ,
    n
}
)(ql);
fr(Rt.prototype, {
    _targets: [],
    _lazy: 0,
    _startAt: 0,
    _op: 0,
    _onInit: 0
});
Un("staggerTo,staggerFrom,staggerFromTo", function(a) {
    Rt[a] = function() {
        var n = new Wn
          , r = ud.call(arguments, 0);
        return r.splice(a === "staggerFromTo" ? 5 : 4, 0, 0),
        n[a].apply(n, r)
    }
});
var Yd = function(n, r, i) {
    return n[r] = i
}
  , M0 = function(n, r, i) {
    return n[r](i)
}
  , nw = function(n, r, i, o) {
    return n[r](o.fp, i)
}
  , rw = function(n, r, i) {
    return n.setAttribute(r, i)
}
  , Xd = function(n, r) {
    return yt(n[r]) ? M0 : Dd(n[r]) && n.setAttribute ? rw : Yd
}
  , R0 = function(n, r) {
    return r.set(r.t, r.p, Math.round((r.s + r.c * n) * 1e6) / 1e6, r)
}
  , iw = function(n, r) {
    return r.set(r.t, r.p, !!(r.s + r.c * n), r)
}
  , L0 = function(n, r) {
    var i = r._pt
      , o = "";
    if (!n && r.b)
        o = r.b;
    else if (n === 1 && r.e)
        o = r.e;
    else {
        for (; i; )
            o = i.p + (i.m ? i.m(i.s + i.c * n) : Math.round((i.s + i.c * n) * 1e4) / 1e4) + o,
            i = i._next;
        o += r.c
    }
    r.set(r.t, r.p, o, r)
}
  , qd = function(n, r) {
    for (var i = r._pt; i; )
        i.r(n, i.d),
        i = i._next
}
  , sw = function(n, r, i, o) {
    for (var u = this._pt, c; u; )
        c = u._next,
        u.p === o && u.modifier(n, r, i),
        u = c
}
  , ow = function(n) {
    for (var r = this._pt, i, o; r; )
        o = r._next,
        r.p === n && !r.op || r.op === n ? qu(this, r, "_pt") : r.dep || (i = 1),
        r = o;
    return !i
}
  , lw = function(n, r, i, o) {
    o.mSet(n, r, o.m.call(o.tween, i, o.mt), o)
}
  , j0 = function(n) {
    for (var r = n._pt, i, o, u, c; r; ) {
        for (i = r._next,
        o = u; o && o.pr > r.pr; )
            o = o._next;
        (r._prev = o ? o._prev : c) ? r._prev._next = r : u = r,
        (r._next = o) ? o._prev = r : c = r,
        r = i
    }
    n._pt = u
}
  , Hn = (function() {
    function a(r, i, o, u, c, d, p, m, _) {
        this.t = i,
        this.s = u,
        this.c = c,
        this.p = o,
        this.r = d || R0,
        this.d = p || this,
        this.set = m || Yd,
        this.pr = _ || 0,
        this._next = r,
        r && (r._prev = this)
    }
    var n = a.prototype;
    return n.modifier = function(i, o, u) {
        this.mSet = this.mSet || this.set,
        this.set = lw,
        this.m = i,
        this.mt = u,
        this.tween = o
    }
    ,
    a
}
)();
Un(Bd + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse", function(a) {
    return Wd[a] = 1
});
cr.TweenMax = cr.TweenLite = Rt;
cr.TimelineLite = cr.TimelineMax = Wn;
pt = new Wn({
    sortChildren: !1,
    defaults: Hl,
    autoRemoveChildren: !0,
    id: "root",
    smoothChildTiming: !0
});
ur.stringFilter = T0;
var As = []
  , Cu = {}
  , aw = []
  , Qm = 0
  , uw = 0
  , Hf = function(n) {
    return (Cu[n] || aw).map(function(r) {
        return r()
    })
}
  , hd = function() {
    var n = Date.now()
      , r = [];
    n - Qm > 2 && (Hf("matchMediaInit"),
    As.forEach(function(i) {
        var o = i.queries, u = i.conditions, c, d, p, m;
        for (d in o)
            c = Jr.matchMedia(o[d]).matches,
            c && (p = 1),
            c !== u[d] && (u[d] = c,
            m = 1);
        m && (i.revert(),
        p && r.push(i))
    }),
    Hf("matchMediaRevert"),
    r.forEach(function(i) {
        return i.onMatch(i, function(o) {
            return i.add(null, o)
        })
    }),
    Qm = n,
    Hf("matchMedia"))
}
  , O0 = (function() {
    function a(r, i) {
        this.selector = i && cd(i),
        this.data = [],
        this._r = [],
        this.isReverted = !1,
        this.id = uw++,
        r && this.add(r)
    }
    var n = a.prototype;
    return n.add = function(i, o, u) {
        yt(i) && (u = o,
        o = i,
        i = yt);
        var c = this
          , d = function() {
            var m = at, _ = c.selector, y;
            return m && m !== c && m.data.push(c),
            u && (c.selector = cd(u)),
            at = c,
            y = o.apply(c, arguments),
            yt(y) && c._r.push(y),
            at = m,
            c.selector = _,
            c.isReverted = !1,
            y
        };
        return c.last = d,
        i === yt ? d(c, function(p) {
            return c.add(null, p)
        }) : i ? c[i] = d : d
    }
    ,
    n.ignore = function(i) {
        var o = at;
        at = null,
        i(this),
        at = o
    }
    ,
    n.getTweens = function() {
        var i = [];
        return this.data.forEach(function(o) {
            return o instanceof a ? i.push.apply(i, o.getTweens()) : o instanceof Rt && !(o.parent && o.parent.data === "nested") && i.push(o)
        }),
        i
    }
    ,
    n.clear = function() {
        this._r.length = this.data.length = 0
    }
    ,
    n.kill = function(i, o) {
        var u = this;
        if (i ? (function() {
            for (var d = u.getTweens(), p = u.data.length, m; p--; )
                m = u.data[p],
                m.data === "isFlip" && (m.revert(),
                m.getChildren(!0, !0, !1).forEach(function(_) {
                    return d.splice(d.indexOf(_), 1)
                }));
            for (d.map(function(_) {
                return {
                    g: _._dur || _._delay || _._sat && !_._sat.vars.immediateRender ? _.globalTime(0) : -1 / 0,
                    t: _
                }
            }).sort(function(_, y) {
                return y.g - _.g || -1 / 0
            }).forEach(function(_) {
                return _.t.revert(i)
            }),
            p = u.data.length; p--; )
                m = u.data[p],
                m instanceof Wn ? m.data !== "nested" && (m.scrollTrigger && m.scrollTrigger.revert(),
                m.kill()) : !(m instanceof Rt) && m.revert && m.revert(i);
            u._r.forEach(function(_) {
                return _(i, u)
            }),
            u.isReverted = !0
        }
        )() : this.data.forEach(function(d) {
            return d.kill && d.kill()
        }),
        this.clear(),
        o)
            for (var c = As.length; c--; )
                As[c].id === this.id && As.splice(c, 1)
    }
    ,
    n.revert = function(i) {
        this.kill(i || {})
    }
    ,
    a
}
)()
  , cw = (function() {
    function a(r) {
        this.contexts = [],
        this.scope = r,
        at && at.data.push(this)
    }
    var n = a.prototype;
    return n.add = function(i, o, u) {
        oi(i) || (i = {
            matches: i
        });
        var c = new O0(0,u || this.scope), d = c.conditions = {}, p, m, _;
        at && !c.selector && (c.selector = at.selector),
        this.contexts.push(c),
        o = c.add("onMatch", o),
        c.queries = i;
        for (m in i)
            m === "all" ? _ = 1 : (p = Jr.matchMedia(i[m]),
            p && (As.indexOf(c) < 0 && As.push(c),
            (d[m] = p.matches) && (_ = 1),
            p.addListener ? p.addListener(hd) : p.addEventListener("change", hd)));
        return _ && o(c, function(y) {
            return c.add(null, y)
        }),
        this
    }
    ,
    n.revert = function(i) {
        this.kill(i || {})
    }
    ,
    n.kill = function(i) {
        this.contexts.forEach(function(o) {
            return o.kill(i, !0)
        })
    }
    ,
    a
}
)()
  , Iu = {
    registerPlugin: function() {
        for (var n = arguments.length, r = new Array(n), i = 0; i < n; i++)
            r[i] = arguments[i];
        r.forEach(function(o) {
            return x0(o)
        })
    },
    timeline: function(n) {
        return new Wn(n)
    },
    getTweensOf: function(n, r) {
        return pt.getTweensOf(n, r)
    },
    getProperty: function(n, r, i, o) {
        Xt(n) && (n = Pr(n)[0]);
        var u = Ls(n || {}).get
          , c = i ? a0 : l0;
        return i === "native" && (i = ""),
        n && (r ? c((rr[r] && rr[r].get || u)(n, r, i, o)) : function(d, p, m) {
            return c((rr[d] && rr[d].get || u)(n, d, p, m))
        }
        )
    },
    quickSetter: function(n, r, i) {
        if (n = Pr(n),
        n.length > 1) {
            var o = n.map(function(_) {
                return $n.quickSetter(_, r, i)
            })
              , u = o.length;
            return function(_) {
                for (var y = u; y--; )
                    o[y](_)
            }
        }
        n = n[0] || {};
        var c = rr[r]
          , d = Ls(n)
          , p = d.harness && (d.harness.aliases || {})[r] || r
          , m = c ? function(_) {
            var y = new c;
            So._pt = 0,
            y.init(n, i ? _ + i : _, So, 0, [n]),
            y.render(1, y),
            So._pt && qd(1, So)
        }
        : d.set(n, p);
        return c ? m : function(_) {
            return m(n, p, i ? _ + i : _, d, 1)
        }
    },
    quickTo: function(n, r, i) {
        var o, u = $n.to(n, fr((o = {},
        o[r] = "+=0.1",
        o.paused = !0,
        o.stagger = 0,
        o), i || {})), c = function(p, m, _) {
            return u.resetTo(r, p, m, _)
        };
        return c.tween = u,
        c
    },
    isTweening: function(n) {
        return pt.getTweensOf(n, !0).length > 0
    },
    defaults: function(n) {
        return n && n.ease && (n.ease = Os(n.ease, Hl.ease)),
        $m(Hl, n || {})
    },
    config: function(n) {
        return $m(ur, n || {})
    },
    registerEffect: function(n) {
        var r = n.name
          , i = n.effect
          , o = n.plugins
          , u = n.defaults
          , c = n.extendTimeline;
        (o || "").split(",").forEach(function(d) {
            return d && !rr[d] && !cr[d] && Vl(r + " effect requires " + d + " plugin.")
        }),
        Ff[r] = function(d, p, m) {
            return i(Pr(d), fr(p || {}, u), m)
        }
        ,
        c && (Wn.prototype[r] = function(d, p, m) {
            return this.add(Ff[r](d, oi(p) ? p : (m = p) && {}, this), m)
        }
        )
    },
    registerEase: function(n, r) {
        We[n] = Os(r)
    },
    parseEase: function(n, r) {
        return arguments.length ? Os(n, r) : We
    },
    getById: function(n) {
        return pt.getById(n)
    },
    exportRoot: function(n, r) {
        n === void 0 && (n = {});
        var i = new Wn(n), o, u;
        for (i.smoothChildTiming = Bn(n.smoothChildTiming),
        pt.remove(i),
        i._dp = 0,
        i._time = i._tTime = pt._time,
        o = pt._first; o; )
            u = o._next,
            (r || !(!o._dur && o instanceof Rt && o.vars.onComplete === o._targets[0])) && ni(i, o, o._start - o._delay),
            o = u;
        return ni(pt, i, 0),
        i
    },
    context: function(n, r) {
        return n ? new O0(n,r) : at
    },
    matchMedia: function(n) {
        return new cw(n)
    },
    matchMediaRefresh: function() {
        return As.forEach(function(n) {
            var r = n.conditions, i, o;
            for (o in r)
                r[o] && (r[o] = !1,
                i = 1);
            i && n.revert()
        }) || hd()
    },
    addEventListener: function(n, r) {
        var i = Cu[n] || (Cu[n] = []);
        ~i.indexOf(r) || i.push(r)
    },
    removeEventListener: function(n, r) {
        var i = Cu[n]
          , o = i && i.indexOf(r);
        o >= 0 && i.splice(o, 1)
    },
    utils: {
        wrap: By,
        wrapYoyo: Uy,
        distribute: m0,
        random: _0,
        snap: g0,
        normalize: Wy,
        getUnit: dn,
        clamp: Dy,
        splitColor: k0,
        toArray: Pr,
        selector: cd,
        mapRange: y0,
        pipe: zy,
        unitize: Fy,
        interpolate: Hy,
        shuffle: p0
    },
    install: n0,
    effects: Ff,
    ticker: sr,
    updateRoot: Wn.updateRoot,
    plugins: rr,
    globalTimeline: pt,
    core: {
        PropTween: Hn,
        globals: r0,
        Tween: Rt,
        Timeline: Wn,
        Animation: ql,
        getCache: Ls,
        _removeLinkedListItem: qu,
        reverting: function() {
            return en
        },
        context: function(n) {
            return n && at && (at.data.push(n),
            n._ctx = at),
            at
        },
        suppressOverwrites: function(n) {
            return Ad = n
        }
    }
};
Un("to,from,fromTo,delayedCall,set,killTweensOf", function(a) {
    return Iu[a] = Rt[a]
});
sr.add(Wn.updateRoot);
So = Iu.to({}, {
    duration: 0
});
var fw = function(n, r) {
    for (var i = n._pt; i && i.p !== r && i.op !== r && i.fp !== r; )
        i = i._next;
    return i
}
  , dw = function(n, r) {
    var i = n._targets, o, u, c;
    for (o in r)
        for (u = i.length; u--; )
            c = n._ptLookup[u][o],
            c && (c = c.d) && (c._pt && (c = fw(c, o)),
            c && c.modifier && c.modifier(r[o], n, i[u], o))
}
  , Vf = function(n, r) {
    return {
        name: n,
        headless: 1,
        rawVars: 1,
        init: function(o, u, c) {
            c._onInit = function(d) {
                var p, m;
                if (Xt(u) && (p = {},
                Un(u, function(_) {
                    return p[_] = 1
                }),
                u = p),
                r) {
                    p = {};
                    for (m in u)
                        p[m] = r(u[m]);
                    u = p
                }
                dw(d, u)
            }
        }
    }
}
  , $n = Iu.registerPlugin({
    name: "attr",
    init: function(n, r, i, o, u) {
        var c, d, p;
        this.tween = i;
        for (c in r)
            p = n.getAttribute(c) || "",
            d = this.add(n, "setAttribute", (p || 0) + "", r[c], o, u, 0, 0, c),
            d.op = c,
            d.b = p,
            this._props.push(c)
    },
    render: function(n, r) {
        for (var i = r._pt; i; )
            en ? i.set(i.t, i.p, i.b, i) : i.r(n, i.d),
            i = i._next
    }
}, {
    name: "endArray",
    headless: 1,
    init: function(n, r) {
        for (var i = r.length; i--; )
            this.add(n, i, n[i] || 0, r[i], 0, 0, 0, 0, 0, 1)
    }
}, Vf("roundProps", fd), Vf("modifiers"), Vf("snap", g0)) || Iu;
Rt.version = Wn.version = $n.version = "3.15.0";
t0 = 1;
Id() && Do();
We.Power0;
We.Power1;
We.Power2;
We.Power3;
We.Power4;
We.Linear;
We.Quad;
We.Cubic;
We.Quart;
We.Quint;
We.Strong;
We.Elastic;
We.Back;
We.SteppedEase;
We.Bounce;
We.Sine;
We.Expo;
We.Circ;
/*!
 * CSSPlugin 3.15.0
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var Km, Ki, Po, Gd, Ms, Zm, Qd, hw = function() {
    return typeof window < "u"
}, Ti = {}, Ps = 180 / Math.PI, No = Math.PI / 180, mo = Math.atan2, Jm = 1e8, Kd = /([A-Z])/g, pw = /(left|right|width|margin|padding|x)/i, mw = /[\s,\(]\S/, ri = {
    autoAlpha: "opacity,visibility",
    scale: "scaleX,scaleY",
    alpha: "opacity"
}, pd = function(n, r) {
    return r.set(r.t, r.p, Math.round((r.s + r.c * n) * 1e4) / 1e4 + r.u, r)
}, gw = function(n, r) {
    return r.set(r.t, r.p, n === 1 ? r.e : Math.round((r.s + r.c * n) * 1e4) / 1e4 + r.u, r)
}, _w = function(n, r) {
    return r.set(r.t, r.p, n ? Math.round((r.s + r.c * n) * 1e4) / 1e4 + r.u : r.b, r)
}, vw = function(n, r) {
    return r.set(r.t, r.p, n === 1 ? r.e : n ? Math.round((r.s + r.c * n) * 1e4) / 1e4 + r.u : r.b, r)
}, yw = function(n, r) {
    var i = r.s + r.c * n;
    r.set(r.t, r.p, ~~(i + (i < 0 ? -.5 : .5)) + r.u, r)
}, A0 = function(n, r) {
    return r.set(r.t, r.p, n ? r.e : r.b, r)
}, D0 = function(n, r) {
    return r.set(r.t, r.p, n !== 1 ? r.b : r.e, r)
}, ww = function(n, r, i) {
    return n.style[r] = i
}, xw = function(n, r, i) {
    return n.style.setProperty(r, i)
}, kw = function(n, r, i) {
    return n._gsap[r] = i
}, Sw = function(n, r, i) {
    return n._gsap.scaleX = n._gsap.scaleY = i
}, Tw = function(n, r, i, o, u) {
    var c = n._gsap;
    c.scaleX = c.scaleY = i,
    c.renderTransform(u, c)
}, Cw = function(n, r, i, o, u) {
    var c = n._gsap;
    c[r] = i,
    c.renderTransform(u, c)
}, mt = "transform", Vn = mt + "Origin", Ew = function a(n, r) {
    var i = this
      , o = this.target
      , u = o.style
      , c = o._gsap;
    if (n in Ti && u) {
        if (this.tfm = this.tfm || {},
        n !== "transform")
            n = ri[n] || n,
            ~n.indexOf(",") ? n.split(",").forEach(function(d) {
                return i.tfm[d] = yi(o, d)
            }) : this.tfm[n] = c.x ? c[n] : yi(o, n),
            n === Vn && (this.tfm.zOrigin = c.zOrigin);
        else
            return ri.transform.split(",").forEach(function(d) {
                return a.call(i, d, r)
            });
        if (this.props.indexOf(mt) >= 0)
            return;
        c.svg && (this.svgo = o.getAttribute("data-svg-origin"),
        this.props.push(Vn, r, "")),
        n = mt
    }
    (u || r) && this.props.push(n, r, u[n])
}, I0 = function(n) {
    n.translate && (n.removeProperty("translate"),
    n.removeProperty("scale"),
    n.removeProperty("rotate"))
}, Pw = function() {
    var n = this.props, r = this.target, i = r.style, o = r._gsap, u, c;
    for (u = 0; u < n.length; u += 3)
        n[u + 1] ? n[u + 1] === 2 ? r[n[u]](n[u + 2]) : r[n[u]] = n[u + 2] : n[u + 2] ? i[n[u]] = n[u + 2] : i.removeProperty(n[u].substr(0, 2) === "--" ? n[u] : n[u].replace(Kd, "-$1").toLowerCase());
    if (this.tfm) {
        for (c in this.tfm)
            o[c] = this.tfm[c];
        o.svg && (o.renderTransform(),
        r.setAttribute("data-svg-origin", this.svgo || "")),
        u = Qd(),
        (!u || !u.isStart) && !i[mt] && (I0(i),
        o.zOrigin && i[Vn] && (i[Vn] += " " + o.zOrigin + "px",
        o.zOrigin = 0,
        o.renderTransform()),
        o.uncache = 1)
    }
}, z0 = function(n, r) {
    var i = {
        target: n,
        props: [],
        revert: Pw,
        save: Ew
    };
    return n._gsap || $n.core.getCache(n),
    r && n.style && n.nodeType && r.split(",").forEach(function(o) {
        return i.save(o)
    }),
    i
}, F0, md = function(n, r) {
    var i = Ki.createElementNS ? Ki.createElementNS((r || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), n) : Ki.createElement(n);
    return i && i.style ? i : Ki.createElement(n)
}, ar = function a(n, r, i) {
    var o = getComputedStyle(n);
    return o[r] || o.getPropertyValue(r.replace(Kd, "-$1").toLowerCase()) || o.getPropertyValue(r) || !i && a(n, Io(r) || r, 1) || ""
}, eg = "O,Moz,ms,Ms,Webkit".split(","), Io = function(n, r, i) {
    var o = r || Ms
      , u = o.style
      , c = 5;
    if (n in u && !i)
        return n;
    for (n = n.charAt(0).toUpperCase() + n.substr(1); c-- && !(eg[c] + n in u); )
        ;
    return c < 0 ? null : (c === 3 ? "ms" : c >= 0 ? eg[c] : "") + n
}, gd = function() {
    hw() && window.document && (Km = window,
    Ki = Km.document,
    Po = Ki.documentElement,
    Ms = md("div") || {
        style: {}
    },
    md("div"),
    mt = Io(mt),
    Vn = mt + "Origin",
    Ms.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0",
    F0 = !!Io("perspective"),
    Qd = $n.core.reverting,
    Gd = 1)
}, tg = function(n) {
    var r = n.ownerSVGElement, i = md("svg", r && r.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), o = n.cloneNode(!0), u;
    o.style.display = "block",
    i.appendChild(o),
    Po.appendChild(i);
    try {
        u = o.getBBox()
    } catch {}
    return i.removeChild(o),
    Po.removeChild(i),
    u
}, ng = function(n, r) {
    for (var i = r.length; i--; )
        if (n.hasAttribute(r[i]))
            return n.getAttribute(r[i])
}, W0 = function(n) {
    var r, i;
    try {
        r = n.getBBox()
    } catch {
        r = tg(n),
        i = 1
    }
    return r && (r.width || r.height) || i || (r = tg(n)),
    r && !r.width && !r.x && !r.y ? {
        x: +ng(n, ["x", "cx", "x1"]) || 0,
        y: +ng(n, ["y", "cy", "y1"]) || 0,
        width: 0,
        height: 0
    } : r
}, B0 = function(n) {
    return !!(n.getCTM && (!n.parentNode || n.ownerSVGElement) && W0(n))
}, ss = function(n, r) {
    if (r) {
        var i = n.style, o;
        r in Ti && r !== Vn && (r = mt),
        i.removeProperty ? (o = r.substr(0, 2),
        (o === "ms" || r.substr(0, 6) === "webkit") && (r = "-" + r),
        i.removeProperty(o === "--" ? r : r.replace(Kd, "-$1").toLowerCase())) : i.removeAttribute(r)
    }
}, Zi = function(n, r, i, o, u, c) {
    var d = new Hn(n._pt,r,i,0,1,c ? D0 : A0);
    return n._pt = d,
    d.b = o,
    d.e = u,
    n._props.push(i),
    d
}, rg = {
    deg: 1,
    rad: 1,
    turn: 1
}, Nw = {
    grid: 1,
    flex: 1
}, os = function a(n, r, i, o) {
    var u = parseFloat(i) || 0, c = (i + "").trim().substr((u + "").length) || "px", d = Ms.style, p = pw.test(r), m = n.tagName.toLowerCase() === "svg", _ = (m ? "client" : "offset") + (p ? "Width" : "Height"), y = 100, x = o === "px", w = o === "%", S, k, E, R;
    if (o === c || !u || rg[o] || rg[c])
        return u;
    if (c !== "px" && !x && (u = a(n, r, i, "px")),
    R = n.getCTM && B0(n),
    (w || c === "%") && (Ti[r] || ~r.indexOf("adius")))
        return S = R ? n.getBBox()[p ? "width" : "height"] : n[_],
        Tt(w ? u / S * y : u / 100 * S);
    if (d[p ? "width" : "height"] = y + (x ? c : o),
    k = o !== "rem" && ~r.indexOf("adius") || o === "em" && n.appendChild && !m ? n : n.parentNode,
    R && (k = (n.ownerSVGElement || {}).parentNode),
    (!k || k === Ki || !k.appendChild) && (k = Ki.body),
    E = k._gsap,
    E && w && E.width && p && E.time === sr.time && !E.uncache)
        return Tt(u / E.width * y);
    if (w && (r === "height" || r === "width")) {
        var O = n.style[r];
        n.style[r] = y + o,
        S = n[_],
        O ? n.style[r] = O : ss(n, r)
    } else
        (w || c === "%") && !Nw[ar(k, "display")] && (d.position = ar(n, "position")),
        k === n && (d.position = "static"),
        k.appendChild(Ms),
        S = Ms[_],
        k.removeChild(Ms),
        d.position = "absolute";
    return p && w && (E = Ls(k),
    E.time = sr.time,
    E.width = k[_]),
    Tt(x ? S * u / y : S && u ? y / S * u : 0)
}, yi = function(n, r, i, o) {
    var u;
    return Gd || gd(),
    r in ri && r !== "transform" && (r = ri[r],
    ~r.indexOf(",") && (r = r.split(",")[0])),
    Ti[r] && r !== "transform" ? (u = Ql(n, o),
    u = r !== "transformOrigin" ? u[r] : u.svg ? u.origin : Fu(ar(n, Vn)) + " " + u.zOrigin + "px") : (u = n.style[r],
    (!u || u === "auto" || o || ~(u + "").indexOf("calc(")) && (u = zu[r] && zu[r](n, r, i) || ar(n, r) || s0(n, r) || (r === "opacity" ? 1 : 0))),
    i && !~(u + "").trim().indexOf(" ") ? os(n, r, u, i) + i : u
}, bw = function(n, r, i, o) {
    if (!i || i === "none") {
        var u = Io(r, n, 1)
          , c = u && ar(n, u, 1);
        c && c !== i ? (r = u,
        i = c) : r === "borderColor" && (i = ar(n, "borderTopColor"))
    }
    var d = new Hn(this._pt,n.style,r,0,1,L0), p = 0, m = 0, _, y, x, w, S, k, E, R, O, z, j, F;
    if (d.b = i,
    d.e = o,
    i += "",
    o += "",
    o.substring(0, 6) === "var(--" && (o = ar(n, o.substring(4, o.indexOf(")")))),
    o === "auto" && (k = n.style[r],
    n.style[r] = o,
    o = ar(n, r) || o,
    k ? n.style[r] = k : ss(n, r)),
    _ = [i, o],
    T0(_),
    i = _[0],
    o = _[1],
    x = i.match(ko) || [],
    F = o.match(ko) || [],
    F.length) {
        for (; y = ko.exec(o); )
            E = y[0],
            O = o.substring(p, y.index),
            S ? S = (S + 1) % 5 : (O.substr(-5) === "rgba(" || O.substr(-5) === "hsla(") && (S = 1),
            E !== (k = x[m++] || "") && (w = parseFloat(k) || 0,
            j = k.substr((w + "").length),
            E.charAt(1) === "=" && (E = Eo(w, E) + j),
            R = parseFloat(E),
            z = E.substr((R + "").length),
            p = ko.lastIndex - z.length,
            z || (z = z || ur.units[r] || j,
            p === o.length && (o += z,
            d.e += z)),
            j !== z && (w = os(n, r, k, z) || 0),
            d._pt = {
                _next: d._pt,
                p: O || m === 1 ? O : ",",
                s: w,
                c: R - w,
                m: S && S < 4 || r === "zIndex" ? Math.round : 0
            });
        d.c = p < o.length ? o.substring(p, o.length) : ""
    } else
        d.r = r === "display" && o === "none" ? D0 : A0;
    return e0.test(o) && (d.e = 0),
    this._pt = d,
    d
}, ig = {
    top: "0%",
    bottom: "100%",
    left: "0%",
    right: "100%",
    center: "50%"
}, Mw = function(n) {
    var r = n.split(" ")
      , i = r[0]
      , o = r[1] || "50%";
    return (i === "top" || i === "bottom" || o === "left" || o === "right") && (n = i,
    i = o,
    o = n),
    r[0] = ig[i] || i,
    r[1] = ig[o] || o,
    r.join(" ")
}, Rw = function(n, r) {
    if (r.tween && r.tween._time === r.tween._dur) {
        var i = r.t, o = i.style, u = r.u, c = i._gsap, d, p, m;
        if (u === "all" || u === !0)
            o.cssText = "",
            p = 1;
        else
            for (u = u.split(","),
            m = u.length; --m > -1; )
                d = u[m],
                Ti[d] && (p = 1,
                d = d === "transformOrigin" ? Vn : mt),
                ss(i, d);
        p && (ss(i, mt),
        c && (c.svg && i.removeAttribute("transform"),
        o.scale = o.rotate = o.translate = "none",
        Ql(i, 1),
        c.uncache = 1,
        I0(o)))
    }
}, zu = {
    clearProps: function(n, r, i, o, u) {
        if (u.data !== "isFromStart") {
            var c = n._pt = new Hn(n._pt,r,i,0,0,Rw);
            return c.u = o,
            c.pr = -10,
            c.tween = u,
            n._props.push(i),
            1
        }
    }
}, Gl = [1, 0, 0, 1, 0, 0], U0 = {}, H0 = function(n) {
    return n === "matrix(1, 0, 0, 1, 0, 0)" || n === "none" || !n
}, sg = function(n) {
    var r = ar(n, mt);
    return H0(r) ? Gl : r.substr(7).match(Jg).map(Tt)
}, Zd = function(n, r) {
    var i = n._gsap || Ls(n), o = n.style, u = sg(n), c, d, p, m;
    return i.svg && n.getAttribute("transform") ? (p = n.transform.baseVal.consolidate().matrix,
    u = [p.a, p.b, p.c, p.d, p.e, p.f],
    u.join(",") === "1,0,0,1,0,0" ? Gl : u) : (u === Gl && !n.offsetParent && n !== Po && !i.svg && (p = o.display,
    o.display = "block",
    c = n.parentNode,
    (!c || !n.offsetParent && !n.getBoundingClientRect().width) && (m = 1,
    d = n.nextElementSibling,
    Po.appendChild(n)),
    u = sg(n),
    p ? o.display = p : ss(n, "display"),
    m && (d ? c.insertBefore(n, d) : c ? c.appendChild(n) : Po.removeChild(n))),
    r && u.length > 6 ? [u[0], u[1], u[4], u[5], u[12], u[13]] : u)
}, _d = function(n, r, i, o, u, c) {
    var d = n._gsap, p = u || Zd(n, !0), m = d.xOrigin || 0, _ = d.yOrigin || 0, y = d.xOffset || 0, x = d.yOffset || 0, w = p[0], S = p[1], k = p[2], E = p[3], R = p[4], O = p[5], z = r.split(" "), j = parseFloat(z[0]) || 0, F = parseFloat(z[1]) || 0, H, D, X, V;
    i ? p !== Gl && (D = w * E - S * k) && (X = j * (E / D) + F * (-k / D) + (k * O - E * R) / D,
    V = j * (-S / D) + F * (w / D) - (w * O - S * R) / D,
    j = X,
    F = V) : (H = W0(n),
    j = H.x + (~z[0].indexOf("%") ? j / 100 * H.width : j),
    F = H.y + (~(z[1] || z[0]).indexOf("%") ? F / 100 * H.height : F)),
    o || o !== !1 && d.smooth ? (R = j - m,
    O = F - _,
    d.xOffset = y + (R * w + O * k) - R,
    d.yOffset = x + (R * S + O * E) - O) : d.xOffset = d.yOffset = 0,
    d.xOrigin = j,
    d.yOrigin = F,
    d.smooth = !!o,
    d.origin = r,
    d.originIsAbsolute = !!i,
    n.style[Vn] = "0px 0px",
    c && (Zi(c, d, "xOrigin", m, j),
    Zi(c, d, "yOrigin", _, F),
    Zi(c, d, "xOffset", y, d.xOffset),
    Zi(c, d, "yOffset", x, d.yOffset)),
    n.setAttribute("data-svg-origin", j + " " + F)
}, Ql = function(n, r) {
    var i = n._gsap || new E0(n);
    if ("x" in i && !r && !i.uncache)
        return i;
    var o = n.style, u = i.scaleX < 0, c = "px", d = "deg", p = getComputedStyle(n), m = ar(n, Vn) || "0", _, y, x, w, S, k, E, R, O, z, j, F, H, D, X, V, B, ke, Q, Se, ce, Pe, _e, ee, U, K, C, N, W, ge, ae, ve;
    return _ = y = x = k = E = R = O = z = j = 0,
    w = S = 1,
    i.svg = !!(n.getCTM && B0(n)),
    p.translate && ((p.translate !== "none" || p.scale !== "none" || p.rotate !== "none") && (o[mt] = (p.translate !== "none" ? "translate3d(" + (p.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (p.rotate !== "none" ? "rotate(" + p.rotate + ") " : "") + (p.scale !== "none" ? "scale(" + p.scale.split(" ").join(",") + ") " : "") + (p[mt] !== "none" ? p[mt] : "")),
    o.scale = o.rotate = o.translate = "none"),
    D = Zd(n, i.svg),
    i.svg && (i.uncache ? (U = n.getBBox(),
    m = i.xOrigin - U.x + "px " + (i.yOrigin - U.y) + "px",
    ee = "") : ee = !r && n.getAttribute("data-svg-origin"),
    _d(n, ee || m, !!ee || i.originIsAbsolute, i.smooth !== !1, D)),
    F = i.xOrigin || 0,
    H = i.yOrigin || 0,
    D !== Gl && (ke = D[0],
    Q = D[1],
    Se = D[2],
    ce = D[3],
    _ = Pe = D[4],
    y = _e = D[5],
    D.length === 6 ? (w = Math.sqrt(ke * ke + Q * Q),
    S = Math.sqrt(ce * ce + Se * Se),
    k = ke || Q ? mo(Q, ke) * Ps : 0,
    O = Se || ce ? mo(Se, ce) * Ps + k : 0,
    O && (S *= Math.abs(Math.cos(O * No))),
    i.svg && (_ -= F - (F * ke + H * Se),
    y -= H - (F * Q + H * ce))) : (ve = D[6],
    ge = D[7],
    C = D[8],
    N = D[9],
    W = D[10],
    ae = D[11],
    _ = D[12],
    y = D[13],
    x = D[14],
    X = mo(ve, W),
    E = X * Ps,
    X && (V = Math.cos(-X),
    B = Math.sin(-X),
    ee = Pe * V + C * B,
    U = _e * V + N * B,
    K = ve * V + W * B,
    C = Pe * -B + C * V,
    N = _e * -B + N * V,
    W = ve * -B + W * V,
    ae = ge * -B + ae * V,
    Pe = ee,
    _e = U,
    ve = K),
    X = mo(-Se, W),
    R = X * Ps,
    X && (V = Math.cos(-X),
    B = Math.sin(-X),
    ee = ke * V - C * B,
    U = Q * V - N * B,
    K = Se * V - W * B,
    ae = ce * B + ae * V,
    ke = ee,
    Q = U,
    Se = K),
    X = mo(Q, ke),
    k = X * Ps,
    X && (V = Math.cos(X),
    B = Math.sin(X),
    ee = ke * V + Q * B,
    U = Pe * V + _e * B,
    Q = Q * V - ke * B,
    _e = _e * V - Pe * B,
    ke = ee,
    Pe = U),
    E && Math.abs(E) + Math.abs(k) > 359.9 && (E = k = 0,
    R = 180 - R),
    w = Tt(Math.sqrt(ke * ke + Q * Q + Se * Se)),
    S = Tt(Math.sqrt(_e * _e + ve * ve)),
    X = mo(Pe, _e),
    O = Math.abs(X) > 2e-4 ? X * Ps : 0,
    j = ae ? 1 / (ae < 0 ? -ae : ae) : 0),
    i.svg && (ee = n.getAttribute("transform"),
    i.forceCSS = n.setAttribute("transform", "") || !H0(ar(n, mt)),
    ee && n.setAttribute("transform", ee))),
    Math.abs(O) > 90 && Math.abs(O) < 270 && (u ? (w *= -1,
    O += k <= 0 ? 180 : -180,
    k += k <= 0 ? 180 : -180) : (S *= -1,
    O += O <= 0 ? 180 : -180)),
    r = r || i.uncache,
    i.x = _ - ((i.xPercent = _ && (!r && i.xPercent || (Math.round(n.offsetWidth / 2) === Math.round(-_) ? -50 : 0))) ? n.offsetWidth * i.xPercent / 100 : 0) + c,
    i.y = y - ((i.yPercent = y && (!r && i.yPercent || (Math.round(n.offsetHeight / 2) === Math.round(-y) ? -50 : 0))) ? n.offsetHeight * i.yPercent / 100 : 0) + c,
    i.z = x + c,
    i.scaleX = Tt(w),
    i.scaleY = Tt(S),
    i.rotation = Tt(k) + d,
    i.rotationX = Tt(E) + d,
    i.rotationY = Tt(R) + d,
    i.skewX = O + d,
    i.skewY = z + d,
    i.transformPerspective = j + c,
    (i.zOrigin = parseFloat(m.split(" ")[2]) || !r && i.zOrigin || 0) && (o[Vn] = Fu(m)),
    i.xOffset = i.yOffset = 0,
    i.force3D = ur.force3D,
    i.renderTransform = i.svg ? jw : F0 ? V0 : Lw,
    i.uncache = 0,
    i
}, Fu = function(n) {
    return (n = n.split(" "))[0] + " " + n[1]
}, $f = function(n, r, i) {
    var o = dn(r);
    return Tt(parseFloat(r) + parseFloat(os(n, "x", i + "px", o))) + o
}, Lw = function(n, r) {
    r.z = "0px",
    r.rotationY = r.rotationX = "0deg",
    r.force3D = 0,
    V0(n, r)
}, Ts = "0deg", yl = "0px", Cs = ") ", V0 = function(n, r) {
    var i = r || this
      , o = i.xPercent
      , u = i.yPercent
      , c = i.x
      , d = i.y
      , p = i.z
      , m = i.rotation
      , _ = i.rotationY
      , y = i.rotationX
      , x = i.skewX
      , w = i.skewY
      , S = i.scaleX
      , k = i.scaleY
      , E = i.transformPerspective
      , R = i.force3D
      , O = i.target
      , z = i.zOrigin
      , j = ""
      , F = R === "auto" && n && n !== 1 || R === !0;
    if (z && (y !== Ts || _ !== Ts)) {
        var H = parseFloat(_) * No, D = Math.sin(H), X = Math.cos(H), V;
        H = parseFloat(y) * No,
        V = Math.cos(H),
        c = $f(O, c, D * V * -z),
        d = $f(O, d, -Math.sin(H) * -z),
        p = $f(O, p, X * V * -z + z)
    }
    E !== yl && (j += "perspective(" + E + Cs),
    (o || u) && (j += "translate(" + o + "%, " + u + "%) "),
    (F || c !== yl || d !== yl || p !== yl) && (j += p !== yl || F ? "translate3d(" + c + ", " + d + ", " + p + ") " : "translate(" + c + ", " + d + Cs),
    m !== Ts && (j += "rotate(" + m + Cs),
    _ !== Ts && (j += "rotateY(" + _ + Cs),
    y !== Ts && (j += "rotateX(" + y + Cs),
    (x !== Ts || w !== Ts) && (j += "skew(" + x + ", " + w + Cs),
    (S !== 1 || k !== 1) && (j += "scale(" + S + ", " + k + Cs),
    O.style[mt] = j || "translate(0, 0)"
}, jw = function(n, r) {
    var i = r || this, o = i.xPercent, u = i.yPercent, c = i.x, d = i.y, p = i.rotation, m = i.skewX, _ = i.skewY, y = i.scaleX, x = i.scaleY, w = i.target, S = i.xOrigin, k = i.yOrigin, E = i.xOffset, R = i.yOffset, O = i.forceCSS, z = parseFloat(c), j = parseFloat(d), F, H, D, X, V;
    p = parseFloat(p),
    m = parseFloat(m),
    _ = parseFloat(_),
    _ && (_ = parseFloat(_),
    m += _,
    p += _),
    p || m ? (p *= No,
    m *= No,
    F = Math.cos(p) * y,
    H = Math.sin(p) * y,
    D = Math.sin(p - m) * -x,
    X = Math.cos(p - m) * x,
    m && (_ *= No,
    V = Math.tan(m - _),
    V = Math.sqrt(1 + V * V),
    D *= V,
    X *= V,
    _ && (V = Math.tan(_),
    V = Math.sqrt(1 + V * V),
    F *= V,
    H *= V)),
    F = Tt(F),
    H = Tt(H),
    D = Tt(D),
    X = Tt(X)) : (F = y,
    X = x,
    H = D = 0),
    (z && !~(c + "").indexOf("px") || j && !~(d + "").indexOf("px")) && (z = os(w, "x", c, "px"),
    j = os(w, "y", d, "px")),
    (S || k || E || R) && (z = Tt(z + S - (S * F + k * D) + E),
    j = Tt(j + k - (S * H + k * X) + R)),
    (o || u) && (V = w.getBBox(),
    z = Tt(z + o / 100 * V.width),
    j = Tt(j + u / 100 * V.height)),
    V = "matrix(" + F + "," + H + "," + D + "," + X + "," + z + "," + j + ")",
    w.setAttribute("transform", V),
    O && (w.style[mt] = V)
}, Ow = function(n, r, i, o, u) {
    var c = 360, d = Xt(u), p = parseFloat(u) * (d && ~u.indexOf("rad") ? Ps : 1), m = p - o, _ = o + m + "deg", y, x;
    return d && (y = u.split("_")[1],
    y === "short" && (m %= c,
    m !== m % (c / 2) && (m += m < 0 ? c : -c)),
    y === "cw" && m < 0 ? m = (m + c * Jm) % c - ~~(m / c) * c : y === "ccw" && m > 0 && (m = (m - c * Jm) % c - ~~(m / c) * c)),
    n._pt = x = new Hn(n._pt,r,i,o,m,gw),
    x.e = _,
    x.u = "deg",
    n._props.push(i),
    x
}, og = function(n, r) {
    for (var i in r)
        n[i] = r[i];
    return n
}, Aw = function(n, r, i) {
    var o = og({}, i._gsap), u = "perspective,force3D,transformOrigin,svgOrigin", c = i.style, d, p, m, _, y, x, w, S;
    o.svg ? (m = i.getAttribute("transform"),
    i.setAttribute("transform", ""),
    c[mt] = r,
    d = Ql(i, 1),
    ss(i, mt),
    i.setAttribute("transform", m)) : (m = getComputedStyle(i)[mt],
    c[mt] = r,
    d = Ql(i, 1),
    c[mt] = m);
    for (p in Ti)
        m = o[p],
        _ = d[p],
        m !== _ && u.indexOf(p) < 0 && (w = dn(m),
        S = dn(_),
        y = w !== S ? os(i, p, m, S) : parseFloat(m),
        x = parseFloat(_),
        n._pt = new Hn(n._pt,d,p,y,x - y,pd),
        n._pt.u = S || 0,
        n._props.push(p));
    og(d, o)
};
Un("padding,margin,Width,Radius", function(a, n) {
    var r = "Top"
      , i = "Right"
      , o = "Bottom"
      , u = "Left"
      , c = (n < 3 ? [r, i, o, u] : [r + u, r + i, o + i, o + u]).map(function(d) {
        return n < 2 ? a + d : "border" + d + a
    });
    zu[n > 1 ? "border" + a : a] = function(d, p, m, _, y) {
        var x, w;
        if (arguments.length < 4)
            return x = c.map(function(S) {
                return yi(d, S, m)
            }),
            w = x.join(" "),
            w.split(x[0]).length === 5 ? x[0] : w;
        x = (_ + "").split(" "),
        w = {},
        c.forEach(function(S, k) {
            return w[S] = x[k] = x[k] || x[(k - 1) / 2 | 0]
        }),
        d.init(p, w, y)
    }
});
var $0 = {
    name: "css",
    register: gd,
    targetTest: function(n) {
        return n.style && n.nodeType
    },
    init: function(n, r, i, o, u) {
        var c = this._props, d = n.style, p = i.vars.startAt, m, _, y, x, w, S, k, E, R, O, z, j, F, H, D, X, V;
        Gd || gd(),
        this.styles = this.styles || z0(n),
        X = this.styles.props,
        this.tween = i;
        for (k in r)
            if (k !== "autoRound" && (_ = r[k],
            !(rr[k] && P0(k, r, i, o, n, u)))) {
                if (w = typeof _,
                S = zu[k],
                w === "function" && (_ = _.call(i, o, n, u),
                w = typeof _),
                w === "string" && ~_.indexOf("random(") && (_ = Yl(_)),
                S)
                    S(this, n, k, _, i) && (D = 1);
                else if (k.substr(0, 2) === "--")
                    m = (getComputedStyle(n).getPropertyValue(k) + "").trim(),
                    _ += "",
                    ns.lastIndex = 0,
                    ns.test(m) || (E = dn(m),
                    R = dn(_),
                    R ? E !== R && (m = os(n, k, m, R) + R) : E && (_ += E)),
                    this.add(d, "setProperty", m, _, o, u, 0, 0, k),
                    c.push(k),
                    X.push(k, 0, d[k]);
                else if (w !== "undefined") {
                    if (p && k in p ? (m = typeof p[k] == "function" ? p[k].call(i, o, n, u) : p[k],
                    Xt(m) && ~m.indexOf("random(") && (m = Yl(m)),
                    dn(m + "") || m === "auto" || (m += ur.units[k] || dn(yi(n, k)) || ""),
                    (m + "").charAt(1) === "=" && (m = yi(n, k))) : m = yi(n, k),
                    x = parseFloat(m),
                    O = w === "string" && _.charAt(1) === "=" && _.substr(0, 2),
                    O && (_ = _.substr(2)),
                    y = parseFloat(_),
                    k in ri && (k === "autoAlpha" && (x === 1 && yi(n, "visibility") === "hidden" && y && (x = 0),
                    X.push("visibility", 0, d.visibility),
                    Zi(this, d, "visibility", x ? "inherit" : "hidden", y ? "inherit" : "hidden", !y)),
                    k !== "scale" && k !== "transform" && (k = ri[k],
                    ~k.indexOf(",") && (k = k.split(",")[0]))),
                    z = k in Ti,
                    z) {
                        if (this.styles.save(k),
                        V = _,
                        w === "string" && _.substring(0, 6) === "var(--") {
                            if (_ = ar(n, _.substring(4, _.indexOf(")"))),
                            _.substring(0, 5) === "calc(") {
                                var B = n.style.perspective;
                                n.style.perspective = _,
                                _ = ar(n, "perspective"),
                                B ? n.style.perspective = B : ss(n, "perspective")
                            }
                            y = parseFloat(_)
                        }
                        if (j || (F = n._gsap,
                        F.renderTransform && !r.parseTransform || Ql(n, r.parseTransform),
                        H = r.smoothOrigin !== !1 && F.smooth,
                        j = this._pt = new Hn(this._pt,d,mt,0,1,F.renderTransform,F,0,-1),
                        j.dep = 1),
                        k === "scale")
                            this._pt = new Hn(this._pt,F,"scaleY",F.scaleY,(O ? Eo(F.scaleY, O + y) : y) - F.scaleY || 0,pd),
                            this._pt.u = 0,
                            c.push("scaleY", k),
                            k += "X";
                        else if (k === "transformOrigin") {
                            X.push(Vn, 0, d[Vn]),
                            _ = Mw(_),
                            F.svg ? _d(n, _, 0, H, 0, this) : (R = parseFloat(_.split(" ")[2]) || 0,
                            R !== F.zOrigin && Zi(this, F, "zOrigin", F.zOrigin, R),
                            Zi(this, d, k, Fu(m), Fu(_)));
                            continue
                        } else if (k === "svgOrigin") {
                            _d(n, _, 1, H, 0, this);
                            continue
                        } else if (k in U0) {
                            Ow(this, F, k, x, O ? Eo(x, O + _) : _);
                            continue
                        } else if (k === "smoothOrigin") {
                            Zi(this, F, "smooth", F.smooth, _);
                            continue
                        } else if (k === "force3D") {
                            F[k] = _;
                            continue
                        } else if (k === "transform") {
                            Aw(this, _, n);
                            continue
                        }
                    } else
                        k in d || (k = Io(k) || k);
                    if (z || (y || y === 0) && (x || x === 0) && !mw.test(_) && k in d)
                        E = (m + "").substr((x + "").length),
                        y || (y = 0),
                        R = dn(_) || (k in ur.units ? ur.units[k] : E),
                        E !== R && (x = os(n, k, m, R)),
                        this._pt = new Hn(this._pt,z ? F : d,k,x,(O ? Eo(x, O + y) : y) - x,!z && (R === "px" || k === "zIndex") && r.autoRound !== !1 ? yw : pd),
                        this._pt.u = R || 0,
                        z && V !== _ ? (this._pt.b = m,
                        this._pt.e = V,
                        this._pt.r = vw) : E !== R && R !== "%" && (this._pt.b = m,
                        this._pt.r = _w);
                    else if (k in d)
                        bw.call(this, n, k, m, O ? O + _ : _);
                    else if (k in n)
                        this.add(n, k, m || n[k], O ? O + _ : _, o, u);
                    else if (k !== "parseTransform") {
                        Fd(k, _);
                        continue
                    }
                    z || (k in d ? X.push(k, 0, d[k]) : typeof n[k] == "function" ? X.push(k, 2, n[k]()) : X.push(k, 1, m || n[k])),
                    c.push(k)
                }
            }
        D && j0(this)
    },
    render: function(n, r) {
        if (r.tween._time || !Qd())
            for (var i = r._pt; i; )
                i.r(n, i.d),
                i = i._next;
        else
            r.styles.revert()
    },
    get: yi,
    aliases: ri,
    getSetter: function(n, r, i) {
        var o = ri[r];
        return o && o.indexOf(",") < 0 && (r = o),
        r in Ti && r !== Vn && (n._gsap.x || yi(n, "x")) ? i && Zm === i ? r === "scale" ? Sw : kw : (Zm = i || {}) && (r === "scale" ? Tw : Cw) : n.style && !Dd(n.style[r]) ? ww : ~r.indexOf("-") ? xw : Xd(n, r)
    },
    core: {
        _removeProperty: ss,
        _getMatrix: Zd
    }
};
$n.utils.checkPrefix = Io;
$n.core.getStyleSaver = z0;
(function(a, n, r, i) {
    var o = Un(a + "," + n + "," + r, function(u) {
        Ti[u] = 1
    });
    Un(n, function(u) {
        ur.units[u] = "deg",
        U0[u] = 1
    }),
    ri[o[13]] = a + "," + n,
    Un(i, function(u) {
        var c = u.split(":");
        ri[c[1]] = o[c[0]]
    })
}
)("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
Un("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(a) {
    ur.units[a] = "px"
});
$n.registerPlugin($0);
var oe = $n.registerPlugin($0) || $n;
oe.core.Tween;
function Dw(a, n) {
    for (var r = 0; r < n.length; r++) {
        var i = n[r];
        i.enumerable = i.enumerable || !1,
        i.configurable = !0,
        "value" in i && (i.writable = !0),
        Object.defineProperty(a, i.key, i)
    }
}
function Iw(a, n, r) {
    return n && Dw(a.prototype, n),
    a
}
/*!
 * Observer 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var Jt, Eu, or, Ji, es, bo, Y0, Ns, Mo, X0, xi, Ur, q0, G0 = function() {
    return Jt || typeof window < "u" && (Jt = window.gsap) && Jt.registerPlugin && Jt
}, Q0 = 1, To = [], Ie = [], si = [], Ol = Date.now, vd = function(n, r) {
    return r
}, zw = function() {
    var n = Mo.core
      , r = n.bridge || {}
      , i = n._scrollers
      , o = n._proxies;
    i.push.apply(i, Ie),
    o.push.apply(o, si),
    Ie = i,
    si = o,
    vd = function(c, d) {
        return r[c](d)
    }
}, rs = function(n, r) {
    return ~si.indexOf(n) && si[si.indexOf(n) + 1][r]
}, Al = function(n) {
    return !!~X0.indexOf(n)
}, Sn = function(n, r, i, o, u) {
    return n.addEventListener(r, i, {
        passive: o !== !1,
        capture: !!u
    })
}, xn = function(n, r, i, o) {
    return n.removeEventListener(r, i, !!o)
}, su = "scrollLeft", ou = "scrollTop", yd = function() {
    return xi && xi.isPressed || Ie.cache++
}, Wu = function(n, r) {
    var i = function o(u) {
        if (u || u === 0) {
            Q0 && (or.history.scrollRestoration = "manual");
            var c = xi && xi.isPressed;
            u = o.v = Math.round(u) || (xi && xi.iOS ? 1 : 0),
            n(u),
            o.cacheID = Ie.cache,
            c && vd("ss", u)
        } else
            (r || Ie.cache !== o.cacheID || vd("ref")) && (o.cacheID = Ie.cache,
            o.v = n());
        return o.v + o.offset
    };
    return i.offset = 0,
    n && i
}, Pn = {
    s: su,
    p: "left",
    p2: "Left",
    os: "right",
    os2: "Right",
    d: "width",
    d2: "Width",
    a: "x",
    sc: Wu(function(a) {
        return arguments.length ? or.scrollTo(a, Dt.sc()) : or.pageXOffset || Ji[su] || es[su] || bo[su] || 0
    })
}, Dt = {
    s: ou,
    p: "top",
    p2: "Top",
    os: "bottom",
    os2: "Bottom",
    d: "height",
    d2: "Height",
    a: "y",
    op: Pn,
    sc: Wu(function(a) {
        return arguments.length ? or.scrollTo(Pn.sc(), a) : or.pageYOffset || Ji[ou] || es[ou] || bo[ou] || 0
    })
}, Fn = function(n, r) {
    return (r && r._ctx && r._ctx.selector || Jt.utils.toArray)(n)[0] || (typeof n == "string" && Jt.config().nullTargetWarn !== !1 ? console.warn("Element not found:", n) : null)
}, Fw = function(n, r) {
    for (var i = r.length; i--; )
        if (r[i] === n || r[i].contains(n))
            return !0;
    return !1
}, ls = function(n, r) {
    var i = r.s
      , o = r.sc;
    Al(n) && (n = Ji.scrollingElement || es);
    var u = Ie.indexOf(n)
      , c = o === Dt.sc ? 1 : 2;
    !~u && (u = Ie.push(n) - 1),
    Ie[u + c] || Sn(n, "scroll", yd);
    var d = Ie[u + c]
      , p = d || (Ie[u + c] = Wu(rs(n, i), !0) || (Al(n) ? o : Wu(function(m) {
        return arguments.length ? n[i] = m : n[i]
    })));
    return p.target = n,
    d || (p.smooth = Jt.getProperty(n, "scrollBehavior") === "smooth"),
    p
}, wd = function(n, r, i) {
    var o = n
      , u = n
      , c = Ol()
      , d = c
      , p = r || 50
      , m = Math.max(500, p * 3)
      , _ = function(S, k) {
        var E = Ol();
        k || E - c > p ? (u = o,
        o = S,
        d = c,
        c = E) : i ? o += S : o = u + (S - u) / (E - d) * (c - d)
    }
      , y = function() {
        u = o = i ? 0 : o,
        d = c = 0
    }
      , x = function(S) {
        var k = d
          , E = u
          , R = Ol();
        return (S || S === 0) && S !== o && _(S),
        c === d || R - d > m ? 0 : (o + (i ? E : -E)) / ((i ? R : c) - k) * 1e3
    };
    return {
        update: _,
        reset: y,
        getVelocity: x
    }
}, wl = function(n, r) {
    return r && !n._gsapAllow && n.cancelable !== !1 && n.preventDefault(),
    n.changedTouches ? n.changedTouches[0] : n
}, lg = function(n) {
    var r = Math.max.apply(Math, n)
      , i = Math.min.apply(Math, n);
    return Math.abs(r) >= Math.abs(i) ? r : i
}, K0 = function() {
    Mo = Jt.core.globals().ScrollTrigger,
    Mo && Mo.core && zw()
}, Z0 = function(n) {
    return Jt = n || G0(),
    !Eu && Jt && typeof document < "u" && document.body && (or = window,
    Ji = document,
    es = Ji.documentElement,
    bo = Ji.body,
    X0 = [or, Ji, es, bo],
    Jt.utils.clamp,
    q0 = Jt.core.context || function() {}
    ,
    Ns = "onpointerenter" in bo ? "pointer" : "mouse",
    Y0 = Ct.isTouch = or.matchMedia && or.matchMedia("(hover: none), (pointer: coarse)").matches ? 1 : "ontouchstart" in or || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0 ? 2 : 0,
    Ur = Ct.eventTypes = ("ontouchstart" in es ? "touchstart,touchmove,touchcancel,touchend" : "onpointerdown" in es ? "pointerdown,pointermove,pointercancel,pointerup" : "mousedown,mousemove,mouseup,mouseup").split(","),
    setTimeout(function() {
        return Q0 = 0
    }, 500),
    Eu = 1),
    Mo || K0(),
    Eu
};
Pn.op = Dt;
Ie.cache = 0;
var Ct = (function() {
    function a(r) {
        this.init(r)
    }
    var n = a.prototype;
    return n.init = function(i) {
        Eu || Z0(Jt) || console.warn("Please gsap.registerPlugin(Observer)"),
        Mo || K0();
        var o = i.tolerance
          , u = i.dragMinimum
          , c = i.type
          , d = i.target
          , p = i.lineHeight
          , m = i.debounce
          , _ = i.preventDefault
          , y = i.onStop
          , x = i.onStopDelay
          , w = i.ignore
          , S = i.wheelSpeed
          , k = i.event
          , E = i.onDragStart
          , R = i.onDragEnd
          , O = i.onDrag
          , z = i.onPress
          , j = i.onRelease
          , F = i.onRight
          , H = i.onLeft
          , D = i.onUp
          , X = i.onDown
          , V = i.onChangeX
          , B = i.onChangeY
          , ke = i.onChange
          , Q = i.onToggleX
          , Se = i.onToggleY
          , ce = i.onHover
          , Pe = i.onHoverEnd
          , _e = i.onMove
          , ee = i.ignoreCheck
          , U = i.isNormalizer
          , K = i.onGestureStart
          , C = i.onGestureEnd
          , N = i.onWheel
          , W = i.onEnable
          , ge = i.onDisable
          , ae = i.onClick
          , ve = i.scrollSpeed
          , ye = i.capture
          , Te = i.allowClicks
          , Ne = i.lockAxis
          , be = i.onLockAxis;
        this.target = d = Fn(d) || es,
        this.vars = i,
        w && (w = Jt.utils.toArray(w)),
        o = o || 1e-9,
        u = u || 0,
        S = S || 1,
        ve = ve || 1,
        c = c || "wheel,touch,pointer",
        m = m !== !1,
        p || (p = parseFloat(or.getComputedStyle(bo).lineHeight) || 22);
        var gt, Et, It, je, tt, Gt, tn, I = this, nn = 0, Yn = 0, Nn = i.passive || !_ && i.passive !== !1, $e = ls(d, Pn), Xn = ls(d, Dt), br = $e(), Hr = Xn(), wt = ~c.indexOf("touch") && !~c.indexOf("pointer") && Ur[0] === "pointerdown", Mr = Al(d), nt = d.ownerDocument || Ji, rn = [0, 0, 0], mn = [0, 0, 0], gn = 0, Rr = function() {
            return gn = Ol()
        }, _t = function(he, ze) {
            return (I.event = he) && w && Fw(he.target, w) || ze && wt && he.pointerType !== "touch" || ee && ee(he, ze)
        }, us = function() {
            I._vx.reset(),
            I._vy.reset(),
            Et.pause(),
            y && y(I)
        }, dr = function() {
            var he = I.deltaX = lg(rn)
              , ze = I.deltaY = lg(mn)
              , Z = Math.abs(he) >= o
              , we = Math.abs(ze) >= o;
            ke && (Z || we) && ke(I, he, ze, rn, mn),
            Z && (F && I.deltaX > 0 && F(I),
            H && I.deltaX < 0 && H(I),
            V && V(I),
            Q && I.deltaX < 0 != nn < 0 && Q(I),
            nn = I.deltaX,
            rn[0] = rn[1] = rn[2] = 0),
            we && (X && I.deltaY > 0 && X(I),
            D && I.deltaY < 0 && D(I),
            B && B(I),
            Se && I.deltaY < 0 != Yn < 0 && Se(I),
            Yn = I.deltaY,
            mn[0] = mn[1] = mn[2] = 0),
            (je || It) && (_e && _e(I),
            It && (E && It === 1 && E(I),
            O && O(I),
            It = 0),
            je = !1),
            Gt && !(Gt = !1) && be && be(I),
            tt && (N(I),
            tt = !1),
            gt = 0
        }, Ci = function(he, ze, Z) {
            rn[Z] += he,
            mn[Z] += ze,
            I._vx.update(he),
            I._vy.update(ze),
            m ? gt || (gt = requestAnimationFrame(dr)) : dr()
        }, Vr = function(he, ze) {
            Ne && !tn && (I.axis = tn = Math.abs(he) > Math.abs(ze) ? "x" : "y",
            Gt = !0),
            tn !== "y" && (rn[2] += he,
            I._vx.update(he, !0)),
            tn !== "x" && (mn[2] += ze,
            I._vy.update(ze, !0)),
            m ? gt || (gt = requestAnimationFrame(dr)) : dr()
        }, hr = function(he) {
            if (!_t(he, 1)) {
                he = wl(he, _);
                var ze = he.clientX
                  , Z = he.clientY
                  , we = ze - I.x
                  , fe = Z - I.y
                  , xe = I.isDragging;
                I.x = ze,
                I.y = Z,
                (xe || (we || fe) && (Math.abs(I.startX - ze) >= u || Math.abs(I.startY - Z) >= u)) && (It || (It = xe ? 2 : 1),
                xe || (I.isDragging = !0),
                Vr(we, fe))
            }
        }, Lr = I.onPress = function(Ee) {
            _t(Ee, 1) || Ee && Ee.button || (I.axis = tn = null,
            Et.pause(),
            I.isPressed = !0,
            Ee = wl(Ee),
            nn = Yn = 0,
            I.startX = I.x = Ee.clientX,
            I.startY = I.y = Ee.clientY,
            I._vx.reset(),
            I._vy.reset(),
            Sn(U ? d : nt, Ur[1], hr, Nn, !0),
            I.deltaX = I.deltaY = 0,
            z && z(I))
        }
        , Me = I.onRelease = function(Ee) {
            if (!_t(Ee, 1)) {
                xn(U ? d : nt, Ur[1], hr, !0);
                var he = !isNaN(I.y - I.startY)
                  , ze = I.isDragging
                  , Z = ze && (Math.abs(I.x - I.startX) > 3 || Math.abs(I.y - I.startY) > 3)
                  , we = wl(Ee);
                !Z && he && (I._vx.reset(),
                I._vy.reset(),
                _ && Te && Jt.delayedCall(.08, function() {
                    if (Ol() - gn > 300 && !Ee.defaultPrevented) {
                        if (Ee.target.click)
                            Ee.target.click();
                        else if (nt.createEvent) {
                            var fe = nt.createEvent("MouseEvents");
                            fe.initMouseEvent("click", !0, !0, or, 1, we.screenX, we.screenY, we.clientX, we.clientY, !1, !1, !1, !1, 0, null),
                            Ee.target.dispatchEvent(fe)
                        }
                    }
                })),
                I.isDragging = I.isGesturing = I.isPressed = !1,
                y && ze && !U && Et.restart(!0),
                It && dr(),
                R && ze && R(I),
                j && j(I, Z)
            }
        }
        , jr = function(he) {
            return he.touches && he.touches.length > 1 && (I.isGesturing = !0) && K(he, I.isDragging)
        }, zt = function() {
            return (I.isGesturing = !1) || C(I)
        }, Ft = function(he) {
            if (!_t(he)) {
                var ze = $e()
                  , Z = Xn();
                Ci((ze - br) * ve, (Z - Hr) * ve, 1),
                br = ze,
                Hr = Z,
                y && Et.restart(!0)
            }
        }, bn = function(he) {
            if (!_t(he)) {
                he = wl(he, _),
                N && (tt = !0);
                var ze = (he.deltaMode === 1 ? p : he.deltaMode === 2 ? or.innerHeight : 1) * S;
                Ci(he.deltaX * ze, he.deltaY * ze, 0),
                y && !U && Et.restart(!0)
            }
        }, $r = function(he) {
            if (!_t(he)) {
                var ze = he.clientX
                  , Z = he.clientY
                  , we = ze - I.x
                  , fe = Z - I.y;
                I.x = ze,
                I.y = Z,
                je = !0,
                y && Et.restart(!0),
                (we || fe) && Vr(we, fe)
            }
        }, ai = function(he) {
            I.event = he,
            ce(I)
        }, pr = function(he) {
            I.event = he,
            Pe(I)
        }, Ei = function(he) {
            return _t(he) || wl(he, _) && ae(I)
        };
        Et = I._dc = Jt.delayedCall(x || .25, us).pause(),
        I.deltaX = I.deltaY = 0,
        I._vx = wd(0, 50, !0),
        I._vy = wd(0, 50, !0),
        I.scrollX = $e,
        I.scrollY = Xn,
        I.isDragging = I.isGesturing = I.isPressed = !1,
        q0(this),
        I.enable = function(Ee) {
            return I.isEnabled || (Sn(Mr ? nt : d, "scroll", yd),
            c.indexOf("scroll") >= 0 && Sn(Mr ? nt : d, "scroll", Ft, Nn, ye),
            c.indexOf("wheel") >= 0 && Sn(d, "wheel", bn, Nn, ye),
            (c.indexOf("touch") >= 0 && Y0 || c.indexOf("pointer") >= 0) && (Sn(d, Ur[0], Lr, Nn, ye),
            Sn(nt, Ur[2], Me),
            Sn(nt, Ur[3], Me),
            Te && Sn(d, "click", Rr, !0, !0),
            ae && Sn(d, "click", Ei),
            K && Sn(nt, "gesturestart", jr),
            C && Sn(nt, "gestureend", zt),
            ce && Sn(d, Ns + "enter", ai),
            Pe && Sn(d, Ns + "leave", pr),
            _e && Sn(d, Ns + "move", $r)),
            I.isEnabled = !0,
            I.isDragging = I.isGesturing = I.isPressed = je = It = !1,
            I._vx.reset(),
            I._vy.reset(),
            br = $e(),
            Hr = Xn(),
            Ee && Ee.type && Lr(Ee),
            W && W(I)),
            I
        }
        ,
        I.disable = function() {
            I.isEnabled && (To.filter(function(Ee) {
                return Ee !== I && Al(Ee.target)
            }).length || xn(Mr ? nt : d, "scroll", yd),
            I.isPressed && (I._vx.reset(),
            I._vy.reset(),
            xn(U ? d : nt, Ur[1], hr, !0)),
            xn(Mr ? nt : d, "scroll", Ft, ye),
            xn(d, "wheel", bn, ye),
            xn(d, Ur[0], Lr, ye),
            xn(nt, Ur[2], Me),
            xn(nt, Ur[3], Me),
            xn(d, "click", Rr, !0),
            xn(d, "click", Ei),
            xn(nt, "gesturestart", jr),
            xn(nt, "gestureend", zt),
            xn(d, Ns + "enter", ai),
            xn(d, Ns + "leave", pr),
            xn(d, Ns + "move", $r),
            I.isEnabled = I.isPressed = I.isDragging = !1,
            ge && ge(I))
        }
        ,
        I.kill = I.revert = function() {
            I.disable();
            var Ee = To.indexOf(I);
            Ee >= 0 && To.splice(Ee, 1),
            xi === I && (xi = 0)
        }
        ,
        To.push(I),
        U && Al(d) && (xi = I),
        I.enable(k)
    }
    ,
    Iw(a, [{
        key: "velocityX",
        get: function() {
            return this._vx.getVelocity()
        }
    }, {
        key: "velocityY",
        get: function() {
            return this._vy.getVelocity()
        }
    }]),
    a
}
)();
Ct.version = "3.15.0";
Ct.create = function(a) {
    return new Ct(a)
}
;
Ct.register = Z0;
Ct.getAll = function() {
    return To.slice()
}
;
Ct.getById = function(a) {
    return To.filter(function(n) {
        return n.vars.id === a
    })[0]
}
;
G0() && Jt.registerPlugin(Ct);
/*!
 * ScrollTrigger 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var ie, wo, De, Ge, ir, Ve, Jd, Bu, Kl, Dl, El, lu, cn, Ku, xd, Cn, ag, ug, xo, J0, Yf, e1, Tn, kd, t1, n1, qi, Sd, eh, Ro, th, Il, Td, Xf, au = 1, fn = Date.now, qf = fn(), Nr = 0, Pl = 0, cg = function(n, r, i) {
    var o = nr(n) && (n.substr(0, 6) === "clamp(" || n.indexOf("max") > -1);
    return i["_" + r + "Clamp"] = o,
    o ? n.substr(6, n.length - 7) : n
}, fg = function(n, r) {
    return r && (!nr(n) || n.substr(0, 6) !== "clamp(") ? "clamp(" + n + ")" : n
}, Ww = function a() {
    return Pl && requestAnimationFrame(a)
}, dg = function() {
    return Ku = 1
}, hg = function() {
    return Ku = 0
}, ei = function(n) {
    return n
}, Nl = function(n) {
    return Math.round(n * 1e5) / 1e5 || 0
}, r1 = function() {
    return typeof window < "u"
}, i1 = function() {
    return ie || r1() && (ie = window.gsap) && ie.registerPlugin && ie
}, Fs = function(n) {
    return !!~Jd.indexOf(n)
}, s1 = function(n) {
    return (n === "Height" ? th : De["inner" + n]) || ir["client" + n] || Ve["client" + n]
}, o1 = function(n) {
    return rs(n, "getBoundingClientRect") || (Fs(n) ? function() {
        return Ru.width = De.innerWidth,
        Ru.height = th,
        Ru
    }
    : function() {
        return wi(n)
    }
    )
}, Bw = function(n, r, i) {
    var o = i.d
      , u = i.d2
      , c = i.a;
    return (c = rs(n, "getBoundingClientRect")) ? function() {
        return c()[o]
    }
    : function() {
        return (r ? s1(u) : n["client" + u]) || 0
    }
}, Uw = function(n, r) {
    return !r || ~si.indexOf(n) ? o1(n) : function() {
        return Ru
    }
}, ii = function(n, r) {
    var i = r.s
      , o = r.d2
      , u = r.d
      , c = r.a;
    return Math.max(0, (i = "scroll" + o) && (c = rs(n, i)) ? c() - o1(n)()[u] : Fs(n) ? (ir[i] || Ve[i]) - s1(o) : n[i] - n["offset" + o])
}, uu = function(n, r) {
    for (var i = 0; i < xo.length; i += 3)
        (!r || ~r.indexOf(xo[i + 1])) && n(xo[i], xo[i + 1], xo[i + 2])
}, nr = function(n) {
    return typeof n == "string"
}, hn = function(n) {
    return typeof n == "function"
}, bl = function(n) {
    return typeof n == "number"
}, bs = function(n) {
    return typeof n == "object"
}, xl = function(n, r, i) {
    return n && n.progress(r ? 0 : 1) && i && n.pause()
}, go = function(n, r, i) {
    if (n.enabled) {
        var o = n._ctx ? n._ctx.add(function() {
            return r(n, i)
        }) : r(n, i);
        o && o.totalTime && (n.callbackAnimation = o)
    }
}, _o = Math.abs, l1 = "left", a1 = "top", nh = "right", rh = "bottom", Ds = "width", Is = "height", zl = "Right", Fl = "Left", Wl = "Top", Bl = "Bottom", Mt = "padding", Tr = "margin", zo = "Width", ih = "Height", At = "px", Cr = function(n) {
    return De.getComputedStyle(n.nodeType === Node.DOCUMENT_NODE ? n.scrollingElement : n)
}, Hw = function(n) {
    var r = Cr(n).position;
    n.style.position = r === "absolute" || r === "fixed" ? r : "relative"
}, pg = function(n, r) {
    for (var i in r)
        i in n || (n[i] = r[i]);
    return n
}, wi = function(n, r) {
    var i = r && Cr(n)[xd] !== "matrix(1, 0, 0, 1, 0, 0)" && ie.to(n, {
        x: 0,
        y: 0,
        xPercent: 0,
        yPercent: 0,
        rotation: 0,
        rotationX: 0,
        rotationY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0
    }).progress(1)
      , o = n.getBoundingClientRect ? n.getBoundingClientRect() : n.scrollingElement.getBoundingClientRect();
    return i && i.progress(0).kill(),
    o
}, Uu = function(n, r) {
    var i = r.d2;
    return n["offset" + i] || n["client" + i] || 0
}, u1 = function(n) {
    var r = [], i = n.labels, o = n.duration(), u;
    for (u in i)
        r.push(i[u] / o);
    return r
}, Vw = function(n) {
    return function(r) {
        return ie.utils.snap(u1(n), r)
    }
}, sh = function(n) {
    var r = ie.utils.snap(n)
      , i = Array.isArray(n) && n.slice(0).sort(function(o, u) {
        return o - u
    });
    return i ? function(o, u, c) {
        c === void 0 && (c = .001);
        var d;
        if (!u)
            return r(o);
        if (u > 0) {
            for (o -= c,
            d = 0; d < i.length; d++)
                if (i[d] >= o)
                    return i[d];
            return i[d - 1]
        } else
            for (d = i.length,
            o += c; d--; )
                if (i[d] <= o)
                    return i[d];
        return i[0]
    }
    : function(o, u, c) {
        c === void 0 && (c = .001);
        var d = r(o);
        return !u || Math.abs(d - o) < c || d - o < 0 == u < 0 ? d : r(u < 0 ? o - n : o + n)
    }
}, $w = function(n) {
    return function(r, i) {
        return sh(u1(n))(r, i.direction)
    }
}, cu = function(n, r, i, o) {
    return i.split(",").forEach(function(u) {
        return n(r, u, o)
    })
}, Yt = function(n, r, i, o, u) {
    return n.addEventListener(r, i, {
        passive: !o,
        capture: !!u
    })
}, $t = function(n, r, i, o) {
    return n.removeEventListener(r, i, !!o)
}, fu = function(n, r, i) {
    i = i && i.wheelHandler,
    i && (n(r, "wheel", i),
    n(r, "touchmove", i))
}, mg = {
    startColor: "green",
    endColor: "red",
    indent: 0,
    fontSize: "16px",
    fontWeight: "normal"
}, du = {
    toggleActions: "play",
    anticipatePin: 0
}, Hu = {
    top: 0,
    left: 0,
    center: .5,
    bottom: 1,
    right: 1
}, Pu = function(n, r) {
    if (nr(n)) {
        var i = n.indexOf("=")
          , o = ~i ? +(n.charAt(i - 1) + 1) * parseFloat(n.substr(i + 1)) : 0;
        ~i && (n.indexOf("%") > i && (o *= r / 100),
        n = n.substr(0, i - 1)),
        n = o + (n in Hu ? Hu[n] * r : ~n.indexOf("%") ? parseFloat(n) * r / 100 : parseFloat(n) || 0)
    }
    return n
}, hu = function(n, r, i, o, u, c, d, p) {
    var m = u.startColor
      , _ = u.endColor
      , y = u.fontSize
      , x = u.indent
      , w = u.fontWeight
      , S = Ge.createElement("div")
      , k = Fs(i) || rs(i, "pinType") === "fixed"
      , E = n.indexOf("scroller") !== -1
      , R = k ? Ve : i.tagName === "IFRAME" ? i.contentDocument.body : i
      , O = n.indexOf("start") !== -1
      , z = O ? m : _
      , j = "border-color:" + z + ";font-size:" + y + ";color:" + z + ";font-weight:" + w + ";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";
    return j += "position:" + ((E || p) && k ? "fixed;" : "absolute;"),
    (E || p || !k) && (j += (o === Dt ? nh : rh) + ":" + (c + parseFloat(x)) + "px;"),
    d && (j += "box-sizing:border-box;text-align:left;width:" + d.offsetWidth + "px;"),
    S._isStart = O,
    S.setAttribute("class", "gsap-marker-" + n + (r ? " marker-" + r : "")),
    S.style.cssText = j,
    S.innerText = r || r === 0 ? n + "-" + r : n,
    R.children[0] ? R.insertBefore(S, R.children[0]) : R.appendChild(S),
    S._offset = S["offset" + o.op.d2],
    Nu(S, 0, o, O),
    S
}, Nu = function(n, r, i, o) {
    var u = {
        display: "block"
    }
      , c = i[o ? "os2" : "p2"]
      , d = i[o ? "p2" : "os2"];
    n._isFlipped = o,
    u[i.a + "Percent"] = o ? -100 : 0,
    u[i.a] = o ? "1px" : 0,
    u["border" + c + zo] = 1,
    u["border" + d + zo] = 0,
    u[i.p] = r + "px",
    ie.set(n, u)
}, Le = [], Cd = {}, Zl, gg = function() {
    return fn() - Nr > 34 && (Zl || (Zl = requestAnimationFrame(ki)))
}, vo = function() {
    (!Tn || !Tn.isPressed || Tn.startX > Ve.clientWidth) && (Ie.cache++,
    Tn ? Zl || (Zl = requestAnimationFrame(ki)) : ki(),
    Nr || Bs("scrollStart"),
    Nr = fn())
}, Gf = function() {
    n1 = De.innerWidth,
    t1 = De.innerHeight
}, Ml = function(n) {
    Ie.cache++,
    (n === !0 || !cn && !e1 && !Ge.fullscreenElement && !Ge.webkitFullscreenElement && (!kd || n1 !== De.innerWidth || Math.abs(De.innerHeight - t1) > De.innerHeight * .25)) && Bu.restart(!0)
}, Ws = {}, Yw = [], c1 = function a() {
    return $t(de, "scrollEnd", a) || Rs(!0)
}, Bs = function(n) {
    return Ws[n] && Ws[n].map(function(r) {
        return r()
    }) || Yw
}, tr = [], f1 = function(n) {
    for (var r = 0; r < tr.length; r += 5)
        (!n || tr[r + 4] && tr[r + 4].query === n) && (tr[r].style.cssText = tr[r + 1],
        tr[r].getBBox && tr[r].setAttribute("transform", tr[r + 2] || ""),
        tr[r + 3].uncache = 1)
}, d1 = function() {
    return Ie.forEach(function(n) {
        return hn(n) && ++n.cacheID && (n.rec = n())
    })
}, oh = function(n, r) {
    var i;
    for (Cn = 0; Cn < Le.length; Cn++)
        i = Le[Cn],
        i && (!r || i._ctx === r) && (n ? i.kill(1) : i.revert(!0, !0));
    Il = !0,
    r && f1(r),
    r || Bs("revert")
}, h1 = function(n, r) {
    Ie.cache++,
    (r || !En) && Ie.forEach(function(i) {
        return hn(i) && i.cacheID++ && (i.rec = 0)
    }),
    nr(n) && (De.history.scrollRestoration = eh = n)
}, En, zs = 0, _g, Xw = function() {
    if (_g !== zs) {
        var n = _g = zs;
        requestAnimationFrame(function() {
            return n === zs && Rs(!0)
        })
    }
}, p1 = function() {
    Ve.appendChild(Ro),
    th = !Tn && Ro.offsetHeight || De.innerHeight,
    Ve.removeChild(Ro)
}, vg = function(n) {
    return Kl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(r) {
        return r.style.display = n ? "none" : "block"
    })
}, Rs = function(n, r) {
    if (ir = Ge.documentElement,
    Ve = Ge.body,
    Jd = [De, Ge, ir, Ve],
    Nr && !n && !Il) {
        Yt(de, "scrollEnd", c1);
        return
    }
    p1(),
    En = de.isRefreshing = !0,
    Il || d1();
    var i = Bs("refreshInit");
    J0 && de.sort(),
    r || oh(),
    Ie.forEach(function(o) {
        hn(o) && (o.smooth && (o.target.style.scrollBehavior = "auto"),
        o(0))
    }),
    Le.slice(0).forEach(function(o) {
        return o.refresh()
    }),
    Il = !1,
    Le.forEach(function(o) {
        if (o._subPinOffset && o.pin) {
            var u = o.vars.horizontal ? "offsetWidth" : "offsetHeight"
              , c = o.pin[u];
            o.revert(!0, 1),
            o.adjustPinSpacing(o.pin[u] - c),
            o.refresh()
        }
    }),
    Td = 1,
    vg(!0),
    Le.forEach(function(o) {
        var u = ii(o.scroller, o._dir)
          , c = o.vars.end === "max" || o._endClamp && o.end > u
          , d = o._startClamp && o.start >= u;
        (c || d) && o.setPositions(d ? u - 1 : o.start, c ? Math.max(d ? u : o.start + 1, u) : o.end, !0)
    }),
    vg(!1),
    Td = 0,
    i.forEach(function(o) {
        return o && o.render && o.render(-1)
    }),
    Ie.forEach(function(o) {
        hn(o) && (o.smooth && requestAnimationFrame(function() {
            return o.target.style.scrollBehavior = "smooth"
        }),
        o.rec && o(o.rec))
    }),
    h1(eh, 1),
    Bu.pause(),
    zs++,
    En = 2,
    ki(2),
    Le.forEach(function(o) {
        return hn(o.vars.onRefresh) && o.vars.onRefresh(o)
    }),
    En = de.isRefreshing = !1,
    Bs("refresh")
}, Ed = 0, bu = 1, Ul, ki = function(n) {
    if (n === 2 || !En && !Il) {
        de.isUpdating = !0,
        Ul && Ul.update(0);
        var r = Le.length
          , i = fn()
          , o = i - qf >= 50
          , u = r && Le[0].scroll();
        if (bu = Ed > u ? -1 : 1,
        En || (Ed = u),
        o && (Nr && !Ku && i - Nr > 200 && (Nr = 0,
        Bs("scrollEnd")),
        El = qf,
        qf = i),
        bu < 0) {
            for (Cn = r; Cn-- > 0; )
                Le[Cn] && Le[Cn].update(0, o);
            bu = 1
        } else
            for (Cn = 0; Cn < r; Cn++)
                Le[Cn] && Le[Cn].update(0, o);
        de.isUpdating = !1
    }
    Zl = 0
}, Pd = [l1, a1, rh, nh, Tr + Bl, Tr + zl, Tr + Wl, Tr + Fl, "display", "flexShrink", "float", "zIndex", "gridColumnStart", "gridColumnEnd", "gridRowStart", "gridRowEnd", "gridArea", "justifySelf", "alignSelf", "placeSelf", "order"], Mu = Pd.concat([Ds, Is, "boxSizing", "max" + zo, "max" + ih, "position", Tr, Mt, Mt + Wl, Mt + zl, Mt + Bl, Mt + Fl]), qw = function(n, r, i) {
    Lo(i);
    var o = n._gsap;
    if (o.spacerIsNative)
        Lo(o.spacerState);
    else if (n._gsap.swappedIn) {
        var u = r.parentNode;
        u && (u.insertBefore(n, r),
        u.removeChild(r))
    }
    n._gsap.swappedIn = !1
}, Qf = function(n, r, i, o) {
    if (!n._gsap.swappedIn) {
        for (var u = Pd.length, c = r.style, d = n.style, p; u--; )
            p = Pd[u],
            c[p] = i[p];
        c.position = i.position === "absolute" ? "absolute" : "relative",
        i.display === "inline" && (c.display = "inline-block"),
        d[rh] = d[nh] = "auto",
        c.flexBasis = i.flexBasis || "auto",
        c.overflow = "visible",
        c.boxSizing = "border-box",
        c[Ds] = Uu(n, Pn) + At,
        c[Is] = Uu(n, Dt) + At,
        c[Mt] = d[Tr] = d[a1] = d[l1] = "0",
        Lo(o),
        d[Ds] = d["max" + zo] = i[Ds],
        d[Is] = d["max" + ih] = i[Is],
        d[Mt] = i[Mt],
        n.parentNode !== r && (n.parentNode.insertBefore(r, n),
        r.appendChild(n)),
        n._gsap.swappedIn = !0
    }
}, Gw = /([A-Z])/g, Lo = function(n) {
    if (n) {
        var r = n.t.style, i = n.length, o = 0, u, c;
        for ((n.t._gsap || ie.core.getCache(n.t)).uncache = 1; o < i; o += 2)
            c = n[o + 1],
            u = n[o],
            c ? r[u] = c : r[u] && r.removeProperty(u.replace(Gw, "-$1").toLowerCase())
    }
}, pu = function(n) {
    for (var r = Mu.length, i = n.style, o = [], u = 0; u < r; u++)
        o.push(Mu[u], i[Mu[u]]);
    return o.t = n,
    o
}, Qw = function(n, r, i) {
    for (var o = [], u = n.length, c = i ? 8 : 0, d; c < u; c += 2)
        d = n[c],
        o.push(d, d in r ? r[d] : n[c + 1]);
    return o.t = n.t,
    o
}, Ru = {
    left: 0,
    top: 0
}, yg = function(n, r, i, o, u, c, d, p, m, _, y, x, w, S) {
    hn(n) && (n = n(p)),
    nr(n) && n.substr(0, 3) === "max" && (n = x + (n.charAt(4) === "=" ? Pu("0" + n.substr(3), i) : 0));
    var k = w ? w.time() : 0, E, R, O;
    if (w && w.seek(0),
    isNaN(n) || (n = +n),
    bl(n))
        w && (n = ie.utils.mapRange(w.scrollTrigger.start, w.scrollTrigger.end, 0, x, n)),
        d && Nu(d, i, o, !0);
    else {
        hn(r) && (r = r(p));
        var z = (n || "0").split(" "), j, F, H, D;
        O = Fn(r, p) || Ve,
        j = wi(O) || {},
        (!j || !j.left && !j.top) && Cr(O).display === "none" && (D = O.style.display,
        O.style.display = "block",
        j = wi(O),
        D ? O.style.display = D : O.style.removeProperty("display")),
        F = Pu(z[0], j[o.d]),
        H = Pu(z[1] || "0", i),
        n = j[o.p] - m[o.p] - _ + F + u - H,
        d && Nu(d, H, o, i - H < 20 || d._isStart && H > 20),
        i -= i - H
    }
    if (S && (p[S] = n || -.001,
    n < 0 && (n = 0)),
    c) {
        var X = n + i
          , V = c._isStart;
        E = "scroll" + o.d2,
        Nu(c, X, o, V && X > 20 || !V && (y ? Math.max(Ve[E], ir[E]) : c.parentNode[E]) <= X + 1),
        y && (m = wi(d),
        y && (c.style[o.op.p] = m[o.op.p] - o.op.m - c._offset + At))
    }
    return w && O && (E = wi(O),
    w.seek(x),
    R = wi(O),
    w._caScrollDist = E[o.p] - R[o.p],
    n = n / w._caScrollDist * x),
    w && w.seek(k),
    w ? n : Math.round(n)
}, Kw = /(webkit|moz|length|cssText|inset)/i, wg = function(n, r, i, o) {
    if (n.parentNode !== r) {
        var u = n.style, c, d;
        if (r === Ve) {
            n._stOrig = u.cssText,
            d = Cr(n);
            for (c in d)
                !+c && !Kw.test(c) && d[c] && typeof u[c] == "string" && c !== "0" && (u[c] = d[c]);
            u.top = i,
            u.left = o
        } else
            u.cssText = n._stOrig;
        ie.core.getCache(n).uncache = 1,
        r.appendChild(n)
    }
}, m1 = function(n, r, i) {
    var o = r
      , u = o;
    return function(c) {
        var d = Math.round(n());
        return d !== o && d !== u && Math.abs(d - o) > 3 && Math.abs(d - u) > 3 && (c = d,
        i && i()),
        u = o,
        o = Math.round(c),
        o
    }
}, mu = function(n, r, i) {
    var o = {};
    o[r.p] = "+=" + i,
    ie.set(n, o)
}, xg = function(n, r) {
    var i = ls(n, r)
      , o = "_scroll" + r.p2
      , u = function c(d, p, m, _, y) {
        var x = c.tween
          , w = p.onComplete
          , S = {};
        m = m || i();
        var k = m1(i, m, function() {
            x.kill(),
            c.tween = 0
        });
        return y = _ && y || 0,
        _ = _ || d - m,
        x && x.kill(),
        p[o] = d,
        p.inherit = !1,
        p.modifiers = S,
        S[o] = function() {
            return k(m + _ * x.ratio + y * x.ratio * x.ratio)
        }
        ,
        p.onUpdate = function() {
            Ie.cache++,
            c.tween && ki()
        }
        ,
        p.onComplete = function() {
            c.tween = 0,
            w && w.call(x)
        }
        ,
        x = c.tween = ie.to(n, p),
        x
    };
    return n[o] = i,
    i.wheelHandler = function() {
        return u.tween && u.tween.kill() && (u.tween = 0)
    }
    ,
    Yt(n, "wheel", i.wheelHandler),
    de.isTouch && Yt(n, "touchmove", i.wheelHandler),
    u
}, de = (function() {
    function a(r, i) {
        wo || a.register(ie) || console.warn("Please gsap.registerPlugin(ScrollTrigger)"),
        Sd(this),
        this.init(r, i)
    }
    var n = a.prototype;
    return n.init = function(i, o) {
        if (this.progress = this.start = 0,
        this.vars && this.kill(!0, !0),
        !Pl) {
            this.update = this.refresh = this.kill = ei;
            return
        }
        i = pg(nr(i) || bl(i) || i.nodeType ? {
            trigger: i
        } : i, du);
        var u = i, c = u.onUpdate, d = u.toggleClass, p = u.id, m = u.onToggle, _ = u.onRefresh, y = u.scrub, x = u.trigger, w = u.pin, S = u.pinSpacing, k = u.invalidateOnRefresh, E = u.anticipatePin, R = u.onScrubComplete, O = u.onSnapComplete, z = u.once, j = u.snap, F = u.pinReparent, H = u.pinSpacer, D = u.containerAnimation, X = u.fastScrollEnd, V = u.preventOverlaps, B = i.horizontal || i.containerAnimation && i.horizontal !== !1 ? Pn : Dt, ke = !y && y !== 0, Q = Fn(i.scroller || De), Se = ie.core.getCache(Q), ce = Fs(Q), Pe = ("pinType" in i ? i.pinType : rs(Q, "pinType") || ce && "fixed") === "fixed", _e = [i.onEnter, i.onLeave, i.onEnterBack, i.onLeaveBack], ee = ke && i.toggleActions.split(" "), U = "markers" in i ? i.markers : du.markers, K = ce ? 0 : parseFloat(Cr(Q)["border" + B.p2 + zo]) || 0, C = this, N = i.onRefreshInit && function() {
            return i.onRefreshInit(C)
        }
        , W = Bw(Q, ce, B), ge = Uw(Q, ce), ae = 0, ve = 0, ye = 0, Te = ls(Q, B), Ne, be, gt, Et, It, je, tt, Gt, tn, I, nn, Yn, Nn, $e, Xn, br, Hr, wt, Mr, nt, rn, mn, gn, Rr, _t, us, dr, Ci, Vr, hr, Lr, Me, jr, zt, Ft, bn, $r, ai, pr;
        if (C._startClamp = C._endClamp = !1,
        C._dir = B,
        E *= 45,
        C.scroller = Q,
        C.scroll = D ? D.time.bind(D) : Te,
        Et = Te(),
        C.vars = i,
        o = o || i.animation,
        "refreshPriority" in i && (J0 = 1,
        i.refreshPriority === -9999 && (Ul = C)),
        Se.tweenScroll = Se.tweenScroll || {
            top: xg(Q, Dt),
            left: xg(Q, Pn)
        },
        C.tweenTo = Ne = Se.tweenScroll[B.p],
        C.scrubDuration = function(Z) {
            jr = bl(Z) && Z,
            jr ? Me ? Me.duration(Z) : Me = ie.to(o, {
                ease: "expo",
                totalProgress: "+=0",
                inherit: !1,
                duration: jr,
                paused: !0,
                onComplete: function() {
                    return R && R(C)
                }
            }) : (Me && Me.progress(1).kill(),
            Me = 0)
        }
        ,
        o && (o.vars.lazy = !1,
        o._initted && !C.isReverted || o.vars.immediateRender !== !1 && i.immediateRender !== !1 && o.duration() && o.render(0, !0, !0),
        C.animation = o.pause(),
        o.scrollTrigger = C,
        C.scrubDuration(y),
        hr = 0,
        p || (p = o.vars.id)),
        j && ((!bs(j) || j.push) && (j = {
            snapTo: j
        }),
        "scrollBehavior" in Ve.style && ie.set(ce ? [Ve, ir] : Q, {
            scrollBehavior: "auto"
        }),
        Ie.forEach(function(Z) {
            return hn(Z) && Z.target === (ce ? Ge.scrollingElement || ir : Q) && (Z.smooth = !1)
        }),
        gt = hn(j.snapTo) ? j.snapTo : j.snapTo === "labels" ? Vw(o) : j.snapTo === "labelsDirectional" ? $w(o) : j.directional !== !1 ? function(Z, we) {
            return sh(j.snapTo)(Z, fn() - ve < 500 ? 0 : we.direction)
        }
        : ie.utils.snap(j.snapTo),
        zt = j.duration || {
            min: .1,
            max: 2
        },
        zt = bs(zt) ? Dl(zt.min, zt.max) : Dl(zt, zt),
        Ft = ie.delayedCall(j.delay || jr / 2 || .1, function() {
            var Z = Te()
              , we = fn() - ve < 500
              , fe = Ne.tween;
            if ((we || Math.abs(C.getVelocity()) < 10) && !fe && !Ku && ae !== Z) {
                var xe = (Z - je) / $e, ut = o && !ke ? o.totalProgress() : xe, Re = we ? 0 : (ut - Lr) / (fn() - El) * 1e3 || 0, rt = ie.utils.clamp(-xe, 1 - xe, _o(Re / 2) * Re / .185), Wt = xe + (j.inertia === !1 ? 0 : rt), ot, Ze, Fe = j, Mn = Fe.onStart, Je = Fe.onInterrupt, _n = Fe.onComplete;
                if (ot = gt(Wt, C),
                bl(ot) || (ot = Wt),
                Ze = Math.max(0, Math.round(je + ot * $e)),
                Z <= tt && Z >= je && Ze !== Z) {
                    if (fe && !fe._initted && fe.data <= _o(Ze - Z))
                        return;
                    j.inertia === !1 && (rt = ot - xe),
                    Ne(Ze, {
                        duration: zt(_o(Math.max(_o(Wt - ut), _o(ot - ut)) * .185 / Re / .05 || 0)),
                        ease: j.ease || "power3",
                        data: _o(Ze - Z),
                        onInterrupt: function() {
                            return Ft.restart(!0) && Je && go(C, Je)
                        },
                        onComplete: function() {
                            C.update(),
                            ae = Te(),
                            o && !ke && (Me ? Me.resetTo("totalProgress", ot, o._tTime / o._tDur) : o.progress(ot)),
                            hr = Lr = o && !ke ? o.totalProgress() : C.progress,
                            O && O(C),
                            _n && go(C, _n)
                        }
                    }, Z, rt * $e, Ze - Z - rt * $e),
                    Mn && go(C, Mn, Ne.tween)
                }
            } else
                C.isActive && ae !== Z && Ft.restart(!0)
        }).pause()),
        p && (Cd[p] = C),
        x = C.trigger = Fn(x || w !== !0 && w),
        pr = x && x._gsap && x._gsap.stRevert,
        pr && (pr = pr(C)),
        w = w === !0 ? x : Fn(w),
        nr(d) && (d = {
            targets: x,
            className: d
        }),
        w && (S === !1 || S === Tr || (S = !S && w.parentNode && w.parentNode.style && Cr(w.parentNode).display === "flex" ? !1 : Mt),
        C.pin = w,
        be = ie.core.getCache(w),
        be.spacer ? Xn = be.pinState : (H && (H = Fn(H),
        H && !H.nodeType && (H = H.current || H.nativeElement),
        be.spacerIsNative = !!H,
        H && (be.spacerState = pu(H))),
        be.spacer = wt = H || Ge.createElement("div"),
        wt.classList.add("pin-spacer"),
        p && wt.classList.add("pin-spacer-" + p),
        be.pinState = Xn = pu(w)),
        i.force3D !== !1 && ie.set(w, {
            force3D: !0
        }),
        C.spacer = wt = be.spacer,
        Vr = Cr(w),
        Rr = Vr[S + B.os2],
        nt = ie.getProperty(w),
        rn = ie.quickSetter(w, B.a, At),
        Qf(w, wt, Vr),
        Hr = pu(w)),
        U) {
            Yn = bs(U) ? pg(U, mg) : mg,
            I = hu("scroller-start", p, Q, B, Yn, 0),
            nn = hu("scroller-end", p, Q, B, Yn, 0, I),
            Mr = I["offset" + B.op.d2];
            var Ei = Fn(rs(Q, "content") || Q);
            Gt = this.markerStart = hu("start", p, Ei, B, Yn, Mr, 0, D),
            tn = this.markerEnd = hu("end", p, Ei, B, Yn, Mr, 0, D),
            D && (ai = ie.quickSetter([Gt, tn], B.a, At)),
            !Pe && !(si.length && rs(Q, "fixedMarkers") === !0) && (Hw(ce ? Ve : Q),
            ie.set([I, nn], {
                force3D: !0
            }),
            us = ie.quickSetter(I, B.a, At),
            Ci = ie.quickSetter(nn, B.a, At))
        }
        if (D) {
            var Ee = D.vars.onUpdate
              , he = D.vars.onUpdateParams;
            D.eventCallback("onUpdate", function() {
                C.update(0, 0, 1),
                Ee && Ee.apply(D, he || [])
            })
        }
        if (C.previous = function() {
            return Le[Le.indexOf(C) - 1]
        }
        ,
        C.next = function() {
            return Le[Le.indexOf(C) + 1]
        }
        ,
        C.revert = function(Z, we) {
            if (!we)
                return C.kill(!0);
            var fe = Z !== !1 || !C.enabled
              , xe = cn;
            fe !== C.isReverted && (fe && (bn = Math.max(Te(), C.scroll.rec || 0),
            ye = C.progress,
            $r = o && o.progress()),
            Gt && [Gt, tn, I, nn].forEach(function(ut) {
                return ut.style.display = fe ? "none" : "block"
            }),
            fe && (cn = C,
            C.update(fe)),
            w && (!F || !C.isActive) && (fe ? qw(w, wt, Xn) : Qf(w, wt, Cr(w), _t)),
            fe || C.update(fe),
            cn = xe,
            C.isReverted = fe)
        }
        ,
        C.refresh = function(Z, we, fe, xe) {
            if (!((cn || !C.enabled) && !we)) {
                if (w && Z && Nr) {
                    Yt(a, "scrollEnd", c1);
                    return
                }
                !En && N && N(C),
                cn = C,
                Ne.tween && !fe && (Ne.tween.kill(),
                Ne.tween = 0),
                Me && Me.pause(),
                k && o && (o.revert({
                    kill: !1
                }).invalidate(),
                o.getChildren ? o.getChildren(!0, !0, !1).forEach(function(Xr) {
                    return Xr.vars.immediateRender && Xr.render(0, !0, !0)
                }) : o.vars.immediateRender && o.render(0, !0, !0)),
                C.isReverted || C.revert(!0, !0),
                C._subPinOffset = !1;
                var ut = W(), Re = ge(), rt = D ? D.duration() : ii(Q, B), Wt = $e <= .01 || !$e, ot = 0, Ze = xe || 0, Fe = bs(fe) ? fe.end : i.end, Mn = i.endTrigger || x, Je = bs(fe) ? fe.start : i.start || (i.start === 0 || !x ? 0 : w ? "0 0" : "0 100%"), _n = C.pinnedContainer = i.pinnedContainer && Fn(i.pinnedContainer, C), qn = x && Math.max(0, Le.indexOf(C)) || 0, Pt = qn, Nt, Lt, ui, Hs, Oe, xt, Rn, Vs, cs, fs, Gn, Yr, vn;
                for (U && bs(fe) && (Yr = ie.getProperty(I, B.p),
                vn = ie.getProperty(nn, B.p)); Pt-- > 0; )
                    xt = Le[Pt],
                    xt.end || xt.refresh(0, 1) || (cn = C),
                    Rn = xt.pin,
                    Rn && (Rn === x || Rn === w || Rn === _n) && !xt.isReverted && (fs || (fs = []),
                    fs.unshift(xt),
                    xt.revert(!0, !0)),
                    xt !== Le[Pt] && (qn--,
                    Pt--);
                for (hn(Je) && (Je = Je(C)),
                Je = cg(Je, "start", C),
                je = yg(Je, x, ut, B, Te(), Gt, I, C, Re, K, Pe, rt, D, C._startClamp && "_startClamp") || (w ? -.001 : 0),
                hn(Fe) && (Fe = Fe(C)),
                nr(Fe) && !Fe.indexOf("+=") && (~Fe.indexOf(" ") ? Fe = (nr(Je) ? Je.split(" ")[0] : "") + Fe : (ot = Pu(Fe.substr(2), ut),
                Fe = nr(Je) ? Je : (D ? ie.utils.mapRange(0, D.duration(), D.scrollTrigger.start, D.scrollTrigger.end, je) : je) + ot,
                Mn = x)),
                Fe = cg(Fe, "end", C),
                tt = Math.max(je, yg(Fe || (Mn ? "100% 0" : rt), Mn, ut, B, Te() + ot, tn, nn, C, Re, K, Pe, rt, D, C._endClamp && "_endClamp")) || -.001,
                ot = 0,
                Pt = qn; Pt--; )
                    xt = Le[Pt] || {},
                    Rn = xt.pin,
                    Rn && xt.start - xt._pinPush <= je && !D && xt.end > 0 && (Nt = xt.end - (C._startClamp ? Math.max(0, xt.start) : xt.start),
                    (Rn === x && xt.start - xt._pinPush < je || Rn === _n) && isNaN(Je) && (ot += Nt * (1 - xt.progress)),
                    Rn === w && (Ze += Nt));
                if (je += ot,
                tt += ot,
                C._startClamp && (C._startClamp += ot),
                C._endClamp && !En && (C._endClamp = tt || -.001,
                tt = Math.min(tt, ii(Q, B))),
                $e = tt - je || (je -= .01) && .001,
                Wt && (ye = ie.utils.clamp(0, 1, ie.utils.normalize(je, tt, bn))),
                C._pinPush = Ze,
                Gt && ot && (Nt = {},
                Nt[B.a] = "+=" + ot,
                _n && (Nt[B.p] = "-=" + Te()),
                ie.set([Gt, tn], Nt)),
                w && !(Td && C.end >= ii(Q, B)))
                    Nt = Cr(w),
                    Hs = B === Dt,
                    ui = Te(),
                    mn = parseFloat(nt(B.a)) + Ze,
                    !rt && tt > 1 && (Gn = (ce ? Ge.scrollingElement || ir : Q).style,
                    Gn = {
                        style: Gn,
                        value: Gn["overflow" + B.a.toUpperCase()]
                    },
                    ce && Cr(Ve)["overflow" + B.a.toUpperCase()] !== "scroll" && (Gn.style["overflow" + B.a.toUpperCase()] = "scroll")),
                    Qf(w, wt, Nt),
                    Hr = pu(w),
                    Lt = wi(w, !0),
                    Vs = Pe && ls(Q, Hs ? Pn : Dt)(),
                    S ? (_t = [S + B.os2, $e + Ze + At],
                    _t.t = wt,
                    Pt = S === Mt ? Uu(w, B) + $e + Ze : 0,
                    Pt && (_t.push(B.d, Pt + At),
                    wt.style.flexBasis !== "auto" && (wt.style.flexBasis = Pt + At)),
                    Lo(_t),
                    _n && Le.forEach(function(Xr) {
                        Xr.pin === _n && Xr.vars.pinSpacing !== !1 && (Xr._subPinOffset = !0)
                    }),
                    Pe && Te(bn)) : (Pt = Uu(w, B),
                    Pt && wt.style.flexBasis !== "auto" && (wt.style.flexBasis = Pt + At)),
                    Pe && (Oe = {
                        top: Lt.top + (Hs ? ui - je : Vs) + At,
                        left: Lt.left + (Hs ? Vs : ui - je) + At,
                        boxSizing: "border-box",
                        position: "fixed"
                    },
                    Oe[Ds] = Oe["max" + zo] = Math.ceil(Lt.width) + At,
                    Oe[Is] = Oe["max" + ih] = Math.ceil(Lt.height) + At,
                    Oe[Tr] = Oe[Tr + Wl] = Oe[Tr + zl] = Oe[Tr + Bl] = Oe[Tr + Fl] = "0",
                    Oe[Mt] = Nt[Mt],
                    Oe[Mt + Wl] = Nt[Mt + Wl],
                    Oe[Mt + zl] = Nt[Mt + zl],
                    Oe[Mt + Bl] = Nt[Mt + Bl],
                    Oe[Mt + Fl] = Nt[Mt + Fl],
                    br = Qw(Xn, Oe, F),
                    En && Te(0)),
                    o ? (cs = o._initted,
                    Yf(1),
                    o.render(o.duration(), !0, !0),
                    gn = nt(B.a) - mn + $e + Ze,
                    dr = Math.abs($e - gn) > 1,
                    Pe && dr && br.splice(br.length - 2, 2),
                    o.render(0, !0, !0),
                    cs || o.invalidate(!0),
                    o.parent || o.totalTime(o.totalTime()),
                    Yf(0)) : gn = $e,
                    Gn && (Gn.value ? Gn.style["overflow" + B.a.toUpperCase()] = Gn.value : Gn.style.removeProperty("overflow-" + B.a));
                else if (x && Te() && !D)
                    for (Lt = x.parentNode; Lt && Lt !== Ve; )
                        Lt._pinOffset && (je -= Lt._pinOffset,
                        tt -= Lt._pinOffset),
                        Lt = Lt.parentNode;
                fs && fs.forEach(function(Xr) {
                    return Xr.revert(!1, !0)
                }),
                C.start = je,
                C.end = tt,
                Et = It = En ? bn : Te(),
                !D && !En && (Et < bn && Te(bn),
                C.scroll.rec = 0),
                C.revert(!1, !0),
                ve = fn(),
                Ft && (ae = -1,
                Ft.restart(!0)),
                cn = 0,
                o && ke && (o._initted || $r) && o.progress() !== $r && o.progress($r || 0, !0).render(o.time(), !0, !0),
                (Wt || ye !== C.progress || D || k || o && !o._initted) && (o && !ke && (o._initted || ye || o.vars.immediateRender !== !1) && o.totalProgress(D && je < -.001 && !ye ? ie.utils.normalize(je, tt, 0) : ye, !0),
                C.progress = Wt || (Et - je) / $e === ye ? 0 : ye),
                w && S && (wt._pinOffset = Math.round(C.progress * gn)),
                Me && Me.invalidate(),
                isNaN(Yr) || (Yr -= ie.getProperty(I, B.p),
                vn -= ie.getProperty(nn, B.p),
                mu(I, B, Yr),
                mu(Gt, B, Yr - (xe || 0)),
                mu(nn, B, vn),
                mu(tn, B, vn - (xe || 0))),
                Wt && !En && C.update(),
                _ && !En && !Nn && (Nn = !0,
                _(C),
                Nn = !1)
            }
        }
        ,
        C.getVelocity = function() {
            return (Te() - It) / (fn() - El) * 1e3 || 0
        }
        ,
        C.endAnimation = function() {
            xl(C.callbackAnimation),
            o && (Me ? Me.progress(1) : o.paused() ? ke || xl(o, C.direction < 0, 1) : xl(o, o.reversed()))
        }
        ,
        C.labelToScroll = function(Z) {
            return o && o.labels && (je || C.refresh() || je) + o.labels[Z] / o.duration() * $e || 0
        }
        ,
        C.getTrailing = function(Z) {
            var we = Le.indexOf(C)
              , fe = C.direction > 0 ? Le.slice(0, we).reverse() : Le.slice(we + 1);
            return (nr(Z) ? fe.filter(function(xe) {
                return xe.vars.preventOverlaps === Z
            }) : fe).filter(function(xe) {
                return C.direction > 0 ? xe.end <= je : xe.start >= tt
            })
        }
        ,
        C.update = function(Z, we, fe) {
            if (!(D && !fe && !Z)) {
                var xe = En === !0 ? bn : C.scroll(), ut = Z ? 0 : (xe - je) / $e, Re = ut < 0 ? 0 : ut > 1 ? 1 : ut || 0, rt = C.progress, Wt, ot, Ze, Fe, Mn, Je, _n, qn;
                if (we && (It = Et,
                Et = D ? Te() : xe,
                j && (Lr = hr,
                hr = o && !ke ? o.totalProgress() : Re)),
                E && w && !cn && !au && Nr && (!Re && je < xe + (xe - It) / (fn() - El) * E ? Re = 1e-4 : Re === 1 && tt > xe + (xe - It) / (fn() - El) * E && (Re = .9999)),
                Re !== rt && C.enabled) {
                    if (Wt = C.isActive = !!Re && Re < 1,
                    ot = !!rt && rt < 1,
                    Je = Wt !== ot,
                    Mn = Je || !!Re != !!rt,
                    C.direction = Re > rt ? 1 : -1,
                    C.progress = Re,
                    Mn && !cn && (Ze = Re && !rt ? 0 : Re === 1 ? 1 : rt === 1 ? 2 : 3,
                    ke && (Fe = !Je && ee[Ze + 1] !== "none" && ee[Ze + 1] || ee[Ze],
                    qn = o && (Fe === "complete" || Fe === "reset" || Fe in o))),
                    V && (Je || qn) && (qn || y || !o) && (hn(V) ? V(C) : C.getTrailing(V).forEach(function(ui) {
                        return ui.endAnimation()
                    })),
                    ke || (Me && !cn && !au ? (Me._dp._time - Me._start !== Me._time && Me.render(Me._dp._time - Me._start),
                    Me.resetTo ? Me.resetTo("totalProgress", Re, o._tTime / o._tDur) : (Me.vars.totalProgress = Re,
                    Me.invalidate().restart())) : o && o.totalProgress(Re, !!(cn && (ve || Z)))),
                    w) {
                        if (Z && S && (wt.style[S + B.os2] = Rr),
                        !Pe)
                            rn(Nl(mn + gn * Re));
                        else if (Mn) {
                            if (_n = !Z && Re > rt && tt + 1 > xe && xe + 1 >= ii(Q, B),
                            F)
                                if (!Z && (Wt || _n)) {
                                    var Pt = wi(w, !0)
                                      , Nt = xe - je;
                                    wg(w, Ve, Pt.top + (B === Dt ? Nt : 0) + At, Pt.left + (B === Dt ? 0 : Nt) + At)
                                } else
                                    wg(w, wt);
                            Lo(Wt || _n ? br : Hr),
                            dr && Re < 1 && Wt || rn(mn + (Re === 1 && !_n ? gn : 0))
                        }
                    }
                    j && !Ne.tween && !cn && !au && Ft.restart(!0),
                    d && (Je || z && Re && (Re < 1 || !Xf)) && Kl(d.targets).forEach(function(ui) {
                        return ui.classList[Wt || z ? "add" : "remove"](d.className)
                    }),
                    c && !ke && !Z && c(C),
                    Mn && !cn ? (ke && (qn && (Fe === "complete" ? o.pause().totalProgress(1) : Fe === "reset" ? o.restart(!0).pause() : Fe === "restart" ? o.restart(!0) : o[Fe]()),
                    c && c(C)),
                    (Je || !Xf) && (m && Je && go(C, m),
                    _e[Ze] && go(C, _e[Ze]),
                    z && (Re === 1 ? C.kill(!1, 1) : _e[Ze] = 0),
                    Je || (Ze = Re === 1 ? 1 : 3,
                    _e[Ze] && go(C, _e[Ze]))),
                    X && !Wt && Math.abs(C.getVelocity()) > (bl(X) ? X : 2500) && (xl(C.callbackAnimation),
                    Me ? Me.progress(1) : xl(o, Fe === "reverse" ? 1 : !Re, 1))) : ke && c && !cn && c(C)
                }
                if (Ci) {
                    var Lt = D ? xe / D.duration() * (D._caScrollDist || 0) : xe;
                    us(Lt + (I._isFlipped ? 1 : 0)),
                    Ci(Lt)
                }
                ai && ai(-xe / D.duration() * (D._caScrollDist || 0))
            }
        }
        ,
        C.enable = function(Z, we) {
            C.enabled || (C.enabled = !0,
            Yt(Q, "resize", Ml),
            ce || Yt(Q, "scroll", vo),
            N && Yt(a, "refreshInit", N),
            Z !== !1 && (C.progress = ye = 0,
            Et = It = ae = Te()),
            we !== !1 && C.refresh())
        }
        ,
        C.getTween = function(Z) {
            return Z && Ne ? Ne.tween : Me
        }
        ,
        C.setPositions = function(Z, we, fe, xe) {
            if (D) {
                var ut = D.scrollTrigger
                  , Re = D.duration()
                  , rt = ut.end - ut.start;
                Z = ut.start + rt * Z / Re,
                we = ut.start + rt * we / Re
            }
            C.refresh(!1, !1, {
                start: fg(Z, fe && !!C._startClamp),
                end: fg(we, fe && !!C._endClamp)
            }, xe),
            C.update()
        }
        ,
        C.adjustPinSpacing = function(Z) {
            if (_t && Z) {
                var we = _t.indexOf(B.d) + 1;
                _t[we] = parseFloat(_t[we]) + Z + At,
                _t[1] = parseFloat(_t[1]) + Z + At,
                Lo(_t)
            }
        }
        ,
        C.disable = function(Z, we) {
            if (Z !== !1 && C.revert(!0, !0),
            C.enabled && (C.enabled = C.isActive = !1,
            we || Me && Me.pause(),
            bn = 0,
            be && (be.uncache = 1),
            N && $t(a, "refreshInit", N),
            Ft && (Ft.pause(),
            Ne.tween && Ne.tween.kill() && (Ne.tween = 0)),
            !ce)) {
                for (var fe = Le.length; fe--; )
                    if (Le[fe].scroller === Q && Le[fe] !== C)
                        return;
                $t(Q, "resize", Ml),
                ce || $t(Q, "scroll", vo)
            }
        }
        ,
        C.kill = function(Z, we) {
            C.disable(Z, we),
            Me && !we && Me.kill(),
            p && delete Cd[p];
            var fe = Le.indexOf(C);
            fe >= 0 && Le.splice(fe, 1),
            fe === Cn && bu > 0 && Cn--,
            fe = 0,
            Le.forEach(function(xe) {
                return xe.scroller === C.scroller && (fe = 1)
            }),
            fe || En || (C.scroll.rec = 0),
            o && (o.scrollTrigger = null,
            Z && o.revert({
                kill: !1
            }),
            we || o.kill()),
            Gt && [Gt, tn, I, nn].forEach(function(xe) {
                return xe.parentNode && xe.parentNode.removeChild(xe)
            }),
            Ul === C && (Ul = 0),
            w && (be && (be.uncache = 1),
            fe = 0,
            Le.forEach(function(xe) {
                return xe.pin === w && fe++
            }),
            fe || (be.spacer = 0)),
            i.onKill && i.onKill(C)
        }
        ,
        Le.push(C),
        C.enable(!1, !1),
        pr && pr(C),
        o && o.add && !$e) {
            var ze = C.update;
            C.update = function() {
                C.update = ze,
                Ie.cache++,
                je || tt || C.refresh()
            }
            ,
            ie.delayedCall(.01, C.update),
            $e = .01,
            je = tt = 0
        } else
            C.refresh();
        w && Xw()
    }
    ,
    a.register = function(i) {
        return wo || (ie = i || i1(),
        r1() && window.document && a.enable(),
        wo = Pl),
        wo
    }
    ,
    a.defaults = function(i) {
        if (i)
            for (var o in i)
                du[o] = i[o];
        return du
    }
    ,
    a.disable = function(i, o) {
        Pl = 0,
        Le.forEach(function(c) {
            return c[o ? "kill" : "disable"](i)
        }),
        $t(De, "wheel", vo),
        $t(Ge, "scroll", vo),
        clearInterval(lu),
        $t(Ge, "touchcancel", ei),
        $t(Ve, "touchstart", ei),
        cu($t, Ge, "pointerdown,touchstart,mousedown", dg),
        cu($t, Ge, "pointerup,touchend,mouseup", hg),
        Bu.kill(),
        uu($t);
        for (var u = 0; u < Ie.length; u += 3)
            fu($t, Ie[u], Ie[u + 1]),
            fu($t, Ie[u], Ie[u + 2])
    }
    ,
    a.enable = function() {
        if (De = window,
        Ge = document,
        ir = Ge.documentElement,
        Ve = Ge.body,
        ie) {
            if (Kl = ie.utils.toArray,
            Dl = ie.utils.clamp,
            Sd = ie.core.context || ei,
            Yf = ie.core.suppressOverwrites || ei,
            eh = De.history.scrollRestoration || "auto",
            Ed = De.pageYOffset || 0,
            ie.core.globals("ScrollTrigger", a),
            Ve) {
                Pl = 1,
                Ro = document.createElement("div"),
                Ro.style.height = "100vh",
                Ro.style.position = "absolute",
                p1(),
                Ww(),
                Ct.register(ie),
                a.isTouch = Ct.isTouch,
                qi = Ct.isTouch && /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),
                kd = Ct.isTouch === 1,
                Yt(De, "wheel", vo),
                Jd = [De, Ge, ir, Ve],
                ie.matchMedia ? (a.matchMedia = function(_) {
                    var y = ie.matchMedia(), x;
                    for (x in _)
                        y.add(x, _[x]);
                    return y
                }
                ,
                ie.addEventListener("matchMediaInit", function() {
                    d1(),
                    oh()
                }),
                ie.addEventListener("matchMediaRevert", function() {
                    return f1()
                }),
                ie.addEventListener("matchMedia", function() {
                    Rs(0, 1),
                    Bs("matchMedia")
                }),
                ie.matchMedia().add("(orientation: portrait)", function() {
                    return Gf(),
                    Gf
                })) : console.warn("Requires GSAP 3.11.0 or later"),
                Gf(),
                Yt(Ge, "scroll", vo);
                var i = Ve.hasAttribute("style"), o = Ve.style, u = o.borderTopStyle, c = ie.core.Animation.prototype, d, p;
                for (c.revert || Object.defineProperty(c, "revert", {
                    value: function() {
                        return this.time(-.01, !0)
                    }
                }),
                o.borderTopStyle = "solid",
                d = wi(Ve),
                Dt.m = Math.round(d.top + Dt.sc()) || 0,
                Pn.m = Math.round(d.left + Pn.sc()) || 0,
                u ? o.borderTopStyle = u : o.removeProperty("border-top-style"),
                i || (Ve.setAttribute("style", ""),
                Ve.removeAttribute("style")),
                lu = setInterval(gg, 250),
                ie.delayedCall(.5, function() {
                    return au = 0
                }),
                Yt(Ge, "touchcancel", ei),
                Yt(Ve, "touchstart", ei),
                cu(Yt, Ge, "pointerdown,touchstart,mousedown", dg),
                cu(Yt, Ge, "pointerup,touchend,mouseup", hg),
                xd = ie.utils.checkPrefix("transform"),
                Mu.push(xd),
                wo = fn(),
                Bu = ie.delayedCall(.2, Rs).pause(),
                xo = [Ge, "visibilitychange", function() {
                    var _ = De.innerWidth
                      , y = De.innerHeight;
                    Ge.hidden ? (ag = _,
                    ug = y) : (ag !== _ || ug !== y) && Ml()
                }
                , Ge, "DOMContentLoaded", Rs, De, "load", Rs, De, "resize", Ml],
                uu(Yt),
                Le.forEach(function(_) {
                    return _.enable(0, 1)
                }),
                p = 0; p < Ie.length; p += 3)
                    fu($t, Ie[p], Ie[p + 1]),
                    fu($t, Ie[p], Ie[p + 2])
            } else if (Ge) {
                var m = function _() {
                    a.enable(),
                    Ge.removeEventListener("DOMContentLoaded", _)
                };
                Ge.addEventListener("DOMContentLoaded", m)
            }
        }
    }
    ,
    a.config = function(i) {
        "limitCallbacks" in i && (Xf = !!i.limitCallbacks);
        var o = i.syncInterval;
        o && clearInterval(lu) || (lu = o) && setInterval(gg, o),
        "ignoreMobileResize" in i && (kd = a.isTouch === 1 && i.ignoreMobileResize),
        "autoRefreshEvents" in i && (uu($t) || uu(Yt, i.autoRefreshEvents || "none"),
        e1 = (i.autoRefreshEvents + "").indexOf("resize") === -1)
    }
    ,
    a.scrollerProxy = function(i, o) {
        var u = Fn(i)
          , c = Ie.indexOf(u)
          , d = Fs(u);
        ~c && Ie.splice(c, d ? 6 : 2),
        o && (d ? si.unshift(De, o, Ve, o, ir, o) : si.unshift(u, o))
    }
    ,
    a.clearMatchMedia = function(i) {
        Le.forEach(function(o) {
            return o._ctx && o._ctx.query === i && o._ctx.kill(!0, !0)
        })
    }
    ,
    a.isInViewport = function(i, o, u) {
        var c = (nr(i) ? Fn(i) : i).getBoundingClientRect()
          , d = c[u ? Ds : Is] * o || 0;
        return u ? c.right - d > 0 && c.left + d < De.innerWidth : c.bottom - d > 0 && c.top + d < De.innerHeight
    }
    ,
    a.positionInViewport = function(i, o, u) {
        nr(i) && (i = Fn(i));
        var c = i.getBoundingClientRect()
          , d = c[u ? Ds : Is]
          , p = o == null ? d / 2 : o in Hu ? Hu[o] * d : ~o.indexOf("%") ? parseFloat(o) * d / 100 : parseFloat(o) || 0;
        return u ? (c.left + p) / De.innerWidth : (c.top + p) / De.innerHeight
    }
    ,
    a.killAll = function(i) {
        if (Le.slice(0).forEach(function(u) {
            return u.vars.id !== "ScrollSmoother" && u.kill()
        }),
        i !== !0) {
            var o = Ws.killAll || [];
            Ws = {},
            o.forEach(function(u) {
                return u()
            })
        }
    }
    ,
    a
}
)();
de.version = "3.15.0";
de.saveStyles = function(a) {
    return a ? Kl(a).forEach(function(n) {
        if (n && n.style) {
            var r = tr.indexOf(n);
            r >= 0 && tr.splice(r, 5),
            tr.push(n, n.style.cssText, n.getBBox && n.getAttribute("transform"), ie.core.getCache(n), Sd())
        }
    }) : tr
}
;
de.revert = function(a, n) {
    return oh(!a, n)
}
;
de.create = function(a, n) {
    return new de(a,n)
}
;
de.refresh = function(a) {
    return a ? Ml(!0) : (wo || de.register()) && Rs(!0)
}
;
de.update = function(a) {
    return ++Ie.cache && ki(a === !0 ? 2 : 0)
}
;
de.clearScrollMemory = h1;
de.maxScroll = function(a, n) {
    return ii(a, n ? Pn : Dt)
}
;
de.getScrollFunc = function(a, n) {
    return ls(Fn(a), n ? Pn : Dt)
}
;
de.getById = function(a) {
    return Cd[a]
}
;
de.getAll = function() {
    return Le.filter(function(a) {
        return a.vars.id !== "ScrollSmoother"
    })
}
;
de.isScrolling = function() {
    return !!Nr
}
;
de.snapDirectional = sh;
de.addEventListener = function(a, n) {
    var r = Ws[a] || (Ws[a] = []);
    ~r.indexOf(n) || r.push(n)
}
;
de.removeEventListener = function(a, n) {
    var r = Ws[a]
      , i = r && r.indexOf(n);
    i >= 0 && r.splice(i, 1)
}
;
de.batch = function(a, n) {
    var r = [], i = {}, o = n.interval || .016, u = n.batchMax || 1e9, c = function(m, _) {
        var y = []
          , x = []
          , w = ie.delayedCall(o, function() {
            _(y, x),
            y = [],
            x = []
        }).pause();
        return function(S) {
            y.length || w.restart(!0),
            y.push(S.trigger),
            x.push(S),
            u <= y.length && w.progress(1)
        }
    }, d;
    for (d in n)
        i[d] = d.substr(0, 2) === "on" && hn(n[d]) && d !== "onRefreshInit" ? c(d, n[d]) : n[d];
    return hn(u) && (u = u(),
    Yt(de, "refresh", function() {
        return u = n.batchMax()
    })),
    Kl(a).forEach(function(p) {
        var m = {};
        for (d in i)
            m[d] = i[d];
        m.trigger = p,
        r.push(de.create(m))
    }),
    r
}
;
var kg = function(n, r, i, o) {
    return r > o ? n(o) : r < 0 && n(0),
    i > o ? (o - r) / (i - r) : i < 0 ? r / (r - i) : 1
}, Kf = function a(n, r) {
    r === !0 ? n.style.removeProperty("touch-action") : n.style.touchAction = r === !0 ? "auto" : r ? "pan-" + r + (Ct.isTouch ? " pinch-zoom" : "") : "none",
    n === ir && a(Ve, r)
}, gu = {
    auto: 1,
    scroll: 1
}, Zw = function(n) {
    var r = n.event, i = n.target, o = n.axis, u = (r.changedTouches ? r.changedTouches[0] : r).target, c = u._gsap || ie.core.getCache(u), d = fn(), p;
    if (!c._isScrollT || d - c._isScrollT > 2e3) {
        for (; u && u !== Ve && (u.scrollHeight <= u.clientHeight && u.scrollWidth <= u.clientWidth || !(gu[(p = Cr(u)).overflowY] || gu[p.overflowX])); )
            u = u.parentNode;
        c._isScroll = u && u !== i && !Fs(u) && (gu[(p = Cr(u)).overflowY] || gu[p.overflowX]),
        c._isScrollT = d
    }
    (c._isScroll || o === "x") && (r.stopPropagation(),
    r._gsapAllow = !0)
}, g1 = function(n, r, i, o) {
    return Ct.create({
        target: n,
        capture: !0,
        debounce: !1,
        lockAxis: !0,
        type: r,
        onWheel: o = o && Zw,
        onPress: o,
        onDrag: o,
        onScroll: o,
        onEnable: function() {
            return i && Yt(Ge, Ct.eventTypes[0], Tg, !1, !0)
        },
        onDisable: function() {
            return $t(Ge, Ct.eventTypes[0], Tg, !0)
        }
    })
}, Jw = /(input|label|select|textarea)/i, Sg, Tg = function(n) {
    var r = Jw.test(n.target.tagName);
    (r || Sg) && (n._gsapAllow = !0,
    Sg = r)
}, e2 = function(n) {
    bs(n) || (n = {}),
    n.preventDefault = n.isNormalizer = n.allowClicks = !0,
    n.type || (n.type = "wheel,touch"),
    n.debounce = !!n.debounce,
    n.id = n.id || "normalizer";
    var r = n, i = r.normalizeScrollX, o = r.momentum, u = r.allowNestedScroll, c = r.onRelease, d, p, m = Fn(n.target) || ir, _ = ie.core.globals().ScrollSmoother, y = _ && _.get(), x = qi && (n.content && Fn(n.content) || y && n.content !== !1 && !y.smooth() && y.content()), w = ls(m, Dt), S = ls(m, Pn), k = 1, E = (Ct.isTouch && De.visualViewport ? De.visualViewport.scale * De.visualViewport.width : De.outerWidth) / De.innerWidth, R = 0, O = hn(o) ? function() {
        return o(d)
    }
    : function() {
        return o || 2.8
    }
    , z, j, F = g1(m, n.type, !0, u), H = function() {
        return j = !1
    }, D = ei, X = ei, V = function() {
        p = ii(m, Dt),
        X = Dl(qi ? 1 : 0, p),
        i && (D = Dl(0, ii(m, Pn))),
        z = zs
    }, B = function() {
        x._gsap.y = Nl(parseFloat(x._gsap.y) + w.offset) + "px",
        x.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + parseFloat(x._gsap.y) + ", 0, 1)",
        w.offset = w.cacheID = 0
    }, ke = function() {
        if (j) {
            requestAnimationFrame(H);
            var U = Nl(d.deltaY / 2)
              , K = X(w.v - U);
            if (x && K !== w.v + w.offset) {
                w.offset = K - w.v;
                var C = Nl((parseFloat(x && x._gsap.y) || 0) - w.offset);
                x.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + C + ", 0, 1)",
                x._gsap.y = C + "px",
                w.cacheID = Ie.cache,
                ki()
            }
            return !0
        }
        w.offset && B(),
        j = !0
    }, Q, Se, ce, Pe, _e = function() {
        V(),
        Q.isActive() && Q.vars.scrollY > p && (w() > p ? Q.progress(1) && w(p) : Q.resetTo("scrollY", p))
    };
    return x && ie.set(x, {
        y: "+=0"
    }),
    n.ignoreCheck = function(ee) {
        return qi && ee.type === "touchmove" && ke() || k > 1.05 && ee.type !== "touchstart" || d.isGesturing || ee.touches && ee.touches.length > 1
    }
    ,
    n.onPress = function() {
        j = !1;
        var ee = k;
        k = Nl((De.visualViewport && De.visualViewport.scale || 1) / E),
        Q.pause(),
        ee !== k && Kf(m, k > 1.01 ? !0 : i ? !1 : "x"),
        Se = S(),
        ce = w(),
        V(),
        z = zs
    }
    ,
    n.onRelease = n.onGestureStart = function(ee, U) {
        if (w.offset && B(),
        !U)
            Pe.restart(!0);
        else {
            Ie.cache++;
            var K = O(), C, N;
            i && (C = S(),
            N = C + K * .05 * -ee.velocityX / .227,
            K *= kg(S, C, N, ii(m, Pn)),
            Q.vars.scrollX = D(N)),
            C = w(),
            N = C + K * .05 * -ee.velocityY / .227,
            K *= kg(w, C, N, ii(m, Dt)),
            Q.vars.scrollY = X(N),
            Q.invalidate().duration(K).play(.01),
            (qi && Q.vars.scrollY >= p || C >= p - 1) && ie.to({}, {
                onUpdate: _e,
                duration: K
            })
        }
        c && c(ee)
    }
    ,
    n.onWheel = function() {
        Q._ts && Q.pause(),
        fn() - R > 1e3 && (z = 0,
        R = fn())
    }
    ,
    n.onChange = function(ee, U, K, C, N) {
        if (zs !== z && V(),
        U && i && S(D(C[2] === U ? Se + (ee.startX - ee.x) : S() + U - C[1])),
        K) {
            w.offset && B();
            var W = N[2] === K
              , ge = W ? ce + ee.startY - ee.y : w() + K - N[1]
              , ae = X(ge);
            W && ge !== ae && (ce += ae - ge),
            w(ae)
        }
        (K || U) && ki()
    }
    ,
    n.onEnable = function() {
        Kf(m, i ? !1 : "x"),
        de.addEventListener("refresh", _e),
        Yt(De, "resize", _e),
        w.smooth && (w.target.style.scrollBehavior = "auto",
        w.smooth = S.smooth = !1),
        F.enable()
    }
    ,
    n.onDisable = function() {
        Kf(m, !0),
        $t(De, "resize", _e),
        de.removeEventListener("refresh", _e),
        F.kill()
    }
    ,
    n.lockAxis = n.lockAxis !== !1,
    d = new Ct(n),
    d.iOS = qi,
    qi && !w() && w(1),
    qi && ie.ticker.add(ei),
    Pe = d._dc,
    Q = ie.to(d, {
        ease: "power4",
        paused: !0,
        inherit: !1,
        scrollX: i ? "+=0.1" : "+=0",
        scrollY: "+=0.1",
        modifiers: {
            scrollY: m1(w, w(), function() {
                return Q.pause()
            })
        },
        onUpdate: ki,
        onComplete: Pe.vars.onComplete
    }),
    d
};
de.sort = function(a) {
    if (hn(a))
        return Le.sort(a);
    var n = De.pageYOffset || 0;
    return de.getAll().forEach(function(r) {
        return r._sortY = r.trigger ? n + r.trigger.getBoundingClientRect().top : r.start + De.innerHeight
    }),
    Le.sort(a || function(r, i) {
        return (r.vars.refreshPriority || 0) * -1e6 + (r.vars.containerAnimation ? 1e6 : r._sortY) - ((i.vars.containerAnimation ? 1e6 : i._sortY) + (i.vars.refreshPriority || 0) * -1e6)
    }
    )
}
;
de.observe = function(a) {
    return new Ct(a)
}
;
de.normalizeScroll = function(a) {
    if (typeof a > "u")
        return Tn;
    if (a === !0 && Tn)
        return Tn.enable();
    if (a === !1) {
        Tn && Tn.kill(),
        Tn = a;
        return
    }
    var n = a instanceof Ct ? a : e2(a);
    return Tn && Tn.target === n.target && Tn.kill(),
    Fs(n.target) && (Tn = n),
    n
}
;
de.core = {
    _getVelocityProp: wd,
    _inputObserver: g1,
    _scrollers: Ie,
    _proxies: si,
    bridge: {
        ss: function() {
            Nr || Bs("scrollStart"),
            Nr = fn()
        },
        ref: function() {
            return cn
        }
    }
};
i1() && ie.registerPlugin(de);
const t2 = "/assets/site-bg-1280-CXcyHDwG.webp"
  , Cg = "/assets/site-bg-2560-CwZLhr4a.webp"
  , n2 = "_root_1y4er_1"
  , r2 = "_image_1y4er_10"
  , i2 = "_scrim_1y4er_18"
  , Zf = {
    root: n2,
    image: r2,
    scrim: i2
}
  , _1 = "site-scrim";
function s2() {
    return g.jsxs("div", {
        className: Zf.root,
        "aria-hidden": "true",
        children: [g.jsx("img", {
            className: Zf.image,
            src: Cg,
            srcSet: `${t2} 1280w, ${Cg} 2560w`,
            sizes: "100vw",
            alt: "",
            fetchpriority: "high"
        }), g.jsx("div", {
            id: _1,
            className: Zf.scrim
        })]
    })
}
oe.registerPlugin(de);
const o2 = 200
  , l2 = 3.6
  , er = {
    cue: [.3, 1.2],
    ramOut: [.8, 3.4],
    ramFade: [2.2, 3.4],
    brand: [1.2, 3.6],
    duel: [3.4, 7.4],
    duelFadeIn: [3.4, 5.4],
    scrimIn: [3.4, 6],
    copy: [6.8, 8.6],
    copyOut: [9.2, 10],
    duelOut: [8.8, 10],
    scrimOut: [8.8, 10]
}
  , a2 = .75
  , u2 = .1
  , Eg = .4
  , c2 = .9;
function f2({wrapperRef: a, stageRef: n, ramRef: r, brandRef: i, cueRef: o, duelRef: u, copyRef: c}) {
    const d = li();
    J.useLayoutEffect( () => {
        if (!a.current || !n.current)
            return;
        const p = document.getElementById(_1);
        if (d) {
            p && oe.set(p, {
                opacity: Eg
            });
            return
        }
        function m() {
            const S = window.innerHeight
              , k = window.innerWidth < S
              , E = oe.timeline({
                defaults: {
                    ease: "none"
                },
                scrollTrigger: {
                    trigger: a.current,
                    start: "top top",
                    end: () => "+=" + Math.round(window.innerHeight * l2),
                    scrub: .4,
                    pin: n.current,
                    invalidateOnRefresh: !0,
                    refreshPriority: 1
                }
            })
              , R = (O, z, j) => {
                O && E.to(O, {
                    ...z,
                    duration: j[1] - j[0]
                }, j[0])
            }
            ;
            r.current && oe.set(r.current, {
                xPercent: 0,
                opacity: 1
            }),
            i.current && oe.set(i.current, {
                y: 0,
                autoAlpha: 1
            }),
            u.current && oe.set(u.current, {
                yPercent: 100,
                scale: 1.08,
                opacity: 0
            }),
            c.current && oe.set(c.current, {
                xPercent: -50,
                autoAlpha: 0,
                y: 0
            }),
            p && oe.set(p, {
                opacity: u2
            }),
            R(o.current, {
                autoAlpha: 0
            }, er.cue),
            R(r.current, {
                xPercent: 130,
                ease: "power2.in"
            }, er.ramOut),
            R(r.current, {
                opacity: 0,
                ease: "power1.in"
            }, er.ramFade),
            R(i.current, {
                y: -S * .35,
                autoAlpha: 0,
                ease: "power1.in"
            }, er.brand),
            R(u.current, {
                yPercent: 0,
                scale: 1,
                ease: "power2.out"
            }, er.duel),
            R(u.current, {
                opacity: 1,
                ease: "power1.out"
            }, er.duelFadeIn),
            R(u.current, {
                opacity: a2,
                ease: "power1.in"
            }, er.duelOut),
            c.current && (E.fromTo(c.current, {
                autoAlpha: 0,
                y: k ? 24 : 40
            }, {
                autoAlpha: 1,
                y: 0,
                ease: "power1.out",
                duration: er.copy[1] - er.copy[0]
            }, er.copy[0]),
            R(c.current, {
                autoAlpha: 0,
                y: -24,
                ease: "power1.in"
            }, er.copyOut)),
            p && (R(p, {
                opacity: Eg
            }, er.scrimIn),
            R(p, {
                opacity: c2
            }, er.scrimOut))
        }
        let _ = oe.context(m, a);
        de.refresh();
        let y, x = window.innerWidth;
        const w = () => {
            window.innerWidth !== x && (x = window.innerWidth,
            clearTimeout(y),
            y = setTimeout( () => {
                _.revert(),
                _ = oe.context(m, a),
                de.refresh()
            }
            , o2))
        }
        ;
        return window.addEventListener("resize", w),
        window.addEventListener("orientationchange", w),
        () => {
            clearTimeout(y),
            window.removeEventListener("resize", w),
            window.removeEventListener("orientationchange", w),
            _.revert(),
            p && oe.set(p, {
                clearProps: "opacity"
            })
        }
    }
    , [d])
}
const d2 = "/assets/intro-ram-640-_D78Fetc.webp"
  , Pg = "/assets/intro-ram-1069-C5MATOfV.webp"
  , h2 = "/assets/intro-duel-1200-DheBpw2R.webp"
  , Ng = "/assets/intro-duel-2400-D_vHSDF8.webp"
  , p2 = "_wrapper_1uai7_1"
  , m2 = "_stage_1uai7_9"
  , g2 = "_hero_1uai7_15"
  , _2 = "_duel_1uai7_16"
  , v2 = "_brand_1uai7_31"
  , y2 = "_ram_1uai7_45"
  , w2 = "_cueWrap_1uai7_65"
  , x2 = "_scrollCue_1uai7_75"
  , k2 = "_sceneBox_1uai7_110"
  , S2 = "_scene_1uai7_110"
  , T2 = "_copy_1uai7_135"
  , C2 = "_kicker_1uai7_157"
  , E2 = "_nb_1uai7_167"
  , P2 = "_line_1uai7_171"
  , N2 = "_sub_1uai7_182"
  , kn = {
    wrapper: p2,
    stage: m2,
    hero: g2,
    duel: _2,
    brand: v2,
    ram: y2,
    cueWrap: w2,
    scrollCue: x2,
    sceneBox: k2,
    scene: S2,
    copy: T2,
    kicker: C2,
    nb: E2,
    line: P2,
    sub: N2
};
function b2() {
    const a = J.useRef(null)
      , n = J.useRef(null)
      , r = J.useRef(null)
      , i = J.useRef(null)
      , o = J.useRef(null)
      , u = J.useRef(null)
      , c = J.useRef(null);
    return f2({
        wrapperRef: a,
        stageRef: n,
        ramRef: r,
        brandRef: i,
        cueRef: o,
        duelRef: u,
        copyRef: c
    }),
    g.jsxs("section", {
        ref: a,
        id: "top",
        className: kn.wrapper,
        "aria-label": "Pinaka CTF",
        children: [g.jsx("h1", {
            className: "sr-only",
            children: "Pinaka CTF 2026, national capture the flag by NFSU Chennai"
        }), g.jsxs("div", {
            ref: n,
            className: kn.stage,
            children: [g.jsxs("div", {
                className: kn.hero,
                children: [g.jsx("div", {
                    ref: i,
                    className: kn.brand,
                    children: g.jsx(gy, {})
                }), g.jsx("img", {
                    ref: r,
                    className: kn.ram,
                    src: Pg,
                    srcSet: `${d2} 640w, ${Pg} 1069w`,
                    sizes: "(max-width: 900px) 52vw, 26vw",
                    alt: "Rama standing on a ledge, bow in hand",
                    fetchpriority: "high"
                }), g.jsx("div", {
                    ref: o,
                    className: kn.cueWrap,
                    "aria-hidden": "true",
                    children: g.jsxs("div", {
                        className: kn.scrollCue,
                        children: [g.jsx("span", {
                            children: "Descend"
                        }), g.jsx("svg", {
                            viewBox: "0 0 14 20",
                            fill: "none",
                            children: g.jsx("path", {
                                d: "M7 1v16m0 0-5-5m5 5 5-5",
                                stroke: "currentColor",
                                strokeWidth: "1.4",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            })
                        })]
                    })
                })]
            }), g.jsx("div", {
                className: kn.duel,
                children: g.jsxs("div", {
                    ref: u,
                    className: kn.sceneBox,
                    children: [g.jsx("img", {
                        className: kn.scene,
                        src: Ng,
                        srcSet: `${h2} 1200w, ${Ng} 2400w`,
                        sizes: "100vw",
                        alt: "Rama draws the Pinaka bow, facing the ten-headed Ravana",
                        loading: "lazy",
                        decoding: "async"
                    }), g.jsxs("div", {
                        ref: c,
                        className: kn.copy,
                        children: [g.jsx("p", {
                            className: kn.kicker,
                            children: "// ten heads · one arrow"
                        }), g.jsxs("h2", {
                            className: kn.line,
                            children: ["every system has a ", g.jsx("span", {
                                className: kn.nb,
                                children: "ten-headed"
                            }), " problem."]
                        }), g.jsx("p", {
                            className: kn.sub,
                            children: "Cut one head and another answers. Find the weak point, not the loudest one."
                        })]
                    })]
                })
            })]
        })]
    })
}
const M2 = "/assets/about-scroll-art-DRIlhe4a.webp"
  , R2 = "/assets/institutional-nfsu-emblem-SgnUT9TK.webp";
let Nd = [];
function L2() {
    const a = Nd.pop();
    return a || {
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        life: 0,
        maxLife: 1,
        size: 1,
        kind: "flame",
        wobblePhase: 0,
        wobbleFreq: 1,
        wobbleAmp: 0
    }
}
function j2(a) {
    Nd.length < 2e3 && Nd.push(a)
}
const O2 = [{
    t: 0,
    color: "255,247,214"
}, {
    t: .25,
    color: "255,196,92"
}, {
    t: .55,
    color: "255,138,42"
}, {
    t: .8,
    color: "214,64,24"
}, {
    t: 1,
    color: "90,60,54"
}]
  , A2 = [{
    t: 0,
    color: "255,238,190"
}, {
    t: .5,
    color: "255,150,60"
}, {
    t: 1,
    color: "120,40,20"
}]
  , D2 = [{
    t: 0,
    color: "120,110,100"
}, {
    t: 1,
    color: "40,38,36"
}]
  , I2 = [{
    t: 0,
    color: "255,250,235"
}, {
    t: .5,
    color: "247,206,124"
}, {
    t: 1,
    color: "212,166,86"
}]
  , z2 = {
    flame: O2,
    ember: A2,
    smoke: D2,
    sparkle: I2
}
  , Vu = 6;
function F2(a, n) {
    const r = z2[a]
      , i = n / (Vu - 1);
    let o = r[0]
      , u = r[r.length - 1];
    for (let R = 0; R < r.length - 1; R++)
        if (i >= r[R].t && i <= r[R + 1].t) {
            o = r[R],
            u = r[R + 1];
            break
        }
    const c = u.t - o.t || 1
      , d = (i - o.t) / c
      , [p,m,_] = o.color.split(",").map(Number)
      , [y,x,w] = u.color.split(",").map(Number)
      , S = Math.round(p + (y - p) * d)
      , k = Math.round(m + (x - m) * d)
      , E = Math.round(_ + (w - _) * d);
    return `${S},${k},${E}`
}
function W2(a) {
    return Math.min(Vu - 1, Math.max(0, Math.round(a * (Vu - 1))))
}
const Es = 64
  , bg = new Map;
function B2(a, n) {
    const r = document.createElement("canvas");
    r.width = Es,
    r.height = Es;
    const i = r.getContext("2d")
      , o = Es / 2
      , u = Es / 2
      , c = Es / 2
      , d = F2(a, n)
      , p = i.createRadialGradient(o, u, 0, o, u, c);
    return a === "smoke" ? (p.addColorStop(0, `rgba(${d},0.35)`),
    p.addColorStop(1, `rgba(${d},0)`)) : a === "sparkle" ? (p.addColorStop(0, `rgba(${d},1)`),
    p.addColorStop(.35, `rgba(${d},0.6)`),
    p.addColorStop(1, `rgba(${d},0)`)) : (p.addColorStop(0, `rgba(${d},1)`),
    p.addColorStop(.4, `rgba(${d},0.75)`),
    p.addColorStop(1, `rgba(${d},0)`)),
    i.fillStyle = p,
    i.fillRect(0, 0, Es, Es),
    r
}
function v1(a, n) {
    const r = `${a}:${n}`;
    let i = bg.get(r);
    return i || (i = B2(a, n),
    bg.set(r, i)),
    i
}
function U2(a) {
    for (const n of a)
        for (let r = 0; r < Vu; r++)
            v1(n, r)
}
const Xe = (a, n) => a + Math.random() * (n - a);
let H2 = class {
    constructor(n) {
        te(this, "config");
        te(this, "particles", []);
        te(this, "spawnAccumulator", 0);
        te(this, "anchorX", 0);
        te(this, "anchorY", 0);
        this.config = n
    }
    setCanvasSize(n, r) {
        this.anchorX = n * this.config.xFrac,
        this.anchorY = r * this.config.yFrac
    }
    targetCount(n) {
        return Math.max(1, Math.round(this.config.baseCount * n))
    }
    spawnRatePerSecond(n) {
        const r = this.config.kind === "torch" ? .9 : this.config.kind === "battlefield" ? 2.6 : 3.2;
        return this.targetCount(n) / r
    }
    spawnOne() {
        const n = L2()
          , r = this.config.scale ?? 1
          , i = Math.random();
        if (this.config.kind === "torch") {
            let o = "flame";
            i > .92 ? o = "ember" : i > .8 && (o = "smoke"),
            n.kind = o,
            n.x = this.anchorX + Xe(-4, 4) * r,
            n.y = this.anchorY + Xe(-2, 2) * r,
            n.vx = (this.config.windX ?? 0) + Xe(-6, 6) * r,
            n.vy = o === "smoke" ? Xe(-38, -26) * r : Xe(-70, -46) * r,
            n.maxLife = o === "smoke" ? Xe(1.4, 2.2) : o === "ember" ? Xe(.7, 1.3) : Xe(.5, .85),
            n.size = o === "smoke" ? Xe(10, 16) * r : o === "ember" ? Xe(1.2, 2.2) * r : Xe(7, 13) * r
        } else if (this.config.kind === "battlefield") {
            let o = "ember";
            i > .7 && (o = "smoke"),
            n.kind = o,
            n.x = this.anchorX + Xe(-1, 1) * this.spreadX(),
            n.y = this.anchorY + Xe(-1, 1) * this.spreadY(),
            n.vx = (this.config.windX ?? 0) + Xe(-14, 14) * r,
            n.vy = o === "smoke" ? Xe(-14, -6) * r : Xe(-22, -8) * r,
            n.maxLife = o === "smoke" ? Xe(2.6, 4.2) : Xe(1.8, 3.2),
            n.size = o === "smoke" ? Xe(8, 14) * r : Xe(1, 2.4) * r
        } else
            n.kind = "sparkle",
            n.x = this.anchorX + Xe(-1, 1) * this.spreadX(),
            n.y = this.anchorY + Xe(-1, 1) * this.spreadY(),
            n.vx = Xe(-3, 3),
            n.vy = Xe(-4, -1),
            n.maxLife = Xe(1.8, 3.4),
            n.size = Xe(1.4, 3.2) * r;
        n.life = 0,
        n.wobblePhase = Xe(0, Math.PI * 2),
        n.wobbleFreq = Xe(1.5, 3.2),
        n.wobbleAmp = Xe(4, 12) * r,
        this.particles.push(n)
    }
    spreadX() {
        return this.config.scale ?? 40
    }
    spreadY() {
        return (this.config.scale ?? 40) * .6
    }
    update(n, r) {
        const i = this.targetCount(r);
        if (this.particles.length < i)
            for (this.spawnAccumulator += this.spawnRatePerSecond(r) * n; this.spawnAccumulator >= 1 && this.particles.length < i; )
                this.spawnOne(),
                this.spawnAccumulator -= 1;
        const o = performance.now() / 1e3;
        for (let u = this.particles.length - 1; u >= 0; u--) {
            const c = this.particles[u];
            if (c.life += n,
            c.life >= c.maxLife) {
                this.particles.splice(u, 1),
                j2(c);
                continue
            }
            const d = Math.sin(o * c.wobbleFreq + c.wobblePhase) * c.wobbleAmp * n;
            c.x += c.vx * n + d,
            c.y += c.vy * n,
            c.vy *= c.kind === "smoke" ? .995 : .98
        }
    }
    render(n, r) {
        for (const i of this.particles) {
            if (r && !r(i.kind))
                continue;
            const o = i.life / i.maxLife
              , u = W2(o)
              , c = i.kind
              , d = v1(c, u)
              , p = c === "ember" ? 1 - o * .3 : Math.sin(Math.min(1, o * 1.15) * Math.PI) * .7 + .3
              , m = i.size * 2 * Math.max(.15, p)
              , _ = c === "sparkle" ? (.4 + .6 * Math.abs(Math.sin(i.wobblePhase + performance.now() / 400))) * (1 - o) : Math.min(1, o * 6) * (1 - Math.max(0, o - .6) / .4);
            n.globalAlpha = Math.max(0, Math.min(1, _)),
            n.drawImage(d, i.x - m / 2, i.y - m / 2, m, m)
        }
        n.globalAlpha = 1
    }
    particleCount() {
        return this.particles.length
    }
}
;
const V2 = {
    high: 1,
    mid: .55,
    low: .28
}
  , $2 = 1.5;
class Y2 {
    constructor() {
        te(this, "canvases", new Map);
        te(this, "rafHandle", null);
        te(this, "tier", "mid");
        te(this, "lastTime", 0);
        te(this, "warmed", !1);
        te(this, "step", n => {
            const r = Math.min(.05, (n - this.lastTime) / 1e3);
            this.lastTime = n;
            let i = !1;
            const o = V2[this.tier];
            for (const u of this.canvases.values())
                if (u.active) {
                    i = !0;
                    for (const c of u.emitters)
                        c.update(r, o);
                    u.ctx.clearRect(0, 0, u.width, u.height),
                    u.ctx.globalCompositeOperation = "source-over";
                    for (const c of u.emitters)
                        c.render(u.ctx, d => d === "smoke");
                    u.ctx.globalCompositeOperation = "lighter";
                    for (const c of u.emitters)
                        c.render(u.ctx, d => d !== "smoke");
                    u.ctx.globalCompositeOperation = "source-over"
                }
            if (!i) {
                this.stopLoop();
                return
            }
            this.rafHandle = requestAnimationFrame(this.step)
        }
        )
    }
    setTier(n) {
        this.tier = n
    }
    registerCanvas(n, r, i) {
        this.warmed || (U2(["flame", "ember", "smoke", "sparkle"]),
        this.warmed = !0);
        const o = r.getContext("2d", {
            alpha: !0
        });
        if (!o)
            return;
        const u = {
            ctx: o,
            canvas: r,
            emitters: i.map(c => new H2(c)),
            active: !1,
            width: r.clientWidth,
            height: r.clientHeight
        };
        this.canvases.set(n, u),
        this.resizeCanvas(n),
        this.ensureLoop()
    }
    unregisterCanvas(n) {
        this.canvases.delete(n),
        this.canvases.size === 0 && this.stopLoop()
    }
    setActive(n, r) {
        const i = this.canvases.get(n);
        i && (i.active = r,
        r && this.ensureLoop())
    }
    resizeCanvas(n) {
        const r = this.canvases.get(n);
        if (!r)
            return;
        const i = Math.min(window.devicePixelRatio || 1, $2)
          , o = r.canvas.clientWidth
          , u = r.canvas.clientHeight;
        r.canvas.width = Math.round(o * i),
        r.canvas.height = Math.round(u * i),
        r.ctx.setTransform(i, 0, 0, i, 0, 0),
        r.width = o,
        r.height = u;
        for (const c of r.emitters)
            c.setCanvasSize(o, u)
    }
    ensureLoop() {
        this.rafHandle === null && (this.lastTime = performance.now(),
        this.rafHandle = requestAnimationFrame(this.step))
    }
    stopLoop() {
        this.rafHandle !== null && (cancelAnimationFrame(this.rafHandle),
        this.rafHandle = null)
    }
}
const kl = new Y2;
function X2(a) {
    const [n,r] = J.useState(!1);
    return J.useEffect( () => {
        const i = a.current;
        if (!i)
            return;
        let o = !1;
        const u = () => r(o && document.visibilityState === "visible")
          , c = new IntersectionObserver( ([d]) => {
            o = d.isIntersecting,
            u()
        }
        ,{
            threshold: 0,
            rootMargin: "15% 0px"
        });
        return c.observe(i),
        document.addEventListener("visibilitychange", u),
        () => {
            c.disconnect(),
            document.removeEventListener("visibilitychange", u)
        }
    }
    , [a]),
    n
}
function y1(a, n, r) {
    const i = J.useRef(null)
      , o = Gg()
      , u = li()
      , c = X2(i)
      , d = r != null && r.alwaysActive ? !0 : c;
    return J.useEffect( () => {
        kl.setTier(o)
    }
    , [o]),
    J.useEffect( () => {
        const p = i.current;
        if (!p)
            return;
        kl.registerCanvas(a, p, n);
        const m = new ResizeObserver( () => kl.resizeCanvas(a));
        return m.observe(p),
        () => {
            m.disconnect(),
            kl.unregisterCanvas(a)
        }
    }
    , [a]),
    J.useEffect( () => {
        kl.setActive(a, d && !u)
    }
    , [a, d, u]),
    {
        canvasRef: i,
        reducedMotion: u
    }
}
const q2 = "_canvas_14qqj_1"
  , G2 = {
    canvas: q2
};
function Q2({id: a}) {
    const n = J.useMemo( () => [{
        xFrac: .22,
        yFrac: .22,
        kind: "sparkle",
        baseCount: 4,
        scale: 20
    }, {
        xFrac: .46,
        yFrac: .15,
        kind: "sparkle",
        baseCount: 4,
        scale: 22
    }, {
        xFrac: .62,
        yFrac: .3,
        kind: "sparkle",
        baseCount: 5,
        scale: 24
    }, {
        xFrac: .32,
        yFrac: .48,
        kind: "sparkle",
        baseCount: 5,
        scale: 22
    }, {
        xFrac: .55,
        yFrac: .55,
        kind: "sparkle",
        baseCount: 5,
        scale: 24
    }, {
        xFrac: .2,
        yFrac: .68,
        kind: "sparkle",
        baseCount: 4,
        scale: 20
    }, {
        xFrac: .68,
        yFrac: .6,
        kind: "sparkle",
        baseCount: 4,
        scale: 20
    }, {
        xFrac: .4,
        yFrac: .8,
        kind: "sparkle",
        baseCount: 3,
        scale: 18
    }], [])
      , {canvasRef: r} = y1(a, n, {
        alwaysActive: !0
    });
    return g.jsx("canvas", {
        ref: r,
        className: G2.canvas,
        "aria-hidden": "true"
    })
}
const K2 = "_section_hgnf9_4"
  , Z2 = "_grid_hgnf9_18"
  , J2 = "_heading_hgnf9_72"
  , ex = "_paragraphs_hgnf9_107"
  , tx = "_nfsu_hgnf9_138"
  , nx = "_nfsuLogo_hgnf9_150"
  , rx = "_nfsuCopy_hgnf9_161"
  , ix = "_artWrap_hgnf9_37"
  , sx = "_artFrame_hgnf9_47"
  , ox = "_art_hgnf9_37"
  , xr = {
    section: K2,
    grid: Z2,
    heading: J2,
    paragraphs: ex,
    nfsu: tx,
    nfsuLogo: nx,
    nfsuCopy: rx,
    artWrap: ix,
    artFrame: sx,
    art: ox
};
oe.registerPlugin(de);
function lx() {
    const a = J.useRef(null)
      , n = li();
    return J.useLayoutEffect( () => {
        if (n || !a.current)
            return;
        const r = oe.context( () => {
            oe.utils.toArray(`.${xr.grid} > *, .${xr.nfsu}`).forEach( (o, u) => {
                oe.fromTo(o, {
                    autoAlpha: 0,
                    y: 36
                }, {
                    autoAlpha: 1,
                    y: 0,
                    duration: 1.1,
                    delay: u === 1 ? .15 : 0,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: o,
                        start: "top 88%",
                        once: !0
                    }
                })
            }
            )
        }
        , a);
        return () => r.revert()
    }
    , [n]),
    g.jsxs("section", {
        ref: a,
        id: "about",
        className: xr.section,
        "aria-label": "About Pinaka CTF",
        children: [g.jsxs("div", {
            className: xr.grid,
            children: [g.jsxs("div", {
                children: [g.jsx("h2", {
                    className: xr.heading,
                    children: "About Pinaka CTF"
                }), g.jsxs("div", {
                    className: xr.paragraphs,
                    children: [g.jsx("p", {
                        children: "Pinaka CTF is a cybersecurity challenge built for curious minds, problem solvers, and security enthusiasts who thrive on thinking beyond the obvious. Inspired by the precision, strategy, and ingenuity behind ancient Indian knowledge systems, Pinaka brings those principles into the digital world."
                    }), g.jsxs("p", {
                        children: ["Participants are challenged to uncover ", g.jsx("em", {
                            children: "vulnerabilities"
                        }), ", decode ", g.jsx("em", {
                            children: "hidden clues"
                        }), ", analyze digital evidence, and solve carefully crafted security ", g.jsx("em", {
                            children: "problems"
                        }), " across multiple areas of cybersecurity. Every challenge is designed to reward observation, creativity, technical skill, and the ability to think several steps ahead."]
                    }), g.jsxs("p", {
                        children: ["Whether you are discovering cybersecurity for the first time or sharpening skills you already possess, Pinaka CTF is a space to ", g.jsx("em", {
                            children: "learn"
                        }), ", ", g.jsx("em", {
                            children: "compete"
                        }), ", ", g.jsx("em", {
                            children: "experiment"
                        }), ", and prove your ability to think like a defender, and an attacker."]
                    }), g.jsxs("p", {
                        children: ["The name comes from ", g.jsx("em", {
                            children: "Pinaka"
                        }), ", the bow of Lord Shiva. When Prince Rama lifted and strung it at Sita's swayamvara, it broke in his hands: the one problem every other king in the hall had failed to solve. A bow is patient until the moment it is not. Every challenge here asks you to study the problem, pull back, and release one precise shot."]
                    })]
                })]
            }), g.jsx("div", {
                className: xr.artWrap,
                children: g.jsxs("div", {
                    className: xr.artFrame,
                    children: [g.jsx("img", {
                        className: xr.art,
                        src: M2,
                        alt: "Glowing ancient manuscript scroll with sparkling script",
                        loading: "lazy"
                    }), g.jsx(Q2, {
                        id: "about-shimmer"
                    })]
                })
            })]
        }), g.jsxs("div", {
            className: xr.nfsu,
            children: [g.jsx("img", {
                className: xr.nfsuLogo,
                src: R2,
                width: 540,
                height: 185,
                alt: "National Forensic Sciences University"
            }), g.jsxs("p", {
                className: xr.nfsuCopy,
                children: ["Pinaka CTF is organised by the ", g.jsx("strong", {
                    children: "National Forensic Sciences University, Chennai Campus"
                }), ", an Institution of National Importance under the Ministry of Home Affairs, Government of India, and the world's first university dedicated to forensic, cybersecurity, and allied sciences."]
            })]
        })]
    })
}
const ax = "/assets/wheel-section-bg-C9zinTah.webp"
  , ux = "_tail_k3sx4_1"
  , cx = "_bg_k3sx4_7"
  , fx = "_image_k3sx4_14"
  , dx = "_scrim_k3sx4_21"
  , _u = {
    tail: ux,
    bg: cx,
    image: fx,
    scrim: dx
};
function hx({children: a}) {
    return g.jsxs("div", {
        className: _u.tail,
        children: [g.jsxs("div", {
            className: _u.bg,
            "aria-hidden": "true",
            children: [g.jsx("img", {
                className: _u.image,
                src: ax,
                alt: "",
                loading: "lazy",
                decoding: "async"
            }), g.jsx("div", {
                className: _u.scrim
            })]
        }), a]
    })
}
const bd = "/assets/wheel-emblem-Ck8lZNVB.webp"
  , px = "/assets/wheel-emblem-700-D31zqcG3.webp"
  , mx = "/assets/wheel-emblem-1000-DGZu_XzK.webp";
function gx() {
    const a = typeof window < "u" ? window.innerWidth : 1920
      , n = typeof window < "u" ? window.innerHeight : 1080
      , r = Yu();
    return {
        width: a,
        height: n,
        aspectRatio: a / n,
        navbarHeight: r.height,
        navbarBottom: r.bottom
    }
}
const _x = .5
  , vx = 160
  , yx = 1100
  , wx = .95
  , xx = .5;
function kx() {
    const {width: a, height: n, navbarBottom: r} = gx()
      , i = r
      , o = Math.max(0, n - i)
      , u = Math.min(a * xx, o * wx)
      , c = Math.min(yx, Math.max(vx, u))
      , d = i + o * _x;
    return {
        discSizePx: c,
        centerYPx: d,
        navbarClearancePx: i
    }
}
const Sx = 200;
function Tx(a) {
    J.useLayoutEffect( () => {
        const n = a.current;
        if (!n)
            return;
        function r() {
            const {discSizePx: c, centerYPx: d, navbarClearancePx: p} = kx();
            n.style.setProperty("--disc-size", `${c}px`),
            n.style.setProperty("--disc-center-y", `${d}px`),
            n.style.setProperty("--navbar-clearance", `${p}px`)
        }
        r();
        let i;
        const o = () => {
            clearTimeout(i),
            i = setTimeout(r, Sx)
        }
        ;
        window.addEventListener("resize", o),
        window.addEventListener("orientationchange", o);
        const u = new ResizeObserver(o);
        return u.observe(document.documentElement),
        () => {
            clearTimeout(i),
            window.removeEventListener("resize", o),
            window.removeEventListener("orientationchange", o),
            u.disconnect()
        }
    }
    , [a])
}
const Cx = "_root_12rja_1"
  , Ex = "_backdrop_12rja_7"
  , Px = "_panel_12rja_17"
  , Nx = "_content_12rja_26"
  , bx = "_close_12rja_46"
  , Mx = "_glyph_12rja_73"
  , Rx = "_counter_12rja_85"
  , Lx = "_heading_12rja_114"
  , jx = "_blurb_12rja_125"
  , Ox = "_expandedText_12rja_137"
  , Zr = {
    root: Cx,
    backdrop: Ex,
    panel: Px,
    content: Nx,
    close: bx,
    glyph: Mx,
    counter: Rx,
    heading: Lx,
    blurb: jx,
    expandedText: Ox
};
function Mg() {
    const a = Yu().bottom + 24
      , r = Math.max(window.innerHeight - a - 24, 240)
      , i = window.innerWidth * .9
      , o = Math.min(r, window.innerHeight * .9);
    return {
        width: i,
        height: o,
        centerX: window.innerWidth / 2,
        centerY: a + r / 2
    }
}
function Ax({phase: a, originRect: n, reducedMotion: r, onClose: i}) {
    const o = J.useRef(null)
      , u = J.useRef(null)
      , c = J.useRef(null)
      , d = J.useRef(null)
      , p = J.useRef(!1);
    function m() {
        if (p.current)
            return;
        if (p.current = !0,
        r || !o.current) {
            i();
            return
        }
        oe.timeline({
            onComplete: i
        }).to(c.current, {
            autoAlpha: 0,
            duration: .2,
            ease: "power1.in"
        }, 0).to(u.current, {
            autoAlpha: 0,
            duration: .3,
            ease: "power1.in"
        }, .1).to(o.current, {
            top: n.top,
            left: n.left,
            xPercent: 0,
            yPercent: 0,
            width: n.width,
            height: n.height,
            duration: .4,
            ease: "power3.inOut"
        }, 0)
    }
    return J.useEffect( () => {
        var x;
        const _ = document.documentElement.style.overflow;
        document.documentElement.style.overflow = "hidden",
        (x = d.current) == null || x.focus();
        function y(w) {
            w.key === "Escape" && m()
        }
        return window.addEventListener("keydown", y),
        () => {
            document.documentElement.style.overflow = _,
            window.removeEventListener("keydown", y)
        }
    }
    , []),
    J.useLayoutEffect( () => {
        if (!o.current)
            return;
        const _ = oe.context( () => {
            const {width: y, height: x, centerX: w, centerY: S} = Mg();
            if (r) {
                oe.set(o.current, {
                    top: S,
                    left: w,
                    xPercent: -50,
                    yPercent: -50,
                    width: y,
                    height: x
                }),
                oe.set(u.current, {
                    autoAlpha: 1
                }),
                oe.set(c.current, {
                    autoAlpha: 1
                });
                return
            }
            oe.set(o.current, {
                top: n.top,
                left: n.left,
                width: n.width,
                height: n.height,
                xPercent: 0,
                yPercent: 0
            }),
            oe.set(c.current, {
                autoAlpha: 0
            }),
            oe.timeline().to(u.current, {
                autoAlpha: 1,
                duration: .3,
                ease: "power1.out"
            }, 0).to(o.current, {
                top: S,
                left: w,
                xPercent: -50,
                yPercent: -50,
                width: y,
                height: x,
                duration: .5,
                ease: "power3.inOut"
            }, 0).to(c.current, {
                autoAlpha: 1,
                duration: .3,
                ease: "power1.out"
            }, .25)
        }
        , o);
        return () => _.revert()
    }
    , []),
    J.useEffect( () => {
        if (!o.current)
            return;
        let _;
        function y() {
            clearTimeout(_),
            _ = setTimeout( () => {
                if (!o.current)
                    return;
                const {width: x, height: w, centerX: S, centerY: k} = Mg();
                oe.set(o.current, {
                    top: k,
                    left: S,
                    xPercent: -50,
                    yPercent: -50,
                    width: x,
                    height: w
                })
            }
            , 200)
        }
        return window.addEventListener("resize", y),
        () => {
            clearTimeout(_),
            window.removeEventListener("resize", y)
        }
    }
    , []),
    g.jsxs("div", {
        className: Zr.root,
        role: "presentation",
        children: [g.jsx("div", {
            ref: u,
            className: Zr.backdrop,
            onClick: m,
            "aria-hidden": "true"
        }), g.jsx("div", {
            ref: o,
            className: Zr.panel,
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "expanded-phase-heading",
            children: g.jsxs("div", {
                ref: c,
                className: Zr.content,
                "data-lenis-prevent": !0,
                children: [g.jsx("button", {
                    ref: d,
                    type: "button",
                    className: Zr.close,
                    onClick: m,
                    "aria-label": "Close",
                    children: g.jsx("svg", {
                        viewBox: "0 0 20 20",
                        fill: "none",
                        "aria-hidden": "true",
                        children: g.jsx("path", {
                            d: "M5 5l10 10M15 5 5 15",
                            stroke: "currentColor",
                            strokeWidth: "1.5",
                            strokeLinecap: "round"
                        })
                    })
                }), g.jsx("span", {
                    className: Zr.glyph,
                    "aria-hidden": "true",
                    children: a.glyph
                }), g.jsxs("p", {
                    className: Zr.counter,
                    children: [a.eyebrow, " · ", a.counter]
                }), g.jsx("h3", {
                    id: "expanded-phase-heading",
                    className: Zr.heading,
                    children: a.heading
                }), g.jsx("p", {
                    className: Zr.blurb,
                    children: a.blurb
                }), a.expanded.map( (_, y) => g.jsx("p", {
                    className: Zr.expandedText,
                    children: _
                }, y))]
            })
        })]
    })
}
const qt = {
    viewBox: "0 0 20 20",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.3,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": !0
};
function Dx(a) {
    return g.jsxs("svg", {
        ...qt,
        ...a,
        children: [g.jsx("path", {
            d: "M2 10c2.2-3.6 5.2-5.4 8-5.4S15.8 6.4 18 10c-2.2 3.6-5.2 5.4-8 5.4S4.2 13.6 2 10Z"
        }), g.jsx("circle", {
            cx: "10",
            cy: "10",
            r: "2.4"
        })]
    })
}
function Ix(a) {
    return g.jsxs("svg", {
        ...qt,
        ...a,
        children: [g.jsx("path", {
            d: "M6 2c-2.6 2.4-4 5-4 8s1.4 5.6 4 8"
        }), g.jsx("path", {
            d: "M2 10h14.5"
        }), g.jsx("path", {
            d: "M17 10l-3.6-2M17 10l-3.6 2"
        })]
    })
}
function zx(a) {
    return g.jsxs("svg", {
        ...qt,
        ...a,
        children: [g.jsx("path", {
            d: "M5 18V2"
        }), g.jsx("path", {
            d: "M5 3.2l10 3.3-10 3.3"
        })]
    })
}
function Fx(a) {
    return g.jsxs("svg", {
        ...qt,
        ...a,
        children: [g.jsx("path", {
            d: "M10 2.5l1.4 2.3 2.6-.6 1 2.5 2.6.6-.4 2.7 2 1.8-2 1.8.4 2.7-2.6.6-1 2.5-2.6-.6L10 17.5l-1.4-2.3-2.6.6-1-2.5-2.6-.6.4-2.7-2-1.8 2-1.8-.4-2.7 2.6-.6 1-2.5 2.6.6L10 2.5Z"
        }), g.jsx("circle", {
            cx: "10",
            cy: "10",
            r: "2.6"
        })]
    })
}
function Wx(a) {
    return g.jsxs("svg", {
        ...qt,
        ...a,
        children: [g.jsx("rect", {
            x: "6",
            y: "6",
            width: "8",
            height: "8",
            rx: "1"
        }), g.jsx("path", {
            d: "M8 2.5v3M12 2.5v3M8 14.5v3M12 14.5v3M2.5 8h3M2.5 12h3M14.5 8h3M14.5 12h3"
        })]
    })
}
function Bx(a) {
    return g.jsxs("svg", {
        ...qt,
        ...a,
        children: [g.jsx("circle", {
            cx: "8.4",
            cy: "8.4",
            r: "5.4"
        }), g.jsx("path", {
            d: "M12.4 12.4L17.5 17.5"
        })]
    })
}
function Ux(a) {
    return g.jsxs("svg", {
        ...qt,
        ...a,
        children: [g.jsx("path", {
            d: "M3.4 8.2a8 8 0 0 1 13.2 0"
        }), g.jsx("path", {
            d: "M10 3.6a6.4 6.4 0 0 0-6.4 6.4c0 2.1-.35 4-1 5.6"
        }), g.jsx("path", {
            d: "M16.4 10a6.4 6.4 0 0 0-1.1-3.6"
        }), g.jsx("path", {
            d: "M10 6.6A3.4 3.4 0 0 0 6.6 10c0 3-.7 5.4-2 7.2"
        }), g.jsx("path", {
            d: "M13.4 10a3.4 3.4 0 0 0-5.1-2.9"
        }), g.jsx("path", {
            d: "M10 9.3a.7.7 0 0 0-.7.7c0 3.1-.9 5.6-2.4 7.4"
        }), g.jsx("path", {
            d: "M10.7 10.4c.3 2.6-.1 5-1.3 7"
        }), g.jsx("path", {
            d: "M12.6 16.7c.7-1.5 1-3.2 1-5"
        })]
    })
}
function Hx(a) {
    return g.jsxs("svg", {
        ...qt,
        ...a,
        children: [g.jsx("circle", {
            cx: "10",
            cy: "10",
            r: "7.4"
        }), g.jsx("path", {
            d: "M2.6 10h14.8"
        }), g.jsx("path", {
            d: "M10 2.6c2.3 2.1 3.6 4.7 3.6 7.4S12.3 15.3 10 17.4C7.7 15.3 6.4 12.7 6.4 10S7.7 4.7 10 2.6Z"
        })]
    })
}
function Vx(a) {
    return g.jsxs("svg", {
        ...qt,
        ...a,
        children: [g.jsx("rect", {
            x: "2.6",
            y: "3.6",
            width: "14.8",
            height: "12.8",
            rx: "1.6"
        }), g.jsx("path", {
            d: "M2.6 13.2l4.2-4 3.4 3.1 3-2.7 4.2 3.9"
        }), g.jsx("circle", {
            cx: "7.1",
            cy: "7.4",
            r: "1.4"
        })]
    })
}
function $x(a) {
    return g.jsxs("svg", {
        ...qt,
        ...a,
        children: [g.jsx("path", {
            d: "M4.5 9.2A6 6 0 1 1 4 12"
        }), g.jsx("path", {
            d: "M2.8 5.4v3.9h3.9"
        })]
    })
}
function Yx(a) {
    return g.jsxs("svg", {
        ...qt,
        ...a,
        children: [g.jsx("circle", {
            cx: "6",
            cy: "10",
            r: "3.4"
        }), g.jsx("path", {
            d: "M9.2 10h8.3M14.5 10v3M17 10v3"
        })]
    })
}
function Xx(a) {
    return g.jsxs("svg", {
        ...qt,
        ...a,
        children: [g.jsx("path", {
            d: "M4 17V8.5L10 3l6 5.5V17"
        }), g.jsx("path", {
            d: "M4 17h12M8 17v-6h4v6"
        })]
    })
}
function qx(a) {
    return g.jsxs("svg", {
        ...qt,
        ...a,
        children: [g.jsx("rect", {
            x: "2.5",
            y: "6.5",
            width: "8",
            height: "7",
            rx: "3.5"
        }), g.jsx("rect", {
            x: "9.5",
            y: "6.5",
            width: "8",
            height: "7",
            rx: "3.5"
        })]
    })
}
function Gx(a) {
    return g.jsx("svg", {
        ...qt,
        ...a,
        children: g.jsx("path", {
            d: "M6 14.5a3.6 3.6 0 0 1-.6-7.15A4.5 4.5 0 0 1 14 6.2a3.4 3.4 0 0 1-.5 8.3H6Z"
        })
    })
}
function Qx(a) {
    return g.jsx("svg", {
        ...qt,
        ...a,
        children: g.jsx("path", {
            d: "M3.5 10.5l4 4 9-9"
        })
    })
}
function Kx(a) {
    return g.jsx("svg", {
        ...qt,
        ...a,
        children: g.jsx("path", {
            d: "M10 2v16M2.7 6.2l14.6 7.6M2.7 13.8l14.6-7.6"
        })
    })
}
function Zx(a) {
    return g.jsxs("svg", {
        ...qt,
        ...a,
        children: [g.jsx("path", {
            d: "M10 3l7 3.6-7 3.6-7-3.6L10 3Z"
        }), g.jsx("path", {
            d: "M3 10.4l7 3.6 7-3.6"
        }), g.jsx("path", {
            d: "M3 13.8l7 3.6 7-3.6"
        })]
    })
}
function Jx(a) {
    return g.jsxs("svg", {
        ...qt,
        ...a,
        children: [g.jsx("rect", {
            x: "2.5",
            y: "4",
            width: "15",
            height: "12",
            rx: "1.4"
        }), g.jsx("path", {
            d: "M5.6 8l2.6 2-2.6 2M9.8 12.5h4.2"
        })]
    })
}
const w1 = {
    eye: Dx,
    bow: Ix,
    flag: zx,
    gear: Fx,
    chip: Wx,
    magnifier: Bx,
    fingerprint: Ux,
    key: Yx,
    gate: Xx,
    link: qx,
    cloud: Gx,
    check: Qx,
    star: Kx,
    layers: Zx,
    terminal: Jx,
    globe: Hx,
    picture: Vx,
    reverse: $x
}
  , ek = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
function tk(a) {
    return a.replace(/[0-9]/g, n => ek[Number(n)])
}
const nk = "_card_14byc_2"
  , rk = "_bracket_14byc_121"
  , ik = "_glyph_14byc_155"
  , sk = "_emblemBadge_14byc_183"
  , ok = "_emblem_14byc_183"
  , lk = "_counter_14byc_205"
  , ak = "_heading_14byc_85"
  , uk = "_blurb_14byc_271"
  , ck = "_expandHint_14byc_291"
  , fk = "_expandHintLabel_14byc_319"
  , kr = {
    card: nk,
    bracket: rk,
    glyph: ik,
    emblemBadge: sk,
    emblem: ok,
    counter: lk,
    heading: ak,
    blurb: uk,
    expandHint: ck,
    expandHintLabel: fk
}
  , Rg = J.forwardRef(function({phase: n, className: r, onExpand: i, "aria-hidden": o, inert: u}, c) {
    function d(y) {
        i == null || i(y.currentTarget)
    }
    function p(y) {
        y.key !== "Enter" && y.key !== " " || (y.preventDefault(),
        i == null || i(y.currentTarget))
    }
    const m = w1[n.icon]
      , _ = u ? {
        inert: ""
    } : {};
    return g.jsxs("div", {
        ref: c,
        className: r ? `${kr.card} ${r}` : kr.card,
        role: i ? "button" : void 0,
        tabIndex: i ? 0 : void 0,
        "aria-haspopup": i ? "dialog" : void 0,
        "aria-label": i ? `${n.heading}. Open the full brief.` : void 0,
        "aria-hidden": o,
        ..._,
        onClick: i ? d : void 0,
        onKeyDown: i ? p : void 0,
        children: [g.jsx("svg", {
            className: kr.bracket,
            "data-corner": "tl",
            viewBox: "0 0 24 24",
            "aria-hidden": "true",
            children: g.jsx("path", {
                d: "M1 23V1h22"
            })
        }), g.jsx("svg", {
            className: kr.bracket,
            "data-corner": "br",
            viewBox: "0 0 24 24",
            "aria-hidden": "true",
            children: g.jsx("path", {
                d: "M23 1v22H1"
            })
        }), g.jsx("span", {
            className: kr.glyph,
            "aria-hidden": "true",
            children: tk(n.glyph)
        }), g.jsx("div", {
            className: kr.emblemBadge,
            children: g.jsx(m, {
                className: kr.emblem
            })
        }), g.jsxs("p", {
            className: kr.counter,
            children: [n.eyebrow, " · ", n.counter]
        }), g.jsx("h3", {
            className: kr.heading,
            children: n.heading
        }), g.jsx("p", {
            className: kr.blurb,
            children: n.blurb
        }), i && g.jsxs("span", {
            className: kr.expandHint,
            "aria-hidden": "true",
            children: [g.jsx("svg", {
                viewBox: "0 0 16 16",
                fill: "none",
                children: g.jsx("path", {
                    d: "M6.5 2H2v4.5M9.5 14H14V9.5M2 9.5V14h4.5M14 6.5V2H9.5",
                    stroke: "currentColor",
                    strokeWidth: "1.4",
                    strokeLinecap: "round",
                    strokeLinejoin: "round"
                })
            }), g.jsx("span", {
                className: kr.expandHintLabel,
                children: "read the full brief"
            })]
        })]
    })
});
oe.registerPlugin(de);
const Jf = .14
  , vu = .32
  , yu = .6
  , yo = .84
  , Yi = .13
  , Lg = 5
  , wu = 100 / 3
  , dk = 1.2
  , hk = 200
  , pk = .92
  , mk = 90
  , jg = 90;
function gk({wrapperRef: a, stageRef: n, wheelRef: r, trackRef: i, cardRefs: o}, u) {
    J.useLayoutEffect( () => {
        if (u || !a.current || !n.current || !r.current || !i.current || o.some(y => !y.current))
            return;
        function c() {
            oe.set(i.current, {
                xPercent: wu
            }),
            oe.set(o[0].current, {
                scale: 1,
                filter: "blur(0px)"
            }),
            oe.set([o[1].current, o[2].current], {
                scale: .92,
                filter: "blur(0px)"
            }),
            oe.set(r.current, {
                rotate: 0,
                scale: pk
            });
            const y = oe.timeline({
                scrollTrigger: {
                    trigger: a.current,
                    start: "top top",
                    end: () => "+=" + Math.round(window.innerHeight * dk),
                    scrub: .6,
                    pin: n.current,
                    invalidateOnRefresh: !0
                }
            });
            function x(S, k, E) {
                y.fromTo(S, {
                    scale: .92,
                    filter: "blur(0px)"
                }, {
                    scale: 1,
                    filter: `blur(${Lg}px)`,
                    ease: "power2.out",
                    duration: k / 2
                }, E),
                y.to(S, {
                    filter: "blur(0px)",
                    ease: "power2.in",
                    duration: k / 2
                }, E + k / 2)
            }
            function w(S, k, E) {
                y.to(S, {
                    filter: `blur(${Lg}px)`,
                    ease: "power2.out",
                    duration: k / 2
                }, E),
                y.to(S, {
                    scale: .92,
                    filter: "blur(0px)",
                    ease: "power2.in",
                    duration: k / 2
                }, E + k / 2)
            }
            y.to(r.current, {
                rotate: `-=${mk}`,
                scale: 1,
                ease: "expo.out",
                duration: Jf
            }, 0),
            y.to(i.current, {
                xPercent: 0,
                ease: "expo.out",
                duration: Jf
            }, 0),
            x(o[0].current, Jf, 0),
            y.to(i.current, {
                xPercent: -wu,
                ease: "power3.inOut",
                duration: Yi
            }, vu),
            w(o[0].current, Yi, vu),
            x(o[1].current, Yi, vu),
            y.to(r.current, {
                rotate: `-=${jg}`,
                ease: "power3.inOut",
                duration: Yi
            }, vu),
            y.to(i.current, {
                xPercent: -2 * wu,
                ease: "power3.inOut",
                duration: Yi
            }, yu),
            w(o[1].current, Yi, yu),
            x(o[2].current, Yi, yu),
            y.to(r.current, {
                rotate: `-=${jg}`,
                ease: "power3.inOut",
                duration: Yi
            }, yu),
            y.to(i.current, {
                xPercent: -3 * wu,
                ease: "power2.in",
                duration: 1 - yo
            }, yo),
            w(o[2].current, 1 - yo, yo),
            y.to(r.current, {
                rotate: "+=170",
                ease: "power2.inOut",
                duration: 1 - yo
            }, yo)
        }
        let d = oe.context(c, a), p;
        const m = () => {
            clearTimeout(p),
            p = setTimeout( () => {
                d.revert(),
                d = oe.context(c, a),
                de.refresh()
            }
            , hk)
        }
        ;
        window.addEventListener("resize", m),
        window.addEventListener("orientationchange", m);
        function _() {
            d.revert(),
            d = oe.context(c, a),
            de.refresh()
        }
        return document.readyState === "complete" ? _() : window.addEventListener("load", _, {
            once: !0
        }),
        () => {
            clearTimeout(p),
            window.removeEventListener("resize", m),
            window.removeEventListener("orientationchange", m),
            window.removeEventListener("load", _),
            d.revert()
        }
    }
    , [u, a, n, r, i, o])
}
const _k = "_wrapper_1ok19_8"
  , vk = "_stage_1ok19_1"
  , yk = "_stageInner_1ok19_29"
  , wk = "_discWrap_1ok19_43"
  , xk = "_wheelImg_1ok19_79"
  , kk = "_cardStack_1ok19_49"
  , Sk = "_cardFrame_1ok19_100"
  , Tk = "_cardTrack_1ok19_121"
  , Ck = "_stackedStatic_1ok19_141"
  , Ek = "_stackedWheelWrap_1ok19_151"
  , Pk = "_stackedWheelImg_1ok19_157"
  , Nk = "_stackedCards_1ok19_165"
  , bk = "_trackCard_1ok19_176"
  , Mk = "_stackedCardFrame_1ok19_181"
  , zn = {
    wrapper: _k,
    stage: vk,
    stageInner: yk,
    discWrap: wk,
    wheelImg: xk,
    cardStack: kk,
    cardFrame: Sk,
    cardTrack: Tk,
    stackedStatic: Ck,
    stackedWheelWrap: Ek,
    stackedWheelImg: Pk,
    stackedCards: Nk,
    trackCard: bk,
    stackedCardFrame: Mk
}
  , Og = `${px} 700w, ${mx} 1000w, ${bd} 1400w`
  , Ag = "(max-width: 979px) 75vw, 60vw"
  , ed = [{
    counter: "01 / 03",
    eyebrow: "Stage 0",
    heading: "Registration",
    blurb: "Open to all. No academic or professional background required. Students, enthusiasts, CTF players, researchers, and working professionals all enlist here.",
    expanded: ["Registration opens 1 October 2026 and closes 30 October 2026 at 23:59 IST (18:29 UTC). Anyone with an interest in cybersecurity can enter: undergraduate and postgraduate students, security researchers, CTF players, and working professionals, competing solo or as a team.", "There is no entry test and no prerequisite. The domains run from beginner-friendly warmups to advanced exploitation, so a first-timer and a veteran both find footing. Registration links and briefing packs are shared through the official Discord.", "Once you are registered you are in the running for the online qualifier, the round that decides the ten teams who travel to Chennai for the offline final."],
    glyph: "01",
    icon: "gate"
}, {
    counter: "02 / 03",
    eyebrow: "Stage 1",
    heading: "Online Qualification Round",
    blurb: "A Jeopardy-style online round across every category. Points-based scoring, mandatory write-up submissions, and the Top 10 teams advance to the offline final.",
    expanded: ["The qualifier runs online on 31 October and 1 November 2026 and is open to every registered participant. It follows a standard Jeopardy format: solve challenges across Web, Digital Forensics, Reverse Engineering, Cryptography, OSINT, Boot2Root, Steganography, and the misc bucket, earning points on each valid flag.", "Alongside flags, every participant must submit a write-up documenting their approach and methodology. Write-ups are accepted until 2 November 2026 at 23:59 IST (18:29 UTC). Teams without one are not considered for the final.", "Results will be published on 4 November 2026. The online round identifies the Top 10 teams, who advance to the offline final at NFSU Chennai."],
    glyph: "02",
    icon: "eye"
}, {
    counter: "03 / 03",
    eyebrow: "Stage 2",
    heading: "Offline Final",
    blurb: "Top 10 teams on-site at NFSU Chennai. Three formats, Jeopardy, King of the Hill, and Case Study Scenarios, over one 12-hour push. Cumulative score crowns the champion.",
    expanded: ["The offline final will be held on 28 November 2026 at the NFSU Chennai campus and runs for 12 hours. Only the ten qualifiers compete, and the round is built to test technical execution, strategic thinking, investigation, and real-world security decision-making.", "Three formats run back to back. Jeopardy: solve challenges across categories for points. King of the Hill: gain and hold control of designated targets or systems, scored on performance and control objectives. Case Study Scenarios: analyse a practical real-world scenario, identify the security issues, investigate the evidence, and develop a defensible solution.", "Scoring is cumulative across all three formats. The team with the highest overall score is declared the winner of Pinaka CTF 2026."],
    glyph: "03",
    icon: "flag"
}];
function Rk() {
    const a = li()
      , [n,r] = J.useState(null)
      , i = J.useRef(null)
      , o = J.useRef(null)
      , u = J.useRef(null)
      , c = J.useRef(null)
      , d = J.useRef(null)
      , p = J.useRef(null)
      , m = J.useRef(null)
      , _ = J.useRef(null)
      , y = J.useMemo( () => [p, m, _], []);
    gk({
        wrapperRef: i,
        stageRef: o,
        wheelRef: c,
        trackRef: d,
        cardRefs: y
    }, a),
    Tx(u);
    function x(S, k) {
        r({
            index: S,
            originRect: k.getBoundingClientRect()
        })
    }
    const w = a ? g.jsxs("section", {
        id: "phases",
        className: zn.stackedStatic,
        "aria-label": "The Three Stages of Pinaka CTF",
        children: [g.jsx("h2", {
            className: "sr-only",
            children: "The Three Stages"
        }), g.jsx("div", {
            className: zn.stackedWheelWrap,
            children: g.jsx("img", {
                className: zn.stackedWheelImg,
                src: bd,
                srcSet: Og,
                sizes: Ag,
                width: 1400,
                height: 1400,
                alt: "",
                "aria-hidden": "true",
                loading: "lazy",
                decoding: "async"
            })
        }), g.jsx("div", {
            className: zn.stackedCards,
            children: ed.map( (S, k) => g.jsx("div", {
                className: zn.stackedCardFrame,
                children: g.jsx(Rg, {
                    phase: S,
                    onExpand: E => x(k, E)
                })
            }, S.eyebrow))
        })]
    }) : g.jsxs("section", {
        ref: i,
        id: "phases",
        className: zn.wrapper,
        "aria-label": "The Three Stages of Pinaka CTF",
        children: [g.jsx("h2", {
            className: "sr-only",
            children: "The Three Stages"
        }), g.jsx("div", {
            ref: o,
            className: zn.stage,
            children: g.jsxs("div", {
                ref: u,
                className: zn.stageInner,
                children: [g.jsx("div", {
                    className: zn.discWrap,
                    "aria-hidden": "true",
                    children: g.jsx("img", {
                        ref: c,
                        className: zn.wheelImg,
                        src: bd,
                        srcSet: Og,
                        sizes: Ag,
                        width: 1400,
                        height: 1400,
                        alt: "",
                        "aria-hidden": "true",
                        loading: "lazy",
                        decoding: "async"
                    })
                }), g.jsx("div", {
                    className: zn.cardStack,
                    children: g.jsx("div", {
                        className: zn.cardFrame,
                        children: g.jsx("div", {
                            ref: d,
                            className: zn.cardTrack,
                            children: ed.map( (S, k) => g.jsx(Rg, {
                                ref: y[k],
                                phase: S,
                                className: zn.trackCard,
                                onExpand: E => x(k, E)
                            }, S.eyebrow))
                        })
                    })
                })]
            })
        })]
    });
    return g.jsxs(g.Fragment, {
        children: [w, n && g.jsx(Ax, {
            phase: ed[n.index],
            originRect: n.originRect,
            reducedMotion: a,
            onClose: () => r(null)
        })]
    })
}
oe.registerPlugin(de);
function Lk(a, n, r) {
    J.useLayoutEffect( () => {
        if (r || !a.current)
            return;
        const i = n.current.filter(u => u !== null);
        if (!i.length)
            return;
        const o = oe.context( () => {
            oe.set(i, {
                opacity: 0,
                y: 70,
                scale: .8,
                rotateX: -35,
                transformPerspective: 900,
                transformOrigin: "50% 100%"
            }),
            de.create({
                trigger: a.current,
                start: "top 75%",
                once: !0,
                onEnter: () => {
                    oe.to(i, {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        rotateX: 0,
                        duration: .85,
                        ease: "back.out(1.6)",
                        stagger: {
                            each: .065,
                            grid: [3, 5],
                            from: "start",
                            axis: "x"
                        }
                    })
                }
            })
        }
        , a);
        return () => o.revert()
    }
    , [r])
}
const jk = "_canvas_6e29u_5"
  , Ok = {
    canvas: jk
};
function x1({id: a}) {
    const n = J.useMemo( () => [{
        xFrac: .06,
        yFrac: .3,
        kind: "battlefield",
        baseCount: 5,
        scale: .7,
        windX: -3
    }, {
        xFrac: .94,
        yFrac: .65,
        kind: "battlefield",
        baseCount: 5,
        scale: .7,
        windX: -3
    }], [])
      , {canvasRef: r} = y1(a, n);
    return g.jsx("canvas", {
        ref: r,
        className: Ok.canvas,
        "aria-hidden": "true"
    })
}
const k1 = "/assets/featured-ine-Di4JRUVs.webp"
  , Dg = "National Forensic Sciences University, Chennai Campus"
  , Ig = "Pinaka CTF 2026"
  , zg = "Last updated: 1 October 2026"
  , Ak = {
    ine: {
        title: "INE Security",
        intro: "We're excited to announce that INE has joined PINAKA 2026 as an official sponsor.",
        sections: [{
            heading: "About INE Security",
            body: ["INE is a global leader in technical training, helping learners and professionals build practical skills across cybersecurity, networking, and cloud. As part of INE, INE Security is focused specifically on cybersecurity training, offering hands-on learning, labs, and certifications designed to help cybersecurity professionals put their skills into practice."]
        }, {
            heading: "For Pinaka 2026 Participants",
            body: ["As part of this partnership, PINAKA 2026 participants will have the opportunity to learn more about INE and INE Security, explore cybersecurity training and certification opportunities, and stay connected for new resources, community initiatives, product updates, and occasional promotional offers."]
        }, {
            heading: "Ready to Go Further?",
            body: ["We're thrilled to have INE supporting PINAKA 2026 and helping create more opportunities for the cybersecurity community to learn, practice, and grow.", "Ready to take your cybersecurity skills further? Explore hands-on training, labs, and certifications from INE Security.", "The challenge is set. The arena is open. Let's see what the PINAKA 2026 community can do."]
        }],
        aside: {
            logo: k1,
            alt: "INE Security",
            link: {
                href: "https://ine.com/security",
                label: "Explore INE Security"
            }
        }
    },
    special: {
        title: "Special Challenges",
        intro: "A rotating track of challenges built and run by our partners, sitting alongside the ten core categories in both the online qualifier and the offline final.",
        sections: [{
            heading: "Built by our sponsors",
            body: ["The Special Challenges track is contributed by Pinaka CTF's partners, not the core challenge team. Sponsors like INE, Red Team Hacker Academy and others bring problems drawn from their own platforms, tooling, and real engagements.", "Each sponsor sets the scenario, the difficulty, and the story behind their challenge, so the track spans a wider range of tools and styles than any single author would write."]
        }, {
            heading: "What to expect",
            body: ["Vendor-specific scenarios, product labs turned into puzzles, live King-of-the-Hill targets, and bounty-style bonus flags released during the event.", "Some Special Challenges unlock only once, for a limited window, so keep an eye on the announcements channel."]
        }, {
            heading: "Scoring",
            body: ["Special Challenge points count toward your overall standing exactly like the core categories. Solving them is optional, but they are often where the leaderboard is decided."]
        }]
    },
    terms: {
        title: "Terms & Conditions",
        updated: zg,
        intro: `These terms apply to the Pinaka CTF website (pinakactf.com) and to ${Ig}, organised by ${Dg} (the "organisers"). By registering for or taking part in the event you agree to them, together with the terms of the registration platform, Unstop.`,
        sections: [{
            heading: "1. Eligibility and registration",
            body: ["Anyone with an interest in cybersecurity can take part, solo or as a team. There is no academic or professional prerequisite.", "Registration is through the Unstop event page and runs from 1 October 2026 to 30 October 2026, 23:59 IST (18:29 UTC). You must give accurate details. Entries with knowingly false information can be removed at any stage.", "Participants under 18 need the consent of a parent or guardian, who is responsible for their participation.", "One registration per person, and one team per person. Team leaders are responsible for passing these terms on to their members."]
        }, {
            heading: "2. Format and schedule",
            body: ["Stage 1 is an online Jeopardy qualifier on 31 October and 1 November 2026. Write-ups are mandatory and accepted until 2 November 2026, 23:59 IST (18:29 UTC). Results will be published on 4 November 2026.", "The Top 10 teams advance to the offline final on 28 November 2026 at the NFSU Chennai campus. It runs for 12 hours across Jeopardy, King of the Hill, and Case Study Scenarios, with scores counted cumulatively.", "Dates and formats can change where needed. Changes are announced through the official channels (this website, Unstop, and the official Discord)."]
        }, {
            heading: "3. Rules of play",
            body: ["Attack only the systems, files, and endpoints provided for a challenge. The scoring platform, event infrastructure, other participants, and anything not explicitly in scope are off limits. Denial-of-service and automated brute force against event infrastructure are not allowed.", "Do not share flags, hints, or solutions with other teams during a live round, and do not publish write-ups or solutions until the round has ended. Collusion between teams and use of multiple accounts count as cheating.", "Submit flags only through the scoring platform, in the format announced for each round."]
        }, {
            heading: "4. Scoring and disqualification",
            body: ["Scoring, tie-breakers, and challenge validity are decided by the organisers. Ties are broken by the earliest time to reach the score, then by admin review. Raise disputes through the official support channel during the event, not after results are published.", "The organisers can correct scores, retire a faulty challenge, or adjust standings where a challenge turns out to be broken. Breaking the rules can lead to a warning, loss of points, or disqualification, and the organisers' decision is final."]
        }, {
            heading: "5. Write-ups and intellectual property",
            body: ["You keep ownership of the write-ups you submit. By submitting one you give the organisers a non-exclusive licence to review it for scoring and, with credit to you, to publish it after the event.", "Challenge material, branding, and the scoring platform belong to their respective owners. Do not copy or redistribute them without permission."]
        }, {
            heading: "6. The offline final",
            body: ["Finalists must attend in person at the NFSU Chennai campus and follow the campus rules and the instructions of the organisers and volunteers. You may be asked to show identification at the venue.", "Details on travel and accommodation, if any, are announced to qualified finalists.", "The organisers may photograph and record the final and use that material to cover and promote the event."]
        }, {
            heading: "7. Prizes",
            body: ["Prizes are as announced by the organisers. The distribution, any conditions attached, and the timeline for handing them over are announced before the final.", "Winners may be asked to verify their identity and eligibility. Prizes can be withheld from disqualified participants. Taxes and statutory deductions, where they apply, are the recipient's responsibility."]
        }, {
            heading: "8. Sponsors and third-party services",
            body: ["Registration runs on Unstop, and the event uses services such as Discord and a CTF platform partner. Sponsor and partner sites are linked from this website. These operate under their own terms and privacy policies, and the organisers are not responsible for them."]
        }, {
            heading: "9. This website",
            body: ["The website is provided as is. Please do not attack, overload, or scrape it aggressively.", `If you find a security problem on the website, email ${Gi} with the steps to reproduce and the impact. Do not access other people's data or disrupt the service while testing. Reports are handled discreetly, and this is not a paid bounty programme unless the organisers announce one.`]
        }, {
            heading: "10. Liability",
            body: ["To the extent the law allows, the organisers are not liable for loss or damage arising from taking part, including downtime, data loss, or travel. Nothing in these terms limits liability that cannot be limited by law."]
        }, {
            heading: "11. Changes, law, and contact",
            body: ["The organisers may update these terms. The version on this page is the current one, with its date at the top.", `These terms are governed by the laws of India, with jurisdiction in the courts at Chennai, Tamil Nadu. Questions: ${Gi}.`]
        }]
    },
    privacy: {
        title: "Privacy Policy",
        updated: zg,
        intro: `This policy explains what personal data ${Dg} handles for the Pinaka CTF website and for ${Ig}, why, and what you can do about it. It is written with India's Digital Personal Data Protection Act, 2023 in mind.`,
        sections: [{
            heading: "1. This website",
            body: ["The website has no accounts, no sign-up forms, no advertising, and no analytics or tracking scripts of our own. Fonts and images are served from our own domain.", "It is hosted on Vercel, which keeps standard server logs (IP address, browser, pages requested, timestamps) for security and operation.", "The contact section embeds a Google Maps map. Loading it can send your IP address and browser details to Google, which handles them under its own policy. Links to Unstop, Discord, and sponsor sites take you to services with their own policies."]
        }, {
            heading: "2. What we collect for the event",
            body: ["Registration: name, email address, phone number, institution or organisation, and team details, collected through Unstop and shared with us as the organisers.", "Participation: your handle, challenge submissions, flags, write-ups, and scoring-platform logs such as IP address and timestamps. If you join the Discord server, your Discord handle.", `Messages: anything you send to ${Gi}.`, "Finalists: photographs and video taken at the offline final."]
        }, {
            heading: "3. Why we use it",
            body: ["To run the competition: verify eligibility, create accounts, score submissions, run the leaderboard, contact finalists, and administer prizes.", "To send event updates. To keep the platform secure and investigate abuse or rule violations. To cover and promote the event, including publishing results and winners."]
        }, {
            heading: "4. Who sees it",
            body: ["We do not sell your data. It goes only to the services needed to run the event, such as Unstop, the CTF scoring platform, and communication tools, and only for that purpose.", "Your handle and score are visible on the leaderboard during and after the event, and winners may be announced with their name and institution. Aggregate, non-identifying statistics may be published.", "If a sponsor or partner offers participants something of its own, such as resources or promotional offers, taking it up is your choice, and that party handles your data under its own policy."]
        }, {
            heading: "5. How long we keep it",
            body: ["Registration and scoring records are kept for up to 12 months after the event for verification, reporting, and prize administration, then deleted or anonymised. Results, winners, and event photographs may be kept longer as an archive of the event."]
        }, {
            heading: "6. Security",
            body: ["We use reasonable safeguards and limit access to people running the event. No system is perfectly secure, so please use a unique password on any platform account you create."]
        }, {
            heading: "7. Children",
            body: ["Participants under 18 need the consent of a parent or guardian. We do not knowingly collect a minor's data without it, and will delete it if we find that we have."]
        }, {
            heading: "8. Your rights",
            body: [`You can ask to access, correct, or delete your personal data, or withdraw your consent, by writing to ${Gi}. We aim to reply within 30 days. Deleting your data or withdrawing consent during the event may end your participation.`, "If you are unhappy with how we handled a request, tell us first and we will try to put it right. You can also approach the Data Protection Board of India."]
        }, {
            heading: "9. Changes and contact",
            body: [`We may update this policy, and the date at the top shows the current version. Questions: ${Gi}.`]
        }]
    }
}
  , Dk = "_root_yny9d_1"
  , Ik = "_backdrop_yny9d_7"
  , zk = "_panel_yny9d_19"
  , Fk = "_content_yny9d_34"
  , Wk = "_close_yny9d_41"
  , Bk = "_split_yny9d_71"
  , Uk = "_aside_yny9d_84"
  , Hk = "_asideLogoWrap_yny9d_98"
  , Vk = "_asideLogo_yny9d_98"
  , $k = "_asideLink_yny9d_116"
  , Yk = "_eyebrow_yny9d_134"
  , Xk = "_title_yny9d_143"
  , qk = "_updated_yny9d_153"
  , Gk = "_intro_yny9d_162"
  , Qk = "_section_yny9d_173"
  , Kk = "_sectionHeading_yny9d_177"
  , Zk = "_para_yny9d_185"
  , Vt = {
    root: Dk,
    backdrop: Ik,
    panel: zk,
    content: Fk,
    close: Wk,
    split: Bk,
    aside: Uk,
    asideLogoWrap: Hk,
    asideLogo: Vk,
    asideLink: $k,
    eyebrow: Yk,
    title: Xk,
    updated: qk,
    intro: Gk,
    section: Qk,
    sectionHeading: Kk,
    para: Zk
};
function lh({docKey: a, onClose: n}) {
    const r = li()
      , i = J.useRef(null)
      , o = J.useRef(null)
      , u = J.useRef(null)
      , c = J.useRef(!1)
      , d = Ak[a];
    function p() {
        if (!c.current) {
            if (c.current = !0,
            r || !i.current) {
                n();
                return
            }
            oe.timeline({
                onComplete: n
            }).to(i.current, {
                autoAlpha: 0,
                scale: .97,
                duration: .2,
                ease: "power1.in"
            }, 0).to(o.current, {
                autoAlpha: 0,
                duration: .25,
                ease: "power1.in"
            }, 0)
        }
    }
    return J.useEffect( () => {
        var y;
        const m = document.documentElement.style.overflow;
        document.documentElement.style.overflow = "hidden",
        (y = u.current) == null || y.focus();
        function _(x) {
            x.key === "Escape" && p()
        }
        return window.addEventListener("keydown", _),
        () => {
            document.documentElement.style.overflow = m,
            window.removeEventListener("keydown", _)
        }
    }
    , []),
    J.useLayoutEffect( () => {
        if (!i.current || !o.current)
            return;
        if (r) {
            oe.set(o.current, {
                autoAlpha: 1
            }),
            oe.set(i.current, {
                autoAlpha: 1,
                scale: 1,
                xPercent: -50,
                yPercent: -50
            });
            return
        }
        const m = oe.context( () => {
            oe.set(o.current, {
                autoAlpha: 0
            }),
            oe.set(i.current, {
                autoAlpha: 0,
                scale: .96,
                xPercent: -50,
                yPercent: -50
            }),
            oe.timeline().to(o.current, {
                autoAlpha: 1,
                duration: .25,
                ease: "power1.out"
            }, 0).to(i.current, {
                autoAlpha: 1,
                scale: 1,
                duration: .35,
                ease: "power3.out"
            }, .05)
        }
        , i);
        return () => m.revert()
    }
    , []),
    g.jsxs("div", {
        className: Vt.root,
        role: "presentation",
        children: [g.jsx("div", {
            ref: o,
            className: Vt.backdrop,
            onClick: p,
            "aria-hidden": "true"
        }), g.jsx("div", {
            ref: i,
            className: Vt.panel,
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "legal-modal-title",
            children: g.jsxs("div", {
                className: Vt.content,
                "data-lenis-prevent": !0,
                children: [g.jsx("button", {
                    ref: u,
                    type: "button",
                    className: Vt.close,
                    onClick: p,
                    "aria-label": "Close",
                    children: g.jsx("svg", {
                        viewBox: "0 0 20 20",
                        fill: "none",
                        "aria-hidden": "true",
                        children: g.jsx("path", {
                            d: "M5 5l10 10M15 5 5 15",
                            stroke: "currentColor",
                            strokeWidth: "1.5",
                            strokeLinecap: "round"
                        })
                    })
                }), g.jsxs("div", {
                    className: d.aside ? Vt.split : void 0,
                    children: [g.jsxs("div", {
                        className: Vt.main,
                        children: [g.jsx("p", {
                            className: Vt.eyebrow,
                            children: "Pinaka CTF 2026"
                        }), g.jsx("h2", {
                            id: "legal-modal-title",
                            className: Vt.title,
                            children: d.title
                        }), d.updated && g.jsx("p", {
                            className: Vt.updated,
                            children: d.updated
                        }), g.jsx("p", {
                            className: Vt.intro,
                            children: d.intro
                        }), d.sections.map(m => g.jsxs("section", {
                            className: Vt.section,
                            children: [g.jsx("h3", {
                                className: Vt.sectionHeading,
                                children: m.heading
                            }), m.body.map( (_, y) => g.jsx("p", {
                                className: Vt.para,
                                children: _
                            }, y))]
                        }, m.heading))]
                    }), d.aside && g.jsxs("aside", {
                        className: Vt.aside,
                        children: [g.jsx("div", {
                            className: Vt.asideLogoWrap,
                            children: g.jsx("img", {
                                className: Vt.asideLogo,
                                src: d.aside.logo,
                                alt: d.aside.alt
                            })
                        }), d.aside.link && g.jsx("a", {
                            className: Vt.asideLink,
                            href: d.aside.link.href,
                            target: "_blank",
                            rel: "noreferrer noopener",
                            children: d.aside.link.label
                        })]
                    })]
                })]
            })
        })]
    })
}
const Jk = "_cue_x6lif_1"
  , Fg = {
    cue: Jk
};
function S1({label: a="Details", className: n}) {
    return g.jsxs("span", {
        className: n ? `${Fg.cue} ${n}` : Fg.cue,
        "aria-hidden": "true",
        children: [g.jsx("svg", {
            viewBox: "0 0 16 16",
            fill: "none",
            children: g.jsx("path", {
                d: "M6.5 2H2v4.5M9.5 14H14V9.5M2 9.5V14h4.5M14 6.5V2H9.5",
                stroke: "currentColor",
                strokeWidth: "1.4",
                strokeLinecap: "round",
                strokeLinejoin: "round"
            })
        }), g.jsx("span", {
            children: a
        })]
    })
}
const eS = "_section_10ktv_1"
  , tS = "_inner_10ktv_7"
  , nS = "_eyebrow_10ktv_14"
  , rS = "_heading_10ktv_33"
  , iS = "_grid_10ktv_45"
  , sS = "_card_10ktv_66"
  , oS = "_spotlight_10ktv_118"
  , lS = "_cardInner_10ktv_71"
  , aS = "_bgIcon_10ktv_155"
  , uS = "_number_10ktv_175"
  , cS = "_icon_10ktv_187"
  , fS = "_titleBlock_10ktv_196"
  , dS = "_title_10ktv_196"
  , hS = "_overlay_10ktv_44"
  , pS = "_overlayBlurb_10ktv_236"
  , mS = "_specialBody_10ktv_255"
  , gS = "_specialBlurb_10ktv_264"
  , Zt = {
    section: eS,
    inner: tS,
    eyebrow: nS,
    heading: rS,
    grid: iS,
    card: sS,
    spotlight: oS,
    cardInner: lS,
    bgIcon: aS,
    number: uS,
    icon: cS,
    titleBlock: fS,
    title: dS,
    overlay: hS,
    overlayBlurb: pS,
    specialBody: mS,
    specialBlurb: gS
}
  , _S = [{
    number: "01",
    title: "Web",
    blurb: "XSS, SSRF, SQLi, IDOR, GraphQL abuse, prototype pollution, deserialization & race conditions.",
    icon: "globe",
    total: 11,
    breakdown: {
        easy: 2,
        medium: 4,
        hard: 3,
        expert: 2
    }
}, {
    number: "02",
    title: "Digital Forensics",
    blurb: "Memory dump inspection, raw disk imaging, network packet analysis & cyber forensic reconstruction.",
    icon: "fingerprint",
    total: 11,
    breakdown: {
        easy: 3,
        medium: 4,
        hard: 3,
        expert: 1
    }
}, {
    number: "03",
    title: "Reverse Engineering",
    blurb: "Static & dynamic binary analysis, obfuscation, packers, anti-debug tricks, VM-based protections & firmware teardown.",
    icon: "reverse",
    total: 10,
    breakdown: {
        easy: 2,
        medium: 5,
        hard: 3,
        expert: 0
    }
}, {
    number: "04",
    title: "Cryptography",
    blurb: "Classical ciphers, modern cryptanalysis, RSA flaws, elliptic curves & zero-knowledge proofs.",
    icon: "key",
    total: 10,
    breakdown: {
        easy: 3,
        medium: 4,
        hard: 2,
        expert: 1
    }
}, {
    number: "05",
    title: "OSINT",
    blurb: "Open-source intelligence, geolocation tracking, metadata analysis & deep web investigations.",
    icon: "magnifier",
    total: 8,
    breakdown: {
        easy: 2,
        medium: 4,
        hard: 2,
        expert: 0
    }
}, {
    number: "06",
    title: "Boot2Root",
    blurb: "Comprehensive machine exploitation, initial vector foothold, and root/system privilege escalation.",
    icon: "flag",
    total: 6,
    breakdown: {
        easy: 1,
        medium: 1,
        hard: 3,
        expert: 1
    }
}, {
    number: "07",
    title: "Steganography",
    blurb: "Data hidden in images, audio, and files: LSB embedding, spectrogram payloads, polyglots & carrier analysis.",
    icon: "picture",
    total: 10,
    breakdown: {
        easy: 2,
        medium: 4,
        hard: 3,
        expert: 1
    }
}, {
    number: "08",
    title: "Sanity & Misc",
    blurb: "Rapid warmup puzzles, esoteric languages, custom logic games & multi-stage mysteries.",
    icon: "check",
    total: 11,
    breakdown: {
        easy: 4,
        medium: 5,
        hard: 2,
        expert: 0
    }
}, {
    number: "SP",
    title: "Special Challenges",
    blurb: "Sponsor-crafted challenges dropped live during the event: unique tooling, real-world scenarios, and bonus points from our partners.",
    icon: "star",
    special: !0
}];
function vS(a) {
    const n = a.currentTarget
      , r = n.getBoundingClientRect()
      , i = (a.clientX - r.left) / r.width
      , o = (a.clientY - r.top) / r.height
      , u = (.5 - o) * 14
      , c = (i - .5) * 16;
    n.style.setProperty("--tilt-x", `${u.toFixed(2)}deg`),
    n.style.setProperty("--tilt-y", `${c.toFixed(2)}deg`),
    n.style.setProperty("--spot-x", `${(i * 100).toFixed(1)}%`),
    n.style.setProperty("--spot-y", `${(o * 100).toFixed(1)}%`)
}
function yS(a) {
    const n = a.currentTarget;
    n.style.setProperty("--tilt-x", "0deg"),
    n.style.setProperty("--tilt-y", "0deg")
}
function wS() {
    const a = li()
      , n = J.useRef(null)
      , r = J.useRef([])
      , [i,o] = J.useState(!1);
    Lk(n, r, a);
    function u(c) {
        c.key !== "Enter" && c.key !== " " || (c.preventDefault(),
        o(!0))
    }
    return g.jsxs("section", {
        ref: n,
        id: "domains",
        className: Zt.section,
        "aria-label": "Challenge Domains",
        children: [g.jsx(x1, {
            id: "battlefield-embers-domains"
        }), g.jsxs("div", {
            className: Zt.inner,
            children: [g.jsx("p", {
                className: Zt.eyebrow,
                children: "The Arsenal"
            }), g.jsx("h2", {
                className: Zt.heading,
                children: "Eight Domains of Battle"
            }), g.jsx("div", {
                className: Zt.grid,
                children: _S.map( (c, d) => {
                    const p = w1[c.icon];
                    return g.jsxs("div", {
                        ref: m => {
                            r.current[d] = m
                        }
                        ,
                        className: Zt.card,
                        "data-special": c.special ? "true" : void 0,
                        tabIndex: 0,
                        role: c.special ? "button" : void 0,
                        "aria-haspopup": c.special ? "dialog" : void 0,
                        onClick: c.special ? () => o(!0) : void 0,
                        onKeyDown: c.special ? u : void 0,
                        onMouseMove: a ? void 0 : vS,
                        onMouseLeave: a ? void 0 : yS,
                        children: [g.jsx("span", {
                            className: Zt.spotlight,
                            "aria-hidden": "true"
                        }), g.jsxs("div", {
                            className: Zt.cardInner,
                            children: [g.jsx(p, {
                                className: Zt.bgIcon,
                                "aria-hidden": "true"
                            }), g.jsx("span", {
                                className: Zt.number,
                                children: c.number
                            }), g.jsxs("div", {
                                className: Zt.titleBlock,
                                children: [g.jsx(p, {
                                    className: Zt.icon
                                }), g.jsx("h3", {
                                    className: Zt.title,
                                    children: c.title
                                })]
                            }), c.special ? g.jsxs("div", {
                                className: Zt.specialBody,
                                children: [g.jsx("p", {
                                    className: Zt.specialBlurb,
                                    children: c.blurb
                                }), g.jsx(S1, {
                                    label: "What's this"
                                })]
                            }) : g.jsx("div", {
                                className: Zt.overlay,
                                children: g.jsx("p", {
                                    className: Zt.overlayBlurb,
                                    children: c.blurb
                                })
                            })]
                        })]
                    }, c.number)
                }
                )
            })]
        }), i && g.jsx(lh, {
            docKey: "special",
            onClose: () => o(!1)
        })]
    })
}
oe.registerPlugin(de);
function xS(a, n, r, i) {
    J.useLayoutEffect( () => {
        if (i || !a.current || !n.current || !r.current)
            return;
        const o = oe.context( () => {
            oe.set(n.current, {
                opacity: 0,
                y: 20
            }),
            oe.set(r.current, {
                opacity: 0,
                y: 16
            }),
            de.create({
                trigger: a.current,
                start: "top 75%",
                once: !0,
                onEnter: () => {
                    const u = oe.timeline();
                    u.to(n.current, {
                        opacity: 1,
                        y: 0,
                        duration: .7,
                        ease: "power2.out"
                    }),
                    u.to(r.current, {
                        opacity: 1,
                        y: 0,
                        duration: .5,
                        ease: "power2.out"
                    }, "-=0.3")
                }
            })
        }
        , a);
        return () => o.revert()
    }
    , [i])
}
oe.registerPlugin(de);
const kS = 1e7
  , Wg = "₹1 Cr+"
  , SS = 2;
function Bg(a) {
    return "₹" + Math.round(a).toLocaleString("en-IN")
}
function TS(a, n, r) {
    J.useLayoutEffect( () => {
        const i = n.current;
        if (!i)
            return;
        if (r) {
            i.textContent = Wg;
            return
        }
        if (!a.current)
            return;
        i.textContent = Bg(0);
        const o = oe.context( () => {
            const u = {
                value: 0
            };
            de.create({
                trigger: a.current,
                start: "top 80%",
                once: !0,
                onEnter: () => {
                    oe.to(u, {
                        value: kS,
                        duration: SS,
                        ease: "power2.out",
                        onUpdate: () => {
                            i.textContent = Bg(u.value)
                        }
                        ,
                        onComplete: () => {
                            i.textContent = Wg
                        }
                    })
                }
            })
        }
        , a);
        return () => o.revert()
    }
    , [r])
}
const CS = "_section_17fcv_1"
  , ES = "_inner_17fcv_9"
  , PS = "_eyebrow_17fcv_17"
  , NS = "_heading_17fcv_42"
  , bS = "_prizePool_17fcv_53"
  , MS = "_prizeEyebrow_17fcv_70"
  , RS = "_prizeAmount_17fcv_94"
  , LS = "_prizeSub_17fcv_123"
  , jS = "_specialStack_17fcv_136"
  , OS = "_specialRow_17fcv_146"
  , AS = "_specialCardLead_17fcv_155"
  , DS = "_specialCard_17fcv_155"
  , IS = "_specialLogoLead_17fcv_183"
  , zS = "_specialTag_17fcv_197"
  , FS = "_lightTile_17fcv_209"
  , WS = "_specialLogo_17fcv_183"
  , BS = "_marqueeViewport_17fcv_231"
  , US = "_marqueeTrack_17fcv_242"
  , HS = "_logoTile_17fcv_295"
  , VS = "_logoImg_17fcv_316"
  , $S = "_ctaBlock_17fcv_323"
  , YS = "_ctaEyebrow_17fcv_332"
  , XS = "_ctaCopy_17fcv_341"
  , qS = "_ctaButton_17fcv_348"
  , He = {
    section: CS,
    inner: ES,
    eyebrow: PS,
    heading: NS,
    prizePool: bS,
    prizeEyebrow: MS,
    prizeAmount: RS,
    prizeSub: LS,
    specialStack: jS,
    specialRow: OS,
    specialCardLead: AS,
    specialCard: DS,
    specialLogoLead: IS,
    specialTag: zS,
    lightTile: FS,
    specialLogo: WS,
    marqueeViewport: BS,
    marqueeTrack: US,
    logoTile: HS,
    logoImg: VS,
    ctaBlock: $S,
    ctaEyebrow: YS,
    ctaCopy: XS,
    ctaButton: qS
}
  , GS = "/assets/sponsor-altered-security-RK_LYZ_M.webp"
  , QS = "/assets/sponsor-cwl-cyberwarfare-labs-DtEGndhY.webp"
  , KS = "data:image/webp;base64,UklGRqwJAABXRUJQVlA4IKAJAABQPACdASoAAQABPkkkkEWioiGSeqw8KASEs7dwuqTAD8Seea4B7wcx5T/+X+yvtW+JT/gOoB5gP1w9AD/K+wD0AP0W60D0AP2q9M72VP29/XT2Zc1A7Jf7N+SPQw+0v8+3nbNJ9mPx3md338Aj8V/kf96/LPhM8q8wL1u+g/5b7kPTB1QeqDXhKAH8z/wXnuf7f+Z/LT2+/nP+O/8/+D+A3+Vf1T/i+t51QwuPHcY7jHcY7jHcY7jHcY7jHcY7jHcY7jHcY7jHcY7jHcY7jHcY7jHcY7CeIZr83I4LWtM9JT2Loz7H6ekTiuK8sL9bWZp+o+GAQXt1jO2X3OXA6voju5iUrahK/KcDYZSVqbLZ18AcUMg+bGpe16fUnM/08adT/Kru6bTASR0nAN34rwWnCD8Xeqgevq25tBwl+DSkdnW2czgnDC4dbY4geWSGmIaHcrINAL9oQPf2fdmqT+x1oMtmuOKhQ0l2nyP/GhnJzMWnlAv7WAzJabSubBadcI8Hhu8BQRkHXJz2wIdS4MygRoYbeDK6OMx8T2M3LIAaBP/cERMCiWEkswNgQ3roWVyfo71jDGWaxyGNhCKmNsPaZ7TPaZ7TPaZ7TPaZ7TPaZ7TPaZ7TPaZ7TPaZ7TPaZ7TPaZ7TPaZ7TPZoAAD+/84lAAAAA4t/9HOSpJ7rbiIv/NHTgbkVNb6UxIsvMvxPIM4uhSVgTEUsut4hLuPPMn/tn4NAvN307SayJXneGS/5U5H7thh07fV8TJGXzRD6RNHoI/1z45jXD/S939vu3Ngo40JeSk89hvkmchNXCWBO7d2DZ/xzy/lzXuJcVRYrbzfDfVWqZTkDPsD4K/uqSYw74/6RorBYJ54xh5OWtZY7pqPd/3aPYsEX9Yc9Y1PdbY6/jSQ/1tDzjgjE/uVZV4aYouGpew2CtPM/XKWrqhve7rZF9ZyPeqObf/hr9CjXyVy8kJFb4yWjv355X+PKK2kk7LA3KturLGbXUfZy7FUKKJoHvO2zHQGKnCBaQ1hcMFOvtTRRS0xKrojP6ruT+kPAjyvH7ytchiGrn88TvyPkKl/GkYuXiCr18+bgpeS3mUhT97IieTdSfPgNkBOOW6FAL3z0g7OavzV0H4RFPDwUzcKU1mv4lUuNv6zWfT6l++ZonIYNhGAoL5DvlFNScUn4LqKM4jup091FG15GddmlbHWbRmyjQS3GcY4d6gM3uwyjklbyQRm5iQti1xY92EfdWns087aJfplTQfUIpJybxTPyH2/cfJg38pmOymZ700YtNK82lPVhH6tZn5r1bSsglmGYYVFNu0ayI4SDC0o/K2sKiWBAaj8HtMKnot95tD63hMSjSmaFKKp+yRZZSnynWUyLD2VDwVjnFChmv9n1/f+bLGmnfKEDybK6Jk/rbFEpmmvl7RCT61h4RytWUwZPgG/P5akszZIiYNOYiQMYI00XkHgC+32ogUzE+oHu3apgKSQywKXa6yrwcQJXkuR13XODiAfCZYQsKe7J2bpNfTrus1QPAJA8q21nj85XXZSc2x0dRxaumCRFoHx7x4/Um8zTIZYfGTJdVqj7Le3Kb6onh/ihT7W4g8rz0QJs3eCZZehrRt/cT5pOkQXPcB9RDgSjSt3bPEvDUAjBr59nKtWxf0JIHCUm0uJogmP3Q+kqpW7OUPYl4ANs2V3OuP1zRAVlE2aPiuvwHMPeUyc03vdi9hTqcycSIGQlWH9rvf6BQQul61usKaZMf3yNz3hqFFXwQ5FRIjces+sxIvejo3zahnvykJssmWBgnFCmX+zUVjDqJwg1tuPLWu2KVqyvw//Lu5nQnzf/gOheB5WWj+gJak8unx5u2QYPSLlldThHjoAJch+xCx05D9rFG5Ktq71QX49QO8QDaTZYr8U29azAIxh/a2jZDC/h57s+D9R7DPE+wfFtt1j0eC207RvvAVrxbeRGKQjM28oEmPZaQln3/q1VCZQsjrjkoSqxIMYu9EKjxIaaunF4JehWPZRL7L8FE0fiz5s0vJqeQ/c8x4psIzPlwBcXwxnX8iZHkFt2VJhh4HpkiTFN9ougWA9qS4mxTeBJio0QwgxbCrlY486kBwJkeKPj9g1AKS1LLMbQHM406F8OzgNE/1Xy5uk8Df9Vli8nnbivOfyyFAOU1dFHKj0EgjvK2EIIAyKuRYaCIy19vTd+dl/Rl7NNs3cd2WuceE1Rc8TjXcg4IzOV2bVqEcnoTCcqG/FVMDdsdP/10wtcrrc8REiv0ybo8oMVDBTdeTJK/Qt27Fd//FPPomnlHrssy5d31Dm16Uaw0NJIB4D/wcPv+MXnL7ESrYT25UG8+hQRmOH0icFoAC4RUrAnyv8f2wvxUNXpoIlvhLNqVPgxF5Po+ozx2QGAuFljoGbXz+BWXv6YA61UDh9VwwA0CTYec2/lL3lOLzDNtyWZPo7ewCn8hVaImowcZnmqTogWe8TsDP1druAkoClf+J+TzRsUNqoA1geCCwJYQeMUmxwAkr9nsLN99fTBeNu+twuX7jtEVZcfqoJSL5TRQocG2QPXuxKpPoHPb1dpoiIcA+UZyFSUZtmB17Us5z2Wuc+mmaXdH6pYV+foNI99BRvl1GbYWbrs+JPf/0SPOEEnjvDiwG4FWcn3vFtUq5BhSgVeTXKnU9LcPSWyyjHo8A3Qx1MXbHIKbkufGYSGdeC+8ar7sDRETeekWzwGSS7Xf2x+N6au+eXrfWaDbdlX74mewpEIz94weQcU4KHi4NdWttrN3NGtg9ufHegn5ARLdxMVV4xw/7vt+cLHuC7cSCzU1IWmdkTETx+pbSScYrUA0DWBuoAwVhfKobD6C7/P5WSADQncvRhpn1nmaGc6yaYayfzHPfrIs+82KbQxOQ//6hdTNEPyBLZc+k8xQb/1DHbdr9DFojKkJBR8bNBM2xivheBkMgsmYtKjweI2eoipxunpJTM6BeH38fZLf+SOa/iY8jAKSHmK7vUFD/xzXV/IJ2gSNEdidTKwy0aGTXm1J1XYf1FiJF8Ly4+3dOekkY1PKXdRWYfaujepdu8HKPGOom6JpPixuHII+LuY+DJOGTGjEaJvOaBGYR6PBEWiKn1cav713jQ0h//9AKx/BbEg82JKqhfR5u51O6pnAE+6EUKXDwYqI4og1ofw6VEFNq8yPx+4iA51t7g65iUWXoN37SsEBp9q5kPEsiNg40SbaVcCazp8Fbzh1scnEZu3yxH/ZopS32AMCRXgs9RePzLho7jBIWMQYhVTSTGS0/Q9X/r3gMBruYAAAAAAAAAA"
  , ZS = "/assets/sponsor-knightsquad-BfXVAxjG.webp"
  , JS = "/assets/sponsor-xss-rat-DnMfe2m3.webp"
  , eT = "/assets/sponsor-metactf-skillbit-BIXc30t1.webp"
  , tT = "/assets/sponsor-blackperl-dfir-Nd77VOFw.webp"
  , nT = "/assets/sponsor-cyberinfoga-BdusX7RB.webp"
  , rT = "/assets/sponsor-thundercipher-CMlHBLp3.webp"
  , iT = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='utf-8'?%3e%3c!--%20Generator:%20Adobe%20Illustrator%2027.5.0,%20SVG%20Export%20Plug-In%20.%20SVG%20Version:%206.00%20Build%200)%20--%3e%3csvg%20version='1.1'%20id='Layer_1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20x='0px'%20y='0px'%20viewBox='0%200%202000%20796'%20style='enable-background:new%200%200%202000%20796;'%20xml:space='preserve'%3e%3cstyle%20type='text/css'%3e%20.st0{fill-rule:evenodd;clip-rule:evenodd;fill:%231C4980;}%20%3c/style%3e%3cg%3e%3cpath%20class='st0'%20d='M1008.9,342.7c-0.6-28.8-20.4-43-59.9-43c-28.8,0-48.1,11.9-48.1,29.4c0,13,5.7,17.5,28.8,24.9l105.2,30%20c41.8,12.4,62.8,39,62.8,80.3c0,31.1-14.1,61.1-37.9,79.7c-23.8,18.7-57.7,28.3-101.8,28.3c-97.3,0-148.7-36.2-151-106.3h81.4%20c3.4,17,7.4,23.8,15.8,30c10.7,7.9,27.1,11.3,49.2,11.3c38.5,0,61.6-11.9,61.6-31.1c0-13-7.4-19.2-27.7-26l-99-30.5%20c-31.1-10.2-40.7-15.3-52-26.6c-11.3-12.4-17.5-30.5-17.5-52c0-65.6,50.3-106.3,131.8-106.3c86,0,138,40.7,139.1,108L1008.9,342.7z%20'/%3e%3cpath%20class='st0'%20d='M1297.3,300.9h-46.4v173.6c0,28.3,5.1,35.1,27.1,35.1c6.8,0,10.7-0.6,19.2-1.7v57.7%20c-15.3,4.5-28.8,6.2-48.1,6.2c-54.3,0-81.4-24.9-81.4-75.2V300.3H1127v-54.9h40.7V160h83.1v85.4h46.4v55.5H1297.3z'/%3e%3cpath%20class='st0'%20d='M1647.4,405.5c0,102.9-60.5,166.8-158.4,166.8c-98.4,0-158.3-63.9-158.3-169.1c0-104.6,59.9-169.1,157.8-169.1%20C1589.1,234.1,1647.4,297.5,1647.4,405.5L1647.4,405.5z%20M1413.8,403.2c0,61.6,30,102.4,75.2,102.4c44.7,0,75.2-41.3,75.2-101.2%20c0-62.8-29.4-103.5-75.2-103.5C1444.3,300.9,1413.8,342.1,1413.8,403.2z'/%3e%3cpath%20class='st0'%20d='M1777.2,286.7c20.4-35.6,48.6-52.6,88.8-52.6c38.5,0,78,20.4,99.5,50.3c21.5,29.4,34.5,74.6,34.5,119.3%20c0,96.7-57.1,169.1-134,169.1c-40.2,0-69-16.4-88.8-52v166.8h-83.1V239.8h83.1V286.7L1777.2,286.7z%20M1777.2,403.8%20c0,59.4,27.7,99.5,70.1,99.5c41.3,0,70.1-40.2,70.1-98.4c0-61.6-27.7-101.8-70.1-101.8C1804.9,303.7,1777.2,343.8,1777.2,403.8z'/%3e%3cpath%20class='st0'%20d='M397.6,0.4C178.6,0.4,0,179,0,398s178.6,397.6,397.6,397.6S795.2,617,795.2,398C795.1,179,616.5,0.4,397.6,0.4%20z%20M357.7,559h-82.6v-37.3c-23.8,36.2-52.6,51.5-96.1,51.5c-69,0-107.5-39.6-107.5-110.3V240.6h83.1v204.7%20c0,38.5,17.5,57.1,53.2,57.1c40.7,0,66.7-24.9,66.7-62.8V240h83.1v319H357.7z%20M640.5,559V362.2c0-37.9-17.5-57.1-53.2-57.1%20c-40.7,0-66.7,24.9-66.7,62.8V559h-83.1V240h82.6v0.6v45.8c23.8-36.2,52.6-51.5,96.1-51.5c69,0,107.5,39.6,107.5,110.3V559H640.5z'%20/%3e%3c/g%3e%3c/svg%3e"
  , sT = "/assets/sponsor-cyberhx-CbtQvptY.webp"
  , td = [{
    name: "Altered Security",
    url: "https://alteredsecurity.com",
    logo: GS
}, {
    name: "CWL / CyberWarFare Labs",
    url: "https://cyberwarfare.live",
    logo: QS
}, {
    name: "Stellar Data Recovery",
    url: "https://stellarinfo.com",
    logo: KS
}, {
    name: "KnightSquad",
    url: "https://knightsquad.academy",
    logo: ZS
}, {
    name: "XSS Rat",
    url: "https://thexssrat.gumroad.com",
    logo: JS
}, {
    name: "MetaCTF / Skillbit",
    url: "https://skillbit.com",
    logo: eT
}, {
    name: "BlackPerl DFIR",
    url: "https://blackperldfir.com",
    logo: tT
}, {
    name: "Cyberinfoga",
    url: "https://cyberinfoga.com",
    logo: nT
}, {
    name: "ThunderCipher",
    url: "https://thundercipher.in",
    logo: rT
}]
  , nd = {
    name: "INE Security",
    tag: "In Association With",
    logo: k1
}
  , xu = {
    name: "Unstop",
    tag: "Registration Partner",
    url: "https://unstop.com/",
    logo: iT
}
  , ku = {
    name: "CyberHx",
    tag: "Powered By",
    url: "https://www.cyberhx.com",
    logo: sT
}
  , oT = 3;
function lT() {
    const a = li()
      , n = J.useRef(null)
      , r = J.useRef(null)
      , i = J.useRef(null)
      , o = J.useRef(null)
      , u = J.useRef(null)
      , [c,d] = J.useState(!1);
    xS(n, r, i, a),
    TS(o, u, a);
    const p = [td, [...td].reverse()];
    return g.jsxs("section", {
        ref: n,
        id: "sponsors",
        className: He.section,
        "aria-label": "Sponsors",
        children: [g.jsxs("div", {
            className: He.inner,
            children: [g.jsxs("div", {
                ref: o,
                className: He.prizePool,
                children: [g.jsx("p", {
                    className: He.prizeEyebrow,
                    children: "The Reward"
                }), g.jsxs("p", {
                    className: He.prizeAmount,
                    children: ["Prizes Worth ", g.jsx("span", {
                        ref: u,
                        children: "₹1 Cr+"
                    })]
                }), g.jsx("p", {
                    className: He.prizeSub,
                    children: "Cash, certifications, and in-kind goodies across the online qualifier and the offline final."
                })]
            }), g.jsx("p", {
                className: He.eyebrow,
                children: "Allies of the Arena"
            }), g.jsx("h2", {
                className: He.heading,
                children: "Official Partners"
            }), g.jsxs("div", {
                className: He.specialStack,
                children: [g.jsxs("button", {
                    type: "button",
                    className: `${He.specialCard} ${He.specialCardLead}`,
                    "aria-haspopup": "dialog",
                    onClick: () => d(!0),
                    children: [g.jsx("span", {
                        className: He.specialTag,
                        children: nd.tag
                    }), g.jsx("img", {
                        className: He.specialLogoLead,
                        src: nd.logo,
                        alt: nd.name
                    }), g.jsx(S1, {
                        label: "What INE brings"
                    })]
                }), g.jsxs("div", {
                    className: He.specialRow,
                    children: [g.jsxs("a", {
                        href: ku.url,
                        target: "_blank",
                        rel: "noreferrer noopener",
                        className: `${He.specialCard} ${He.specialCardLead}`,
                        children: [g.jsx("span", {
                            className: He.specialTag,
                            children: ku.tag
                        }), g.jsx("span", {
                            className: He.lightTile,
                            children: g.jsx("img", {
                                className: He.specialLogo,
                                src: ku.logo,
                                alt: ku.name
                            })
                        })]
                    }), g.jsxs("a", {
                        href: xu.url,
                        target: "_blank",
                        rel: "noreferrer noopener",
                        className: `${He.specialCard} ${He.specialCardLead}`,
                        children: [g.jsx("span", {
                            className: He.specialTag,
                            children: xu.tag
                        }), g.jsx("span", {
                            className: He.lightTile,
                            children: g.jsx("img", {
                                className: He.specialLogo,
                                src: xu.logo,
                                alt: xu.name
                            })
                        })]
                    })]
                })]
            }), g.jsx("div", {
                ref: r,
                className: He.marqueeViewport,
                "data-static": a || void 0,
                style: {
                    "--marquee-duration": `${td.length * oT}s`
                },
                children: p.map( (m, _) => {
                    const y = a ? m : [...m, ...m]
                      , x = _ === 1;
                    return g.jsx("div", {
                        className: He.marqueeTrack,
                        "data-dir": _ === 1 ? "reverse" : void 0,
                        children: y.map( (w, S) => {
                            const k = S >= m.length
                              , E = x || k;
                            return g.jsx("a", {
                                href: w.url,
                                target: "_blank",
                                rel: "noreferrer noopener",
                                className: He.logoTile,
                                "aria-hidden": E || void 0,
                                tabIndex: E ? -1 : void 0,
                                "aria-label": w.name,
                                children: g.jsx("img", {
                                    className: He.logoImg,
                                    src: w.logo,
                                    alt: E ? "" : w.name,
                                    loading: "lazy"
                                })
                            }, `${w.name}-${S}`)
                        }
                        )
                    }, _)
                }
                )
            }), g.jsxs("div", {
                ref: i,
                className: He.ctaBlock,
                children: [g.jsx("p", {
                    className: He.ctaEyebrow,
                    children: "Looking for Sponsors"
                }), g.jsx("p", {
                    className: He.ctaCopy,
                    children: "Support the arena. Fuel the next generation of cyber defenders."
                }), g.jsx("a", {
                    href: `mailto:${Gi}`,
                    className: He.ctaButton,
                    children: "partner with pinaka"
                })]
            })]
        }), c && g.jsx(lh, {
            docKey: "ine",
            onClose: () => d(!1)
        })]
    })
}
oe.registerPlugin(de);
const aT = "0 0 40 1000"
  , uT = "M20,0 L20,1000";
function cT(a, n, r, i) {
    J.useLayoutEffect( () => {
        if (!a.current || !n.current)
            return;
        const o = n.current.ownerSVGElement
          , u = r.current.filter(d => d !== null);
        if (!u.length || !o)
            return;
        if (o.setAttribute("viewBox", aT),
        n.current.setAttribute("d", uT),
        i) {
            oe.set(n.current, {
                strokeDasharray: "none",
                strokeDashoffset: 0
            });
            return
        }
        const c = oe.context( () => {
            const d = n.current.getTotalLength();
            oe.set(n.current, {
                strokeDasharray: d,
                strokeDashoffset: d
            }),
            oe.set(u, {
                opacity: 0,
                scale: .6
            }),
            de.create({
                trigger: a.current,
                start: "top 70%",
                once: !0,
                onEnter: () => {
                    const p = oe.timeline();
                    p.to(n.current, {
                        strokeDashoffset: 0,
                        duration: .9,
                        ease: "power2.out"
                    }),
                    p.to(u, {
                        opacity: 1,
                        scale: 1,
                        duration: .5,
                        ease: "back.out(2)",
                        stagger: .12
                    }, .15)
                }
            })
        }
        , a);
        return () => c.revert()
    }
    , [i])
}
const fT = "_section_wuw9j_1"
  , dT = "_inner_wuw9j_7"
  , hT = "_eyebrow_wuw9j_14"
  , pT = "_heading_wuw9j_39"
  , mT = "_track_wuw9j_50"
  , gT = "_lineSvg_wuw9j_63"
  , _T = "_line_wuw9j_63"
  , vT = "_stage_wuw9j_81"
  , yT = "_node_wuw9j_96"
  , wT = "_nodeRing_wuw9j_103"
  , xT = "_nodeCore_wuw9j_126"
  , kT = "_stageText_wuw9j_139"
  , ST = "_tag_wuw9j_155"
  , TT = "_date_wuw9j_166"
  , CT = "_label_wuw9j_176"
  , ET = "_copy_wuw9j_185"
  , un = {
    section: fT,
    inner: dT,
    eyebrow: hT,
    heading: pT,
    track: mT,
    lineSvg: gT,
    line: _T,
    stage: vT,
    node: yT,
    nodeRing: wT,
    nodeCore: xT,
    stageText: kT,
    tag: ST,
    date: TT,
    label: CT,
    copy: ET
}
  , Md = [{
    dateISO: "2026-10-01",
    date: "Oct 1, 2026",
    tag: "Registration Open",
    label: "Registration Opens",
    copy: "Entries go live for everyone: students, professionals, CTF players, researchers. Solo or team. Discord onboarding and briefing packs released."
}, {
    dateISO: "2026-10-30",
    date: "Oct 30, 2026 · 23:59 IST / 18:29 UTC",
    tag: "Deadline",
    label: "Registration Closes",
    copy: "Final cutoff for entries. Rosters and credentials locked, challenge infrastructure verified."
}, {
    dateISO: "2026-10-31",
    date: "Oct 31 – Nov 1, 2026 · 10:00 IST / 04:30 UTC",
    tag: "Qualifier",
    label: "Online Qualification Round",
    copy: "The online arena opens. Jeopardy-style challenges across every category, points on each valid flag. Top 10 teams advance."
}, {
    dateISO: "2026-11-02",
    date: "Nov 2, 2026 · 23:59 IST / 18:29 UTC",
    tag: "Deadline",
    label: "Write-up Submission",
    copy: "Write-ups are mandatory. Last window to submit one documenting your approach and methodology. Teams without a write-up are not considered."
}, {
    dateISO: "2026-11-04",
    date: "Nov 4, 2026",
    tag: "Results",
    label: "Qualifier Results",
    copy: "Scores verified, write-ups reviewed, and the Top 10 finalist teams announced."
}, {
    dateISO: "2026-11-28",
    date: "Nov 28, 2026 · 10:00 IST / 04:30 UTC",
    tag: "Grand Final",
    label: "Offline Final · 12 Hours",
    copy: "Top 10 teams compete on-site at NFSU Chennai across Jeopardy, King of the Hill, and Case Study Scenarios. Cumulative score decides the champion."
}];
function PT(a) {
    let n = -1;
    for (let r = 0; r < Md.length; r++)
        new Date(Md[r].dateISO).getTime() <= a && (n = r);
    return n
}
function NT() {
    const a = li()
      , n = J.useRef(null)
      , r = J.useRef(null)
      , i = J.useRef([])
      , [o] = J.useState( () => PT(Date.now()));
    return cT(n, r, i, a),
    g.jsxs("section", {
        ref: n,
        id: "timeline",
        className: un.section,
        "aria-label": "Event Timeline",
        children: [g.jsx(x1, {
            id: "battlefield-embers-timeline"
        }), g.jsxs("div", {
            className: un.inner,
            children: [g.jsx("p", {
                className: un.eyebrow,
                children: "The Campaign"
            }), g.jsx("h2", {
                className: un.heading,
                children: "Timeline"
            }), g.jsxs("div", {
                className: un.track,
                children: [g.jsx("svg", {
                    className: un.lineSvg,
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: g.jsx("path", {
                        ref: r,
                        className: un.line
                    })
                }), Md.map( (u, c) => g.jsxs("div", {
                    className: un.stage,
                    "data-active": c === o,
                    children: [g.jsxs("div", {
                        ref: d => {
                            i.current[c] = d
                        }
                        ,
                        className: un.node,
                        "aria-hidden": "true",
                        children: [g.jsx("span", {
                            className: un.nodeRing
                        }), g.jsx("span", {
                            className: un.nodeCore,
                            children: String(c + 1).padStart(2, "0")
                        })]
                    }), g.jsxs("div", {
                        className: un.stageText,
                        children: [g.jsx("p", {
                            className: un.date,
                            children: u.date
                        }), g.jsx("p", {
                            className: un.tag,
                            children: u.tag
                        }), g.jsx("h3", {
                            className: un.label,
                            children: u.label
                        }), g.jsx("p", {
                            className: un.copy,
                            children: u.copy
                        })]
                    })]
                }, u.label))]
            })]
        })]
    })
}
const bT = "_section_e0ysv_1"
  , MT = "_inner_e0ysv_9"
  , RT = "_eyebrow_e0ysv_20"
  , LT = "_heading_e0ysv_41"
  , jT = "_list_e0ysv_51"
  , OT = "_item_e0ysv_73"
  , AT = "_node_e0ysv_81"
  , DT = "_nodeCore_e0ysv_91"
  , IT = "_card_e0ysv_104"
  , zT = "_question_e0ysv_113"
  , FT = "_answer_e0ysv_122"
  , Br = {
    section: bT,
    inner: MT,
    eyebrow: RT,
    heading: LT,
    list: jT,
    item: OT,
    node: AT,
    nodeCore: DT,
    card: IT,
    question: zT,
    answer: FT
}
  , WT = [{
    q: "Who can participate?",
    a: "Everyone. Undergraduate and postgraduate students, cybersecurity enthusiasts, CTF players, security researchers, working professionals, anyone with an interest in cybersecurity. No specific academic or professional background is required."
}, {
    q: "What is the competition structure?",
    a: "Two stages. Stage 1 is an online, Jeopardy-style qualification round open to everyone. The Top 10 teams advance to Stage 2, the offline final at NFSU Chennai, which runs Jeopardy, King of the Hill, and Case Study Scenarios with cumulative scoring."
}, {
    q: "What categories are covered?",
    a: "Web, Digital Forensics, Reverse Engineering, Cryptography, OSINT, Boot2Root, Steganography, and Sanity & Misc, 77 challenges across the set, plus live Special Challenges from sponsors. See the Domains section above."
}, {
    q: "Can I compete solo or do I need a team?",
    a: "Both. Solo entries and teams are welcome. The online round identifies the Top 10 teams for the offline final."
}, {
    q: "What are the key dates?",
    a: "Registration runs October 1 to October 30, 2026 (closes 23:59 IST, 18:29 UTC). Online qualifier October 31 to November 1, starting 10:00 IST (04:30 UTC). Write-ups due November 2, 23:59 IST (18:29 UTC). Qualifier results November 4. Offline final November 28, 10:00 IST (04:30 UTC), a 12-hour round at NFSU Chennai. Full schedule in the Timeline section."
}, {
    q: "Are write-ups mandatory?",
    a: "Yes. Every participant must submit one documenting their approach and methodology. They are accepted until November 2, 23:59 IST (18:29 UTC), and teams without a write-up are not considered for the final."
}, {
    q: "How do I register?",
    a: g.jsxs(g.Fragment, {
        children: ["Registration opens October 1, 2026, via", " ", g.jsx("a", {
            href: Xu,
            target: "_blank",
            rel: "noreferrer noopener",
            children: "Unstop"
        }), ". Briefing packs and updates are shared through the official Discord, join using the link below to stay updated."]
    })
}, {
    q: "Where can I get support?",
    a: "Reach the organizing team at NFSU Chennai through Discord or email, see the Contact section below."
}];
function BT() {
    return g.jsx("section", {
        id: "faq",
        className: Br.section,
        "aria-label": "Frequently Asked Questions",
        children: g.jsxs("div", {
            className: Br.inner,
            children: [g.jsx("p", {
                className: Br.eyebrow,
                children: "Briefing"
            }), g.jsx("h2", {
                className: Br.heading,
                children: "Frequently Asked Questions"
            }), g.jsx("div", {
                className: Br.list,
                children: WT.map( (a, n) => g.jsxs("div", {
                    className: Br.item,
                    children: [g.jsx("div", {
                        className: Br.node,
                        "aria-hidden": "true",
                        children: g.jsx("span", {
                            className: Br.nodeCore,
                            children: String(n + 1).padStart(2, "0")
                        })
                    }), g.jsxs("div", {
                        className: Br.card,
                        children: [g.jsx("h3", {
                            className: Br.question,
                            children: a.q
                        }), g.jsx("p", {
                            className: Br.answer,
                            children: a.a
                        })]
                    })]
                }, a.q))
            })]
        })
    })
}
function T1({className: a}) {
    return g.jsxs("svg", {
        className: a,
        viewBox: "0 0 24 24",
        fill: "none",
        "aria-hidden": "true",
        children: [g.jsx("path", {
            d: "M8.5 9.5c-.6 0-1.1.6-1.1 1.3s.5 1.3 1.1 1.3 1.1-.6 1.1-1.3-.5-1.3-1.1-1.3Zm7 0c-.6 0-1.1.6-1.1 1.3s.5 1.3 1.1 1.3 1.1-.6 1.1-1.3-.5-1.3-1.1-1.3Z",
            fill: "currentColor"
        }), g.jsx("path", {
            d: "M17.5 5.5c-1.2-.6-2.4-1-3.7-1.2l-.2.4c1.1.3 2.1.7 3 1.3-2.8-1.3-6.4-1.3-9.2 0 .9-.6 1.9-1 3-1.3l-.2-.4c-1.3.2-2.5.6-3.7 1.2-2 3-2.5 5.9-2.3 8.8 1.3 1 2.9 1.7 4.5 2.1l.6-1c-.8-.3-1.5-.6-2.2-1.1.2.1.4.3.5.4 2.9 1.3 6 1.3 8.9 0 .2-.1.4-.2.5-.4-.7.5-1.4.8-2.2 1.1l.6 1c1.6-.4 3.2-1.1 4.5-2.1.3-3.3-.6-6.2-2.3-8.8Z",
            stroke: "currentColor",
            strokeWidth: "0.6",
            strokeLinejoin: "round"
        })]
    })
}
function C1({className: a}) {
    return g.jsxs("svg", {
        className: a,
        viewBox: "0 0 24 24",
        fill: "none",
        "aria-hidden": "true",
        children: [g.jsx("rect", {
            x: "4",
            y: "4",
            width: "16",
            height: "16",
            rx: "4.5",
            stroke: "currentColor",
            strokeWidth: "1.4"
        }), g.jsx("circle", {
            cx: "12",
            cy: "12",
            r: "3.6",
            stroke: "currentColor",
            strokeWidth: "1.4"
        }), g.jsx("circle", {
            cx: "16.6",
            cy: "7.4",
            r: "1",
            fill: "currentColor"
        })]
    })
}
function E1({className: a}) {
    return g.jsxs("svg", {
        className: a,
        viewBox: "0 0 24 24",
        fill: "none",
        "aria-hidden": "true",
        children: [g.jsx("rect", {
            x: "4",
            y: "4",
            width: "16",
            height: "16",
            rx: "2.5",
            stroke: "currentColor",
            strokeWidth: "1.4"
        }), g.jsx("circle", {
            cx: "8.2",
            cy: "8.4",
            r: "1.15",
            fill: "currentColor"
        }), g.jsx("path", {
            d: "M8.2 11v5.2M12 11v5.2M12 13.1c0-1.2.9-2.1 2-2.1s2 .9 2 2.1v3.1",
            stroke: "currentColor",
            strokeWidth: "1.4",
            strokeLinecap: "round"
        })]
    })
}
function UT({className: a}) {
    return g.jsxs("svg", {
        className: a,
        viewBox: "0 0 24 24",
        fill: "none",
        "aria-hidden": "true",
        children: [g.jsx("rect", {
            x: "4",
            y: "5.5",
            width: "16",
            height: "13",
            rx: "2",
            stroke: "currentColor",
            strokeWidth: "1.4"
        }), g.jsx("path", {
            d: "M4.8 6.5 12 12l7.2-5.5",
            stroke: "currentColor",
            strokeWidth: "1.4",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        })]
    })
}
function HT({className: a}) {
    return g.jsxs("svg", {
        className: a,
        viewBox: "0 0 24 24",
        fill: "none",
        "aria-hidden": "true",
        children: [g.jsx("path", {
            d: "M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21Z",
            stroke: "currentColor",
            strokeWidth: "1.4",
            strokeLinejoin: "round"
        }), g.jsx("circle", {
            cx: "12",
            cy: "9.5",
            r: "2.4",
            stroke: "currentColor",
            strokeWidth: "1.4"
        })]
    })
}
function VT({className: a}) {
    return g.jsx("svg", {
        className: a,
        viewBox: "0 0 24 24",
        fill: "none",
        "aria-hidden": "true",
        children: g.jsx("path", {
            d: "M6 4.5h3l1.5 3.8-1.9 1.6a10 10 0 0 0 4.9 4.9l1.6-1.9 3.8 1.5v3a1.5 1.5 0 0 1-1.6 1.5C10.9 18.6 5.4 13.1 4.5 6.1A1.5 1.5 0 0 1 6 4.5Z",
            stroke: "currentColor",
            strokeWidth: "1.4",
            strokeLinejoin: "round"
        })
    })
}
function P1({className: a}) {
    return g.jsxs("svg", {
        className: a,
        viewBox: "0 0 24 24",
        fill: "none",
        "aria-hidden": "true",
        children: [g.jsx("path", {
            d: "M12 4a8 8 0 0 0-6.9 12l-1 3.6 3.7-1A8 8 0 1 0 12 4Z",
            stroke: "currentColor",
            strokeWidth: "1.4"
        }), g.jsx("path", {
            d: "M9 9.6c.2-.5.4-.5.7-.5h.5c.2 0 .4 0 .6.5l.5 1.2c.1.2 0 .4-.1.6l-.4.5c-.1.2-.1.3 0 .5.4.7 1.1 1.4 1.9 1.8.2.1.3.1.5-.1l.5-.5c.2-.2.4-.2.6-.1l1.1.6c.2.1.3.3.3.5 0 .8-.7 1.4-1.5 1.4-2.6 0-5.2-2.6-5.2-5.2 0-.5.1-.9.4-1.2Z",
            fill: "currentColor"
        })]
    })
}
const $T = "_section_1qp12_1"
  , YT = "_inner_1qp12_7"
  , XT = "_infoCol_1qp12_23"
  , qT = "_eyebrow_1qp12_29"
  , GT = "_heading_1qp12_48"
  , QT = "_copy_1qp12_56"
  , KT = "_infoList_1qp12_67"
  , ZT = "_infoRow_1qp12_77"
  , JT = "_infoIcon_1qp12_83"
  , eC = "_infoLabel_1qp12_99"
  , tC = "_infoValue_1qp12_108"
  , nC = "_infoValueLink_1qp12_116"
  , rC = "_socials_1qp12_125"
  , iC = "_socialLink_1qp12_131"
  , sC = "_mapWrap_1qp12_153"
  , oC = "_map_1qp12_153"
  , qe = {
    section: $T,
    inner: YT,
    infoCol: XT,
    eyebrow: qT,
    heading: GT,
    copy: QT,
    infoList: KT,
    infoRow: ZT,
    infoIcon: JT,
    infoLabel: eC,
    infoValue: tC,
    infoValueLink: nC,
    socials: rC,
    socialLink: iC,
    mapWrap: sC,
    map: oC
};
function lC() {
    return g.jsx("section", {
        id: "contact",
        className: qe.section,
        "aria-label": "Contact Us",
        children: g.jsxs("div", {
            className: qe.inner,
            children: [g.jsxs("div", {
                className: qe.infoCol,
                children: [g.jsx("p", {
                    className: qe.eyebrow,
                    children: "Still Have Questions?"
                }), g.jsx("h2", {
                    className: qe.heading,
                    children: "Get in Touch with the Organizers"
                }), g.jsx("p", {
                    className: qe.copy,
                    children: "For registration help, sponsorship inquiries, or anything else about Pinaka CTF, reach out below. The organizing team at NFSU Chennai is ready to assist."
                }), g.jsxs("ul", {
                    className: qe.infoList,
                    children: [g.jsxs("li", {
                        className: qe.infoRow,
                        children: [g.jsx("span", {
                            className: qe.infoIcon,
                            "aria-hidden": "true",
                            children: g.jsx(HT, {})
                        }), g.jsxs("span", {
                            children: [g.jsx("span", {
                                className: qe.infoLabel,
                                children: "Venue:"
                            }), g.jsx("a", {
                                className: qe.infoValueLink,
                                href: oy,
                                target: "_blank",
                                rel: "noreferrer noopener",
                                children: g.jsx("span", {
                                    className: qe.infoValue,
                                    children: Um
                                })
                            })]
                        })]
                    }), g.jsxs("li", {
                        className: qe.infoRow,
                        children: [g.jsx("span", {
                            className: qe.infoIcon,
                            "aria-hidden": "true",
                            children: g.jsx(UT, {})
                        }), g.jsxs("a", {
                            className: qe.infoValueLink,
                            href: `mailto:${Gi}`,
                            children: [g.jsx("span", {
                                className: qe.infoLabel,
                                children: "Email:"
                            }), g.jsx("span", {
                                className: qe.infoValue,
                                children: Gi
                            })]
                        })]
                    }), g.jsxs("li", {
                        className: qe.infoRow,
                        children: [g.jsx("span", {
                            className: qe.infoIcon,
                            "aria-hidden": "true",
                            children: g.jsx(VT, {})
                        }), g.jsxs("a", {
                            className: qe.infoValueLink,
                            href: Lu,
                            target: "_blank",
                            rel: "noreferrer noopener",
                            children: [g.jsx("span", {
                                className: qe.infoLabel,
                                children: "WhatsApp:"
                            }), g.jsx("span", {
                                className: qe.infoValue,
                                children: "Join our community"
                            })]
                        })]
                    })]
                }), g.jsxs("div", {
                    className: qe.socials,
                    children: [g.jsx("a", {
                        className: qe.socialLink,
                        href: Ld,
                        target: "_blank",
                        rel: "noreferrer noopener",
                        "aria-label": "Discord",
                        children: g.jsx(T1, {})
                    }), g.jsx("a", {
                        className: qe.socialLink,
                        href: Od,
                        target: "_blank",
                        rel: "noreferrer noopener",
                        "aria-label": "Instagram",
                        children: g.jsx(C1, {})
                    }), g.jsx("a", {
                        className: qe.socialLink,
                        href: Lu,
                        target: "_blank",
                        rel: "noreferrer noopener",
                        "aria-label": "WhatsApp",
                        children: g.jsx(P1, {})
                    }), g.jsx("a", {
                        className: qe.socialLink,
                        href: jd,
                        target: "_blank",
                        rel: "noreferrer noopener",
                        "aria-label": "LinkedIn",
                        children: g.jsx(E1, {})
                    })]
                })]
            }), g.jsx("div", {
                className: qe.mapWrap,
                children: g.jsx("iframe", {
                    className: qe.map,
                    title: `Map: ${Um}`,
                    src: ly,
                    allowFullScreen: !0,
                    loading: "lazy",
                    referrerPolicy: "strict-origin-when-cross-origin"
                })
            })]
        })
    })
}
const aC = "data:image/webp;base64,UklGRtYFAABXRUJQVlA4WAoAAAAQAAAANAAAKwAAQUxQSCcCAAANCUVtG0kaOa/hD3kPChH9jzVTwRHUN2go1bbt2laI/vXmfANfQUfAbLu+2yjTrgAEREwAA7dt41TxfOwnX4Wv/WZr9o2+ZdNP+sXPfiU+52Pr05oXjC2df///7we3WG2HnX3v87l3XjPbxqw5FpbmTBytN262rW2xmp3P2VmNrPOGz9+TIMMgEQXac9/mhjhrbhdpBxK6z71tDNXMXN20s3nQ7IllY8sDZttaHvZ0m2sBOJQ10TJqGZsazdUMQImx1lZaUwuUzTzMHpLWzGDsOFaSBtfmCVJrMzMoc/LE2bU8LxruLItVRBJssqsnPnLZw0lBWrDMdp7YijHGIlZiaVlb8MRAM6xpqj3YlhsZmOdkmlIJMk1rw6TnL0KbcoxjwhDYizVaWqTcgxgaMHgxKwVrysgb2Kv/pBZlsgdrAtxXfWlHHrDaxIK09VST4OECg4G8gaaJqQO4mlkolu1VbzFCjWvL2jLKi02L2ISzMQxrO2Ktp58mtWFCZmNM1sI8MZtCs7EyxqJNYGyek2Nmq2FjDbH0kCyAQJiNDTuINNnYehELLmuaS4Uow8brGtOmbYgi0di65AnBDls2jSS0nL+ndr2i3NaIpRNBU+PKKzJZQztOIEDG5gVNBuJUmrHQVt5kgZQjczVQW+YtmmUdZ+Vqk2U18h5r1FKb+5Boad5lMrXGsp2JlrdZGjZsY1KTf8YAu2Mkji+A2cYm6uwLycwWTvWmAABWUDggiAMAAHARAJ0BKjUALAA+KRCHQiGhCgVXVAwBQloAIJvYIs28NGJhSbavzAfsV1M/OM/s3Woeg15YH7X/CV+4/pb1jXmv8vexGVH+85lnGXdGU42DB16g/6HuE/yT+r/740aHb90a5v/8+RqDkNB9TUuZTUuMmrZX7kokXum+4XzOYC9pRH1iWkaPtYqHWBtlAwXhrzubIAAA/v/+ZijXC5xD3L+nfFnJq+FlvQR0l/+sl9stTgXG7nX9MN4LQ/MZ+qZ/75Ne+Uxe7ux/+8r4L5SwAYvBIFHKw/8zC/H3jamt6n/3fbrtReY8P3cn4Cls+7mHHSoG6iKFez5nd7LZ+P5+p8BN1X3uGEhv/ikLMDCDk+ch78hee04347lzGQZTP3fACd9t85ikB9fr0re0iEi+10h1wSBJhsM992XrGf4QaZ/01pDf86CWuFiglxXmegRBszAF2D3+lff3UDdynrLwrzB9Hz32X+GEDxlf2j2fBRpRQ/qomwIe+LPwsznxxQiMw3EwV9//Wkhfyp374wur8ADA7kdsaHR2UHIenOMJOFHJF//Ev1w//6Rh/xfGMyFzraHn81RhBr/rCsHQB0tEHmfD3223Y0BwwplmXYwFa+xyPU9AeWdhaFX8oa//eTxdH662xTI6pfUmByYvj/GPdJVUTEvmWAHwDPfo3lgCPd46C1mh/aAJ5gOXSMpNvtmx3V2G9abdGY65CwBRyJHqQdNEI4C5xepY/fHYgg51gt2w9wNH735XD1wSOW6eM2lSkZl/qgzO5K5W4KWgaf5XFV9tOtHIYR1EBVXYZViEFr8EofWPPXIzIKsI9fb8J8o/MyblYjFmAq6wA3+/0x2vMI5knZoTP+wbHSixjE+YpIP/r1J0atXD8JVVqaaMoficNno19aGaJN+WJ0Oey3r0Hr+FrWGPDBalXWEJPDGl2FkUO7oK4Jn+5rWwXp1bgnCwZUeVlrcO10e03AyYyyMNjylG41ZV85UZo7lXGeGFCoJyxRTPu5XwQk41Vgaj5ZHGRgeEhzwnj/GZAnjkVDaVhO5ITdgi/Zn5OkZf4dbeEGBbspErLy7wDGlTIczNDf1X6+fVru6bhRvVHb1MccnVak9dnBa7KYZhH75qG/A3ThP+23fxGHp28W8vLPkddftphj++9LmXENNkCcnzl7C+6InCS2JurZO53Dh4Bc0DnD3QybW8VzFiAAA="
  , uC = "/assets/institutional-mha-DEqAUZRs.webp"
  , cC = "_footer_1t22e_1"
  , fC = "_inner_1t22e_31"
  , dC = "_top_1t22e_36"
  , hC = "_brand_1t22e_50"
  , pC = "_lockup_1t22e_57"
  , mC = "_brandIcon_1t22e_63"
  , gC = "_brandWordmark_1t22e_70"
  , _C = "_descriptor_1t22e_91"
  , vC = "_columnTitle_1t22e_100"
  , yC = "_linkList_1t22e_109"
  , wC = "_linkButton_1t22e_119"
  , xC = "_orgLine_1t22e_141"
  , kC = "_mhaLogo_1t22e_155"
  , SC = "_bottom_1t22e_166"
  , TC = "_bottomLeft_1t22e_176"
  , CC = "_shieldIcon_1t22e_186"
  , EC = "_tagline_1t22e_192"
  , PC = "_socials_1t22e_200"
  , NC = "_socialLink_1t22e_205"
  , bC = "_soon_1t22e_229"
  , dt = {
    footer: cC,
    inner: fC,
    top: dC,
    brand: hC,
    lockup: pC,
    brandIcon: mC,
    brandWordmark: gC,
    descriptor: _C,
    columnTitle: vC,
    linkList: yC,
    linkButton: wC,
    orgLine: xC,
    mhaLogo: kC,
    bottom: SC,
    bottomLeft: TC,
    shieldIcon: CC,
    tagline: EC,
    socials: PC,
    socialLink: NC,
    soon: bC
}
  , Sl = {
    target: "_blank",
    rel: "noreferrer noopener"
}
  , MC = [{
    title: "Community",
    links: [{
        label: "Discord",
        href: Ld
    }, {
        label: "WhatsApp",
        href: Lu
    }, {
        label: "Instagram",
        href: Od
    }, {
        label: "LinkedIn",
        href: jd
    }, {
        label: "Leaderboard",
        href: ay
    }]
}, {
    title: "Legal",
    links: [{
        label: "Privacy Policy",
        modal: "privacy"
    }, {
        label: "Terms & Conditions",
        modal: "terms"
    }]
}]
  , RC = new Date().getFullYear();
function LC() {
    const [a,n] = J.useState(null);
    return g.jsxs("footer", {
        className: dt.footer,
        children: [g.jsxs("div", {
            className: dt.inner,
            children: [g.jsxs("div", {
                className: dt.top,
                children: [g.jsxs("div", {
                    className: dt.brand,
                    children: [g.jsxs("div", {
                        className: dt.lockup,
                        children: [g.jsx("img", {
                            className: dt.brandIcon,
                            src: "/logo-640.webp",
                            loading: "lazy",
                            decoding: "async",
                            width: 500,
                            height: 500,
                            alt: "",
                            "aria-hidden": "true"
                        }), g.jsxs("span", {
                            className: dt.brandWordmark,
                            children: [g.jsx("strong", {
                                children: "Pinaka"
                            }), g.jsx("span", {
                                children: "CTF"
                            })]
                        })]
                    }), g.jsx("p", {
                        className: dt.descriptor,
                        children: "A national-level Capture The Flag by NFSU Chennai. Online qualifier from 31 October, offline final on 28 November 2026."
                    }), g.jsx("p", {
                        className: dt.tagline,
                        children: "|| Dharma protects those who protect it. ||"
                    })]
                }), MC.map(r => g.jsxs("div", {
                    children: [g.jsx("p", {
                        className: dt.columnTitle,
                        children: r.title
                    }), g.jsx("ul", {
                        className: dt.linkList,
                        children: r.links.map(i => g.jsx("li", {
                            children: i.modal ? g.jsx("button", {
                                type: "button",
                                className: dt.linkButton,
                                onClick: () => n(i.modal),
                                children: i.label
                            }) : i.href ? g.jsx("a", {
                                href: i.href,
                                ...Sl,
                                children: i.label
                            }) : g.jsxs("span", {
                                className: dt.soon,
                                children: [i.label, " ", g.jsx("em", {
                                    children: "soon"
                                })]
                            })
                        }, i.label))
                    })]
                }, r.title))]
            }), g.jsxs("div", {
                className: dt.orgLine,
                children: [g.jsx("img", {
                    className: dt.mhaLogo,
                    src: uC,
                    width: 360,
                    height: 194,
                    alt: "Ministry of Home Affairs, Government of India"
                }), g.jsx("span", {
                    children: "National Forensic Sciences University · Ministry of Home Affairs, Government of India"
                })]
            }), g.jsxs("div", {
                className: dt.bottom,
                children: [g.jsxs("div", {
                    className: dt.bottomLeft,
                    children: [g.jsx("img", {
                        className: dt.shieldIcon,
                        src: aC,
                        alt: "",
                        "aria-hidden": "true"
                    }), g.jsxs("span", {
                        children: ["© ", RC, " Pinaka CTF. All rights reserved."]
                    })]
                }), g.jsxs("div", {
                    className: dt.socials,
                    children: [g.jsx("a", {
                        className: dt.socialLink,
                        href: Ld,
                        ...Sl,
                        "aria-label": "Discord",
                        children: g.jsx(T1, {})
                    }), g.jsx("a", {
                        className: dt.socialLink,
                        href: Od,
                        ...Sl,
                        "aria-label": "Instagram",
                        children: g.jsx(C1, {})
                    }), g.jsx("a", {
                        className: dt.socialLink,
                        href: jd,
                        ...Sl,
                        "aria-label": "LinkedIn",
                        children: g.jsx(E1, {})
                    }), g.jsx("a", {
                        className: dt.socialLink,
                        href: Lu,
                        ...Sl,
                        "aria-label": "WhatsApp",
                        children: g.jsx(P1, {})
                    })]
                })]
            })]
        }), a && g.jsx(lh, {
            docKey: a,
            onClose: () => n(null)
        })]
    })
}
var Ug = "1.3.26";
function N1(a, n, r) {
    return Math.max(a, Math.min(n, r))
}
function jC(a, n, r) {
    return (1 - r) * a + r * n
}
function OC(a, n, r, i) {
    return jC(a, n, 1 - Math.exp(-r * i))
}
function AC(a, n) {
    return (a % n + n) % n
}
var DC = class {
    constructor() {
        te(this, "isRunning", !1);
        te(this, "value", 0);
        te(this, "from", 0);
        te(this, "to", 0);
        te(this, "currentTime", 0);
        te(this, "lerp");
        te(this, "duration");
        te(this, "easing");
        te(this, "onUpdate")
    }
    advance(a) {
        var r;
        if (!this.isRunning)
            return;
        let n = !1;
        if (this.duration && this.easing) {
            this.currentTime += a;
            const i = N1(0, this.currentTime / this.duration, 1);
            n = i >= 1;
            const o = n ? 1 : this.easing(i);
            this.value = this.from + (this.to - this.from) * o
        } else
            this.lerp ? (this.value = OC(this.value, this.to, this.lerp * 60, a),
            Math.round(this.value) === Math.round(this.to) && (this.value = this.to,
            n = !0)) : (this.value = this.to,
            n = !0);
        n && this.stop(),
        (r = this.onUpdate) == null || r.call(this, this.value, n)
    }
    stop() {
        this.isRunning = !1
    }
    fromTo(a, n, {lerp: r, duration: i, easing: o, onStart: u, onUpdate: c}) {
        this.from = this.value = a,
        this.to = n,
        this.lerp = r,
        this.duration = i,
        this.easing = o,
        this.currentTime = 0,
        this.isRunning = !0,
        u == null || u(),
        this.onUpdate = c
    }
}
;
function IC(a, n) {
    let r;
    return function(...i) {
        clearTimeout(r),
        r = setTimeout( () => {
            r = void 0,
            a.apply(this, i)
        }
        , n)
    }
}
var zC = class {
    constructor(a, n, {autoResize: r=!0, debounce: i=250}={}) {
        te(this, "width", 0);
        te(this, "height", 0);
        te(this, "scrollHeight", 0);
        te(this, "scrollWidth", 0);
        te(this, "debouncedResize");
        te(this, "wrapperResizeObserver");
        te(this, "contentResizeObserver");
        te(this, "resize", () => {
            this.onWrapperResize(),
            this.onContentResize()
        }
        );
        te(this, "onWrapperResize", () => {
            this.wrapper instanceof Window ? (this.width = window.innerWidth,
            this.height = window.innerHeight) : (this.width = this.wrapper.clientWidth,
            this.height = this.wrapper.clientHeight)
        }
        );
        te(this, "onContentResize", () => {
            this.wrapper instanceof Window ? (this.scrollHeight = this.content.scrollHeight,
            this.scrollWidth = this.content.scrollWidth) : (this.scrollHeight = this.wrapper.scrollHeight,
            this.scrollWidth = this.wrapper.scrollWidth)
        }
        );
        this.wrapper = a,
        this.content = n,
        r && (this.debouncedResize = IC(this.resize, i),
        this.wrapper instanceof Window ? window.addEventListener("resize", this.debouncedResize) : (this.wrapperResizeObserver = new ResizeObserver(this.debouncedResize),
        this.wrapperResizeObserver.observe(this.wrapper)),
        this.contentResizeObserver = new ResizeObserver(this.debouncedResize),
        this.contentResizeObserver.observe(this.content)),
        this.resize()
    }
    destroy() {
        var a, n;
        (a = this.wrapperResizeObserver) == null || a.disconnect(),
        (n = this.contentResizeObserver) == null || n.disconnect(),
        this.wrapper === window && this.debouncedResize && window.removeEventListener("resize", this.debouncedResize)
    }
    get limit() {
        return {
            x: this.scrollWidth - this.width,
            y: this.scrollHeight - this.height
        }
    }
}
  , b1 = class {
    constructor() {
        te(this, "events", {})
    }
    emit(a, ...n) {
        var i;
        const r = this.events[a] || [];
        for (let o = 0, u = r.length; o < u; o++)
            (i = r[o]) == null || i.call(r, ...n)
    }
    on(a, n) {
        return this.events[a] ? this.events[a].push(n) : this.events[a] = [n],
        () => {
            var r;
            this.events[a] = (r = this.events[a]) == null ? void 0 : r.filter(i => n !== i)
        }
    }
    off(a, n) {
        var r;
        this.events[a] = (r = this.events[a]) == null ? void 0 : r.filter(i => n !== i)
    }
    destroy() {
        this.events = {}
    }
}
;
const FC = 100 / 6
  , Xi = {
    passive: !1
};
function Hg(a, n) {
    return a === 1 ? FC : a === 2 ? n : 1
}
var WC = class {
    constructor(a, n={
        wheelMultiplier: 1,
        touchMultiplier: 1
    }) {
        te(this, "touchStart", {
            x: 0,
            y: 0
        });
        te(this, "lastDelta", {
            x: 0,
            y: 0
        });
        te(this, "window", {
            width: 0,
            height: 0
        });
        te(this, "emitter", new b1);
        te(this, "onTouchStart", a => {
            const {clientX: n, clientY: r} = a.targetTouches ? a.targetTouches[0] : a;
            this.touchStart.x = n,
            this.touchStart.y = r,
            this.lastDelta = {
                x: 0,
                y: 0
            },
            this.emitter.emit("scroll", {
                deltaX: 0,
                deltaY: 0,
                event: a
            })
        }
        );
        te(this, "onTouchMove", a => {
            const {clientX: n, clientY: r} = a.targetTouches ? a.targetTouches[0] : a
              , i = -(n - this.touchStart.x) * this.options.touchMultiplier
              , o = -(r - this.touchStart.y) * this.options.touchMultiplier;
            this.touchStart.x = n,
            this.touchStart.y = r,
            this.lastDelta = {
                x: i,
                y: o
            },
            this.emitter.emit("scroll", {
                deltaX: i,
                deltaY: o,
                event: a
            })
        }
        );
        te(this, "onTouchEnd", a => {
            this.emitter.emit("scroll", {
                deltaX: this.lastDelta.x,
                deltaY: this.lastDelta.y,
                event: a
            })
        }
        );
        te(this, "onWheel", a => {
            let {deltaX: n, deltaY: r, deltaMode: i} = a;
            const o = Hg(i, this.window.width)
              , u = Hg(i, this.window.height);
            n *= o,
            r *= u,
            n *= this.options.wheelMultiplier,
            r *= this.options.wheelMultiplier,
            this.emitter.emit("scroll", {
                deltaX: n,
                deltaY: r,
                event: a
            })
        }
        );
        te(this, "onWindowResize", () => {
            this.window = {
                width: window.innerWidth,
                height: window.innerHeight
            }
        }
        );
        this.element = a,
        this.options = n,
        window.addEventListener("resize", this.onWindowResize),
        this.onWindowResize(),
        this.element.addEventListener("wheel", this.onWheel, Xi),
        this.element.addEventListener("touchstart", this.onTouchStart, Xi),
        this.element.addEventListener("touchmove", this.onTouchMove, Xi),
        this.element.addEventListener("touchend", this.onTouchEnd, Xi)
    }
    on(a, n) {
        return this.emitter.on(a, n)
    }
    destroy() {
        this.emitter.destroy(),
        window.removeEventListener("resize", this.onWindowResize),
        this.element.removeEventListener("wheel", this.onWheel, Xi),
        this.element.removeEventListener("touchstart", this.onTouchStart, Xi),
        this.element.removeEventListener("touchmove", this.onTouchMove, Xi),
        this.element.removeEventListener("touchend", this.onTouchEnd, Xi)
    }
}
;
const Vg = a => Math.min(1, 1.001 - 2 ** (-10 * a));
var BC = class {
    constructor({wrapper: a=window, content: n=document.documentElement, eventsTarget: r=a, smoothWheel: i=!0, syncTouch: o=!1, syncTouchLerp: u=.075, touchInertiaExponent: c=1.7, duration: d, easing: p, lerp: m=.1, infinite: _=!1, orientation: y="vertical", gestureOrientation: x=y === "horizontal" ? "both" : "vertical", touchMultiplier: w=1, wheelMultiplier: S=1, autoResize: k=!0, prevent: E, virtualScroll: R, overscroll: O=!0, autoRaf: z=!1, anchors: j=!1, autoToggle: F=!1, allowNestedScroll: H=!1, __experimental__naiveDimensions: D=!1, naiveDimensions: X=D, stopInertiaOnNavigate: V=!1, respectReducedMotion: B=!0}={}) {
        te(this, "_isScrolling", !1);
        te(this, "_isStopped", !1);
        te(this, "_isLocked", !1);
        te(this, "_preventNextNativeScrollEvent", !1);
        te(this, "_resetVelocityTimeout", null);
        te(this, "_rafId", null);
        te(this, "_isDraggingSelection", !1);
        te(this, "reducedMotionMediaQuery", window.matchMedia("(prefers-reduced-motion: reduce)"));
        te(this, "isTouching");
        te(this, "isIos");
        te(this, "time", 0);
        te(this, "userData", {});
        te(this, "lastVelocity", 0);
        te(this, "velocity", 0);
        te(this, "direction", 0);
        te(this, "options");
        te(this, "targetScroll");
        te(this, "animatedScroll");
        te(this, "animate", new DC);
        te(this, "emitter", new b1);
        te(this, "dimensions");
        te(this, "virtualScroll");
        te(this, "onScrollEnd", a => {
            a instanceof CustomEvent || (this.isScrolling === "smooth" || this.isScrolling === !1) && a.stopPropagation()
        }
        );
        te(this, "dispatchScrollendEvent", () => {
            this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{
                bubbles: this.options.wrapper === window,
                detail: {
                    lenisScrollEnd: !0
                }
            }))
        }
        );
        te(this, "onTransitionEnd", a => {
            var n;
            (n = a.propertyName) != null && n.includes("overflow") && a.target === this.rootElement && this.checkOverflow()
        }
        );
        te(this, "onClick", a => {
            const n = a.composedPath().filter(i => i instanceof HTMLAnchorElement && i.href).map(i => new URL(i.href))
              , r = new URL(window.location.href);
            if (this.options.anchors) {
                const i = n.find(o => r.host === o.host && r.pathname === o.pathname && o.hash);
                if (i) {
                    const o = typeof this.options.anchors == "object" && this.options.anchors ? this.options.anchors : void 0
                      , u = decodeURIComponent(i.hash);
                    this.scrollTo(u, o);
                    return
                }
            }
            if (this.options.stopInertiaOnNavigate && n.some(i => r.host === i.host && r.pathname !== i.pathname)) {
                this.reset();
                return
            }
        }
        );
        te(this, "onPointerDown", a => {
            a.button === 1 && this.reset()
        }
        );
        te(this, "onVirtualScroll", a => {
            if (typeof this.options.virtualScroll == "function" && this.options.virtualScroll(a) === !1)
                return;
            const {deltaX: n, deltaY: r, event: i} = a;
            if (this.emitter.emit("virtual-scroll", {
                deltaX: n,
                deltaY: r,
                event: i
            }),
            i.ctrlKey || i.lenisStopPropagation)
                return;
            const o = i.type.includes("touch")
              , u = i.type.includes("wheel");
            if (o && this.isIos && (i.type === "touchstart" && (this._isDraggingSelection = this.isTouchOnSelectionHandle(i)),
            this._isDraggingSelection)) {
                i.type === "touchend" && (this._isDraggingSelection = !1);
                return
            }
            this.isTouching = i.type === "touchstart" || i.type === "touchmove";
            const c = n === 0 && r === 0;
            if (this.options.syncTouch && o && i.type === "touchstart" && c && !this.isStopped && !this.isLocked) {
                this.reset();
                return
            }
            const d = this.options.gestureOrientation === "vertical" && r === 0 || this.options.gestureOrientation === "horizontal" && n === 0;
            if (c || d)
                return;
            let p = i.composedPath();
            p = p.slice(0, p.indexOf(this.rootElement));
            const m = this.options.prevent
              , _ = Math.abs(n) >= Math.abs(r) ? "horizontal" : "vertical";
            if (p.find(S => {
                var k, E, R, O, z;
                return S instanceof HTMLElement && (typeof m == "function" && (m == null ? void 0 : m(S)) || ((k = S.hasAttribute) == null ? void 0 : k.call(S, "data-lenis-prevent")) || _ === "vertical" && ((E = S.hasAttribute) == null ? void 0 : E.call(S, "data-lenis-prevent-vertical")) || _ === "horizontal" && ((R = S.hasAttribute) == null ? void 0 : R.call(S, "data-lenis-prevent-horizontal")) || o && ((O = S.hasAttribute) == null ? void 0 : O.call(S, "data-lenis-prevent-touch")) || u && ((z = S.hasAttribute) == null ? void 0 : z.call(S, "data-lenis-prevent-wheel")) || this.options.allowNestedScroll && this.hasNestedScroll(S, {
                    deltaX: n,
                    deltaY: r
                }))
            }
            ))
                return;
            if (this.isStopped || this.isLocked) {
                i.cancelable && i.preventDefault();
                return
            }
            if (!(this.options.syncTouch && o || this.options.smoothWheel && u)) {
                this.isScrolling = "native",
                this.animate.stop(),
                i.lenisStopPropagation = !0;
                return
            }
            let y = r;
            this.options.gestureOrientation === "both" ? y = Math.abs(r) > Math.abs(n) ? r : n : this.options.gestureOrientation === "horizontal" && (y = n),
            (!this.options.overscroll || this.options.infinite || this.options.wrapper !== window && this.limit > 0 && (this.animatedScroll > 0 && this.animatedScroll < this.limit || this.animatedScroll === 0 && r > 0 || this.animatedScroll === this.limit && r < 0)) && (i.lenisStopPropagation = !0),
            i.cancelable && i.preventDefault();
            const x = o && this.options.syncTouch
              , w = o && i.type === "touchend";
            w && (y = Math.sign(y) * Math.abs(this.velocity) ** this.options.touchInertiaExponent),
            this.scrollTo(this.targetScroll + y, {
                programmatic: !1,
                ...x ? {
                    lerp: w ? this.options.syncTouchLerp : 1
                } : {
                    lerp: this.options.lerp,
                    duration: this.options.duration,
                    easing: this.options.easing
                }
            })
        }
        );
        te(this, "onNativeScroll", () => {
            if (this._resetVelocityTimeout !== null && (clearTimeout(this._resetVelocityTimeout),
            this._resetVelocityTimeout = null),
            this._preventNextNativeScrollEvent) {
                this._preventNextNativeScrollEvent = !1;
                return
            }
            if (this.isScrolling === !1 || this.isScrolling === "native") {
                const a = this.animatedScroll;
                this.animatedScroll = this.targetScroll = this.actualScroll,
                this.lastVelocity = this.velocity,
                this.velocity = this.animatedScroll - a,
                this.direction = Math.sign(this.animatedScroll - a),
                this.isStopped || (this.isScrolling = "native"),
                this.emit(),
                this.velocity !== 0 && (this._resetVelocityTimeout = setTimeout( () => {
                    this.lastVelocity = this.velocity,
                    this.velocity = 0,
                    this.isScrolling = !1,
                    this.emit()
                }
                , 400))
            }
        }
        );
        te(this, "raf", a => {
            const n = a - (this.time || a);
            this.time = a,
            this.animate.advance(n * .001),
            this.options.autoRaf && (this._rafId = requestAnimationFrame(this.raf))
        }
        );
        window.lenisVersion = Ug,
        window.lenis || (window.lenis = {}),
        window.lenis.version = Ug,
        y === "horizontal" && (window.lenis.horizontal = !0),
        o === !0 && (window.lenis.touch = !0),
        this.isIos = /(iPad|iPhone|iPod)/g.test(navigator.userAgent),
        (!a || a === document.documentElement) && (a = window),
        typeof d == "number" && typeof p != "function" ? p = Vg : typeof p == "function" && typeof d != "number" && (d = 1),
        this.options = {
            wrapper: a,
            content: n,
            eventsTarget: r,
            smoothWheel: i,
            syncTouch: o,
            syncTouchLerp: u,
            touchInertiaExponent: c,
            duration: d,
            easing: p,
            lerp: m,
            infinite: _,
            gestureOrientation: x,
            orientation: y,
            touchMultiplier: w,
            wheelMultiplier: S,
            autoResize: k,
            prevent: E,
            virtualScroll: R,
            overscroll: O,
            autoRaf: z,
            anchors: j,
            autoToggle: F,
            allowNestedScroll: H,
            naiveDimensions: X,
            stopInertiaOnNavigate: V,
            respectReducedMotion: B
        },
        this.dimensions = new zC(a,n,{
            autoResize: k
        }),
        this.updateClassName(),
        this.targetScroll = this.animatedScroll = this.actualScroll,
        this.options.wrapper.addEventListener("scroll", this.onNativeScroll),
        this.options.wrapper.addEventListener("scrollend", this.onScrollEnd, {
            capture: !0
        }),
        (this.options.anchors || this.options.stopInertiaOnNavigate) && this.options.wrapper.addEventListener("click", this.onClick),
        this.options.wrapper.addEventListener("pointerdown", this.onPointerDown),
        this.virtualScroll = new WC(r,{
            touchMultiplier: w,
            wheelMultiplier: S
        }),
        this.virtualScroll.on("scroll", this.onVirtualScroll),
        this.options.autoToggle && (this.checkOverflow(),
        this.rootElement.addEventListener("transitionend", this.onTransitionEnd)),
        this.options.autoRaf && (this._rafId = requestAnimationFrame(this.raf))
    }
    destroy() {
        this.emitter.destroy(),
        this.options.wrapper.removeEventListener("scroll", this.onNativeScroll),
        this.options.wrapper.removeEventListener("scrollend", this.onScrollEnd, {
            capture: !0
        }),
        this.options.wrapper.removeEventListener("pointerdown", this.onPointerDown),
        (this.options.anchors || this.options.stopInertiaOnNavigate) && this.options.wrapper.removeEventListener("click", this.onClick),
        this.virtualScroll.destroy(),
        this.dimensions.destroy(),
        this.cleanUpClassName(),
        this._rafId && cancelAnimationFrame(this._rafId)
    }
    on(a, n) {
        return this.emitter.on(a, n)
    }
    off(a, n) {
        return this.emitter.off(a, n)
    }
    get overflow() {
        const a = this.isHorizontal ? "overflow-x" : "overflow-y";
        return getComputedStyle(this.rootElement)[a]
    }
    checkOverflow() {
        ["hidden", "clip"].includes(this.overflow) ? this.internalStop() : this.internalStart()
    }
    setScroll(a) {
        this.isHorizontal ? this.options.wrapper.scrollTo({
            left: a,
            behavior: "instant"
        }) : this.options.wrapper.scrollTo({
            top: a,
            behavior: "instant"
        })
    }
    isTouchOnSelectionHandle(a) {
        const n = window.getSelection();
        if (!n || n.isCollapsed || n.rangeCount === 0)
            return !1;
        const r = a.targetTouches[0] ?? a.changedTouches[0];
        if (!r)
            return !1;
        const i = n.getRangeAt(0).getClientRects();
        if (i.length === 0)
            return !1;
        const o = i[0]
          , u = i[i.length - 1]
          , c = 40
          , d = Math.hypot(r.clientX - o.left, r.clientY - o.top) <= c
          , p = Math.hypot(r.clientX - u.right, r.clientY - u.bottom) <= c;
        return d || p
    }
    resize() {
        this.dimensions.resize(),
        this.animatedScroll = this.targetScroll = this.actualScroll,
        this.emit()
    }
    emit() {
        this.emitter.emit("scroll", this)
    }
    reset() {
        this.isLocked = !1,
        this.isScrolling = !1,
        this.animatedScroll = this.targetScroll = this.actualScroll,
        this.lastVelocity = this.velocity = 0,
        this.animate.stop()
    }
    start() {
        if (this.isStopped) {
            if (this.options.autoToggle) {
                this.rootElement.style.removeProperty("overflow");
                return
            }
            this.internalStart()
        }
    }
    internalStart() {
        this.isStopped && (this.reset(),
        this.isStopped = !1,
        this.emit())
    }
    stop() {
        if (!this.isStopped) {
            if (this.options.autoToggle) {
                this.rootElement.style.setProperty("overflow", "clip");
                return
            }
            this.internalStop()
        }
    }
    internalStop() {
        this.isStopped || (this.reset(),
        this.isStopped = !0,
        this.emit())
    }
    scrollTo(a, {offset: n=0, immediate: r=!1, lock: i=!1, programmatic: o=!0, lerp: u=o ? this.options.lerp : void 0, duration: c=o ? this.options.duration : void 0, easing: d=o ? this.options.easing : void 0, onStart: p, onComplete: m, force: _=!1, userData: y}={}) {
        if (this.prefersReducedMotion && (o ? r = !0 : (u = 1,
        c = void 0,
        d = void 0)),
        (this.isStopped || this.isLocked) && !_)
            return;
        let x = a
          , w = n;
        if (typeof x == "string" && ["top", "left", "start", "#"].includes(x))
            x = 0;
        else if (typeof x == "string" && ["bottom", "right", "end"].includes(x))
            x = this.limit;
        else {
            let S = null;
            if (typeof x == "string" ? (S = x.startsWith("#") ? document.getElementById(x.slice(1)) : document.querySelector(x),
            S || (x === "#top" ? x = 0 : console.warn("Lenis: Target not found", x))) : x instanceof HTMLElement && (x != null && x.nodeType) && (S = x),
            S) {
                if (this.options.wrapper !== window) {
                    const j = this.rootElement.getBoundingClientRect();
                    w -= this.isHorizontal ? j.left : j.top
                }
                const k = S.getBoundingClientRect()
                  , E = getComputedStyle(S)
                  , R = this.isHorizontal ? Number.parseFloat(E.scrollMarginLeft) : Number.parseFloat(E.scrollMarginTop)
                  , O = getComputedStyle(this.rootElement)
                  , z = this.isHorizontal ? Number.parseFloat(O.scrollPaddingLeft) : Number.parseFloat(O.scrollPaddingTop);
                x = (this.isHorizontal ? k.left : k.top) + this.animatedScroll - (Number.isNaN(R) ? 0 : R) - (Number.isNaN(z) ? 0 : z)
            }
        }
        if (typeof x == "number") {
            if (x += w,
            this.options.infinite) {
                if (o) {
                    this.targetScroll = this.animatedScroll = this.scroll;
                    const S = x - this.animatedScroll;
                    S > this.limit / 2 ? x -= this.limit : S < -this.limit / 2 && (x += this.limit)
                }
            } else
                x = N1(0, x, this.limit);
            if (x === this.targetScroll) {
                p == null || p(this),
                m == null || m(this);
                return
            }
            if (this.userData = y ?? {},
            r) {
                this.animatedScroll = this.targetScroll = x,
                this.setScroll(this.scroll),
                this.reset(),
                this.preventNextNativeScrollEvent(),
                this.emit(),
                m == null || m(this),
                this.userData = {},
                requestAnimationFrame( () => {
                    this.dispatchScrollendEvent()
                }
                );
                return
            }
            o || (this.targetScroll = x),
            typeof c == "number" && typeof d != "function" ? d = Vg : typeof d == "function" && typeof c != "number" && (c = 1),
            this.animate.fromTo(this.animatedScroll, x, {
                duration: c,
                easing: d,
                lerp: u,
                onStart: () => {
                    i && (this.isLocked = !0),
                    this.isScrolling = "smooth",
                    p == null || p(this)
                }
                ,
                onUpdate: (S, k) => {
                    this.isScrolling = "smooth",
                    this.lastVelocity = this.velocity,
                    this.velocity = S - this.animatedScroll,
                    this.direction = Math.sign(this.velocity),
                    this.animatedScroll = S,
                    this.setScroll(this.scroll),
                    o && (this.targetScroll = S),
                    k || this.emit(),
                    k && (this.reset(),
                    this.emit(),
                    m == null || m(this),
                    this.userData = {},
                    requestAnimationFrame( () => {
                        this.dispatchScrollendEvent()
                    }
                    ),
                    this.preventNextNativeScrollEvent())
                }
            })
        }
    }
    preventNextNativeScrollEvent() {
        this._preventNextNativeScrollEvent = !0,
        requestAnimationFrame( () => {
            this._preventNextNativeScrollEvent = !1
        }
        )
    }
    hasNestedScroll(a, {deltaX: n, deltaY: r}) {
        const i = Date.now();
        a._lenis || (a._lenis = {});
        const o = a._lenis;
        let u, c, d, p, m, _, y, x, w, S;
        if (i - (o.time ?? 0) > 2e3) {
            o.time = Date.now();
            const H = window.getComputedStyle(a);
            if (o.computedStyle = H,
            u = ["auto", "overlay", "scroll"].includes(H.overflowX),
            c = ["auto", "overlay", "scroll"].includes(H.overflowY),
            m = ["auto"].includes(H.overscrollBehaviorX),
            _ = ["auto"].includes(H.overscrollBehaviorY),
            o.hasOverflowX = u,
            o.hasOverflowY = c,
            !(u || c))
                return !1;
            y = a.scrollWidth,
            x = a.scrollHeight,
            w = a.clientWidth,
            S = a.clientHeight,
            d = y > w,
            p = x > S,
            o.isScrollableX = d,
            o.isScrollableY = p,
            o.scrollWidth = y,
            o.scrollHeight = x,
            o.clientWidth = w,
            o.clientHeight = S,
            o.hasOverscrollBehaviorX = m,
            o.hasOverscrollBehaviorY = _
        } else
            d = o.isScrollableX,
            p = o.isScrollableY,
            u = o.hasOverflowX,
            c = o.hasOverflowY,
            y = o.scrollWidth,
            x = o.scrollHeight,
            w = o.clientWidth,
            S = o.clientHeight,
            m = o.hasOverscrollBehaviorX,
            _ = o.hasOverscrollBehaviorY;
        if (!(u && d || c && p))
            return !1;
        const k = Math.abs(n) >= Math.abs(r) ? "horizontal" : "vertical";
        let E, R, O, z, j, F;
        if (k === "horizontal")
            E = Math.round(a.scrollLeft),
            R = y - w,
            O = n,
            z = u,
            j = d,
            F = m;
        else if (k === "vertical")
            E = Math.round(a.scrollTop),
            R = x - S,
            O = r,
            z = c,
            j = p,
            F = _;
        else
            return !1;
        return !F && (E >= R || E <= 0) ? !0 : (O > 0 ? E < R : E > 0) && z && j
    }
    get rootElement() {
        return this.options.wrapper === window ? document.documentElement : this.options.wrapper
    }
    get limit() {
        return this.options.naiveDimensions ? this.isHorizontal ? this.rootElement.scrollWidth - this.rootElement.clientWidth : this.rootElement.scrollHeight - this.rootElement.clientHeight : this.dimensions.limit[this.isHorizontal ? "x" : "y"]
    }
    get isHorizontal() {
        return this.options.orientation === "horizontal"
    }
    get actualScroll() {
        const a = this.options.wrapper;
        return this.isHorizontal ? a.scrollX ?? a.scrollLeft : a.scrollY ?? a.scrollTop
    }
    get scroll() {
        return this.options.infinite ? AC(this.animatedScroll, this.limit) : this.animatedScroll
    }
    get progress() {
        return this.limit === 0 ? 1 : this.scroll / this.limit
    }
    get isScrolling() {
        return this._isScrolling
    }
    set isScrolling(a) {
        this._isScrolling !== a && (this._isScrolling = a,
        this.updateClassName())
    }
    get isStopped() {
        return this._isStopped
    }
    set isStopped(a) {
        this._isStopped !== a && (this._isStopped = a,
        this.updateClassName())
    }
    get isLocked() {
        return this._isLocked
    }
    set isLocked(a) {
        this._isLocked !== a && (this._isLocked = a,
        this.updateClassName())
    }
    get isSmooth() {
        return this.isScrolling === "smooth"
    }
    get prefersReducedMotion() {
        return this.options.respectReducedMotion && this.reducedMotionMediaQuery.matches
    }
    get className() {
        let a = "lenis";
        return this.options.autoToggle && (a += " lenis-autoToggle"),
        this.isStopped && (a += " lenis-stopped"),
        this.isLocked && (a += " lenis-locked"),
        this.isScrolling && (a += " lenis-scrolling"),
        this.isScrolling === "smooth" && (a += " lenis-smooth"),
        a
    }
    updateClassName() {
        this.cleanUpClassName(),
        this.className.split(" ").forEach(a => {
            this.rootElement.classList.add(a)
        }
        )
    }
    cleanUpClassName() {
        for (const a of Array.from(this.rootElement.classList))
            (a === "lenis" || a.startsWith("lenis-")) && this.rootElement.classList.remove(a)
    }
}
;
oe.registerPlugin(de);
function UC() {
    const a = li();
    J.useEffect( () => {
        if (a)
            return;
        const n = new BC({
            duration: 1.5,
            wheelMultiplier: .4,
            touchMultiplier: 1
        });
        n.on("scroll", () => de.update()),
        Bm(n);
        const r = i => n.raf(i * 1e3);
        return oe.ticker.add(r),
        oe.ticker.lagSmoothing(0),
        () => {
            oe.ticker.remove(r),
            Bm(null),
            n.destroy()
        }
    }
    , [a])
}
function HC() {
    J.useEffect( () => {
        const a = document.querySelectorAll("main section")
          , n = new IntersectionObserver(r => r.forEach(i => i.target.dataset.live = String(i.isIntersecting)),{
            rootMargin: "100px 0px"
        });
        return a.forEach(r => n.observe(r)),
        () => n.disconnect()
    }
    , [])
}
function VC() {
    return UC(),
    HC(),
    g.jsxs(g.Fragment, {
        children: [g.jsx(s2, {}), g.jsx(ny, {}), g.jsxs("main", {
            id: "main",
            tabIndex: -1,
            children: [g.jsx(b2, {}), g.jsx(lx, {}), g.jsxs(hx, {
                children: [g.jsx(Rk, {}), g.jsx(wS, {}), g.jsx(NT, {}), g.jsx(lT, {}), g.jsx(BT, {}), g.jsx(lC, {}), g.jsx(LC, {})]
            })]
        })]
    })
}
var $C = () => {
    window.va || (window.va = function(...n) {
        window.vaq || (window.vaq = []),
        window.vaq.push(n)
    }
    )
}
  , YC = "@vercel/analytics"
  , XC = "2.0.1";
function ah() {
    return typeof window < "u"
}
function M1() {
    try {
        const a = "production"
    } catch {}
    return "production"
}
function qC(a="auto") {
    if (a === "auto") {
        window.vam = M1();
        return
    }
    window.vam = a
}
function R1() {
    return (ah() ? window.vam : M1()) || "production"
}
function $g() {
    return R1() === "production"
}
function Zu() {
    return R1() === "development"
}
function GC(a, {[a]: n, ...r}) {
    return r
}
function QC(a, n) {
    if (!a)
        return;
    let r = a;
    const i = [];
    for (const [o,u] of Object.entries(a))
        typeof u == "object" && u !== null && (n.strip ? r = GC(o, r) : i.push(o));
    if (i.length > 0 && !n.strip)
        throw Error(`The following properties are not valid: ${i.join(", ")}. Only strings, numbers, booleans, and null are allowed.`);
    return r
}
function KC(a) {
    return a.scriptSrc ? Co(a.scriptSrc) : Zu() ? "https://va.vercel-scripts.com/v1/script.debug.js" : a.basePath ? Co(`${a.basePath}/insights/script.js`) : "/_vercel/insights/script.js"
}
function ZC(a, n) {
    var r;
    let i = a;
    if (n)
        try {
            i = {
                ...(r = JSON.parse(n)) == null ? void 0 : r.analytics,
                ...a
            }
        } catch {}
    qC(i.mode);
    const o = {
        sdkn: YC + (i.framework ? `/${i.framework}` : ""),
        sdkv: XC
    };
    return i.disableAutoTrack && (o.disableAutoTrack = "1"),
    i.viewEndpoint && (o.viewEndpoint = Co(i.viewEndpoint)),
    i.eventEndpoint && (o.eventEndpoint = Co(i.eventEndpoint)),
    i.sessionEndpoint && (o.sessionEndpoint = Co(i.sessionEndpoint)),
    Zu() && i.debug === !1 && (o.debug = "false"),
    i.dsn && (o.dsn = i.dsn),
    i.endpoint ? o.endpoint = i.endpoint : i.basePath && (o.endpoint = Co(`${i.basePath}/insights`)),
    {
        beforeSend: i.beforeSend,
        src: KC(i),
        dataset: o
    }
}
function Co(a) {
    return a.startsWith("http://") || a.startsWith("https://") || a.startsWith("/") ? a : `/${a}`
}
function JC(a={
    debug: !0
}, n) {
    var r;
    if (!ah())
        return;
    const {beforeSend: i, src: o, dataset: u} = ZC(a, n);
    if ($C(),
    i && ((r = window.va) == null || r.call(window, "beforeSend", i)),
    document.head.querySelector(`script[src*="${o}"]`))
        return;
    const c = document.createElement("script");
    c.src = o;
    for (const [d,p] of Object.entries(u))
        c.dataset[d] = p;
    c.defer = !0,
    c.onerror = () => {
        const d = Zu() ? "Please check if any ad blockers are enabled and try again." : "Be sure to enable Web Analytics for your project and deploy again. See https://vercel.com/docs/analytics/quickstart for more information.";
        console.log(`[Vercel Web Analytics] Failed to load script from ${o}. ${d}`)
    }
    ,
    document.head.appendChild(c)
}
function Yg(a, n, r) {
    var i, o;
    if (!ah()) {
        const u = "[Vercel Web Analytics] Please import `track` from `@vercel/analytics/server` when using this function in a server environment";
        if ($g())
            console.warn(u);
        else
            throw new Error(u);
        return
    }
    if (!n) {
        (i = window.va) == null || i.call(window, "event", {
            name: a,
            options: r
        });
        return
    }
    try {
        const u = QC(n, {
            strip: $g()
        });
        (o = window.va) == null || o.call(window, "event", {
            name: a,
            data: u,
            options: r
        })
    } catch (u) {
        u instanceof Error && Zu() && console.error(u)
    }
}
var e3 = () => {
    window.si || (window.si = function(...n) {
        window.siq = window.siq || [],
        window.siq.push(n)
    }
    )
}
  , t3 = "@vercel/speed-insights"
  , n3 = "2.0.0";
function r3() {
    return typeof window < "u"
}
function i3() {
    try {
        const a = "production"
    } catch {}
    return "production"
}
function L1() {
    return i3() === "development"
}
function s3(a) {
    return a.scriptSrc ? $u(a.scriptSrc) : L1() ? "https://va.vercel-scripts.com/v1/speed-insights/script.debug.js" : a.dsn ? "https://va.vercel-scripts.com/v1/speed-insights/script.js" : a.basePath ? $u(`${a.basePath}/speed-insights/script.js`) : "/_vercel/speed-insights/script.js"
}
function o3(a, n) {
    var r;
    let i = a;
    if (n)
        try {
            i = {
                ...(r = JSON.parse(n)) == null ? void 0 : r.speedInsights,
                ...a
            }
        } catch {}
    const o = {
        sdkn: t3 + (i.framework ? `/${i.framework}` : ""),
        sdkv: n3
    };
    return i.sampleRate && (o.sampleRate = i.sampleRate.toString()),
    i.route && (o.route = i.route),
    L1() && i.debug === !1 && (o.debug = "false"),
    i.dsn && (o.dsn = i.dsn),
    i.endpoint ? o.endpoint = $u(i.endpoint) : i.basePath && (o.endpoint = $u(`${i.basePath}/speed-insights/vitals`)),
    {
        src: s3(i),
        beforeSend: i.beforeSend,
        dataset: o
    }
}
function $u(a) {
    return a.startsWith("http://") || a.startsWith("https://") || a.startsWith("/") ? a : `/${a}`
}
function l3(a={}, n) {
    var r;
    if (!r3() || a.route === null)
        return null;
    e3();
    const {beforeSend: i, src: o, dataset: u} = o3(a, n);
    if (document.head.querySelector(`script[src*="${o}"]`))
        return null;
    i && ((r = window.si) == null || r.call(window, "beforeSend", i));
    const c = document.createElement("script");
    c.src = o,
    c.defer = !0;
    for (const [d,p] of Object.entries(u))
        c.dataset[d] = p;
    return c.onerror = () => {
        console.log(`[Vercel Speed Insights] Failed to load script from ${o}. Please check if any content blockers are enabled and try again.`)
    }
    ,
    document.head.appendChild(c),
    {
        setRoute: d => {
            c.dataset.route = d ?? void 0
        }
    }
}
function a3() {
    JC(),
    l3(),
    document.addEventListener("click", a => {
        var r, i, o;
        const n = (i = (r = a.target) == null ? void 0 : r.closest) == null ? void 0 : i.call(r, "a[href]");
        n && (n.href === Xu ? Yg("register_click", {
            section: ((o = n.closest("section")) == null ? void 0 : o.id) ?? "hero"
        }) : n.origin !== location.origin && n.protocol.startsWith("http") && Yg("outbound_click", {
            host: n.hostname
        }))
    }
    )
}
function u3() {
    const a = () => {
        const r = navigator.connection;
        r != null && r.saveData || ((r == null ? void 0 : r.effectiveType) ?? "").includes("2g") || document.querySelectorAll('img[loading="lazy"]').forEach(i => {
            i.loading = "eager"
        }
        )
    }
      , n = () => setTimeout( () => "requestIdleCallback" in window ? requestIdleCallback(a) : a(), 2e3);
    document.readyState === "complete" ? n() : window.addEventListener("load", n, {
        once: !0
    })
}
a3();
u3();
Pv.createRoot(document.getElementById("root")).render(g.jsx(J.StrictMode, {
    children: g.jsx(VC, {})
}));
