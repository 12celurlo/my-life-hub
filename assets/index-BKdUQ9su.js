var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var S=x.prototype=new b;S.constructor=x,_(S,y.prototype),S.isPureReactComponent=!0;var C=Array.isArray;function w(){}var T={H:null,A:null,T:null,S:null},ee=Object.prototype.hasOwnProperty;function E(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function te(e,t){return E(e.type,t,e.props)}function D(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function O(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var ne=/\/+/g;function re(e,t){return typeof e==`object`&&e&&e.key!=null?O(``+e.key):t.toString(36)}function ie(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(w,w):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function ae(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,ae(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+re(e,0):a,C(o)?(i=``,c!=null&&(i=c.replace(ne,`$&/`)+`/`),ae(o,r,i,``,function(e){return e})):o!=null&&(D(o)&&(o=te(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ne,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(C(e))for(var u=0;u<e.length;u++)a=e[u],s=l+re(a,u),c+=ae(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+re(a,u++),c+=ae(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return ae(ie(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function oe(e,t,n){if(e==null)return e;var r=[],i=0;return ae(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function se(e){if(e._status===-1){var t=e._result,n=t();n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t,n.status===void 0&&(n.status=`fulfilled`,n.value=t))},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t,n.status===void 0&&(n.status=`rejected`,n.reason=t))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var ce=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function le(e){var t=T.T,n={};n.types=t===null?null:t.types,T.T=n;try{var r=e(),i=T.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(w,ce)}catch(e){ce(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),T.T=t}}function ue(e){var t=T.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else le(ue.bind(null,e))}var de={map:oe,forEach:function(e,t,n){oe(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return oe(e,function(){t++}),t},toArray:function(e){return oe(e,function(e){return e})||[]},only:function(e){if(!D(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=de,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=T,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return T.H.useMemoCache(e)}},e.addTransitionType=ue,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!ee.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return E(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)ee.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return E(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=D,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:se}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=le,e.unstable_useCacheRefresh=function(){return T.H.useCacheRefresh()},e.use=function(e){return T.H.use(e)},e.useActionState=function(e,t,n){return T.H.useActionState(e,t,n)},e.useCallback=function(e,t){return T.H.useCallback(e,t)},e.useContext=function(e){return T.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return T.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return T.H.useEffect(e,t)},e.useEffectEvent=function(e){return T.H.useEffectEvent(e)},e.useId=function(){return T.H.useId()},e.useImperativeHandle=function(e,t,n){return T.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return T.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return T.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return T.H.useMemo(e,t)},e.useOptimistic=function(e,t){return T.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return T.H.useReducer(e,t,n)},e.useRef=function(e){return T.H.useRef(e)},e.useState=function(e){return T.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return T.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return T.H.useTransition()},e.version=`19.3.1`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,te());else{var t=n(l);t!==null&&ne(x,t.startTime-e)}}}var S=!1,C=-1,w=5,T=-1;function ee(){return g?!0:!(e.unstable_now()-T<w)}function E(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&ee());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ne(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?te():S=!1}}}var te;if(typeof y==`function`)te=function(){y(E)};else if(typeof MessageChannel<`u`){var D=new MessageChannel,O=D.port2;D.port1.onmessage=E,te=function(){O.postMessage(null)}}else te=function(){_(E,0)};function ne(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,ne(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,te()))),r},e.unstable_shouldYield=ee,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`);function c(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}var l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return c(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=i.p;try{if(l.T=null,i.p=2,e)return e()}finally{l.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.1`})),m=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var x=null,S=null;function C(e,t,n){return e===n||e===t&&(x=e,!0)}function w(e,t,n){return e===n?(S=e,!1):e===t&&(S!==null&&(x=e),!0)}function T(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function ee(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var E=Object.assign,te=Symbol.for(`react.element`),D=Symbol.for(`react.transitional.element`),O=Symbol.for(`react.portal`),ne=Symbol.for(`react.fragment`),re=Symbol.for(`react.strict_mode`),ie=Symbol.for(`react.profiler`),ae=Symbol.for(`react.consumer`),oe=Symbol.for(`react.context`),se=Symbol.for(`react.forward_ref`),ce=Symbol.for(`react.suspense`),le=Symbol.for(`react.suspense_list`),ue=Symbol.for(`react.memo`),de=Symbol.for(`react.lazy`),fe=Symbol.for(`react.activity`),pe=Symbol.for(`react.legacy_hidden`),me=Symbol.for(`react.memo_cache_sentinel`),he=Symbol.for(`react.view_transition`),ge=Symbol.for(`react.recoverable`),_e=Symbol.iterator;function ve(e){return typeof e!=`object`||!e?null:(e=_e&&e[_e]||e[`@@iterator`],typeof e==`function`?e:null)}var ye=Symbol.for(`react.client.reference`);function be(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===ye?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case ne:return`Fragment`;case ie:return`Profiler`;case re:return`StrictMode`;case ce:return`Suspense`;case le:return`SuspenseList`;case fe:return`Activity`;case he:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case O:return`Portal`;case oe:return e.displayName||`Context`;case ae:return(e._context.displayName||`Context`)+`.Consumer`;case se:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case ue:return t=e.displayName||null,t===null?be(e.type)||`Memo`:t;case de:t=e._payload,e=e._init;try{return be(e(t))}catch{}}return null}var xe=Array.isArray,k=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,A=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Se={pending:!1,data:null,method:null,action:null},Ce=[],we=-1;function Te(e){return{current:e}}function Ee(e){0>we||(e.current=Ce[we],Ce[we]=null,we--)}function j(e,t){we++,Ce[we]=e.current,e.current=t}var De=Te(null),Oe=Te(null),ke=Te(null),Ae=Te(null);function je(e,t){switch(j(ke,t),j(Oe,e),j(De,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}Ee(De),j(De,e)}function Me(){Ee(De),Ee(Oe),Ee(ke)}function Ne(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,j(Ae,e)),t=De.current;var n=dp(t,e.type);t!==n&&(j(Oe,e),j(De,n))}function Pe(e){Oe.current===e&&(Ee(De),Ee(Oe)),Ae.current===e&&(Ee(Ae),sh._currentValue=Se)}var Fe,Ie;function Le(e){if(Fe===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Fe=t&&t[1]||``,Ie=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Fe+e+Ie}var Re=!1;function ze(e,t){if(!e||Re)return``;Re=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Re=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Le(n):``}function Be(e,t){switch(e.tag){case 26:case 27:case 5:return Le(e.type);case 16:return Le(`Lazy`);case 13:return e.child!==t&&t!==null?Le(`Suspense Fallback`):Le(`Suspense`);case 19:return Le(`SuspenseList`);case 0:case 15:return ze(e.type,!1);case 11:return ze(e.type.render,!1);case 1:return ze(e.type,!0);case 31:return Le(`Activity`);case 30:return Le(`ViewTransition`);default:return``}}function Ve(e){try{var t=``,n=null;do t+=Be(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var He=Object.prototype.hasOwnProperty,Ue=t.unstable_scheduleCallback,We=t.unstable_cancelCallback,Ge=t.unstable_shouldYield,Ke=t.unstable_requestPaint,qe=t.unstable_now,Je=t.unstable_getCurrentPriorityLevel,Ye=t.unstable_ImmediatePriority,Xe=t.unstable_UserBlockingPriority,Ze=t.unstable_NormalPriority,Qe=t.unstable_LowPriority,$e=t.unstable_IdlePriority,et=t.log,tt=t.unstable_setDisableYieldValue,nt=null,M=null;function rt(e){if(typeof et==`function`&&tt(e),M&&typeof M.setStrictMode==`function`)try{M.setStrictMode(nt,e)}catch{}}var it=Math.clz32?Math.clz32:st,at=Math.log,ot=Math.LN2;function st(e){return e>>>=0,e===0?32:31-(at(e)/ot|0)|0}var ct=256,lt=262144,ut=4194304;function dt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ft(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=dt(n))):i=dt(o):i=dt(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=dt(n))):i=dt(o)):i=dt(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function pt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function mt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-it(n),i=1<<r;t|=e[r],n&=~i}return t}function ht(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function gt(){var e=ut;return ut<<=1,!(ut&62914560)&&(ut=4194304),e}function _t(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function vt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function yt(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-it(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&bt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function bt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-it(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function xt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-it(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function St(e,t){var n=t&-t;return n=n&42?1:Ct(n),(n&(e.suspendedLanes|t))===0?n:0}function Ct(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function wt(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function Tt(){var e=A.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function Et(e,t){var n=A.p;try{return A.p=e,t()}finally{A.p=n}}var Dt=Math.random().toString(36).slice(2),Ot=`__reactFiber$`+Dt,kt=`__reactProps$`+Dt,At=`__reactContainer$`+Dt,jt=`__reactEvents$`+Dt,Mt=`__reactListeners$`+Dt,Nt=`__reactHandles$`+Dt,Pt=`__reactResources$`+Dt,Ft=`__reactMarker$`+Dt,It=`__reactLoad$`+Dt;function Lt(e){delete e[Ot],delete e[kt],delete e[Mt],delete e[Nt]}function Rt(e){var t;if(t=e[Ot])return t;for(var n=e.parentNode;n;){if(t=n[At]||n[Ot]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[Ot])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function zt(e){if(e=e[Ot]||e[At]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Bt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Vt(e){var t=e[Pt];return t||=e[Pt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function Ht(e){e[Ft]=!0}function Ut(e){e[It]=void 0}var Wt=new Set,Gt={};function Kt(e,t){qt(e,t),qt(e+`Capture`,t)}function qt(e,t){for(Gt[e]=t,e=0;e<t.length;e++)Wt.add(t[e])}var Jt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Yt={},Xt={};function Zt(e){return He.call(Xt,e)?!0:He.call(Yt,e)?!1:Jt.test(e)?Xt[e]=!0:(Yt[e]=!0,!1)}var N=!1;function Qt(){var e=N;return N=!1,e}function $t(e,t,n){if(Zt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function en(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function tn(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function nn(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function rn(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function an(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function on(e){if(!e._valueTracker){var t=rn(e)?`checked`:`value`;e._valueTracker=an(e,t,``+e[t])}}function sn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=rn(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var cn=/[\n"\\]/g;function ln(e){return e.replace(cn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function un(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+nn(t)):e.value!==``+nn(t)&&(e.value=``+nn(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):fn(e,nn(n)):o===`number`&&e.value==t?fn(e,nn(e.value)):fn(e,nn(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+nn(s):e.removeAttribute(`name`)}function dn(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){on(e);return}n=n==null?``:``+nn(n),t=t==null?n:``+nn(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),on(e)}function fn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function pn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+nn(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function mn(e,t,n){t!=null&&(t=``+nn(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+nn(n)}function hn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(xe(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=nn(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),on(e)}function gn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var _n=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function vn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||_n.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function yn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,N=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(vn(e,a,r),N=!0)}else for(var o in t)t.hasOwnProperty(o)&&vn(e,o,t[o])}function bn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var xn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),Sn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Cn(e){return Sn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function wn(){}var Tn=null;function En(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Dn=null,On=null;function kn(e){var t=zt(e);if(t&&(e=t.stateNode)){var n=e[kt]||null;a:switch(e=t.stateNode,t.type){case`input`:if(un(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+ln(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[kt]||null;if(!a)throw Error(i(90));un(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&sn(r)}break a;case`textarea`:mn(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&pn(e,!!n.multiple,t,!1)}}}var An=!1;function jn(e,t,n){if(An)return e(t,n);An=!0;try{return e(t)}finally{if(An=!1,(Dn!==null||On!==null)&&(zd(),Dn&&(t=Dn,e=On,On=Dn=null,kn(t),e)))for(t=0;t<e.length;t++)kn(e[t])}}function Mn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[kt]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var Nn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Pn=!1;if(Nn)try{var Fn={};Object.defineProperty(Fn,"passive",{get:function(){Pn=!0}}),window.addEventListener(`test`,Fn,Fn),window.removeEventListener(`test`,Fn,Fn)}catch{Pn=!1}var In=null,Ln=null,Rn=null;function P(){if(Rn)return Rn;var e,t=Ln,n=t.length,r,i=`value`in In?In.value:In.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Rn=i.slice(e,1<r?1-r:void 0)}function zn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Bn(){return!0}function Vn(){return!1}function F(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Bn:Vn,this.isPropagationStopped=Vn,this}return E(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Bn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Bn)},persist:function(){},isPersistent:Bn}),t}var Hn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Un=F(Hn),Wn=E({},Hn,{view:0,detail:0}),Gn=F(Wn),Kn,qn,Jn,Yn=E({},Wn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:or,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Jn&&(Jn&&e.type===`mousemove`?(Kn=e.screenX-Jn.screenX,qn=e.screenY-Jn.screenY):qn=Kn=0,Jn=e),Kn)},movementY:function(e){return`movementY`in e?e.movementY:qn}}),Xn=F(Yn),Zn=F(E({},Yn,{dataTransfer:0})),Qn=F(E({},Wn,{relatedTarget:0})),$n=F(E({},Hn,{animationName:0,elapsedTime:0,pseudoElement:0})),er=F(E({},Hn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),tr=F(E({},Hn,{data:0})),nr={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},rr={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},ir={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function ar(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=ir[e])?!!t[e]:!1}function or(){return ar}var sr=F(E({},Wn,{key:function(e){if(e.key){var t=nr[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=zn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?rr[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:or,charCode:function(e){return e.type===`keypress`?zn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?zn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),cr=F(E({},Yn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),lr=F(E({},Hn,{submitter:0})),ur=F(E({},Wn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:or})),dr=F(E({},Hn,{propertyName:0,elapsedTime:0,pseudoElement:0})),fr=F(E({},Yn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),pr=F(E({},Hn,{newState:0,oldState:0,source:0})),mr=[9,13,27,32],hr=Nn&&`CompositionEvent`in window,gr=null;Nn&&`documentMode`in document&&(gr=document.documentMode);var _r=Nn&&`TextEvent`in window&&!gr,vr=Nn&&(!hr||gr&&8<gr&&11>=gr),yr=` `,br=!1;function xr(e,t){switch(e){case`keyup`:return mr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Sr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var Cr=!1;function wr(e,t){switch(e){case`compositionend`:return Sr(t);case`keypress`:return t.which===32?(br=!0,yr):null;case`textInput`:return e=t.data,e===yr&&br?null:e;default:return null}}function Tr(e,t){if(Cr)return e===`compositionend`||!hr&&xr(e,t)?(e=P(),Rn=Ln=In=null,Cr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return vr&&t.locale!==`ko`?null:t.data;default:return null}}var Er={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Dr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!Er[e.type]:t===`textarea`}function Or(e,t,n,r){Dn?On?On.push(r):On=[r]:Dn=r,t=Jf(t,`onChange`),0<t.length&&(n=new Un(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var kr=null,Ar=null;function jr(e){Vf(e,0)}function Mr(e){if(sn(Bt(e)))return e}function Nr(e,t){if(e===`change`)return t}var Pr=!1;if(Nn){var Fr;if(Nn){var Ir=`oninput`in document;if(!Ir){var Lr=document.createElement(`div`);Lr.setAttribute(`oninput`,`return;`),Ir=typeof Lr.oninput==`function`}Fr=Ir}else Fr=!1;Pr=Fr&&(!document.documentMode||9<document.documentMode)}function Rr(){kr&&(kr.detachEvent(`onpropertychange`,zr),Ar=kr=null)}function zr(e){if(e.propertyName===`value`&&Mr(Ar)){var t=[];Or(t,Ar,e,En(e)),jn(jr,t)}}function Br(e,t,n){e===`focusin`?(Rr(),kr=t,Ar=n,kr.attachEvent(`onpropertychange`,zr)):e===`focusout`&&Rr()}function Vr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Mr(Ar)}function Hr(e,t){if(e===`click`)return Mr(t)}function Ur(e,t){if(e===`input`||e===`change`)return Mr(t)}function Wr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Gr=typeof Object.is==`function`?Object.is:Wr;function Kr(e,t){if(Gr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!He.call(t,i)||!Gr(e[i],t[i]))return!1}return!0}function qr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Jr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Yr(e,t){var n=Jr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Jr(n)}}function Xr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Xr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Zr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=qr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=qr(e.document)}return t}function Qr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var $r=Nn&&`documentMode`in document&&11>=document.documentMode,ei=null,ti=null,ni=null,ri=!1;function ii(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ri||ei==null||ei!==qr(r)||(r=ei,`selectionStart`in r&&Qr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ni&&Kr(ni,r)||(ni=r,r=Jf(ti,`onSelect`),0<r.length&&(t=new Un(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=ei)))}function ai(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var oi={animationend:ai(`Animation`,`AnimationEnd`),animationiteration:ai(`Animation`,`AnimationIteration`),animationstart:ai(`Animation`,`AnimationStart`),transitionrun:ai(`Transition`,`TransitionRun`),transitionstart:ai(`Transition`,`TransitionStart`),transitioncancel:ai(`Transition`,`TransitionCancel`),transitionend:ai(`Transition`,`TransitionEnd`)},si={},ci={};Nn&&(ci=document.createElement(`div`).style,`AnimationEvent`in window||(delete oi.animationend.animation,delete oi.animationiteration.animation,delete oi.animationstart.animation),`TransitionEvent`in window||delete oi.transitionend.transition);function li(e){if(si[e])return si[e];if(!oi[e])return e;var t=oi[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in ci)return si[e]=t[n];return e}var ui=li(`animationend`),di=li(`animationiteration`),fi=li(`animationstart`),pi=li(`transitionrun`),mi=li(`transitionstart`),hi=li(`transitioncancel`),gi=li(`transitionend`),_i=new Map,vi=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);vi.push(`scrollEnd`);function yi(e,t){_i.set(e,t),Kt(t,[e])}var bi=0;function xi(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=bi++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function Si(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function Ci(e,t){return e=Si(e),t=Si(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var wi=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Ti=[],Ei=0,Di=0;function Oi(){for(var e=Ei,t=Di=Ei=0;t<e;){var n=Ti[t];Ti[t++]=null;var r=Ti[t];Ti[t++]=null;var i=Ti[t];Ti[t++]=null;var a=Ti[t];if(Ti[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Mi(n,i,a)}}function ki(e,t,n,r){Ti[Ei++]=e,Ti[Ei++]=t,Ti[Ei++]=n,Ti[Ei++]=r,Di|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Ai(e,t,n,r){return ki(e,t,n,r),Ni(e)}function ji(e,t){return ki(e,null,null,t),Ni(e)}function Mi(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-it(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Ni(e){if(50<kd)throw kd=0,Ad=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Pi={};function Fi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ii(e,t,n,r){return new Fi(e,t,n,r)}function Li(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ri(e,t){var n=e.alternate;return n===null?(n=Ii(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function zi(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Bi(e,t,n,r,a,o){var s=0;if(r=e,typeof r==`function`)Li(r)&&(s=1);else if(typeof r==`string`)s=qm(e,n,De.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(r){case fe:return e=Ii(31,n,t,a),e.elementType=fe,e.lanes=o,e;case ne:return Vi(n.children,a,o,t);case re:s=8,a|=24;break;case ie:return e=Ii(12,n,t,a|2),e.elementType=ie,e.lanes=o,e;case ce:return e=Ii(13,n,t,a),e.elementType=ce,e.lanes=o,e;case le:return e=Ii(19,n,t,a),e.elementType=le,e.lanes=o,e;case pe:case he:return e=a|32,e=Ii(30,n,t,e),e.elementType=he,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case oe:s=10;break a;case ae:s=9;break a;case se:s=11;break a;case ue:s=14;break a;case de:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=Ii(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Vi(e,t,n,r){return e=Ii(7,e,r,t),e.lanes=n,e}function Hi(e,t,n){return e=Ii(6,e,null,t),e.lanes=n,e}function Ui(e){var t=Ii(18,null,null,0);return t.stateNode=e,t}function Wi(e,t,n){return t=Ii(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Gi=new WeakMap;function Ki(e,t){if(typeof e==`object`&&e){var n=Gi.get(e);return n===void 0?(t={value:e,source:t,stack:Ve(t)},Gi.set(e,t),t):n}return{value:e,source:t,stack:Ve(t)}}var qi=[],Ji=0,Yi=null,Xi=0,Zi=[],Qi=0,$i=null,ea=1,ta=``;function na(e,t){qi[Ji++]=Xi,qi[Ji++]=Yi,Yi=e,Xi=t}function ra(e,t,n){Zi[Qi++]=ea,Zi[Qi++]=ta,Zi[Qi++]=$i,$i=e;var r=ea;e=ta;var i=32-it(r)-1;r&=~(1<<i),n+=1;var a=32-it(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,ea=1<<32-it(t)+i|n<<i|r,ta=a+e}else ea=1<<a|n<<i|r,ta=e}function ia(e){e.return!==null&&(na(e,1),ra(e,1,0))}function aa(e){for(;e===Yi;)Yi=qi[--Ji],qi[Ji]=null,Xi=qi[--Ji],qi[Ji]=null;for(;e===$i;)$i=Zi[--Qi],Zi[Qi]=null,ta=Zi[--Qi],Zi[Qi]=null,ea=Zi[--Qi],Zi[Qi]=null}function oa(e,t){Zi[Qi++]=ea,Zi[Qi++]=ta,Zi[Qi++]=$i,ea=t.id,ta=t.overflow,$i=e}var sa=null,I=null,L=!1,ca=null,la=!1,ua=Error(i(519));function da(e){throw _a(Ki(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),ua}function fa(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[Ot]=e,t[kt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),dn(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),hn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=wn),t=!0):t=!1,t||da(e,!0)}function pa(e){for(sa=e.return;sa;)switch(sa.tag){case 5:case 31:case 13:la=!1;return;case 27:case 3:la=!0;return;default:sa=sa.return}}function ma(e){if(e!==sa)return!1;if(!L)return pa(e),L=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&I&&da(e),pa(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));I=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));I=dm(e)}else t===27?(t=I,Sp(e.type)?(e=um,um=null,I=e):I=t):I=sa?lm(e.stateNode.nextSibling):null;return!0}function ha(){I=sa=null,L=!1}function ga(){var e=ca;return e!==null&&(pd===null?pd=e:pd.push.apply(pd,e),ca=null),e}function _a(e){ca===null?ca=[e]:ca.push(e)}var va=Te(null),ya=null,ba=null;function xa(e,t,n){j(va,t._currentValue),t._currentValue=n}function Sa(e){e._currentValue=va.current,Ee(va)}function Ca(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function wa(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),Ca(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Ca(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),Ca(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Ta(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Gr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===Ae.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}a=a.return}return e!==null&&wa(t,e,n,r),t.flags|=262144,e!==null}function Ea(e){for(e=e.firstContext;e!==null;){if(!Gr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Da(e){ya=e,ba=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Oa(e){return Aa(ya,e)}function ka(e,t){return ya===null&&Da(e),Aa(e,t)}function Aa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},ba===null){if(e===null)throw Error(i(308));ba=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ba=ba.next=t;return n}var ja=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Ma=t.unstable_scheduleCallback,Na=t.unstable_NormalPriority,Pa={$$typeof:oe,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Fa(){return{controller:new ja,data:new Map,refCount:0}}function Ia(e){e.refCount--,e.refCount===0&&Ma(Na,function(){e.controller.abort()})}function La(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Ra=null;function za(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ba=null,Va=0,Ha=0,Ua=null;function Wa(e,t){if(Ba===null){var n=Ba=[];Va=0,Ha=Pf(),Ua={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Va++,t.then(Ga,Ga),t}function Ga(){if(--Va===0&&(Ra=null,Ba!==null)){Ua!==null&&(Ua.status=`fulfilled`);var e=Ba;Ba=null,Ha=0,Ua=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Ka(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var qa=k.S;k.S=function(e,t){if(gd=qe(),typeof t==`object`&&t&&typeof t.then==`function`&&Wa(e,t),Ra!==null)for(var n=bf;n!==null;)La(n,Ra),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)La(r,n),r=r.next;if(Ha!==0){r=Ra,r===null&&(r=Ra=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}qa!==null&&qa(e,t)};var Ja=Te(null);function Ya(){var e=Ja.current;return e===null?G.pooledCache:e}function Xa(e,t){t===null?j(Ja,Ja.current):j(Ja,t.pool)}function Za(){var e=Ya();return e===null?null:{parent:Pa._currentValue,pool:e}}var Qa=Error(i(460)),$a=Error(i(474)),eo=Error(i(542)),to={then:function(){}};function no(e){return e=e.status,e===`fulfilled`||e===`rejected`}function ro(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(wn,wn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,so(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(wn,wn);else{if(e=G,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,so(e),e}throw ao=t,Qa}}function io(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(ao=e,Qa):e}}var ao=null;function oo(){if(ao===null)throw Error(i(459));var e=ao;return ao=null,e}function so(e){if(e===Qa||e===eo)throw Error(i(483))}var co=null,lo=0;function uo(e){var t=lo;return lo+=1,co===null&&(co=[]),ro(co,e,t)}function fo(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function po(e,t){throw t.$$typeof===te?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function mo(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=Ri(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=134217730,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=134217730),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Hi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===ne?(e=d(e,t,n.props.children,r,n.key),fo(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===de&&io(i)===t.type)?(t=a(t,n.props),fo(t,n),t.return=e,t):(t=Bi(n.type,n.key,n.props,null,e.mode,r),fo(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Wi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=Vi(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Hi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case D:return n=Bi(t.type,t.key,t.props,null,e.mode,n),fo(n,t),n.return=e,n;case O:return t=Wi(t,e.mode,n),t.return=e,t;case de:return t=io(t),f(e,t,n)}if(xe(t)||ve(t))return t=Vi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,uo(t),n);if(t.$$typeof===oe)return f(e,ka(e,t),n);po(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case D:return n.key===i?l(e,t,n,r):null;case O:return n.key===i?u(e,t,n,r):null;case de:return n=io(n),p(e,t,n,r)}if(xe(n)||ve(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,uo(n),r);if(n.$$typeof===oe)return p(e,t,ka(e,n),r);po(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case D:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case O:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case de:return r=io(r),m(e,t,n,r,i)}if(xe(r)||ve(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,uo(r),i);if(r.$$typeof===oe)return m(e,t,n,ka(t,r),i);po(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),L&&na(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return L&&na(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),L&&na(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),L&&na(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return L&&na(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),L&&na(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===ne&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case D:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===ne){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),fo(c,o),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===de&&io(l)===r.type){n(e,r.sibling),c=a(r,o.props),fo(c,o),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}o.type===ne?(c=Vi(o.props.children,e.mode,c,o.key),fo(c,o),c.return=e,e=c):(c=Bi(o.type,o.key,o.props,null,e.mode,c),fo(c,o),c.return=e,e=c)}return s(e);case O:a:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}c=Wi(o,e.mode,c),c.return=e,e=c}return s(e);case de:return o=io(o),_(e,r,o,c)}if(xe(o))return h(e,r,o,c);if(ve(o)){if(l=ve(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,uo(o),c);if(o.$$typeof===oe)return _(e,r,ka(e,o),c);po(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=Hi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{lo=0;var i=_(e,t,n,r);return co=null,i}catch(t){if(t===Qa||t===eo)throw t;var a=Ii(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var ho=mo(!0),go=mo(!1),_o=!1;function vo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function yo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function bo(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function xo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,W&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Ni(e),Mi(e,null,n),t}return ki(e,r,t,n),Ni(e)}function So(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,xt(e,n)}}function Co(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var wo=!1;function To(){if(wo){var e=Ua;if(e!==null)throw e}}function Eo(e,t,n,r){wo=!1;var i=e.updateQueue;_o=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(q&f)===f:(r&f)===f){f!==0&&f===Ha&&(wo=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break a;d=E({},d,f);break a;case 2:_o=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),sd|=o,e.lanes=o,e.memoizedState=d}}function Do(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function Oo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Do(n[e],t)}var ko=Te(null),Ao=Te(0);function jo(e,t){e=od,j(Ao,e),j(ko,t),od=e|t.baseLanes}function Mo(){j(Ao,od),j(ko,ko.current)}function No(){od=Ao.current,Ee(ko),Ee(Ao)}var Po=Te(null),Fo=null;function Io(e){var t=e.alternate;j(Vo,Vo.current&1),j(Po,e),Fo===null&&(t===null||ko.current!==null||t.memoizedState!==null)&&(Fo=e)}function Lo(e){j(Vo,Vo.current),j(Po,e),Fo===null&&(Fo=e)}function Ro(e){e.tag===22?(j(Vo,Vo.current),j(Po,e),Fo===null&&(Fo=e)):zo()}function zo(){j(Vo,Vo.current),j(Po,Po.current)}function Bo(e){Ee(Po),Fo===e&&(Fo=null),Ee(Vo)}var Vo=Te(0);function Ho(e,t){j(Po,Po.current),j(Vo,t)}function Uo(e){Ee(Vo),Ee(Po),Fo===e&&(Fo=null)}function Wo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Go=0,R=null,z=null,Ko=null,qo=!1,Jo=!1,Yo=!1,Xo=0,Zo=0,Qo=null,$o=0;function B(){throw Error(i(321))}function es(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Gr(e[n],t[n]))return!1;return!0}function ts(e,t,n,r,i,a){return Go=a,R=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,k.H=e===null||e.memoizedState===null?vc:yc,Yo=!1,a=n(r,i),Yo=!1,Jo&&(a=rs(t,n,r,i)),ns(e),a}function ns(e){k.H=_c;var t=z!==null&&z.next!==null;if(Go=0,Ko=z=R=null,qo=!1,Zo=0,Qo=null,t)throw Error(i(300));e===null||Ic||(e=e.dependencies,e!==null&&Ea(e)&&(Ic=!0))}function rs(e,t,n,r){R=e;var a=0;do{if(Jo&&(Qo=null),Zo=0,Jo=!1,25<=a)throw Error(i(301));if(a+=1,Ko=z=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}k.H=bc,o=t(n,r)}while(Jo);return o}function is(){var e=k.H,t=e.useState()[0];return t=typeof t.then==`function`?ds(t):t,e=e.useState()[0],(z===null?null:z.memoizedState)!==e&&(R.flags|=1024),t}function as(){var e=Xo!==0;return Xo=0,e}function os(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function ss(e){if(qo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}qo=!1}Go=0,Ko=z=R=null,Jo=!1,Zo=Xo=0,Qo=null}function cs(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ko===null?R.memoizedState=Ko=e:Ko=Ko.next=e,Ko}function ls(){if(z===null){var e=R.alternate;e=e===null?null:e.memoizedState}else e=z.next;var t=Ko===null?R.memoizedState:Ko.next;if(t!==null)Ko=t,z=e;else{if(e===null)throw R.alternate===null?Error(i(467)):Error(i(310));z=e,e={memoizedState:z.memoizedState,baseState:z.baseState,baseQueue:z.baseQueue,queue:z.queue,next:null},Ko===null?R.memoizedState=Ko=e:Ko=Ko.next=e}return Ko}function us(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ds(e){var t=Zo;return Zo+=1,Qo===null&&(Qo=[]),e=ro(Qo,e,t),t=R,(Ko===null?t.memoizedState:Ko.next)===null&&(t=t.alternate,k.H=t===null||t.memoizedState===null?vc:yc),e}function fs(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return ds(e);if(e.$$typeof===ge)return;if(e.$$typeof===oe)return Oa(e)}throw Error(i(438,String(e)))}function ps(e){var t=null,n=R.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=R.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=us(),R.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=me;return t.index++,n}function ms(e,t){return typeof t==`function`?t(e):t}function hs(e){return gs(ls(),z,e)}function gs(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Go&f)===f:(q&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Ha&&(d=!0);else if((Go&p)===p){u=u.next,p===Ha&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,R.lanes|=p,sd|=p;f=u.action,Yo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,R.lanes|=f,sd|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Gr(o,e.memoizedState)&&(Ic=!0,d&&(n=Ua,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function _s(e){var t=ls(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Gr(o,t.memoizedState)||(Ic=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function vs(e,t,n){var r=R,a=ls(),o=L;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Gr((z||a).memoizedState,n);if(s&&(a.memoizedState=n,Ic=!0),a=a.queue,Us(xs.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||Ko!==null&&!!(Ko.memoizedState.tag&1),Rs(e?9:8,{destroy:void 0},bs.bind(null,r,a,n,t),null),e){if(r.flags|=2048,G===null)throw Error(i(349));o||Go&127||ys(r,t,n)}return n}function ys(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=R.updateQueue,t===null?(t=us(),R.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function bs(e,t,n,r){t.value=n,t.getSnapshot=r,Ss(t)&&Cs(e)}function xs(e,t,n){return n(function(){Ss(t)&&Cs(e)})}function Ss(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Gr(e,n)}catch{return!0}}function Cs(e){var t=ji(e,2);t!==null&&Pd(t,e,2)}function ws(e){var t=cs();if(typeof e==`function`){var n=e;if(e=n(),Yo){rt(!0);try{n()}finally{rt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ms,lastRenderedState:e},t}function Ts(e,t,n,r){return e.baseState=n,gs(e,z,typeof r==`function`?r:ms)}function Es(e,t,n,r,a){if(mc(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};k.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Ds(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Ds(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=k.T,o={};o.types=a===null?null:a.types,k.T=o;try{var s=n(i,r),c=k.S;c!==null&&c(o,s),Os(e,t,s)}catch(n){As(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),k.T=a}}else try{a=n(i,r),Os(e,t,a)}catch(n){As(e,t,n)}}function Os(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){ks(e,t,n)},function(n){return As(e,t,n)}):ks(e,t,n)}function ks(e,t,n){t.status=`fulfilled`,t.value=n,js(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Ds(e,n)))}function As(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,js(t),t=t.next;while(t!==r)}e.action=null}function js(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Ms(e,t){return t}function Ns(e,t){if(L){var n=G.formState;if(n!==null){a:{var r=R;if(L){if(I){b:{for(var i=I,a=la;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break b}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){I=lm(i.nextSibling),r=i.data===`F!`;break a}}da(r)}r=!1}r&&(t=n[0])}}return n=cs(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ms,lastRenderedState:t},n.queue=r,n=dc.bind(null,R,r),r.dispatch=n,r=ws(!1),a=pc.bind(null,R,!1,r.queue),r=cs(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Es.bind(null,R,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Ps(e){return Fs(ls(),z,e)}function Fs(e,t,n){if(t=gs(e,t,Ms)[0],e=hs(ms)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=ds(t)}catch(e){throw e===Qa?eo:e}else r=t;t=ls();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(R.flags|=2048,Rs(9,{destroy:void 0},Is.bind(null,i,n),null)),[r,a,e]}function Is(e,t){e.action=t}function Ls(e){var t=ls(),n=z;if(n!==null)return Fs(t,n,e);ls(),t=t.memoizedState,n=ls();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Rs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=R.updateQueue,t===null&&(t=us(),R.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function zs(){return ls().memoizedState}function Bs(e,t,n,r){var i=cs();R.flags|=e,i.memoizedState=Rs(1|t,{destroy:void 0},n,r===void 0?null:r)}function Vs(e,t,n,r){var i=ls();r=r===void 0?null:r;var a=i.memoizedState.inst;z!==null&&r!==null&&es(r,z.memoizedState.deps)?i.memoizedState=Rs(t,a,n,r):(R.flags|=e,i.memoizedState=Rs(1|t,a,n,r))}function Hs(e,t){Bs(8390656,8,e,t)}function Us(e,t){Vs(2048,8,e,t)}function Ws(e){R.flags|=4;var t=R.updateQueue;if(t===null)t=us(),R.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Gs(e){var t=ls().memoizedState;return Ws({ref:t,nextImpl:e}),function(){if(W&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function Ks(e,t){return Vs(4,2,e,t)}function qs(e,t){return Vs(4,4,e,t)}function Js(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ys(e,t,n){n=n==null?null:n.concat([e]),Vs(4,4,Js.bind(null,t,e),n)}function Xs(){}function Zs(e,t){var n=ls();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&es(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Qs(e,t){var n=ls();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&es(t,r[1]))return r[0];if(r=e(),Yo){rt(!0);try{e()}finally{rt(!1)}}return n.memoizedState=[r,t],r}function $s(e,t,n){return n===void 0||Go&1073741824&&!(q&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),R.lanes|=e,sd|=e,n)}function ec(e,t,n,r){return Gr(n,t)?n:ko.current===null?!(Go&106)||Go&1073741824&&!(q&261930)?(Ic=!0,e.memoizedState=n):(e=Md(),R.lanes|=e,sd|=e,t):(e=$s(e,n,r),Gr(e,t)||(Ic=!0),e)}function tc(e,t,n,r,i){var a=A.p;A.p=a!==0&&8>a?a:8;var o=k.T,s={};s.types=o===null?null:o.types,k.T=s,pc(e,!1,t,n);try{var c=i(),l=k.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?fc(e,t,Ka(c,r),jd(e)):fc(e,t,r,jd(e))}catch(n){fc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{A.p=a,o!==null&&s.types!==null&&(o.types=s.types),k.T=o}}function nc(){}function rc(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=ic(e).queue;tc(e,a,t,Se,n===null?nc:function(){return ac(e),n(r)})}function ic(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Se,baseState:Se,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ms,lastRenderedState:Se},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ms,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function ac(e){var t=ic(e);t.next===null&&(t=e.alternate.memoizedState),fc(e,t.next.queue,{},jd())}function oc(){return Oa(sh)}function sc(){return ls().memoizedState}function cc(){return ls().memoizedState}function lc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=bo(n);var r=xo(t,e,n);r!==null&&(Pd(r,t,n),So(r,t,n)),t={cache:Fa()},e.payload=t;return}t=t.return}}function uc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},mc(e)?hc(t,n):(n=Ai(e,t,n,r),n!==null&&(Pd(n,e,r),gc(n,t,r)))}function dc(e,t,n){fc(e,t,n,jd())}function fc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(mc(e))hc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Gr(s,o))return ki(e,t,i,0),G===null&&Oi(),!1}catch{}if(n=Ai(e,t,i,r),n!==null)return Pd(n,e,r),gc(n,t,r),!0}return!1}function pc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},mc(e)){if(t)throw Error(i(479))}else t=Ai(e,n,r,2),t!==null&&Pd(t,e,2)}function mc(e){var t=e.alternate;return e===R||t!==null&&t===R}function hc(e,t){Jo=qo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function gc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,xt(e,n)}}var _c={readContext:Oa,use:fs,useCallback:B,useContext:B,useEffect:B,useImperativeHandle:B,useLayoutEffect:B,useInsertionEffect:B,useMemo:B,useReducer:B,useRef:B,useState:B,useDebugValue:B,useDeferredValue:B,useTransition:B,useSyncExternalStore:B,useId:B,useHostTransitionStatus:B,useFormState:B,useActionState:B,useOptimistic:B,useMemoCache:B,useCacheRefresh:B,useEffectEvent:B},vc={readContext:Oa,use:fs,useCallback:function(e,t){return cs().memoizedState=[e,t===void 0?null:t],e},useContext:Oa,useEffect:Hs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Bs(4194308,4,Js.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Bs(4194308,4,e,t)},useInsertionEffect:function(e,t){Bs(4,2,e,t)},useMemo:function(e,t){var n=cs();t=t===void 0?null:t;var r=e();if(Yo){rt(!0);try{e()}finally{rt(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=cs();if(n!==void 0){var i=n(t);if(Yo){rt(!0);try{n(t)}finally{rt(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=uc.bind(null,R,e),[r.memoizedState,e]},useRef:function(e){var t=cs();return e={current:e},t.memoizedState=e},useState:function(e){e=ws(e);var t=e.queue,n=dc.bind(null,R,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Xs,useDeferredValue:function(e,t){return $s(cs(),e,t)},useTransition:function(){var e=ws(!1);return e=tc.bind(null,R,e.queue,!0,!1),cs().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=R,a=cs();if(L){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),G===null)throw Error(i(349));q&127||ys(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Hs(xs.bind(null,r,o,e),[e]),r.flags|=2048,Rs(9,{destroy:void 0},bs.bind(null,r,o,n,t),null),n},useId:function(){var e=cs(),t=G.identifierPrefix;if(L){var n=ta,r=ea;n=(r&~(1<<32-it(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Xo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=$o++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:oc,useFormState:Ns,useActionState:Ns,useOptimistic:function(e){var t=cs();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=pc.bind(null,R,!0,n),n.dispatch=t,[e,t]},useMemoCache:ps,useCacheRefresh:function(){return cs().memoizedState=lc.bind(null,R)},useEffectEvent:function(e){var t=cs(),n={impl:e};return t.memoizedState=n,function(){if(W&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},yc={readContext:Oa,use:fs,useCallback:Zs,useContext:Oa,useEffect:Us,useImperativeHandle:Ys,useInsertionEffect:Ks,useLayoutEffect:qs,useMemo:Qs,useReducer:hs,useRef:zs,useState:function(){return hs(ms)},useDebugValue:Xs,useDeferredValue:function(e,t){return ec(ls(),z.memoizedState,e,t)},useTransition:function(){var e=hs(ms)[0],t=ls().memoizedState;return[typeof e==`boolean`?e:ds(e),t]},useSyncExternalStore:vs,useId:sc,useHostTransitionStatus:oc,useFormState:Ps,useActionState:Ps,useOptimistic:function(e,t){return Ts(ls(),z,e,t)},useMemoCache:ps,useCacheRefresh:cc,useEffectEvent:Gs},bc={readContext:Oa,use:fs,useCallback:Zs,useContext:Oa,useEffect:Us,useImperativeHandle:Ys,useInsertionEffect:Ks,useLayoutEffect:qs,useMemo:Qs,useReducer:_s,useRef:zs,useState:function(){return _s(ms)},useDebugValue:Xs,useDeferredValue:function(e,t){var n=ls();return z===null?$s(n,e,t):ec(n,z.memoizedState,e,t)},useTransition:function(){var e=_s(ms)[0],t=ls().memoizedState;return[typeof e==`boolean`?e:ds(e),t]},useSyncExternalStore:vs,useId:sc,useHostTransitionStatus:oc,useFormState:Ls,useActionState:Ls,useOptimistic:function(e,t){var n=ls();return z===null?(n.baseState=e,[e,n.queue.dispatch]):Ts(n,z,e,t)},useMemoCache:ps,useCacheRefresh:cc,useEffectEvent:Gs};function xc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:E({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Sc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=bo(r);i.payload=t,n!=null&&(i.callback=n),t=xo(e,i,r),t!==null&&(Pd(t,e,r),So(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=bo(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=xo(e,i,r),t!==null&&(Pd(t,e,r),So(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=bo(n);r.tag=2,t!=null&&(r.callback=t),t=xo(e,r,n),t!==null&&(Pd(t,e,n),So(t,e,n))}};function Cc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Kr(n,r)||!Kr(i,a):!0}function wc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Sc.enqueueReplaceState(t,t.state,null)}function Tc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=E({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Ec(e){wi(e)}function Dc(e){console.error(e)}function Oc(e){wi(e)}function kc(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Ac(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function jc(e,t,n){return n=bo(n),n.tag=3,n.payload={element:null},n.callback=function(){kc(e,t)},n}function Mc(e){return e=bo(e),e.tag=3,e}function Nc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Ac(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Ac(t,n,r),typeof i!=`function`&&(yd===null?yd=new Set([this]):yd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Pc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&Ta(t,n,a,!0),n=Po.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Fo===null?Kd():n.alternate===null&&Y===0&&(Y=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===to?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,a)),!1;case 22:return n.flags|=65536,r===to?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,a)),!1}throw Error(i(435,n.tag))}return mf(e,r,a),Kd(),!1}if(L)return t=Po.current,t===null?(r!==ua&&(t=Error(i(423),{cause:r}),_a(Ki(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Ki(r,n),a=jc(e.stateNode,r,a),Co(e,a),Y!==4&&(Y=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==ua&&(e=Error(i(422),{cause:r}),_a(Ki(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Ki(o,n),fd===null?fd=[o]:fd.push(o),Y!==4&&(Y=2),t===null)return!0;r=Ki(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=jc(n.stateNode,r,e),Co(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(yd===null||!yd.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Mc(a),Nc(a,e,n,r),Co(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Fc=Error(i(461)),Ic=!1;function Lc(e,t,n,r){t.child=e===null?go(t,null,n,r):ho(t,e.child,n,r)}function Rc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Da(t),r=ts(e,t,n,o,a,i),s=as(),e!==null&&!Ic?(os(e,t,i),fl(e,t,i)):(L&&s&&ia(t),t.flags|=1,Lc(e,t,r,i),t.child)}function zc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Li(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Bc(e,t,a,r,i)):(e=Bi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!pl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Kr:n,n(o,r)&&e.ref===t.ref)return fl(e,t,i)}return t.flags|=1,e=Ri(a,r),e.ref=t.ref,e.return=t,t.child=e}function Bc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Kr(a,r)&&e.ref===t.ref){if(Ic=!1,t.pendingProps=r=a,pl(e,i))e.flags&131072&&(Ic=!0);else return t.lanes=e.lanes,fl(e,t,i)}}return Jc(e,t,n,r,i)}function Vc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Uc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Xa(t,a===null?null:a.cachePool),a===null?Mo():jo(t,a),Ro(t);else return r=t.lanes=536870912,Uc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Xa(t,null),Mo(),zo()):(Xa(t,a.cachePool),jo(t,a),zo(),t.memoizedState=null);return Lc(e,t,i,n),t.child}function Hc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Uc(e,t,n,r,i){var a=Ya();return a=a===null?null:{parent:Pa._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Xa(t,null),Mo(),Ro(t),e!==null&&Ta(e,t,r,!0),t.childLanes=i,null}function Wc(e,t){return t=rl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Gc(e,t,n){return ho(t,e.child,null,n),e=Wc(t,t.pendingProps),e.flags|=2,Bo(t),t.memoizedState=null,e}function Kc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(L){if(r.mode===`hidden`)return e=Wc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Hc(null,e);if(Lo(t),(e=I)?(e=am(e,la),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:$i===null?null:{id:ea,overflow:ta},retryLane:536870912,hydrationErrors:null},n=Ui(e),n.return=t,t.child=n,sa=t,I=null)):e=null,e===null)throw da(t);return t.lanes=536870912,null}return Wc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Lo(t),a){if(t.flags&256)t.flags&=-257,t=Gc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(Ic||Ta(e,t,n,!1),a=(n&e.childLanes)!==0,Ic||a){if(ko.current===null){if(r=G,r!==null&&(s=St(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,ji(e,s),Pd(r,e,s),Fc;Kd()}t=Gc(e,t,n)}else e=o.treeContext,I=lm(s.nextSibling),sa=t,L=!0,ca=null,la=!1,e!==null&&oa(t,e),t=Wc(t,r),t.flags|=134221824;return t}return e=Ri(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function qc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Jc(e,t,n,r,i){return Da(t),n=ts(e,t,n,r,void 0,i),r=as(),e!==null&&!Ic?(os(e,t,i),fl(e,t,i)):(L&&r&&ia(t),t.flags|=1,Lc(e,t,n,i),t.child)}function Yc(e,t,n,r,i,a){return Da(t),t.updateQueue=null,n=rs(t,r,n,i),ns(e),r=as(),e!==null&&!Ic?(os(e,t,a),fl(e,t,a)):(L&&r&&ia(t),t.flags|=1,Lc(e,t,n,a),t.child)}function Xc(e,t,n,r,i){if(Da(t),t.stateNode===null){var a=Pi,o=n.contextType;typeof o==`object`&&o&&(a=Oa(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Sc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},vo(t),o=n.contextType,a.context=typeof o==`object`&&o?Oa(o):Pi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(xc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Sc.enqueueReplaceState(a,a.state,null),Eo(t,r,a,i),To(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Tc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Pi,typeof u==`object`&&u&&(o=Oa(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&wc(t,a,r,o),_o=!1;var f=t.memoizedState;a.state=f,Eo(t,r,a,i),To(),l=t.memoizedState,s||f!==l||_o?(typeof d==`function`&&(xc(t,n,d,r),l=t.memoizedState),(c=_o||Cc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,yo(e,t),o=t.memoizedProps,u=Tc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Pi,typeof l==`object`&&l&&(c=Oa(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&wc(t,a,r,c),_o=!1,f=t.memoizedState,a.state=f,Eo(t,r,a,i),To();var p=t.memoizedState;o!==d||f!==p||_o||e!==null&&e.dependencies!==null&&Ea(e.dependencies)?(typeof s==`function`&&(xc(t,n,s,r),p=t.memoizedState),(u=_o||Cc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Ea(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,qc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=ho(t,e.child,null,i),t.child=ho(t,null,n,i)):Lc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=fl(e,t,i),e}function Zc(e,t,n,r){return ha(),t.flags|=256,Lc(e,t,n,r),t.child}var Qc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $c(e){return{baseLanes:e,cachePool:Za()}}function el(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ud),e}function tl(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Vo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(L){if(i?Io(t):zo(),(e=I)?(e=am(e,la),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:$i===null?null:{id:ea,overflow:ta},retryLane:536870912,hydrationErrors:null},n=Ui(e),n.return=t,t.child=n,sa=t,I=null)):e=null,e===null)throw da(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(zo(),i=t.mode,a=rl({mode:`hidden`,children:a},i),r=Vi(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=$c(n),r.childLanes=el(e,o,n),t.memoizedState=Qc,Hc(null,r)):(Io(t),nl(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return al(e,t,a,o,r,c,s,n)}return i?(zo(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Ri(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&1206910976,c===null?(i=Vi(i,a,n,null),i.flags|=2):i=Ri(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Hc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=$c(n):(a=i.cachePool,a===null?a=Za():(s=Pa._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=el(e,o,n),t.memoizedState=Qc,Hc(e.child,r)):(Io(t),n=e.child,e=n.sibling,n=Ri(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function nl(e,t){return t=rl({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function rl(e,t){return e=Ii(22,e,null,t),e.lanes=0,e}function il(e,t,n){return ho(t,e.child,null,n),e=nl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function al(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(Io(t),t.flags&=-257,il(e,t,c)):t.memoizedState===null?(zo(),o=a.fallback,s=t.mode,a=rl({mode:`visible`,children:a.children},s),o=Vi(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,ho(t,e.child,null,c),a=t.child,a.memoizedState=$c(c),a.childLanes=el(e,r,c),t.memoizedState=Qc,Hc(null,a)):(zo(),t.child=e.child,t.flags|=128,null);if(Io(t),sm(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var l=r.dgst;return r=l,r!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,_a({value:a,source:null,stack:null})),il(e,t,c)}if(Ic||Ta(e,t,c,!1),r=(c&e.childLanes)!==0,Ic||r){if(ko.current!==null)return il(e,t,c);if(r=G,r!==null&&(a=St(r,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,ji(e,a),Pd(r,e,a),Fc;return om(o)||Kd(),il(e,t,c)}return om(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,I=lm(o.nextSibling),sa=t,L=!0,ca=null,la=!1,e!==null&&oa(t,e),t=nl(t,a.children),t.flags|=134221824,t)}function ol(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Ca(e.return,t,n)}function sl(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Wo(n)===null&&(t=e),e=e.sibling}return t}function cl(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function ll(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function ul(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Vo.current;if(t.flags&128)return Ho(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Ho(t,o),i===`backwards`&&e!==null?(ll(e),Lc(e,t,r,n),ll(e)):Lc(e,t,r,n),r=L?Xi:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ol(e,n,t);else if(e.tag===19)ol(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=sl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,ll(t)),cl(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Wo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}cl(t,!0,n,null,a,r);break;case`together`:cl(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=sl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),cl(t,!1,i,n,a,r)}return t.child}function dl(e,t,n){var r=t.pendingProps;return xa(t,t.type,r.value),Lc(e,t,r.children,n),t.child}function fl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),sd|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Ta(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=Ri(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ri(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function pl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Ea(e)))}function ml(e,t,n){switch(t.tag){case 3:je(t,t.stateNode.containerInfo),xa(t,Pa,e.memoizedState.cache),ha();break;case 27:case 5:Ne(t);break;case 4:je(t,t.stateNode.containerInfo);break;case 10:xa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Lo(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Io(t),t.flags|=128,null;r=Ta(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?tl(e,t,n):(Io(t),e=fl(e,t,n),e===null?null:e.sibling)}Io(t);break;case 19:if(t.flags&128)return ul(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(Ta(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return ul(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Ho(t,Vo.current),r)break;return null;case 22:return t.lanes=0,Vc(e,t,n,t.pendingProps);case 24:xa(t,Pa,e.memoizedState.cache)}return fl(e,t,n)}function hl(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Ic=!0;else{if(!pl(e,n)&&!(t.flags&128))return Ic=!1,ml(e,t,n);Ic=!!(e.flags&131072)}}else Ic=!1,L&&t.flags&1048576&&ra(t,Xi,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=io(t.elementType),t.type=e,typeof e==`function`)Li(e)?(r=Tc(e,r),t.tag=1,t=Xc(null,t,e,r,n)):(t.tag=0,t=Jc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===se){t.tag=11,t=Rc(null,t,e,r,n);break a}if(a===ue){t.tag=14,t=zc(null,t,e,r,n);break a}if(a===oe){t.tag=10,t.type=e,t=dl(null,t,n);break a}}throw t=be(e)||e,Error(i(306,t,``))}}return t;case 0:return Jc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Tc(r,t.pendingProps),Xc(e,t,r,a,n);case 3:a:{if(je(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,yo(e,t),Eo(t,r,null,n);var s=t.memoizedState;if(r=s.cache,xa(t,Pa,r),r!==o.cache&&wa(t,[Pa],n,!0),To(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Zc(e,t,r,n);break a}if(r!==a){a=Ki(Error(i(424)),t),_a(a),t=Zc(e,t,r,n);break a}switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(I=lm(e.firstChild),sa=t,L=!0,ca=null,la=!0,n=go(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(ha(),r===a){t=fl(e,t,n);break a}Lc(e,t,r,n)}t=t.child}return t;case 26:return qc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:L||(t.stateNode=fp(t.type,t.pendingProps,ke.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ne(t),e===null&&L&&(r=t.stateNode=hm(t.type,t.pendingProps,ke.current),sa=t,la=!0,a=I,Sp(t.type)?(um=a,I=lm(r.firstChild)):I=a),Lc(e,t,t.pendingProps.children,n),qc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&L&&((a=r=I)&&(r=rm(r,t.type,t.pendingProps,la),r===null?a=!1:(t.stateNode=r,sa=t,I=lm(r.firstChild),la=!1,a=!0)),a||da(t)),Ne(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,pp(a,o)?r=null:s!==null&&pp(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=ts(e,t,is,null,null,n),sh._currentValue=a),qc(e,t),Lc(e,t,r,n),t.child;case 6:return e===null&&L&&((e=n=I)&&(n=im(n,t.pendingProps,la),n===null?e=!1:(t.stateNode=n,sa=t,I=null,e=!0)),e||da(t)),null;case 13:return tl(e,t,n);case 4:return je(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=ho(t,null,r,n):Lc(e,t,r,n),t.child;case 11:return Rc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,qc(e,t),Lc(e,t,r,n),t.child;case 8:return Lc(e,t,t.pendingProps.children,n),t.child;case 12:return Lc(e,t,t.pendingProps.children,n),t.child;case 10:return dl(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,Da(t),a=Oa(a),r=r(a),t.flags|=1,Lc(e,t,r,n),t.child;case 14:return zc(e,t,t.type,t.pendingProps,n);case 15:return Bc(e,t,t.type,t.pendingProps,n);case 19:return ul(e,t,n);case 31:return Kc(e,t,n);case 22:return Vc(e,t,n,t.pendingProps);case 24:return Da(t),r=Oa(Pa),e===null?(a=Ya(),a===null&&(a=G,o=Fa(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},vo(t),xa(t,Pa,a)):((e.lanes&n)!==0&&(yo(e,t),Eo(t,null,null,n),To()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,xa(t,Pa,r),r!==a.cache&&wa(t,[Pa],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),xa(t,Pa,r))),Lc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:L&&ia(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:qc(e,t),Lc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function gl(e){e.flags|=4}function _l(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw ao=to,$a}}else e.flags&=-16777217}function vl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw ao=to,$a}}function yl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:gt(),e.lanes|=t,dd|=t)}function bl(e,t){if(!L)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function V(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&1206910976,r|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function xl(e,t,n){var r=t.pendingProps;switch(aa(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return V(t),null;case 1:return V(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Sa(Pa),Me(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ma(t)?gl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ga())),V(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(gl(t),o===null?(V(t),_l(t,a,null,r,n)):(V(t),vl(t,o))):o?o===e.memoizedState?(V(t),t.flags&=-16777217):(gl(t),V(t),vl(t,o)):(e=e.memoizedProps,e!==r&&gl(t),V(t),_l(t,a,e,r,n)),null;case 27:if(Pe(t),n=ke.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return V(t),t.subtreeFlags&=-33554433,null}e=De.current,ma(t)?fa(t,e):(e=hm(a,r,n),t.stateNode=e,gl(t))}return V(t),t.subtreeFlags&=-33554433,null;case 5:if(Pe(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return V(t),t.subtreeFlags&=-33554433,null}if(o=De.current,ma(t))fa(t,o);else{var s=lp(ke.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[Ot]=t,o[kt]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(np(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&gl(t)}}return V(t),t.subtreeFlags&=-33554433,_l(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=ke.current,ma(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=sa,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[Ot]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||da(t,!0)}else e=lp(e).createTextNode(r),e[Ot]=t,t.stateNode=e}return V(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=ma(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[Ot]=t}else ha(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),e=!1}else n=ga(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Bo(t),t):(Bo(t),null);if(t.flags&128)throw Error(i(558))}return V(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=ma(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[Ot]=t}else ha(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),a=!1}else a=ga(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Bo(t),t):(Bo(t),null)}return Bo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),yl(t,t.updateQueue),V(t),null);case 4:return Me(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,V(t),null;case 10:return Sa(t.type),V(t),null;case 19:if(Uo(t),r=t.memoizedState,r===null)return V(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)bl(r,!1);else{if(Y!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=Wo(e),o!==null){for(t.flags|=128,bl(r,!1),e=o.updateQueue,t.updateQueue=e,yl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)zi(n,e),n=n.sibling;return Ho(t,Vo.current&1|2),L&&na(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&qe()>_d&&(t.flags|=128,a=!0,bl(r,!1),t.lanes=4194304)}}else{if(!a){if(e=Wo(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,yl(t,e),bl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!L)return V(t),null}else 2*qe()-r.renderingStartTime>_d&&n!==536870912&&(t.flags|=128,a=!0,bl(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;a:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break a}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=qe(),e.sibling=null,o=Vo.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||L?Ho(t,o):(n=o,j(Po,t),j(Vo,n),Fo===null&&(Fo=t)),L&&na(t,r.treeForkCount),e}return V(t),null;case 22:case 23:return Bo(t),No(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(V(t),t.subtreeFlags&6&&(t.flags|=8192)):V(t),n=t.updateQueue,n!==null&&yl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&Ee(Ja),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Sa(Pa),V(t),null;case 25:return null;case 30:return t.flags|=33554432,V(t),null}throw Error(i(156,t.tag))}function Sl(e,t){switch(aa(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Sa(Pa),Me(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Pe(t),null;case 31:if(t.memoizedState!==null){if(Bo(t),t.alternate===null)throw Error(i(340));ha()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Bo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));ha()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Uo(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Me(),null;case 10:return Sa(t.type),null;case 22:case 23:return Bo(t),No(),e!==null&&Ee(Ja),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Sa(Pa),null;case 25:return null;default:return null}}function Cl(e,t){switch(aa(t),t.tag){case 3:Sa(Pa),Me();break;case 26:case 27:case 5:Pe(t);break;case 4:Me();break;case 31:t.memoizedState!==null&&Bo(t);break;case 13:Bo(t);break;case 19:Uo(t);break;case 10:Sa(t.type);break;case 22:case 23:Bo(t),No(),e!==null&&Ee(Ja);break;case 24:Sa(Pa)}}function wl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Tl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function El(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Oo(t,n)}catch(t){Z(e,e.return,t)}}}function Dl(e,t,n){n.props=Tc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Ol(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=xi(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function kl(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function Al(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function jl(e){for(var t=e.return;t!==null&&(Pl(t)&&em(e.stateNode,t.stateNode),!Nl(t));)t=t.return}function Ml(e){for(var t=e.return;t!==null&&(Pl(t)&&tm(e.stateNode,t.stateNode),!Nl(t));)t=t.return}function Nl(e){return e.tag===5||e.tag===3||e.tag===27}function Pl(e){return e&&e.tag===7&&e.stateNode!==null}function Fl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Il(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[kt]=t}catch(t){Z(e,e.return,t)}}function Ll(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Rl(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Ll(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function zl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=wn)),Al(e,r),N=!0;else if(i!==4&&(i===27&&(Al(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(zl(e,t,n,r),e=e.sibling;e!==null;)zl(e,t,n,r),e=e.sibling}function Bl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Al(e,r),N=!0;else if(i!==4&&(i===27&&(Al(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Bl(e,t,n,r),e=e.sibling;e!==null;)Bl(e,t,n,r),e=e.sibling}function Vl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[Ot]=e,t[kt]=n}catch(t){Z(e,e.return,t)}}var Hl=!1,Ul=null;function Wl(e){(e.tag===30||e.subtreeFlags&33554432)&&(Hl=!0)}var Gl=null;function Kl(){var e=Gl;return Gl=null,e}var ql=0;function Jl(e,t,n,r,i){return ql=0,Yl(e.child,t,n,r,i)}function Yl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Hl=!0,Tp(o,ql===0?t:t+`_`+ql,n),ql++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Yl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Xl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Xl(e.child,t),e=e.sibling}function Zl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Zl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;t=Ci(t.default,t.share),t!==`none`&&(Jl(e,n,t,null,!1)||Xl(e.child,!1))}e=e.sibling}}function Ql(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=xi(r,n),a=Ci(r.default,n.paired?r.share:r.enter);a===`none`?Zl(e):Jl(e,i,a,null,!1)?(Zl(e),n.paired||t||Nd(e,r.onEnter)):Xl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Ql(e,t),e=e.sibling;else Zl(e)}function $l(e){if(Ul!==null&&Ul.size!==0){var t=Ul;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=Ci(n.default,n.share);if(a!==`none`&&(Jl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):Xl(e.child,!1)),t.delete(r),t.size===0)break}}}$l(e)}e=e.sibling}}}function eu(e){if(e.tag===30){var t=e.memoizedProps,n=xi(t,e.stateNode),r=Ul===null?void 0:Ul.get(n),i=Ci(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Jl(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Ul.delete(n),Nd(e,t.onShare)):Xl(e.child,!1)),Ul!==null&&$l(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)eu(e),e=e.sibling;else Ul!==null&&$l(e)}function tu(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=xi(t,e.stateNode);t=Ci(t.default,t.update),e.flags&=-5,t!==`none`&&Jl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&tu(e);e=e.sibling}}function nu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Xl(e.child,!1))}nu(e)}e=e.sibling}}function ru(e){if(e.tag===30)e.stateNode.paired=null,Xl(e.child,!1),nu(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)ru(e),e=e.sibling;else nu(e)}function iu(e){for(e=e.child;e!==null;)e.tag===30?Xl(e.child,!1):e.subtreeFlags&33554432&&iu(e),e=e.sibling}function au(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&ql<a.length){var l=a[ql],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,ql===0?n:n+`_`+ql,i),s&&e.flags&4||(Gl===null&&(Gl=[]),Gl.push(c,ql===0?r:r+`_`+ql,t.memoizedProps)),ql++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:au(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function ou(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=xi(n,r),a=Ci(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;ql=0,i=au(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&ou(e,t);e=e.sibling}}var su=!1,H=!1,cu=!1,lu=!1,uu=typeof WeakSet==`function`?WeakSet:Set,du=null,fu=!1,pu=!1,mu=!1,hu=!1;function gu(e,t,n){if(e=e.containerInfo,sp=gh,e=Zr(e),Qr(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else a:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,du=t,t=n?9270:1024;du!==null;){if(e=du,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&eu(r[a]);if(e.alternate===null&&e.flags&2)n&&Wl(e),_u(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&eu(r),_u(n);continue}if(r!==null&&r.memoizedState!==null){n&&Wl(e),_u(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,du=r):(n&&tu(e),_u(n))}}Ul=null}function _u(e){for(;du!==null;){var t=du,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=Tc(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=xi(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=Ci(a.default,a.update),a!==`none`&&Jl(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if(r=t.sibling,r!==null){r.return=t.return,du=r;break}du=t.return}}function vu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Lu(e,n),r&4&&wl(5,n);break;case 1:if(Lu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Tc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&El(n),r&512&&Ol(n,n.return);break;case 3:if(Lu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Oo(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Vl(n);case 26:case 5:Lu(e,n),t===null&&r&4&&Fl(n),r&512&&Ol(n,n.return);break;case 12:Lu(e,n);break;case 31:Lu(e,n),r&4&&Eu(e,n);break;case 13:Lu(e,n),r&4&&Du(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||su,!r){var a=t!==null&&t.memoizedState!==null||H;t=su,i=H,su=r,(H=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),zu(e,n,r)):Lu(e,n),su=t,H=i}break;case 30:Lu(e,n),r&512&&Ol(n,n.return);break;case 7:r&512&&Ol(n,n.return);default:Lu(e,n)}}function yu(e,t){for(e=e.child;e!==null;)bu(e,t),e=e.sibling}function bu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}xu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,N=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&yu(e,t);break;default:yu(e,t)}}function xu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){a:{var n=e,r=t;switch(n.tag){case 4:bu(n,r);break a;case 22:n.memoizedState===null&&xu(n,r);break a;default:xu(n,r)}}e=e.sibling}}function Su(e){var t=e.alternate;t!==null&&(e.alternate=null,Su(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Lt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var U=null,Cu=!1;function wu(e,t,n){for(n=n.child;n!==null;)Tu(e,t,n),n=n.sibling}function Tu(e,t,n){if(M&&typeof M.onCommitFiberUnmount==`function`)try{M.onCommitFiberUnmount(nt,n)}catch{}switch(n.tag){case 26:H||kl(n,t),wu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!H&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:H||kl(n,t),Ml(n);var r=U,i=Cu;Sp(n.type)&&(U=n.stateNode,Cu=!1),wu(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),U=r,Cu=i;break;case 5:H||kl(n,t),Ml(n);case 6:if(n.tag===6&&Ml(n),r=U,i=Cu,U=null,wu(e,t,n),U=r,Cu=i,U!==null){if(Cu)try{(U.nodeType===9?U.body:U.nodeName===`HTML`?U.ownerDocument.body:U).removeChild(n.stateNode),N=!0}catch(e){Z(n,t,e)}else try{U.removeChild(n.stateNode),N=!0}catch(e){Z(n,t,e)}}break;case 18:U!==null&&(Cu?(e=U,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(U,n.stateNode));break;case 4:r=U,i=Cu,U=n.stateNode.containerInfo,Cu=!0,wu(e,t,n),U=r,Cu=i;break;case 0:case 11:case 14:case 15:Tl(2,n,t),H||Tl(4,n,t),wu(e,t,n);break;case 1:H||(kl(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Dl(n,t,r)),wu(e,t,n);break;case 21:wu(e,t,n);break;case 22:H=(r=H)||n.memoizedState!==null,wu(e,t,n),H=r;break;case 30:kl(n,t),wu(e,t,n);break;case 7:H||kl(n,t),wu(e,t,n);break;default:wu(e,t,n)}}function Eu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Du(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Ou(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new uu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new uu),t;default:throw Error(i(435,e.tag))}}function ku(e,t){var n=Ou(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Au(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;a:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){U=l.stateNode,Cu=!1;break a}break;case 5:U=l.stateNode,Cu=!1;break a;case 3:case 4:U=l.stateNode.containerInfo,Cu=!0;break a}l=l.return}if(U===null)throw Error(i(160));Tu(s,c,o),U=null,Cu=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Mu(t,e,n),t=t.sibling}var ju=null;function Mu(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Au(t,e,n),Nu(e),a&4&&(Tl(3,e,e.return),wl(3,e),Tl(5,e,e.return));break;case 1:Au(t,e,n),Nu(e),a&512&&(H||r===null||kl(r,r.return)),a&64&&su&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=ju,Au(t,e,n),Nu(e),a&512&&(H||r===null||kl(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(su)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{a:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;b:switch(t){case`title`:r=a.getElementsByTagName(`title`)[0],(!r||r[Ft]||r[Ot]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),np(r,t,n),r[Ot]=e,Ht(r),t=r;break a;case`link`:if(o=Gm(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break b}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=Gm(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break b}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[Ot]=e,Ht(r),t=r}e.stateNode=t}}else su||Km(o,e.type,e.stateNode)}else e.stateNode=Bm(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&Il(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode,t===null||H||t.parentNode.removeChild(t)):a.count--,n===null?su||Km(o,e.type,e.stateNode):Bm(o,n,e.memoizedProps))}break;case 27:Au(t,e,n),Nu(e),a&512&&(H||r===null||kl(r,r.return)),r!==null&&a&4&&Il(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=cu,cu=!1,Au(t,e,n),cu=o,Nu(e),a&512&&(H||r===null||kl(r,r.return)),e.flags&32){t=e.stateNode;try{gn(t,``),N=!0}catch(t){Z(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Il(e,t,r===null?t:r.memoizedProps)),a&1024&&(lu=!0);break;case 6:if(Au(t,e,n),Nu(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,N=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(N=!1,Wm=null,o=ju,ju=bm(t.containerInfo),Au(t,e,n),ju=o,Nu(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}lu&&(lu=!1,Pu(e)),N=!1;break;case 4:a=cu,cu=su,r=Qt(),o=ju,ju=bm(e.stateNode.containerInfo),Au(t,e,n),Nu(e),ju=o,N&&pu&&(mu=!0),N=r,cu=a;break;case 12:Au(t,e,n),Nu(e);break;case 31:Au(t,e,n),Nu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 13:Au(t,e,n),Nu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(hd=qe()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=su,l=H,u=cu;su=c||o,cu=u||o,H=l||s,Au(t,e,n),H=l,cu=u,su=c,Nu(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||su||H||(t=s||H,n=su,r=H,su=o||su,H=t,Ru(e,2),su=n,H=r),!o&&cu||yu(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,ku(e,n))));break;case 19:Au(t,e,n),Nu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 30:a&512&&(H||r===null||kl(r,r.return)),a=Qt(),o=pu,s=(n&335544064)===n,c=e.memoizedProps,pu=s&&Ci(c.default,c.update)!==`none`,Au(t,e,n),Nu(e),s&&r!==null&&N&&(e.flags|=4),pu=o,N=a;break;case 21:break;case 7:a&512&&(H||r===null||kl(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Au(t,e,n),Nu(e)}}function Nu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Ll(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(Pl(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(Nl(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;Bl(e,Rl(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(gn(l,``),n.flags&=-33),Bl(e,Rl(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;zl(e,Rl(e),u,s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Pu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Pu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Fu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Iu(t,e),t=t.sibling;else ou(t,!1)}function Iu(e,t){var n=e.alternate;if(n===null)Ql(e,!1);else switch(e.tag){case 3:if(hu=fu=!1,Kl(),Fu(t,e),!fu&&!mu){if(e=Gl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),hu=!0}Gl=null;break;case 5:Fu(t,e);break;case 4:r=fu,fu=!1,Fu(t,e),fu&&(mu=!0),fu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Fu(t,e):Ql(e,!1));break;case 30:r=fu,i=Kl(),fu=!1,Fu(t,e),fu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=xi(a,o),o=xi(n.memoizedProps,o);var s=Ci(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,ql=0,t=au(e,n,t,o,s,a,!0),ql!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Gl=i):i!==null&&(i.push.apply(i,Gl),Gl=i),fu=e.flags&32?!0:r;break;default:Fu(t,e)}}function Lu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)vu(e,t.alternate,t),t=t.sibling}function Ru(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:Tl(4,n,n.return),Ru(n,r);break;case 1:kl(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&Dl(n,n.return,i),Ru(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:kl(n,n.return),n.tag!==5&&n.tag!==27||Ml(n),Ru(n,r);break;case 6:Ml(n);break;case 26:kl(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||H||i.parentNode.removeChild(i),Ru(n,r);break;case 22:n.memoizedState===null&&Ru(n,r);break;case 30:kl(n,n.return),Ru(n,r);break;case 7:kl(n,n.return);default:Ru(n,r)}e=e.sibling}}function zu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:zu(i,a,n),wl(4,a);break;case 1:if(zu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)Do(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&El(a),Ol(a,a.return);break;case 27:n&2&&Vl(a);case 5:a.tag!==5&&a.tag!==27||jl(a),zu(i,a,n),s&&r===null&&o&4&&Fl(a),Ol(a,a.return);break;case 6:jl(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||su||Km(bm(c.ownerDocument),a.type,c),zu(i,a,n),s&&r===null&&o&4&&Fl(a),Ol(a,a.return);break;case 12:zu(i,a,n);break;case 31:zu(i,a,n),s&&o&4&&Eu(i,a);break;case 13:zu(i,a,n),s&&o&4&&Du(i,a);break;case 22:a.memoizedState===null&&zu(i,a,n),Ol(a,a.return);break;case 30:zu(i,a,n),Ol(a,a.return);break;case 7:Ol(a,a.return);default:zu(i,a,n)}t=t.sibling}}function Bu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Ia(n))}function Vu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ia(e))}function Hu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Uu(e,t,n,r),t=t.sibling;else i&&iu(t)}function Uu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&ru(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Hu(e,t,n,r),a&2048&&wl(9,t);break;case 1:Hu(e,t,n,r);break;case 3:Hu(e,t,n,r),i&&hu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Ia(a)));break;case 12:if(a&2048){Hu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Hu(e,t,n,r);break;case 31:Hu(e,t,n,r);break;case 13:Hu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&ru(t),o._visibility&2?Hu(e,t,n,r):(o._visibility|=2,Wu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&ru(s),o._visibility&2?Hu(e,t,n,r):Gu(e,t)),a&2048&&Bu(s,t);break;case 24:Hu(e,t,n,r),a&2048&&Vu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Xl(a.child,!0),Xl(t.child,!0))),Hu(e,t,n,r);break;default:Hu(e,t,n,r)}}function Wu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Wu(a,o,s,c,i),wl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Wu(a,o,s,c,i)):u._visibility&2?Wu(a,o,s,c,i):Gu(a,o),i&&l&2048&&Bu(o.alternate,o);break;case 24:Wu(a,o,s,c,i),i&&l&2048&&Vu(o.alternate,o);break;default:Wu(a,o,s,c,i)}t=t.sibling}}function Gu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Gu(n,r),i&2048&&Bu(r.alternate,r);break;case 24:Gu(n,r),i&2048&&Vu(r.alternate,r);break;default:Gu(n,r)}t=t.sibling}}var Ku=8192;function qu(e,t,n){if(e.subtreeFlags&Ku)for(e=e.child;e!==null;)Ju(e,t,n),e=e.sibling}function Ju(e,t,n){switch(e.tag){case 26:qu(e,t,n),e.flags&Ku&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,ju,e.memoizedState,e.memoizedProps));break;case 5:qu(e,t,n),e.flags&Ku&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=ju;ju=bm(e.stateNode.containerInfo),qu(e,t,n),ju=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Ku,Ku=16777216,qu(e,t,n),Ku=r):qu(e,t,n));break;case 30:if((e.flags&Ku)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Ul===null&&(Ul=new Map),Ul.set(r,i)}qu(e,t,n);break;default:qu(e,t,n)}}function Yu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Xu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];du=r,$u(r,e)}Yu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Zu(e),e=e.sibling}function Zu(e){switch(e.tag){case 0:case 11:case 15:Xu(e),e.flags&2048&&Tl(9,e,e.return);break;case 3:Xu(e);break;case 12:Xu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Qu(e)):Xu(e);break;default:Xu(e)}}function Qu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];du=r,$u(r,e)}Yu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Tl(8,t,t.return),Qu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Qu(t));break;default:Qu(t)}e=e.sibling}}function $u(e,t){for(;du!==null;){var n=du;switch(n.tag){case 0:case 11:case 15:Tl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Ia(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,du=r;else a:for(n=e;du!==null;){r=du;var i=r.sibling,a=r.return;if(Su(r),r===n){du=null;break a}if(i!==null){i.return=a,du=i;break a}du=a}}}var ed={getCacheForType:function(e){var t=Oa(Pa),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Oa(Pa).controller.signal}},td=typeof WeakMap==`function`?WeakMap:Map,W=0,G=null,K=null,q=0,J=0,nd=null,rd=!1,id=!1,ad=!1,od=0,Y=0,sd=0,cd=0,ld=0,ud=0,dd=0,fd=null,pd=null,md=!1,hd=0,gd=0,_d=1/0,vd=null,yd=null,X=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return W&2&&q!==0?q&-q:k.T===null?Tt():Pf()}function Md(){if(ud===0){if(!(q&536870912)||L){var e=lt;lt<<=1,!(lt&3932160)&&(lt=262144),ud=e}else ud=536870912}return e=Po.current,e!==null&&(e.flags|=32),ud}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(xi(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===G&&(J===2||J===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,q,ud,!1)),vt(e,n),W&2&&e===G||(e===G&&(!(W&2)&&(cd|=n),Y===4&&Rd(e,q,ud,!1)),Ef(e))}function Fd(e,t,n){if(W&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||pt(e,t),a=r?Yd(e,t):qd(e,t,!0),o=r;do{if(a===0){id&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,o&&!Ld(n))a=qd(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=fd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,s).flags|=256),s=qd(c,s,!1),s!==2&&s!==6){if(ad&&!l){c.errorRecoveryDisabledLanes|=o,cd|=o,a=4;break a}o=pd,pd=a,o!==null&&(pd===null?pd=o:pd.push.apply(pd,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Vd(e,0),Rd(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ud,!rd);break a;case 2:pd=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=hd+300-qe(),10<a)){if(Rd(r,t,ud,!rd),ft(r,0,!0)!==0)break a;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,pd,vd,md,t,ud,cd,dd,rd,o,`Throttled`,-0,0),a);break a}Id(r,n,pd,vd,md,t,ud,cd,dd,rd,o,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:wn},Ul=null,Ju(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?hd-qe():(a&4194048)===a?gd-qe():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Gr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=mt(e,t),t&=~ld,t&=~cd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-it(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&bt(e,n,t)}function zd(){return W&6?!0:(Df(0,!1),!1)}function Bd(){if(K!==null){if(J===0)var e=K.return;else e=K,ba=ya=null,ss(e),co=null,lo=0,e=K;for(;e!==null;)Cl(e.alternate,e),e=e.return;K=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),G=e,K=n=Ri(e.current,null),q=t,J=0,nd=null,rd=!1,id=pt(e,t),ad=!1,dd=ud=ld=cd=sd=Y=0,pd=fd=null,md=!1,od=mt(e,t),Oi(),n}function Hd(e,t){R=null,k.H=_c,t===Qa||t===eo?(t=oo(),J=3):t===$a?(t=oo(),J=4):J=t===Fc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,nd=t,K===null&&(Y=1,kc(e,Ki(t,e.current)))}function Ud(){var e=Po.current;return e===null?!0:(q&4194048)===q?Fo===null:(q&62914560)===q||q&536870912?e===Fo:!1}function Wd(){var e=k.H;return k.H=_c,e===null?_c:e}function Gd(){var e=k.A;return k.A=ed,e}function Kd(){Y=4,rd||(q&4194048)!==q&&Po.current!==null||(id=!0),!(sd&134217727)&&!(cd&134217727)||G===null||Rd(G,q,ud,!1)}function qd(e,t,n){var r=W;W|=2;var i=Wd(),a=Gd();(G!==e||q!==t)&&(vd=null,Vd(e,t)),t=!1;var o=Y;a:do try{if(J!==0&&K!==null){var s=K,c=nd;switch(J){case 8:Bd(),o=6;break a;case 3:case 2:case 9:case 6:Po.current===null&&(t=!0);var l=J;if(J=0,nd=null,$d(e,s,c,l),n&&id){o=0;break a}break;default:l=J,J=0,nd=null,$d(e,s,c,l)}}Jd(),o=Y;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,ba=ya=null,W=r,k.H=i,k.A=a,K===null&&(G=null,q=0,Oi()),o}function Jd(){for(;K!==null;)Zd(K)}function Yd(e,t){var n=W;W|=2;var r=Wd(),a=Gd();G!==e||q!==t?(vd=null,_d=qe()+500,Vd(e,t)):id=pt(e,t);a:do try{if(J!==0&&K!==null){t=K;var o=nd;b:switch(J){case 1:J=0,nd=null,$d(e,t,o,1);break;case 2:case 9:if(no(o)){J=0,nd=null,Qd(t);break}t=function(){J!==2&&J!==9||G!==e||(J=7),Ef(e)},o.then(t,t);break a;case 3:J=7;break a;case 4:J=5;break a;case 7:no(o)?(J=0,nd=null,Qd(t)):(J=0,nd=null,$d(e,t,o,7));break;case 5:var s=null;switch(K.tag){case 26:s=K.memoizedState;case 5:case 27:var c=K;if(s?Ym(s):c.stateNode.complete){J=0,nd=null;var l=c.sibling;if(l!==null)K=l;else{var u=c.return;u===null?K=null:(K=u,ef(u))}break b}}J=0,nd=null,$d(e,t,o,5);break;case 6:J=0,nd=null,$d(e,t,o,6);break;case 8:Bd(),Y=6;break a;default:throw Error(i(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return ba=ya=null,k.H=r,k.A=a,W=n,K===null?(G=null,q=0,Oi(),Y):0}function Xd(){for(;K!==null&&!Ge();)Zd(K)}function Zd(e){var t=hl(e.alternate,e,od);e.memoizedProps=e.pendingProps,t===null?ef(e):K=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Yc(n,t,t.pendingProps,t.type,void 0,q);break;case 11:t=Yc(n,t,t.pendingProps,t.type.render,t.ref,q);break;case 5:ss(t);var r=t;r===sa&&(L?(pa(r),r.tag===5&&r.stateNode!=null&&(I=r.stateNode)):(pa(r),L=!0));default:Cl(n,t),t=K=zi(t,od),t=hl(n,t,od)}e.memoizedProps=e.pendingProps,t===null?ef(e):K=t}function $d(e,t,n,r){ba=ya=null,ss(t),co=null,lo=0;var i=t.return;try{if(Pc(e,i,t,n,q)){Y=1,kc(e,Ki(n,e.current)),K=null;return}}catch(t){if(i!==null)throw K=i,t;Y=1,kc(e,Ki(n,e.current)),K=null;return}t.flags&32768?(L||r===1?e=!0:id||q&536870912?e=!1:(rd=e=!0,(r===2||r===9||r===3||r===6)&&(r=Po.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,rd);return}e=t.return;var n=xl(t.alternate,t,od);if(n!==null){K=n;return}if(t=t.sibling,t!==null){K=t;return}K=t=e}while(t!==null);Y===0&&(Y=5)}function tf(e,t){do{var n=Sl(e.alternate,e);if(n!==null){n.flags&=32767,K=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){K=e;return}K=e=n}while(e!==null);Y=6,K=null}function nf(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(X!==0);if(W&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===G&&(K=G=null,q=0),xd=t,bd=e,Sd=n,wd=a,Td=r,rf(e,t,n,s,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=Di,yt(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=za(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(Ze,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),Hl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=k.T,k.T=null,i=A.p,A.p=2,a=W,W|=4;try{gu(e,t,n)}finally{W=a,A.p=i,k.T=r}}X=1,Hl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){if(X!==0){var t=bd.onRecoverableError;t(e,{componentStack:null})}}function of(){X===3&&(X=0,Iu(xd,bd),X=4)}function sf(){if(X===1){X=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=k.T,k.T=null;var i=A.p;A.p=2;var a=W;W|=4;try{pu=mu=!1,Mu(t,e,n),n=cp;var o=Zr(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&Xr(s.ownerDocument.documentElement,s)){if(c!==null&&Qr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Yr(s,h),v=Yr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{W=a,A.p=i,k.T=r}}e.current=t,X=2}}function cf(){if(X===2){X=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=k.T,k.T=null;var r=A.p;A.p=2;var i=W;W|=4;try{vu(e,t.alternate,t)}finally{W=i,A.p=r,k.T=n}}X=3}}function lf(){if(X===4||X===3){X=0;var e=Ed;Ed=null,Ke();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(yd=null),wt(r),n=n.stateNode,M&&typeof M.onCommitFiberRoot==`function`)try{M.onCommitFiberRoot(nt,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=k.T,a=A.p,A.p=2,k.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{k.T=n,A.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ia(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(X!==5)return!1;var e=bd,t=Cd;Cd=0;var n=wt(Sd),r=k.T,a=A.p;try{A.p=32>n?32:n,k.T=null,n=wd,wd=null;var o=bd,s=Sd;if(X=0,xd=bd=null,Sd=0,W&6)throw Error(i(331));var c=W;if(W|=4,Zu(o.current),Uu(o,o.current,s,n),W=c,Df(0,!1),M&&typeof M.onPostCommitFiberRoot==`function`)try{M.onPostCommitFiberRoot(nt,o)}catch{}return!0}finally{A.p=a,k.T=r,uf(e,t)}}function pf(e,t,n){t=Ki(n,t),t=jc(e.stateNode,t,2),e=xo(e,t,2),e!==null&&(vt(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(yd===null||!yd.has(r))){e=Ki(n,e),n=Mc(2),r=xo(t,n,2),r!==null&&(Nc(n,r,t,e),vt(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new td;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(ad=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,G===e&&(q&n)===n&&(Y===4||Y===3&&(q&62914560)===q&&300>qe()-hd?W&2?ld|=n:Vd(e,0):ld|=n,dd===q&&(dd=0)),Ef(e)}function gf(e,t){t===0&&(t=gt()),e=ji(e,t),e!==null&&(vt(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return Ue(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-it(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=q,a=ft(r,r===G?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||pt(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=qe(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}X!==0&&X!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-it(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=ht(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=G,n=q,n=ft(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(J===2||J===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&We(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||pt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&We(r),wt(n)){case 2:case 8:n=Xe;break;case 32:n=Ze;break;case 268435456:n=$e;break;default:n=Ze}return r=jf.bind(null,e),n=Ue(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&We(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=q;return r=ft(e,e===G?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,qe()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){W&6?Ue(Ye,Of):kf()})}function Pf(){if(Tf===0){var e=Ha;e===0&&(e=ct,ct<<=1,!(ct&261888)&&(ct=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:Cn(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[kt]||null).action),o=r.submitter;o&&(t=(t=o[kt]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Un(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);rc(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),rc(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<vi.length;Lf++){var Rf=vi[Lf];yi(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}yi(ui,`onAnimationEnd`),yi(di,`onAnimationIteration`),yi(fi,`onAnimationStart`),yi(`dblclick`,`onDoubleClick`),yi(`focusin`,`onFocus`),yi(`focusout`,`onBlur`),yi(pi,`onTransitionRun`),yi(mi,`onTransitionStart`),yi(hi,`onTransitionCancel`),yi(gi,`onTransitionEnd`),qt(`onMouseEnter`,[`mouseout`,`mouseover`]),qt(`onMouseLeave`,[`mouseout`,`mouseover`]),qt(`onPointerEnter`,[`pointerout`,`pointerover`]),qt(`onPointerLeave`,[`pointerout`,`pointerover`]),Kt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Kt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Kt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Kt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Kt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Kt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){wi(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){wi(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[jt];n===void 0&&(n=t[jt]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Wt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!Pn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Rt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}jn(function(){var r=a,i=En(n),s=[];a:{var c=_i.get(e);if(c!==void 0){var l=Un,u=e;switch(e){case`keypress`:if(zn(n)===0)break a;case`keydown`:case`keyup`:l=sr;break;case`focusin`:u=`focus`,l=Qn;break;case`focusout`:u=`blur`,l=Qn;break;case`beforeblur`:case`afterblur`:l=Qn;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Xn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=Zn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=ur;break;case ui:case di:case fi:l=$n;break;case gi:l=dr;break;case`scroll`:case`scrollend`:l=Gn;break;case`wheel`:l=fr;break;case`copy`:case`cut`:case`paste`:l=er;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=cr;break;case`submit`:l=lr;break;case`toggle`:case`beforetoggle`:l=pr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=Mn(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==Tn&&(u=n.relatedTarget||n.fromElement)&&(Rt(u)||u[At]))break a;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?Rt(l):null,l!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=Xn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=cr,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:Bt(c),h=l==null?u:Bt(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,Rt(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?ee(c,l,Yf):null,c!==null&&Xf(s,u,c,d,!1),l!==null&&f!==null&&Xf(s,f,l,d,!0)))}a:{if(c=r?Bt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var _=Nr;else if(Dr(c)){if(Pr)_=Ur;else{_=Vr;var v=Br}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&bn(r.elementType)&&(_=Nr):_=Hr;if(_&&=_(e,r)){Or(s,_,n,i);break a}v&&v(e,c,r)}switch(v=r?Bt(r):window,e){case`focusin`:(Dr(v)||v.contentEditable===`true`)&&(ei=v,ti=r,ni=null);break;case`focusout`:ni=ti=ei=null;break;case`mousedown`:ri=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:ri=!1,ii(s,n,i);break;case`selectionchange`:if($r)break;case`keydown`:case`keyup`:ii(s,n,i)}var y;if(hr)b:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break b;case`compositionend`:b=`onCompositionEnd`;break b;case`compositionupdate`:b=`onCompositionUpdate`;break b}b=void 0}else Cr?xr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(vr&&n.locale!==`ko`&&(Cr||b!==`onCompositionStart`?b===`onCompositionEnd`&&Cr&&(y=P()):(In=i,Ln=`value`in In?In.value:In.textContent,Cr=!0)),v=Jf(r,b),0<v.length&&(b=new tr(b,e,null,n,i),s.push({event:b,listeners:v}),y?b.data=y:(y=Sr(n),y!==null&&(b.data=y)))),(y=_r?wr(e,n):Tr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new tr(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),If(s,e,r,n,i)}Vf(s,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=Mn(e,n),i!=null&&r.unshift(qf(e,i,a)),i=Mn(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Mn(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=Mn(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||gn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&gn(e,``+r);else return;break;case`className`:en(e,`class`,r);break;case`tabIndex`:en(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:en(e,n,r);break;case`style`:yn(e,r,o);return;case`data`:if(t!==`object`){en(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Cn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Cn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=wn);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=Cn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),$t(e,`popover`,r);break;case`xlinkActuate`:tn(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:tn(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:tn(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:tn(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:tn(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:tn(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:tn(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:tn(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:tn(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:$t(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=xn.get(n)||n,$t(e,n,r);else return}N=!0}function tp(e,t,n,r,a,o){switch(n){case`style`:yn(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)gn(e,r);else if(typeof r==`number`||typeof r==`bigint`)gn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=wn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:return;case`innerText`:case`textContent`:return;default:if(!Gt.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[kt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break a}N=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):$t(e,n,r)}return}N=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}dn(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&pn(e,!!r,n,!0):pn(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}hn(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:$(e,t,l,r,n,null)}return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(bn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(N=!0),o=m;break;case`name`:m!==f&&(N=!0),a=m;break;case`checked`:m!==f&&(N=!0),u=m;break;case`defaultChecked`:m!==f&&(N=!0),d=m;break;case`value`:m!==f&&(N=!0),s=m;break;case`defaultValue`:m!==f&&(N=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}un(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(N=!0),p=o;break;case`defaultValue`:o!==l&&(N=!0),c=o;break;case`multiple`:o!==l&&(N=!0),s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?pn(e,!!n,n?[]:``,!1):pn(e,!!n,t,!0)):pn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(N=!0),p=a;break;case`defaultValue`:a!==o&&(N=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}mn(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:$(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:p!==m&&(N=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:$(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(bn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[Ot]=r,n[kt]=t,np(n,e,t),Ht(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Ft]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:E({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){a:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break a}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Rt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)a:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break a}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;a:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break a}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=ee(n,a,T),t===null?t=!1:(h(t,!0,C,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=ee(r,a,T),t===null?t=!1:(h(t,!0,w,a,r),a=x,S=x=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=b(a),Zp(a,n)):b(a).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Lt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Ft])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===wn&&(e.onclick=null),Lt(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Lt(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=A.d;A.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=zt(e);t!==null&&t.tag===5&&t.type===`form`?ac(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=ln(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),Ht(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+ln(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+ln(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+ln(n.imageSizes)+`"]`)):i+=`[href="`+ln(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=E({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[It]=!0,o.onload=o.onerror=function(){Ut(o)}),Ht(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+ln(r)+`"][href="`+ln(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=E({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),Ht(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Vt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=E({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);Ht(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Vt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=E({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Ht(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Vt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=E({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Ht(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var a=(a=ke.current)?bm(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Vt(a).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var o=Vt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(Fm(e)))?o._p||(s.instance=o,s.state.loading=5):(o=vm.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,o)),Lm(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Vt(a).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Pm(e){return`href="`+ln(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return E({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[It]){r.loading=1;return}}else t=e.createElement(`link`),t[It]=!0,t.onload=t.onerror=Ut.bind(null,t),np(t,`link`,n),Ht(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+ln(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+ln(n.href)+`"]`);if(r)return t.instance=r,Ht(r),r;var a=E({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Ht(r),np(r,`style`,a),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Pm(n.href);var o=e.querySelector(Fm(a));if(o)return t.state.loading|=4,t.instance=o,Ht(o),o;r=Im(n),(a=vm.get(a))&&Hm(r,a),o=(e.ownerDocument||e).createElement(`link`),Ht(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),np(o,`link`,r),t.state.loading|=4,Vm(o,n.precedence,e),t.instance=o;case`script`:return o=Rm(n.src),(a=e.querySelector(zm(o)))?(t.instance=a,Ht(a),a):(r=n,(a=vm.get(o))&&(r=E({},n),Um(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),Ht(a),np(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Ft]||a[Ot]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Ht(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),Ht(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:oe,Provider:null,Consumer:null,_currentValue:Se,_currentValue2:Se,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=_t(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=_t(0),this.hiddenUpdates=_t(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Ii(3,null,null,t),e.current=a,a.stateNode=e,t=Fa(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},vo(a),e}function uh(e){return e?(e=Pi,e):Pi}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=bo(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=xo(e,r,t),n!==null&&(Pd(n,e,t),So(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=ji(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=Ct(t);var n=ji(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=k.T;k.T=null;var a=A.p;try{A.p=2,yh(e,t,n,r)}finally{A.p=a,k.T=i}}function vh(e,t,n,r){var i=k.T;k.T=null;var a=A.p;try{A.p=8,yh(e,t,n,r)}finally{A.p=a,k.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=zt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=dt(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-it(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(W&6)&&(_d=qe()+500,Df(0,!1))}}break;case 31:case 13:s=ji(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=En(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Rt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Je()){case Ye:return 2;case Xe:return 8;case Ze:case Qe:return 32;case $e:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=zt(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Rt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,Et(e.priority,function(){hh(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,Et(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Tn=r,n.target.dispatchEvent(r),Tn=null}else return t=zt(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=zt(n);a!==null&&(e.splice(t,3),t-=3,rc(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[kt]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[kt]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;dh(n,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[At]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=Tt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=n.version;if(Kh!==`19.3.1`)throw Error(i(527,Kh,`19.3.1`));A.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode,e};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:k,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{nt=Jh.inject(qh),M=Jh}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Ec,s=Dc,c=Oc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,o,s,c,Uh),e[At]=t.current,Wf(e),new Wh(t)}})),g=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=c(u(),1),v=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,y=/^[\\/]{2}/;function b(e,t){return t+e.replace(/\\/g,`/`)}var x=`popstate`;function S(e){return typeof e==`object`&&!!e&&`pathname`in e&&`search`in e&&`hash`in e&&`state`in e&&`key`in e}function C(e={}){function t(e,t){let n=t.state?.masked,{pathname:r,search:i,hash:a}=n||e.location;return te(``,{pathname:r,search:i,hash:a},t.state&&t.state.usr||null,t.state&&t.state.key||`default`,n?{pathname:e.location.pathname,search:e.location.search,hash:e.location.hash}:void 0)}function n(e,t){return typeof t==`string`?t:D(t)}return ne(t,n,null,e)}function w(e,t){if(e===!1||e==null)throw Error(t)}function T(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function ee(){return Math.random().toString(36).substring(2,10)}function E(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function te(e,t,n=null,r,i){return{pathname:typeof e==`string`?e:e.pathname,search:``,hash:``,...typeof t==`string`?O(t):t,state:n,key:t&&t.key||r||ee(),mask:i}}function D({pathname:e=`/`,search:t=``,hash:n=``}){return t&&t!==`?`&&(e+=t.charAt(0)===`?`?t:`?`+t),n&&n!==`#`&&(e+=n.charAt(0)===`#`?n:`#`+n),e}function O(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function ne(e,t,n,r={}){let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=`POP`,c=null,l=u();l??(l=0,o.replaceState({...o.state,idx:l},``));function u(){return(o.state||{idx:null}).idx}function d(){s=`POP`;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:h.location,delta:t})}function f(e,t){s=`PUSH`;let r=S(e)?e:te(h.location,e,t);n&&n(r,e),l=u()+1;let d=E(r,l),f=h.createHref(r.mask||r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:h.location,delta:1})}function p(e,t){s=`REPLACE`;let r=S(e)?e:te(h.location,e,t);n&&n(r,e),l=u();let i=E(r,l),d=h.createHref(r.mask||r);o.replaceState(i,``,d),a&&c&&c({action:s,location:h.location,delta:0})}function m(e){return re(i,e)}let h={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(x,d),c=e,()=>{i.removeEventListener(x,d),c=null}},createHref(e){return t(i,e)},createURL:m,encodeLocation(e){let t=m(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:f,replace:p,go(e){return o.go(e)}};return h}function re(e,t,n=!1){let r=`http://localhost`;e&&(r=e.location.origin===`null`?e.location.href:e.location.origin),w(r,`No window.location.(origin|href) available to create URL`);let i=typeof t==`string`?t:D(t);return i=i.replace(/ $/,`%20`),!n&&y.test(i)&&(i=r+i),new URL(i,r)}function ie(e,t,n=`/`){return ae(e,t,n,!1)}function ae(e,t,n,r,i){let a=Se((typeof t==`string`?O(t):t).pathname||`/`,n);if(a==null)return null;let o=i??oe(e),s=null,c=A(a);for(let e=0;s==null&&e<o.length;++e)s=ye(o[e],c,r);return s}function oe(e){let t=se(e);return le(t),t}function se(e,t=[],n=[],r=``,i=!1){let a=(e,a,o=i,s)=>{let c={relativePath:s===void 0?e.path||``:s,caseSensitive:e.caseSensitive===!0,childrenIndex:a,route:e};if(c.relativePath.startsWith(`/`)){if(!c.relativePath.startsWith(r)&&o)return;w(c.relativePath.startsWith(r),`Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),c.relativePath=c.relativePath.slice(r.length)}let l=ke([r,c.relativePath]),u=n.concat(c);e.children&&e.children.length>0&&(w(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),se(e.children,t,u,l,o)),(e.path!=null||e.index)&&t.push({path:l,score:_e(l,e.index),routesMeta:u.map((e,t)=>{let[n,r]=k(e.relativePath,e.caseSensitive,t===u.length-1);return{...e,matcher:n,compiledParams:r}})})};return e.forEach((e,t)=>{if(e.path===``||!e.path?.includes(`?`))a(e,t);else for(let n of ce(e.path))a(e,t,!0,n)}),t}function ce(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=ce(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}function le(e){e.sort((e,t)=>e.score===t.score?ve(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score)}var ue=/^:[\w-]+$/,de=3,fe=2,pe=1,me=10,he=-2,ge=e=>e===`*`;function _e(e,t){let n=e.split(`/`),r=n.length;return n.some(ge)&&(r+=he),t&&(r+=fe),n.filter(e=>!ge(e)).reduce((e,t)=>e+(ue.test(t)?de:t===``?pe:me),r)}function ve(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function ye(e,t,n=!1){let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u={path:s.relativePath,caseSensitive:s.caseSensitive,end:c},d=s.matcher&&s.compiledParams?xe(u,l,s.matcher,s.compiledParams):be(u,l),f=s.route;if(!d&&c&&n&&!r[r.length-1].route.index&&(d=be({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!d)return null;Object.assign(i,d.params),o.push({params:i,pathname:ke([a,d.pathname]),pathnameBase:je(ke([a,d.pathnameBase])),route:f}),d.pathnameBase!==`/`&&(a=ke([a,d.pathnameBase]))}return o}function be(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=k(e.path,e.caseSensitive,e.end);return xe(e,t,n,r)}function xe(e,t,n,r){let i=t.match(n);if(!i)return null;let a=i[0],o=Ae(a,1),s=i.slice(1);return{params:r.reduce((e,{paramName:t,isOptional:n},r)=>{if(t===`*`){let e=s[r]||``;o=Ae(a.slice(0,a.length-e.length),1)}let i=s[r];return e[t]=n&&!i?void 0:(i||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function k(e,t=!1,n=!0){T(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,`/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,`/*`)}".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n,i,a)=>{if(r.push({paramName:t,isOptional:n!=null}),n){let t=a.charAt(i+e.length);return t&&t!==`/`?`/([^\\/]*)`:`(?:/([^\\/]*))?`}return`/([^\\/]+)`}).replace(/\/([\w-]+)\?(\/|$)/g,`(/$1)?$2`);return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function A(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return T(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function Se(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}function Ce(e,t=`/`){let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?O(e):e,a;return n?(n=Oe(n),a=n.startsWith(`/`)||n.startsWith(`\\`)?we(n.substring(1),`/`):we(n,t)):a=t,{pathname:a,search:Me(r),hash:Ne(i)}}function we(e,t){let n=Ae(t).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function Te(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Ee(e){return e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function j(e){let t=Ee(e);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function De(e,t,n,r=!1){let i;typeof e==`string`?i=O(e):(i={...e},w(!i.pathname||!i.pathname.includes(`?`),Te(`?`,`pathname`,`search`,i)),w(!i.pathname||!i.pathname.includes(`#`),Te(`#`,`pathname`,`hash`,i)),w(!i.search||!i.search.includes(`#`),Te(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=Ce(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var Oe=e=>e.replace(/[\\/]{2,}/g,`/`),ke=e=>Oe(e.join(`/`));function Ae(e,t=0){let n=e.length;for(;n>t&&e.charCodeAt(n-1)===47;)n--;return n===e.length?e:e.slice(0,n)}var je=e=>Ae(e).replace(/^\/*/,`/`),Me=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,Ne=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e,Pe=class{constructor(e,t,n,r=!1){this.status=e,this.statusText=t||``,this.internal=r,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function Fe(e){return e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e}function Ie(e){return ke(e.map(e=>e.route.path).filter(Boolean))||`/`}var Le=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function Re(e,t){let n=e;if(typeof n!=`string`||!v.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let r=n,i=!1;if(Le)try{let e=new URL(window.location.href),r=y.test(n)?new URL(b(n,e.protocol)):new URL(n),a=Se(r.pathname,t);r.origin===e.origin&&a!=null?n=a+r.search+r.hash:i=!0}catch{T(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:i,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var ze=new URL(`http://localhost`);function Be(e){if(e.createURL)return e.createURL(`/`);try{return new URL(e.createHref(`/`),ze)}catch{return ze}}function Ve(e,t){return e.origin===t.origin&&(e.origin!==`null`||e.protocol===t.protocol&&e.host===t.host)}function He(e,t){if(e.startsWith(`//`))return!0;let n=t.protocol.toLowerCase();return e.toLowerCase().startsWith(n)?t.host===``||e.slice(n.length).startsWith(`//`):!1}function Ue(e,t,n,r){let i=null;try{i=e==null?null:new URL(e,n)}catch{}let a=new URL(t,n),o=i!=null&&!Ve(i,n),s=!Ve(a,n);if(r===`reject`){if(o||s)throw Error(`External navigation is not allowed`)}else if(s&&(i==null||!He(e,i)||!Ve(i,a)))throw Error(`External navigation is not allowed`)}var We=[`POST`,`PUT`,`PATCH`,`DELETE`];new Set(We);var Ge=[`GET`,...We];new Set(Ge);var Ke=[`about:`,`blob:`,`chrome:`,`chrome-untrusted:`,`content:`,`data:`,`devtools:`,`file:`,`filesystem:`,`javascript:`];function qe(e){try{return Ke.includes(new URL(e).protocol)}catch{return!1}}var Je=_.createContext(null);Je.displayName=`DataRouter`;var Ye=_.createContext(null);Ye.displayName=`DataRouterState`;var Xe=_.createContext(!1);function Ze(){return _.useContext(Xe)}var Qe=_.createContext({isTransitioning:!1});Qe.displayName=`ViewTransition`;var $e=_.createContext(new Map);$e.displayName=`Fetchers`;var et=_.createContext(null);et.displayName=`Await`;var tt=_.createContext(null);tt.displayName=`Navigation`;var nt=_.createContext(null);nt.displayName=`Location`;var M=_.createContext({outlet:null,matches:[],isDataRoute:!1});M.displayName=`Route`;var rt=_.createContext(null);rt.displayName=`RouteError`;var it=`REACT_ROUTER_ERROR`,at=`REDIRECT`,ot=`ROUTE_ERROR_RESPONSE`;function st(e){if(e.startsWith(`${it}:${at}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`&&typeof t.location==`string`&&typeof t.reloadDocument==`boolean`&&typeof t.replace==`boolean`)return t}catch{}}function ct(e){if(e.startsWith(`${it}:${ot}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`)return new Pe(t.status,t.statusText,t.data)}catch{}}function lt(e,{relative:t}={}){w(ut(),`useHref() may be used only in the context of a <Router> component.`);let{basename:n,navigator:r}=_.useContext(tt),{hash:i,pathname:a,search:o}=_t(e,{relative:t}),s=a;return n!==`/`&&(s=a===`/`?n:ke([n,a])),r.createHref({pathname:s,search:o,hash:i})}function ut(){return _.useContext(nt)!=null}function dt(){return w(ut(),`useLocation() may be used only in the context of a <Router> component.`),_.useContext(nt).location}var ft=`You should call navigate() in a React.useEffect(), not when your component is first rendered.`;function pt(e){_.useContext(tt).static||_.useLayoutEffect(e)}function mt(){let{isDataRoute:e}=_.useContext(M);return e?Pt():ht()}function ht(){w(ut(),`useNavigate() may be used only in the context of a <Router> component.`);let e=_.useContext(Je),{basename:t,navigator:n}=_.useContext(tt),{matches:r}=_.useContext(M),{pathname:i}=dt(),a=JSON.stringify(j(r)),o=_.useRef(!1);return pt(()=>{o.current=!0}),_.useCallback((r,s={})=>{if(T(o.current,ft),!o.current)return;if(typeof r==`number`){n.go(r);return}let c=De(r,JSON.parse(a),i,s.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:ke([t,c.pathname])),Ue(typeof r==`string`?r:D(r),n.createHref(c),Be(n),`reject`),(s.replace?n.replace:n.push)(c,s.state,s)},[t,n,a,i,e])}_.createContext(null);function gt(){let{matches:e}=_.useContext(M);return e[e.length-1]?.params??{}}function _t(e,{relative:t}={}){let{matches:n}=_.useContext(M),{pathname:r}=dt(),i=JSON.stringify(j(n));return _.useMemo(()=>De(e,JSON.parse(i),r,t===`path`),[e,i,r,t])}function vt(e,t){return yt(e,t)}function yt(e,t,n){w(ut(),`useRoutes() may be used only in the context of a <Router> component.`);let{navigator:r}=_.useContext(tt),{matches:i}=_.useContext(M),a=i[i.length-1],o=a?a.params:{},s=a?a.pathname:`/`,c=a?a.pathnameBase:`/`,l=a&&a.route;{let e=l&&l.path||``;It(s,!l||e.endsWith(`*`)||e.endsWith(`*?`),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e===`/`?`*`:`${e}/*`}">.`)}let u=dt(),d;if(t){let e=typeof t==`string`?O(t):t;w(c===`/`||e.pathname?.startsWith(c),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),d=e}else d=u;let f=d.pathname||`/`,p=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);p=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let m=n&&n.state.matches.length?n.state.matches.map(e=>Object.assign(e,{route:n.manifest[e.route.id]||e.route})):ie(e,{pathname:p});T(l||m!=null,`No routes matched location "${d.pathname}${d.search}${d.hash}" `),T(m==null||m[m.length-1].route.element!==void 0||m[m.length-1].route.Component!==void 0||m[m.length-1].route.lazy!==void 0,`Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let h=Et(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},o,e.params),pathname:ke([c,r.encodeLocation?r.encodeLocation(e.pathname.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:ke([c,r.encodeLocation?r.encodeLocation(e.pathnameBase.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathnameBase])})),i,n);return t&&h?_.createElement(nt.Provider,{value:{location:{pathname:`/`,search:``,hash:``,state:null,key:`default`,mask:void 0,...d},navigationType:`POP`}},h):h}function bt(){let e=Nt(),t=Fe(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r=`rgba(200,200,200, 0.5)`,i={padding:`0.5rem`,backgroundColor:r},a={padding:`2px 4px`,backgroundColor:r},o=null;return console.error(`Error handled by React Router default ErrorBoundary:`,e),o=_.createElement(_.Fragment,null,_.createElement(`p`,null,`💿 Hey developer 👋`),_.createElement(`p`,null,`You can provide a way better UX than this when your app throws errors by providing your own `,_.createElement(`code`,{style:a},`ErrorBoundary`),` or`,` `,_.createElement(`code`,{style:a},`errorElement`),` prop on your route.`)),_.createElement(_.Fragment,null,_.createElement(`h2`,null,`Unexpected Application Error!`),_.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?_.createElement(`pre`,{style:i},n):null,o)}var xt=_.createElement(bt,null),St=class extends _.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error(`React Router caught the following error during render`,e)}render(){let e=this.state.error;if(this.context&&typeof e==`object`&&e&&`digest`in e&&typeof e.digest==`string`){let t=ct(e.digest);t&&(e=t)}let t=e===void 0?this.props.children:_.createElement(M.Provider,{value:this.props.routeContext},_.createElement(rt.Provider,{value:e,children:this.props.component}));return this.context?_.createElement(wt,{error:e},t):t}};St.contextType=Xe;var Ct=new WeakMap;function wt({children:e,error:t}){let{basename:n,navigator:r}=_.useContext(tt);if(typeof t==`object`&&t&&`digest`in t&&typeof t.digest==`string`){let e=st(t.digest);if(e){let i=Ct.get(t);if(i)throw i;let a=Re(e.location,n),o=a.absoluteURL||a.to;if(Ue(e.location,o,Be(r),`allow-explicit`),qe(o))throw Error(`Invalid redirect location`);if(Le&&!Ct.get(t)){if(a.isExternal||e.reloadDocument)window.location.href=o;else{let n=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(a.to,{replace:e.replace}));throw Ct.set(t,n),n}}return _.createElement(`meta`,{httpEquiv:`refresh`,content:`0;url=${o}`})}}return e}function Tt({routeContext:e,match:t,children:n}){let r=_.useContext(Je);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),_.createElement(M.Provider,{value:e},n)}function Et(e,t=[],n){let r=n?.state;if(e==null){if(!r)return null;if(r.errors)e=r.matches;else if(t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let i=e,a=r?.errors;if(a!=null){let e=i.findIndex(e=>e.route.id&&a?.[e.route.id]!==void 0);w(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),i=i.slice(0,Math.min(i.length,e+1))}let o=!1,s=-1;if(n&&r){o=r.renderFallback;for(let e=0;e<i.length;e++){let t=i[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(s=e),t.route.id){let{loaderData:e,errors:a}=r,c=t.route.loader&&!e.hasOwnProperty(t.route.id)&&(!a||a[t.route.id]===void 0);if(t.route.lazy||c){n.isStatic&&(o=!0),i=s>=0?i.slice(0,s+1):[i[0]];break}}}}let c=n?.onError,l=r&&c?(e,t)=>{c(e,{location:r.location,params:r.matches?.[0]?.params??{},pattern:Ie(r.matches),errorInfo:t})}:void 0;return i.reduceRight((e,n,c)=>{let u,d=!1,f=null,p=null;r&&(u=a&&n.route.id?a[n.route.id]:void 0,f=n.route.errorElement||xt,o&&(s<0&&c===0?(It(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),d=!0,p=null):s===c&&(d=!0,p=n.route.hydrateFallbackElement||null)));let m=t.concat(i.slice(0,c+1)),h=()=>{let t;return t=u?f:d?p:n.route.Component?_.createElement(n.route.Component,null):n.route.element?n.route.element:e,_.createElement(Tt,{match:n,routeContext:{outlet:e,matches:m,isDataRoute:r!=null},children:t})};return r&&(n.route.ErrorBoundary||n.route.errorElement||c===0)?_.createElement(St,{location:r.location,revalidation:r.revalidation,component:f,error:u,children:h(),routeContext:{outlet:null,matches:m,isDataRoute:!0},onError:l}):h()},null)}function Dt(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Ot(e){let t=_.useContext(Je);return w(t,Dt(e)),t}function kt(e){let t=_.useContext(Ye);return w(t,Dt(e)),t}function At(e){let t=_.useContext(M);return w(t,Dt(e)),t}function jt(e){let t=At(e),n=t.matches[t.matches.length-1];return w(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function Mt(){return jt(`useRouteId`)}function Nt(){let e=_.useContext(rt),t=kt(`useRouteError`),n=jt(`useRouteError`);return e===void 0?t.errors?.[n]:e}function Pt(){let{router:e}=Ot(`useNavigate`),t=jt(`useNavigate`),n=_.useRef(!1);return pt(()=>{n.current=!0}),_.useCallback(async(r,i={})=>{T(n.current,ft),n.current&&(typeof r==`number`?await e.navigate(r):await e.navigate(r,{fromRouteId:t,...i}))},[e,t])}var Ft={};function It(e,t,n){!t&&!Ft[e]&&(Ft[e]=!0,T(!1,n))}_.memo(Lt);function Lt({routes:e,manifest:t,future:n,state:r,isStatic:i,onError:a}){return yt(e,void 0,{manifest:t,state:r,isStatic:i,onError:a,future:n})}function Rt({to:e,replace:t,state:n,relative:r}){w(ut(),`<Navigate> may be used only in the context of a <Router> component.`);let{static:i,navigator:a}=_.useContext(tt);T(!i,`<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.`);let{matches:o}=_.useContext(M),{pathname:s}=dt(),c=mt(),l=De(e,j(o),s,r===`path`);Ue(typeof e==`string`?e:D(e),a.createHref(l),Be(a),`reject`);let u=JSON.stringify(l);return _.useEffect(()=>{c(JSON.parse(u),{replace:t,state:n,relative:r})},[c,u,r,t,n]),null}function zt(e){w(!1,`A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.`)}function Bt({basename:e=`/`,children:t=null,location:n,navigationType:r=`POP`,navigator:i,static:a=!1,useTransitions:o}){w(!ut(),`You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);let s=e.replace(/^\/*/,`/`),c=_.useMemo(()=>({basename:s,navigator:i,static:a,useTransitions:o,future:{}}),[s,i,a,o]);typeof n==`string`&&(n=O(n));let{pathname:l=`/`,search:u=``,hash:d=``,state:f=null,key:p=`default`,mask:m}=n,h=_.useMemo(()=>{let e=Se(l,s);return e==null?null:{location:{pathname:e,search:u,hash:d,state:f,key:p,mask:m},navigationType:r}},[s,l,u,d,f,p,r,m]);return T(h!=null,`<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`),h==null?null:_.createElement(tt.Provider,{value:c},_.createElement(nt.Provider,{children:t,value:h}))}function Vt({children:e,location:t}){return vt(Ht(e),t)}_.Component;function Ht(e,t=[]){let n=[];return _.Children.forEach(e,(e,r)=>{if(!_.isValidElement(e))return;let i=[...t,r];if(e.type===_.Fragment){n.push.apply(n,Ht(e.props.children,i));return}w(e.type===zt,`[${typeof e.type==`string`?e.type:e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),w(!e.props.index||!e.props.children,`An index route cannot have child routes.`);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,middleware:e.props.middleware,loader:e.props.loader,action:e.props.action,hydrateFallbackElement:e.props.hydrateFallbackElement,HydrateFallback:e.props.HydrateFallback,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.hasErrorBoundary===!0||e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=Ht(e.props.children,i)),n.push(a)}),n}var Ut=`get`,Wt=`application/x-www-form-urlencoded`;function Gt(e){return typeof HTMLElement<`u`&&e instanceof HTMLElement}function Kt(e){return Gt(e)&&e.tagName.toLowerCase()===`button`}function qt(e){return Gt(e)&&e.tagName.toLowerCase()===`form`}function Jt(e){return Gt(e)&&e.tagName.toLowerCase()===`input`}function Yt(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function Xt(e,t){return e.button===0&&(!t||t===`_self`)&&!Yt(e)}var Zt=null;function N(){if(Zt===null)try{new FormData(document.createElement(`form`),0),Zt=!1}catch{Zt=!0}return Zt}var Qt=new Set([`application/x-www-form-urlencoded`,`multipart/form-data`,`text/plain`]);function $t(e){return e!=null&&!Qt.has(e)?(T(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Wt}"`),null):e}function en(e,t){let n,r,i,a,o;if(qt(e)){let o=e.getAttribute(`action`);r=o?Se(o,t):null,n=e.getAttribute(`method`)||Ut,i=$t(e.getAttribute(`enctype`))||Wt,a=new FormData(e)}else if(Kt(e)||Jt(e)&&(e.type===`submit`||e.type===`image`)){let o=e.form;if(o==null)throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);let s=e.getAttribute(`formaction`)||o.getAttribute(`action`);if(r=s?Se(s,t):null,n=e.getAttribute(`formmethod`)||o.getAttribute(`method`)||Ut,i=$t(e.getAttribute(`formenctype`))||$t(o.getAttribute(`enctype`))||Wt,a=new FormData(o,e),!N()){let{name:t,type:n,value:r}=e;if(n===`image`){let e=t?`${t}.`:``;a.append(`${e}x`,`0`),a.append(`${e}y`,`0`)}else t&&a.append(t,r)}}else if(Gt(e))throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);else n=Ut,r=null,i=Wt,o=e;return a&&i===`text/plain`&&(o=a,a=void 0),{action:r,method:n.toLowerCase(),encType:i,formData:a,body:o}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);function tn(e,t){if(e===!1||e==null)throw Error(t)}function nn(e,t,n,r){let i=typeof e==`string`?new URL(e,typeof window>`u`?`server://singlefetch/`:window.location.origin):e;return i.pathname=n?i.pathname.endsWith(`/`)?`${i.pathname}_.${r}`:`${i.pathname}.${r}`:i.pathname===`/`?`_root.${r}`:t&&Se(i.pathname,t)===`/`?`${Ae(t)}/_root.${r}`:`${Ae(i.pathname)}.${r}`,i}async function rn(e,t){if(e.id in t)return t[e.id];try{let n=await import(e.module);return t[e.id]=n,n}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function an(e){return e!=null&&typeof e.page==`string`}function on(e){return e==null?!1:e.href==null?e.rel===`preload`&&typeof e.imageSrcSet==`string`&&typeof e.imageSizes==`string`:typeof e.rel==`string`&&typeof e.href==`string`}async function sn(e,t,n){return fn((await Promise.all(e.map(async e=>{let r=t.routes[e.route.id];if(r){let e=await rn(r,n);return e.links?e.links():[]}return[]}))).flat(1).filter(on).filter(e=>e.rel===`stylesheet`||e.rel===`preload`).map(e=>e.rel===`stylesheet`?{...e,rel:`prefetch`,as:`style`}:{...e,rel:`prefetch`}))}function cn(e,t,n,r,i,a){let o=(e,t)=>!n[t]||e.route.id!==n[t].route.id,s=(e,t)=>n[t].pathname!==e.pathname||n[t].route.path?.endsWith(`*`)&&n[t].params[`*`]!==e.params[`*`];return a===`assets`?t.filter((e,t)=>o(e,t)||s(e,t)):a===`data`?t.filter((t,a)=>{let c=r.routes[t.route.id];if(!c||!c.hasLoader)return!1;if(o(t,a)||s(t,a))return!0;if(t.route.shouldRevalidate){let r=t.route.shouldRevalidate({currentUrl:new URL(i.pathname+i.search+i.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if(typeof r==`boolean`)return r}return!0}):[]}function ln(e,t,{includeHydrateFallback:n}={}){return un(e.map(e=>{let r=t.routes[e.route.id];if(!r)return[];let i=[r.module];return r.clientActionModule&&(i=i.concat(r.clientActionModule)),r.clientLoaderModule&&(i=i.concat(r.clientLoaderModule)),n&&r.hydrateFallbackModule&&(i=i.concat(r.hydrateFallbackModule)),r.imports&&(i=i.concat(r.imports)),i}).flat(1))}function un(e){return[...new Set(e)]}function dn(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function fn(e,t){let n=new Set,r=new Set(t);return e.reduce((e,i)=>{if(t&&!an(i)&&i.as===`script`&&i.href&&r.has(i.href))return e;let a=JSON.stringify(dn(i));return n.has(a)||(n.add(a),e.push({key:a,link:i})),e},[])}function pn(){let e=_.useContext(Je);return tn(e,`You must render this element inside a <DataRouterContext.Provider> element`),e}function mn(){let e=_.useContext(Ye);return tn(e,`You must render this element inside a <DataRouterStateContext.Provider> element`),e}var hn=_.createContext(void 0);hn.displayName=`FrameworkContext`;function gn(){let e=_.useContext(hn);return tn(e,`You must render this element inside a <HydratedRouter> element`),e}function _n(e,t){let n=_.useContext(hn),[r,i]=_.useState(!1),[a,o]=_.useState(!1),{onFocus:s,onBlur:c,onMouseEnter:l,onMouseLeave:u,onTouchStart:d}=t,f=_.useRef(null);_.useEffect(()=>{if(e===`render`&&o(!0),e===`viewport`){let e=new IntersectionObserver(e=>{e.forEach(e=>{o(e.isIntersecting)})},{threshold:.5});return f.current&&e.observe(f.current),()=>{e.disconnect()}}},[e]),_.useEffect(()=>{if(r){let e=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(e)}}},[r]);let p=()=>{i(!0)},m=()=>{i(!1),o(!1)};return n?e===`intent`?[a,f,{onFocus:vn(s,p),onBlur:vn(c,m),onMouseEnter:vn(l,p),onMouseLeave:vn(u,m),onTouchStart:vn(d,p)}]:[a,f,{}]:[!1,f,{}]}function vn(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function yn({page:e,...t}){let n=Ze(),{nonce:r}=gn(),{router:i}=pn(),a=_.useMemo(()=>ie(i.routes,e,i.basename),[i.routes,e,i.basename]);return a?(t.nonce==null&&r&&(t={...t,nonce:r}),n?_.createElement(xn,{page:e,matches:a,...t}):_.createElement(Sn,{page:e,matches:a,...t})):null}function bn(e){let{manifest:t,routeModules:n}=gn(),[r,i]=_.useState([]);return _.useEffect(()=>{let r=!1;return sn(e,t,n).then(e=>{r||i(e)}),()=>{r=!0}},[e,t,n]),r}function xn({page:e,matches:t,...n}){let r=dt(),{future:i}=gn(),{basename:a}=pn(),o=_.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=nn(e,a,i.v8_trailingSlashAwareDataRequests,`rsc`),o=!1,s=[];for(let e of t)typeof e.route.shouldRevalidate==`function`?o=!0:s.push(e.route.id);return o&&s.length>0&&n.searchParams.set(`_routes`,s.join(`,`)),[n.pathname+n.search]},[a,i.v8_trailingSlashAwareDataRequests,e,r,t]);return _.createElement(_.Fragment,null,o.map(e=>_.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})))}function Sn({page:e,matches:t,...n}){let r=dt(),{future:i,manifest:a,routeModules:o}=gn(),{basename:s}=pn(),{loaderData:c,matches:l}=mn(),u=_.useMemo(()=>cn(e,t,l,a,r,`data`),[e,t,l,a,r]),d=_.useMemo(()=>cn(e,t,l,a,r,`assets`),[e,t,l,a,r]),f=_.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=new Set,l=!1;if(t.forEach(e=>{let t=a.routes[e.route.id];t&&t.hasLoader&&(!u.some(t=>t.route.id===e.route.id)&&e.route.id in c&&o[e.route.id]?.shouldRevalidate||t.hasClientLoader?l=!0:n.add(e.route.id))}),n.size===0)return[];let d=nn(e,s,i.v8_trailingSlashAwareDataRequests,`data`);return l&&n.size>0&&d.searchParams.set(`_routes`,t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(`,`)),[d.pathname+d.search]},[s,i.v8_trailingSlashAwareDataRequests,c,r,a,u,t,e,o]),p=_.useMemo(()=>ln(d,a),[d,a]),m=bn(d);return _.createElement(_.Fragment,null,f.map(e=>_.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})),p.map(e=>_.createElement(`link`,{key:e,rel:`modulepreload`,href:e,...n})),m.map(({key:e,link:t})=>_.createElement(`link`,{key:e,nonce:n.nonce,...t,crossOrigin:t.crossOrigin??n.crossOrigin})))}function Cn(...e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}_.Component;var wn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;try{wn&&(window.__reactRouterVersion=`7.18.5`)}catch{}function Tn({basename:e,children:t,useTransitions:n,window:r}){let i=_.useRef();i.current??=C({window:r,v5Compat:!0});let a=i.current,[o,s]=_.useState({action:a.action,location:a.location}),c=_.useCallback(e=>{n===!1?s(e):_.startTransition(()=>s(e))},[n]);return _.useLayoutEffect(()=>a.listen(c),[a,c]),_.createElement(Bt,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,useTransitions:n})}var En=_.forwardRef(function({onClick:e,discover:t=`render`,prefetch:n=`none`,relative:r,reloadDocument:i,replace:a,mask:o,state:s,target:c,to:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m){let{basename:h,navigator:g,useTransitions:y}=_.useContext(tt),b=typeof l==`string`&&v.test(l),x=Re(l,h);l=x.to;let S=lt(l,{relative:r}),C=dt(),w=null;if(o){let e=De(o,[],C.mask?C.mask.pathname:`/`,!0);h!==`/`&&(e.pathname=e.pathname===`/`?h:ke([h,e.pathname])),w=g.createHref(e)}let[T,ee,E]=_n(n,p),te=jn(l,{replace:a,mask:o,state:s,target:c,preventScrollReset:u,relative:r,viewTransition:d,defaultShouldRevalidate:f,useTransitions:y});function D(t){e&&e(t),t.defaultPrevented||te(t)}let O=!(x.isExternal||i),ne=_.createElement(`a`,{...p,...E,href:(O?w:void 0)||x.absoluteURL||S,onClick:O?D:e,ref:Cn(m,ee),target:c,"data-discover":!b&&t===`render`?`true`:void 0});return T&&!b?_.createElement(_.Fragment,null,ne,_.createElement(yn,{page:S})):ne});En.displayName=`Link`;var Dn=_.forwardRef(function({"aria-current":e=`page`,caseSensitive:t=!1,className:n=``,end:r=!1,style:i,to:a,viewTransition:o,children:s,...c},l){let u=_t(a,{relative:c.relative}),d=dt(),f=_.useContext(Ye),{navigator:p,basename:m}=_.useContext(tt),h=f!=null&&In(u)&&o===!0,g=p.encodeLocation?p.encodeLocation(u).pathname:u.pathname,v=d.pathname,y=f&&f.navigation&&f.navigation.location?f.navigation.location.pathname:null;t||(v=v.toLowerCase(),y=y?y.toLowerCase():null,g=g.toLowerCase()),y&&m&&(y=Se(y,m)||y);let b=g!==`/`&&g.endsWith(`/`)?g.length-1:g.length,x=v===g||!r&&v.startsWith(g)&&v.charAt(b)===`/`,S=y!=null&&(y===g||!r&&y.startsWith(g)&&y.charAt(g.length)===`/`),C={isActive:x,isPending:S,isTransitioning:h},w=x?e:void 0,T;T=typeof n==`function`?n(C):[n,x?`active`:null,S?`pending`:null,h?`transitioning`:null].filter(Boolean).join(` `);let ee=typeof i==`function`?i(C):i;return _.createElement(En,{...c,"aria-current":w,className:T,ref:l,style:ee,to:a,viewTransition:o},typeof s==`function`?s(C):s)});Dn.displayName=`NavLink`;var On=_.forwardRef(({discover:e=`render`,fetcherKey:t,navigate:n,reloadDocument:r,replace:i,state:a,method:o=Ut,action:s,onSubmit:c,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m)=>{let{useTransitions:h}=_.useContext(tt),g=Pn(),y=Fn(s,{relative:l}),b=o.toLowerCase()===`get`?`get`:`post`,x=typeof s==`string`&&v.test(s);return _.createElement(`form`,{ref:m,method:b,action:y,onSubmit:r?c:e=>{if(c&&c(e),e.defaultPrevented)return;e.preventDefault();let r=e.nativeEvent.submitter,s=r?.getAttribute(`formmethod`)||o,p=()=>g(r||e.currentTarget,{fetcherKey:t,method:s,navigate:n,replace:i,state:a,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f});h&&n!==!1?_.startTransition(()=>p()):p()},...p,"data-discover":!x&&e===`render`?`true`:void 0})});On.displayName=`Form`;function kn(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function An(e){let t=_.useContext(Je);return w(t,kn(e)),t}function jn(e,{target:t,replace:n,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c,useTransitions:l}={}){let u=mt(),d=dt(),f=_t(e,{relative:o});return _.useCallback(p=>{if(Xt(p,t)){p.preventDefault();let t=n===void 0?D(d)===D(f):n,m=()=>u(e,{replace:t,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c});l?_.startTransition(()=>m()):m()}},[d,u,f,n,r,i,t,e,a,o,s,c,l])}var Mn=0,Nn=()=>`__${String(++Mn)}__`;function Pn(){let{router:e}=An(`useSubmit`),{basename:t}=_.useContext(tt),n=Mt(),r=e.fetch,i=e.navigate;return _.useCallback(async(e,a={})=>{let{action:o,method:s,encType:c,formData:l,body:u}=en(e,t);if(a.navigate===!1){let e=a.fetcherKey||Nn();await r(e,n,a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,flushSync:a.flushSync})}else await i(a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,replace:a.replace,state:a.state,fromRouteId:n,flushSync:a.flushSync,viewTransition:a.viewTransition})},[r,i,t,n])}function Fn(e,{relative:t}={}){let{basename:n}=_.useContext(tt),r=_.useContext(M);w(r,`useFormAction must be used inside a RouteContext`);let[i]=r.matches.slice(-1),a={..._t(e||`.`,{relative:t})},o=dt();if(e==null){a.search=o.search;let e=new URLSearchParams(a.search),t=e.getAll(`index`);if(t.some(e=>e===``)){e.delete(`index`),t.filter(e=>e).forEach(t=>e.append(`index`,t));let n=e.toString();a.search=n?`?${n}`:``}}return(!e||e===`.`)&&i.route.index&&(a.search=a.search?a.search.replace(/^\?/,`?index&`):`?index`),n!==`/`&&(a.pathname=a.pathname===`/`?n:ke([n,a.pathname])),D(a)}function In(e,{relative:t}={}){let n=_.useContext(Qe);w(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=An(`useViewTransitionState`),i=_t(e,{relative:t});if(!n.isTransitioning)return!1;let a=Se(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=Se(n.nextLocation.pathname,r)||n.nextLocation.pathname;return be(i.pathname,o)!=null||be(i.pathname,a)!=null}var Ln=g(),Rn=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),P=o(((e,t)=>{t.exports=Rn()}))(),zn=[{icon:`⌂`,label:`Inicio`,href:`/`},{icon:`✿`,label:`Mis espacios`,href:`/#espacios`},{icon:`▦`,label:`Agenda`,href:`/#agenda`},{icon:`♡`,label:`Favoritos`,href:`/#favoritos`},{icon:`⚙️`,label:`Ajustes`,href:`/ajustes`}],Bn=`my-life-hub-profile`,Vn=[`♡`,`🌷`,`🦋`,`🐚`,`🌸`,`🍓`,`☁️`,`🌙`,`🎀`,`🐈`],F={name:`Mi espacio personal`,description:`Un lugar solo para mí`,avatar:`♡`};function Hn(){let[e,t]=(0,_.useState)(F),[n,r]=(0,_.useState)(!1),[i,a]=(0,_.useState)(F);(0,_.useEffect)(()=>{try{let e=localStorage.getItem(Bn);if(e){let n=JSON.parse(e);t({name:n.name||F.name,description:n.description||F.description,avatar:n.avatar||F.avatar})}}catch{t(F)}},[]);function o(){a(e),r(!0)}function s(e){e.preventDefault();let n={name:i.name.trim()||F.name,description:i.description.trim()||F.description,avatar:i.avatar};t(n),localStorage.setItem(Bn,JSON.stringify(n)),r(!1)}return(0,P.jsxs)(`aside`,{className:`sidebar`,children:[(0,P.jsxs)(En,{to:`/`,className:`brand`,style:{color:`inherit`,textDecoration:`none`},children:[(0,P.jsx)(`span`,{className:`brand-icon`,children:`✿`}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`h2`,{children:`MY LIFE HUB`}),(0,P.jsx)(`p`,{children:`my little universe`})]})]}),(0,P.jsxs)(`button`,{type:`button`,className:`profile`,onClick:o,style:{width:`100%`,border:`none`,textAlign:`left`,cursor:`pointer`,font:`inherit`},title:`Editar mi perfil`,children:[(0,P.jsx)(`div`,{className:`avatar`,children:e.avatar}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`strong`,{children:e.name}),(0,P.jsx)(`p`,{children:e.description}),(0,P.jsx)(`small`,{children:`Editar perfil ✎`})]})]}),(0,P.jsx)(`nav`,{className:`side-nav`,children:zn.map(e=>(0,P.jsxs)(En,{className:`nav-link ${e.label===`Inicio`?`active`:``}`,to:e.href,children:[e.icon,` `,(0,P.jsx)(`span`,{children:e.label})]},e.label))}),(0,P.jsxs)(`div`,{className:`sidebar-note`,children:[(0,P.jsx)(`span`,{children:`☁`}),(0,P.jsx)(`p`,{children:`Tu vida, tus ideas, tu pequeño universo.`})]}),(0,P.jsx)(`div`,{className:`sidebar-footer`,children:`Hecho con cariño ♡`}),n&&(0,P.jsx)(`div`,{style:{position:`fixed`,inset:0,zIndex:1e3,background:`rgba(55, 40, 55, 0.35)`,backdropFilter:`blur(5px)`,display:`flex`,alignItems:`center`,justifyContent:`center`,padding:20},children:(0,P.jsxs)(`form`,{onSubmit:s,style:{position:`relative`,width:`100%`,maxWidth:420,background:`#fffafd`,borderRadius:26,padding:30,boxShadow:`0 20px 60px rgba(70, 45, 70, 0.2)`,color:`#514956`},children:[(0,P.jsx)(`button`,{type:`button`,onClick:()=>r(!1),"aria-label":`Cerrar`,style:{position:`absolute`,top:15,right:18,border:`none`,background:`transparent`,fontSize:26,cursor:`pointer`,color:`#8d7b8d`},children:`×`}),(0,P.jsxs)(`div`,{style:{textAlign:`center`,marginBottom:24},children:[(0,P.jsx)(`div`,{style:{fontSize:38,marginBottom:8},children:`✿`}),(0,P.jsx)(`h2`,{style:{fontFamily:`Playfair Display, serif`,margin:0},children:`Mi perfil`}),(0,P.jsx)(`p`,{style:{color:`#9b8e9d`,fontSize:13},children:`Este pequeño rincón es solo tuyo`})]}),(0,P.jsx)(`label`,{style:{display:`block`,fontWeight:600,marginBottom:10},children:`Elige tu avatar`}),(0,P.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:9,marginBottom:22},children:Vn.map(e=>(0,P.jsx)(`button`,{type:`button`,onClick:()=>a({...i,avatar:e}),style:{width:43,height:43,borderRadius:14,border:i.avatar===e?`2px solid #b58abf`:`1px solid #eee2ed`,background:i.avatar===e?`#f0e3f4`:`#fff`,fontSize:21,cursor:`pointer`},children:e},e))}),(0,P.jsx)(`label`,{htmlFor:`profile-name`,style:{display:`block`,fontWeight:600,marginBottom:7},children:`Tu nombre`}),(0,P.jsx)(`input`,{id:`profile-name`,value:i.name,onChange:e=>a({...i,name:e.target.value}),placeholder:`¿Cómo quieres que te llamemos?`,maxLength:35,style:{width:`100%`,boxSizing:`border-box`,padding:13,borderRadius:12,border:`1px solid #eadde9`,background:`#fff`,marginBottom:17,font:`inherit`,outlineColor:`#c9a8d2`}}),(0,P.jsx)(`label`,{htmlFor:`profile-description`,style:{display:`block`,fontWeight:600,marginBottom:7},children:`Tu descripción`}),(0,P.jsx)(`input`,{id:`profile-description`,value:i.description,onChange:e=>a({...i,description:e.target.value}),placeholder:`Una frase que te represente...`,maxLength:60,style:{width:`100%`,boxSizing:`border-box`,padding:13,borderRadius:12,border:`1px solid #eadde9`,background:`#fff`,marginBottom:22,font:`inherit`,outlineColor:`#c9a8d2`}}),(0,P.jsx)(`button`,{type:`submit`,style:{width:`100%`,padding:14,border:`none`,borderRadius:14,background:`linear-gradient(135deg, #e9def8, #f7dce8)`,color:`#514956`,fontWeight:700,fontSize:14,cursor:`pointer`},children:`Guardar mi perfil ♡`})]})})]})}var Un=`my-life-hub-theme`,Wn=`my-life-hub-style`,Gn=[{id:`rosa`,name:`Rosa pastel`,colors:[`#f7dce8`,`#e9def8`,`#fffafc`],description:`Dulce, suave y romántico`},{id:`lila`,name:`Lila dreamy`,colors:[`#e5dcf5`,`#dceafa`,`#faf8ff`],description:`Lavanda, azul y un toque mágico`},{id:`menta`,name:`Menta natural`,colors:[`#dfeddf`,`#fff0bd`,`#fbfff9`],description:`Fresco, luminoso y natural`}],Kn=[{id:`coquette`,name:`Coquette`,icon:`🎀`,description:`Lazos, delicadeza y detalles románticos`},{id:`pinterest`,name:`Pinterest`,icon:`📌`,description:`Inspiración, fotografías y estética cuidada`},{id:`scrapbook`,name:`Scrapbook`,icon:`✂️`,description:`Pegatinas, recortes y estilo creativo`},{id:`minimal`,name:`Minimalista`,icon:`🤍`,description:`Sencillo, limpio y ordenado`},{id:`mix`,name:`Mix`,icon:`✨`,description:`Una mezcla de todos tus estilos favoritos`}];function qn(){let[e,t]=(0,_.useState)(!1),[n,r]=(0,_.useState)(`rosa`),[i,a]=(0,_.useState)(`mix`);(0,_.useEffect)(()=>{let e=localStorage.getItem(Un),t=localStorage.getItem(Wn),n=Gn.some(t=>t.id===e)?e:`rosa`,i=Kn.some(e=>e.id===t)?t:`mix`;r(n),a(i),document.documentElement.dataset.theme=n,document.documentElement.dataset.style=i},[]);function o(e){r(e),document.documentElement.dataset.theme=e,localStorage.setItem(Un,e)}function s(e){a(e),document.documentElement.dataset.style=e,localStorage.setItem(Wn,e)}return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(`header`,{className:`topbar`,children:[(0,P.jsx)(`span`,{className:`breadcrumb`,children:`Mi universo / Inicio`}),(0,P.jsx)(`button`,{className:`settings-button`,type:`button`,onClick:()=>t(!0),children:`⚙ Personalizar`})]}),e&&(0,P.jsx)(`div`,{className:`personalization-overlay`,onClick:()=>t(!1),children:(0,P.jsxs)(`section`,{className:`personalization-panel`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`personalization-title`,onClick:e=>e.stopPropagation(),children:[(0,P.jsx)(`button`,{className:`personalization-close`,type:`button`,onClick:()=>t(!1),"aria-label":`Cerrar personalización`,children:`×`}),(0,P.jsxs)(`div`,{className:`personalization-heading`,children:[(0,P.jsx)(`span`,{className:`personalization-icon`,children:`✿`}),(0,P.jsx)(`p`,{className:`personalization-eyebrow`,children:`TU UNIVERSO, TU ESTILO`}),(0,P.jsx)(`h2`,{id:`personalization-title`,children:`Personaliza MY LIFE HUB`}),(0,P.jsx)(`p`,{children:`Haz que cada rincón tenga tu propia personalidad.`})]}),(0,P.jsxs)(`div`,{className:`personalization-section`,children:[(0,P.jsx)(`h3`,{children:`🎨 Elige tus colores`}),(0,P.jsx)(`div`,{className:`theme-options`,children:Gn.map(e=>(0,P.jsxs)(`button`,{type:`button`,className:`theme-option ${n===e.id?`selected`:``}`,onClick:()=>o(e.id),"aria-pressed":n===e.id,children:[(0,P.jsx)(`span`,{className:`theme-swatches`,children:e.colors.map(e=>(0,P.jsx)(`span`,{className:`theme-swatch`,style:{backgroundColor:e}},e))}),(0,P.jsxs)(`span`,{className:`theme-option-text`,children:[(0,P.jsx)(`strong`,{children:e.name}),(0,P.jsx)(`small`,{children:e.description})]}),(0,P.jsx)(`span`,{className:`theme-check`,children:n===e.id?`✓`:``})]},e.id))})]}),(0,P.jsxs)(`div`,{className:`personalization-section`,children:[(0,P.jsx)(`h3`,{children:`✨ Elige tu estilo visual`}),(0,P.jsx)(`div`,{className:`visual-style-options`,children:Kn.map(e=>(0,P.jsxs)(`button`,{type:`button`,className:`visual-style-option ${i===e.id?`selected`:``}`,onClick:()=>s(e.id),"aria-pressed":i===e.id,children:[(0,P.jsx)(`span`,{className:`visual-style-icon`,children:e.icon}),(0,P.jsxs)(`span`,{className:`visual-style-text`,children:[(0,P.jsx)(`strong`,{children:e.name}),(0,P.jsx)(`small`,{children:e.description})]}),(0,P.jsx)(`span`,{className:`theme-check`,children:i===e.id?`✓`:``})]},e.id))})]}),(0,P.jsx)(`p`,{className:`personalization-footnote`,children:`Tus elecciones se guardan automáticamente ♡`})]})})]})}var Jn=[{icon:`⌂`,label:`Inicio`,href:`#inicio`},{icon:`✿`,label:`Espacios`,href:`#espacios`},{icon:`▦`,label:`Agenda`,href:`#agenda`},{icon:`♡`,label:`Favoritos`,href:`#favoritos`}];function Yn(){return(0,P.jsx)(`nav`,{className:`mobile-nav`,"aria-label":`Navegación principal`,children:Jn.map(e=>(0,P.jsxs)(`a`,{href:e.href,className:`mobile-nav-link`,children:[(0,P.jsx)(`span`,{className:`mobile-nav-icon`,children:e.icon}),(0,P.jsx)(`span`,{children:e.label})]},e.label))})}var Xn=[`Camisetas`,`Pantalones`,`Vestidos`,`Faldas`,`Abrigos`,`Zapatos`,`Bolsos`,`Accesorios`,`Otros`],Zn=[`Blanco`,`Negro`,`Beige`,`Marrón`,`Gris`,`Rosa`,`Rojo`,`Naranja`,`Amarillo`,`Verde`,`Azul`,`Morado`,`Multicolor`,`Sin especificar`],Qn=[`Todo el año`,`Primavera`,`Verano`,`Otoño`,`Invierno`];function $n(){let e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}function er(e){if(!e)return`Fecha sin especificar`;let[t,n,r]=e.split(`-`);return`${r}/${n}/${t}`}function tr(){let[e,t]=(0,_.useState)(()=>{try{let e=localStorage.getItem(`my-life-hub-wardrobe`);return e?JSON.parse(e):[]}catch{return[]}}),[n,r]=(0,_.useState)(()=>{try{let e=localStorage.getItem(`my-life-hub-outfits`);return e?JSON.parse(e):[]}catch{return[]}}),[i,a]=(0,_.useState)(()=>{try{let e=localStorage.getItem(`my-life-hub-outfit-diary`);return e?JSON.parse(e):[]}catch{return[]}}),[o,s]=(0,_.useState)(``),[c,l]=(0,_.useState)(`Camisetas`),[u,d]=(0,_.useState)(``),[f,p]=(0,_.useState)(`Sin especificar`),[m,h]=(0,_.useState)(`Todo el año`),[g,v]=(0,_.useState)(``),[y,b]=(0,_.useState)(`Todas`),[x,S]=(0,_.useState)(`Todas`),[C,w]=(0,_.useState)(`Todas`),[T,ee]=(0,_.useState)(``),[E,te]=(0,_.useState)([]),[D,O]=(0,_.useState)(``),[ne,re]=(0,_.useState)(``),[ie,ae]=(0,_.useState)($n),[oe,se]=(0,_.useState)(``);(0,_.useEffect)(()=>{try{localStorage.setItem(`my-life-hub-wardrobe`,JSON.stringify(e))}catch{}},[e]),(0,_.useEffect)(()=>{try{localStorage.setItem(`my-life-hub-outfits`,JSON.stringify(n))}catch{}},[n]),(0,_.useEffect)(()=>{try{localStorage.setItem(`my-life-hub-outfit-diary`,JSON.stringify(i))}catch{}},[i]);function ce(e){let t=e.target.files?.[0];if(!t)return;if(!t.type.startsWith(`image/`)){alert(`Selecciona un archivo de imagen.`),e.target.value=``;return}if(t.size>2097152){alert(`La imagen debe ocupar menos de 2 MB.`),e.target.value=``;return}let n=new FileReader;n.onload=()=>{typeof n.result==`string`&&d(n.result)},n.readAsDataURL(t)}function le(e){if(e.preventDefault(),!o.trim())return;let n={id:`${Date.now()}-${Math.random()}`,name:o.trim(),category:c,image:u,favorite:!1,color:f,season:m};t(e=>[n,...e]),s(``),l(`Camisetas`),d(``),p(`Sin especificar`),h(`Todo el año`),e.currentTarget.reset()}function ue(e){t(t=>t.map(t=>t.id===e?{...t,favorite:!t.favorite}:t))}function de(e){window.confirm(`¿Quieres eliminar esta prenda del armario?`)&&(t(t=>t.filter(t=>t.id!==e)),r(t=>t.map(t=>({...t,itemIds:t.itemIds.filter(t=>t!==e)}))),te(t=>t.filter(t=>t!==e)))}function fe(e){te(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e])}function pe(e){if(e.preventDefault(),!T.trim()){alert(`Ponle un nombre a tu conjunto.`);return}if(E.length===0){alert(`Selecciona al menos una prenda.`);return}let t={id:`${Date.now()}-${Math.random()}`,name:T.trim(),itemIds:[...E],favorite:!1};r(e=>[t,...e]),ee(``),te([])}function me(e){r(t=>t.map(t=>t.id===e?{...t,favorite:!t.favorite}:t))}function he(e){window.confirm(`¿Quieres eliminar este conjunto?`)&&r(t=>t.filter(t=>t.id!==e))}function ge(e){e.preventDefault();let t=n.find(e=>e.id===ne);if(!t){alert(`Elige uno de tus outfits guardados.`);return}if(!ie){alert(`Selecciona la fecha en la que llevaste el conjunto.`);return}let r={id:`${Date.now()}-${Math.random()}`,outfitId:t.id,outfitName:t.name,itemIds:[...t.itemIds],date:ie,note:oe.trim()};a(e=>[...e,r].sort((e,t)=>t.date.localeCompare(e.date))),re(``),ae($n()),se(``)}function _e(e){window.confirm(`¿Quieres eliminar esta entrada del diario?`)&&a(t=>t.filter(t=>t.id!==e))}let ve=e.filter(e=>{let t=e.name.toLowerCase().includes(g.toLowerCase()),n=y===`Todas`||e.category===y,r=x===`Todas`||(e.color||`Sin especificar`)===x,i=C===`Todas`||(e.season||`Sin especificar`)===C;return t&&n&&r&&i}),ye=n.filter(e=>e.name.toLowerCase().includes(D.toLowerCase())),be=e.filter(e=>e.favorite).length,xe=n.filter(e=>e.favorite).length;return(0,P.jsxs)(`section`,{className:`wardrobe`,children:[(0,P.jsx)(`style`,{children:`
        .wardrobe {
  margin-top: 32px;
  color: var(--theme-button-text, #55485e);
  --ink: var(--theme-button-text, #55485e);
  --muted: var(--theme-button-text, #9b8da1);
  --border: var(--theme-border, #eee5f0);
  --shadow: 0 10px 26px rgba(107,79,119,.07);
}
        }
        .wardrobe-heading { display:flex; justify-content:space-between; align-items:center; gap:15px; margin-bottom:22px; flex-wrap:wrap; }
        .wardrobe-heading h2 { font-family:'Playfair Display',serif; font-size:clamp(28px,4vw,34px); font-weight:500; color:var(--ink); margin:0; }
        .wardrobe-heading .eyebrow { color:#b18bb5; font-size:10px; letter-spacing:2.4px; font-weight:700; margin:0 0 7px; }
        .wardrobe-count { color:#8f7d99; font-size:11px; background:#f2eafa; border:1px solid #e8dcf2; border-radius:30px; padding:9px 14px; }
        .wardrobe-stats { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:13px; margin-bottom:25px; }
        .wardrobe-stat { border:1px solid rgba(255,255,255,.9); border-radius:20px; padding:17px; box-shadow:var(--shadow); }
        .wardrobe-stat:nth-child(1) { background:linear-gradient(135deg,#fce5ef,#fff4f7); }
        .wardrobe-stat:nth-child(2) { background:linear-gradient(135deg,#eee5fb,#f8f3ff); }
        .wardrobe-stat:nth-child(3) { background:linear-gradient(135deg,#e2f1e6,#f4faf4); }
        .wardrobe-stat span { display:block; font-size:21px; margin-bottom:7px; }
        .wardrobe-stat strong { display:block; font-family:'Playfair Display',serif; font-size:25px; font-weight:500; color:#70577d; }
        .wardrobe-stat p { margin:4px 0 0; font-size:10px; color:#97879c; }
        .wardrobe-form,.outfit-builder,.diary-form { background:linear-gradient(145deg,#fff,#fffbfe); border:1px solid var(--border); border-radius:23px; padding:23px; box-shadow:var(--shadow); }
        .wardrobe-form { margin-bottom:28px; }
        .wardrobe-form h3,.outfit-builder h3,.diary-form h3 { font-family:'Playfair Display',serif; color:var(--ink); font-size:22px; font-weight:500; margin:0 0 17px; }
        .wardrobe-fields,.diary-fields { display:grid; grid-template-columns:1fr 1fr; gap:15px; }
        .wardrobe-field,.diary-field { display:flex; flex-direction:column; gap:7px; min-width:0; }
        .wardrobe-field label,.diary-field label { color:#806e8b; font-size:11px; font-weight:700; }
        .wardrobe-field input,.wardrobe-field select,.diary-field input,.diary-field select,.diary-field textarea,.outfit-name,.wardrobe-search,.wardrobe-filter { width:100%; min-width:0; box-sizing:border-box; border:1px solid #e9deed; border-radius:13px; padding:12px 13px; color:#5b4c64; background:#fdfaff; font:inherit; font-size:12px; }
        .wardrobe-field input:focus,.wardrobe-field select:focus,.diary-field input:focus,.diary-field select:focus,.diary-field textarea:focus,.outfit-name:focus,.wardrobe-search:focus,.wardrobe-filter:focus { outline:none; border-color:#c6a8d8; box-shadow:0 0 0 3px rgba(198,168,216,.2); background:#fff; }
        .wardrobe-image-preview { width:86px; height:86px; object-fit:cover; border-radius:15px; margin-top:9px; border:3px solid #f1e5f5; box-shadow:0 5px 15px rgba(107,79,119,.1); }
        .wardrobe-add,.outfit-save,.diary-save {
  border: 1px solid var(--theme-border, #e9deed);
  border-radius: 13px;
  padding: 12px 19px;
  margin-top: 17px;
  background: var(--theme-button-bg, #f3eafa);
  color: var(--theme-button-text, #70577d);
  font-weight: 700;
  font-size: 12px;
  cursor: pointer;
  box-shadow: 0 5px 13px rgba(167,130,184,.13);
  transition: transform .2s, box-shadow .2s, background .2s;
}
        .wardrobe-add:hover,.outfit-save:hover,.diary-save:hover {
  background: var(--theme-soft, #eadcf2);
  transform: translateY(-2px);
  box-shadow: 0 8px 17px rgba(167,130,184,.2);
}
        .wardrobe-section-title { font-family:'Playfair Display',serif; font-size:23px; font-weight:500; margin:31px 0 15px; color:var(--ink); }
        .wardrobe-tools { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; margin-bottom:20px; }
        .wardrobe-search { grid-column:1/-1; background:#fff; padding:12px 14px; }
        .wardrobe-filter { background:#fdfaff; color:#806e8b; font-size:11px; }
        .wardrobe-reset { justify-self:start; border:0; background:transparent; color:#a17eaa; font-size:11px; text-decoration:underline; cursor:pointer; padding:5px; }
        .wardrobe-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:16px; }
        .wardrobe-item { min-width:0; overflow:hidden; background:#fff; border:1px solid var(--border); border-radius:19px; box-shadow:0 7px 20px rgba(107,79,119,.055); transition:transform .2s,box-shadow .2s; }
        .wardrobe-item:hover { transform:translateY(-3px); box-shadow:0 12px 25px rgba(107,79,119,.11); }
        .wardrobe-item-image,.wardrobe-placeholder { width:100%; aspect-ratio:4/4.5; object-fit:cover; display:grid; place-items:center; background:linear-gradient(145deg,#f8e9f1,#eee8fb 55%,#e6f2e9); }
        .wardrobe-placeholder { color:#b99ac5; font-size:45px; }
        .wardrobe-item-info { padding:13px; }
        .wardrobe-item-info strong { display:block; color:var(--ink); font-size:13px; overflow-wrap:anywhere; }
        .wardrobe-item-info p { color:var(--muted); font-size:10px; margin:6px 0; }
        .wardrobe-item-tags { display:flex; flex-wrap:wrap; gap:5px; margin:9px 0 12px; }
        .wardrobe-tag { background:#f3eafa; color:#876b94; border-radius:20px; padding:5px 8px; font-size:9px; }
        .wardrobe-item-tags .wardrobe-tag:nth-child(2) { background:#e8f2e9; color:#718e78; }
        .wardrobe-item-actions { display:flex; justify-content:space-between; gap:7px; }
        .wardrobe-item-actions button,.outfit-card-footer button { border:0; background:#f5edf8; color:#80658c; border-radius:10px; padding:8px 9px; font-size:10px; cursor:pointer; transition:background .2s,transform .2s; }
        .wardrobe-item-actions button:hover,.outfit-card-footer button:hover { background:#eadcf2; transform:translateY(-1px); }
        .wardrobe-empty,.diary-empty { background:linear-gradient(135deg,#fff,#fcf7ff); border:1px dashed #ddcce5; border-radius:20px; padding:35px 20px; text-align:center; color:var(--muted); font-size:12px; line-height:1.8; }
        .wardrobe-empty span,.diary-empty span { display:block; font-size:36px; margin-bottom:10px; }
        .outfit-builder { margin:20px 0 28px; background:linear-gradient(135deg,#fff,#fdf8ff 55%,#fff8fb); }
        .outfit-builder h3 { margin-bottom:8px; }
        .outfit-intro,.diary-intro { color:var(--muted); font-size:11px; line-height:1.7; margin:0 0 17px; }
        .outfit-name { margin-bottom:15px; background:#fff; }
        .outfit-pick-title { color:#806e8b; font-size:11px; font-weight:700; margin:0 0 10px; }
        .outfit-picker { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:10px; }
        .outfit-pick { display:flex; flex-direction:column; gap:6px; min-width:0; padding:9px; border:1px solid #eee3f0; border-radius:14px; background:#fff; color:#70577d; font-size:10px; text-align:left; cursor:pointer; transition:border-color .2s,background .2s,transform .2s; }
        .outfit-pick:hover { transform:translateY(-2px); }
        .outfit-pick.selected { border:2px solid #bd9bd0; background:#f8f0fc; padding:8px; box-shadow:0 4px 12px rgba(160,119,180,.12); }
        .outfit-pick img,.outfit-pick-placeholder { width:100%; aspect-ratio:1; object-fit:cover; border-radius:10px; background:linear-gradient(145deg,#f8e9f1,#eee8fb); }
        .outfit-pick-placeholder { display:grid; place-items:center; font-size:25px; }
        .outfit-pick small { color:var(--muted); }
        .outfit-selected-count { font-size:11px; color:#987b9c; margin:13px 0 0; }
        .outfit-list,.diary-list { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:14px; }
        .outfit-card,.diary-entry { min-width:0; padding:15px; background:#fff; border:1px solid var(--border); border-radius:19px; box-shadow:0 7px 20px rgba(107,79,119,.055); }
        .outfit-card:nth-child(4n+1) { background:linear-gradient(145deg,#fff,#fff6fa); }
        .outfit-card:nth-child(4n+2) { background:linear-gradient(145deg,#fff,#f8f4ff); }
        .outfit-card:nth-child(4n+3) { background:linear-gradient(145deg,#fff,#f3faf4); }
        .outfit-card:nth-child(4n) { background:linear-gradient(145deg,#fff,#fff9ed); }
        .outfit-card h4,.diary-entry h4 { font-family:'Playfair Display',serif; color:var(--ink); font-size:18px; font-weight:500; margin:0 0 11px; overflow-wrap:anywhere; }
        .outfit-mini-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:6px; }
        .outfit-mini-grid img,.outfit-mini-placeholder { width:100%; aspect-ratio:1; object-fit:cover; border-radius:9px; background:#f4edf8; }
        .outfit-mini-placeholder { display:grid; place-items:center; color:#b99ac5; }
        .outfit-card-footer { display:flex; justify-content:space-between; align-items:center; gap:7px; margin-top:12px; }
        .outfit-card-footer span { color:var(--muted); font-size:10px; }
        .outfit-card-footer button { margin-left:4px; }
        .diary-form { margin-bottom:20px; }
        .diary-field textarea { min-height:82px; resize:vertical; }
        .diary-field-note { grid-column:1/-1; }
        .diary-entry-top { display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:10px; }
        .diary-entry-date { color:#a17da4; font-size:10px; font-weight:700; background:#f5eafa; padding:6px 9px; border-radius:20px; }
        .diary-entry-items { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:6px; }
        .diary-entry-items img,.diary-entry-placeholder { width:100%; aspect-ratio:1; object-fit:cover; border-radius:9px; background:#f4edf8; }
        .diary-entry-placeholder { display:grid; place-items:center; color:#b99ac5; }
        .diary-entry-note { color:#8e7b8f; font-size:11px; line-height:1.7; white-space:pre-wrap; overflow-wrap:anywhere; margin:12px 0 0; }
        .diary-entry-delete { border:0; background:#f5edf8; color:#80658c; border-radius:9px; padding:7px 9px; font-size:10px; cursor:pointer; }
        @media(max-width:900px) { .wardrobe-grid { grid-template-columns:repeat(2,minmax(0,1fr)); } }
        @media(max-width:600px) {
          .wardrobe { margin-top:22px; }
          .wardrobe-stats { gap:8px; }
          .wardrobe-stat { padding:13px; border-radius:16px; }
          .wardrobe-stat strong { font-size:21px; }
          .wardrobe-form,.outfit-builder,.diary-form { padding:17px; border-radius:19px; }
          .wardrobe-fields,.diary-fields { grid-template-columns:1fr; }
          .diary-field-note { grid-column:auto; }
          .outfit-picker { grid-template-columns:repeat(2,minmax(0,1fr)); }
          .outfit-list,.diary-list { grid-template-columns:1fr; }
        }
        @media(max-width:480px) {
          .wardrobe-heading { align-items:flex-start; }
          .wardrobe-heading h2 { font-size:27px; }
          .wardrobe-count { font-size:10px; padding:8px 10px; }
          .wardrobe-grid { grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; }
          .wardrobe-item-info { padding:9px; }
          .wardrobe-item-info strong { font-size:12px; }
          .wardrobe-item-actions { flex-wrap:wrap; }
          .wardrobe-item-actions button { padding:7px; font-size:9px; }
          .wardrobe-tools { gap:8px; }
          .wardrobe-filter { padding:10px 7px; font-size:10px; }
          .wardrobe-section-title { font-size:21px; }
        }
      `}),(0,P.jsxs)(`div`,{className:`wardrobe-heading`,children:[(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`p`,{className:`eyebrow`,children:`TU VESTIDOR DIGITAL ♡`}),(0,P.jsx)(`h2`,{children:`Mi armario`})]}),(0,P.jsxs)(`span`,{className:`wardrobe-count`,children:[e.length,` prendas guardadas`]})]}),(0,P.jsxs)(`div`,{className:`wardrobe-stats`,children:[(0,P.jsxs)(`div`,{className:`wardrobe-stat`,children:[(0,P.jsx)(`span`,{children:`👗`}),(0,P.jsx)(`strong`,{children:e.length}),(0,P.jsx)(`p`,{children:`Prendas`})]}),(0,P.jsxs)(`div`,{className:`wardrobe-stat`,children:[(0,P.jsx)(`span`,{children:`♡`}),(0,P.jsx)(`strong`,{children:be}),(0,P.jsx)(`p`,{children:`Favoritas`})]}),(0,P.jsxs)(`div`,{className:`wardrobe-stat`,children:[(0,P.jsx)(`span`,{children:`✿`}),(0,P.jsx)(`strong`,{children:ve.length}),(0,P.jsx)(`p`,{children:`Mostradas`})]})]}),(0,P.jsxs)(`form`,{className:`wardrobe-form`,onSubmit:le,children:[(0,P.jsx)(`h3`,{children:`＋ Añadir una prenda`}),(0,P.jsxs)(`div`,{className:`wardrobe-fields`,children:[(0,P.jsxs)(`div`,{className:`wardrobe-field`,children:[(0,P.jsx)(`label`,{htmlFor:`clothing-name`,children:`Nombre de la prenda`}),(0,P.jsx)(`input`,{id:`clothing-name`,value:o,onChange:e=>s(e.target.value),placeholder:`Ej. Camiseta blanca`,required:!0})]}),(0,P.jsxs)(`div`,{className:`wardrobe-field`,children:[(0,P.jsx)(`label`,{htmlFor:`clothing-category`,children:`Categoría`}),(0,P.jsx)(`select`,{id:`clothing-category`,value:c,onChange:e=>l(e.target.value),children:Xn.map(e=>(0,P.jsx)(`option`,{value:e,children:e},e))})]}),(0,P.jsxs)(`div`,{className:`wardrobe-field`,children:[(0,P.jsx)(`label`,{htmlFor:`clothing-color`,children:`Color`}),(0,P.jsx)(`select`,{id:`clothing-color`,value:f,onChange:e=>p(e.target.value),children:Zn.map(e=>(0,P.jsx)(`option`,{value:e,children:e},e))})]}),(0,P.jsxs)(`div`,{className:`wardrobe-field`,children:[(0,P.jsx)(`label`,{htmlFor:`clothing-season`,children:`Temporada`}),(0,P.jsx)(`select`,{id:`clothing-season`,value:m,onChange:e=>h(e.target.value),children:Qn.map(e=>(0,P.jsx)(`option`,{value:e,children:e},e))})]}),(0,P.jsxs)(`div`,{className:`wardrobe-field`,children:[(0,P.jsx)(`label`,{htmlFor:`clothing-image`,children:`Fotografía (máximo 2 MB)`}),(0,P.jsx)(`input`,{id:`clothing-image`,type:`file`,accept:`image/*`,onChange:ce}),u&&(0,P.jsx)(`img`,{className:`wardrobe-image-preview`,src:u,alt:`Vista previa de la prenda`})]})]}),(0,P.jsx)(`button`,{className:`wardrobe-add`,type:`submit`,children:`＋ Guardar en mi armario`})]}),(0,P.jsx)(`h3`,{className:`wardrobe-section-title`,children:`Mi vestidor ✿`}),(0,P.jsxs)(`div`,{className:`wardrobe-tools`,children:[(0,P.jsx)(`input`,{className:`wardrobe-search`,value:g,onChange:e=>v(e.target.value),placeholder:`⌕ Buscar una prenda...`,"aria-label":`Buscar prendas`}),(0,P.jsxs)(`select`,{className:`wardrobe-filter`,value:y,onChange:e=>b(e.target.value),"aria-label":`Filtrar por categoría`,children:[(0,P.jsx)(`option`,{value:`Todas`,children:`Todas las categorías`}),Xn.map(e=>(0,P.jsx)(`option`,{value:e,children:e},e))]}),(0,P.jsxs)(`select`,{className:`wardrobe-filter`,value:x,onChange:e=>S(e.target.value),"aria-label":`Filtrar por color`,children:[(0,P.jsx)(`option`,{value:`Todas`,children:`Todos los colores`}),Zn.map(e=>(0,P.jsx)(`option`,{value:e,children:e},e))]}),(0,P.jsxs)(`select`,{className:`wardrobe-filter`,value:C,onChange:e=>w(e.target.value),"aria-label":`Filtrar por temporada`,children:[(0,P.jsx)(`option`,{value:`Todas`,children:`Todas las temporadas`}),(0,P.jsx)(`option`,{value:`Sin especificar`,children:`Sin especificar`}),Qn.map(e=>(0,P.jsx)(`option`,{value:e,children:e},e))]}),(0,P.jsx)(`button`,{className:`wardrobe-reset`,type:`button`,onClick:()=>{v(``),b(`Todas`),S(`Todas`),w(`Todas`)},children:`Limpiar filtros`})]}),ve.length>0?(0,P.jsx)(`div`,{className:`wardrobe-grid`,children:ve.map(e=>(0,P.jsxs)(`article`,{className:`wardrobe-item`,children:[e.image?(0,P.jsx)(`img`,{className:`wardrobe-item-image`,src:e.image,alt:e.name}):(0,P.jsx)(`div`,{className:`wardrobe-placeholder`,children:`👗`}),(0,P.jsxs)(`div`,{className:`wardrobe-item-info`,children:[(0,P.jsx)(`strong`,{children:e.name}),(0,P.jsx)(`p`,{children:e.category}),(0,P.jsxs)(`div`,{className:`wardrobe-item-tags`,children:[(0,P.jsx)(`span`,{className:`wardrobe-tag`,children:e.color||`Sin especificar`}),(0,P.jsx)(`span`,{className:`wardrobe-tag`,children:e.season||`Sin especificar`})]}),(0,P.jsxs)(`div`,{className:`wardrobe-item-actions`,children:[(0,P.jsx)(`button`,{type:`button`,onClick:()=>ue(e.id),children:e.favorite?`♥ Favorita`:`♡ Favorito`}),(0,P.jsx)(`button`,{type:`button`,onClick:()=>de(e.id),children:`Eliminar`})]})]})]},e.id))}):(0,P.jsxs)(`div`,{className:`wardrobe-empty`,children:[(0,P.jsx)(`span`,{children:`👗`}),e.length===0?`Tu armario está esperando sus primeras prendas. ¡Añade una para empezar!`:`No hemos encontrado prendas con estos filtros.`]}),(0,P.jsx)(`h3`,{className:`wardrobe-section-title`,children:`Crea tus outfits ♡`}),(0,P.jsxs)(`form`,{className:`outfit-builder`,onSubmit:pe,children:[(0,P.jsx)(`h3`,{children:`✿ Diseña un conjunto`}),(0,P.jsx)(`p`,{className:`outfit-intro`,children:`Elige las prendas de tu armario que quieras combinar y crea un conjunto con tu propio nombre.`}),(0,P.jsx)(`input`,{className:`outfit-name`,value:T,onChange:e=>ee(e.target.value),placeholder:`Ej. Look para un día especial...`,"aria-label":`Nombre del outfit`,required:!0}),(0,P.jsx)(`p`,{className:`outfit-pick-title`,children:`Selecciona tus prendas:`}),e.length>0?(0,P.jsx)(`div`,{className:`outfit-picker`,children:e.map(e=>{let t=E.includes(e.id);return(0,P.jsxs)(`button`,{className:`outfit-pick ${t?`selected`:``}`,type:`button`,"aria-pressed":t,onClick:()=>fe(e.id),children:[e.image?(0,P.jsx)(`img`,{src:e.image,alt:``}):(0,P.jsx)(`span`,{className:`outfit-pick-placeholder`,children:`👗`}),(0,P.jsxs)(`strong`,{children:[t?`✓ `:``,e.name]}),(0,P.jsx)(`small`,{children:e.category})]},e.id)})}):(0,P.jsxs)(`div`,{className:`wardrobe-empty`,children:[(0,P.jsx)(`span`,{children:`♡`}),`Primero añade algunas prendas a tu armario para crear outfits.`]}),(0,P.jsxs)(`p`,{className:`outfit-selected-count`,children:[E.length,` prendas seleccionadas`]}),(0,P.jsx)(`button`,{className:`outfit-save`,type:`submit`,children:`♡ Guardar mi outfit`})]}),(0,P.jsxs)(`h3`,{className:`wardrobe-section-title`,children:[`Mis conjuntos guardados ✨ (`,xe,` favoritos)`]}),(0,P.jsx)(`input`,{className:`wardrobe-search`,style:{marginBottom:16},value:D,onChange:e=>O(e.target.value),placeholder:`⌕ Buscar un conjunto...`,"aria-label":`Buscar outfits`}),ye.length>0?(0,P.jsx)(`div`,{className:`outfit-list`,children:ye.map(t=>{let n=t.itemIds.map(t=>e.find(e=>e.id===t)).filter(e=>!!e);return(0,P.jsxs)(`article`,{className:`outfit-card`,children:[(0,P.jsx)(`h4`,{children:t.name}),(0,P.jsx)(`div`,{className:`outfit-mini-grid`,children:n.map(e=>e.image?(0,P.jsx)(`img`,{src:e.image,alt:e.name,title:e.name},e.id):(0,P.jsx)(`span`,{className:`outfit-mini-placeholder`,title:e.name,children:`👗`},e.id))}),(0,P.jsxs)(`div`,{className:`outfit-card-footer`,children:[(0,P.jsxs)(`span`,{children:[n.length,` prendas`]}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`button`,{type:`button`,onClick:()=>me(t.id),"aria-label":t.favorite?`Quitar outfit de favoritos`:`Añadir outfit a favoritos`,children:t.favorite?`♥`:`♡`}),(0,P.jsx)(`button`,{type:`button`,onClick:()=>he(t.id),children:`Eliminar`})]})]})]},t.id)})}):(0,P.jsxs)(`div`,{className:`wardrobe-empty`,children:[(0,P.jsx)(`span`,{children:`🎀`}),n.length===0?`Todavía no tienes outfits guardados. ¡Crea tu primer conjunto!`:`No hay conjuntos que coincidan con tu búsqueda.`]}),(0,P.jsx)(`h3`,{className:`wardrobe-section-title`,children:`Mi diario de outfits 📔`}),(0,P.jsxs)(`form`,{className:`diary-form`,onSubmit:ge,children:[(0,P.jsx)(`h3`,{children:`♡ Guarda el look de tu día`}),(0,P.jsx)(`p`,{className:`diary-intro`,children:`Elige uno de tus conjuntos guardados, apunta cuándo lo llevaste y añade un recuerdo si quieres.`}),n.length>0?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(`div`,{className:`diary-fields`,children:[(0,P.jsxs)(`div`,{className:`diary-field`,children:[(0,P.jsx)(`label`,{htmlFor:`diary-outfit`,children:`Conjunto`}),(0,P.jsxs)(`select`,{id:`diary-outfit`,value:ne,onChange:e=>re(e.target.value),required:!0,children:[(0,P.jsx)(`option`,{value:``,children:`Elige un outfit...`}),n.map(e=>(0,P.jsx)(`option`,{value:e.id,children:e.name},e.id))]})]}),(0,P.jsxs)(`div`,{className:`diary-field`,children:[(0,P.jsx)(`label`,{htmlFor:`diary-date`,children:`Fecha`}),(0,P.jsx)(`input`,{id:`diary-date`,type:`date`,value:ie,onChange:e=>ae(e.target.value),required:!0})]}),(0,P.jsxs)(`div`,{className:`diary-field diary-field-note`,children:[(0,P.jsx)(`label`,{htmlFor:`diary-note`,children:`Nota o recuerdo (opcional)`}),(0,P.jsx)(`textarea`,{id:`diary-note`,value:oe,onChange:e=>se(e.target.value),placeholder:`Ej. Comida familiar, día especial, paseo con amigas...`})]})]}),(0,P.jsx)(`button`,{className:`diary-save`,type:`submit`,children:`♡ Guardar en mi diario`})]}):(0,P.jsxs)(`div`,{className:`diary-empty`,children:[(0,P.jsx)(`span`,{children:`🎀`}),`Primero crea y guarda un outfit para poder añadirlo a tu diario.`]})]}),i.length>0?(0,P.jsx)(`div`,{className:`diary-list`,children:[...i].sort((e,t)=>t.date.localeCompare(e.date)).map(t=>{let n=t.itemIds.map(t=>e.find(e=>e.id===t)).filter(e=>!!e);return(0,P.jsxs)(`article`,{className:`diary-entry`,children:[(0,P.jsxs)(`div`,{className:`diary-entry-top`,children:[(0,P.jsx)(`span`,{className:`diary-entry-date`,children:er(t.date)}),(0,P.jsx)(`button`,{className:`diary-entry-delete`,type:`button`,onClick:()=>_e(t.id),children:`Eliminar`})]}),(0,P.jsx)(`h4`,{children:t.outfitName}),n.length>0?(0,P.jsx)(`div`,{className:`diary-entry-items`,children:n.map(e=>e.image?(0,P.jsx)(`img`,{src:e.image,alt:e.name,title:e.name},e.id):(0,P.jsx)(`span`,{className:`diary-entry-placeholder`,title:e.name,children:`👗`},e.id))}):(0,P.jsx)(`p`,{className:`diary-intro`,children:`Las prendas de este conjunto ya no están en tu armario.`}),t.note&&(0,P.jsx)(`p`,{className:`diary-entry-note`,children:t.note})]},t.id)})}):(0,P.jsxs)(`div`,{className:`diary-empty`,children:[(0,P.jsx)(`span`,{children:`📔`}),`Todavía no hay recuerdos en tu diario. ¡Guarda aquí el primer look que quieras recordar!`]})]})}var nr=`my-life-hub-home-ideas`,rr=`my-life-hub-home-tasks`,ir=`my-life-hub-home-measurements`;function ar(e,t){try{let n=localStorage.getItem(e);return n?JSON.parse(n):t}catch{return t}}function or(){return`${Date.now()}-${Math.random().toString(36).slice(2)}`}function sr(){let[e,t]=(0,_.useState)(()=>ar(nr,[])),[n,r]=(0,_.useState)(()=>ar(rr,[])),[i,a]=(0,_.useState)(()=>ar(ir,[])),[o,s]=(0,_.useState)(``),[c,l]=(0,_.useState)(`Decoración`),[u,d]=(0,_.useState)(``),[f,p]=(0,_.useState)(``),[m,h]=(0,_.useState)(null),[g,v]=(0,_.useState)(``),[y,b]=(0,_.useState)(``),[x,S]=(0,_.useState)(``),C=(0,_.useRef)(null),[w,T]=(0,_.useState)(``),[ee,E]=(0,_.useState)(`Mueble`),[te,D]=(0,_.useState)(``),[O,ne]=(0,_.useState)(``),[re,ie]=(0,_.useState)(``),[ae,oe]=(0,_.useState)(``),[se,ce]=(0,_.useState)(null);(0,_.useEffect)(()=>{try{localStorage.setItem(nr,JSON.stringify(e)),b(``)}catch{b(`No se han podido guardar los cambios. Prueba con una imagen más pequeña.`)}},[e]),(0,_.useEffect)(()=>{try{localStorage.setItem(rr,JSON.stringify(n))}catch{b(`No se han podido guardar las tareas en este navegador.`)}},[n]),(0,_.useEffect)(()=>{try{localStorage.setItem(ir,JSON.stringify(i))}catch{b(`No se han podido guardar las medidas en este navegador.`)}},[i]);function le(){s(``),l(`Decoración`),d(``),p(``),h(null),v(``),C.current&&(C.current.value=``)}function ue(e){e.preventDefault();let n=o.trim();if(n){if(m)t(e=>e.map(e=>e.id===m?{...e,title:n,category:c,note:u.trim(),image:f||void 0}:e));else{let e={id:or(),title:n,category:c,note:u.trim(),image:f||void 0};t(t=>[e,...t])}le()}}function de(e){h(e.id),s(e.title),l(e.category),d(e.note),p(e.image??``),v(``),C.current&&(C.current.value=``),document.getElementById(`home-idea-form`)?.scrollIntoView({behavior:`smooth`,block:`center`})}function fe(e){let t=e.target.files?.[0];if(v(``),!t)return;if(!t.type.startsWith(`image/`)){v(`Elige un archivo de imagen.`),e.target.value=``;return}if(t.size>8388608){v(`La imagen pesa demasiado. Elige una de menos de 8 MB.`),e.target.value=``;return}let n=new FileReader;n.onload=()=>{if(typeof n.result!=`string`){v(`No se ha podido cargar la imagen.`);return}let e=new Image;e.onload=()=>{let t=Math.min(1,900/Math.max(e.width,e.height)),n=document.createElement(`canvas`);n.width=Math.max(1,Math.round(e.width*t)),n.height=Math.max(1,Math.round(e.height*t));let r=n.getContext(`2d`);if(!r){v(`No se ha podido preparar la imagen.`);return}r.drawImage(e,0,0,n.width,n.height);let i=n.toDataURL(`image/jpeg`,.7);i.length>7e5?v(`La imagen sigue siendo demasiado grande. Prueba con otra más pequeña.`):p(i)},e.onerror=()=>v(`No se ha podido abrir esa imagen.`),e.src=n.result},n.onerror=()=>v(`No se ha podido leer el archivo.`),n.readAsDataURL(t)}function pe(e){e.preventDefault();let t=x.trim();if(!t)return;let n={id:or(),title:t,done:!1};r(e=>[...e,n]),S(``)}function me(e){r(t=>t.map(t=>t.id===e?{...t,done:!t.done}:t))}function he(e){t(t=>t.filter(t=>t.id!==e)),m===e&&le()}function ge(e){r(t=>t.filter(t=>t.id!==e))}function _e(){T(``),E(`Mueble`),D(``),ne(``),ie(``),oe(``),ce(null)}function ve(e){e.preventDefault();let t=w.trim();if(!t)return;let n={id:se??or(),name:t,category:ee,length:te.trim(),width:O.trim(),height:re.trim(),note:ae.trim()};a(e=>se?e.map(e=>e.id===se?n:e):[n,...e]),_e()}function ye(e){ce(e.id),T(e.name),E(e.category),D(e.length),ne(e.width),ie(e.height),oe(e.note),document.getElementById(`home-measurement-form`)?.scrollIntoView({behavior:`smooth`,block:`center`})}function be(e){a(t=>t.filter(t=>t.id!==e)),se===e&&_e()}let xe=n.filter(e=>e.done).length,k=n.length-xe;return(0,P.jsxs)(`div`,{className:`home-space`,children:[(0,P.jsxs)(`section`,{className:`home-hero`,children:[(0,P.jsxs)(`div`,{className:`home-hero-copy`,children:[(0,P.jsx)(`span`,{className:`home-kicker`,children:`MY LITTLE HOME ♡`}),(0,P.jsxs)(`h2`,{children:[`Mi hogar, mi pequeño refugio `,(0,P.jsx)(`span`,{children:`✿`})]}),(0,P.jsx)(`p`,{children:`Un espacio para guardar inspiración, organizar cada rincón y crear un hogar que se sienta muy tuyo.`}),(0,P.jsxs)(`div`,{className:`home-hero-tags`,children:[(0,P.jsx)(`span`,{children:`☁️ Ideas bonitas`}),(0,P.jsx)(`span`,{children:`🪴 Organización`}),(0,P.jsx)(`span`,{children:`🧸 Mi espacio`})]})]}),(0,P.jsxs)(`div`,{className:`home-hero-art`,"aria-hidden":`true`,children:[(0,P.jsx)(`span`,{className:`home-hero-sun`,children:`☀️`}),(0,P.jsx)(`span`,{className:`home-hero-plant`,children:`🪴`}),(0,P.jsx)(`span`,{className:`home-hero-cushion`,children:`🧸`}),(0,P.jsx)(`span`,{className:`home-hero-sparkle`,children:`✧`})]})]}),(0,P.jsxs)(`div`,{className:`home-stats`,children:[(0,P.jsxs)(`div`,{className:`home-stat home-stat-pink`,children:[(0,P.jsx)(`span`,{children:`✿`}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`strong`,{children:e.length}),(0,P.jsx)(`small`,{children:`Ideas guardadas`})]})]}),(0,P.jsxs)(`div`,{className:`home-stat home-stat-lilac`,children:[(0,P.jsx)(`span`,{children:`📏`}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`strong`,{children:i.length}),(0,P.jsx)(`small`,{children:`Medidas guardadas`})]})]}),(0,P.jsxs)(`div`,{className:`home-stat home-stat-green`,children:[(0,P.jsx)(`span`,{children:`♡`}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`strong`,{children:k}),(0,P.jsx)(`small`,{children:`Tareas pendientes`})]})]})]}),y&&(0,P.jsx)(`p`,{className:`home-error`,children:y}),(0,P.jsxs)(`section`,{className:`home-section`,children:[(0,P.jsxs)(`div`,{className:`home-section-heading`,children:[(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`span`,{className:`home-kicker`,children:`PINTEREST MOODBOARD`}),(0,P.jsxs)(`h2`,{children:[`Mis ideas de habitación `,(0,P.jsx)(`span`,{children:`✿`})]}),(0,P.jsx)(`p`,{children:`Guarda todas esas ideas que te inspiran.`})]}),(0,P.jsx)(`span`,{className:`home-heading-icon home-heading-pink`,children:`♡`})]}),(0,P.jsxs)(`form`,{id:`home-idea-form`,className:`home-form`,onSubmit:ue,children:[(0,P.jsxs)(`div`,{className:`home-form-title`,children:[(0,P.jsx)(`span`,{children:`✎`}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`strong`,{children:m?`Editar idea`:`Añadir una nueva idea`}),(0,P.jsx)(`small`,{children:`Tu próximo rincón favorito empieza aquí.`})]})]}),(0,P.jsxs)(`div`,{className:`home-form-grid`,children:[(0,P.jsxs)(`label`,{children:[`¿Qué idea quieres guardar?`,(0,P.jsx)(`input`,{value:o,onChange:e=>s(e.target.value),placeholder:`Ej. Una estantería para mis libros`,required:!0})]}),(0,P.jsxs)(`label`,{children:[`Apartado`,(0,P.jsxs)(`select`,{value:c,onChange:e=>l(e.target.value),children:[(0,P.jsx)(`option`,{children:`Decoración`}),(0,P.jsx)(`option`,{children:`Organización`}),(0,P.jsx)(`option`,{children:`Muebles`}),(0,P.jsx)(`option`,{children:`Colores y estilo`}),(0,P.jsx)(`option`,{children:`DIY`}),(0,P.jsx)(`option`,{children:`Otros`})]})]})]}),(0,P.jsxs)(`label`,{children:[`Nota (opcional)`,(0,P.jsx)(`textarea`,{value:u,onChange:e=>d(e.target.value),placeholder:`Colores, medidas, dónde lo viste...`,rows:3})]}),(0,P.jsxs)(`label`,{children:[`Foto de inspiración (opcional)`,(0,P.jsx)(`input`,{ref:C,type:`file`,accept:`image/*`,onChange:fe})]}),g&&(0,P.jsx)(`p`,{className:`home-error`,children:g}),f&&(0,P.jsxs)(`div`,{className:`home-image-preview`,children:[(0,P.jsx)(`img`,{src:f,alt:`Vista previa de la imagen elegida`}),(0,P.jsx)(`button`,{className:`home-button home-button-light`,type:`button`,onClick:()=>{p(``),C.current&&(C.current.value=``)},children:`Quitar foto`})]}),(0,P.jsxs)(`div`,{className:`home-form-actions`,children:[(0,P.jsx)(`button`,{className:`home-button home-button-primary`,type:`submit`,children:m?`Guardar cambios`:`＋ Guardar idea`}),m&&(0,P.jsx)(`button`,{className:`home-button home-button-light`,type:`button`,onClick:le,children:`Cancelar edición`})]})]}),e.length===0?(0,P.jsxs)(`div`,{className:`home-empty`,children:[(0,P.jsx)(`span`,{children:`🌷`}),(0,P.jsx)(`strong`,{children:`Tu moodboard está esperando ideas`}),(0,P.jsx)(`p`,{children:`Añade tu primera inspiración para empezar a llenarlo.`})]}):(0,P.jsx)(`div`,{className:`home-ideas`,children:e.map((e,t)=>(0,P.jsxs)(`article`,{className:`home-idea home-idea-${t%4}`,children:[e.image?(0,P.jsx)(`img`,{className:`home-idea-image`,src:e.image,alt:`Inspiración para ${e.title}`}):(0,P.jsx)(`div`,{className:`home-idea-placeholder`,children:[`🌷`,`🪴`,`🕯️`,`🧸`][t%4]}),(0,P.jsxs)(`div`,{className:`home-idea-content`,children:[(0,P.jsx)(`span`,{className:`home-tag`,children:e.category}),(0,P.jsx)(`h3`,{children:e.title}),e.note&&(0,P.jsx)(`p`,{children:e.note}),(0,P.jsxs)(`div`,{className:`home-idea-actions`,children:[(0,P.jsx)(`button`,{className:`home-text-button`,type:`button`,onClick:()=>de(e),children:`Editar`}),(0,P.jsx)(`button`,{className:`home-text-button home-text-delete`,type:`button`,onClick:()=>he(e.id),children:`Eliminar`})]})]})]},e.id))})]}),(0,P.jsxs)(`section`,{className:`home-section home-measurement-section`,children:[(0,P.jsxs)(`div`,{className:`home-section-heading`,children:[(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`span`,{className:`home-kicker`,children:`TODO EN SU SITIO`}),(0,P.jsxs)(`h2`,{children:[`Medidas de mi habitación `,(0,P.jsx)(`span`,{children:`📏`})]}),(0,P.jsx)(`p`,{children:`Ten a mano las medidas de muebles, paredes y rincones.`})]}),(0,P.jsx)(`span`,{className:`home-heading-icon home-heading-lilac`,children:`⌁`})]}),(0,P.jsxs)(`form`,{id:`home-measurement-form`,className:`home-form`,onSubmit:ve,children:[(0,P.jsxs)(`div`,{className:`home-form-title`,children:[(0,P.jsx)(`span`,{children:`📐`}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`strong`,{children:se?`Editar medida`:`Guardar una medida`}),(0,P.jsx)(`small`,{children:`Un pequeño registro para tus próximos cambios.`})]})]}),(0,P.jsxs)(`div`,{className:`home-form-grid`,children:[(0,P.jsxs)(`label`,{children:[`¿Qué quieres medir?`,(0,P.jsx)(`input`,{value:w,onChange:e=>T(e.target.value),placeholder:`Ej. Pared junto a la ventana`,required:!0})]}),(0,P.jsxs)(`label`,{children:[`Tipo`,(0,P.jsxs)(`select`,{value:ee,onChange:e=>E(e.target.value),children:[(0,P.jsx)(`option`,{children:`Mueble`}),(0,P.jsx)(`option`,{children:`Pared`}),(0,P.jsx)(`option`,{children:`Espacio`}),(0,P.jsx)(`option`,{children:`Ventana o puerta`}),(0,P.jsx)(`option`,{children:`Otro`})]})]})]}),(0,P.jsxs)(`div`,{className:`home-measurement-fields`,children:[(0,P.jsxs)(`label`,{children:[`Largo (cm)`,(0,P.jsx)(`input`,{type:`number`,min:`0`,step:`any`,value:te,onChange:e=>D(e.target.value),placeholder:`Opcional`})]}),(0,P.jsxs)(`label`,{children:[`Ancho (cm)`,(0,P.jsx)(`input`,{type:`number`,min:`0`,step:`any`,value:O,onChange:e=>ne(e.target.value),placeholder:`Opcional`})]}),(0,P.jsxs)(`label`,{children:[`Alto (cm)`,(0,P.jsx)(`input`,{type:`number`,min:`0`,step:`any`,value:re,onChange:e=>ie(e.target.value),placeholder:`Opcional`})]})]}),(0,P.jsxs)(`label`,{children:[`Nota (opcional)`,(0,P.jsx)(`textarea`,{value:ae,onChange:e=>oe(e.target.value),placeholder:`Ej. Dejar espacio para abrir el cajón`,rows:2})]}),(0,P.jsxs)(`div`,{className:`home-form-actions`,children:[(0,P.jsx)(`button`,{className:`home-button home-button-primary home-button-lilac`,type:`submit`,children:se?`Guardar cambios`:`＋ Guardar medida`}),se&&(0,P.jsx)(`button`,{className:`home-button home-button-light`,type:`button`,onClick:_e,children:`Cancelar edición`})]})]}),i.length===0?(0,P.jsxs)(`div`,{className:`home-empty home-empty-lilac`,children:[(0,P.jsx)(`span`,{children:`📐`}),(0,P.jsx)(`strong`,{children:`Aún no hay medidas guardadas`}),(0,P.jsx)(`p`,{children:`Añade las medidas que quieras tener siempre a mano.`})]}):(0,P.jsx)(`div`,{className:`home-measurements`,children:i.map(e=>(0,P.jsxs)(`article`,{className:`home-measurement`,children:[(0,P.jsxs)(`div`,{className:`home-measurement-main`,children:[(0,P.jsx)(`span`,{className:`home-tag home-tag-lilac`,children:e.category}),(0,P.jsx)(`h3`,{children:e.name}),(0,P.jsx)(`div`,{className:`home-measurement-values`,children:[e.length&&`Largo: ${e.length} cm`,e.width&&`Ancho: ${e.width} cm`,e.height&&`Alto: ${e.height} cm`].filter(Boolean).join(` · `)||`Sin medidas añadidas`}),e.note&&(0,P.jsx)(`p`,{children:e.note})]}),(0,P.jsxs)(`div`,{className:`home-idea-actions`,children:[(0,P.jsx)(`button`,{className:`home-text-button`,type:`button`,onClick:()=>ye(e),children:`Editar`}),(0,P.jsx)(`button`,{className:`home-text-button home-text-delete`,type:`button`,onClick:()=>be(e.id),children:`Eliminar`})]})]},e.id))})]}),(0,P.jsxs)(`section`,{className:`home-section home-tasks-section`,children:[(0,P.jsxs)(`div`,{className:`home-section-heading`,children:[(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`span`,{className:`home-kicker`,children:`PEQUEÑOS PASOS, GRANDES CAMBIOS`}),(0,P.jsxs)(`h2`,{children:[`Organización del hogar `,(0,P.jsx)(`span`,{children:`♡`})]}),(0,P.jsx)(`p`,{children:`Una lista para tener todas tus pequeñas tareas bajo control.`})]}),(0,P.jsx)(`span`,{className:`home-heading-icon home-heading-green`,children:`✓`})]}),(0,P.jsxs)(`div`,{className:`home-task-summary`,children:[(0,P.jsxs)(`div`,{children:[(0,P.jsxs)(`strong`,{children:[xe,` de `,n.length]}),(0,P.jsx)(`span`,{children:`tareas completadas`})]}),(0,P.jsx)(`div`,{className:`home-progress`,children:(0,P.jsx)(`span`,{style:{width:`${n.length?xe/n.length*100:0}%`}})}),(0,P.jsx)(`span`,{className:`home-progress-emoji`,children:n.length>0&&xe===n.length?`🎉 ¡Todo listo!`:`🌱 ¡Paso a paso!`})]}),(0,P.jsxs)(`form`,{className:`home-task-form`,onSubmit:pe,children:[(0,P.jsx)(`input`,{value:x,onChange:e=>S(e.target.value),placeholder:`Ej. Ordenar el escritorio...`,required:!0}),(0,P.jsx)(`button`,{className:`home-button home-button-primary home-button-green`,type:`submit`,children:`＋ Añadir tarea`})]}),n.length===0?(0,P.jsxs)(`div`,{className:`home-empty home-empty-green`,children:[(0,P.jsx)(`span`,{children:`🧺`}),(0,P.jsx)(`strong`,{children:`Tu lista está vacía`}),(0,P.jsx)(`p`,{children:`Añade una tarea para empezar a organizarte.`})]}):(0,P.jsx)(`div`,{className:`home-tasks`,children:n.map(e=>(0,P.jsxs)(`div`,{className:`home-task ${e.done?`home-task-completed`:``}`,children:[(0,P.jsxs)(`label`,{children:[(0,P.jsx)(`input`,{type:`checkbox`,checked:e.done,onChange:()=>me(e.id)}),(0,P.jsx)(`span`,{className:`home-custom-check`,children:e.done?`✓`:``}),(0,P.jsx)(`span`,{className:e.done?`home-task-done`:``,children:e.title})]}),(0,P.jsx)(`button`,{className:`home-task-delete`,type:`button`,onClick:()=>ge(e.id),"aria-label":`Eliminar tarea ${e.title}`,title:`Eliminar tarea`,children:`×`})]},e.id))})]}),(0,P.jsxs)(`div`,{className:`home-footer-note`,children:[(0,P.jsx)(`span`,{children:`🌼`}),(0,P.jsx)(`p`,{children:`Tu hogar no tiene que ser perfecto, solo tiene que sentirse tuyo.`}),(0,P.jsx)(`span`,{children:`♡`})]}),(0,P.jsx)(`style`,{children:`
        .home-space {
          display: grid;
          gap: 22px;
          padding-bottom: 30px;
          color: var(--text-main, #39333c);
        }

        .home-hero {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          overflow: hidden;
          min-height: 210px;
          padding: 32px;
          margin-top: 26px;
          border-radius: 26px;
          background: linear-gradient(115deg, #fce6ed 0%, #f4e9fb 52%, #e7f2e7 100%);
          border: 1px solid rgba(255,255,255,.8);
        }

        .home-hero-copy {
          position: relative;
          z-index: 1;
          max-width: 540px;
        }

        .home-kicker {
          display: block;
          color: #a47791;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
          margin-bottom: 10px;
        }

        .home-hero h2 {
          margin: 0 0 10px;
          color: #514354;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(25px, 4vw, 36px);
          line-height: 1.2;
        }

        .home-hero h2 span { color: #d68eac; }

        .home-hero-copy > p {
          max-width: 470px;
          margin: 0;
          color: #766b78;
          font-size: 13px;
          line-height: 1.7;
        }

        .home-hero-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 20px;
        }

        .home-hero-tags span {
          padding: 7px 11px;
          border: 1px solid rgba(255,255,255,.8);
          border-radius: 30px;
          background: rgba(255,255,255,.6);
          color: #76647a;
          font-size: 11px;
          font-weight: 600;
        }

        .home-hero-art {
          position: relative;
          display: grid;
          place-items: center;
          flex: 0 0 150px;
          width: 150px;
          height: 150px;
          border-radius: 48% 52% 55% 45%;
          background: rgba(255,255,255,.55);
          transform: rotate(-5deg);
        }

        .home-hero-sun { font-size: 42px; }
        .home-hero-plant { position: absolute; bottom: 10px; left: 5px; font-size: 34px; }
        .home-hero-cushion { position: absolute; right: 2px; bottom: 12px; font-size: 34px; }
        .home-hero-sparkle { position: absolute; top: 4px; right: 18px; color: #c28cae; font-size: 30px; }

        .home-stats {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
        }

        .home-stat {
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 15px 18px;
          border: 1px solid rgba(255,255,255,.9);
          border-radius: 18px;
        }

        .home-stat > span {
          display: grid;
          place-items: center;
          width: 42px;
          height: 42px;
          border-radius: 14px;
          background: rgba(255,255,255,.65);
          font-size: 20px;
        }

        .home-stat div { display: grid; gap: 2px; }
        .home-stat strong { color: #514354; font-size: 22px; }
        .home-stat small { color: #817583; font-size: 11px; }
        .home-stat-pink { background: #fff0f4; }
        .home-stat-lilac { background: #f3edfc; }
        .home-stat-green { background: #edf5eb; }

        .home-section {
          padding: 25px;
          border: 1px solid var(--border, #eee5eb);
          border-radius: 23px;
          background: var(--bg-card, #fff);
          box-shadow: 0 5px 22px rgba(80, 54, 75, .035);
        }

        .home-section-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          margin-bottom: 20px;
        }

        .home-section-heading h2 {
          margin: 0 0 6px;
          color: var(--text-main, #39333c);
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 24px;
        }

        .home-section-heading h2 span { font-family: sans-serif; }

        .home-section-heading p {
          margin: 0;
          color: var(--text-muted, #888);
          font-size: 12px;
          line-height: 1.5;
        }

        .home-heading-icon {
          display: grid;
          flex: 0 0 48px;
          place-items: center;
          width: 48px;
          height: 48px;
          border-radius: 17px;
          font-size: 24px;
        }

        .home-heading-pink { background: #fff0f4; color: #cf8ca8; }
        .home-heading-lilac { background: #f2edfc; color: #a58bc8; }
        .home-heading-green { background: #edf5eb; color: #80a67d; }

        .home-form {
          display: grid;
          gap: 15px;
          margin: 20px 0;
          padding: 19px;
          border: 1px solid #f0e7ed;
          border-radius: 18px;
          background: linear-gradient(135deg, #fff9fb, #faf7ff);
        }

        .home-form-title {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .home-form-title > span {
          display: grid;
          place-items: center;
          width: 38px;
          height: 38px;
          border-radius: 13px;
          background: #f9e5ee;
          color: #b77896;
          font-size: 19px;
        }

        .home-form-title div { display: grid; gap: 3px; }
        .home-form-title strong { color: #574b59; font-size: 13px; }
        .home-form-title small { color: #958895; font-size: 11px; }

        .home-form-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 13px;
        }

        .home-form label {
          display: grid;
          gap: 7px;
          color: var(--text-main, #514754);
          font-size: 12px;
          font-weight: 650;
        }

        .home-form input,
        .home-form select,
        .home-form textarea,
        .home-task-form input {
          width: 100%;
          box-sizing: border-box;
          min-width: 0;
          padding: 12px 13px;
          border: 1px solid #e9dfe7;
          border-radius: 12px;
          outline: none;
          background: rgba(255,255,255,.9);
          color: var(--text-main, #39333c);
          font: inherit;
          font-size: 12px;
          transition: border-color .2s, box-shadow .2s;
        }

        .home-form input:focus,
        .home-form select:focus,
        .home-form textarea:focus,
        .home-task-form input:focus {
          border-color: #d7a4bd;
          box-shadow: 0 0 0 3px rgba(215,164,189,.15);
        }

        .home-form input[type="file"] {
          padding: 9px;
          background: white;
          font-size: 11px;
        }

        .home-form textarea { resize: vertical; }
        .home-form-actions { display: flex; flex-wrap: wrap; gap: 9px; }

        .home-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 11px 16px;
          border: 0;
          border-radius: 12px;
          cursor: pointer;
          font: inherit;
          font-size: 12px;
          font-weight: 700;
          transition: transform .2s, filter .2s;
        }

        .home-button:hover { transform: translateY(-1px); filter: brightness(.98); }
        .home-button-primary { background: #d99eb8; color: white; }
        .home-button-lilac { background: #aa96d0; }
        .home-button-green { background: #8eaf89; }
        .home-button-light { background: #f3edf2; color: #786b78; }

        .home-image-preview {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-start;
          gap: 12px;
        }

        .home-image-preview img {
          display: block;
          width: 180px;
          max-height: 160px;
          border-radius: 13px;
          object-fit: cover;
        }

        .home-ideas {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
          margin-top: 22px;
        }

        .home-idea {
          min-width: 0;
          overflow: hidden;
          border: 1px solid rgba(100,70,90,.08);
          border-radius: 17px;
          background: #fff8fa;
        }

        .home-idea-1 { background: #f8f5ff; }
        .home-idea-2 { background: #f4f8f1; }
        .home-idea-3 { background: #fff8ee; }

        .home-idea-image,
        .home-idea-placeholder {
          display: grid;
          place-items: center;
          width: 100%;
          height: 155px;
          object-fit: cover;
          background: linear-gradient(135deg, #f8dfe9, #eee5fa);
          font-size: 42px;
        }

        .home-idea-1 .home-idea-placeholder { background: linear-gradient(135deg, #e9e0f7, #f9eafa); }
        .home-idea-2 .home-idea-placeholder { background: linear-gradient(135deg, #e3efdf, #f6f1df); }
        .home-idea-3 .home-idea-placeholder { background: linear-gradient(135deg, #fae9d9, #f8e4ed); }

        .home-idea-content { padding: 14px; }
        .home-tag {
          display: inline-block;
          padding: 5px 9px;
          border-radius: 30px;
          background: #f7e4ec;
          color: #a56f88;
          font-size: 10px;
          font-weight: 700;
        }

        .home-idea h3,
        .home-measurement h3 {
          margin: 9px 0 6px;
          color: #514653;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 16px;
          overflow-wrap: anywhere;
        }

        .home-idea p,
        .home-measurement p {
          margin: 0 0 10px;
          color: #827783;
          font-size: 12px;
          line-height: 1.6;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }

        .home-idea-actions { display: flex; flex-wrap: wrap; gap: 13px; margin-top: 13px; }

        .home-text-button {
          padding: 0;
          border: 0;
          background: transparent;
          color: #a477a0;
          cursor: pointer;
          font: inherit;
          font-size: 11px;
          font-weight: 700;
        }

        .home-text-delete { color: #c17c83; }

        .home-measurement-fields {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
        }

        .home-measurements {
          display: grid;
          gap: 11px;
          margin-top: 20px;
        }

        .home-measurement {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          padding: 16px;
          border: 1px solid #ebe4f3;
          border-radius: 15px;
          background: #faf8ff;
        }

        .home-measurement-main { min-width: 0; }
        .home-tag-lilac { background: #eee8fa; color: #8874b1; }
        .home-measurement-values {
          margin-bottom: 7px;
          color: #756a7b;
          font-size: 12px;
          line-height: 1.6;
        }

        .home-task-summary {
          display: grid;
          grid-template-columns: auto 1fr auto;
          align-items: center;
          gap: 14px;
          padding: 15px;
          border-radius: 15px;
          background: #f1f7ef;
        }

        .home-task-summary > div:first-child { display: grid; gap: 3px; }
        .home-task-summary strong { color: #597b58; font-size: 17px; }
        .home-task-summary span { color: #7c9279; font-size: 10px; }

        .home-progress {
          height: 8px;
          overflow: hidden;
          border-radius: 20px;
          background: #dce9d8;
        }

        .home-progress > span {
          display: block;
          height: 100%;
          border-radius: inherit;
          background: #91b88c;
          transition: width .25s;
        }

        .home-progress-emoji { white-space: nowrap; }

        .home-task-form {
          display: flex;
          gap: 10px;
          margin: 18px 0;
        }

        .home-task-form input { flex: 1; }
        .home-tasks { display: grid; gap: 9px; }

        .home-task {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 12px 14px;
          border: 1px solid #e7eee3;
          border-radius: 13px;
          background: #fbfdf9;
        }

        .home-task label {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
          color: #5d685b;
          cursor: pointer;
          font-size: 12px;
        }

        .home-task label input {
          position: absolute;
          width: 1px;
          height: 1px;
          opacity: 0;
        }

        .home-custom-check {
          display: grid;
          flex: 0 0 20px;
          place-items: center;
          width: 20px;
          height: 20px;
          border: 1px solid #b8cbb2;
          border-radius: 7px;
          background: white;
          color: white;
          font-size: 12px;
          font-weight: 800;
        }

        .home-task label input:checked + .home-custom-check {
          border-color: #8eaf89;
          background: #8eaf89;
        }

        .home-task-done { text-decoration: line-through; opacity: .55; }
        .home-task-completed { background: #f4f8f1; }

        .home-task-delete {
          flex: 0 0 27px;
          width: 27px;
          height: 27px;
          border: 0;
          border-radius: 9px;
          background: #f9e9e9;
          color: #b7797e;
          cursor: pointer;
          font-size: 18px;
        }

        .home-empty {
          display: grid;
          justify-items: center;
          gap: 7px;
          padding: 28px 15px;
          border: 1px dashed #ecd6e1;
          border-radius: 16px;
          background: #fff9fb;
          text-align: center;
        }

        .home-empty > span { font-size: 29px; }
        .home-empty strong { color: #765d70; font-size: 13px; }
        .home-empty p { margin: 0; color: #9a8b98; font-size: 11px; }
        .home-empty-lilac { border-color: #e4daf3; background: #faf8ff; }
        .home-empty-green { border-color: #dce9d8; background: #f8fbf6; }

        .home-error {
          color: #b42318;
          font-size: 12px;
        }

        .home-footer-note {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 17px;
          border-radius: 16px;
          background: linear-gradient(100deg, #fff0f4, #f4effb, #eff6eb);
          color: #927c91;
          text-align: center;
        }

        .home-footer-note span { color: #c48eaa; font-size: 19px; }
        .home-footer-note p { margin: 0; font-family: 'Playfair Display', Georgia, serif; font-size: 13px; }

        @media (max-width: 850px) {
          .home-ideas { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }

        @media (max-width: 600px) {
          .home-hero { min-height: auto; padding: 23px; }
          .home-hero-art { flex-basis: 85px; width: 85px; height: 85px; }
          .home-hero-sun { font-size: 29px; }
          .home-hero-plant, .home-hero-cushion { font-size: 23px; }
          .home-hero-sparkle { font-size: 20px; }
          .home-stats { grid-template-columns: 1fr; }
          .home-stat { padding: 11px 14px; }
          .home-section { padding: 17px; }
          .home-section-heading h2 { font-size: 20px; }
          .home-heading-icon { flex-basis: 39px; width: 39px; height: 39px; }
          .home-form-grid { grid-template-columns: 1fr; }
          .home-ideas { grid-template-columns: 1fr; }
          .home-measurement-fields { grid-template-columns: 1fr; }
          .home-measurement { align-items: flex-start; flex-direction: column; }
          .home-task-summary { grid-template-columns: 1fr; gap: 9px; }
          .home-task-form { flex-direction: column; }
          .home-task-form .home-button { width: 100%; }
          .home-footer-note { padding: 13px; }
        }

        @media (max-width: 380px) {
          .home-hero-art { display: none; }
        }
      `})]})}var cr=`my-life-hub-wishes`,lr=[`Ropa y accesorios`,`Libros`,`Tecnología`,`Decoración`,`Experiencias`,`Otros`],ur={"Ropa y accesorios":`👗`,Libros:`📚`,Tecnología:`🎧`,Decoración:`🕯️`,Experiencias:`🎟️`,Otros:`🎀`};function dr(){try{let e=localStorage.getItem(cr);return e?JSON.parse(e):[]}catch{return[]}}function fr(){return`${Date.now()}-${Math.random().toString(36).slice(2)}`}function pr(){let[e,t]=(0,_.useState)(dr),[n,r]=(0,_.useState)(``),[i,a]=(0,_.useState)(`Otros`),[o,s]=(0,_.useState)(``),[c,l]=(0,_.useState)(``),[u,d]=(0,_.useState)(``),[f,p]=(0,_.useState)(null);(0,_.useEffect)(()=>{try{localStorage.setItem(cr,JSON.stringify(e))}catch{}},[e]);function m(){r(``),a(`Otros`),s(``),l(``),d(``),p(null)}function h(r){r.preventDefault();let a=n.trim();if(!a)return;let s={id:f??fr(),name:a,category:i,price:o.trim(),link:c.trim(),note:u.trim(),received:f?e.find(e=>e.id===f)?.received??!1:!1};t(e=>f?e.map(e=>e.id===f?s:e):[s,...e]),m()}function g(e){p(e.id),r(e.name),a(e.category),s(e.price),l(e.link),d(e.note),document.getElementById(`wish-form`)?.scrollIntoView({behavior:`smooth`,block:`center`})}function v(e){t(t=>t.map(t=>t.id===e?{...t,received:!t.received}:t))}function y(e){t(t=>t.filter(t=>t.id!==e)),f===e&&m()}let b=e.filter(e=>!e.received),x=e.filter(e=>e.received);return(0,P.jsxs)(`div`,{className:`wishes-page`,children:[(0,P.jsxs)(`section`,{className:`wishes-hero`,children:[(0,P.jsx)(`div`,{className:`wishes-hero-decoration wishes-decoration-one`,children:`✿`}),(0,P.jsx)(`div`,{className:`wishes-hero-decoration wishes-decoration-two`,children:`♡`}),(0,P.jsx)(`div`,{className:`wishes-hero-decoration wishes-decoration-three`,children:`✧`}),(0,P.jsxs)(`div`,{className:`wishes-hero-content`,children:[(0,P.jsx)(`span`,{className:`wishes-kicker`,children:`A LITTLE WISH LIST ✨`}),(0,P.jsxs)(`h2`,{children:[`Mi lista de `,(0,P.jsx)(`span`,{children:`deseos`})]}),(0,P.jsx)(`p`,{children:`Pequeñas cosas que me hacen ilusión, ideas bonitas y sueños por cumplir.`}),(0,P.jsxs)(`div`,{className:`wishes-hero-stats`,children:[(0,P.jsxs)(`div`,{className:`wishes-stat`,children:[(0,P.jsx)(`span`,{className:`wishes-stat-icon`,children:`♡`}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`strong`,{children:b.length}),(0,P.jsx)(`small`,{children:`Por conseguir`})]})]}),(0,P.jsx)(`div`,{className:`wishes-stat-divider`}),(0,P.jsxs)(`div`,{className:`wishes-stat`,children:[(0,P.jsx)(`span`,{className:`wishes-stat-icon`,children:`✧`}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`strong`,{children:x.length}),(0,P.jsx)(`small`,{children:`Conseguidos`})]})]})]})]}),(0,P.jsxs)(`div`,{className:`wishes-hero-illustration`,children:[(0,P.jsx)(`div`,{className:`wishes-gift`,children:(0,P.jsx)(`span`,{children:`🎁`})}),(0,P.jsx)(`span`,{className:`wishes-gift-sparkle sparkle-one`,children:`✦`}),(0,P.jsx)(`span`,{className:`wishes-gift-sparkle sparkle-two`,children:`✧`}),(0,P.jsx)(`span`,{className:`wishes-gift-sparkle sparkle-three`,children:`♡`})]})]}),(0,P.jsxs)(`section`,{className:`wishes-form-panel`,children:[(0,P.jsxs)(`div`,{className:`wishes-section-heading`,children:[(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`span`,{className:`wishes-kicker`,children:`SAVE YOUR LITTLE DREAMS`}),(0,P.jsx)(`h2`,{children:f?`Editar deseo ✎`:`Un nuevo deseo ♡`}),(0,P.jsx)(`p`,{children:`Guarda aquí eso que llevas tiempo queriendo.`})]}),(0,P.jsx)(`span`,{className:`wishes-heading-decoration`,children:`🎀`})]}),(0,P.jsxs)(`form`,{id:`wish-form`,className:`wish-form`,onSubmit:h,children:[(0,P.jsxs)(`div`,{className:`wish-form-grid`,children:[(0,P.jsxs)(`label`,{className:`wish-field wish-field-wide`,children:[(0,P.jsxs)(`span`,{children:[`¿Qué te gustaría tener? `,(0,P.jsx)(`b`,{children:`*`})]}),(0,P.jsx)(`input`,{value:n,onChange:e=>r(e.target.value),placeholder:`Ej. Una cámara digital...`,required:!0})]}),(0,P.jsxs)(`label`,{className:`wish-field`,children:[(0,P.jsx)(`span`,{children:`¿De qué categoría es?`}),(0,P.jsx)(`select`,{value:i,onChange:e=>a(e.target.value),children:lr.map(e=>(0,P.jsx)(`option`,{children:e},e))})]}),(0,P.jsxs)(`label`,{className:`wish-field`,children:[(0,P.jsx)(`span`,{children:`Precio aproximado`}),(0,P.jsx)(`input`,{value:o,onChange:e=>s(e.target.value),placeholder:`Ej. 25 €`})]}),(0,P.jsxs)(`label`,{className:`wish-field wish-field-wide`,children:[(0,P.jsx)(`span`,{children:`Enlace del producto`}),(0,P.jsx)(`input`,{type:`url`,value:c,onChange:e=>l(e.target.value),placeholder:`https://...`})]}),(0,P.jsxs)(`label`,{className:`wish-field wish-field-wide`,children:[(0,P.jsx)(`span`,{children:`Notas y detalles especiales`}),(0,P.jsx)(`textarea`,{value:u,onChange:e=>d(e.target.value),placeholder:`Color, modelo, tamaño, por qué te gusta...`,rows:3})]})]}),(0,P.jsxs)(`div`,{className:`wish-form-footer`,children:[(0,P.jsx)(`span`,{className:`wish-required-note`,children:`* Campo obligatorio`}),(0,P.jsxs)(`div`,{className:`wish-actions`,children:[f&&(0,P.jsx)(`button`,{className:`wish-cancel`,type:`button`,onClick:m,children:`Cancelar`}),(0,P.jsx)(`button`,{className:`wish-submit`,type:`submit`,children:f?`Guardar cambios ✓`:`＋ Añadir a mis deseos`})]})]})]})]}),(0,P.jsxs)(`section`,{className:`wishes-list-section`,children:[(0,P.jsxs)(`div`,{className:`wishes-section-heading`,children:[(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`span`,{className:`wishes-kicker`,children:`THINGS I DREAM ABOUT`}),(0,P.jsxs)(`h2`,{children:[`Por conseguir `,(0,P.jsx)(`span`,{children:`♡`})]}),(0,P.jsx)(`p`,{children:`Todo eso que algún día puede hacerse realidad.`})]}),(0,P.jsxs)(`span`,{className:`wishes-count`,children:[b.length,` deseos`]})]}),b.length===0?(0,P.jsxs)(`div`,{className:`wishes-empty wishes-empty-pink`,children:[(0,P.jsx)(`span`,{children:`🌷`}),(0,P.jsx)(`h3`,{children:`Tu lista está esperando nuevas ilusiones`}),(0,P.jsx)(`p`,{children:`Cuando encuentres algo que te encante, guárdalo aquí.`})]}):(0,P.jsx)(`div`,{className:`wish-list`,children:b.map((e,t)=>(0,P.jsxs)(`article`,{className:`wish-card wish-card-color-${t%5}`,children:[(0,P.jsxs)(`div`,{className:`wish-card-top`,children:[(0,P.jsx)(`span`,{className:`wish-card-emoji`,children:ur[e.category]??`🎀`}),(0,P.jsx)(`span`,{className:`wish-tag`,children:e.category}),(0,P.jsx)(`span`,{className:`wish-heart`,children:`♡`})]}),(0,P.jsxs)(`div`,{className:`wish-card-content`,children:[(0,P.jsx)(`h3`,{children:e.name}),e.price&&(0,P.jsxs)(`p`,{className:`wish-detail`,children:[`♡ `,e.price]}),e.note&&(0,P.jsx)(`p`,{className:`wish-note`,children:e.note}),e.link&&(0,P.jsxs)(`a`,{className:`wish-link`,href:e.link,target:`_blank`,rel:`noreferrer`,children:[`Ver enlace `,(0,P.jsx)(`span`,{children:`↗`})]})]}),(0,P.jsxs)(`div`,{className:`wish-card-footer`,children:[(0,P.jsx)(`button`,{className:`wish-edit`,type:`button`,onClick:()=>g(e),children:`✎ Editar`}),(0,P.jsx)(`button`,{className:`wish-received`,type:`button`,onClick:()=>v(e.id),children:`✓ Conseguido`}),(0,P.jsx)(`button`,{className:`wish-delete`,type:`button`,onClick:()=>y(e.id),"aria-label":`Eliminar ${e.name}`,children:`×`})]})]},e.id))})]}),(0,P.jsxs)(`section`,{className:`wishes-list-section wishes-received-section`,children:[(0,P.jsxs)(`div`,{className:`wishes-section-heading`,children:[(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`span`,{className:`wishes-kicker`,children:`LITTLE HAPPY MOMENTS`}),(0,P.jsxs)(`h2`,{children:[`Deseos conseguidos `,(0,P.jsx)(`span`,{children:`✧`})]}),(0,P.jsx)(`p`,{children:`Un rinconcito para recordar todas esas ilusiones cumplidas.`})]}),(0,P.jsxs)(`span`,{className:`wishes-count wishes-count-green`,children:[x.length,` conseguidos`]})]}),x.length===0?(0,P.jsxs)(`div`,{className:`wishes-empty wishes-empty-green`,children:[(0,P.jsx)(`span`,{children:`🧸`}),(0,P.jsx)(`h3`,{children:`¡Aquí guardaremos tus alegrías!`}),(0,P.jsx)(`p`,{children:`Cuando consigas uno de tus deseos, aparecerá en esta sección.`})]}):(0,P.jsx)(`div`,{className:`wish-list`,children:x.map(e=>(0,P.jsxs)(`article`,{className:`wish-card wish-card-received`,children:[(0,P.jsxs)(`div`,{className:`wish-card-top`,children:[(0,P.jsx)(`span`,{className:`wish-card-emoji`,children:`🎉`}),(0,P.jsx)(`span`,{className:`wish-tag wish-tag-received`,children:`Conseguido ♡`}),(0,P.jsx)(`span`,{className:`wish-heart`,children:`✧`})]}),(0,P.jsxs)(`div`,{className:`wish-card-content`,children:[(0,P.jsx)(`h3`,{children:e.name}),(0,P.jsx)(`p`,{className:`wish-detail`,children:e.category}),e.price&&(0,P.jsxs)(`p`,{className:`wish-detail`,children:[`♡ `,e.price]}),e.note&&(0,P.jsx)(`p`,{className:`wish-note`,children:e.note}),e.link&&(0,P.jsxs)(`a`,{className:`wish-link`,href:e.link,target:`_blank`,rel:`noreferrer`,children:[`Ver enlace `,(0,P.jsx)(`span`,{children:`↗`})]})]}),(0,P.jsxs)(`div`,{className:`wish-card-footer`,children:[(0,P.jsx)(`button`,{className:`wish-edit`,type:`button`,onClick:()=>g(e),children:`✎ Editar`}),(0,P.jsx)(`button`,{className:`wish-received wish-pending`,type:`button`,onClick:()=>v(e.id),children:`↶ Volver a pendientes`}),(0,P.jsx)(`button`,{className:`wish-delete`,type:`button`,onClick:()=>y(e.id),"aria-label":`Eliminar ${e.name}`,children:`×`})]})]},e.id))})]}),(0,P.jsxs)(`div`,{className:`wishes-bottom-note`,children:[(0,P.jsx)(`span`,{children:`♡`}),`Una colección de pequeñas ilusiones que hacen la vida más bonita.`,(0,P.jsx)(`span`,{children:`♡`})]}),(0,P.jsx)(`style`,{children:`
        .wishes-page {
          display: grid;
          gap: 28px;
          padding-bottom: 24px;
          color: var(--text-main, #453b45);
        }

        .wishes-hero {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          min-height: 255px;
          padding: 38px 42px;
          overflow: hidden;
          border: 1px solid #f0dce8;
          border-radius: 28px;
          background:
            radial-gradient(circle at 88% 20%, #ffffffa8 0 8%, transparent 8.5%),
            linear-gradient(115deg, #fce5ee 0%, #f8e7f4 48%, #e9e6fb 100%);
          box-sizing: border-box;
        }

        .wishes-hero-content {
          position: relative;
          z-index: 1;
          max-width: 570px;
        }

        .wishes-kicker {
          display: inline-block;
          color: #a4779a;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .wishes-hero h2 {
          margin: 12px 0 10px;
          color: #554254;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(30px, 4vw, 43px);
          font-weight: 600;
          line-height: 1.15;
        }

        .wishes-hero h2 span {
          color: #c47ca8;
          font-style: italic;
        }

        .wishes-hero-content > p {
          max-width: 430px;
          margin: 0;
          color: #806e80;
          font-size: 14px;
          line-height: 1.7;
        }

        .wishes-hero-stats {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-top: 25px;
        }

        .wishes-stat {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .wishes-stat-icon {
          display: grid;
          width: 37px;
          height: 37px;
          place-items: center;
          border-radius: 13px;
          background: #ffffffa8;
          color: #b477a0;
          font-size: 21px;
        }

        .wishes-stat strong,
        .wishes-stat small {
          display: block;
        }

        .wishes-stat strong {
          color: #59465a;
          font-size: 19px;
        }

        .wishes-stat small {
          margin-top: 2px;
          color: #8b7789;
          font-size: 11px;
        }

        .wishes-stat-divider {
          width: 1px;
          height: 32px;
          background: #d9bfd4;
        }

        .wishes-hero-illustration {
          position: relative;
          display: grid;
          width: 180px;
          height: 180px;
          flex: 0 0 180px;
          place-items: center;
          margin-right: 22px;
          border-radius: 50%;
          background: #ffffff70;
        }

        .wishes-gift {
          display: grid;
          width: 120px;
          height: 120px;
          place-items: center;
          border-radius: 35px;
          background: linear-gradient(145deg, #fff9fc, #f7d9e9);
          box-shadow: 0 14px 35px #b984a633;
          transform: rotate(-7deg);
        }

        .wishes-gift span {
          font-size: 65px;
          transform: rotate(7deg);
        }

        .wishes-gift-sparkle {
          position: absolute;
          color: #b77aa6;
          font-size: 24px;
        }

        .sparkle-one {
          top: 12px;
          right: 22px;
        }

        .sparkle-two {
          bottom: 18px;
          left: 12px;
        }

        .sparkle-three {
          top: 55px;
          left: 0;
        }

        .wishes-hero-decoration {
          position: absolute;
          color: #ffffffa8;
          pointer-events: none;
        }

        .wishes-decoration-one {
          top: 12px;
          left: 49%;
          font-size: 40px;
        }

        .wishes-decoration-two {
          right: 30%;
          bottom: 12px;
          font-size: 32px;
        }

        .wishes-decoration-three {
          top: 22px;
          right: 12px;
          font-size: 30px;
        }

        .wishes-form-panel {
          padding: 27px;
          border: 1px solid #eee3eb;
          border-radius: 24px;
          background: linear-gradient(135deg, #fff 0%, #fffafd 100%);
          box-shadow: 0 7px 25px #75536a0a;
        }

        .wishes-section-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          margin-bottom: 20px;
        }

        .wishes-section-heading h2 {
          margin: 7px 0 5px;
          color: var(--text-main, #453b45);
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 25px;
          font-weight: 600;
        }

        .wishes-section-heading h2 span {
          color: #c47ca8;
        }

        .wishes-section-heading p {
          margin: 0;
          color: var(--text-muted, #8b818b);
          font-size: 13px;
          line-height: 1.5;
        }

        .wishes-heading-decoration {
          display: grid;
          width: 48px;
          height: 48px;
          flex: 0 0 48px;
          place-items: center;
          border-radius: 17px;
          background: #fcecf3;
          font-size: 24px;
        }

        .wish-form {
          display: grid;
          gap: 17px;
        }

        .wish-form-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }

        .wish-field {
          display: grid;
          gap: 8px;
          min-width: 0;
        }

        .wish-field-wide {
          grid-column: 1 / -1;
        }

        .wish-field > span {
          color: #675867;
          font-size: 12px;
          font-weight: 700;
        }

        .wish-field > span b {
          color: #d27da6;
        }

        .wish-field input,
        .wish-field select,
        .wish-field textarea {
          width: 100%;
          box-sizing: border-box;
          padding: 12px 14px;
          border: 1px solid #eadfe8;
          border-radius: 13px;
          outline: none;
          background: #fffafd;
          color: var(--text-main, #453b45);
          font: inherit;
          font-size: 13px;
          transition: border-color .2s, box-shadow .2s, background .2s;
        }

        .wish-field input:focus,
        .wish-field select:focus,
        .wish-field textarea:focus {
          border-color: #ce9cbd;
          background: white;
          box-shadow: 0 0 0 3px #f6e8f1;
        }

        .wish-field input::placeholder,
        .wish-field textarea::placeholder {
          color: #b3a6b1;
        }

        .wish-field textarea {
          resize: vertical;
          min-height: 85px;
        }

        .wish-form-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
        }

        .wish-required-note {
          color: #a99aa8;
          font-size: 11px;
        }

        .wish-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
        }

        .wish-submit,
        .wish-cancel {
          padding: 11px 17px;
          border: 0;
          border-radius: 12px;
          cursor: pointer;
          font: inherit;
          font-size: 12px;
          font-weight: 700;
          transition: transform .2s, box-shadow .2s;
        }

        .wish-submit {
          background: linear-gradient(110deg, #d99cbd, #b99ed8);
          color: white;
          box-shadow: 0 5px 13px #bd91b533;
        }

        .wish-submit:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 17px #bd91b544;
        }

        .wish-cancel {
          background: #f4edf2;
          color: #806e80;
        }

        .wishes-list-section {
          padding: 26px;
          border: 1px solid #eee3eb;
          border-radius: 24px;
          background: #fff;
        }

        .wishes-count {
          flex: 0 0 auto;
          padding: 8px 13px;
          border-radius: 30px;
          background: #f9eaf2;
          color: #a56f91;
          font-size: 11px;
          font-weight: 700;
        }

        .wishes-count-green {
          background: #eaf3e9;
          color: #759477;
        }

        .wish-list {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 15px;
        }

        .wish-card {
          min-width: 0;
          padding: 18px;
          border: 1px solid transparent;
          border-radius: 19px;
          transition: transform .2s, box-shadow .2s;
        }

        .wish-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 9px 22px #71516b12;
        }

        .wish-card-color-0 {
          border-color: #f0dce8;
          background: linear-gradient(140deg, #fff7fb, #fcebf3);
        }

        .wish-card-color-1 {
          border-color: #e6dff3;
          background: linear-gradient(140deg, #fbf8ff, #f0eafb);
        }

        .wish-card-color-2 {
          border-color: #e2eadf;
          background: linear-gradient(140deg, #fbfff9, #edf5e9);
        }

        .wish-card-color-3 {
          border-color: #f1e4d8;
          background: linear-gradient(140deg, #fffaf5, #f9eee2);
        }

        .wish-card-color-4 {
          border-color: #dce9f1;
          background: linear-gradient(140deg, #f7fcff, #eaf4fa);
        }

        .wish-card-top {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .wish-card-emoji {
          display: grid;
          width: 37px;
          height: 37px;
          flex: 0 0 37px;
          place-items: center;
          border-radius: 13px;
          background: #ffffffb8;
          font-size: 20px;
        }

        .wish-tag {
          padding: 6px 10px;
          border-radius: 20px;
          background: #ffffffbd;
          color: #8e7187;
          font-size: 10px;
          font-weight: 700;
        }

        .wish-heart {
          margin-left: auto;
          color: #c58bad;
          font-size: 21px;
        }

        .wish-card-content {
          padding: 12px 0 14px;
        }

        .wish-card h3 {
          margin: 0 0 8px;
          color: #594958;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 19px;
          font-weight: 600;
          overflow-wrap: anywhere;
        }

        .wish-detail {
          margin: 0 0 7px;
          color: #8a7889;
          font-size: 12px;
        }

        .wish-note {
          margin: 8px 0;
          color: #827583;
          font-size: 12px;
          line-height: 1.6;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }

        .wish-link {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          margin-top: 5px;
          color: #a46e99;
          font-size: 12px;
          font-weight: 700;
          text-decoration: none;
        }

        .wish-link:hover {
          text-decoration: underline;
        }

        .wish-card-footer {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          padding-top: 12px;
          border-top: 1px solid #ffffffb8;
        }

        .wish-edit,
        .wish-received,
        .wish-delete {
          padding: 5px 0;
          border: 0;
          background: transparent;
          cursor: pointer;
          font: inherit;
          font-size: 11px;
          font-weight: 700;
        }

        .wish-edit {
          color: #987194;
        }

        .wish-received {
          color: #729478;
        }

        .wish-delete {
          display: grid;
          width: 25px;
          height: 25px;
          place-items: center;
          margin-left: auto;
          border-radius: 9px;
          color: #b58b9c;
          font-size: 19px;
        }

        .wish-delete:hover {
          background: #ffffffb8;
          color: #b65f7e;
        }

        .wishes-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 30px 16px;
          border: 1px dashed #eadce7;
          border-radius: 19px;
          text-align: center;
        }

        .wishes-empty-pink {
          background: #fff9fc;
        }

        .wishes-empty-green {
          border-color: #dce9d8;
          background: #f9fcf7;
        }

        .wishes-empty > span {
          margin-bottom: 10px;
          font-size: 35px;
        }

        .wishes-empty h3 {
          margin: 0 0 7px;
          color: #665568;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 18px;
        }

        .wishes-empty p {
          margin: 0;
          color: #9a8c99;
          font-size: 12px;
          line-height: 1.6;
        }

        .wish-card-received {
          border-color: #dce9d8;
          background: linear-gradient(140deg, #fbfff9, #edf5e9);
        }

        .wish-card-received .wish-card-content {
          opacity: .88;
        }

        .wish-tag-received {
          color: #729478;
        }

        .wish-pending {
          color: #9a83ae;
        }

        .wishes-bottom-note {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 12px;
          color: #a18a9e;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 13px;
          font-style: italic;
          text-align: center;
        }

        .wishes-bottom-note span {
          color: #d49ab9;
          font-size: 17px;
        }

        @media (max-width: 700px) {
          .wishes-hero {
            min-height: auto;
            padding: 28px 23px;
          }

          .wishes-hero-illustration {
            width: 105px;
            height: 105px;
            flex-basis: 105px;
            margin-right: 0;
          }

          .wishes-gift {
            width: 75px;
            height: 75px;
            border-radius: 24px;
          }

          .wishes-gift span {
            font-size: 43px;
          }

          .wishes-hero h2 {
            font-size: 30px;
          }

          .wishes-form-panel,
          .wishes-list-section {
            padding: 21px;
          }

          .wish-list {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 480px) {
          .wishes-hero {
            padding: 25px 19px;
          }

          .wishes-hero-illustration {
            display: none;
          }

          .wishes-hero-content > p {
            font-size: 13px;
          }

          .wish-form-grid {
            grid-template-columns: 1fr;
          }

          .wish-field-wide {
            grid-column: auto;
          }

          .wishes-section-heading {
            align-items: flex-start;
          }

          .wishes-section-heading h2 {
            font-size: 22px;
          }

          .wishes-count {
            padding: 7px 9px;
            font-size: 10px;
          }

          .wish-form-footer {
            align-items: flex-start;
            flex-direction: column;
          }

          .wish-form-footer .wish-actions {
            width: 100%;
          }

          .wish-submit {
            flex: 1;
          }
        }
      `})]})}var mr=`my-life-hub-entertainment`,hr=[`Canción`,`Artista`,`Playlist`,`Álbum`,`Película`,`Serie`,`Inspiración`],gr={Canción:{emoji:`🎵`,color:`pink`},Artista:{emoji:`🎤`,color:`peach`},Playlist:{emoji:`🎧`,color:`lavender`},Álbum:{emoji:`💿`,color:`blue`},Película:{emoji:`🎬`,color:`cream`},Serie:{emoji:`🍿`,color:`sage`},Inspiración:{emoji:`✨`,color:`rose`}},_r={title:``,category:`Canción`,detail:``};function vr(){try{let e=localStorage.getItem(mr);return e?JSON.parse(e):[]}catch{return[]}}function yr(){let[e,t]=(0,_.useState)(vr),[n,r]=(0,_.useState)(_r),[i,a]=(0,_.useState)(`Todos`);(0,_.useEffect)(()=>{try{localStorage.setItem(mr,JSON.stringify(e))}catch{}},[e]);function o(e){if(e.preventDefault(),!n.title.trim())return;let i={id:crypto.randomUUID(),title:n.title.trim(),category:n.category,detail:n.detail.trim(),favorite:!1,status:`Pendiente`};t(e=>[i,...e]),r(_r)}function s(e){t(t=>t.map(t=>t.id===e?{...t,favorite:!t.favorite}:t))}function c(e){t(t=>t.filter(t=>t.id!==e))}function l(e,n){t(t=>t.map(t=>t.id===e?{...t,status:n}:t))}let u=i===`Todos`?e:i===`Favoritos`?e.filter(e=>e.favorite):e.filter(e=>e.category===i),d=e.filter(e=>[`Canción`,`Artista`,`Playlist`,`Álbum`].includes(e.category)).length,f=e.filter(e=>[`Película`,`Serie`].includes(e.category)).length,p=e.filter(e=>e.category===`Inspiración`).length,m=e.filter(e=>e.favorite).length;return(0,P.jsxs)(`div`,{className:`entertainment-page`,children:[(0,P.jsxs)(`section`,{className:`entertainment-hero`,children:[(0,P.jsx)(`div`,{className:`entertainment-hero-decoration decoration-a`,children:`✧`}),(0,P.jsx)(`div`,{className:`entertainment-hero-decoration decoration-b`,children:`♫`}),(0,P.jsx)(`div`,{className:`entertainment-hero-decoration decoration-c`,children:`♡`}),(0,P.jsxs)(`div`,{className:`entertainment-hero-content`,children:[(0,P.jsx)(`span`,{className:`entertainment-kicker`,children:`MY OWN LITTLE UNIVERSE ✨`}),(0,P.jsxs)(`h2`,{children:[`Mi mundo de `,(0,P.jsx)(`span`,{children:`entretenimiento`})]}),(0,P.jsx)(`p`,{children:`Música que me acompaña, historias que me encantan y pequeñas inspiraciones que quiero guardar.`}),(0,P.jsxs)(`div`,{className:`entertainment-hero-note`,children:[(0,P.jsx)(`span`,{children:`♡`}),` A collection of things I love`]})]}),(0,P.jsxs)(`div`,{className:`entertainment-hero-art`,children:[(0,P.jsx)(`div`,{className:`entertainment-art-circle`,children:(0,P.jsx)(`span`,{children:`🎧`})}),(0,P.jsx)(`span`,{className:`art-star art-star-one`,children:`✦`}),(0,P.jsx)(`span`,{className:`art-star art-star-two`,children:`✧`}),(0,P.jsx)(`span`,{className:`art-star art-star-three`,children:`♫`})]})]}),(0,P.jsxs)(`section`,{className:`entertainment-stats`,children:[(0,P.jsxs)(`article`,{className:`entertainment-stat stat-pink`,children:[(0,P.jsx)(`span`,{className:`entertainment-stat-icon`,children:`🎵`}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`strong`,{children:d}),(0,P.jsx)(`p`,{children:`Mi música`}),(0,P.jsx)(`small`,{children:`Canciones y artistas`})]})]}),(0,P.jsxs)(`article`,{className:`entertainment-stat stat-peach`,children:[(0,P.jsx)(`span`,{className:`entertainment-stat-icon`,children:`🎬`}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`strong`,{children:f}),(0,P.jsx)(`p`,{children:`Para ver`}),(0,P.jsx)(`small`,{children:`Películas y series`})]})]}),(0,P.jsxs)(`article`,{className:`entertainment-stat stat-lavender`,children:[(0,P.jsx)(`span`,{className:`entertainment-stat-icon`,children:`✨`}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`strong`,{children:p}),(0,P.jsx)(`p`,{children:`Inspiración`}),(0,P.jsx)(`small`,{children:`Ideas que me gustan`})]})]}),(0,P.jsxs)(`article`,{className:`entertainment-stat stat-sage`,children:[(0,P.jsx)(`span`,{className:`entertainment-stat-icon`,children:`♡`}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`strong`,{children:m}),(0,P.jsx)(`p`,{children:`Favoritos`}),(0,P.jsx)(`small`,{children:`Mis imprescindibles`})]})]})]}),(0,P.jsxs)(`section`,{className:`entertainment-form-panel`,children:[(0,P.jsxs)(`div`,{className:`entertainment-section-heading`,children:[(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`span`,{className:`entertainment-kicker`,children:`SAVE SOMETHING SPECIAL`}),(0,P.jsx)(`h2`,{children:`Guardar algo nuevo ♡`}),(0,P.jsx)(`p`,{children:`Añade a tu colección cualquier cosa que quieras recordar.`})]}),(0,P.jsx)(`span`,{className:`entertainment-heading-icon`,children:`🎀`})]}),(0,P.jsxs)(`form`,{className:`entertainment-form`,onSubmit:o,children:[(0,P.jsxs)(`div`,{className:`entertainment-form-grid`,children:[(0,P.jsxs)(`label`,{className:`entertainment-field field-wide`,children:[(0,P.jsxs)(`span`,{children:[`Nombre `,(0,P.jsx)(`b`,{children:`*`})]}),(0,P.jsx)(`input`,{value:n.title,onChange:e=>r({...n,title:e.target.value}),placeholder:`Una canción, película, artista...`,required:!0})]}),(0,P.jsxs)(`label`,{className:`entertainment-field`,children:[(0,P.jsx)(`span`,{children:`Categoría`}),(0,P.jsx)(`select`,{value:n.category,onChange:e=>r({...n,category:e.target.value}),children:hr.map(e=>(0,P.jsx)(`option`,{value:e,children:e},e))})]}),(0,P.jsxs)(`label`,{className:`entertainment-field field-wide`,children:[(0,P.jsx)(`span`,{children:`Notas personales`}),(0,P.jsx)(`textarea`,{value:n.detail,onChange:e=>r({...n,detail:e.target.value}),placeholder:`¿Por qué te gusta? ¿Qué quieres recordar?`,rows:3})]})]}),(0,P.jsxs)(`div`,{className:`entertainment-form-footer`,children:[(0,P.jsx)(`span`,{children:`* Campo obligatorio`}),(0,P.jsx)(`button`,{type:`submit`,className:`entertainment-submit`,children:`＋ Guardar en mi universo`})]})]})]}),(0,P.jsxs)(`section`,{className:`entertainment-collection`,children:[(0,P.jsxs)(`div`,{className:`entertainment-section-heading`,children:[(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`span`,{className:`entertainment-kicker`,children:`A LITTLE BIT OF EVERYTHING`}),(0,P.jsxs)(`h2`,{children:[`Mi colección `,(0,P.jsx)(`span`,{children:`♡`})]}),(0,P.jsx)(`p`,{children:`Todo lo que forma parte de mi pequeño universo.`})]}),(0,P.jsxs)(`span`,{className:`entertainment-total`,children:[e.length,` guardados`]})]}),(0,P.jsx)(`div`,{className:`entertainment-filters`,children:[`Todos`,...hr,`Favoritos`].map(e=>(0,P.jsx)(`button`,{type:`button`,className:`entertainment-filter ${i===e?`active`:``}`,onClick:()=>a(e),children:e===`Todos`?`✿ Todos`:e===`Favoritos`?`♥ Favoritos`:`${gr[e]?.emoji??`♡`} ${e}`},e))}),u.length===0?(0,P.jsxs)(`div`,{className:`entertainment-empty`,children:[(0,P.jsx)(`span`,{children:i===`Favoritos`?`♡`:`🌷`}),(0,P.jsx)(`h3`,{children:i===`Favoritos`?`Todavía no tienes favoritos`:`Este rincón está esperando tus gustos`}),(0,P.jsx)(`p`,{children:i===`Favoritos`?`Marca con un corazón las cosas que más te gusten.`:`Añade canciones, películas, artistas e inspiraciones para llenar tu colección.`})]}):(0,P.jsx)(`div`,{className:`entertainment-grid`,children:u.map(e=>{let t=gr[e.category]??{emoji:`✨`,color:`lavender`};return(0,P.jsxs)(`article`,{className:`entertainment-card card-${t.color}`,children:[(0,P.jsxs)(`div`,{className:`entertainment-card-top`,children:[(0,P.jsx)(`span`,{className:`entertainment-card-icon`,children:t.emoji}),(0,P.jsx)(`span`,{className:`entertainment-card-category`,children:e.category}),(0,P.jsx)(`button`,{type:`button`,className:`entertainment-favorite ${e.favorite?`is-favorite`:``}`,onClick:()=>s(e.id),"aria-label":e.favorite?`Quitar de favoritos`:`Añadir a favoritos`,children:e.favorite?`♥`:`♡`})]}),(0,P.jsxs)(`div`,{className:`entertainment-card-content`,children:[(0,P.jsx)(`h3`,{children:e.title}),e.detail&&(0,P.jsx)(`p`,{className:`entertainment-card-detail`,children:e.detail}),(e.category===`Película`||e.category===`Serie`)&&(0,P.jsxs)(`label`,{className:`entertainment-status`,children:[(0,P.jsx)(`span`,{children:`Mi progreso`}),(0,P.jsxs)(`select`,{value:e.status,onChange:t=>l(e.id,t.target.value),children:[(0,P.jsx)(`option`,{children:`Pendiente`}),(0,P.jsx)(`option`,{children:`Viendo`}),(0,P.jsx)(`option`,{children:`Terminada`})]})]})]}),(0,P.jsxs)(`div`,{className:`entertainment-card-footer`,children:[(0,P.jsx)(`span`,{className:`entertainment-card-caption`,children:e.favorite?`♥ Uno de mis favoritos`:`♡ En mi colección`}),(0,P.jsx)(`button`,{type:`button`,className:`entertainment-delete`,onClick:()=>c(e.id),"aria-label":`Eliminar ${e.title}`,children:`Eliminar ×`})]})]},e.id)})})]}),(0,P.jsxs)(`div`,{className:`entertainment-bottom-note`,children:[(0,P.jsx)(`span`,{children:`✧`}),`My life, my soundtrack, my little universe.`,(0,P.jsx)(`span`,{children:`♡`})]}),(0,P.jsx)(`style`,{children:`
        .entertainment-page {
          display: grid;
          gap: 27px;
          padding-bottom: 24px;
          color: var(--text-main, #453b45);
        }

        .entertainment-hero {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          min-height: 255px;
          padding: 38px 42px;
          overflow: hidden;
          border: 1px solid #e5dff0;
          border-radius: 28px;
          background:
            radial-gradient(circle at 10% 90%, #ffffff80 0 8%, transparent 8.5%),
            linear-gradient(115deg, #eee8fb 0%, #f7e7f2 52%, #e5effb 100%);
          box-sizing: border-box;
        }

        .entertainment-hero-content {
          position: relative;
          z-index: 1;
          max-width: 560px;
        }

        .entertainment-kicker {
          display: inline-block;
          color: #9679a4;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .entertainment-hero h2 {
          margin: 12px 0 10px;
          color: #51445c;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(30px, 4vw, 42px);
          font-weight: 600;
          line-height: 1.15;
        }

        .entertainment-hero h2 span {
          color: #a47eb9;
          font-style: italic;
        }

        .entertainment-hero-content > p {
          max-width: 440px;
          margin: 0;
          color: #7e7188;
          font-size: 14px;
          line-height: 1.7;
        }

        .entertainment-hero-note {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 21px;
          padding: 8px 13px;
          border: 1px solid #ffffffa8;
          border-radius: 30px;
          background: #ffffff85;
          color: #907a9a;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 12px;
          font-style: italic;
        }

        .entertainment-hero-note span {
          color: #c48aaf;
          font-size: 17px;
        }

        .entertainment-hero-art {
          position: relative;
          display: grid;
          width: 175px;
          height: 175px;
          flex: 0 0 175px;
          place-items: center;
          margin-right: 24px;
          border: 1px solid #ffffffa8;
          border-radius: 50%;
          background: #ffffff70;
        }

        .entertainment-art-circle {
          display: grid;
          width: 120px;
          height: 120px;
          place-items: center;
          border-radius: 38px;
          background: linear-gradient(145deg, #fff, #e9dff5);
          box-shadow: 0 13px 30px #82719c25;
          transform: rotate(-8deg);
        }

        .entertainment-art-circle span {
          font-size: 65px;
          transform: rotate(8deg);
        }

        .art-star {
          position: absolute;
          color: #a78ab8;
          font-size: 24px;
        }

        .art-star-one {
          top: 7px;
          right: 17px;
        }

        .art-star-two {
          bottom: 13px;
          left: 12px;
        }

        .art-star-three {
          top: 52px;
          left: -4px;
        }

        .entertainment-hero-decoration {
          position: absolute;
          color: #ffffffa8;
          pointer-events: none;
        }

        .decoration-a {
          top: 13px;
          left: 52%;
          font-size: 37px;
        }

        .decoration-b {
          right: 31%;
          bottom: 10px;
          font-size: 38px;
        }

        .decoration-c {
          top: 24px;
          right: 15px;
          font-size: 30px;
        }

        .entertainment-stats {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 13px;
        }

        .entertainment-stat {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
          padding: 17px 15px;
          border: 1px solid transparent;
          border-radius: 19px;
        }

        .stat-pink {
          border-color: #f0dce8;
          background: #fff3f8;
        }

        .stat-peach {
          border-color: #f0e1d4;
          background: #fff6ed;
        }

        .stat-lavender {
          border-color: #e7def1;
          background: #f6f1fc;
        }

        .stat-sage {
          border-color: #dfe9db;
          background: #f2f8ef;
        }

        .entertainment-stat-icon {
          display: grid;
          width: 43px;
          height: 43px;
          flex: 0 0 43px;
          place-items: center;
          border-radius: 15px;
          background: #ffffffbd;
          font-size: 22px;
        }

        .entertainment-stat strong {
          display: block;
          color: #594a5b;
          font-size: 22px;
        }

        .entertainment-stat p {
          margin: 2px 0;
          color: #766576;
          font-size: 12px;
          font-weight: 700;
        }

        .entertainment-stat small {
          display: block;
          color: #a294a1;
          font-size: 10px;
        }

        .entertainment-form-panel,
        .entertainment-collection {
          padding: 26px;
          border: 1px solid #ebe3ed;
          border-radius: 24px;
          background: linear-gradient(135deg, #fff, #fdfbff);
          box-shadow: 0 7px 25px #75536a0a;
        }

        .entertainment-section-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          margin-bottom: 20px;
        }

        .entertainment-section-heading h2 {
          margin: 7px 0 5px;
          color: var(--text-main, #453b45);
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 25px;
          font-weight: 600;
        }

        .entertainment-section-heading h2 span {
          color: #b18ab9;
        }

        .entertainment-section-heading p {
          margin: 0;
          color: var(--text-muted, #8b818b);
          font-size: 13px;
          line-height: 1.5;
        }

        .entertainment-heading-icon {
          display: grid;
          width: 48px;
          height: 48px;
          flex: 0 0 48px;
          place-items: center;
          border-radius: 17px;
          background: #f2eafa;
          font-size: 24px;
        }

        .entertainment-form {
          display: grid;
          gap: 17px;
        }

        .entertainment-form-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }

        .entertainment-field {
          display: grid;
          gap: 8px;
          min-width: 0;
        }

        .field-wide {
          grid-column: 1 / -1;
        }

        .entertainment-field > span {
          color: #675867;
          font-size: 12px;
          font-weight: 700;
        }

        .entertainment-field > span b {
          color: #c47ca8;
        }

        .entertainment-field input,
        .entertainment-field select,
        .entertainment-field textarea {
          width: 100%;
          box-sizing: border-box;
          padding: 12px 14px;
          border: 1px solid #e7deea;
          border-radius: 13px;
          outline: none;
          background: #fdfaff;
          color: var(--text-main, #453b45);
          font: inherit;
          font-size: 13px;
          transition: border-color .2s, box-shadow .2s;
        }

        .entertainment-field input:focus,
        .entertainment-field select:focus,
        .entertainment-field textarea:focus {
          border-color: #bda4d2;
          background: #fff;
          box-shadow: 0 0 0 3px #f0eafa;
        }

        .entertainment-field input::placeholder,
        .entertainment-field textarea::placeholder {
          color: #b2a5b4;
        }

        .entertainment-field textarea {
          min-height: 85px;
          resize: vertical;
        }

        .entertainment-form-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
        }

        .entertainment-form-footer > span {
          color: #a99aa8;
          font-size: 11px;
        }

        .entertainment-submit {
          padding: 11px 17px;
          border: 0;
          border-radius: 12px;
          background: linear-gradient(110deg, #b99ed8, #d69bc0);
          color: white;
          cursor: pointer;
          font: inherit;
          font-size: 12px;
          font-weight: 700;
          box-shadow: 0 5px 13px #ad91c533;
          transition: transform .2s, box-shadow .2s;
        }

        .entertainment-submit:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 17px #ad91c544;
        }

        .entertainment-total {
          flex: 0 0 auto;
          padding: 8px 13px;
          border-radius: 30px;
          background: #f1eafb;
          color: #9175a7;
          font-size: 11px;
          font-weight: 700;
        }

        .entertainment-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 20px;
        }

        .entertainment-filter {
          padding: 8px 12px;
          border: 1px solid #e9e0ec;
          border-radius: 25px;
          background: #fff;
          color: #88768c;
          cursor: pointer;
          font: inherit;
          font-size: 11px;
          transition: background .2s, border-color .2s, color .2s;
        }

        .entertainment-filter:hover {
          border-color: #cbb4d9;
          background: #f8f3fc;
        }

        .entertainment-filter.active {
          border-color: #c4a8d5;
          background: #eee5f7;
          color: #765b8c;
          font-weight: 700;
        }

        .entertainment-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 15px;
        }

        .entertainment-card {
          display: flex;
          min-width: 0;
          flex-direction: column;
          padding: 17px;
          border: 1px solid transparent;
          border-radius: 19px;
          transition: transform .2s, box-shadow .2s;
        }

        .entertainment-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 9px 22px #71516b12;
        }

        .card-pink {
          border-color: #f0dce8;
          background: linear-gradient(140deg, #fff8fb, #fcebf3);
        }

        .card-peach {
          border-color: #f0e1d4;
          background: linear-gradient(140deg, #fffaf5, #faeee3);
        }

        .card-lavender {
          border-color: #e6def1;
          background: linear-gradient(140deg, #fcf9ff, #f0eafb);
        }

        .card-blue {
          border-color: #dce8f1;
          background: linear-gradient(140deg, #f8fcff, #eaf3fa);
        }

        .card-cream {
          border-color: #eee7d9;
          background: linear-gradient(140deg, #fffdf6, #f7f1df);
        }

        .card-sage {
          border-color: #dfe9db;
          background: linear-gradient(140deg, #fbfff9, #edf5e9);
        }

        .card-rose {
          border-color: #f0dce2;
          background: linear-gradient(140deg, #fff8fa, #f8e9ee);
        }

        .entertainment-card-top {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .entertainment-card-icon {
          display: grid;
          width: 39px;
          height: 39px;
          flex: 0 0 39px;
          place-items: center;
          border-radius: 14px;
          background: #ffffffbd;
          font-size: 21px;
        }

        .entertainment-card-category {
          padding: 6px 10px;
          border-radius: 20px;
          background: #ffffffbd;
          color: #88758c;
          font-size: 10px;
          font-weight: 700;
        }

        .entertainment-favorite {
          display: grid;
          width: 31px;
          height: 31px;
          flex: 0 0 31px;
          place-items: center;
          margin-left: auto;
          border: 0;
          border-radius: 11px;
          background: #ffffffa8;
          color: #bd91b1;
          cursor: pointer;
          font-size: 20px;
        }

        .entertainment-favorite.is-favorite {
          background: #fff;
          color: #d66f9b;
        }

        .entertainment-card-content {
          flex: 1;
          padding: 15px 0;
        }

        .entertainment-card-content h3 {
          margin: 0 0 8px;
          color: #574a5b;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 19px;
          font-weight: 600;
          overflow-wrap: anywhere;
        }

        .entertainment-card-detail {
          margin: 0;
          color: #887b8b;
          font-size: 12px;
          line-height: 1.6;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }

        .entertainment-status {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 13px;
          color: #827487;
          font-size: 11px;
        }

        .entertainment-status select {
          max-width: 150px;
          padding: 7px 10px;
          border: 1px solid #e6dce8;
          border-radius: 10px;
          background: #ffffffc9;
          color: #796b7e;
          font: inherit;
          font-size: 11px;
        }

        .entertainment-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 8px;
          padding-top: 12px;
          border-top: 1px solid #ffffffb8;
        }

        .entertainment-card-caption {
          color: #a18da1;
          font-size: 10px;
        }

        .entertainment-delete {
          padding: 5px 0;
          border: 0;
          background: transparent;
          color: #a8889c;
          cursor: pointer;
          font: inherit;
          font-size: 11px;
          font-weight: 700;
        }

        .entertainment-delete:hover {
          color: #bc5f83;
        }

        .entertainment-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 34px 16px;
          border: 1px dashed #e5dbea;
          border-radius: 19px;
          background: #fcfaff;
          text-align: center;
        }

        .entertainment-empty > span {
          margin-bottom: 10px;
          color: #b79ac7;
          font-size: 35px;
        }

        .entertainment-empty h3 {
          margin: 0 0 7px;
          color: #665568;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 18px;
        }

        .entertainment-empty p {
          max-width: 430px;
          margin: 0;
          color: #9a8c99;
          font-size: 12px;
          line-height: 1.6;
        }

        .entertainment-bottom-note {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 12px;
          color: #a18a9e;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 13px;
          font-style: italic;
          text-align: center;
        }

        .entertainment-bottom-note span {
          color: #b99bc9;
          font-size: 17px;
        }

        @media (max-width: 900px) {
          .entertainment-stats {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 700px) {
          .entertainment-hero {
            min-height: auto;
            padding: 28px 23px;
          }

          .entertainment-hero-art {
            width: 110px;
            height: 110px;
            flex-basis: 110px;
            margin-right: 0;
          }

          .entertainment-art-circle {
            width: 76px;
            height: 76px;
            border-radius: 25px;
          }

          .entertainment-art-circle span {
            font-size: 43px;
          }

          .entertainment-hero h2 {
            font-size: 30px;
          }

          .entertainment-form-panel,
          .entertainment-collection {
            padding: 21px;
          }

          .entertainment-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 480px) {
          .entertainment-hero {
            padding: 25px 19px;
          }

          .entertainment-hero-art {
            display: none;
          }

          .entertainment-hero-content > p {
            font-size: 13px;
          }

          .entertainment-stats {
            gap: 9px;
          }

          .entertainment-stat {
            gap: 8px;
            padding: 12px 10px;
          }

          .entertainment-stat-icon {
            width: 35px;
            height: 35px;
            flex-basis: 35px;
            border-radius: 12px;
            font-size: 18px;
          }

          .entertainment-stat strong {
            font-size: 19px;
          }

          .entertainment-stat small {
            font-size: 9px;
          }

          .entertainment-form-grid {
            grid-template-columns: 1fr;
          }

          .field-wide {
            grid-column: auto;
          }

          .entertainment-section-heading {
            align-items: flex-start;
          }

          .entertainment-section-heading h2 {
            font-size: 22px;
          }

          .entertainment-form-footer {
            align-items: flex-start;
            flex-direction: column;
          }

          .entertainment-submit {
            width: 100%;
          }

          .entertainment-total {
            padding: 7px 9px;
            font-size: 10px;
          }
        }
      `})]})}var br=`my-life-hub-organization`,xr=[`Viaje`,`Proyecto`,`Cita`],Sr={title:``,category:`Proyecto`,date:``,description:``};function Cr(){try{let e=localStorage.getItem(br);return e?JSON.parse(e):[]}catch{return[]}}function wr(){let[e,t]=(0,_.useState)(Cr),[n,r]=(0,_.useState)(Sr),[i,a]=(0,_.useState)(`Todos`);(0,_.useEffect)(()=>{localStorage.setItem(br,JSON.stringify(e))},[e]);function o(e){if(e.preventDefault(),!n.title.trim())return;let i={id:crypto.randomUUID(),title:n.title.trim(),category:n.category,date:n.date,description:n.description.trim(),done:!1};t(e=>[i,...e]),r(Sr)}function s(e){t(t=>t.map(t=>t.id===e?{...t,done:!t.done}:t))}function c(e){t(t=>t.filter(t=>t.id!==e))}let l=i===`Todos`?e:e.filter(e=>e.category===i),u=e.filter(e=>e.category===`Viaje`).length,d=e.filter(e=>e.category===`Proyecto`).length,f=e.filter(e=>e.category===`Cita`).length,p=e.filter(e=>e.done).length;function m(e){return e?new Date(`${e}T12:00:00`).toLocaleDateString(`es-ES`,{day:`numeric`,month:`long`,year:`numeric`}):`Sin fecha`}function h(e){return e===`Viaje`?`✈️`:e===`Proyecto`?`📋`:`🗓️`}return(0,P.jsxs)(`div`,{className:`org-page`,children:[(0,P.jsx)(`style`,{children:`
        .org-page {
          display: flex;
          flex-direction: column;
          gap: 28px;
          width: 100%;
          color: var(--text-main, #51465b);
        }

        .org-page * {
          box-sizing: border-box;
        }

        .org-hero {
          position: relative;
          overflow: hidden;
          padding: 30px;
          border-radius: 28px;
          background: linear-gradient(125deg, #e5e9ff 0%, #f4e5ff 48%, #ffe8ed 100%);
          border: 1px solid rgba(255,255,255,.8);
          box-shadow: 0 10px 30px rgba(119, 102, 157, .08);
        }

        .org-hero::after {
          content: '✦';
          position: absolute;
          right: 35px;
          top: 12px;
          font-size: 100px;
          color: rgba(255,255,255,.65);
          transform: rotate(15deg);
          pointer-events: none;
        }

        .org-eyebrow {
          margin: 0 0 9px;
          color: #8170a5;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .org-hero h2 {
          margin: 0;
          color: #514665;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(27px, 4vw, 38px);
          font-weight: 600;
        }

        .org-hero > p:last-of-type {
          max-width: 480px;
          margin: 10px 0 0;
          color: #776b88;
          font-size: 14px;
          line-height: 1.7;
        }

        .org-hero-decoration {
          position: absolute;
          right: 35px;
          bottom: 22px;
          font-size: 30px;
          transform: rotate(-12deg);
        }

        .org-stats {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
        }

        .org-stat {
          display: flex;
          align-items: center;
          gap: 13px;
          min-width: 0;
          padding: 18px 15px;
          border: 1px solid rgba(255,255,255,.9);
          border-radius: 21px;
          background: #fff;
          box-shadow: 0 6px 20px rgba(80, 65, 100, .05);
        }

        .org-stat-icon {
          display: grid;
          flex-shrink: 0;
          width: 43px;
          height: 43px;
          place-items: center;
          border-radius: 15px;
          background: #f0eaff;
          font-size: 20px;
        }

        .org-stat:nth-child(2) .org-stat-icon { background: #fff0e6; }
        .org-stat:nth-child(3) .org-stat-icon { background: #e6f5ee; }
        .org-stat:nth-child(4) .org-stat-icon { background: #ffeaf0; }

        .org-stat strong {
          display: block;
          color: #51465b;
          font-size: 19px;
          line-height: 1.2;
        }

        .org-stat span:last-child {
          display: block;
          margin-top: 4px;
          color: #998fa2;
          font-size: 11px;
        }

        .org-panel {
          padding: 25px;
          border: 1px solid #f0eaf3;
          border-radius: 25px;
          background: #fff;
          box-shadow: 0 8px 25px rgba(80, 65, 100, .045);
        }

        .org-panel-heading {
          margin-bottom: 20px;
        }

        .org-panel-heading h3 {
          margin: 0;
          color: #51465b;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 25px;
          font-weight: 600;
        }

        .org-panel-heading p:last-child {
          margin: 7px 0 0;
          color: #998fa2;
          font-size: 13px;
        }

        .org-form {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 15px;
        }

        .org-field {
          display: flex;
          flex-direction: column;
          gap: 7px;
          min-width: 0;
        }

        .org-field-full {
          grid-column: 1 / -1;
        }

        .org-field label {
          color: #766982;
          font-size: 12px;
          font-weight: 700;
        }

        .org-field input,
        .org-field select,
        .org-field textarea {
          width: 100%;
          min-width: 0;
          padding: 12px 14px;
          border: 1px solid #eee7f2;
          border-radius: 13px;
          outline: none;
          background: #fcfaff;
          color: #51465b;
          font: inherit;
          font-size: 13px;
          transition: border-color .2s, box-shadow .2s;
        }

        .org-field input:focus,
        .org-field select:focus,
        .org-field textarea:focus {
          border-color: #b9a5df;
          box-shadow: 0 0 0 3px rgba(185, 165, 223, .15);
        }

        .org-field textarea {
          resize: vertical;
        }

        .org-save {
          grid-column: 1 / -1;
          justify-self: start;
          padding: 12px 22px;
          border: 0;
          border-radius: 14px;
          background: linear-gradient(110deg, #b6a4e6, #d3a8d8);
          color: white;
          font: inherit;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 5px 13px rgba(168, 143, 205, .2);
          transition: transform .2s, box-shadow .2s;
        }

        .org-save:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 17px rgba(168, 143, 205, .28);
        }

        .org-list-heading {
          display: flex;
          align-items: end;
          justify-content: space-between;
          gap: 15px;
          margin-bottom: 17px;
        }

        .org-list-heading h3 {
          margin: 0;
          color: #51465b;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 26px;
          font-weight: 600;
        }

        .org-list-heading h3 span {
          color: #d5a8d7;
        }

        .org-total {
          color: #988aa7;
          font-size: 12px;
        }

        .org-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
          margin-bottom: 19px;
        }

        .org-filter {
          padding: 9px 15px;
          border: 1px solid #eee7f2;
          border-radius: 30px;
          background: white;
          color: #82768d;
          font: inherit;
          font-size: 12px;
          cursor: pointer;
          transition: all .2s;
        }

        .org-filter:hover {
          border-color: #cbb9e8;
          background: #faf7ff;
        }

        .org-filter.active {
          border-color: transparent;
          background: #eae3fa;
          color: #71608e;
          font-weight: 700;
        }

        .org-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 15px;
        }

        .org-card {
          display: flex;
          gap: 14px;
          min-width: 0;
          padding: 19px;
          border: 1px solid transparent;
          border-radius: 21px;
          transition: transform .2s, box-shadow .2s;
        }

        .org-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 9px 22px rgba(80, 65, 100, .07);
        }

        .org-card.travel { background: #eaf0ff; border-color: #e0e8ff; }
        .org-card.project { background: #fff0e8; border-color: #ffeadf; }
        .org-card.appointment { background: #eaf6ef; border-color: #e1f0e6; }
        .org-card.completed { opacity: .68; }

        .org-card-icon {
          display: grid;
          flex-shrink: 0;
          width: 45px;
          height: 45px;
          place-items: center;
          border-radius: 15px;
          background: rgba(255,255,255,.75);
          font-size: 21px;
        }

        .org-card-content {
          flex: 1;
          min-width: 0;
        }

        .org-card-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 8px;
        }

        .org-card h4 {
          overflow-wrap: anywhere;
          margin: 1px 0 5px;
          color: #51465b;
          font-size: 15px;
          font-weight: 750;
        }

        .org-card-date {
          margin: 0;
          color: #81768d;
          font-size: 11px;
        }

        .org-card-description {
          margin: 11px 0 0;
          color: #756b80;
          font-size: 12px;
          line-height: 1.6;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }

        .org-card-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 14px;
        }

        .org-action {
          padding: 7px 10px;
          border: 1px solid rgba(255,255,255,.9);
          border-radius: 20px;
          background: rgba(255,255,255,.65);
          color: #756786;
          font: inherit;
          font-size: 10px;
          font-weight: 700;
          cursor: pointer;
        }

        .org-action:hover {
          background: white;
        }

        .org-action.delete {
          color: #b47c8d;
        }

        .org-empty {
          padding: 35px 20px;
          border: 1px dashed #e8ddec;
          border-radius: 22px;
          background: #fdfaff;
          text-align: center;
        }

        .org-empty-icon {
          margin-bottom: 10px;
          font-size: 34px;
        }

        .org-empty p {
          max-width: 390px;
          margin: 0 auto;
          color: #92869d;
          font-size: 13px;
          line-height: 1.7;
        }

        @media (max-width: 850px) {
          .org-stats {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 600px) {
          .org-page { gap: 20px; }
          .org-hero { padding: 23px 20px; }
          .org-hero::after { right: 12px; font-size: 70px; }
          .org-hero-decoration { right: 20px; bottom: 13px; }
          .org-stats { gap: 9px; }
          .org-stat { gap: 9px; padding: 13px 10px; }
          .org-stat-icon { width: 36px; height: 36px; font-size: 17px; }
          .org-stat strong { font-size: 16px; }
          .org-stat span:last-child { font-size: 10px; }
          .org-panel { padding: 19px 15px; }
          .org-form { grid-template-columns: 1fr; }
          .org-field-full, .org-save { grid-column: auto; }
          .org-grid { grid-template-columns: 1fr; }
          .org-list-heading { align-items: flex-start; }
          .org-list-heading h3 { font-size: 23px; }
        }

        @media (max-width: 370px) {
          .org-stats { grid-template-columns: 1fr; }
        }
      `}),(0,P.jsxs)(`section`,{className:`org-hero`,children:[(0,P.jsx)(`p`,{className:`org-eyebrow`,children:`TU VIDA, UN POQUITO MÁS ORGANIZADA ✨`}),(0,P.jsx)(`h2`,{children:`Mis planes & proyectos ♡`}),(0,P.jsx)(`p`,{children:`Un rinconcito para guardar tus viajes soñados, proyectos, citas importantes y todas esas cosas que tienes en mente.`}),(0,P.jsx)(`div`,{className:`org-hero-decoration`,children:`🧸 ✿`})]}),(0,P.jsxs)(`section`,{className:`org-stats`,children:[(0,P.jsxs)(`div`,{className:`org-stat`,children:[(0,P.jsx)(`div`,{className:`org-stat-icon`,children:`✈️`}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`strong`,{children:u}),(0,P.jsx)(`span`,{children:`Viajes`})]})]}),(0,P.jsxs)(`div`,{className:`org-stat`,children:[(0,P.jsx)(`div`,{className:`org-stat-icon`,children:`📋`}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`strong`,{children:d}),(0,P.jsx)(`span`,{children:`Proyectos`})]})]}),(0,P.jsxs)(`div`,{className:`org-stat`,children:[(0,P.jsx)(`div`,{className:`org-stat-icon`,children:`🗓️`}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`strong`,{children:f}),(0,P.jsx)(`span`,{children:`Citas`})]})]}),(0,P.jsxs)(`div`,{className:`org-stat`,children:[(0,P.jsx)(`div`,{className:`org-stat-icon`,children:`🌷`}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`strong`,{children:p}),(0,P.jsx)(`span`,{children:`Completados`})]})]})]}),(0,P.jsxs)(`section`,{className:`org-panel`,children:[(0,P.jsxs)(`div`,{className:`org-panel-heading`,children:[(0,P.jsx)(`p`,{className:`org-eyebrow`,children:`UN NUEVO PLAN ✨`}),(0,P.jsx)(`h3`,{children:`Añadir algo nuevo ♡`}),(0,P.jsx)(`p`,{children:`Apunta lo que no quieres olvidar.`})]}),(0,P.jsxs)(`form`,{className:`org-form`,onSubmit:o,children:[(0,P.jsxs)(`div`,{className:`org-field`,children:[(0,P.jsx)(`label`,{htmlFor:`organization-title`,children:`Nombre`}),(0,P.jsx)(`input`,{id:`organization-title`,value:n.title,onChange:e=>r({...n,title:e.target.value}),placeholder:`¿Qué quieres organizar?`,required:!0})]}),(0,P.jsxs)(`div`,{className:`org-field`,children:[(0,P.jsx)(`label`,{htmlFor:`organization-category`,children:`Tipo`}),(0,P.jsx)(`select`,{id:`organization-category`,value:n.category,onChange:e=>r({...n,category:e.target.value}),children:xr.map(e=>(0,P.jsx)(`option`,{value:e,children:e},e))})]}),(0,P.jsxs)(`div`,{className:`org-field`,children:[(0,P.jsx)(`label`,{htmlFor:`organization-date`,children:`Fecha`}),(0,P.jsx)(`input`,{id:`organization-date`,type:`date`,value:n.date,onChange:e=>r({...n,date:e.target.value})})]}),(0,P.jsxs)(`div`,{className:`org-field org-field-full`,children:[(0,P.jsx)(`label`,{htmlFor:`organization-description`,children:`Descripción o notas`}),(0,P.jsx)(`textarea`,{id:`organization-description`,rows:3,value:n.description,onChange:e=>r({...n,description:e.target.value}),placeholder:`Añade detalles, ideas o recordatorios...`})]}),(0,P.jsx)(`button`,{type:`submit`,className:`org-save`,children:`＋ Guardar en mi organización`})]})]}),(0,P.jsxs)(`section`,{children:[(0,P.jsxs)(`div`,{className:`org-list-heading`,children:[(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`p`,{className:`org-eyebrow`,children:`TODO EN SU SITIO`}),(0,P.jsxs)(`h3`,{children:[`Mi organización `,(0,P.jsx)(`span`,{children:`♡`})]})]}),(0,P.jsxs)(`span`,{className:`org-total`,children:[e.length,` guardados`]})]}),(0,P.jsx)(`div`,{className:`org-filters`,children:[`Todos`,...xr].map(e=>(0,P.jsx)(`button`,{type:`button`,className:`org-filter ${i===e?`active`:``}`,onClick:()=>a(e),children:e===`Todos`?`✿ Todo`:e===`Viaje`?`✈️ Viajes`:e===`Proyecto`?`📋 Proyectos`:`🗓️ Citas`},e))}),l.length===0?(0,P.jsxs)(`div`,{className:`org-empty`,children:[(0,P.jsx)(`div`,{className:`org-empty-icon`,children:`🪻`}),(0,P.jsx)(`p`,{children:`Todavía no tienes nada guardado aquí. ¡Vamos a llenar este espacio de planes e ideas! ✨`})]}):(0,P.jsx)(`div`,{className:`org-grid`,children:l.map(e=>(0,P.jsxs)(`article`,{className:`org-card ${e.category===`Viaje`?`travel`:e.category===`Proyecto`?`project`:`appointment`} ${e.done?`completed`:``}`,children:[(0,P.jsx)(`div`,{className:`org-card-icon`,children:h(e.category)}),(0,P.jsxs)(`div`,{className:`org-card-content`,children:[(0,P.jsx)(`div`,{className:`org-card-top`,children:(0,P.jsx)(`h4`,{children:e.title})}),(0,P.jsxs)(`p`,{className:`org-card-date`,children:[e.category,` · `,m(e.date)]}),e.description&&(0,P.jsx)(`p`,{className:`org-card-description`,children:e.description}),(0,P.jsxs)(`div`,{className:`org-card-actions`,children:[(0,P.jsx)(`button`,{type:`button`,className:`org-action`,onClick:()=>s(e.id),children:e.done?`↩ Volver a pendiente`:`✓ Completado`}),(0,P.jsx)(`button`,{type:`button`,className:`org-action delete`,onClick:()=>c(e.id),children:`Eliminar ✕`})]})]})]},e.id))})]})]})}var Tr=`my-life-hub-collections`;function Er(){try{let e=localStorage.getItem(Tr);return e?JSON.parse(e):[]}catch{return[]}}function Dr(){let[e,t]=(0,_.useState)(Er),[n,r]=(0,_.useState)(null),[i,a]=(0,_.useState)(``),[o,s]=(0,_.useState)(!1),[c,l]=(0,_.useState)(!1),[u,d]=(0,_.useState)(``),[f,p]=(0,_.useState)(``),[m,h]=(0,_.useState)(``),[g,v]=(0,_.useState)(``),[y,b]=(0,_.useState)(``),[x,S]=(0,_.useState)(``);(0,_.useEffect)(()=>{localStorage.setItem(Tr,JSON.stringify(e))},[e]);let C=e.find(e=>e.id===n),w=e.filter(e=>e.name.toLowerCase().includes(i.toLowerCase()));function T(e,t){if(!e)return;if(!e.type.startsWith(`image/`)){alert(`Selecciona un archivo de imagen.`);return}if(e.size>2097152){alert(`La imagen no puede superar los 2 MB.`);return}let n=new FileReader;n.onload=()=>t(String(n.result)),n.readAsDataURL(e)}function ee(e){if(e.preventDefault(),!u.trim())return;let n={id:crypto.randomUUID(),name:u.trim(),description:f.trim(),image:m,items:[]};t(e=>[...e,n]),d(``),p(``),h(``),s(!1)}function E(e){if(e.preventDefault(),!g.trim()||!n)return;let r={id:crypto.randomUUID(),name:g.trim(),description:y.trim(),image:x};t(e=>e.map(e=>e.id===n?{...e,items:[...e.items,r]}:e)),v(``),b(``),S(``),l(!1)}function te(e){window.confirm(`¿Quieres eliminar esta colección y todos sus elementos?`)&&(t(t=>t.filter(t=>t.id!==e)),n===e&&r(null))}function D(e){n&&t(t=>t.map(t=>t.id===n?{...t,items:t.items.filter(t=>t.id!==e)}:t))}return(0,P.jsxs)(`div`,{className:`my-collections`,children:[(0,P.jsx)(`style`,{children:`
        .my-collections {
          display: flex;
          flex-direction: column;
          gap: 25px;
          width: 100%;
          color: #554b60;
        }

        .my-collections * {
          box-sizing: border-box;
        }

        .col-hero {
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding: 30px;
          border-radius: 28px;
          background: linear-gradient(120deg, #fce6ed, #f0e6ff 55%, #e4efff);
          box-shadow: 0 9px 26px rgba(120, 95, 140, .07);
        }

        .col-hero::after {
          content: '✿';
          position: absolute;
          right: 32px;
          top: -22px;
          color: rgba(255,255,255,.55);
          font-size: 120px;
          transform: rotate(15deg);
          pointer-events: none;
        }

        .col-eyebrow {
          display: block;
          margin-bottom: 9px;
          color: #a07ba7;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .col-hero h1 {
          margin: 0;
          color: #594b66;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(28px, 4vw, 39px);
          font-weight: 600;
        }

        .col-hero h1 span {
          color: #d59ab7;
        }

        .col-hero p {
          max-width: 430px;
          margin: 9px 0 0;
          color: #82758e;
          font-size: 13px;
          line-height: 1.7;
        }

        .col-button {
          position: relative;
          z-index: 1;
          flex-shrink: 0;
          padding: 12px 19px;
          border: 0;
          border-radius: 15px;
          background: linear-gradient(110deg, #bd9cdb, #dfabc9);
          color: white;
          font: inherit;
          font-size: 12px;
          font-weight: 750;
          cursor: pointer;
          box-shadow: 0 5px 14px rgba(160, 125, 180, .2);
          transition: transform .2s, box-shadow .2s;
        }

        .col-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 18px rgba(160, 125, 180, .28);
        }

        .col-search {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 13px 17px;
          border: 1px solid #f0e9f2;
          border-radius: 17px;
          background: white;
          box-shadow: 0 5px 18px rgba(80, 65, 100, .035);
        }

        .col-search span {
          color: #b49ac7;
          font-size: 22px;
        }

        .col-search input {
          width: 100%;
          border: 0;
          outline: none;
          background: transparent;
          color: #554b60;
          font: inherit;
          font-size: 13px;
        }

        .col-search input::placeholder {
          color: #b1a6b8;
        }

        .col-form {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding: 23px;
          border: 1px solid #eee5f1;
          border-radius: 24px;
          background: linear-gradient(135deg, #fffaff, #f8f5ff);
          box-shadow: 0 7px 22px rgba(80, 65, 100, .045);
        }

        .col-form h2 {
          margin: 0 0 5px;
          color: #594b66;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 23px;
          font-weight: 600;
        }

        .col-form label {
          margin-top: 3px;
          color: #796a85;
          font-size: 12px;
          font-weight: 700;
        }

        .col-form input:not([type="file"]),
        .col-form textarea {
          width: 100%;
          padding: 12px 14px;
          border: 1px solid #eee6f1;
          border-radius: 13px;
          outline: none;
          background: white;
          color: #554b60;
          font: inherit;
          font-size: 13px;
        }

        .col-form input:focus,
        .col-form textarea:focus {
          border-color: #c7a9dc;
          box-shadow: 0 0 0 3px rgba(199, 169, 220, .14);
        }

        .col-form input[type="file"] {
          max-width: 100%;
          color: #897d93;
          font-size: 12px;
        }

        .col-form textarea {
          resize: vertical;
        }

        .col-preview {
          width: 130px;
          height: 110px;
          object-fit: cover;
          border-radius: 15px;
          border: 3px solid white;
          box-shadow: 0 4px 13px rgba(80, 65, 100, .1);
        }

        .col-form-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          justify-content: flex-end;
          margin-top: 6px;
        }

        .col-secondary {
          padding: 11px 17px;
          border: 1px solid #eee5f1;
          border-radius: 13px;
          background: white;
          color: #82748c;
          font: inherit;
          font-size: 12px;
          cursor: pointer;
        }

        .col-count {
          color: #96889e;
          font-size: 12px;
        }

        .col-grid {
          columns: 3 220px;
          column-gap: 17px;
        }

        .col-card {
          position: relative;
          display: inline-block;
          width: 100%;
          margin: 0 0 17px;
          overflow: hidden;
          break-inside: avoid;
          border: 1px solid #f0eaf2;
          border-radius: 21px;
          background: white;
          box-shadow: 0 7px 21px rgba(80, 65, 100, .055);
          transition: transform .2s, box-shadow .2s;
        }

        .col-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 11px 25px rgba(80, 65, 100, .1);
        }

        .col-card-open {
          display: block;
          width: 100%;
          padding: 0;
          border: 0;
          background: transparent;
          text-align: left;
          cursor: pointer;
        }

        .col-card-image {
          display: grid;
          width: 100%;
          height: 185px;
          place-items: center;
          overflow: hidden;
          background: linear-gradient(135deg, #fce5ed, #eee4ff);
          color: rgba(255,255,255,.95);
          font-size: 55px;
        }

        .col-card:nth-child(4n + 2) .col-card-image {
          background: linear-gradient(135deg, #e5f3e9, #e0edff);
        }

        .col-card:nth-child(4n + 3) .col-card-image {
          background: linear-gradient(135deg, #fff0dd, #fbe4ed);
        }

        .col-card:nth-child(4n + 4) .col-card-image {
          background: linear-gradient(135deg, #e9e5ff, #e3f5f2);
        }

        .col-card-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .35s;
        }

        .col-card:hover .col-card-image img {
          transform: scale(1.04);
        }

        .col-card-info {
          padding: 16px;
        }

        .col-card-info h2 {
          margin: 0;
          padding-right: 22px;
          color: #554b60;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 19px;
          font-weight: 600;
          overflow-wrap: anywhere;
        }

        .col-card-info p {
          margin: 7px 0 12px;
          color: #95899d;
          font-size: 11px;
          line-height: 1.6;
          overflow-wrap: anywhere;
        }

        .col-card-info span {
          display: inline-block;
          padding: 6px 10px;
          border-radius: 20px;
          background: #f5effa;
          color: #947ba9;
          font-size: 10px;
          font-weight: 700;
        }

        .col-delete {
          position: absolute;
          top: 10px;
          right: 10px;
          display: grid;
          width: 30px;
          height: 30px;
          place-items: center;
          border: 1px solid rgba(255,255,255,.8);
          border-radius: 50%;
          background: rgba(255,255,255,.9);
          color: #b47d98;
          font-size: 20px;
          cursor: pointer;
          box-shadow: 0 3px 9px rgba(50, 40, 60, .08);
        }

        .col-empty {
          padding: 40px 20px;
          border: 1px dashed #e9ddec;
          border-radius: 23px;
          background: #fdfaff;
          text-align: center;
        }

        .col-empty-icon {
          margin-bottom: 12px;
          color: #d6afd4;
          font-size: 42px;
        }

        .col-empty h2 {
          margin: 0;
          color: #675871;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 23px;
          font-weight: 600;
        }

        .col-empty p {
          max-width: 380px;
          margin: 9px auto 18px;
          color: #9b8fa2;
          font-size: 12px;
          line-height: 1.7;
        }

        .col-detail-cover {
          width: 100%;
          height: 245px;
          overflow: hidden;
          border-radius: 25px;
          background: linear-gradient(120deg, #fce6ed, #f0e6ff, #e4efff);
        }

        .col-detail-cover img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .col-detail-placeholder {
          display: grid;
          width: 100%;
          height: 100%;
          place-items: center;
          color: white;
          font-size: 85px;
        }

        .col-detail-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
        }

        .col-detail-heading h2 {
          margin: 0;
          color: #554b60;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(25px, 4vw, 34px);
          font-weight: 600;
          overflow-wrap: anywhere;
        }

        .col-detail-heading p {
          margin: 7px 0;
          color: #94879c;
          font-size: 12px;
          line-height: 1.6;
        }

        .col-total {
          color: #ad8db4;
          font-size: 11px;
          font-weight: 700;
        }

        .col-items-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }

        .col-item-card {
          overflow: hidden;
          border: 1px solid #f0eaf2;
          border-radius: 19px;
          background: white;
          box-shadow: 0 6px 18px rgba(80, 65, 100, .045);
        }

        .col-item-image {
          display: grid;
          width: 100%;
          height: 175px;
          place-items: center;
          overflow: hidden;
          background: linear-gradient(135deg, #fce5ed, #eee4ff);
          color: #d0b3d8;
          font-size: 45px;
        }

        .col-item-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .col-item-info {
          padding: 14px;
        }

        .col-item-info h3 {
          margin: 0;
          color: #5b5064;
          font-size: 14px;
          overflow-wrap: anywhere;
        }

        .col-item-info p {
          margin: 7px 0 12px;
          color: #95899d;
          font-size: 11px;
          line-height: 1.6;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }

        .col-item-delete {
          padding: 7px 10px;
          border: 1px solid #f1e6ee;
          border-radius: 11px;
          background: #fff8fb;
          color: #b17e98;
          font: inherit;
          font-size: 10px;
          cursor: pointer;
        }

        @media (max-width: 750px) {
          .col-items-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 560px) {
          .col-hero {
            align-items: flex-start;
            flex-direction: column;
            padding: 23px 19px;
          }

          .col-hero::after {
            right: 8px;
            font-size: 85px;
          }

          .col-hero .col-button {
            align-self: flex-start;
          }

          .col-detail-cover {
            height: 185px;
          }

          .col-detail-heading {
            align-items: flex-start;
            flex-direction: column;
          }

          .col-items-grid {
            grid-template-columns: 1fr;
          }

          .col-item-image {
            height: 210px;
          }

          .col-form {
            padding: 19px 15px;
          }

          .col-card-image {
            height: 145px;
          }
        }
      `}),(0,P.jsxs)(`div`,{className:`col-hero`,children:[(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`span`,{className:`col-eyebrow`,children:`TU PEQUEÑO UNIVERSO ✨`}),(0,P.jsxs)(`h1`,{children:[`Mis colecciones `,(0,P.jsx)(`span`,{children:`✿`})]}),(0,P.jsx)(`p`,{children:`Un lugar para guardar todas esas cosas que te encantan, tus inspiraciones y pequeños tesoros.`})]}),C?(0,P.jsx)(`button`,{className:`col-button`,onClick:()=>{r(null),l(!1)},children:`← Volver a mis colecciones`}):(0,P.jsx)(`button`,{className:`col-button`,onClick:()=>s(!o),children:`+ Nueva colección`})]}),!C&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(`div`,{className:`col-search`,children:[(0,P.jsx)(`span`,{children:`⌕`}),(0,P.jsx)(`input`,{value:i,onChange:e=>a(e.target.value),placeholder:`Busca entre tus colecciones...`})]}),o&&(0,P.jsxs)(`form`,{className:`col-form`,onSubmit:ee,children:[(0,P.jsx)(`h2`,{children:`Crear una colección nueva ✨`}),(0,P.jsx)(`label`,{children:`Nombre de la colección`}),(0,P.jsx)(`input`,{value:u,onChange:e=>d(e.target.value),placeholder:`Ej. Mi colección de libros`,required:!0}),(0,P.jsx)(`label`,{children:`Descripción`}),(0,P.jsx)(`textarea`,{value:f,onChange:e=>p(e.target.value),placeholder:`Cuéntanos un poquito sobre ella...`,rows:3}),(0,P.jsx)(`label`,{children:`Fotografía de portada`}),(0,P.jsx)(`input`,{type:`file`,accept:`image/*`,onChange:e=>T(e.target.files?.[0],h)}),m&&(0,P.jsx)(`img`,{className:`col-preview`,src:m,alt:`Vista previa de la portada`}),(0,P.jsxs)(`div`,{className:`col-form-actions`,children:[(0,P.jsx)(`button`,{type:`button`,className:`col-secondary`,onClick:()=>s(!1),children:`Cancelar`}),(0,P.jsx)(`button`,{type:`submit`,className:`col-button`,children:`Crear colección ✿`})]})]}),(0,P.jsxs)(`div`,{className:`col-count`,children:[w.length,` `,w.length===1?`colección`:`colecciones`]}),w.length===0?(0,P.jsxs)(`div`,{className:`col-empty`,children:[(0,P.jsx)(`div`,{className:`col-empty-icon`,children:`♡`}),(0,P.jsx)(`h2`,{children:i?`No encontramos esa colección`:`Tu rincón está esperando...`}),(0,P.jsx)(`p`,{children:i?`Prueba con otro nombre.`:`Crea tu primera colección y empieza a guardar todas tus cosas favoritas.`}),!i&&(0,P.jsx)(`button`,{className:`col-button`,onClick:()=>s(!0),children:`+ Crear mi primera colección`})]}):(0,P.jsx)(`div`,{className:`col-grid`,children:w.map(e=>(0,P.jsxs)(`article`,{className:`col-card`,children:[(0,P.jsxs)(`button`,{className:`col-card-open`,onClick:()=>r(e.id),children:[(0,P.jsx)(`div`,{className:`col-card-image`,children:e.image?(0,P.jsx)(`img`,{src:e.image,alt:e.name}):`✿`}),(0,P.jsxs)(`div`,{className:`col-card-info`,children:[(0,P.jsx)(`h2`,{children:e.name}),(0,P.jsx)(`p`,{children:e.description||`Tu colección personal`}),(0,P.jsxs)(`span`,{children:[e.items.length,` `,e.items.length===1?`elemento`:`elementos`]})]})]}),(0,P.jsx)(`button`,{className:`col-delete`,onClick:()=>te(e.id),title:`Eliminar colección`,"aria-label":`Eliminar ${e.name}`,children:`×`})]},e.id))})]}),C&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(`div`,{className:`col-detail-cover`,children:C.image?(0,P.jsx)(`img`,{src:C.image,alt:C.name}):(0,P.jsx)(`div`,{className:`col-detail-placeholder`,children:`✿`})}),(0,P.jsxs)(`div`,{className:`col-detail-heading`,children:[(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`span`,{className:`col-eyebrow`,children:`MI COLECCIÓN ♡`}),(0,P.jsx)(`h2`,{children:C.name}),(0,P.jsx)(`p`,{children:C.description}),(0,P.jsxs)(`span`,{className:`col-total`,children:[C.items.length,` elementos guardados`]})]}),(0,P.jsx)(`button`,{className:`col-button`,onClick:()=>l(!c),children:`+ Añadir elemento`})]}),c&&(0,P.jsxs)(`form`,{className:`col-form`,onSubmit:E,children:[(0,P.jsx)(`h2`,{children:`Añadir algo a tu colección ✨`}),(0,P.jsx)(`label`,{children:`Nombre`}),(0,P.jsx)(`input`,{value:g,onChange:e=>v(e.target.value),placeholder:`¿Qué quieres guardar?`,required:!0}),(0,P.jsx)(`label`,{children:`Descripción`}),(0,P.jsx)(`textarea`,{value:y,onChange:e=>b(e.target.value),placeholder:`Añade algún detalle...`,rows:3}),(0,P.jsx)(`label`,{children:`Fotografía`}),(0,P.jsx)(`input`,{type:`file`,accept:`image/*`,onChange:e=>T(e.target.files?.[0],S)}),x&&(0,P.jsx)(`img`,{className:`col-preview`,src:x,alt:`Vista previa del elemento`}),(0,P.jsxs)(`div`,{className:`col-form-actions`,children:[(0,P.jsx)(`button`,{type:`button`,className:`col-secondary`,onClick:()=>l(!1),children:`Cancelar`}),(0,P.jsx)(`button`,{type:`submit`,className:`col-button`,children:`Guardar elemento ♡`})]})]}),C.items.length===0?(0,P.jsxs)(`div`,{className:`col-empty`,children:[(0,P.jsx)(`div`,{className:`col-empty-icon`,children:`♡`}),(0,P.jsx)(`h2`,{children:`Esta colección está empezando`}),(0,P.jsx)(`p`,{children:`Añade el primer elemento que quieras guardar aquí.`})]}):(0,P.jsx)(`div`,{className:`col-items-grid`,children:C.items.map(e=>(0,P.jsxs)(`article`,{className:`col-item-card`,children:[(0,P.jsx)(`div`,{className:`col-item-image`,children:e.image?(0,P.jsx)(`img`,{src:e.image,alt:e.name}):`♡`}),(0,P.jsxs)(`div`,{className:`col-item-info`,children:[(0,P.jsx)(`h3`,{children:e.name}),(0,P.jsx)(`p`,{children:e.description}),(0,P.jsx)(`button`,{className:`col-item-delete`,onClick:()=>D(e.id),children:`Eliminar elemento ×`})]})]},e.id))})]})]})}var Or=`my-life-hub-recipes`,kr=[`Desayuno`,`Comida`,`Cena`,`Merienda`,`Postre`,`Bebida`,`Otra`];function Ar(){try{let e=localStorage.getItem(Or);return e?JSON.parse(e):[]}catch{return[]}}function jr(){let[e,t]=(0,_.useState)(Ar),[n,r]=(0,_.useState)(``),[i,a]=(0,_.useState)(`Todas`),[o,s]=(0,_.useState)(!1),[c,l]=(0,_.useState)(!1),[u,d]=(0,_.useState)(null),[f,p]=(0,_.useState)(``),[m,h]=(0,_.useState)(`Desayuno`),[g,v]=(0,_.useState)(``),[y,b]=(0,_.useState)(``),[x,S]=(0,_.useState)(``),[C,w]=(0,_.useState)(``);(0,_.useEffect)(()=>{localStorage.setItem(Or,JSON.stringify(e))},[e]);function T(e){if(!e)return;if(!e.type.startsWith(`image/`)){alert(`Selecciona un archivo de imagen.`);return}if(e.size>2097152){alert(`La imagen no puede superar los 2 MB.`);return}let t=new FileReader;t.onload=()=>w(String(t.result)),t.readAsDataURL(e)}function ee(e){if(e.preventDefault(),!f.trim())return;let n={id:crypto.randomUUID(),name:f.trim(),category:m,description:g.trim(),ingredients:y.trim(),preparation:x.trim(),image:C,favorite:!1};t(e=>[n,...e]),E()}function E(){p(``),h(`Desayuno`),v(``),b(``),S(``),w(``),l(!1)}function te(e){t(t=>t.map(t=>t.id===e?{...t,favorite:!t.favorite}:t)),u?.id===e&&d(e=>e?{...e,favorite:!e.favorite}:null)}function D(e){window.confirm(`¿Quieres eliminar esta receta?`)&&(t(t=>t.filter(t=>t.id!==e)),d(null))}let O=e.filter(e=>{let t=e.name.toLowerCase().includes(n.toLowerCase())||e.description.toLowerCase().includes(n.toLowerCase()),r=i===`Todas`||e.category===i,a=!o||e.favorite;return t&&r&&a});return(0,P.jsxs)(`div`,{className:`kitchen-page`,children:[(0,P.jsx)(`style`,{children:`
        .kitchen-page {
          --k-pink: #f7dce8;
          --k-rose: #e9a9c4;
          --k-lavender: #e8e0fa;
          --k-yellow: #fff0c9;
          --k-green: #e0f0df;
          --k-ink: #594957;
          color: var(--k-ink);
          padding: 12px 0 45px;
          width: 100%;
        }

        .kitchen-page * {
          box-sizing: border-box;
        }

        .kitchen-header {
          position: relative;
          overflow: hidden;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 24px;
          padding: 38px;
          border-radius: 30px;
          background: linear-gradient(120deg, #fff0f5, #f2eaff 55%, #fff2d9);
          border: 1px solid #ffffff;
          box-shadow: 0 10px 35px rgba(139, 105, 132, .08);
        }

        .kitchen-header::after {
          content: '🍓';
          position: absolute;
          right: 210px;
          bottom: -30px;
          font-size: 125px;
          opacity: .13;
          transform: rotate(-18deg);
          pointer-events: none;
        }

        .kitchen-eyebrow {
          display: block;
          color: #b47d9c;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
          margin-bottom: 10px;
        }

        .kitchen-header h1 {
          font-family: Georgia, serif;
          font-size: clamp(32px, 5vw, 48px);
          font-weight: 500;
          margin: 0;
          color: #604b60;
        }

        .kitchen-header h1 span {
          font-family: sans-serif;
          font-size: .75em;
        }

        .kitchen-header p {
          color: #927d91;
          font-size: 13px;
          margin: 12px 0 0;
          line-height: 1.7;
        }

        .kitchen-primary {
          border: none;
          border-radius: 16px;
          padding: 13px 20px;
          background: #d995b5;
          color: white;
          font-size: 12px;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 5px 14px rgba(192, 126, 159, .2);
          transition: .2s ease;
          white-space: nowrap;
        }

        .kitchen-primary:hover {
          background: #c77fa2;
          transform: translateY(-2px);
        }

        .kitchen-stats {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
          margin: 22px 0 30px;
        }

        .kitchen-stats > div {
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 19px;
          border-radius: 21px;
          background: #fff;
          border: 1px solid #f2eaf0;
          box-shadow: 0 5px 20px rgba(120, 90, 115, .04);
        }

        .kitchen-stats > div:nth-child(1) > span {
          background: #fff0d9;
        }

        .kitchen-stats > div:nth-child(2) > span {
          background: #fbe5ef;
        }

        .kitchen-stats > div:nth-child(3) > span {
          background: #e9e4fa;
        }

        .kitchen-stats > div > span {
          width: 43px;
          height: 43px;
          border-radius: 15px;
          display: grid;
          place-items: center;
          font-size: 20px;
          flex-shrink: 0;
        }

        .kitchen-stats strong {
          display: block;
          font-family: Georgia, serif;
          font-size: 24px;
          color: #665268;
        }

        .kitchen-stats p {
          margin: 2px 0 0;
          color: #a18da0;
          font-size: 11px;
        }

        .kitchen-form {
          background: linear-gradient(145deg, #fffafd, #f8f3ff);
          border: 1px solid #f0e4ef;
          border-radius: 26px;
          padding: 27px;
          margin-bottom: 28px;
          box-shadow: 0 8px 25px rgba(120, 90, 115, .06);
        }

        .kitchen-form h2,
        .kitchen-section-heading h2 {
          font-family: Georgia, serif;
          color: #654f66;
          font-size: 25px;
          font-weight: 500;
          margin: 0;
        }

        .kitchen-form > p {
          color: #a18da0;
          font-size: 12px;
          margin: 8px 0 23px;
        }

        .kitchen-form label {
          display: block;
          font-size: 11px;
          font-weight: 800;
          color: #80677e;
          margin: 15px 0 7px;
        }

        .kitchen-form input,
        .kitchen-form select,
        .kitchen-form textarea,
        .kitchen-toolbar input,
        .kitchen-toolbar select {
          width: 100%;
          min-width: 0;
          border: 1px solid #eadfea;
          background: #fff;
          border-radius: 13px;
          padding: 12px 14px;
          color: #655467;
          font: inherit;
          font-size: 12px;
          outline: none;
          transition: .2s;
        }

        .kitchen-form input:focus,
        .kitchen-form select:focus,
        .kitchen-form textarea:focus,
        .kitchen-toolbar input:focus,
        .kitchen-toolbar select:focus {
          border-color: #d99cbd;
          box-shadow: 0 0 0 3px rgba(217, 156, 189, .13);
        }

        .kitchen-form textarea {
          resize: vertical;
          line-height: 1.7;
        }

        .kitchen-form input[type="file"] {
          background: #fff;
        }

        .kitchen-image-preview {
          display: block;
          width: 150px;
          height: 120px;
          object-fit: cover;
          border-radius: 15px;
          margin-top: 13px;
        }

        .kitchen-form-actions {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          margin-top: 23px;
        }

        .kitchen-form-actions button {
          border: 1px solid #eadfea;
          background: white;
          color: #846f83;
          border-radius: 13px;
          padding: 11px 17px;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
        }

        .kitchen-form-actions .kitchen-primary {
          background: #d995b5;
          color: white;
          border: none;
        }

        .kitchen-toolbar {
          display: grid;
          grid-template-columns: minmax(160px, 1fr) 210px auto;
          gap: 10px;
          margin: 25px 0 32px;
        }

        .kitchen-filter-button {
          padding: 0 17px;
          border: 1px solid #f0dce8;
          border-radius: 13px;
          background: #fff;
          color: #ad829c;
          font-size: 11px;
          font-weight: 800;
          cursor: pointer;
        }

        .kitchen-filter-button.active {
          background: #f8e2ed;
          color: #b65f8b;
          border-color: #eac0d5;
        }

        .kitchen-section-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 15px;
          margin-bottom: 18px;
        }

        .kitchen-section-heading h2 span {
          color: #d58caf;
        }

        .kitchen-section-heading > span {
          color: #a38fa1;
          font-size: 11px;
        }

        .kitchen-recipes-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 19px;
        }

        .kitchen-recipe-card {
          position: relative;
          min-width: 0;
          overflow: hidden;
          border-radius: 22px;
          background: #fff;
          border: 1px solid #f0e8ee;
          box-shadow: 0 6px 22px rgba(100, 70, 95, .06);
          transition: transform .2s, box-shadow .2s;
        }

        .kitchen-recipe-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 28px rgba(100, 70, 95, .11);
        }

        .kitchen-recipe-open {
          display: block;
          width: 100%;
          padding: 0;
          border: none;
          background: transparent;
          text-align: left;
          cursor: pointer;
          color: inherit;
        }

        .kitchen-recipe-open > img,
        .kitchen-placeholder {
          width: 100%;
          height: 175px;
          object-fit: cover;
          display: grid;
          place-items: center;
          background: linear-gradient(135deg, #fff0e4, #f6e6f4, #e9e7fa);
        }

        .kitchen-placeholder {
          font-size: 52px;
        }

        .kitchen-recipe-info {
          padding: 17px 17px 19px;
        }

        .kitchen-category {
          display: inline-block;
          border-radius: 20px;
          padding: 6px 10px;
          background: #f8e8f0;
          color: #b47899;
          font-size: 9px;
          font-weight: 800;
        }

        .kitchen-recipe-info h3 {
          margin: 11px 0 7px;
          color: #655066;
          font-family: Georgia, serif;
          font-size: 19px;
          font-weight: 500;
        }

        .kitchen-recipe-info p {
          color: #a08fa0;
          font-size: 11px;
          line-height: 1.7;
          margin: 0;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .kitchen-see-more {
          display: inline-block;
          margin-top: 15px;
          color: #c17c9f;
          font-size: 10px;
          font-weight: 800;
        }

        .kitchen-favorite {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 35px;
          height: 35px;
          border: none;
          border-radius: 50%;
          background: rgba(255, 255, 255, .94);
          color: #c28ba7;
          font-size: 19px;
          cursor: pointer;
          box-shadow: 0 3px 10px rgba(80, 50, 70, .08);
        }

        .kitchen-favorite.is-favorite {
          color: #e16e9e;
          background: #fff0f5;
        }

        .kitchen-empty {
          text-align: center;
          padding: 55px 20px;
          border: 1px dashed #e8d7e5;
          border-radius: 25px;
          background: linear-gradient(135deg, #fffafd, #f8f5ff);
        }

        .kitchen-empty > span {
          font-size: 43px;
        }

        .kitchen-empty h2 {
          font-family: Georgia, serif;
          color: #715b70;
          font-weight: 500;
          font-size: 22px;
        }

        .kitchen-empty p {
          color: #a28fa0;
          font-size: 12px;
          line-height: 1.7;
          margin: 10px auto 20px;
          max-width: 390px;
        }

        .kitchen-detail {
          background: #fff;
          border: 1px solid #f0e7ee;
          border-radius: 27px;
          padding: 25px;
          box-shadow: 0 8px 25px rgba(120, 90, 115, .05);
        }

        .kitchen-back {
          border: none;
          background: #f8edf4;
          color: #a66f91;
          padding: 10px 15px;
          border-radius: 12px;
          font-size: 11px;
          font-weight: 800;
          cursor: pointer;
          margin-bottom: 20px;
        }

        .kitchen-detail-image,
        .kitchen-detail-placeholder {
          width: 100%;
          max-height: 350px;
          height: 300px;
          object-fit: cover;
          border-radius: 21px;
        }

        .kitchen-detail-placeholder {
          display: grid;
          place-items: center;
          background: linear-gradient(135deg, #fff0e4, #f6e6f4, #e9e7fa);
          font-size: 75px;
        }

        .kitchen-detail-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          padding: 24px 0;
          border-bottom: 1px solid #f1e9ef;
        }

        .kitchen-detail-heading h2 {
          font-family: Georgia, serif;
          font-size: 32px;
          font-weight: 500;
          color: #654f66;
          margin: 10px 0 5px;
        }

        .kitchen-detail-heading p {
          color: #a18da0;
          font-size: 12px;
          line-height: 1.7;
        }

        .detail-favorite {
          position: static;
          width: auto;
          height: auto;
          border-radius: 13px;
          padding: 11px 15px;
          font-size: 11px;
          font-weight: 800;
          white-space: nowrap;
          box-shadow: none;
          background: #fff0f5;
        }

        .kitchen-detail-columns {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin: 23px 0;
        }

        .kitchen-detail-columns article {
          padding: 22px;
          border-radius: 19px;
          background: #fff9fc;
          border: 1px solid #f4e9f0;
        }

        .kitchen-detail-columns article:nth-child(2) {
          background: #f8f6ff;
          border-color: #ece7f6;
        }

        .kitchen-detail-columns h3 {
          font-family: Georgia, serif;
          font-size: 19px;
          font-weight: 500;
          color: #705a70;
          margin: 0 0 15px;
        }

        .kitchen-detail-columns ul {
          padding-left: 19px;
          color: #8d7c8d;
          font-size: 12px;
          line-height: 2;
        }

        .kitchen-preparation,
        .kitchen-detail-columns article > p {
          color: #8d7c8d;
          font-size: 12px;
          line-height: 2;
          white-space: pre-wrap;
        }

        .kitchen-delete {
          border: 1px solid #f0d5df;
          border-radius: 12px;
          background: #fff6f8;
          color: #c17e99;
          padding: 11px 16px;
          font-size: 11px;
          font-weight: 800;
          cursor: pointer;
        }

        @media (max-width: 900px) {
          .kitchen-recipes-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .kitchen-toolbar {
            grid-template-columns: 1fr 1fr;
          }

          .kitchen-search {
            grid-column: 1 / -1;
          }

          .kitchen-filter-button {
            min-height: 42px;
          }
        }

        @media (max-width: 600px) {
          .kitchen-header {
            padding: 25px 20px;
            align-items: flex-start;
            flex-direction: column;
          }

          .kitchen-header::after {
            right: 12px;
            font-size: 85px;
          }

          .kitchen-stats {
            gap: 8px;
          }

          .kitchen-stats > div {
            flex-direction: column;
            align-items: flex-start;
            padding: 12px;
            gap: 7px;
          }

          .kitchen-stats > div > span {
            width: 34px;
            height: 34px;
            font-size: 16px;
          }

          .kitchen-stats strong {
            font-size: 20px;
          }

          .kitchen-stats p {
            font-size: 10px;
          }

          .kitchen-toolbar {
            grid-template-columns: 1fr;
          }

          .kitchen-search {
            grid-column: auto;
          }

          .kitchen-recipes-grid {
            grid-template-columns: 1fr;
          }

          .kitchen-recipe-open > img,
          .kitchen-placeholder {
            height: 210px;
          }

          .kitchen-detail {
            padding: 15px;
          }

          .kitchen-detail-heading {
            align-items: flex-start;
            flex-direction: column;
          }

          .kitchen-detail-columns {
            grid-template-columns: 1fr;
          }

          .kitchen-detail-image,
          .kitchen-detail-placeholder {
            height: 210px;
          }

          .kitchen-section-heading h2 {
            font-size: 21px;
          }

          .kitchen-form {
            padding: 19px;
          }

          .kitchen-form-actions {
            flex-wrap: wrap;
          }
        }
      `}),(0,P.jsxs)(`header`,{className:`kitchen-header`,children:[(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`span`,{className:`kitchen-eyebrow`,children:`UN RINCÓN LLENO DE SABOR ✿`}),(0,P.jsxs)(`h1`,{children:[`Mi cocina `,(0,P.jsx)(`span`,{children:`🍓`})]}),(0,P.jsx)(`p`,{children:`Mis recetas favoritas, mis descubrimientos y un poquito de inspiración.`})]}),(0,P.jsx)(`button`,{className:`kitchen-primary`,onClick:()=>{d(null),l(!c)},children:`+ Nueva receta`})]}),(0,P.jsxs)(`section`,{className:`kitchen-stats`,children:[(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`span`,{children:`🍰`}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`strong`,{children:e.length}),(0,P.jsx)(`p`,{children:`Mis recetas`})]})]}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`span`,{children:`♡`}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`strong`,{children:e.filter(e=>e.favorite).length}),(0,P.jsx)(`p`,{children:`Favoritas`})]})]}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`span`,{children:`✿`}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`strong`,{children:new Set(e.map(e=>e.category)).size}),(0,P.jsx)(`p`,{children:`Categorías`})]})]})]}),c&&(0,P.jsxs)(`form`,{className:`kitchen-form`,onSubmit:ee,children:[(0,P.jsx)(`h2`,{children:`Una receta nueva ✨`}),(0,P.jsx)(`p`,{children:`Vamos a guardar algo delicioso.`}),(0,P.jsx)(`label`,{children:`Nombre de la receta`}),(0,P.jsx)(`input`,{value:f,onChange:e=>p(e.target.value),placeholder:`Ej. Tortitas caseras`,required:!0}),(0,P.jsx)(`label`,{children:`Categoría`}),(0,P.jsx)(`select`,{value:m,onChange:e=>h(e.target.value),children:kr.map(e=>(0,P.jsx)(`option`,{value:e,children:e},e))}),(0,P.jsx)(`label`,{children:`Descripción`}),(0,P.jsx)(`textarea`,{value:g,onChange:e=>v(e.target.value),placeholder:`Cuéntame algo sobre esta receta...`,rows:2}),(0,P.jsx)(`label`,{children:`Ingredientes`}),(0,P.jsx)(`textarea`,{value:y,onChange:e=>b(e.target.value),placeholder:`Escribe los ingredientes, uno por línea...`,rows:5}),(0,P.jsx)(`label`,{children:`Preparación`}),(0,P.jsx)(`textarea`,{value:x,onChange:e=>S(e.target.value),placeholder:`Escribe los pasos de la receta...`,rows:5}),(0,P.jsx)(`label`,{children:`Fotografía de la receta`}),(0,P.jsx)(`input`,{type:`file`,accept:`image/*`,onChange:e=>T(e.target.files?.[0])}),C&&(0,P.jsx)(`img`,{className:`kitchen-image-preview`,src:C,alt:`Vista previa de la receta`}),(0,P.jsxs)(`div`,{className:`kitchen-form-actions`,children:[(0,P.jsx)(`button`,{type:`button`,onClick:E,children:`Cancelar`}),(0,P.jsx)(`button`,{type:`submit`,className:`kitchen-primary`,children:`Guardar receta ♡`})]})]}),u?(0,P.jsxs)(`section`,{className:`kitchen-detail`,children:[(0,P.jsx)(`button`,{className:`kitchen-back`,onClick:()=>d(null),children:`← Volver a mis recetas`}),u.image?(0,P.jsx)(`img`,{className:`kitchen-detail-image`,src:u.image,alt:u.name}):(0,P.jsx)(`div`,{className:`kitchen-detail-placeholder`,children:`🍓`}),(0,P.jsxs)(`div`,{className:`kitchen-detail-heading`,children:[(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`span`,{className:`kitchen-category`,children:u.category}),(0,P.jsx)(`h2`,{children:u.name}),(0,P.jsx)(`p`,{children:u.description})]}),(0,P.jsx)(`button`,{className:`kitchen-favorite detail-favorite ${u.favorite?`is-favorite`:``}`,onClick:()=>te(u.id),children:u.favorite?`♥ Favorita`:`♡ Añadir a favoritas`})]}),(0,P.jsxs)(`div`,{className:`kitchen-detail-columns`,children:[(0,P.jsxs)(`article`,{children:[(0,P.jsx)(`h3`,{children:`🧺 Ingredientes`}),u.ingredients?(0,P.jsx)(`ul`,{children:u.ingredients.split(`
`).filter(Boolean).map((e,t)=>(0,P.jsx)(`li`,{children:e},t))}):(0,P.jsx)(`p`,{children:`Aún no has añadido ingredientes.`})]}),(0,P.jsxs)(`article`,{children:[(0,P.jsx)(`h3`,{children:`👩‍🍳 Preparación`}),(0,P.jsx)(`p`,{className:`kitchen-preparation`,children:u.preparation||`Aún no has añadido los pasos de preparación.`})]})]}),(0,P.jsx)(`button`,{className:`kitchen-delete`,onClick:()=>D(u.id),children:`Eliminar receta`})]}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(`section`,{className:`kitchen-toolbar`,children:[(0,P.jsx)(`input`,{className:`kitchen-search`,value:n,onChange:e=>r(e.target.value),placeholder:`⌕  Buscar una receta...`}),(0,P.jsxs)(`select`,{value:i,onChange:e=>a(e.target.value),children:[(0,P.jsx)(`option`,{value:`Todas`,children:`Todas las categorías`}),kr.map(e=>(0,P.jsx)(`option`,{value:e,children:e},e))]}),(0,P.jsx)(`button`,{className:`kitchen-filter-button ${o?`active`:``}`,onClick:()=>s(!o),children:`♡ Solo favoritas`})]}),(0,P.jsxs)(`div`,{className:`kitchen-section-heading`,children:[(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`span`,{className:`kitchen-eyebrow`,children:`MI PEQUEÑO RECETARIO`}),(0,P.jsxs)(`h2`,{children:[o?`Mis favoritas`:`Todas mis recetas`,` `,(0,P.jsx)(`span`,{children:`♡`})]})]}),(0,P.jsxs)(`span`,{children:[O.length,` recetas`]})]}),O.length===0?(0,P.jsxs)(`div`,{className:`kitchen-empty`,children:[(0,P.jsx)(`span`,{children:`🍓`}),(0,P.jsx)(`h2`,{children:e.length===0?`Tu recetario está esperando...`:`No encontramos recetas`}),(0,P.jsx)(`p`,{children:e.length===0?`Añade tu primera receta y empieza a crear tu colección de cocina.`:`Prueba con otra búsqueda o cambia los filtros.`}),e.length===0&&(0,P.jsx)(`button`,{className:`kitchen-primary`,onClick:()=>l(!0),children:`+ Añadir mi primera receta`})]}):(0,P.jsx)(`div`,{className:`kitchen-recipes-grid`,children:O.map(e=>(0,P.jsxs)(`article`,{className:`kitchen-recipe-card`,children:[(0,P.jsxs)(`button`,{className:`kitchen-recipe-open`,onClick:()=>d(e),children:[e.image?(0,P.jsx)(`img`,{src:e.image,alt:e.name}):(0,P.jsx)(`div`,{className:`kitchen-placeholder`,children:`🍓`}),(0,P.jsxs)(`div`,{className:`kitchen-recipe-info`,children:[(0,P.jsx)(`span`,{className:`kitchen-category`,children:e.category}),(0,P.jsx)(`h3`,{children:e.name}),(0,P.jsx)(`p`,{children:e.description||`Una receta especial para guardar.`}),(0,P.jsx)(`span`,{className:`kitchen-see-more`,children:`Ver receta →`})]})]}),(0,P.jsx)(`button`,{className:`kitchen-favorite ${e.favorite?`is-favorite`:``}`,onClick:()=>te(e.id),"aria-label":e.favorite?`Quitar de favoritas`:`Añadir a favoritas`,children:e.favorite?`♥`:`♡`})]},e.id))})]})]})}var Mr=[`my-life-hub-profile`,`my-life-hub-theme`,`my-life-hub-style`,`my-life-hub-recipes`,`my-life-hub-entertainment`,`my-life-hub-wardrobe`,`my-life-hub-outfits`,`my-life-hub-outfit-diary`,`my-life-hub-home-ideas`,`my-life-hub-home-tasks`,`my-life-hub-home-measurements`,`my-life-hub-organization`,`my-life-hub-collections`,`my-life-hub-wishes`],Nr=[`Perfil y personalización`,`Mi armario y mis conjuntos`,`Diario de conjuntos`,`Mi hogar y mis ideas`,`Mi organización`,`Mis deseos y colecciones`,`Mi cocina y entretenimiento`];function Pr(){let e=(0,_.useRef)(null),[t,n]=(0,_.useState)(``),[r,i]=(0,_.useState)(``);function a(){try{let e={};Mr.forEach(t=>{e[t]=localStorage.getItem(t)});let t={app:`MY LIFE HUB`,version:1,createdAt:new Date().toISOString(),data:e},r=new Blob([JSON.stringify(t,null,2)],{type:`application/json`}),a=URL.createObjectURL(r),o=document.createElement(`a`);o.href=a,o.download=`my-life-hub-copia-${new Date().toISOString().slice(0,10)}.json`,document.body.appendChild(o),o.click(),o.remove(),URL.revokeObjectURL(a),n(`¡Copia de seguridad creada correctamente! ♡`),i(`success`)}catch{n(`No se ha podido crear la copia de seguridad.`),i(`error`)}}async function o(e){let t=e.target.files?.[0];if(t)try{let e=await t.text(),r=JSON.parse(e);if(r.app!==`MY LIFE HUB`||r.version!==1||!r.data||typeof r.data!=`object`||Array.isArray(r.data))throw Error(`Archivo no válido`);let a=Object.entries(r.data).filter(([e,t])=>Mr.includes(e)&&(typeof t==`string`||t===null));if(a.length===0)throw Error(`La copia no contiene datos reconocidos`);if(!window.confirm(`Restaurar esta copia sustituirá los datos actuales de las secciones incluidas. ¿Quieres continuar?`))return;a.forEach(([e,t])=>{t===null?localStorage.removeItem(e):localStorage.setItem(e,String(t))}),n(`¡Copia restaurada! La página se actualizará ahora.`),i(`success`),window.setTimeout(()=>{window.location.reload()},1200)}catch{n(`No se ha podido restaurar el archivo. Comprueba que sea una copia válida de MY LIFE HUB.`),i(`error`)}finally{e.target.value=``}}return(0,P.jsxs)(`main`,{className:`settings-page`,children:[(0,P.jsxs)(`header`,{className:`settings-header`,children:[(0,P.jsx)(`span`,{className:`settings-decoration`,children:`✿`}),(0,P.jsx)(`p`,{className:`settings-eyebrow`,children:`MY LITTLE UNIVERSE`}),(0,P.jsx)(`h1`,{children:`Ajustes`}),(0,P.jsx)(`p`,{children:`Cuida, organiza y protege tu pequeño universo.`})]}),(0,P.jsxs)(`section`,{className:`settings-section`,children:[(0,P.jsxs)(`div`,{className:`settings-section-heading`,children:[(0,P.jsx)(`span`,{children:`☁️`}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`h2`,{children:`Copias de seguridad`}),(0,P.jsx)(`p`,{children:`Tus recuerdos y tus ideas siempre a salvo.`})]})]}),(0,P.jsxs)(`div`,{className:`backup-card`,children:[(0,P.jsx)(`div`,{className:`backup-icon`,children:`♡`}),(0,P.jsxs)(`div`,{className:`backup-content`,children:[(0,P.jsx)(`h3`,{children:`Crear una copia de seguridad`}),(0,P.jsx)(`p`,{children:`Guarda tus datos, tu perfil y tu personalización en un archivo que podrás conservar en tu ordenador.`}),(0,P.jsx)(`button`,{type:`button`,className:`backup-button`,onClick:a,children:`Descargar mi copia ♡`})]})]}),(0,P.jsxs)(`div`,{className:`backup-card`,children:[(0,P.jsx)(`div`,{className:`backup-icon`,children:`↻`}),(0,P.jsxs)(`div`,{className:`backup-content`,children:[(0,P.jsx)(`h3`,{children:`Restaurar una copia`}),(0,P.jsx)(`p`,{children:`Recupera tus datos utilizando una copia de seguridad creada anteriormente.`}),(0,P.jsx)(`button`,{type:`button`,className:`backup-button secondary`,onClick:()=>e.current?.click(),children:`Elegir archivo para restaurar`}),(0,P.jsx)(`input`,{ref:e,type:`file`,accept:`.json,application/json`,onChange:o,hidden:!0})]})]}),t&&(0,P.jsx)(`p`,{className:`backup-message ${r}`,role:`status`,children:t}),(0,P.jsxs)(`div`,{className:`backup-info`,children:[(0,P.jsx)(`span`,{children:`♡`}),(0,P.jsx)(`p`,{children:`Consejo: guarda una copia de seguridad de vez en cuando y conserva el archivo en un lugar seguro. Restaurar una copia puede sustituir los datos actuales.`})]})]}),(0,P.jsxs)(`section`,{className:`settings-section`,children:[(0,P.jsxs)(`div`,{className:`settings-section-heading`,children:[(0,P.jsx)(`span`,{children:`📦`}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`h2`,{children:`¿Qué se guarda?`}),(0,P.jsx)(`p`,{children:`Las secciones incluidas en tu copia de seguridad.`})]})]}),(0,P.jsx)(`div`,{className:`backup-list`,children:Nr.map(e=>(0,P.jsxs)(`div`,{className:`backup-list-item`,children:[(0,P.jsx)(`span`,{children:`♡`}),e]},e))})]}),(0,P.jsx)(`p`,{className:`settings-footer`,children:`MY LIFE HUB · Tu vida, tus ideas, tu pequeño universo ♡`})]})}var Fr=[{icon:`👗`,name:`Mi espacio`,slug:`mi-espacio`,description:`Mi armario digital`,color:`pink`,modules:[`Mi armario`,`Mis conjuntos`,`Mis prendas favoritas`]},{icon:`🏡`,name:`Mi hogar`,slug:`mi-hogar`,description:`Mi habitación y mis ideas`,color:`sage`,modules:[`Mi habitación`,`Decoración e ideas`,`Organización del hogar`]},{icon:`🎁`,name:`Mis deseos`,slug:`mis-deseos`,description:`Wishlist y regalos`,color:`peach`,modules:[`Mi lista de deseos`,`Ideas para regalos`,`Regalos recibidos`]},{icon:`🎧`,name:`Mi entretenimiento`,slug:`mi-entretenimiento`,description:`Música, cine e inspiración`,color:`lavender`,modules:[`Mi música`,`Películas y series`,`Mi banco de inspiración`]},{icon:`📅`,name:`Mi organización`,slug:`mi-organizacion`,description:`Viajes, proyectos y citas`,color:`blue`,modules:[`Mis viajes`,`Mis proyectos`,`Mis citas`]},{icon:`📚`,name:`Mis colecciones`,slug:`mis-colecciones`,description:`Mis libros, objetos y recuerdos`,color:`cream`,modules:[`Mis libros`,`Mis objetos`,`Mis recuerdos`]},{icon:`🍓`,name:`Mi cocina`,slug:`mi-cocina`,description:`Mis recetas favoritas`,color:`rose`,modules:[`Mis recetas`,`Mis recetas favoritas`,`Mi colección de cocina`]}];function Ir(){let e=new Date().toLocaleDateString(`es-ES`,{weekday:`long`,day:`numeric`,month:`long`});return(0,P.jsxs)(`div`,{className:`home-dashboard`,children:[(0,P.jsxs)(`section`,{className:`home-hero`,children:[(0,P.jsxs)(`div`,{className:`home-hero-content`,children:[(0,P.jsxs)(`span`,{className:`home-date`,children:[`☀ `,e]}),(0,P.jsx)(`p`,{className:`eyebrow`,children:`BIENVENIDO A TU PEQUEÑO UNIVERSO ✨`}),(0,P.jsxs)(`h1`,{children:[`Tu vida, tus ideas,`,(0,P.jsx)(`br`,{}),`tu pequeño `,(0,P.jsx)(`em`,{children:`universo.`})]}),(0,P.jsx)(`p`,{className:`home-hero-text`,children:`Todo lo que te gusta, lo que sueñas y lo que quieres organizar, reunido en un mismo lugar.`}),(0,P.jsxs)(En,{to:`/espacios/mi-espacio`,className:`home-hero-button`,children:[`Explorar mi universo `,(0,P.jsx)(`span`,{children:`↗`})]})]}),(0,P.jsxs)(`div`,{className:`home-hero-art`,"aria-hidden":`true`,children:[(0,P.jsx)(`span`,{className:`hero-flower`,children:`✿`}),(0,P.jsx)(`span`,{className:`hero-heart`,children:`♡`}),(0,P.jsx)(`span`,{className:`hero-sparkle`,children:`✧`}),(0,P.jsxs)(`div`,{className:`hero-note`,children:[(0,P.jsx)(`span`,{children:`my little`}),(0,P.jsx)(`strong`,{children:`universe`}),(0,P.jsx)(`span`,{children:`made with love ♡`})]}),(0,P.jsx)(`span`,{className:`hero-star`,children:`✦`})]}),(0,P.jsx)(`span`,{className:`home-hero-caption`,children:`un espacio solo tuyo ♡`})]}),(0,P.jsxs)(`section`,{className:`home-quick-stats`,children:[(0,P.jsxs)(`article`,{className:`home-quick-card quick-pink`,children:[(0,P.jsx)(`span`,{className:`home-quick-icon`,children:`♡`}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`strong`,{children:`Tu pequeño universo`}),(0,P.jsx)(`p`,{children:`Un lugar hecho a tu manera`})]})]}),(0,P.jsxs)(`article`,{className:`home-quick-card quick-lavender`,children:[(0,P.jsx)(`span`,{className:`home-quick-icon`,children:`✿`}),(0,P.jsxs)(`div`,{children:[(0,P.jsxs)(`strong`,{children:[Fr.length,` espacios`]}),(0,P.jsx)(`p`,{children:`Todos tus rincones favoritos`})]})]}),(0,P.jsxs)(`article`,{className:`home-quick-card quick-peach`,children:[(0,P.jsx)(`span`,{className:`home-quick-icon`,children:`✧`}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`strong`,{children:`Mil posibilidades`}),(0,P.jsx)(`p`,{children:`Ideas, planes y recuerdos`})]})]})]}),(0,P.jsxs)(`section`,{className:`home-spaces-section`,id:`espacios`,children:[(0,P.jsxs)(`div`,{className:`home-section-heading`,children:[(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`span`,{className:`home-section-kicker`,children:`TU MUNDO, ORGANIZADO A TU MANERA`}),(0,P.jsxs)(`h2`,{children:[`Explora tus espacios `,(0,P.jsx)(`span`,{children:`♡`})]}),(0,P.jsx)(`p`,{children:`Entra en cualquiera de tus rincones y sigue creando.`})]}),(0,P.jsxs)(`span`,{className:`home-count`,children:[Fr.length,` rincones ✿`]})]}),(0,P.jsx)(`div`,{className:`spaces-grid home-spaces-grid`,children:Fr.map((e,t)=>(0,P.jsxs)(En,{to:`/espacios/${e.slug}`,className:`space-card ${e.color} home-space-card`,children:[(0,P.jsxs)(`div`,{className:`home-space-top`,children:[(0,P.jsx)(`span`,{className:`space-icon`,children:e.icon}),(0,P.jsxs)(`span`,{className:`home-space-number`,children:[`0`,t+1]})]}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`h3`,{children:e.name}),(0,P.jsx)(`p`,{children:e.description})]}),(0,P.jsx)(`span`,{className:`card-arrow`,children:`↗`})]},e.slug))})]}),(0,P.jsxs)(`section`,{className:`home-bottom-grid`,children:[(0,P.jsxs)(`article`,{className:`home-feature-card home-agenda-card`,id:`agenda`,children:[(0,P.jsx)(`div`,{className:`home-feature-decoration`,children:`📅`}),(0,P.jsx)(`span`,{className:`home-section-kicker`,children:`UN POQUITO DE ORGANIZACIÓN`}),(0,P.jsx)(`h2`,{children:`Mis planes y proyectos`}),(0,P.jsx)(`p`,{children:`Viajes, ideas, citas y pequeñas cosas que quieres tener presentes.`}),(0,P.jsxs)(En,{to:`/espacios/mi-organizacion`,className:`home-text-link`,children:[`Ir a mi organización `,(0,P.jsx)(`span`,{children:`↗`})]}),(0,P.jsx)(`span`,{className:`home-feature-sticker`,children:`one thing at a time`})]}),(0,P.jsxs)(`article`,{className:`home-feature-card home-inspiration-card`,id:`favoritos`,children:[(0,P.jsx)(`div`,{className:`home-feature-decoration`,children:`🎧`}),(0,P.jsx)(`span`,{className:`home-section-kicker`,children:`UN RINCÓN PARA SOÑAR`}),(0,P.jsx)(`h2`,{children:`Mis ideas e inspiración`}),(0,P.jsx)(`p`,{children:`Música, películas, recuerdos y todas esas cosas que te encantan.`}),(0,P.jsxs)(En,{to:`/espacios/mi-entretenimiento`,className:`home-text-link`,children:[`Ver mi inspiración `,(0,P.jsx)(`span`,{children:`↗`})]}),(0,P.jsx)(`span`,{className:`home-feature-sticker`,children:`collect little moments ♡`})]})]}),(0,P.jsxs)(`section`,{className:`home-closing-note`,children:[(0,P.jsx)(`span`,{children:`🌷`}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`p`,{className:`home-closing-title`,children:`Este universo es tuyo.`}),(0,P.jsx)(`p`,{children:`Hazlo crecer poquito a poquito, a tu manera.`})]}),(0,P.jsx)(`span`,{className:`home-closing-heart`,children:`♡`})]}),(0,P.jsx)(`footer`,{className:`page-footer`,children:`MY LIFE HUB · my little universe ♡`})]})}function Lr(){let{slug:e}=gt(),t=Fr.find(t=>t.slug===e);return t?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(`section`,{className:`welcome`,children:[(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`p`,{className:`eyebrow`,children:`TU UNIVERSO PERSONAL ✨`}),(0,P.jsxs)(`h1`,{children:[t.icon,` `,(0,P.jsx)(`em`,{children:t.name})]}),(0,P.jsx)(`p`,{className:`welcome-text`,children:t.description})]}),(0,P.jsx)(`div`,{className:`welcome-decoration`,children:t.icon})]}),t.slug===`mi-espacio`?(0,P.jsx)(tr,{}):t.slug===`mi-hogar`?(0,P.jsx)(sr,{}):t.slug===`mis-deseos`?(0,P.jsx)(pr,{}):t.slug===`mi-entretenimiento`?(0,P.jsx)(yr,{}):t.slug===`mi-organizacion`?(0,P.jsx)(wr,{}):t.slug===`mis-colecciones`?(0,P.jsx)(Dr,{}):t.slug===`mi-cocina`?(0,P.jsx)(jr,{}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(`section`,{className:`spaces-section`,style:{marginTop:`35px`},children:[(0,P.jsx)(`div`,{className:`section-heading`,children:(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`p`,{className:`eyebrow`,children:`TU ESPACIO, A TU MANERA`}),(0,P.jsxs)(`h2`,{children:[`Explora tus apartados `,(0,P.jsx)(`span`,{children:`♡`})]})]})}),(0,P.jsx)(`div`,{className:`spaces-grid`,children:t.modules.map((e,n)=>(0,P.jsxs)(`article`,{className:`space-card ${t.color}`,children:[(0,P.jsx)(`div`,{className:`space-icon`,children:[`✿`,`♡`,`✧`][n%3]}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(`h3`,{children:e}),(0,P.jsx)(`p`,{children:`Este apartado tendrá su propio espacio.`})]}),(0,P.jsx)(`span`,{className:`card-arrow`,children:`↗`})]},e))})]}),(0,P.jsxs)(`section`,{className:`panel`,style:{marginTop:`30px`},children:[(0,P.jsx)(`p`,{className:`eyebrow`,children:`POCO A POCO ✨`}),(0,P.jsx)(`h2`,{children:`Estamos preparando este rincón`}),(0,P.jsx)(`p`,{className:`empty-message`,children:`Aquí iremos añadiendo tus herramientas, ideas y contenido. Todo tendrá su propio diseño y podrás personalizarlo.`}),(0,P.jsx)(En,{to:`/`,className:`text-button`,style:{display:`inline-block`,textDecoration:`none`},children:`← Volver al inicio`})]})]}),(0,P.jsx)(`footer`,{className:`page-footer`,children:`MY LIFE HUB · Tu universo, a tu manera ♡`})]}):(0,P.jsx)(Rt,{to:`/`,replace:!0})}function Rr(){return(0,P.jsxs)(`main`,{className:`app-shell`,children:[(0,P.jsx)(Hn,{}),(0,P.jsxs)(`section`,{className:`main-content`,id:`inicio`,children:[(0,P.jsx)(qn,{}),(0,P.jsxs)(Vt,{children:[(0,P.jsx)(zt,{path:`/`,element:(0,P.jsx)(Ir,{})}),(0,P.jsx)(zt,{path:`/ajustes`,element:(0,P.jsx)(Pr,{})}),(0,P.jsx)(zt,{path:`/espacios/:slug`,element:(0,P.jsx)(Lr,{})}),(0,P.jsx)(zt,{path:`*`,element:(0,P.jsx)(Rt,{to:`/`,replace:!0})})]})]}),(0,P.jsx)(Yn,{})]})}(0,Ln.createRoot)(document.getElementById(`root`)).render((0,P.jsx)(_.StrictMode,{children:(0,P.jsx)(Tn,{children:(0,P.jsx)(Rr,{})})}));