var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.iterator;function m(e){return typeof e!=`object`||!e?null:(e=p&&e[p]||e[`@@iterator`],typeof e==`function`?e:null)}var h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var ee=Array.isArray;function S(){}var C={H:null,A:null,T:null,S:null},te=Object.prototype.hasOwnProperty;function ne(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function re(e,t){return ne(e.type,t,e.props)}function ie(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function w(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var ae=/\/+/g;function oe(e,t){return typeof e==`object`&&e&&e.key!=null?w(``+e.key):t.toString(36)}function se(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(S,S):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function ce(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,ce(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+oe(e,0):a,ee(o)?(i=``,c!=null&&(i=c.replace(ae,`$&/`)+`/`),ce(o,r,i,``,function(e){return e})):o!=null&&(ie(o)&&(o=re(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ae,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(ee(e))for(var u=0;u<e.length;u++)a=e[u],s=l+oe(a,u),c+=ce(a,r,i,s,o);else if(u=m(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+oe(a,u++),c+=ce(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return ce(se(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function le(e,t,n){if(e==null)return e;var r=[],i=0;return ce(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ue(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var T=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},E={map:le,forEach:function(e,t,n){le(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return le(e,function(){t++}),t},toArray:function(e){return le(e,function(e){return e})||[]},only:function(e){if(!ie(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=E,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=C,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return C.H.useMemoCache(e)}},e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!te.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return ne(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)te.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return ne(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=ie,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ue}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=function(e){var t=C.T,n={};C.T=n;try{var r=e(),i=C.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(S,T)}catch(e){T(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),C.T=t}},e.unstable_useCacheRefresh=function(){return C.H.useCacheRefresh()},e.use=function(e){return C.H.use(e)},e.useActionState=function(e,t,n){return C.H.useActionState(e,t,n)},e.useCallback=function(e,t){return C.H.useCallback(e,t)},e.useContext=function(e){return C.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return C.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return C.H.useEffect(e,t)},e.useEffectEvent=function(e){return C.H.useEffectEvent(e)},e.useId=function(){return C.H.useId()},e.useImperativeHandle=function(e,t,n){return C.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return C.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return C.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return C.H.useMemo(e,t)},e.useOptimistic=function(e,t){return C.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return C.H.useReducer(e,t,n)},e.useRef=function(e){return C.H.useRef(e)},e.useState=function(e){return C.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return C.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return C.H.useTransition()},e.version=`19.2.8`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,ee||(ee=!0,ie());else{var t=n(l);t!==null&&oe(x,t.startTime-e)}}}var ee=!1,S=-1,C=5,te=-1;function ne(){return g?!0:!(e.unstable_now()-te<C)}function re(){if(g=!1,ee){var t=e.unstable_now();te=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(S),S=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&ne());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&oe(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}}}finally{i?ie():ee=!1}}}var ie;if(typeof y==`function`)ie=function(){y(re)};else if(typeof MessageChannel<`u`){var w=new MessageChannel,ae=w.port2;w.port1.onmessage=re,ie=function(){ae.postMessage(null)}}else ie=function(){_(re,0)};function oe(t,n){S=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):C=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(S),S=-1):h=!0,oe(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,ee||(ee=!0,ie()))),r},e.unstable_shouldYield=ne,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`);function o(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}var s=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function c(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return o(e,t,null,r)},e.flushSync=function(e){var t=s.T,n=i.p;try{if(s.T=null,i.p=2,e)return e()}finally{s.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=c(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=c(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return s.H.useFormState(e,t,n)},e.useFormStatus=function(){return s.H.useHostTransitionStatus()},e.version=`19.2.8`})),m=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}var h=Object.assign,g=Symbol.for(`react.element`),_=Symbol.for(`react.transitional.element`),v=Symbol.for(`react.portal`),y=Symbol.for(`react.fragment`),b=Symbol.for(`react.strict_mode`),x=Symbol.for(`react.profiler`),ee=Symbol.for(`react.consumer`),S=Symbol.for(`react.context`),C=Symbol.for(`react.forward_ref`),te=Symbol.for(`react.suspense`),ne=Symbol.for(`react.suspense_list`),re=Symbol.for(`react.memo`),ie=Symbol.for(`react.lazy`),w=Symbol.for(`react.activity`),ae=Symbol.for(`react.memo_cache_sentinel`),oe=Symbol.iterator;function se(e){return typeof e!=`object`||!e?null:(e=oe&&e[oe]||e[`@@iterator`],typeof e==`function`?e:null)}var ce=Symbol.for(`react.client.reference`);function le(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===ce?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case y:return`Fragment`;case x:return`Profiler`;case b:return`StrictMode`;case te:return`Suspense`;case ne:return`SuspenseList`;case w:return`Activity`}if(typeof e==`object`)switch(e.$$typeof){case v:return`Portal`;case S:return e.displayName||`Context`;case ee:return(e._context.displayName||`Context`)+`.Consumer`;case C:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case re:return t=e.displayName||null,t===null?le(e.type)||`Memo`:t;case ie:t=e._payload,e=e._init;try{return le(e(t))}catch{}}return null}var ue=Array.isArray,T=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,E=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,de={pending:!1,data:null,method:null,action:null},fe=[],pe=-1;function me(e){return{current:e}}function he(e){0>pe||(e.current=fe[pe],fe[pe]=null,pe--)}function D(e,t){pe++,fe[pe]=e.current,e.current=t}var ge=me(null),_e=me(null),ve=me(null),ye=me(null);function be(e,t){switch(D(ve,t),D(_e,e),D(ge,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Vd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Vd(t),e=Hd(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}he(ge),D(ge,e)}function xe(){he(ge),he(_e),he(ve)}function Se(e){e.memoizedState!==null&&D(ye,e);var t=ge.current,n=Hd(t,e.type);t!==n&&(D(_e,e),D(ge,n))}function Ce(e){_e.current===e&&(he(ge),he(_e)),ye.current===e&&(he(ye),Qf._currentValue=de)}var we,Te;function Ee(e){if(we===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);we=t&&t[1]||``,Te=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+we+e+Te}var De=!1;function Oe(e,t){if(!e||De)return``;De=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}e.call(n.prototype)}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{De=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Ee(n):``}function ke(e,t){switch(e.tag){case 26:case 27:case 5:return Ee(e.type);case 16:return Ee(`Lazy`);case 13:return e.child!==t&&t!==null?Ee(`Suspense Fallback`):Ee(`Suspense`);case 19:return Ee(`SuspenseList`);case 0:case 15:return Oe(e.type,!1);case 11:return Oe(e.type.render,!1);case 1:return Oe(e.type,!0);case 31:return Ee(`Activity`);default:return``}}function Ae(e){try{var t=``,n=null;do t+=ke(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var je=Object.prototype.hasOwnProperty,Me=t.unstable_scheduleCallback,Ne=t.unstable_cancelCallback,Pe=t.unstable_shouldYield,Fe=t.unstable_requestPaint,Ie=t.unstable_now,Le=t.unstable_getCurrentPriorityLevel,Re=t.unstable_ImmediatePriority,ze=t.unstable_UserBlockingPriority,Be=t.unstable_NormalPriority,Ve=t.unstable_LowPriority,He=t.unstable_IdlePriority,Ue=t.log,We=t.unstable_setDisableYieldValue,Ge=null,Ke=null;function qe(e){if(typeof Ue==`function`&&We(e),Ke&&typeof Ke.setStrictMode==`function`)try{Ke.setStrictMode(Ge,e)}catch{}}var Je=Math.clz32?Math.clz32:Ze,Ye=Math.log,Xe=Math.LN2;function Ze(e){return e>>>=0,e===0?32:31-(Ye(e)/Xe|0)|0}var Qe=256,$e=262144,et=4194304;function tt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function nt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=tt(n))):i=tt(o):i=tt(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=tt(n))):i=tt(o)):i=tt(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function rt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function it(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function at(){var e=et;return et<<=1,!(et&62914560)&&(et=4194304),e}function ot(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function st(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ct(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-Je(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&lt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function lt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Je(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function ut(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Je(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function dt(e,t){var n=t&-t;return n=n&42?1:ft(n),(n&(e.suspendedLanes|t))===0?n:0}function ft(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function pt(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function mt(){var e=E.p;return e===0?(e=window.event,e===void 0?32:mp(e.type)):e}function ht(e,t){var n=E.p;try{return E.p=e,t()}finally{E.p=n}}var gt=Math.random().toString(36).slice(2),_t=`__reactFiber$`+gt,vt=`__reactProps$`+gt,yt=`__reactContainer$`+gt,bt=`__reactEvents$`+gt,xt=`__reactListeners$`+gt,St=`__reactHandles$`+gt,Ct=`__reactResources$`+gt,wt=`__reactMarker$`+gt;function Tt(e){delete e[_t],delete e[vt],delete e[bt],delete e[xt],delete e[St]}function Et(e){var t=e[_t];if(t)return t;for(var n=e.parentNode;n;){if(t=n[yt]||n[_t]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=df(e);e!==null;){if(n=e[_t])return n;e=df(e)}return t}e=n,n=e.parentNode}return null}function Dt(e){if(e=e[_t]||e[yt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ot(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function kt(e){var t=e[Ct];return t||=e[Ct]={hoistableStyles:new Map,hoistableScripts:new Map},t}function At(e){e[wt]=!0}var jt=new Set,Mt={};function Nt(e,t){Pt(e,t),Pt(e+`Capture`,t)}function Pt(e,t){for(Mt[e]=t,e=0;e<t.length;e++)jt.add(t[e])}var Ft=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),It={},Lt={};function Rt(e){return je.call(Lt,e)?!0:je.call(It,e)?!1:Ft.test(e)?Lt[e]=!0:(It[e]=!0,!1)}function zt(e,t,n){if(Rt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,``+n)}}}function Bt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,``+n)}}function Vt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,``+r)}}function Ht(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function Ut(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function Wt(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Gt(e){if(!e._valueTracker){var t=Ut(e)?`checked`:`value`;e._valueTracker=Wt(e,t,``+e[t])}}function Kt(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Ut(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}function qt(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}var Jt=/[\n"\\]/g;function Yt(e){return e.replace(Jt,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function Xt(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Ht(t)):e.value!==``+Ht(t)&&(e.value=``+Ht(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):Qt(e,o,Ht(n)):Qt(e,o,Ht(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Ht(s):e.removeAttribute(`name`)}function Zt(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){Gt(e);return}n=n==null?``:``+Ht(n),t=t==null?n:``+Ht(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),Gt(e)}function Qt(e,t,n){t===`number`&&qt(e.ownerDocument)===e||e.defaultValue===``+n||(e.defaultValue=``+n)}function $t(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Ht(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function en(e,t,n){if(t!=null&&(t=``+Ht(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n==null?``:``+Ht(n)}function tn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(ue(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=Ht(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),Gt(e)}function nn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var rn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function an(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||rn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function on(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&an(e,a,r)}else for(var o in t)t.hasOwnProperty(o)&&an(e,o,t[o])}function sn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var cn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),ln=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function un(e){return ln.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function dn(){}var fn=null;function pn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var mn=null,hn=null;function gn(e){var t=Dt(e);if(t&&(e=t.stateNode)){var n=e[vt]||null;a:switch(e=t.stateNode,t.type){case`input`:if(Xt(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+Yt(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[vt]||null;if(!a)throw Error(i(90));Xt(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Kt(r)}break a;case`textarea`:en(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&$t(e,!!n.multiple,t,!1)}}}var _n=!1;function vn(e,t,n){if(_n)return e(t,n);_n=!0;try{return e(t)}finally{if(_n=!1,(mn!==null||hn!==null)&&(bu(),mn&&(t=mn,e=hn,hn=mn=null,gn(t),e)))for(t=0;t<e.length;t++)gn(e[t])}}function yn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[vt]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var bn=!(typeof window>`u`||window.document===void 0||window.document.createElement===void 0),xn=!1;if(bn)try{var Sn={};Object.defineProperty(Sn,"passive",{get:function(){xn=!0}}),window.addEventListener(`test`,Sn,Sn),window.removeEventListener(`test`,Sn,Sn)}catch{xn=!1}var Cn=null,wn=null,Tn=null;function En(){if(Tn)return Tn;var e,t=wn,n=t.length,r,i=`value`in Cn?Cn.value:Cn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Tn=i.slice(e,1<r?1-r:void 0)}function Dn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function On(){return!0}function kn(){return!1}function An(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?On:kn,this.isPropagationStopped=kn,this}return h(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=On)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=On)},persist:function(){},isPersistent:On}),t}var jn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},O=An(jn),Mn=h({},jn,{view:0,detail:0}),Nn=An(Mn),Pn,Fn,In,Ln=h({},Mn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Jn,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==In&&(In&&e.type===`mousemove`?(Pn=e.screenX-In.screenX,Fn=e.screenY-In.screenY):Fn=Pn=0,In=e),Pn)},movementY:function(e){return`movementY`in e?e.movementY:Fn}}),Rn=An(Ln),zn=An(h({},Ln,{dataTransfer:0})),Bn=An(h({},Mn,{relatedTarget:0})),Vn=An(h({},jn,{animationName:0,elapsedTime:0,pseudoElement:0})),Hn=An(h({},jn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Un=An(h({},jn,{data:0})),Wn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Gn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Kn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function qn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Kn[e])?!!t[e]:!1}function Jn(){return qn}var Yn=An(h({},Mn,{key:function(e){if(e.key){var t=Wn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Dn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Gn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Jn,charCode:function(e){return e.type===`keypress`?Dn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Dn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),Xn=An(h({},Ln,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),Zn=An(h({},Mn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Jn})),Qn=An(h({},jn,{propertyName:0,elapsedTime:0,pseudoElement:0})),$n=An(h({},Ln,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),er=An(h({},jn,{newState:0,oldState:0})),tr=[9,13,27,32],nr=bn&&`CompositionEvent`in window,rr=null;bn&&`documentMode`in document&&(rr=document.documentMode);var ir=bn&&`TextEvent`in window&&!rr,ar=bn&&(!nr||rr&&8<rr&&11>=rr),or=` `,sr=!1;function cr(e,t){switch(e){case`keyup`:return tr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function lr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var ur=!1;function dr(e,t){switch(e){case`compositionend`:return lr(t);case`keypress`:return t.which===32?(sr=!0,or):null;case`textInput`:return e=t.data,e===or&&sr?null:e;default:return null}}function fr(e,t){if(ur)return e===`compositionend`||!nr&&cr(e,t)?(e=En(),Tn=wn=Cn=null,ur=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return ar&&t.locale!==`ko`?null:t.data;default:return null}}var pr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function mr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!pr[e.type]:t===`textarea`}function hr(e,t,n,r){mn?hn?hn.push(r):hn=[r]:mn=r,t=Ed(t,`onChange`),0<t.length&&(n=new O(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var gr=null,_r=null;function vr(e){yd(e,0)}function yr(e){if(Kt(Ot(e)))return e}function br(e,t){if(e===`change`)return t}var xr=!1;if(bn){var Sr;if(bn){var Cr=`oninput`in document;if(!Cr){var wr=document.createElement(`div`);wr.setAttribute(`oninput`,`return;`),Cr=typeof wr.oninput==`function`}Sr=Cr}else Sr=!1;xr=Sr&&(!document.documentMode||9<document.documentMode)}function Tr(){gr&&(gr.detachEvent(`onpropertychange`,Er),_r=gr=null)}function Er(e){if(e.propertyName===`value`&&yr(_r)){var t=[];hr(t,_r,e,pn(e)),vn(vr,t)}}function Dr(e,t,n){e===`focusin`?(Tr(),gr=t,_r=n,gr.attachEvent(`onpropertychange`,Er)):e===`focusout`&&Tr()}function Or(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return yr(_r)}function kr(e,t){if(e===`click`)return yr(t)}function Ar(e,t){if(e===`input`||e===`change`)return yr(t)}function jr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Mr=typeof Object.is==`function`?Object.is:jr;function Nr(e,t){if(Mr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!je.call(t,i)||!Mr(e[i],t[i]))return!1}return!0}function Pr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Fr(e,t){var n=Pr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Pr(n)}}function Ir(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ir(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Lr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=qt(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=qt(e.document)}return t}function Rr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var zr=bn&&`documentMode`in document&&11>=document.documentMode,Br=null,Vr=null,Hr=null,Ur=!1;function Wr(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ur||Br==null||Br!==qt(r)||(r=Br,`selectionStart`in r&&Rr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Hr&&Nr(Hr,r)||(Hr=r,r=Ed(Vr,`onSelect`),0<r.length&&(t=new O(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Br)))}function Gr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Kr={animationend:Gr(`Animation`,`AnimationEnd`),animationiteration:Gr(`Animation`,`AnimationIteration`),animationstart:Gr(`Animation`,`AnimationStart`),transitionrun:Gr(`Transition`,`TransitionRun`),transitionstart:Gr(`Transition`,`TransitionStart`),transitioncancel:Gr(`Transition`,`TransitionCancel`),transitionend:Gr(`Transition`,`TransitionEnd`)},qr={},Jr={};bn&&(Jr=document.createElement(`div`).style,`AnimationEvent`in window||(delete Kr.animationend.animation,delete Kr.animationiteration.animation,delete Kr.animationstart.animation),`TransitionEvent`in window||delete Kr.transitionend.transition);function Yr(e){if(qr[e])return qr[e];if(!Kr[e])return e;var t=Kr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Jr)return qr[e]=t[n];return e}var Xr=Yr(`animationend`),Zr=Yr(`animationiteration`),Qr=Yr(`animationstart`),$r=Yr(`transitionrun`),k=Yr(`transitionstart`),ei=Yr(`transitioncancel`),ti=Yr(`transitionend`),ni=new Map,ri=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);ri.push(`scrollEnd`);function ii(e,t){ni.set(e,t),Nt(t,[e])}var ai=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},oi=[],si=0,ci=0;function li(){for(var e=si,t=ci=si=0;t<e;){var n=oi[t];oi[t++]=null;var r=oi[t];oi[t++]=null;var i=oi[t];oi[t++]=null;var a=oi[t];if(oi[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&pi(n,i,a)}}function ui(e,t,n,r){oi[si++]=e,oi[si++]=t,oi[si++]=n,oi[si++]=r,ci|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function di(e,t,n,r){return ui(e,t,n,r),mi(e)}function fi(e,t){return ui(e,null,null,t),mi(e)}function pi(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-Je(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function mi(e){if(50<du)throw du=0,fu=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var hi={};function gi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function A(e,t,n,r){return new gi(e,t,n,r)}function _i(e){return e=e.prototype,!(!e||!e.isReactComponent)}function vi(e,t){var n=e.alternate;return n===null?(n=A(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function yi(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function bi(e,t,n,r,a,o){var s=0;if(r=e,typeof e==`function`)_i(e)&&(s=1);else if(typeof e==`string`)s=Uf(e,n,ge.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(e){case w:return e=A(31,n,t,a),e.elementType=w,e.lanes=o,e;case y:return xi(n.children,a,o,t);case b:s=8,a|=24;break;case x:return e=A(12,n,t,a|2),e.elementType=x,e.lanes=o,e;case te:return e=A(13,n,t,a),e.elementType=te,e.lanes=o,e;case ne:return e=A(19,n,t,a),e.elementType=ne,e.lanes=o,e;default:if(typeof e==`object`&&e)switch(e.$$typeof){case S:s=10;break a;case ee:s=9;break a;case C:s=11;break a;case re:s=14;break a;case ie:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=A(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function xi(e,t,n,r){return e=A(7,e,r,t),e.lanes=n,e}function Si(e,t,n){return e=A(6,e,null,t),e.lanes=n,e}function Ci(e){var t=A(18,null,null,0);return t.stateNode=e,t}function wi(e,t,n){return t=A(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Ti=new WeakMap;function Ei(e,t){if(typeof e==`object`&&e){var n=Ti.get(e);return n===void 0?(t={value:e,source:t,stack:Ae(t)},Ti.set(e,t),t):n}return{value:e,source:t,stack:Ae(t)}}var Di=[],Oi=0,ki=null,Ai=0,j=[],ji=0,Mi=null,Ni=1,Pi=``;function Fi(e,t){Di[Oi++]=Ai,Di[Oi++]=ki,ki=e,Ai=t}function Ii(e,t,n){j[ji++]=Ni,j[ji++]=Pi,j[ji++]=Mi,Mi=e;var r=Ni;e=Pi;var i=32-Je(r)-1;r&=~(1<<i),n+=1;var a=32-Je(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Ni=1<<32-Je(t)+i|n<<i|r,Pi=a+e}else Ni=1<<a|n<<i|r,Pi=e}function Li(e){e.return!==null&&(Fi(e,1),Ii(e,1,0))}function M(e){for(;e===ki;)ki=Di[--Oi],Di[Oi]=null,Ai=Di[--Oi],Di[Oi]=null;for(;e===Mi;)Mi=j[--ji],j[ji]=null,Pi=j[--ji],j[ji]=null,Ni=j[--ji],j[ji]=null}function Ri(e,t){j[ji++]=Ni,j[ji++]=Pi,j[ji++]=Mi,Ni=t.id,Pi=t.overflow,Mi=e}var N=null,P=null,F=!1,zi=null,I=!1,Bi=Error(i(519));function Vi(e){throw qi(Ei(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),Bi}function Hi(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[_t]=e,t[vt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<_d.length;n++)Q(_d[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),Zt(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),tn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||Md(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=dn),t=!0):t=!1,t||Vi(e,!0)}function Ui(e){for(N=e.return;N;)switch(N.tag){case 5:case 31:case 13:I=!1;return;case 27:case 3:I=!0;return;default:N=N.return}}function Wi(e){if(e!==N)return!1;if(!F)return Ui(e),F=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||Ud(e.type,e.memoizedProps)),n=!n),n&&P&&Vi(e),Ui(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));P=uf(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));P=uf(e)}else t===27?(t=P,Zd(e.type)?(e=lf,lf=null,P=e):P=t):P=N?cf(e.stateNode.nextSibling):null;return!0}function Gi(){P=N=null,F=!1}function Ki(){var e=zi;return e!==null&&(Zl===null?Zl=e:Zl.push.apply(Zl,e),zi=null),e}function qi(e){zi===null?zi=[e]:zi.push(e)}var Ji=me(null),Yi=null,Xi=null;function Zi(e,t,n){D(Ji,t._currentValue),t._currentValue=n}function Qi(e){e._currentValue=Ji.current,he(Ji)}function $i(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function ea(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),$i(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),$i(s,n,e),s=null}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function ta(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Mr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===ye.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[Qf]:e.push(Qf))}a=a.return}e!==null&&ea(t,e,n,r),t.flags|=262144}function na(e){for(e=e.firstContext;e!==null;){if(!Mr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ra(e){Yi=e,Xi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ia(e){return oa(Yi,e)}function aa(e,t){return Yi===null&&ra(e),oa(e,t)}function oa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Xi===null){if(e===null)throw Error(i(308));Xi=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Xi=Xi.next=t;return n}var sa=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},ca=t.unstable_scheduleCallback,la=t.unstable_NormalPriority,L={$$typeof:S,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ua(){return{controller:new sa,data:new Map,refCount:0}}function da(e){e.refCount--,e.refCount===0&&ca(la,function(){e.controller.abort()})}var fa=null,pa=0,ma=0,ha=null;function ga(e,t){if(fa===null){var n=fa=[];pa=0,ma=dd(),ha={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return pa++,t.then(_a,_a),t}function _a(){if(--pa===0&&fa!==null){ha!==null&&(ha.status=`fulfilled`);var e=fa;fa=null,ma=0,ha=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function va(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var ya=T.S;T.S=function(e,t){eu=Ie(),typeof t==`object`&&t&&typeof t.then==`function`&&ga(e,t),ya!==null&&ya(e,t)};var ba=me(null);function xa(){var e=ba.current;return e===null?K.pooledCache:e}function Sa(e,t){t===null?D(ba,ba.current):D(ba,t.pool)}function Ca(){var e=xa();return e===null?null:{parent:L._currentValue,pool:e}}var wa=Error(i(460)),Ta=Error(i(474)),Ea=Error(i(542)),Da={then:function(){}};function Oa(e){return e=e.status,e===`fulfilled`||e===`rejected`}function ka(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(dn,dn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Na(e),e;default:if(typeof t.status==`string`)t.then(dn,dn);else{if(e=K,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Na(e),e}throw ja=t,wa}}function Aa(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(ja=e,wa):e}}var ja=null;function Ma(){if(ja===null)throw Error(i(459));var e=ja;return ja=null,e}function Na(e){if(e===wa||e===Ea)throw Error(i(483))}var Pa=null,Fa=0;function Ia(e){var t=Fa;return Fa+=1,Pa===null&&(Pa=[]),ka(Pa,e,t)}function La(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function Ra(e,t){throw t.$$typeof===g?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function za(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=vi(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=67108866,n):(r=r.index,r<n?(t.flags|=67108866,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=67108866),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Si(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===y?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===ie&&Aa(i)===t.type)?(t=a(t,n.props),La(t,n),t.return=e,t):(t=bi(n.type,n.key,n.props,null,e.mode,r),La(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=wi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=xi(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Si(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case _:return n=bi(t.type,t.key,t.props,null,e.mode,n),La(n,t),n.return=e,n;case v:return t=wi(t,e.mode,n),t.return=e,t;case ie:return t=Aa(t),f(e,t,n)}if(ue(t)||se(t))return t=xi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,Ia(t),n);if(t.$$typeof===S)return f(e,aa(e,t),n);Ra(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case _:return n.key===i?l(e,t,n,r):null;case v:return n.key===i?u(e,t,n,r):null;case ie:return n=Aa(n),p(e,t,n,r)}if(ue(n)||se(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,Ia(n),r);if(n.$$typeof===S)return p(e,t,aa(e,n),r);Ra(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case _:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case v:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case ie:return r=Aa(r),m(e,t,n,r,i)}if(ue(r)||se(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,Ia(r),i);if(r.$$typeof===S)return m(e,t,n,aa(t,r),i);Ra(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),F&&Fi(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return F&&Fi(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),F&&Fi(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),F&&Fi(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return F&&Fi(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),F&&Fi(a,g),u}function b(e,r,o,c){if(typeof o==`object`&&o&&o.type===y&&o.key===null&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case _:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===y){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===ie&&Aa(l)===r.type){n(e,r.sibling),c=a(r,o.props),La(c,o),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}o.type===y?(c=xi(o.props.children,e.mode,c,o.key),c.return=e,e=c):(c=bi(o.type,o.key,o.props,null,e.mode,c),La(c,o),c.return=e,e=c)}return s(e);case v:a:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}c=wi(o,e.mode,c),c.return=e,e=c}return s(e);case ie:return o=Aa(o),b(e,r,o,c)}if(ue(o))return h(e,r,o,c);if(se(o)){if(l=se(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return b(e,r,Ia(o),c);if(o.$$typeof===S)return b(e,r,aa(e,o),c);Ra(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=Si(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{Fa=0;var i=b(e,t,n,r);return Pa=null,i}catch(t){if(t===wa||t===Ea)throw t;var a=A(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var Ba=za(!0),Va=za(!1),Ha=!1;function Ua(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Wa(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ga(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ka(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,G&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=mi(e),pi(e,null,n),t}return ui(e,r,t,n),mi(e)}function qa(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ut(e,n)}}function Ja(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Ya=!1;function Xa(){if(Ya){var e=ha;if(e!==null)throw e}}function Za(e,t,n,r){Ya=!1;var i=e.updateQueue;Ha=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(J&f)===f:(r&f)===f){f!==0&&f===ma&&(Ya=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var m=e,g=s;f=t;var _=n;switch(g.tag){case 1:if(m=g.payload,typeof m==`function`){d=m.call(_,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=g.payload,f=typeof m==`function`?m.call(_,d,f):m,f==null)break a;d=h({},d,f);break a;case 2:Ha=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),Gl|=o,e.lanes=o,e.memoizedState=d}}function Qa(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function $a(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Qa(n[e],t)}var eo=me(null),to=me(0);function no(e,t){e=Wl,D(to,e),D(eo,t),Wl=e|t.baseLanes}function ro(){D(to,Wl),D(eo,eo.current)}function io(){Wl=to.current,he(eo),he(to)}var ao=me(null),oo=null;function so(e){var t=e.alternate;D(R,R.current&1),D(ao,e),oo===null&&(t===null||eo.current!==null||t.memoizedState!==null)&&(oo=e)}function co(e){D(R,R.current),D(ao,e),oo===null&&(oo=e)}function lo(e){e.tag===22?(D(R,R.current),D(ao,e),oo===null&&(oo=e)):uo(e)}function uo(){D(R,R.current),D(ao,ao.current)}function fo(e){he(ao),oo===e&&(oo=null),he(R)}var R=me(0);function po(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||af(n)||of(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder===`forwards`||t.memoizedProps.revealOrder===`backwards`||t.memoizedProps.revealOrder===`unstable_legacy-backwards`||t.memoizedProps.revealOrder===`together`)){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var mo=0,z=null,B=null,ho=null,go=!1,_o=!1,vo=!1,yo=0,bo=0,xo=null,So=0;function V(){throw Error(i(321))}function Co(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Mr(e[n],t[n]))return!1;return!0}function wo(e,t,n,r,i,a){return mo=a,z=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,T.H=e===null||e.memoizedState===null?Bs:Vs,vo=!1,a=n(r,i),vo=!1,_o&&(a=Eo(t,n,r,i)),To(e),a}function To(e){T.H=zs;var t=B!==null&&B.next!==null;if(mo=0,ho=B=z=null,go=!1,bo=0,xo=null,t)throw Error(i(300));e===null||ic||(e=e.dependencies,e!==null&&na(e)&&(ic=!0))}function Eo(e,t,n,r){z=e;var a=0;do{if(_o&&(xo=null),bo=0,_o=!1,25<=a)throw Error(i(301));if(a+=1,ho=B=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}T.H=Hs,o=t(n,r)}while(_o);return o}function Do(){var e=T.H,t=e.useState()[0];return t=typeof t.then==`function`?No(t):t,e=e.useState()[0],(B===null?null:B.memoizedState)!==e&&(z.flags|=1024),t}function Oo(){var e=yo!==0;return yo=0,e}function ko(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Ao(e){if(go){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}go=!1}mo=0,ho=B=z=null,_o=!1,bo=yo=0,xo=null}function jo(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ho===null?z.memoizedState=ho=e:ho=ho.next=e,ho}function H(){if(B===null){var e=z.alternate;e=e===null?null:e.memoizedState}else e=B.next;var t=ho===null?z.memoizedState:ho.next;if(t!==null)ho=t,B=e;else{if(e===null)throw z.alternate===null?Error(i(467)):Error(i(310));B=e,e={memoizedState:B.memoizedState,baseState:B.baseState,baseQueue:B.baseQueue,queue:B.queue,next:null},ho===null?z.memoizedState=ho=e:ho=ho.next=e}return ho}function Mo(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function No(e){var t=bo;return bo+=1,xo===null&&(xo=[]),e=ka(xo,e,t),t=z,(ho===null?t.memoizedState:ho.next)===null&&(t=t.alternate,T.H=t===null||t.memoizedState===null?Bs:Vs),e}function Po(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return No(e);if(e.$$typeof===S)return ia(e)}throw Error(i(438,String(e)))}function Fo(e){var t=null,n=z.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=z.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=Mo(),z.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ae;return t.index++,n}function Io(e,t){return typeof t==`function`?t(e):t}function Lo(e){return Ro(H(),B,e)}function Ro(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(mo&f)===f:(J&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===ma&&(d=!0);else if((mo&p)===p){u=u.next,p===ma&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,z.lanes|=p,Gl|=p;f=u.action,vo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,z.lanes|=f,Gl|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Mr(o,e.memoizedState)&&(ic=!0,d&&(n=ha,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function zo(e){var t=H(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Mr(o,t.memoizedState)||(ic=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Bo(e,t,n){var r=z,a=H(),o=F;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Mr((B||a).memoizedState,n);if(s&&(a.memoizedState=n,ic=!0),a=a.queue,ds(Uo.bind(null,r,a,e),[e]),a.getSnapshot!==t||s||ho!==null&&ho.memoizedState.tag&1){if(r.flags|=2048,os(9,{destroy:void 0},Ho.bind(null,r,a,n,t),null),K===null)throw Error(i(349));o||mo&127||Vo(r,t,n)}return n}function Vo(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=z.updateQueue,t===null?(t=Mo(),z.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Ho(e,t,n,r){t.value=n,t.getSnapshot=r,Wo(t)&&Go(e)}function Uo(e,t,n){return n(function(){Wo(t)&&Go(e)})}function Wo(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Mr(e,n)}catch{return!0}}function Go(e){var t=fi(e,2);t!==null&&hu(t,e,2)}function Ko(e){var t=jo();if(typeof e==`function`){var n=e;if(e=n(),vo){qe(!0);try{n()}finally{qe(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Io,lastRenderedState:e},t}function qo(e,t,n,r){return e.baseState=n,Ro(e,B,typeof r==`function`?r:Io)}function Jo(e,t,n,r,a){if(Is(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};T.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Yo(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Yo(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=T.T,o={};T.T=o;try{var s=n(i,r),c=T.S;c!==null&&c(o,s),Xo(e,t,s)}catch(n){Qo(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),T.T=a}}else try{a=n(i,r),Xo(e,t,a)}catch(n){Qo(e,t,n)}}function Xo(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Zo(e,t,n)},function(n){return Qo(e,t,n)}):Zo(e,t,n)}function Zo(e,t,n){t.status=`fulfilled`,t.value=n,$o(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Yo(e,n)))}function Qo(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,$o(t),t=t.next;while(t!==r)}e.action=null}function $o(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function es(e,t){return t}function ts(e,t){if(F){var n=K.formState;if(n!==null){a:{var r=z;if(F){if(P){b:{for(var i=P,a=I;i.nodeType!==8;){if(!a){i=null;break b}if(i=cf(i.nextSibling),i===null){i=null;break b}}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){P=cf(i.nextSibling),r=i.data===`F!`;break a}}Vi(r)}r=!1}r&&(t=n[0])}}return n=jo(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:es,lastRenderedState:t},n.queue=r,n=Ns.bind(null,z,r),r.dispatch=n,r=Ko(!1),a=Fs.bind(null,z,!1,r.queue),r=jo(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Jo.bind(null,z,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function ns(e){return rs(H(),B,e)}function rs(e,t,n){if(t=Ro(e,t,es)[0],e=Lo(Io)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=No(t)}catch(e){throw e===wa?Ea:e}else r=t;t=H();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(z.flags|=2048,os(9,{destroy:void 0},is.bind(null,i,n),null)),[r,a,e]}function is(e,t){e.action=t}function as(e){var t=H(),n=B;if(n!==null)return rs(t,n,e);H(),t=t.memoizedState,n=H();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function os(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=z.updateQueue,t===null&&(t=Mo(),z.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function ss(){return H().memoizedState}function cs(e,t,n,r){var i=jo();z.flags|=e,i.memoizedState=os(1|t,{destroy:void 0},n,r===void 0?null:r)}function ls(e,t,n,r){var i=H();r=r===void 0?null:r;var a=i.memoizedState.inst;B!==null&&r!==null&&Co(r,B.memoizedState.deps)?i.memoizedState=os(t,a,n,r):(z.flags|=e,i.memoizedState=os(1|t,a,n,r))}function us(e,t){cs(8390656,8,e,t)}function ds(e,t){ls(2048,8,e,t)}function fs(e){z.flags|=4;var t=z.updateQueue;if(t===null)t=Mo(),z.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function ps(e){var t=H().memoizedState;return fs({ref:t,nextImpl:e}),function(){if(G&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function ms(e,t){return ls(4,2,e,t)}function hs(e,t){return ls(4,4,e,t)}function gs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function _s(e,t,n){n=n==null?null:n.concat([e]),ls(4,4,gs.bind(null,t,e),n)}function vs(){}function ys(e,t){var n=H();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Co(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function bs(e,t){var n=H();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Co(t,r[1]))return r[0];if(r=e(),vo){qe(!0);try{e()}finally{qe(!1)}}return n.memoizedState=[r,t],r}function xs(e,t,n){return n===void 0||mo&1073741824&&!(J&261930)?e.memoizedState=t:(e.memoizedState=n,e=mu(),z.lanes|=e,Gl|=e,n)}function Ss(e,t,n,r){return Mr(n,t)?n:eo.current===null?!(mo&42)||mo&1073741824&&!(J&261930)?(ic=!0,e.memoizedState=n):(e=mu(),z.lanes|=e,Gl|=e,t):(e=xs(e,n,r),Mr(e,t)||(ic=!0),e)}function Cs(e,t,n,r,i){var a=E.p;E.p=a!==0&&8>a?a:8;var o=T.T,s={};T.T=s,Fs(e,!1,t,n);try{var c=i(),l=T.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?Ps(e,t,va(c,r),pu(e)):Ps(e,t,r,pu(e))}catch(n){Ps(e,t,{then:function(){},status:`rejected`,reason:n},pu())}finally{E.p=a,o!==null&&s.types!==null&&(o.types=s.types),T.T=o}}function ws(){}function Ts(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=Es(e).queue;Cs(e,a,t,de,n===null?ws:function(){return Ds(e),n(r)})}function Es(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:de,baseState:de,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Io,lastRenderedState:de},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Io,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Ds(e){var t=Es(e);t.next===null&&(t=e.alternate.memoizedState),Ps(e,t.next.queue,{},pu())}function Os(){return ia(Qf)}function ks(){return H().memoizedState}function As(){return H().memoizedState}function js(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=pu();e=Ga(n);var r=Ka(t,e,n);r!==null&&(hu(r,t,n),qa(r,t,n)),t={cache:ua()},e.payload=t;return}t=t.return}}function Ms(e,t,n){var r=pu();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Is(e)?Ls(t,n):(n=di(e,t,n,r),n!==null&&(hu(n,e,r),Rs(n,t,r)))}function Ns(e,t,n){Ps(e,t,n,pu())}function Ps(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Is(e))Ls(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Mr(s,o))return ui(e,t,i,0),K===null&&li(),!1}catch{}if(n=di(e,t,i,r),n!==null)return hu(n,e,r),Rs(n,t,r),!0}return!1}function Fs(e,t,n,r){if(r={lane:2,revertLane:dd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Is(e)){if(t)throw Error(i(479))}else t=di(e,n,r,2),t!==null&&hu(t,e,2)}function Is(e){var t=e.alternate;return e===z||t!==null&&t===z}function Ls(e,t){_o=go=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Rs(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ut(e,n)}}var zs={readContext:ia,use:Po,useCallback:V,useContext:V,useEffect:V,useImperativeHandle:V,useLayoutEffect:V,useInsertionEffect:V,useMemo:V,useReducer:V,useRef:V,useState:V,useDebugValue:V,useDeferredValue:V,useTransition:V,useSyncExternalStore:V,useId:V,useHostTransitionStatus:V,useFormState:V,useActionState:V,useOptimistic:V,useMemoCache:V,useCacheRefresh:V};zs.useEffectEvent=V;var Bs={readContext:ia,use:Po,useCallback:function(e,t){return jo().memoizedState=[e,t===void 0?null:t],e},useContext:ia,useEffect:us,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),cs(4194308,4,gs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return cs(4194308,4,e,t)},useInsertionEffect:function(e,t){cs(4,2,e,t)},useMemo:function(e,t){var n=jo();t=t===void 0?null:t;var r=e();if(vo){qe(!0);try{e()}finally{qe(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=jo();if(n!==void 0){var i=n(t);if(vo){qe(!0);try{n(t)}finally{qe(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=Ms.bind(null,z,e),[r.memoizedState,e]},useRef:function(e){var t=jo();return e={current:e},t.memoizedState=e},useState:function(e){e=Ko(e);var t=e.queue,n=Ns.bind(null,z,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:vs,useDeferredValue:function(e,t){return xs(jo(),e,t)},useTransition:function(){var e=Ko(!1);return e=Cs.bind(null,z,e.queue,!0,!1),jo().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=z,a=jo();if(F){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),K===null)throw Error(i(349));J&127||Vo(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,us(Uo.bind(null,r,o,e),[e]),r.flags|=2048,os(9,{destroy:void 0},Ho.bind(null,r,o,n,t),null),n},useId:function(){var e=jo(),t=K.identifierPrefix;if(F){var n=Pi,r=Ni;n=(r&~(1<<32-Je(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=yo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=So++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:Os,useFormState:ts,useActionState:ts,useOptimistic:function(e){var t=jo();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Fs.bind(null,z,!0,n),n.dispatch=t,[e,t]},useMemoCache:Fo,useCacheRefresh:function(){return jo().memoizedState=js.bind(null,z)},useEffectEvent:function(e){var t=jo(),n={impl:e};return t.memoizedState=n,function(){if(G&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},Vs={readContext:ia,use:Po,useCallback:ys,useContext:ia,useEffect:ds,useImperativeHandle:_s,useInsertionEffect:ms,useLayoutEffect:hs,useMemo:bs,useReducer:Lo,useRef:ss,useState:function(){return Lo(Io)},useDebugValue:vs,useDeferredValue:function(e,t){return Ss(H(),B.memoizedState,e,t)},useTransition:function(){var e=Lo(Io)[0],t=H().memoizedState;return[typeof e==`boolean`?e:No(e),t]},useSyncExternalStore:Bo,useId:ks,useHostTransitionStatus:Os,useFormState:ns,useActionState:ns,useOptimistic:function(e,t){return qo(H(),B,e,t)},useMemoCache:Fo,useCacheRefresh:As};Vs.useEffectEvent=ps;var Hs={readContext:ia,use:Po,useCallback:ys,useContext:ia,useEffect:ds,useImperativeHandle:_s,useInsertionEffect:ms,useLayoutEffect:hs,useMemo:bs,useReducer:zo,useRef:ss,useState:function(){return zo(Io)},useDebugValue:vs,useDeferredValue:function(e,t){var n=H();return B===null?xs(n,e,t):Ss(n,B.memoizedState,e,t)},useTransition:function(){var e=zo(Io)[0],t=H().memoizedState;return[typeof e==`boolean`?e:No(e),t]},useSyncExternalStore:Bo,useId:ks,useHostTransitionStatus:Os,useFormState:as,useActionState:as,useOptimistic:function(e,t){var n=H();return B===null?(n.baseState=e,[e,n.queue.dispatch]):qo(n,B,e,t)},useMemoCache:Fo,useCacheRefresh:As};Hs.useEffectEvent=ps;function Us(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:h({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Ws={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=pu(),i=Ga(r);i.payload=t,n!=null&&(i.callback=n),t=Ka(e,i,r),t!==null&&(hu(t,e,r),qa(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=pu(),i=Ga(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Ka(e,i,r),t!==null&&(hu(t,e,r),qa(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=pu(),r=Ga(n);r.tag=2,t!=null&&(r.callback=t),t=Ka(e,r,n),t!==null&&(hu(t,e,n),qa(t,e,n))}};function Gs(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Nr(n,r)||!Nr(i,a):!0}function Ks(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Ws.enqueueReplaceState(t,t.state,null)}function qs(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=h({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Js(e){ai(e)}function Ys(e){console.error(e)}function Xs(e){ai(e)}function Zs(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Qs(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function $s(e,t,n){return n=Ga(n),n.tag=3,n.payload={element:null},n.callback=function(){Zs(e,t)},n}function ec(e){return e=Ga(e),e.tag=3,e}function tc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Qs(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Qs(t,n,r),typeof i!=`function`&&(ru===null?ru=new Set([this]):ru.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function nc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&ta(t,n,a,!0),n=ao.current,n!==null){switch(n.tag){case 31:case 13:return oo===null?Du():n.alternate===null&&X===0&&(X=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Da?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),Gu(e,r,a)),!1;case 22:return n.flags|=65536,r===Da?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),Gu(e,r,a)),!1}throw Error(i(435,n.tag))}return Gu(e,r,a),Du(),!1}if(F)return t=ao.current,t===null?(r!==Bi&&(t=Error(i(423),{cause:r}),qi(Ei(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Ei(r,n),a=$s(e.stateNode,r,a),Ja(e,a),X!==4&&(X=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==Bi&&(e=Error(i(422),{cause:r}),qi(Ei(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Ei(o,n),Xl===null?Xl=[o]:Xl.push(o),X!==4&&(X=2),t===null)return!0;r=Ei(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=$s(n.stateNode,r,e),Ja(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(ru===null||!ru.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=ec(a),tc(a,e,n,r),Ja(n,a),!1}n=n.return}while(n!==null);return!1}var rc=Error(i(461)),ic=!1;function ac(e,t,n,r){t.child=e===null?Va(t,null,n,r):Ba(t,e.child,n,r)}function oc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return ra(t),r=wo(e,t,n,o,a,i),s=Oo(),e!==null&&!ic?(ko(e,t,i),Ac(e,t,i)):(F&&s&&Li(t),t.flags|=1,ac(e,t,r,i),t.child)}function sc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!_i(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,cc(e,t,a,r,i)):(e=bi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!jc(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Nr:n,n(o,r)&&e.ref===t.ref)return Ac(e,t,i)}return t.flags|=1,e=vi(a,r),e.ref=t.ref,e.return=t,t.child=e}function cc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Nr(a,r)&&e.ref===t.ref){if(ic=!1,t.pendingProps=r=a,jc(e,i))e.flags&131072&&(ic=!0);else return t.lanes=e.lanes,Ac(e,t,i)}}return gc(e,t,n,r,i)}function lc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return dc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Sa(t,a===null?null:a.cachePool),a===null?ro():no(t,a),lo(t);else return r=t.lanes=536870912,dc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Sa(t,null),ro(),uo(t)):(Sa(t,a.cachePool),no(t,a),uo(t),t.memoizedState=null);return ac(e,t,i,n),t.child}function uc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function dc(e,t,n,r,i){var a=xa();return a=a===null?null:{parent:L._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Sa(t,null),ro(),lo(t),e!==null&&ta(e,t,r,!0),t.childLanes=i,null}function fc(e,t){return t=Tc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function pc(e,t,n){return Ba(t,e.child,null,n),e=fc(t,t.pendingProps),e.flags|=2,fo(t),t.memoizedState=null,e}function mc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(F){if(r.mode===`hidden`)return e=fc(t,r),t.lanes=536870912,uc(null,e);if(co(t),(e=P)?(e=rf(e,I),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Mi===null?null:{id:Ni,overflow:Pi},retryLane:536870912,hydrationErrors:null},n=Ci(e),n.return=t,t.child=n,N=t,P=null)):e=null,e===null)throw Vi(t);return t.lanes=536870912,null}return fc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(co(t),a){if(t.flags&256)t.flags&=-257,t=pc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(ic||ta(e,t,n,!1),a=(n&e.childLanes)!==0,ic||a){if(r=K,r!==null&&(s=dt(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,fi(e,s),hu(r,e,s),rc;Du(),t=pc(e,t,n)}else e=o.treeContext,P=cf(s.nextSibling),N=t,F=!0,zi=null,I=!1,e!==null&&Ri(t,e),t=fc(t,r),t.flags|=4096;return t}return e=vi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function hc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function gc(e,t,n,r,i){return ra(t),n=wo(e,t,n,r,void 0,i),r=Oo(),e!==null&&!ic?(ko(e,t,i),Ac(e,t,i)):(F&&r&&Li(t),t.flags|=1,ac(e,t,n,i),t.child)}function _c(e,t,n,r,i,a){return ra(t),t.updateQueue=null,n=Eo(t,r,n,i),To(e),r=Oo(),e!==null&&!ic?(ko(e,t,a),Ac(e,t,a)):(F&&r&&Li(t),t.flags|=1,ac(e,t,n,a),t.child)}function vc(e,t,n,r,i){if(ra(t),t.stateNode===null){var a=hi,o=n.contextType;typeof o==`object`&&o&&(a=ia(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Ws,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},Ua(t),o=n.contextType,a.context=typeof o==`object`&&o?ia(o):hi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Us(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Ws.enqueueReplaceState(a,a.state,null),Za(t,r,a,i),Xa(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=qs(n,s);a.props=c;var l=a.context,u=n.contextType;o=hi,typeof u==`object`&&u&&(o=ia(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Ks(t,a,r,o),Ha=!1;var f=t.memoizedState;a.state=f,Za(t,r,a,i),Xa(),l=t.memoizedState,s||f!==l||Ha?(typeof d==`function`&&(Us(t,n,d,r),l=t.memoizedState),(c=Ha||Gs(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,Wa(e,t),o=t.memoizedProps,u=qs(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=hi,typeof l==`object`&&l&&(c=ia(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Ks(t,a,r,c),Ha=!1,f=t.memoizedState,a.state=f,Za(t,r,a,i),Xa();var p=t.memoizedState;o!==d||f!==p||Ha||e!==null&&e.dependencies!==null&&na(e.dependencies)?(typeof s==`function`&&(Us(t,n,s,r),p=t.memoizedState),(u=Ha||Gs(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&na(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,hc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=Ba(t,e.child,null,i),t.child=Ba(t,null,n,i)):ac(e,t,n,i),t.memoizedState=a.state,e=t.child):e=Ac(e,t,i),e}function yc(e,t,n,r){return Gi(),t.flags|=256,ac(e,t,n,r),t.child}var bc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function xc(e){return{baseLanes:e,cachePool:Ca()}}function Sc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=Jl),e}function Cc(e,t,n){var r=t.pendingProps,a=!1,o=!!(t.flags&128),s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:!!(R.current&2)),s&&(a=!0,t.flags&=-129),s=!!(t.flags&32),t.flags&=-33,e===null){if(F){if(a?so(t):uo(t),(e=P)?(e=rf(e,I),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Mi===null?null:{id:Ni,overflow:Pi},retryLane:536870912,hydrationErrors:null},n=Ci(e),n.return=t,t.child=n,N=t,P=null)):e=null,e===null)throw Vi(t);return of(e)?t.lanes=32:t.lanes=536870912,null}var c=r.children;return r=r.fallback,a?(uo(t),a=t.mode,c=Tc({mode:`hidden`,children:c},a),r=xi(r,a,n,null),c.return=t,r.return=t,c.sibling=r,t.child=c,r=t.child,r.memoizedState=xc(n),r.childLanes=Sc(e,s,n),t.memoizedState=bc,uc(null,r)):(so(t),wc(t,c))}var l=e.memoizedState;if(l!==null&&(c=l.dehydrated,c!==null)){if(o)t.flags&256?(so(t),t.flags&=-257,t=Ec(e,t,n)):t.memoizedState===null?(uo(t),c=r.fallback,a=t.mode,r=Tc({mode:`visible`,children:r.children},a),c=xi(c,a,n,null),c.flags|=2,r.return=t,c.return=t,r.sibling=c,t.child=r,Ba(t,e.child,null,n),r=t.child,r.memoizedState=xc(n),r.childLanes=Sc(e,s,n),t.memoizedState=bc,t=uc(null,r)):(uo(t),t.child=e.child,t.flags|=128,t=null);else if(so(t),of(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var u=s.dgst;s=u,r=Error(i(419)),r.stack=``,r.digest=s,qi({value:r,source:null,stack:null}),t=Ec(e,t,n)}else if(ic||ta(e,t,n,!1),s=(n&e.childLanes)!==0,ic||s){if(s=K,s!==null&&(r=dt(s,n),r!==0&&r!==l.retryLane))throw l.retryLane=r,fi(e,r),hu(s,e,r),rc;af(c)||Du(),t=Ec(e,t,n)}else af(c)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,P=cf(c.nextSibling),N=t,F=!0,zi=null,I=!1,e!==null&&Ri(t,e),t=wc(t,r.children),t.flags|=4096);return t}return a?(uo(t),c=r.fallback,a=t.mode,l=e.child,u=l.sibling,r=vi(l,{mode:`hidden`,children:r.children}),r.subtreeFlags=l.subtreeFlags&65011712,u===null?(c=xi(c,a,n,null),c.flags|=2):c=vi(u,c),c.return=t,r.return=t,r.sibling=c,t.child=r,uc(null,r),r=t.child,c=e.child.memoizedState,c===null?c=xc(n):(a=c.cachePool,a===null?a=Ca():(l=L._currentValue,a=a.parent===l?a:{parent:l,pool:l}),c={baseLanes:c.baseLanes|n,cachePool:a}),r.memoizedState=c,r.childLanes=Sc(e,s,n),t.memoizedState=bc,uc(e.child,r)):(so(t),n=e.child,e=n.sibling,n=vi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function wc(e,t){return t=Tc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function Tc(e,t){return e=A(22,e,null,t),e.lanes=0,e}function Ec(e,t,n){return Ba(t,e.child,null,n),e=wc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Dc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),$i(e.return,t,n)}function Oc(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function kc(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=R.current,s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,D(R,o),ac(e,t,r,n),r=F?Ai:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Dc(e,n,t);else if(e.tag===19)Dc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&po(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Oc(t,!1,i,n,a,r);break;case`backwards`:case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&po(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Oc(t,!0,n,null,a,r);break;case`together`:Oc(t,!1,null,null,void 0,r);break;default:t.memoizedState=null}return t.child}function Ac(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Gl|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(ta(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=vi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=vi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function jc(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&na(e)))}function Mc(e,t,n){switch(t.tag){case 3:be(t,t.stateNode.containerInfo),Zi(t,L,e.memoizedState.cache),Gi();break;case 27:case 5:Se(t);break;case 4:be(t,t.stateNode.containerInfo);break;case 10:Zi(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,co(t),null;break;case 13:var r=t.memoizedState;if(r!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(so(t),e=Ac(e,t,n),e===null?null:e.sibling):Cc(e,t,n):(so(t),t.flags|=128,null);so(t);break;case 19:var i=!!(e.flags&128);if(r=(n&t.childLanes)!==0,r||=(ta(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return kc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),D(R,R.current),r)break;return null;case 22:return t.lanes=0,lc(e,t,n,t.pendingProps);case 24:Zi(t,L,e.memoizedState.cache)}return Ac(e,t,n)}function Nc(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)ic=!0;else{if(!jc(e,n)&&!(t.flags&128))return ic=!1,Mc(e,t,n);ic=!!(e.flags&131072)}}else ic=!1,F&&t.flags&1048576&&Ii(t,Ai,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=Aa(t.elementType),t.type=e,typeof e==`function`)_i(e)?(r=qs(e,r),t.tag=1,t=vc(null,t,e,r,n)):(t.tag=0,t=gc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===C){t.tag=11,t=oc(null,t,e,r,n);break a}if(a===re){t.tag=14,t=sc(null,t,e,r,n);break a}}throw t=le(e)||e,Error(i(306,t,``))}}return t;case 0:return gc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=qs(r,t.pendingProps),vc(e,t,r,a,n);case 3:a:{if(be(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,Wa(e,t),Za(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Zi(t,L,r),r!==o.cache&&ea(t,[L],n,!0),Xa(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=yc(e,t,r,n);break a}if(r!==a){a=Ei(Error(i(424)),t),qi(a),t=yc(e,t,r,n);break a}switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(P=cf(e.firstChild),N=t,F=!0,zi=null,I=!0,n=Va(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Gi(),r===a){t=Ac(e,t,n);break a}ac(e,t,r,n)}t=t.child}return t;case 26:return hc(e,t),e===null?(n=kf(t.type,null,t.pendingProps,null))?t.memoizedState=n:F||(n=t.type,e=t.pendingProps,r=Bd(ve.current).createElement(n),r[_t]=t,r[vt]=e,Pd(r,n,e),At(r),t.stateNode=r):t.memoizedState=kf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Se(t),e===null&&F&&(r=t.stateNode=ff(t.type,t.pendingProps,ve.current),N=t,I=!0,a=P,Zd(t.type)?(lf=a,P=cf(r.firstChild)):P=a),ac(e,t,t.pendingProps.children,n),hc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&F&&((a=r=P)&&(r=tf(r,t.type,t.pendingProps,I),r===null?a=!1:(t.stateNode=r,N=t,P=cf(r.firstChild),I=!1,a=!0)),a||Vi(t)),Se(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,Ud(a,o)?r=null:s!==null&&Ud(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=wo(e,t,Do,null,null,n),Qf._currentValue=a),hc(e,t),ac(e,t,r,n),t.child;case 6:return e===null&&F&&((e=n=P)&&(n=nf(n,t.pendingProps,I),n===null?e=!1:(t.stateNode=n,N=t,P=null,e=!0)),e||Vi(t)),null;case 13:return Cc(e,t,n);case 4:return be(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Ba(t,null,r,n):ac(e,t,r,n),t.child;case 11:return oc(e,t,t.type,t.pendingProps,n);case 7:return ac(e,t,t.pendingProps,n),t.child;case 8:return ac(e,t,t.pendingProps.children,n),t.child;case 12:return ac(e,t,t.pendingProps.children,n),t.child;case 10:return r=t.pendingProps,Zi(t,t.type,r.value),ac(e,t,r.children,n),t.child;case 9:return a=t.type._context,r=t.pendingProps.children,ra(t),a=ia(a),r=r(a),t.flags|=1,ac(e,t,r,n),t.child;case 14:return sc(e,t,t.type,t.pendingProps,n);case 15:return cc(e,t,t.type,t.pendingProps,n);case 19:return kc(e,t,n);case 31:return mc(e,t,n);case 22:return lc(e,t,n,t.pendingProps);case 24:return ra(t),r=ia(L),e===null?(a=xa(),a===null&&(a=K,o=ua(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},Ua(t),Zi(t,L,a)):((e.lanes&n)!==0&&(Wa(e,t),Za(t,null,null,n),Xa()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,Zi(t,L,r),r!==a.cache&&ea(t,[L],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Zi(t,L,r))),ac(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function Pc(e){e.flags|=4}function Fc(e,t,n,r,i){if((t=!!(e.mode&32))&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(wu())e.flags|=8192;else throw ja=Da,Ta}}else e.flags&=-16777217}function Ic(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Wf(t)){if(wu())e.flags|=8192;else throw ja=Da,Ta}}function Lc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:at(),e.lanes|=t,Yl|=t)}function Rc(e,t){if(!F)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function U(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&65011712,r|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function zc(e,t,n){var r=t.pendingProps;switch(M(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return U(t),null;case 1:return U(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Qi(L),xe(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Wi(t)?Pc(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Ki())),U(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(Pc(t),o===null?(U(t),Fc(t,a,null,r,n)):(U(t),Ic(t,o))):o?o===e.memoizedState?(U(t),t.flags&=-16777217):(Pc(t),U(t),Ic(t,o)):(e=e.memoizedProps,e!==r&&Pc(t),U(t),Fc(t,a,e,r,n)),null;case 27:if(Ce(t),n=ve.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Pc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return U(t),null}e=ge.current,Wi(t)?Hi(t,e):(e=ff(a,r,n),t.stateNode=e,Pc(t))}return U(t),null;case 5:if(Ce(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Pc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return U(t),null}if(o=ge.current,Wi(t))Hi(t,o);else{var s=Bd(ve.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[_t]=t,o[vt]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(Pd(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&Pc(t)}}return U(t),Fc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&Pc(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=ve.current,Wi(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=N,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[_t]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||Md(e.nodeValue,n)),e||Vi(t,!0)}else e=Bd(e).createTextNode(r),e[_t]=t,t.stateNode=e}return U(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=Wi(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[_t]=t}else Gi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;U(t),e=!1}else n=Ki(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(fo(t),t):(fo(t),null);if(t.flags&128)throw Error(i(558))}return U(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=Wi(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[_t]=t}else Gi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;U(t),a=!1}else a=Ki(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(fo(t),t):(fo(t),null)}return fo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Lc(t,t.updateQueue),U(t),null);case 4:return xe(),e===null&&Sd(t.stateNode.containerInfo),U(t),null;case 10:return Qi(t.type),U(t),null;case 19:if(he(R),r=t.memoizedState,r===null)return U(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)Rc(r,!1);else{if(X!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=po(e),o!==null){for(t.flags|=128,Rc(r,!1),e=o.updateQueue,t.updateQueue=e,Lc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)yi(n,e),n=n.sibling;return D(R,R.current&1|2),F&&Fi(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ie()>tu&&(t.flags|=128,a=!0,Rc(r,!1),t.lanes=4194304)}}else{if(!a){if(e=po(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Lc(t,e),Rc(r,!0),r.tail===null&&r.tailMode===`hidden`&&!o.alternate&&!F)return U(t),null}else 2*Ie()-r.renderingStartTime>tu&&n!==536870912&&(t.flags|=128,a=!0,Rc(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}return r.tail===null?(U(t),null):(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ie(),e.sibling=null,n=R.current,D(R,a?n&1|2:n&1),F&&Fi(t,r.treeForkCount),e);case 22:case 23:return fo(t),io(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(U(t),t.subtreeFlags&6&&(t.flags|=8192)):U(t),n=t.updateQueue,n!==null&&Lc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&he(ba),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Qi(L),U(t),null;case 25:return null;case 30:return null}throw Error(i(156,t.tag))}function Bc(e,t){switch(M(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Qi(L),xe(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ce(t),null;case 31:if(t.memoizedState!==null){if(fo(t),t.alternate===null)throw Error(i(340));Gi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(fo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));Gi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return he(R),null;case 4:return xe(),null;case 10:return Qi(t.type),null;case 22:case 23:return fo(t),io(),e!==null&&he(ba),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Qi(L),null;case 25:return null;default:return null}}function Vc(e,t){switch(M(t),t.tag){case 3:Qi(L),xe();break;case 26:case 27:case 5:Ce(t);break;case 4:xe();break;case 31:t.memoizedState!==null&&fo(t);break;case 13:fo(t);break;case 19:he(R);break;case 10:Qi(t.type);break;case 22:case 23:fo(t),io(),e!==null&&he(ba);break;case 24:Qi(L)}}function Hc(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Uc(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Wc(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{$a(t,n)}catch(t){Z(e,e.return,t)}}}function Gc(e,t,n){n.props=qs(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Kc(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function qc(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function Jc(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Yc(e,t,n){try{var r=e.stateNode;Fd(r,e.type,n,t),r[vt]=t}catch(t){Z(e,e.return,t)}}function Xc(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Zd(e.type)||e.tag===4}function Zc(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Xc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Zd(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Qc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=dn));else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Qc(e,t,n),e=e.sibling;e!==null;)Qc(e,t,n),e=e.sibling}function $c(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode),e=e.child,e!==null))for($c(e,t,n),e=e.sibling;e!==null;)$c(e,t,n),e=e.sibling}function el(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Pd(t,r,n),t[_t]=e,t[vt]=n}catch(t){Z(e,e.return,t)}}var tl=!1,nl=!1,rl=!1,il=typeof WeakSet==`function`?WeakSet:Set,al=null;function ol(e,t){if(e=e.containerInfo,Rd=sp,e=Lr(e),Rr(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else a:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==n||a!==0&&f.nodeType!==3||(c=s+a),f!==o||r!==0&&f.nodeType!==3||(l=s+r),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===n&&++u===a&&(c=s),p===o&&++d===r&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n||={start:0,end:0}}else n=null;for(zd={focusedElem:e,selectionRange:n},sp=!1,al=t;al!==null;)if(t=al,e=t.child,t.subtreeFlags&1028&&e!==null)e.return=t,al=e;else for(;al!==null;){switch(t=al,o=t.alternate,e=t.flags,t.tag){case 0:if(e&4&&(e=t.updateQueue,e=e===null?null:e.events,e!==null))for(n=0;n<e.length;n++)a=e[n],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if(e&1024&&o!==null){e=void 0,n=t,a=o.memoizedProps,o=o.memoizedState,r=n.stateNode;try{var h=qs(n.type,a);e=r.getSnapshotBeforeUpdate(h,o),r.__reactInternalSnapshotBeforeUpdate=e}catch(e){Z(n,n.return,e)}}break;case 3:if(e&1024){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)ef(e);else if(n===1)switch(e.nodeName){case`HEAD`:case`HTML`:case`BODY`:ef(e);break;default:e.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(e&1024)throw Error(i(163))}if(e=t.sibling,e!==null){e.return=t.return,al=e;break}al=t.return}}function sl(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:xl(e,n),r&4&&Hc(5,n);break;case 1:if(xl(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=qs(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&Wc(n),r&512&&Kc(n,n.return);break;case 3:if(xl(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{$a(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&el(n);case 26:case 5:xl(e,n),t===null&&r&4&&Jc(n),r&512&&Kc(n,n.return);break;case 12:xl(e,n);break;case 31:xl(e,n),r&4&&fl(e,n);break;case 13:xl(e,n),r&4&&pl(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Ju.bind(null,n),sf(e,n))));break;case 22:if(r=n.memoizedState!==null||tl,!r){t=t!==null&&t.memoizedState!==null||nl,i=tl;var a=nl;tl=r,(nl=t)&&!a?Cl(e,n,!!(n.subtreeFlags&8772)):xl(e,n),tl=i,nl=a}break;case 30:break;default:xl(e,n)}}function cl(e){var t=e.alternate;t!==null&&(e.alternate=null,cl(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Tt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var W=null,ll=!1;function ul(e,t,n){for(n=n.child;n!==null;)dl(e,t,n),n=n.sibling}function dl(e,t,n){if(Ke&&typeof Ke.onCommitFiberUnmount==`function`)try{Ke.onCommitFiberUnmount(Ge,n)}catch{}switch(n.tag){case 26:nl||qc(n,t),ul(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:nl||qc(n,t);var r=W,i=ll;Zd(n.type)&&(W=n.stateNode,ll=!1),ul(e,t,n),pf(n.stateNode),W=r,ll=i;break;case 5:nl||qc(n,t);case 6:if(r=W,i=ll,W=null,ul(e,t,n),W=r,ll=i,W!==null){if(ll)try{(W.nodeType===9?W.body:W.nodeName===`HTML`?W.ownerDocument.body:W).removeChild(n.stateNode)}catch(e){Z(n,t,e)}else try{W.removeChild(n.stateNode)}catch(e){Z(n,t,e)}}break;case 18:W!==null&&(ll?(e=W,Qd(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Np(e)):Qd(W,n.stateNode));break;case 4:r=W,i=ll,W=n.stateNode.containerInfo,ll=!0,ul(e,t,n),W=r,ll=i;break;case 0:case 11:case 14:case 15:Uc(2,n,t),nl||Uc(4,n,t),ul(e,t,n);break;case 1:nl||(qc(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Gc(n,t,r)),ul(e,t,n);break;case 21:ul(e,t,n);break;case 22:nl=(r=nl)||n.memoizedState!==null,ul(e,t,n),nl=r;break;default:ul(e,t,n)}}function fl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Np(e)}catch(e){Z(t,t.return,e)}}}function pl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Np(e)}catch(e){Z(t,t.return,e)}}function ml(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new il),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new il),t;default:throw Error(i(435,e.tag))}}function hl(e,t){var n=ml(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=Yu.bind(null,e,t);t.then(r,r)}})}function gl(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r],o=e,s=t,c=s;a:for(;c!==null;){switch(c.tag){case 27:if(Zd(c.type)){W=c.stateNode,ll=!1;break a}break;case 5:W=c.stateNode,ll=!1;break a;case 3:case 4:W=c.stateNode.containerInfo,ll=!0;break a}c=c.return}if(W===null)throw Error(i(160));dl(o,s,a),W=null,ll=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)vl(t,e),t=t.sibling}var _l=null;function vl(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:gl(t,e),yl(e),r&4&&(Uc(3,e,e.return),Hc(3,e),Uc(5,e,e.return));break;case 1:gl(t,e),yl(e),r&512&&(nl||n===null||qc(n,n.return)),r&64&&tl&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?r:n.concat(r))));break;case 26:var a=_l;if(gl(t,e),yl(e),r&512&&(nl||n===null||qc(n,n.return)),r&4){var o=n===null?null:n.memoizedState;if(r=e.memoizedState,n===null){if(r===null){if(e.stateNode===null){a:{r=e.type,n=e.memoizedProps,a=a.ownerDocument||a;b:switch(r){case`title`:o=a.getElementsByTagName(`title`)[0],(!o||o[wt]||o[_t]||o.namespaceURI===`http://www.w3.org/2000/svg`||o.hasAttribute(`itemprop`))&&(o=a.createElement(r),a.head.insertBefore(o,a.querySelector(`head > title`))),Pd(o,r,n),o[_t]=e,At(o),r=o;break a;case`link`:var s=Vf(`link`,`href`,a).get(r+(n.href||``));if(s){for(var c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&o.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&o.getAttribute(`title`)===(n.title==null?null:n.title)&&o.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;case`meta`:if(s=Vf(`meta`,`content`,a).get(r+(n.content||``))){for(c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`content`)===(n.content==null?null:``+n.content)&&o.getAttribute(`name`)===(n.name==null?null:n.name)&&o.getAttribute(`property`)===(n.property==null?null:n.property)&&o.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;default:throw Error(i(468,r))}o[_t]=e,At(o),r=o}e.stateNode=r}else Hf(a,e.type,e.stateNode)}else e.stateNode=If(a,r,e.memoizedProps)}else o===r?r===null&&e.stateNode!==null&&Yc(e,e.memoizedProps,n.memoizedProps):(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,r===null?Hf(a,e.type,e.stateNode):If(a,r,e.memoizedProps))}break;case 27:gl(t,e),yl(e),r&512&&(nl||n===null||qc(n,n.return)),n!==null&&r&4&&Yc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(gl(t,e),yl(e),r&512&&(nl||n===null||qc(n,n.return)),e.flags&32){a=e.stateNode;try{nn(a,``)}catch(t){Z(e,e.return,t)}}r&4&&e.stateNode!=null&&(a=e.memoizedProps,Yc(e,a,n===null?a:n.memoizedProps)),r&1024&&(rl=!0);break;case 6:if(gl(t,e),yl(e),r&4){if(e.stateNode===null)throw Error(i(162));r=e.memoizedProps,n=e.stateNode;try{n.nodeValue=r}catch(t){Z(e,e.return,t)}}break;case 3:if(Bf=null,a=_l,_l=gf(t.containerInfo),gl(t,e),_l=a,yl(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Np(t.containerInfo)}catch(t){Z(e,e.return,t)}rl&&(rl=!1,bl(e));break;case 4:r=_l,_l=gf(e.stateNode.containerInfo),gl(t,e),yl(e),_l=r;break;case 12:gl(t,e),yl(e);break;case 31:gl(t,e),yl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 13:gl(t,e),yl(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&($l=Ie()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 22:a=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,u=tl,d=nl;if(tl=u||a,nl=d||l,gl(t,e),nl=d,tl=u,yl(e),r&8192)a:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(n===null||l||tl||nl||Sl(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(o=l.stateNode,a)s=o.style,typeof s.setProperty==`function`?s.setProperty(`display`,`none`,`important`):s.display=`none`;else{c=l.stateNode;var f=l.memoizedProps.style,p=f!=null&&f.hasOwnProperty(`display`)?f.display:null;c.style.display=p==null||typeof p==`boolean`?``:(``+p).trim()}}catch(e){Z(l,l.return,e)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=a?``:l.memoizedProps}catch(e){Z(l,l.return,e)}}}else if(t.tag===18){if(n===null){l=t;try{var m=l.stateNode;a?$d(m,!0):$d(l.stateNode,!1)}catch(e){Z(l,l.return,e)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break a;for(;t.sibling===null;){if(t.return===null||t.return===e)break a;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}r&4&&(r=e.updateQueue,r!==null&&(n=r.retryQueue,n!==null&&(r.retryQueue=null,hl(e,n))));break;case 19:gl(t,e),yl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 30:break;case 21:break;default:gl(t,e),yl(e)}}function yl(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Xc(r)){n=r;break}r=r.return}if(n==null)throw Error(i(160));switch(n.tag){case 27:var a=n.stateNode;$c(e,Zc(e),a);break;case 5:var o=n.stateNode;n.flags&32&&(nn(o,``),n.flags&=-33),$c(e,Zc(e),o);break;case 3:case 4:var s=n.stateNode.containerInfo;Qc(e,Zc(e),s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function bl(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;bl(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function xl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)sl(e,t.alternate,t),t=t.sibling}function Sl(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Uc(4,t,t.return),Sl(t);break;case 1:qc(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount==`function`&&Gc(t,t.return,n),Sl(t);break;case 27:pf(t.stateNode);case 26:case 5:qc(t,t.return),Sl(t);break;case 22:t.memoizedState===null&&Sl(t);break;case 30:Sl(t);break;default:Sl(t)}e=e.sibling}}function Cl(e,t,n){for(n&&=!!(t.subtreeFlags&8772),t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags;switch(a.tag){case 0:case 11:case 15:Cl(i,a,n),Hc(4,a);break;case 1:if(Cl(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var s=r.stateNode;try{var c=i.shared.hiddenCallbacks;if(c!==null)for(i.shared.hiddenCallbacks=null,i=0;i<c.length;i++)Qa(c[i],s)}catch(e){Z(r,r.return,e)}}n&&o&64&&Wc(a),Kc(a,a.return);break;case 27:el(a);case 26:case 5:Cl(i,a,n),n&&r===null&&o&4&&Jc(a),Kc(a,a.return);break;case 12:Cl(i,a,n);break;case 31:Cl(i,a,n),n&&o&4&&fl(i,a);break;case 13:Cl(i,a,n),n&&o&4&&pl(i,a);break;case 22:a.memoizedState===null&&Cl(i,a,n),Kc(a,a.return);break;case 30:break;default:Cl(i,a,n)}t=t.sibling}}function wl(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&da(n))}function Tl(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&da(e))}function El(e,t,n,r){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Dl(e,t,n,r),t=t.sibling}function Dl(e,t,n,r){var i=t.flags;switch(t.tag){case 0:case 11:case 15:El(e,t,n,r),i&2048&&Hc(9,t);break;case 1:El(e,t,n,r);break;case 3:El(e,t,n,r),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&da(e)));break;case 12:if(i&2048){El(e,t,n,r),e=t.stateNode;try{var a=t.memoizedProps,o=a.id,s=a.onPostCommit;typeof s==`function`&&s(o,t.alternate===null?`mount`:`update`,e.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else El(e,t,n,r);break;case 31:El(e,t,n,r);break;case 13:El(e,t,n,r);break;case 23:break;case 22:a=t.stateNode,o=t.alternate,t.memoizedState===null?a._visibility&2?El(e,t,n,r):(a._visibility|=2,Ol(e,t,n,r,!!(t.subtreeFlags&10256)||!1)):a._visibility&2?El(e,t,n,r):kl(e,t),i&2048&&wl(o,t);break;case 24:El(e,t,n,r),i&2048&&Tl(t.alternate,t);break;default:El(e,t,n,r)}}function Ol(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Ol(a,o,s,c,i),Hc(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Ol(a,o,s,c,i)):u._visibility&2?Ol(a,o,s,c,i):kl(a,o),i&&l&2048&&wl(o.alternate,o);break;case 24:Ol(a,o,s,c,i),i&&l&2048&&Tl(o.alternate,o);break;default:Ol(a,o,s,c,i)}t=t.sibling}}function kl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:kl(n,r),i&2048&&wl(r.alternate,r);break;case 24:kl(n,r),i&2048&&Tl(r.alternate,r);break;default:kl(n,r)}t=t.sibling}}var Al=8192;function jl(e,t,n){if(e.subtreeFlags&Al)for(e=e.child;e!==null;)Ml(e,t,n),e=e.sibling}function Ml(e,t,n){switch(e.tag){case 26:jl(e,t,n),e.flags&Al&&e.memoizedState!==null&&Gf(n,_l,e.memoizedState,e.memoizedProps);break;case 5:jl(e,t,n);break;case 3:case 4:var r=_l;_l=gf(e.stateNode.containerInfo),jl(e,t,n),_l=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Al,Al=16777216,jl(e,t,n),Al=r):jl(e,t,n));break;default:jl(e,t,n)}}function Nl(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Pl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];al=r,Ll(r,e)}Nl(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Fl(e),e=e.sibling}function Fl(e){switch(e.tag){case 0:case 11:case 15:Pl(e),e.flags&2048&&Uc(9,e,e.return);break;case 3:Pl(e);break;case 12:Pl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Il(e)):Pl(e);break;default:Pl(e)}}function Il(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];al=r,Ll(r,e)}Nl(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Uc(8,t,t.return),Il(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Il(t));break;default:Il(t)}e=e.sibling}}function Ll(e,t){for(;al!==null;){var n=al;switch(n.tag){case 0:case 11:case 15:Uc(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:da(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,al=r;else a:for(n=e;al!==null;){r=al;var i=r.sibling,a=r.return;if(cl(r),r===n){al=null;break a}if(i!==null){i.return=a,al=i;break a}al=a}}}var Rl={getCacheForType:function(e){var t=ia(L),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return ia(L).controller.signal}},zl=typeof WeakMap==`function`?WeakMap:Map,G=0,K=null,q=null,J=0,Y=0,Bl=null,Vl=!1,Hl=!1,Ul=!1,Wl=0,X=0,Gl=0,Kl=0,ql=0,Jl=0,Yl=0,Xl=null,Zl=null,Ql=!1,$l=0,eu=0,tu=1/0,nu=null,ru=null,iu=0,au=null,ou=null,su=0,cu=0,lu=null,uu=null,du=0,fu=null;function pu(){return G&2&&J!==0?J&-J:T.T===null?mt():dd()}function mu(){if(Jl===0){if(!(J&536870912)||F){var e=$e;$e<<=1,!($e&3932160)&&($e=262144),Jl=e}else Jl=536870912}return e=ao.current,e!==null&&(e.flags|=32),Jl}function hu(e,t,n){(e===K&&(Y===2||Y===9)||e.cancelPendingCommit!==null)&&(Su(e,0),yu(e,J,Jl,!1)),st(e,n),(!(G&2)||e!==K)&&(e===K&&(!(G&2)&&(Kl|=n),X===4&&yu(e,J,Jl,!1)),rd(e))}function gu(e,t,n){if(G&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||rt(e,t),a=r?Au(e,t):Ou(e,t,!0),o=r;do{if(a===0){Hl&&!r&&yu(e,t,0,!1);break}if(n=e.current.alternate,o&&!vu(n)){a=Ou(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=Xl;var l=c.current.memoizedState.isDehydrated;if(l&&(Su(c,s).flags|=256),s=Ou(c,s,!1),s!==2){if(Ul&&!l){c.errorRecoveryDisabledLanes|=o,Kl|=o,a=4;break a}o=Zl,Zl=a,o!==null&&(Zl===null?Zl=o:Zl.push.apply(Zl,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Su(e,0),yu(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t)break;case 6:yu(r,t,Jl,!Vl);break a;case 2:Zl=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=$l+300-Ie(),10<a)){if(yu(r,t,Jl,!Vl),nt(r,0,!0)!==0)break a;su=t,r.timeoutHandle=Kd(_u.bind(null,r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Vl,o,`Throttled`,-0,0),a);break a}_u(r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Vl,o,null,-0,0)}break}while(1);rd(e)}function _u(e,t,n,r,i,a,o,s,c,l,u,d,f,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,d&8192||(d&16785408)==16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:dn},Ml(t,a,d);var m=(a&62914560)===a?$l-Ie():(a&4194048)===a?eu-Ie():0;if(m=qf(d,m),m!==null){su=a,e.cancelPendingCommit=m(Lu.bind(null,e,t,a,n,r,i,o,s,c,u,d,null,f,p)),yu(e,a,o,!l);return}}Lu(e,t,a,n,r,i,o,s,c)}function vu(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Mr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function yu(e,t,n,r){t&=~ql,t&=~Kl,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-Je(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&lt(e,n,t)}function bu(){return G&6?!0:(id(0,!1),!1)}function xu(){if(q!==null){if(Y===0)var e=q.return;else e=q,Xi=Yi=null,Ao(e),Pa=null,Fa=0,e=q;for(;e!==null;)Vc(e.alternate,e),e=e.return;q=null}}function Su(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,qd(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),su=0,xu(),K=e,q=n=vi(e.current,null),J=t,Y=0,Bl=null,Vl=!1,Hl=rt(e,t),Ul=!1,Yl=Jl=ql=Kl=Gl=X=0,Zl=Xl=null,Ql=!1,t&8&&(t|=t&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=t;0<r;){var i=31-Je(r),a=1<<i;t|=e[i],r&=~a}return Wl=t,li(),n}function Cu(e,t){z=null,T.H=zs,t===wa||t===Ea?(t=Ma(),Y=3):t===Ta?(t=Ma(),Y=4):Y=t===rc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Bl=t,q===null&&(X=1,Zs(e,Ei(t,e.current)))}function wu(){var e=ao.current;return e===null?!0:(J&4194048)===J?oo===null:(J&62914560)===J||J&536870912?e===oo:!1}function Tu(){var e=T.H;return T.H=zs,e===null?zs:e}function Eu(){var e=T.A;return T.A=Rl,e}function Du(){X=4,Vl||(J&4194048)!==J&&ao.current!==null||(Hl=!0),!(Gl&134217727)&&!(Kl&134217727)||K===null||yu(K,J,Jl,!1)}function Ou(e,t,n){var r=G;G|=2;var i=Tu(),a=Eu();(K!==e||J!==t)&&(nu=null,Su(e,t)),t=!1;var o=X;a:do try{if(Y!==0&&q!==null){var s=q,c=Bl;switch(Y){case 8:xu(),o=6;break a;case 3:case 2:case 9:case 6:ao.current===null&&(t=!0);var l=Y;if(Y=0,Bl=null,Pu(e,s,c,l),n&&Hl){o=0;break a}break;default:l=Y,Y=0,Bl=null,Pu(e,s,c,l)}}ku(),o=X;break}catch(t){Cu(e,t)}while(1);return t&&e.shellSuspendCounter++,Xi=Yi=null,G=r,T.H=i,T.A=a,q===null&&(K=null,J=0,li()),o}function ku(){for(;q!==null;)Mu(q)}function Au(e,t){var n=G;G|=2;var r=Tu(),a=Eu();K!==e||J!==t?(nu=null,tu=Ie()+500,Su(e,t)):Hl=rt(e,t);a:do try{if(Y!==0&&q!==null){t=q;var o=Bl;b:switch(Y){case 1:Y=0,Bl=null,Pu(e,t,o,1);break;case 2:case 9:if(Oa(o)){Y=0,Bl=null,Nu(t);break}t=function(){Y!==2&&Y!==9||K!==e||(Y=7),rd(e)},o.then(t,t);break a;case 3:Y=7;break a;case 4:Y=5;break a;case 7:Oa(o)?(Y=0,Bl=null,Nu(t)):(Y=0,Bl=null,Pu(e,t,o,7));break;case 5:var s=null;switch(q.tag){case 26:s=q.memoizedState;case 5:case 27:var c=q;if(s?Wf(s):c.stateNode.complete){Y=0,Bl=null;var l=c.sibling;if(l!==null)q=l;else{var u=c.return;u===null?q=null:(q=u,Fu(u))}break b}}Y=0,Bl=null,Pu(e,t,o,5);break;case 6:Y=0,Bl=null,Pu(e,t,o,6);break;case 8:xu(),X=6;break a;default:throw Error(i(462))}}ju();break}catch(t){Cu(e,t)}while(1);return Xi=Yi=null,T.H=r,T.A=a,G=n,q===null?(K=null,J=0,li(),X):0}function ju(){for(;q!==null&&!Pe();)Mu(q)}function Mu(e){var t=Nc(e.alternate,e,Wl);e.memoizedProps=e.pendingProps,t===null?Fu(e):q=t}function Nu(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=_c(n,t,t.pendingProps,t.type,void 0,J);break;case 11:t=_c(n,t,t.pendingProps,t.type.render,t.ref,J);break;case 5:Ao(t);default:Vc(n,t),t=q=yi(t,Wl),t=Nc(n,t,Wl)}e.memoizedProps=e.pendingProps,t===null?Fu(e):q=t}function Pu(e,t,n,r){Xi=Yi=null,Ao(t),Pa=null,Fa=0;var i=t.return;try{if(nc(e,i,t,n,J)){X=1,Zs(e,Ei(n,e.current)),q=null;return}}catch(t){if(i!==null)throw q=i,t;X=1,Zs(e,Ei(n,e.current)),q=null;return}t.flags&32768?(F||r===1?e=!0:Hl||J&536870912?e=!1:(Vl=e=!0,(r===2||r===9||r===3||r===6)&&(r=ao.current,r!==null&&r.tag===13&&(r.flags|=16384))),Iu(t,e)):Fu(t)}function Fu(e){var t=e;do{if(t.flags&32768){Iu(t,Vl);return}e=t.return;var n=zc(t.alternate,t,Wl);if(n!==null){q=n;return}if(t=t.sibling,t!==null){q=t;return}q=t=e}while(t!==null);X===0&&(X=5)}function Iu(e,t){do{var n=Bc(e.alternate,e);if(n!==null){n.flags&=32767,q=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){q=e;return}q=e=n}while(e!==null);X=6,q=null}function Lu(e,t,n,r,a,o,s,c,l){e.cancelPendingCommit=null;do Hu();while(iu!==0);if(G&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));if(o=t.lanes|t.childLanes,o|=ci,ct(e,n,o,s,c,l),e===K&&(q=K=null,J=0),ou=t,au=e,su=n,cu=o,lu=a,uu=r,t.subtreeFlags&10256||t.flags&10256?(e.callbackNode=null,e.callbackPriority=0,Xu(Be,function(){return Uu(),null})):(e.callbackNode=null,e.callbackPriority=0),r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=T.T,T.T=null,a=E.p,E.p=2,s=G,G|=4;try{ol(e,t,n)}finally{G=s,E.p=a,T.T=r}}iu=1,Ru(),zu(),Bu()}}function Ru(){if(iu===1){iu=0;var e=au,t=ou,n=!!(t.flags&13878);if(t.subtreeFlags&13878||n){n=T.T,T.T=null;var r=E.p;E.p=2;var i=G;G|=4;try{vl(t,e);var a=zd,o=Lr(e.containerInfo),s=a.focusedElem,c=a.selectionRange;if(o!==s&&s&&s.ownerDocument&&Ir(s.ownerDocument.documentElement,s)){if(c!==null&&Rr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Fr(s,h),v=Fr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}sp=!!Rd,zd=Rd=null}finally{G=i,E.p=r,T.T=n}}e.current=t,iu=2}}function zu(){if(iu===2){iu=0;var e=au,t=ou,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=T.T,T.T=null;var r=E.p;E.p=2;var i=G;G|=4;try{sl(e,t.alternate,t)}finally{G=i,E.p=r,T.T=n}}iu=3}}function Bu(){if(iu===4||iu===3){iu=0,Fe();var e=au,t=ou,n=su,r=uu;t.subtreeFlags&10256||t.flags&10256?iu=5:(iu=0,ou=au=null,Vu(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(ru=null),pt(n),t=t.stateNode,Ke&&typeof Ke.onCommitFiberRoot==`function`)try{Ke.onCommitFiberRoot(Ge,t,void 0,(t.current.flags&128)==128)}catch{}if(r!==null){t=T.T,i=E.p,E.p=2,T.T=null;try{for(var a=e.onRecoverableError,o=0;o<r.length;o++){var s=r[o];a(s.value,{componentStack:s.stack})}}finally{T.T=t,E.p=i}}su&3&&Hu(),rd(e),i=e.pendingLanes,n&261930&&i&42?e===fu?du++:(du=0,fu=e):du=0,id(0,!1)}}function Vu(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,da(t)))}function Hu(){return Ru(),zu(),Bu(),Uu()}function Uu(){if(iu!==5)return!1;var e=au,t=cu;cu=0;var n=pt(su),r=T.T,a=E.p;try{E.p=32>n?32:n,T.T=null,n=lu,lu=null;var o=au,s=su;if(iu=0,ou=au=null,su=0,G&6)throw Error(i(331));var c=G;if(G|=4,Fl(o.current),Dl(o,o.current,s,n),G=c,id(0,!1),Ke&&typeof Ke.onPostCommitFiberRoot==`function`)try{Ke.onPostCommitFiberRoot(Ge,o)}catch{}return!0}finally{E.p=a,T.T=r,Vu(e,t)}}function Wu(e,t,n){t=Ei(n,t),t=$s(e.stateNode,t,2),e=Ka(e,t,2),e!==null&&(st(e,2),rd(e))}function Z(e,t,n){if(e.tag===3)Wu(e,e,n);else for(;t!==null;){if(t.tag===3){Wu(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(ru===null||!ru.has(r))){e=Ei(n,e),n=ec(2),r=Ka(t,n,2),r!==null&&(tc(n,r,t,e),st(r,2),rd(r));break}}t=t.return}}function Gu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new zl;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(Ul=!0,i.add(n),e=Ku.bind(null,e,t,n),t.then(e,e))}function Ku(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,K===e&&(J&n)===n&&(X===4||X===3&&(J&62914560)===J&&300>Ie()-$l?!(G&2)&&Su(e,0):ql|=n,Yl===J&&(Yl=0)),rd(e)}function qu(e,t){t===0&&(t=at()),e=fi(e,t),e!==null&&(st(e,t),rd(e))}function Ju(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),qu(e,n)}function Yu(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),qu(e,n)}function Xu(e,t){return Me(e,t)}var Zu=null,Qu=null,$u=!1,ed=!1,td=!1,nd=0;function rd(e){e!==Qu&&e.next===null&&(Qu===null?Zu=Qu=e:Qu=Qu.next=e),ed=!0,$u||($u=!0,ud())}function id(e,t){if(!td&&ed){td=!0;do for(var n=!1,r=Zu;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-Je(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,ld(r,a))}else a=J,a=nt(r,r===K?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||rt(r,a)||(n=!0,ld(r,a))}r=r.next}while(n);td=!1}}function ad(){od()}function od(){ed=$u=!1;var e=0;nd!==0&&Gd()&&(e=nd);for(var t=Ie(),n=null,r=Zu;r!==null;){var i=r.next,a=sd(r,t);a===0?(r.next=null,n===null?Zu=i:n.next=i,i===null&&(Qu=n)):(n=r,(e!==0||a&3)&&(ed=!0)),r=i}iu!==0&&iu!==5||id(e,!1),nd!==0&&(nd=0)}function sd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-Je(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=it(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=K,n=J,n=nt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Y===2||Y===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Ne(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||rt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Ne(r),pt(n)){case 2:case 8:n=ze;break;case 32:n=Be;break;case 268435456:n=He;break;default:n=Be}return r=cd.bind(null,e),n=Me(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Ne(r),e.callbackPriority=2,e.callbackNode=null,2}function cd(e,t){if(iu!==0&&iu!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Hu()&&e.callbackNode!==n)return null;var r=J;return r=nt(e,e===K?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(gu(e,r,t),sd(e,Ie()),e.callbackNode!=null&&e.callbackNode===n?cd.bind(null,e):null)}function ld(e,t){if(Hu())return null;gu(e,t,!0)}function ud(){Yd(function(){G&6?Me(Re,ad):od()})}function dd(){if(nd===0){var e=ma;e===0&&(e=Qe,Qe<<=1,!(Qe&261888)&&(Qe=256)),nd=e}return nd}function fd(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:un(``+e)}function pd(e,t){var n=t.ownerDocument.createElement(`input`);return n.name=t.name,n.value=t.value,e.id&&n.setAttribute(`form`,e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function md(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=fd((i[vt]||null).action),o=r.submitter;o&&(t=(t=o[vt]||null)?fd(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new O(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(nd!==0){var e=o?pd(i,o):new FormData(i);Ts(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=o?pd(i,o):new FormData(i),Ts(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var hd=0;hd<ri.length;hd++){var gd=ri[hd];ii(gd.toLowerCase(),`on`+(gd[0].toUpperCase()+gd.slice(1)))}ii(Xr,`onAnimationEnd`),ii(Zr,`onAnimationIteration`),ii(Qr,`onAnimationStart`),ii(`dblclick`,`onDoubleClick`),ii(`focusin`,`onFocus`),ii(`focusout`,`onBlur`),ii($r,`onTransitionRun`),ii(k,`onTransitionStart`),ii(ei,`onTransitionCancel`),ii(ti,`onTransitionEnd`),Pt(`onMouseEnter`,[`mouseout`,`mouseover`]),Pt(`onMouseLeave`,[`mouseout`,`mouseover`]),Pt(`onPointerEnter`,[`pointerout`,`pointerover`]),Pt(`onPointerLeave`,[`pointerout`,`pointerover`]),Nt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Nt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Nt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Nt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Nt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Nt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var _d=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),vd=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(_d));function yd(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){ai(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){ai(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[bt];n===void 0&&(n=t[bt]=new Set);var r=e+`__bubble`;n.has(r)||(Cd(t,e,2,!1),n.add(r))}function bd(e,t,n){var r=0;t&&(r|=4),Cd(n,e,r,t)}var xd=`_reactListening`+Math.random().toString(36).slice(2);function Sd(e){if(!e[xd]){e[xd]=!0,jt.forEach(function(t){t!==`selectionchange`&&(vd.has(t)||bd(t,!1,e),bd(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[xd]||(t[xd]=!0,bd(`selectionchange`,!1,t))}}function Cd(e,t,n,r){switch(mp(t)){case 2:var i=cp;break;case 8:i=lp;break;default:i=up}n=i.bind(null,t,n,e),i=void 0,!xn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function wd(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Et(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}vn(function(){var r=a,i=pn(n),s=[];a:{var c=ni.get(e);if(c!==void 0){var l=O,u=e;switch(e){case`keypress`:if(Dn(n)===0)break a;case`keydown`:case`keyup`:l=Yn;break;case`focusin`:u=`focus`,l=Bn;break;case`focusout`:u=`blur`,l=Bn;break;case`beforeblur`:case`afterblur`:l=Bn;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Rn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=zn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=Zn;break;case Xr:case Zr:case Qr:l=Vn;break;case ti:l=Qn;break;case`scroll`:case`scrollend`:l=Nn;break;case`wheel`:l=$n;break;case`copy`:case`cut`:case`paste`:l=Hn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=Xn;break;case`toggle`:case`beforetoggle`:l=er}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=yn(m,p),g!=null&&d.push(Td(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(c=e===`mouseover`||e===`pointerover`,l=e===`mouseout`||e===`pointerout`,c&&n!==fn&&(u=n.relatedTarget||n.fromElement)&&(Et(u)||u[yt]))break a;if((l||c)&&(c=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,l?(u=n.relatedTarget||n.toElement,l=r,u=u?Et(u):null,u!==null&&(f=o(u),d=u.tag,u!==f||d!==5&&d!==27&&d!==6)&&(u=null)):(l=null,u=r),l!==u)){if(d=Rn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=Xn,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=l==null?c:Ot(l),h=u==null?c:Ot(u),c=new d(g,m+`leave`,l,n,i),c.target=f,c.relatedTarget=h,g=null,Et(i)===r&&(d=new d(p,m+`enter`,u,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,l&&u)b:{for(d=Dd,p=l,m=u,h=0,g=p;g;g=d(g))h++;g=0;for(var _=m;_;_=d(_))g++;for(;0<h-g;)p=d(p),h--;for(;0<g-h;)m=d(m),g--;for(;h--;){if(p===m||m!==null&&p===m.alternate){d=p;break b}p=d(p),m=d(m)}d=null}else d=null;l!==null&&Od(s,c,l,d,!1),u!==null&&f!==null&&Od(s,f,u,d,!0)}}a:{if(c=r?Ot(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var v=br;else if(mr(c)){if(xr)v=Ar;else{v=Or;var y=Dr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&sn(r.elementType)&&(v=br):v=kr;if(v&&=v(e,r)){hr(s,v,n,i);break a}y&&y(e,c,r),e===`focusout`&&r&&c.type===`number`&&r.memoizedProps.value!=null&&Qt(c,`number`,c.value)}switch(y=r?Ot(r):window,e){case`focusin`:(mr(y)||y.contentEditable===`true`)&&(Br=y,Vr=r,Hr=null);break;case`focusout`:Hr=Vr=Br=null;break;case`mousedown`:Ur=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Ur=!1,Wr(s,n,i);break;case`selectionchange`:if(zr)break;case`keydown`:case`keyup`:Wr(s,n,i)}var b;if(nr)b:{switch(e){case`compositionstart`:var x=`onCompositionStart`;break b;case`compositionend`:x=`onCompositionEnd`;break b;case`compositionupdate`:x=`onCompositionUpdate`;break b}x=void 0}else ur?cr(e,n)&&(x=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(x=`onCompositionStart`);x&&(ar&&n.locale!==`ko`&&(ur||x!==`onCompositionStart`?x===`onCompositionEnd`&&ur&&(b=En()):(Cn=i,wn=`value`in Cn?Cn.value:Cn.textContent,ur=!0)),y=Ed(r,x),0<y.length&&(x=new Un(x,e,null,n,i),s.push({event:x,listeners:y}),b?x.data=b:(b=lr(n),b!==null&&(x.data=b)))),(b=ir?dr(e,n):fr(e,n))&&(x=Ed(r,`onBeforeInput`),0<x.length&&(y=new Un(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:y,listeners:x}),y.data=b)),md(s,e,r,n,i)}yd(s,t)})}function Td(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ed(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=yn(e,n),i!=null&&r.unshift(Td(e,i,a)),i=yn(e,t),i!=null&&r.push(Td(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Dd(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Od(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=yn(n,a),l!=null&&o.unshift(Td(n,l,c))):i||(l=yn(n,a),l!=null&&o.push(Td(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var kd=/\r\n?/g,Ad=/\u0000|\uFFFD/g;function jd(e){return(typeof e==`string`?e:``+e).replace(kd,`
`).replace(Ad,``)}function Md(e,t){return t=jd(t),jd(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:typeof r==`string`?t===`body`||t===`textarea`&&r===``||nn(e,r):(typeof r==`number`||typeof r==`bigint`)&&t!==`body`&&nn(e,``+r);break;case`className`:Bt(e,`class`,r);break;case`tabIndex`:Bt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Bt(e,n,r);break;case`style`:on(e,r,o);break;case`data`:if(t!==`object`){Bt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=un(``+r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=un(``+r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=dn);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=un(``+r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``+r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),zt(e,`popover`,r);break;case`xlinkActuate`:Vt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Vt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Vt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Vt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Vt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Vt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Vt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Vt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Vt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:zt(e,`is`,r);break;case`innerText`:case`textContent`:break;default:(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)&&(n=cn.get(n)||n,zt(e,n,r))}}function Nd(e,t,n,r,a,o){switch(n){case`style`:on(e,r,o);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`children`:typeof r==`string`?nn(e,r):(typeof r==`number`||typeof r==`bigint`)&&nn(e,``+r);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`onClick`:r!=null&&(e.onclick=dn);break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:break;case`innerText`:case`textContent`:break;default:if(!Mt.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),t=n.slice(2,a?n.length-7:void 0),o=e[vt]||null,o=o==null?null:o[n],typeof o==`function`&&e.removeEventListener(t,o,a),typeof r==`function`)){typeof o!=`function`&&o!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,r,a);break a}n in e?e[n]=r:!0===r?e.setAttribute(n,``):zt(e,n,r)}}}function Pd(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}Zt(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&$t(e,!!r,n,!0):$t(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}tn(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:$(e,t,l,r,n,null)}return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<_d.length;r++)Q(_d[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(sn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&Nd(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}function Fd(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:o=m;break;case`name`:a=m;break;case`checked`:u=m;break;case`defaultChecked`:d=m;break;case`value`:s=m;break;case`defaultValue`:c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}Xt(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:p=o;break;case`defaultValue`:c=o;break;case`multiple`:s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?$t(e,!!n,n?[]:``,!1):$t(e,!!n,t,!0)):$t(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:p=a;break;case`defaultValue`:m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}en(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:$(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:$(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(sn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&Nd(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||Nd(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function Id(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function Ld(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&Id(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&Id(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var Rd=null,zd=null;function Bd(e){return e.nodeType===9?e:e.ownerDocument}function Vd(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function Hd(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function Ud(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Wd=null;function Gd(){var e=window.event;return e&&e.type===`popstate`?e!==Wd&&(Wd=e,!0):(Wd=null,!1)}var Kd=typeof setTimeout==`function`?setTimeout:void 0,qd=typeof clearTimeout==`function`?clearTimeout:void 0,Jd=typeof Promise==`function`?Promise:void 0,Yd=typeof queueMicrotask==`function`?queueMicrotask:Jd===void 0?Kd:function(e){return Jd.resolve(null).then(e).catch(Xd)};function Xd(e){setTimeout(function(){throw e})}function Zd(e){return e===`head`}function Qd(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Np(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)pf(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,pf(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[wt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&pf(e.ownerDocument.body)}n=i}while(n);Np(t)}function $d(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function ef(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:ef(n),Tt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function tf(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[wt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=cf(e.nextSibling),e===null)break}return null}function nf(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=cf(e.nextSibling),e===null))return null;return e}function rf(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=cf(e.nextSibling),e===null))return null;return e}function af(e){return e.data===`$?`||e.data===`$~`}function of(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function sf(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function cf(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var lf=null;function uf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return cf(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function df(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ff(e,t,n){switch(t=Bd(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function pf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Tt(e)}var mf=new Map,hf=new Set;function gf(e){return typeof e.getRootNode==`function`?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var _f=E.d;E.d={f:vf,r:yf,D:Sf,C:Cf,L:wf,m:Tf,X:Df,S:Ef,M:Of};function vf(){var e=_f.f(),t=bu();return e||t}function yf(e){var t=Dt(e);t!==null&&t.tag===5&&t.type===`form`?Ds(t):_f.r(e)}var bf=typeof document>`u`?null:document;function xf(e,t,n){var r=bf;if(r&&typeof t==`string`&&t){var i=Yt(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),hf.has(i)||(hf.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),Pd(t,`link`,e),At(t),r.head.appendChild(t)))}}function Sf(e){_f.D(e),xf(`dns-prefetch`,e,null)}function Cf(e,t){_f.C(e,t),xf(`preconnect`,e,t)}function wf(e,t,n){_f.L(e,t,n);var r=bf;if(r&&e&&t){var i=`link[rel="preload"][as="`+Yt(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+Yt(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+Yt(n.imageSizes)+`"]`)):i+=`[href="`+Yt(e)+`"]`;var a=i;switch(t){case`style`:a=Af(e);break;case`script`:a=Pf(e)}mf.has(a)||(e=h({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),mf.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(jf(a))||t===`script`&&r.querySelector(Ff(a))||(t=r.createElement(`link`),Pd(t,`link`,e),At(t),r.head.appendChild(t)))}}function Tf(e,t){_f.m(e,t);var n=bf;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+Yt(r)+`"][href="`+Yt(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Pf(e)}if(!mf.has(a)&&(e=h({rel:`modulepreload`,href:e},t),mf.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Ff(a)))return}r=n.createElement(`link`),Pd(r,`link`,e),At(r),n.head.appendChild(r)}}}function Ef(e,t,n){_f.S(e,t,n);var r=bf;if(r&&e){var i=kt(r).hoistableStyles,a=Af(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(jf(a)))s.loading=5;else{e=h({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=mf.get(a))&&Rf(e,n);var c=o=r.createElement(`link`);At(c),Pd(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Lf(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Df(e,t){_f.X(e,t);var n=bf;if(n&&e){var r=kt(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=h({src:e,async:!0},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),At(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Of(e,t){_f.M(e,t);var n=bf;if(n&&e){var r=kt(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=h({src:e,async:!0,type:`module`},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),At(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function kf(e,t,n,r){var a=(a=ve.current)?gf(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(t=Af(n.href),n=kt(a).hoistableStyles,r=n.get(t),r||(r={type:`style`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Af(n.href);var o=kt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(jf(e)))&&!o._p&&(s.instance=o,s.state.loading=5),mf.has(e)||(n={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},mf.set(e,n),o||Nf(a,e,n,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(t=Pf(n),n=kt(a).hoistableScripts,r=n.get(t),r||(r={type:`script`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Af(e){return`href="`+Yt(e)+`"`}function jf(e){return`link[rel="stylesheet"][`+e+`]`}function Mf(e){return h({},e,{"data-precedence":e.precedence,precedence:null})}function Nf(e,t,n,r){e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)?r.loading=1:(t=e.createElement(`link`),r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2}),Pd(t,`link`,n),At(t),e.head.appendChild(t))}function Pf(e){return`[src="`+Yt(e)+`"]`}function Ff(e){return`script[async]`+e}function If(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+Yt(n.href)+`"]`);if(r)return t.instance=r,At(r),r;var a=h({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),At(r),Pd(r,`style`,a),Lf(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Af(n.href);var o=e.querySelector(jf(a));if(o)return t.state.loading|=4,t.instance=o,At(o),o;r=Mf(n),(a=mf.get(a))&&Rf(r,a),o=(e.ownerDocument||e).createElement(`link`),At(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),Pd(o,`link`,r),t.state.loading|=4,Lf(o,n.precedence,e),t.instance=o;case`script`:return o=Pf(n.src),(a=e.querySelector(Ff(o)))?(t.instance=a,At(a),a):(r=n,(a=mf.get(o))&&(r=h({},n),zf(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),At(a),Pd(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Lf(r,n.precedence,e));return t.instance}function Lf(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Rf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function zf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Bf=null;function Vf(e,t,n){if(Bf===null){var r=new Map,i=Bf=new Map;i.set(n,r)}else i=Bf,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[wt]||a[_t]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Hf(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Uf(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Wf(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Gf(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Af(r.href),a=t.querySelector(jf(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=Jf.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,At(a);return}a=t.ownerDocument||t,r=Mf(r),(i=mf.get(i))&&Rf(r,i),a=a.createElement(`link`),At(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),Pd(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Jf.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var Kf=0;function qf(e,t){return e.stylesheets&&e.count===0&&Xf(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&Kf===0&&(Kf=62500*Ld());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>Kf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function Jf(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Xf(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Yf=null;function Xf(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yf=new Map,t.forEach(Zf,e),Yf=null,Jf.call(e))}function Zf(e,t){if(!(t.state.loading&4)){var n=Yf.get(e);if(n)var r=n.get(null);else{n=new Map,Yf.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=Jf.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Qf={$$typeof:S,Provider:null,Consumer:null,_currentValue:de,_currentValue2:de,_threadCount:0};function $f(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ot(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ot(0),this.hiddenUpdates=ot(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function ep(e,t,n,r,i,a,o,s,c,l,u,d){return e=new $f(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=A(3,null,null,t),e.current=a,a.stateNode=e,t=ua(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},Ua(a),e}function tp(e){return e?(e=hi,e):hi}function np(e,t,n,r,i,a){i=tp(i),r.context===null?r.context=i:r.pendingContext=i,r=Ga(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=Ka(e,r,t),n!==null&&(hu(n,e,t),qa(n,e,t))}function rp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ip(e,t){rp(e,t),(e=e.alternate)&&rp(e,t)}function ap(e){if(e.tag===13||e.tag===31){var t=fi(e,67108864);t!==null&&hu(t,e,67108864),ip(e,67108864)}}function op(e){if(e.tag===13||e.tag===31){var t=pu();t=ft(t);var n=fi(e,t);n!==null&&hu(n,e,t),ip(e,t)}}var sp=!0;function cp(e,t,n,r){var i=T.T;T.T=null;var a=E.p;try{E.p=2,up(e,t,n,r)}finally{E.p=a,T.T=i}}function lp(e,t,n,r){var i=T.T;T.T=null;var a=E.p;try{E.p=8,up(e,t,n,r)}finally{E.p=a,T.T=i}}function up(e,t,n,r){if(sp){var i=dp(r);if(i===null)wd(e,t,r,fp,n),Cp(e,r);else if(Tp(i,e,t,n,r))r.stopPropagation();else if(Cp(e,r),t&4&&-1<Sp.indexOf(e)){for(;i!==null;){var a=Dt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=tt(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-Je(o);s.entanglements[1]|=c,o&=~c}rd(a),!(G&6)&&(tu=Ie()+500,id(0,!1))}}break;case 31:case 13:s=fi(a,2),s!==null&&hu(s,a,2),bu(),ip(a,2)}if(a=dp(r),a===null&&wd(e,t,r,fp,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else wd(e,t,r,null,n)}}function dp(e){return e=pn(e),pp(e)}var fp=null;function pp(e){if(fp=null,e=Et(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fp=e,null}function mp(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Le()){case Re:return 2;case ze:return 8;case Be:case Ve:return 32;case He:return 268435456;default:return 32}default:return 32}}var hp=!1,gp=null,_p=null,vp=null,yp=new Map,bp=new Map,xp=[],Sp=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Cp(e,t){switch(e){case`focusin`:case`focusout`:gp=null;break;case`dragenter`:case`dragleave`:_p=null;break;case`mouseover`:case`mouseout`:vp=null;break;case`pointerover`:case`pointerout`:yp.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:bp.delete(t.pointerId)}}function wp(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Dt(t),t!==null&&ap(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Tp(e,t,n,r,i){switch(t){case`focusin`:return gp=wp(gp,e,t,n,r,i),!0;case`dragenter`:return _p=wp(_p,e,t,n,r,i),!0;case`mouseover`:return vp=wp(vp,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return yp.set(a,wp(yp.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,bp.set(a,wp(bp.get(a)||null,e,t,n,r,i)),!0}return!1}function Ep(e){var t=Et(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,ht(e.priority,function(){op(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,ht(e.priority,function(){op(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Dp(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=dp(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);fn=r,n.target.dispatchEvent(r),fn=null}else return t=Dt(n),t!==null&&ap(t),e.blockedOn=n,!1;t.shift()}return!0}function Op(e,t,n){Dp(e)&&n.delete(t)}function kp(){hp=!1,gp!==null&&Dp(gp)&&(gp=null),_p!==null&&Dp(_p)&&(_p=null),vp!==null&&Dp(vp)&&(vp=null),yp.forEach(Op),bp.forEach(Op)}function Ap(e,n){e.blockedOn===n&&(e.blockedOn=null,hp||(hp=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,kp)))}var jp=null;function Mp(e){jp!==e&&(jp=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){jp===e&&(jp=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(pp(r||n)===null)continue;break}var a=Dt(n);a!==null&&(e.splice(t,3),t-=3,Ts(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Np(e){function t(t){return Ap(t,e)}gp!==null&&Ap(gp,e),_p!==null&&Ap(_p,e),vp!==null&&Ap(vp,e),yp.forEach(t),bp.forEach(t);for(var n=0;n<xp.length;n++){var r=xp[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<xp.length&&(n=xp[0],n.blockedOn===null);)Ep(n),n.blockedOn===null&&xp.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[vt]||null;if(typeof a==`function`)o||Mp(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[vt]||null)s=o.formAction;else if(pp(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Mp(n)}}}function Pp(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Fp(e){this._internalRoot=e}Ip.prototype.render=Fp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;np(n,pu(),e,t,null,null)},Ip.prototype.unmount=Fp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;np(e.current,2,null,e,null,null),bu(),t[yt]=null}};function Ip(e){this._internalRoot=e}Ip.prototype.unstable_scheduleHydration=function(e){if(e){var t=mt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<xp.length&&t!==0&&t<xp[n].priority;n++);xp.splice(n,0,e),n===0&&Ep(e)}};var Lp=n.version;if(Lp!==`19.2.8`)throw Error(i(527,Lp,`19.2.8`));E.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode,e};var Rp={bundleType:0,version:`19.2.8`,rendererPackageName:`react-dom`,currentDispatcherRef:T,reconcilerVersion:`19.2.8`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var zp=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zp.isDisabled&&zp.supportsFiber)try{Ge=zp.inject(Rp),Ke=zp}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Js,s=Ys,c=Xs;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=ep(e,1,!1,null,null,n,r,null,o,s,c,Pp),e[yt]=t.current,Sd(e),new Fp(t)}})),g=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=c(u(),1),v=g(),y=`modulepreload`,b=function(e){return`/`+e},x={},ee=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=o(t.map(t=>{if(t=b(t,n),t=s(t),t in x)return;x[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:y,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},S=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,C=/^[\\/]{2}/;function te(e,t){return t+e.replace(/\\/g,`/`)}var ne=`popstate`;function re(e){return typeof e==`object`&&!!e&&`pathname`in e&&`search`in e&&`hash`in e&&`state`in e&&`key`in e}function ie(e={}){function t(e,t){let n=t.state?.masked,{pathname:r,search:i,hash:a}=n||e.location;return ce(``,{pathname:r,search:i,hash:a},t.state&&t.state.usr||null,t.state&&t.state.key||`default`,n?{pathname:e.location.pathname,search:e.location.search,hash:e.location.hash}:void 0)}function n(e,t){return typeof t==`string`?t:le(t)}return T(t,n,null,e)}function w(e,t){if(e===!1||e==null)throw Error(t)}function ae(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function oe(){return Math.random().toString(36).substring(2,10)}function se(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function ce(e,t,n=null,r,i){return{pathname:typeof e==`string`?e:e.pathname,search:``,hash:``,...typeof t==`string`?ue(t):t,state:n,key:t&&t.key||r||oe(),mask:i}}function le({pathname:e=`/`,search:t=``,hash:n=``}){return t&&t!==`?`&&(e+=t.charAt(0)===`?`?t:`?`+t),n&&n!==`#`&&(e+=n.charAt(0)===`#`?n:`#`+n),e}function ue(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function T(e,t,n,r={}){let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=`POP`,c=null,l=u();l??(l=0,o.replaceState({...o.state,idx:l},``));function u(){return(o.state||{idx:null}).idx}function d(){s=`POP`;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:h.location,delta:t})}function f(e,t){s=`PUSH`;let r=re(e)?e:ce(h.location,e,t);n&&n(r,e),l=u()+1;let d=se(r,l),f=h.createHref(r.mask||r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:h.location,delta:1})}function p(e,t){s=`REPLACE`;let r=re(e)?e:ce(h.location,e,t);n&&n(r,e),l=u();let i=se(r,l),d=h.createHref(r.mask||r);o.replaceState(i,``,d),a&&c&&c({action:s,location:h.location,delta:0})}function m(e){return E(i,e)}let h={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(ne,d),c=e,()=>{i.removeEventListener(ne,d),c=null}},createHref(e){return t(i,e)},createURL:m,encodeLocation(e){let t=m(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:f,replace:p,go(e){return o.go(e)}};return h}function E(e,t,n=!1){let r=`http://localhost`;e&&(r=e.location.origin===`null`?e.location.href:e.location.origin),w(r,`No window.location.(origin|href) available to create URL`);let i=typeof t==`string`?t:le(t);return i=i.replace(/ $/,`%20`),!n&&C.test(i)&&(i=r+i),new URL(i,r)}function de(e,t,n=`/`){return fe(e,t,n,!1)}function fe(e,t,n,r,i){let a=Ae((typeof t==`string`?ue(t):t).pathname||`/`,n);if(a==null)return null;let o=i??pe(e),s=null,c=ke(a);for(let e=0;s==null&&e<o.length;++e)s=Te(o[e],c,r);return s}function pe(e){let t=me(e);return D(t),t}function me(e,t=[],n=[],r=``,i=!1){let a=(e,a,o=i,s)=>{let c={relativePath:s===void 0?e.path||``:s,caseSensitive:e.caseSensitive===!0,childrenIndex:a,route:e};if(c.relativePath.startsWith(`/`)){if(!c.relativePath.startsWith(r)&&o)return;w(c.relativePath.startsWith(r),`Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),c.relativePath=c.relativePath.slice(r.length)}let l=Re([r,c.relativePath]),u=n.concat(c);e.children&&e.children.length>0&&(w(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),me(e.children,t,u,l,o)),!(e.path==null&&!e.index)&&t.push({path:l,score:Ce(l,e.index),routesMeta:u.map((e,t)=>{let[n,r]=Oe(e.relativePath,e.caseSensitive,t===u.length-1);return{...e,matcher:n,compiledParams:r}})})};return e.forEach((e,t)=>{if(e.path===``||!e.path?.includes(`?`))a(e,t);else for(let n of he(e.path))a(e,t,!0,n)}),t}function he(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=he(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}function D(e){e.sort((e,t)=>e.score===t.score?we(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score)}var ge=/^:[\w-]+$/,_e=3,ve=2,ye=1,be=10,xe=-2,Se=e=>e===`*`;function Ce(e,t){let n=e.split(`/`),r=n.length;return n.some(Se)&&(r+=xe),t&&(r+=ve),n.filter(e=>!Se(e)).reduce((e,t)=>e+(ge.test(t)?_e:t===``?ye:be),r)}function we(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function Te(e,t,n=!1){let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u={path:s.relativePath,caseSensitive:s.caseSensitive,end:c},d=s.matcher&&s.compiledParams?De(u,l,s.matcher,s.compiledParams):Ee(u,l),f=s.route;if(!d&&c&&n&&!r[r.length-1].route.index&&(d=Ee({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!d)return null;Object.assign(i,d.params),o.push({params:i,pathname:Re([a,d.pathname]),pathnameBase:Be(Re([a,d.pathnameBase])),route:f}),d.pathnameBase!==`/`&&(a=Re([a,d.pathnameBase]))}return o}function Ee(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=Oe(e.path,e.caseSensitive,e.end);return De(e,t,n,r)}function De(e,t,n,r){let i=t.match(n);if(!i)return null;let a=i[0],o=a.replace(/(.)\/+$/,`$1`),s=i.slice(1);return{params:r.reduce((e,{paramName:t,isOptional:n},r)=>{if(t===`*`){let e=s[r]||``;o=a.slice(0,a.length-e.length).replace(/(.)\/+$/,`$1`)}let i=s[r];return e[t]=n&&!i?void 0:(i||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function Oe(e,t=!1,n=!0){ae(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,`/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,`/*`)}".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n,i,a)=>{if(r.push({paramName:t,isOptional:n!=null}),n){let t=a.charAt(i+e.length);return t&&t!==`/`?`/([^\\/]*)`:`(?:/([^\\/]*))?`}return`/([^\\/]+)`}).replace(/\/([\w-]+)\?(\/|$)/g,`(/$1)?$2`);return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function ke(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return ae(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function Ae(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}function je(e,t=`/`){let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?ue(e):e,a;return n?(n=Le(n),a=n.startsWith(`/`)?Me(n.substring(1),`/`):Me(n,t)):a=t,{pathname:a,search:Ve(r),hash:He(i)}}function Me(e,t){let n=ze(t).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function Ne(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Pe(e){return e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function Fe(e){let t=Pe(e);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function Ie(e,t,n,r=!1){let i;typeof e==`string`?i=ue(e):(i={...e},w(!i.pathname||!i.pathname.includes(`?`),Ne(`?`,`pathname`,`search`,i)),w(!i.pathname||!i.pathname.includes(`#`),Ne(`#`,`pathname`,`hash`,i)),w(!i.search||!i.search.includes(`#`),Ne(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=je(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var Le=e=>e.replace(/[\\/]{2,}/g,`/`),Re=e=>Le(e.join(`/`)),ze=e=>e.replace(/\/+$/,``),Be=e=>ze(e).replace(/^\/*/,`/`),Ve=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,He=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e,Ue=class{constructor(e,t,n,r=!1){this.status=e,this.statusText=t||``,this.internal=r,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function We(e){return e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e}function Ge(e){return Re(e.map(e=>e.route.path).filter(Boolean))||`/`}var Ke=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function qe(e,t){let n=e;if(typeof n!=`string`||!S.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let r=n,i=!1;if(Ke)try{let e=new URL(window.location.href),r=C.test(n)?new URL(te(n,e.protocol)):new URL(n),a=Ae(r.pathname,t);r.origin===e.origin&&a!=null?n=a+r.search+r.hash:i=!0}catch{ae(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:i,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var Je=[`POST`,`PUT`,`PATCH`,`DELETE`];new Set(Je);var Ye=[`GET`,...Je];new Set(Ye);var Xe=[`about:`,`blob:`,`chrome:`,`chrome-untrusted:`,`content:`,`data:`,`devtools:`,`file:`,`filesystem:`,`javascript:`];function Ze(e){try{return Xe.includes(new URL(e).protocol)}catch{return!1}}var Qe=_.createContext(null);Qe.displayName=`DataRouter`;var $e=_.createContext(null);$e.displayName=`DataRouterState`;var et=_.createContext(!1);function tt(){return _.useContext(et)}var nt=_.createContext({isTransitioning:!1});nt.displayName=`ViewTransition`;var rt=_.createContext(new Map);rt.displayName=`Fetchers`;var it=_.createContext(null);it.displayName=`Await`;var at=_.createContext(null);at.displayName=`Navigation`;var ot=_.createContext(null);ot.displayName=`Location`;var st=_.createContext({outlet:null,matches:[],isDataRoute:!1});st.displayName=`Route`;var ct=_.createContext(null);ct.displayName=`RouteError`;var lt=`REACT_ROUTER_ERROR`,ut=`REDIRECT`,dt=`ROUTE_ERROR_RESPONSE`;function ft(e){if(e.startsWith(`${lt}:${ut}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`&&typeof t.location==`string`&&typeof t.reloadDocument==`boolean`&&typeof t.replace==`boolean`)return t}catch{}}function pt(e){if(e.startsWith(`${lt}:${dt}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`)return new Ue(t.status,t.statusText,t.data)}catch{}}function mt(e,{relative:t}={}){w(ht(),`useHref() may be used only in the context of a <Router> component.`);let{basename:n,navigator:r}=_.useContext(at),{hash:i,pathname:a,search:o}=St(e,{relative:t}),s=a;return n!==`/`&&(s=a===`/`?n:Re([n,a])),r.createHref({pathname:s,search:o,hash:i})}function ht(){return _.useContext(ot)!=null}function gt(){return w(ht(),`useLocation() may be used only in the context of a <Router> component.`),_.useContext(ot).location}var _t=`You should call navigate() in a React.useEffect(), not when your component is first rendered.`;function vt(e){_.useContext(at).static||_.useLayoutEffect(e)}function yt(){let{isDataRoute:e}=_.useContext(st);return e?zt():bt()}function bt(){w(ht(),`useNavigate() may be used only in the context of a <Router> component.`);let e=_.useContext(Qe),{basename:t,navigator:n}=_.useContext(at),{matches:r}=_.useContext(st),{pathname:i}=gt(),a=JSON.stringify(Fe(r)),o=_.useRef(!1);return vt(()=>{o.current=!0}),_.useCallback((r,s={})=>{if(ae(o.current,_t),!o.current)return;if(typeof r==`number`){n.go(r);return}let c=Ie(r,JSON.parse(a),i,s.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:Re([t,c.pathname])),(s.replace?n.replace:n.push)(c,s.state,s)},[t,n,a,i,e])}_.createContext(null);function xt(){let{matches:e}=_.useContext(st);return e[e.length-1]?.params??{}}function St(e,{relative:t}={}){let{matches:n}=_.useContext(st),{pathname:r}=gt(),i=JSON.stringify(Fe(n));return _.useMemo(()=>Ie(e,JSON.parse(i),r,t===`path`),[e,i,r,t])}function Ct(e,t){return wt(e,t)}function wt(e,t,n){w(ht(),`useRoutes() may be used only in the context of a <Router> component.`);let{navigator:r}=_.useContext(at),{matches:i}=_.useContext(st),a=i[i.length-1],o=a?a.params:{},s=a?a.pathname:`/`,c=a?a.pathnameBase:`/`,l=a&&a.route;{let e=l&&l.path||``;Vt(s,!l||e.endsWith(`*`)||e.endsWith(`*?`),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e===`/`?`*`:`${e}/*`}">.`)}let u=gt(),d;if(t){let e=typeof t==`string`?ue(t):t;w(c===`/`||e.pathname?.startsWith(c),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),d=e}else d=u;let f=d.pathname||`/`,p=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);p=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let m=n&&n.state.matches.length?n.state.matches.map(e=>Object.assign(e,{route:n.manifest[e.route.id]||e.route})):de(e,{pathname:p});ae(l||m!=null,`No routes matched location "${d.pathname}${d.search}${d.hash}" `),ae(m==null||m[m.length-1].route.element!==void 0||m[m.length-1].route.Component!==void 0||m[m.length-1].route.lazy!==void 0,`Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let h=jt(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},o,e.params),pathname:Re([c,r.encodeLocation?r.encodeLocation(e.pathname.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:Re([c,r.encodeLocation?r.encodeLocation(e.pathnameBase.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathnameBase])})),i,n);return t&&h?_.createElement(ot.Provider,{value:{location:{pathname:`/`,search:``,hash:``,state:null,key:`default`,mask:void 0,...d},navigationType:`POP`}},h):h}function Tt(){let e=Rt(),t=We(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r=`rgba(200,200,200, 0.5)`,i={padding:`0.5rem`,backgroundColor:r},a={padding:`2px 4px`,backgroundColor:r},o=null;return console.error(`Error handled by React Router default ErrorBoundary:`,e),o=_.createElement(_.Fragment,null,_.createElement(`p`,null,`💿 Hey developer 👋`),_.createElement(`p`,null,`You can provide a way better UX than this when your app throws errors by providing your own `,_.createElement(`code`,{style:a},`ErrorBoundary`),` or`,` `,_.createElement(`code`,{style:a},`errorElement`),` prop on your route.`)),_.createElement(_.Fragment,null,_.createElement(`h2`,null,`Unexpected Application Error!`),_.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?_.createElement(`pre`,{style:i},n):null,o)}var Et=_.createElement(Tt,null),Dt=class extends _.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error(`React Router caught the following error during render`,e)}render(){let e=this.state.error;if(this.context&&typeof e==`object`&&e&&`digest`in e&&typeof e.digest==`string`){let t=pt(e.digest);t&&(e=t)}let t=e===void 0?this.props.children:_.createElement(st.Provider,{value:this.props.routeContext},_.createElement(ct.Provider,{value:e,children:this.props.component}));return this.context?_.createElement(kt,{error:e},t):t}};Dt.contextType=et;var Ot=new WeakMap;function kt({children:e,error:t}){let{basename:n}=_.useContext(at);if(typeof t==`object`&&t&&`digest`in t&&typeof t.digest==`string`){let e=ft(t.digest);if(e){let r=Ot.get(t);if(r)throw r;let i=qe(e.location,n),a=i.absoluteURL||i.to;if(Ze(a))throw Error(`Invalid redirect location`);if(Ke&&!Ot.get(t)){if(i.isExternal||e.reloadDocument)window.location.href=a;else{let n=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(i.to,{replace:e.replace}));throw Ot.set(t,n),n}}return _.createElement(`meta`,{httpEquiv:`refresh`,content:`0;url=${a}`})}}return e}function At({routeContext:e,match:t,children:n}){let r=_.useContext(Qe);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),_.createElement(st.Provider,{value:e},n)}function jt(e,t=[],n){let r=n?.state;if(e==null){if(!r)return null;if(r.errors)e=r.matches;else if(t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let i=e,a=r?.errors;if(a!=null){let e=i.findIndex(e=>e.route.id&&a?.[e.route.id]!==void 0);w(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),i=i.slice(0,Math.min(i.length,e+1))}let o=!1,s=-1;if(n&&r){o=r.renderFallback;for(let e=0;e<i.length;e++){let t=i[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(s=e),t.route.id){let{loaderData:e,errors:a}=r,c=t.route.loader&&!e.hasOwnProperty(t.route.id)&&(!a||a[t.route.id]===void 0);if(t.route.lazy||c){n.isStatic&&(o=!0),i=s>=0?i.slice(0,s+1):[i[0]];break}}}}let c=n?.onError,l=r&&c?(e,t)=>{c(e,{location:r.location,params:r.matches?.[0]?.params??{},pattern:Ge(r.matches),errorInfo:t})}:void 0;return i.reduceRight((e,n,c)=>{let u,d=!1,f=null,p=null;r&&(u=a&&n.route.id?a[n.route.id]:void 0,f=n.route.errorElement||Et,o&&(s<0&&c===0?(Vt(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),d=!0,p=null):s===c&&(d=!0,p=n.route.hydrateFallbackElement||null)));let m=t.concat(i.slice(0,c+1)),h=()=>{let t;return t=u?f:d?p:n.route.Component?_.createElement(n.route.Component,null):n.route.element?n.route.element:e,_.createElement(At,{match:n,routeContext:{outlet:e,matches:m,isDataRoute:r!=null},children:t})};return r&&(n.route.ErrorBoundary||n.route.errorElement||c===0)?_.createElement(Dt,{location:r.location,revalidation:r.revalidation,component:f,error:u,children:h(),routeContext:{outlet:null,matches:m,isDataRoute:!0},onError:l}):h()},null)}function Mt(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Nt(e){let t=_.useContext(Qe);return w(t,Mt(e)),t}function Pt(e){let t=_.useContext($e);return w(t,Mt(e)),t}function Ft(e){let t=_.useContext(st);return w(t,Mt(e)),t}function It(e){let t=Ft(e),n=t.matches[t.matches.length-1];return w(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function Lt(){return It(`useRouteId`)}function Rt(){let e=_.useContext(ct),t=Pt(`useRouteError`),n=It(`useRouteError`);return e===void 0?t.errors?.[n]:e}function zt(){let{router:e}=Nt(`useNavigate`),t=It(`useNavigate`),n=_.useRef(!1);return vt(()=>{n.current=!0}),_.useCallback(async(r,i={})=>{ae(n.current,_t),n.current&&(typeof r==`number`?await e.navigate(r):await e.navigate(r,{fromRouteId:t,...i}))},[e,t])}var Bt={};function Vt(e,t,n){!t&&!Bt[e]&&(Bt[e]=!0,ae(!1,n))}_.memo(Ht);function Ht({routes:e,manifest:t,future:n,state:r,isStatic:i,onError:a}){return wt(e,void 0,{manifest:t,state:r,isStatic:i,onError:a,future:n})}function Ut({to:e,replace:t,state:n,relative:r}){w(ht(),`<Navigate> may be used only in the context of a <Router> component.`);let{static:i}=_.useContext(at);ae(!i,`<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.`);let{matches:a}=_.useContext(st),{pathname:o}=gt(),s=yt(),c=Ie(e,Fe(a),o,r===`path`),l=JSON.stringify(c);return _.useEffect(()=>{s(JSON.parse(l),{replace:t,state:n,relative:r})},[s,l,r,t,n]),null}function Wt(e){w(!1,`A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.`)}function Gt({basename:e=`/`,children:t=null,location:n,navigationType:r=`POP`,navigator:i,static:a=!1,useTransitions:o}){w(!ht(),`You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);let s=e.replace(/^\/*/,`/`),c=_.useMemo(()=>({basename:s,navigator:i,static:a,useTransitions:o,future:{}}),[s,i,a,o]);typeof n==`string`&&(n=ue(n));let{pathname:l=`/`,search:u=``,hash:d=``,state:f=null,key:p=`default`,mask:m}=n,h=_.useMemo(()=>{let e=Ae(l,s);return e==null?null:{location:{pathname:e,search:u,hash:d,state:f,key:p,mask:m},navigationType:r}},[s,l,u,d,f,p,r,m]);return ae(h!=null,`<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`),h==null?null:_.createElement(at.Provider,{value:c},_.createElement(ot.Provider,{children:t,value:h}))}function Kt({children:e,location:t}){return Ct(qt(e),t)}_.Component;function qt(e,t=[]){let n=[];return _.Children.forEach(e,(e,r)=>{if(!_.isValidElement(e))return;let i=[...t,r];if(e.type===_.Fragment){n.push.apply(n,qt(e.props.children,i));return}w(e.type===Wt,`[${typeof e.type==`string`?e.type:e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),w(!e.props.index||!e.props.children,`An index route cannot have child routes.`);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,middleware:e.props.middleware,loader:e.props.loader,action:e.props.action,hydrateFallbackElement:e.props.hydrateFallbackElement,HydrateFallback:e.props.HydrateFallback,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.hasErrorBoundary===!0||e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=qt(e.props.children,i)),n.push(a)}),n}var Jt=`get`,Yt=`application/x-www-form-urlencoded`;function Xt(e){return typeof HTMLElement<`u`&&e instanceof HTMLElement}function Zt(e){return Xt(e)&&e.tagName.toLowerCase()===`button`}function Qt(e){return Xt(e)&&e.tagName.toLowerCase()===`form`}function $t(e){return Xt(e)&&e.tagName.toLowerCase()===`input`}function en(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function tn(e,t){return e.button===0&&(!t||t===`_self`)&&!en(e)}var nn=null;function rn(){if(nn===null)try{new FormData(document.createElement(`form`),0),nn=!1}catch{nn=!0}return nn}var an=new Set([`application/x-www-form-urlencoded`,`multipart/form-data`,`text/plain`]);function on(e){return e!=null&&!an.has(e)?(ae(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Yt}"`),null):e}function sn(e,t){let n,r,i,a,o;if(Qt(e)){let o=e.getAttribute(`action`);r=o?Ae(o,t):null,n=e.getAttribute(`method`)||Jt,i=on(e.getAttribute(`enctype`))||Yt,a=new FormData(e)}else if(Zt(e)||$t(e)&&(e.type===`submit`||e.type===`image`)){let o=e.form;if(o==null)throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);let s=e.getAttribute(`formaction`)||o.getAttribute(`action`);if(r=s?Ae(s,t):null,n=e.getAttribute(`formmethod`)||o.getAttribute(`method`)||Jt,i=on(e.getAttribute(`formenctype`))||on(o.getAttribute(`enctype`))||Yt,a=new FormData(o,e),!rn()){let{name:t,type:n,value:r}=e;if(n===`image`){let e=t?`${t}.`:``;a.append(`${e}x`,`0`),a.append(`${e}y`,`0`)}else t&&a.append(t,r)}}else if(Xt(e))throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);else n=Jt,r=null,i=Yt,o=e;return a&&i===`text/plain`&&(o=a,a=void 0),{action:r,method:n.toLowerCase(),encType:i,formData:a,body:o}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);function cn(e,t){if(e===!1||e==null)throw Error(t)}function ln(e,t,n,r){let i=typeof e==`string`?new URL(e,typeof window>`u`?`server://singlefetch/`:window.location.origin):e;return i.pathname=n?i.pathname.endsWith(`/`)?`${i.pathname}_.${r}`:`${i.pathname}.${r}`:i.pathname===`/`?`_root.${r}`:t&&Ae(i.pathname,t)===`/`?`${ze(t)}/_root.${r}`:`${ze(i.pathname)}.${r}`,i}async function un(e,t){if(e.id in t)return t[e.id];try{let n=await ee(()=>import(e.module),[]);return t[e.id]=n,n}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function dn(e){return e!=null&&typeof e.page==`string`}function fn(e){return e==null?!1:e.href==null?e.rel===`preload`&&typeof e.imageSrcSet==`string`&&typeof e.imageSizes==`string`:typeof e.rel==`string`&&typeof e.href==`string`}async function pn(e,t,n){return vn((await Promise.all(e.map(async e=>{let r=t.routes[e.route.id];if(r){let e=await un(r,n);return e.links?e.links():[]}return[]}))).flat(1).filter(fn).filter(e=>e.rel===`stylesheet`||e.rel===`preload`).map(e=>e.rel===`stylesheet`?{...e,rel:`prefetch`,as:`style`}:{...e,rel:`prefetch`}))}function mn(e,t,n,r,i,a){let o=(e,t)=>!n[t]||e.route.id!==n[t].route.id,s=(e,t)=>n[t].pathname!==e.pathname||n[t].route.path?.endsWith(`*`)&&n[t].params[`*`]!==e.params[`*`];return a===`assets`?t.filter((e,t)=>o(e,t)||s(e,t)):a===`data`?t.filter((t,a)=>{let c=r.routes[t.route.id];if(!c||!c.hasLoader)return!1;if(o(t,a)||s(t,a))return!0;if(t.route.shouldRevalidate){let r=t.route.shouldRevalidate({currentUrl:new URL(i.pathname+i.search+i.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if(typeof r==`boolean`)return r}return!0}):[]}function hn(e,t,{includeHydrateFallback:n}={}){return gn(e.map(e=>{let r=t.routes[e.route.id];if(!r)return[];let i=[r.module];return r.clientActionModule&&(i=i.concat(r.clientActionModule)),r.clientLoaderModule&&(i=i.concat(r.clientLoaderModule)),n&&r.hydrateFallbackModule&&(i=i.concat(r.hydrateFallbackModule)),r.imports&&(i=i.concat(r.imports)),i}).flat(1))}function gn(e){return[...new Set(e)]}function _n(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function vn(e,t){let n=new Set,r=new Set(t);return e.reduce((e,i)=>{if(t&&!dn(i)&&i.as===`script`&&i.href&&r.has(i.href))return e;let a=JSON.stringify(_n(i));return n.has(a)||(n.add(a),e.push({key:a,link:i})),e},[])}function yn(){let e=_.useContext(Qe);return cn(e,`You must render this element inside a <DataRouterContext.Provider> element`),e}function bn(){let e=_.useContext($e);return cn(e,`You must render this element inside a <DataRouterStateContext.Provider> element`),e}var xn=_.createContext(void 0);xn.displayName=`FrameworkContext`;function Sn(){let e=_.useContext(xn);return cn(e,`You must render this element inside a <HydratedRouter> element`),e}function Cn(e,t){let n=_.useContext(xn),[r,i]=_.useState(!1),[a,o]=_.useState(!1),{onFocus:s,onBlur:c,onMouseEnter:l,onMouseLeave:u,onTouchStart:d}=t,f=_.useRef(null);_.useEffect(()=>{if(e===`render`&&o(!0),e===`viewport`){let e=new IntersectionObserver(e=>{e.forEach(e=>{o(e.isIntersecting)})},{threshold:.5});return f.current&&e.observe(f.current),()=>{e.disconnect()}}},[e]),_.useEffect(()=>{if(r){let e=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(e)}}},[r]);let p=()=>{i(!0)},m=()=>{i(!1),o(!1)};return n?e===`intent`?[a,f,{onFocus:wn(s,p),onBlur:wn(c,m),onMouseEnter:wn(l,p),onMouseLeave:wn(u,m),onTouchStart:wn(d,p)}]:[a,f,{}]:[!1,f,{}]}function wn(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function Tn({page:e,...t}){let n=tt(),{nonce:r}=Sn(),{router:i}=yn(),a=_.useMemo(()=>de(i.routes,e,i.basename),[i.routes,e,i.basename]);return a?(t.nonce==null&&r&&(t={...t,nonce:r}),n?_.createElement(Dn,{page:e,matches:a,...t}):_.createElement(On,{page:e,matches:a,...t})):null}function En(e){let{manifest:t,routeModules:n}=Sn(),[r,i]=_.useState([]);return _.useEffect(()=>{let r=!1;return pn(e,t,n).then(e=>{r||i(e)}),()=>{r=!0}},[e,t,n]),r}function Dn({page:e,matches:t,...n}){let r=gt(),{future:i}=Sn(),{basename:a}=yn(),o=_.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=ln(e,a,i.v8_trailingSlashAwareDataRequests,`rsc`),o=!1,s=[];for(let e of t)typeof e.route.shouldRevalidate==`function`?o=!0:s.push(e.route.id);return o&&s.length>0&&n.searchParams.set(`_routes`,s.join(`,`)),[n.pathname+n.search]},[a,i.v8_trailingSlashAwareDataRequests,e,r,t]);return _.createElement(_.Fragment,null,o.map(e=>_.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})))}function On({page:e,matches:t,...n}){let r=gt(),{future:i,manifest:a,routeModules:o}=Sn(),{basename:s}=yn(),{loaderData:c,matches:l}=bn(),u=_.useMemo(()=>mn(e,t,l,a,r,`data`),[e,t,l,a,r]),d=_.useMemo(()=>mn(e,t,l,a,r,`assets`),[e,t,l,a,r]),f=_.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=new Set,l=!1;if(t.forEach(e=>{let t=a.routes[e.route.id];!t||!t.hasLoader||(!u.some(t=>t.route.id===e.route.id)&&e.route.id in c&&o[e.route.id]?.shouldRevalidate||t.hasClientLoader?l=!0:n.add(e.route.id))}),n.size===0)return[];let d=ln(e,s,i.v8_trailingSlashAwareDataRequests,`data`);return l&&n.size>0&&d.searchParams.set(`_routes`,t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(`,`)),[d.pathname+d.search]},[s,i.v8_trailingSlashAwareDataRequests,c,r,a,u,t,e,o]),p=_.useMemo(()=>hn(d,a),[d,a]),m=En(d);return _.createElement(_.Fragment,null,f.map(e=>_.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})),p.map(e=>_.createElement(`link`,{key:e,rel:`modulepreload`,href:e,...n})),m.map(({key:e,link:t})=>_.createElement(`link`,{key:e,nonce:n.nonce,...t,crossOrigin:t.crossOrigin??n.crossOrigin})))}function kn(...e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}_.Component;var An=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;try{An&&(window.__reactRouterVersion=`7.18.2`)}catch{}function jn({basename:e,children:t,useTransitions:n,window:r}){let i=_.useRef();i.current??=ie({window:r,v5Compat:!0});let a=i.current,[o,s]=_.useState({action:a.action,location:a.location}),c=_.useCallback(e=>{n===!1?s(e):_.startTransition(()=>s(e))},[n]);return _.useLayoutEffect(()=>a.listen(c),[a,c]),_.createElement(Gt,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,useTransitions:n})}var O=_.forwardRef(function({onClick:e,discover:t=`render`,prefetch:n=`none`,relative:r,reloadDocument:i,replace:a,mask:o,state:s,target:c,to:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m){let{basename:h,navigator:g,useTransitions:v}=_.useContext(at),y=typeof l==`string`&&S.test(l),b=qe(l,h);l=b.to;let x=mt(l,{relative:r}),ee=gt(),C=null;if(o){let e=Ie(o,[],ee.mask?ee.mask.pathname:`/`,!0);h!==`/`&&(e.pathname=e.pathname===`/`?h:Re([h,e.pathname])),C=g.createHref(e)}let[te,ne,re]=Cn(n,p),ie=In(l,{replace:a,mask:o,state:s,target:c,preventScrollReset:u,relative:r,viewTransition:d,defaultShouldRevalidate:f,useTransitions:v});function w(t){e&&e(t),t.defaultPrevented||ie(t)}let ae=!(b.isExternal||i),oe=_.createElement(`a`,{...p,...re,href:(ae?C:void 0)||b.absoluteURL||x,onClick:ae?w:e,ref:kn(m,ne),target:c,"data-discover":!y&&t===`render`?`true`:void 0});return te&&!y?_.createElement(_.Fragment,null,oe,_.createElement(Tn,{page:x})):oe});O.displayName=`Link`;var Mn=_.forwardRef(function({"aria-current":e=`page`,caseSensitive:t=!1,className:n=``,end:r=!1,style:i,to:a,viewTransition:o,children:s,...c},l){let u=St(a,{relative:c.relative}),d=gt(),f=_.useContext($e),{navigator:p,basename:m}=_.useContext(at),h=f!=null&&Vn(u)&&o===!0,g=p.encodeLocation?p.encodeLocation(u).pathname:u.pathname,v=d.pathname,y=f&&f.navigation&&f.navigation.location?f.navigation.location.pathname:null;t||(v=v.toLowerCase(),y=y?y.toLowerCase():null,g=g.toLowerCase()),y&&m&&(y=Ae(y,m)||y);let b=g!==`/`&&g.endsWith(`/`)?g.length-1:g.length,x=v===g||!r&&v.startsWith(g)&&v.charAt(b)===`/`,ee=y!=null&&(y===g||!r&&y.startsWith(g)&&y.charAt(g.length)===`/`),S={isActive:x,isPending:ee,isTransitioning:h},C=x?e:void 0,te;te=typeof n==`function`?n(S):[n,x?`active`:null,ee?`pending`:null,h?`transitioning`:null].filter(Boolean).join(` `);let ne=typeof i==`function`?i(S):i;return _.createElement(O,{...c,"aria-current":C,className:te,ref:l,style:ne,to:a,viewTransition:o},typeof s==`function`?s(S):s)});Mn.displayName=`NavLink`;var Nn=_.forwardRef(({discover:e=`render`,fetcherKey:t,navigate:n,reloadDocument:r,replace:i,state:a,method:o=Jt,action:s,onSubmit:c,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m)=>{let{useTransitions:h}=_.useContext(at),g=zn(),v=Bn(s,{relative:l}),y=o.toLowerCase()===`get`?`get`:`post`,b=typeof s==`string`&&S.test(s);return _.createElement(`form`,{ref:m,method:y,action:v,onSubmit:r?c:e=>{if(c&&c(e),e.defaultPrevented)return;e.preventDefault();let r=e.nativeEvent.submitter,s=r?.getAttribute(`formmethod`)||o,p=()=>g(r||e.currentTarget,{fetcherKey:t,method:s,navigate:n,replace:i,state:a,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f});h&&n!==!1?_.startTransition(()=>p()):p()},...p,"data-discover":!b&&e===`render`?`true`:void 0})});Nn.displayName=`Form`;function Pn(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Fn(e){let t=_.useContext(Qe);return w(t,Pn(e)),t}function In(e,{target:t,replace:n,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c,useTransitions:l}={}){let u=yt(),d=gt(),f=St(e,{relative:o});return _.useCallback(p=>{if(tn(p,t)){p.preventDefault();let t=n===void 0?le(d)===le(f):n,m=()=>u(e,{replace:t,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c});l?_.startTransition(()=>m()):m()}},[d,u,f,n,r,i,t,e,a,o,s,c,l])}var Ln=0,Rn=()=>`__${String(++Ln)}__`;function zn(){let{router:e}=Fn(`useSubmit`),{basename:t}=_.useContext(at),n=Lt(),r=e.fetch,i=e.navigate;return _.useCallback(async(e,a={})=>{let{action:o,method:s,encType:c,formData:l,body:u}=sn(e,t);if(a.navigate===!1){let e=a.fetcherKey||Rn();await r(e,n,a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,flushSync:a.flushSync})}else await i(a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,replace:a.replace,state:a.state,fromRouteId:n,flushSync:a.flushSync,viewTransition:a.viewTransition})},[r,i,t,n])}function Bn(e,{relative:t}={}){let{basename:n}=_.useContext(at),r=_.useContext(st);w(r,`useFormAction must be used inside a RouteContext`);let[i]=r.matches.slice(-1),a={...St(e||`.`,{relative:t})},o=gt();if(e==null){a.search=o.search;let e=new URLSearchParams(a.search),t=e.getAll(`index`);if(t.some(e=>e===``)){e.delete(`index`),t.filter(e=>e).forEach(t=>e.append(`index`,t));let n=e.toString();a.search=n?`?${n}`:``}}return(!e||e===`.`)&&i.route.index&&(a.search=a.search?a.search.replace(/^\?/,`?index&`):`?index`),n!==`/`&&(a.pathname=a.pathname===`/`?n:Re([n,a.pathname])),le(a)}function Vn(e,{relative:t}={}){let n=_.useContext(nt);w(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=Fn(`useViewTransitionState`),i=St(e,{relative:t});if(!n.isTransitioning)return!1;let a=Ae(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=Ae(n.nextLocation.pathname,r)||n.nextLocation.pathname;return Ee(i.pathname,o)!=null||Ee(i.pathname,a)!=null}var Hn=o(((e,t)=>{var n=typeof Element<`u`,r=typeof Map==`function`,i=typeof Set==`function`,a=typeof ArrayBuffer==`function`&&!!ArrayBuffer.isView;function o(e,t){if(e===t)return!0;if(e&&t&&typeof e==`object`&&typeof t==`object`){if(e.constructor!==t.constructor)return!1;var s,c,l;if(Array.isArray(e)){if(s=e.length,s!=t.length)return!1;for(c=s;c--!==0;)if(!o(e[c],t[c]))return!1;return!0}var u;if(r&&e instanceof Map&&t instanceof Map){if(e.size!==t.size)return!1;for(u=e.entries();!(c=u.next()).done;)if(!t.has(c.value[0]))return!1;for(u=e.entries();!(c=u.next()).done;)if(!o(c.value[1],t.get(c.value[0])))return!1;return!0}if(i&&e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(u=e.entries();!(c=u.next()).done;)if(!t.has(c.value[0]))return!1;return!0}if(a&&ArrayBuffer.isView(e)&&ArrayBuffer.isView(t)){if(s=e.length,s!=t.length)return!1;for(c=s;c--!==0;)if(e[c]!==t[c])return!1;return!0}if(e.constructor===RegExp)return e.source===t.source&&e.flags===t.flags;if(e.valueOf!==Object.prototype.valueOf&&typeof e.valueOf==`function`&&typeof t.valueOf==`function`)return e.valueOf()===t.valueOf();if(e.toString!==Object.prototype.toString&&typeof e.toString==`function`&&typeof t.toString==`function`)return e.toString()===t.toString();if(l=Object.keys(e),s=l.length,s!==Object.keys(t).length)return!1;for(c=s;c--!==0;)if(!Object.prototype.hasOwnProperty.call(t,l[c]))return!1;if(n&&e instanceof Element)return!1;for(c=s;c--!==0;)if(!((l[c]===`_owner`||l[c]===`__v`||l[c]===`__o`)&&e.$$typeof)&&!o(e[l[c]],t[l[c]]))return!1;return!0}return e!==e&&t!==t}t.exports=function(e,t){try{return o(e,t)}catch(e){if((e.message||``).match(/stack|recursion/i))return console.warn(`react-fast-compare cannot handle circular refs`),!1;throw e}}})),Un=o(((e,t)=>{t.exports=function(e,t,n,r,i,a,o,s){if(!e){var c;if(t===void 0)c=Error(`Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.`);else{var l=[n,r,i,a,o,s],u=0;c=Error(t.replace(/%s/g,function(){return l[u++]})),c.name=`Invariant Violation`}throw c.framesToPop=1,c}}})),Wn=o(((e,t)=>{t.exports=function(e,t,n,r){var i=n?n.call(r,e,t):void 0;if(i!==void 0)return!!i;if(e===t)return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var a=Object.keys(e),o=Object.keys(t);if(a.length!==o.length)return!1;for(var s=Object.prototype.hasOwnProperty.bind(t),c=0;c<a.length;c++){var l=a[c];if(!s(l))return!1;var u=e[l],d=t[l];if(i=n?n.call(r,u,d,l):void 0,i===!1||i===void 0&&u!==d)return!1}return!0}})),Gn=c(Hn()),Kn=c(Un()),qn=c(Wn()),Jn=(e=>(e.BASE=`base`,e.BODY=`body`,e.HEAD=`head`,e.HTML=`html`,e.LINK=`link`,e.META=`meta`,e.NOSCRIPT=`noscript`,e.SCRIPT=`script`,e.STYLE=`style`,e.TITLE=`title`,e.FRAGMENT=`Symbol(react.fragment)`,e))(Jn||{}),Yn={link:{rel:[`amphtml`,`canonical`,`alternate`]},script:{type:[`application/ld+json`]},meta:{charset:``,name:[`generator`,`robots`,`description`],property:[`og:type`,`og:title`,`og:url`,`og:image`,`og:image:alt`,`og:description`,`twitter:url`,`twitter:title`,`twitter:description`,`twitter:image`,`twitter:image:alt`,`twitter:card`,`twitter:site`]}},Xn=Object.values(Jn),Zn={accesskey:`accessKey`,charset:`charSet`,class:`className`,contenteditable:`contentEditable`,contextmenu:`contextMenu`,"http-equiv":`httpEquiv`,itemprop:`itemProp`,tabindex:`tabIndex`},Qn=Object.entries(Zn).reduce((e,[t,n])=>(e[n]=t,e),{}),$n=`data-rh`,er={DEFAULT_TITLE:`defaultTitle`,DEFER:`defer`,ENCODE_SPECIAL_CHARACTERS:`encodeSpecialCharacters`,ON_CHANGE_CLIENT_STATE:`onChangeClientState`,TITLE_TEMPLATE:`titleTemplate`,PRIORITIZE_SEO_TAGS:`prioritizeSeoTags`},tr=(e,t)=>{for(let n=e.length-1;n>=0;--n){let r=e[n];if(Object.prototype.hasOwnProperty.call(r,t))return r[t]}return null},nr=e=>{let t=tr(e,`title`),n=tr(e,er.TITLE_TEMPLATE);if(Array.isArray(t)&&(t=t.join(``)),n&&t)return n.replace(/%s/g,()=>t);let r=tr(e,er.DEFAULT_TITLE);return t||r||void 0},rr=e=>tr(e,er.ON_CHANGE_CLIENT_STATE)||(()=>{}),ir=(e,t)=>t.filter(t=>t[e]!==void 0).map(t=>t[e]).reduce((e,t)=>({...e,...t}),{}),ar=(e,t)=>t.filter(e=>e.base!==void 0).map(e=>e.base).reverse().reduce((t,n)=>{if(!t.length){let r=Object.keys(n);for(let i=0;i<r.length;i+=1){let a=r[i].toLowerCase();if(e.indexOf(a)!==-1&&n[a])return t.concat(n)}}return t},[]),or=e=>console&&typeof console.warn==`function`&&console.warn(e),sr=(e,t,n)=>{let r={};return n.filter(t=>Array.isArray(t[e])?!0:(t[e]!==void 0&&or(`Helmet: ${e} should be of type "Array". Instead found type "${typeof t[e]}"`),!1)).map(t=>t[e]).reverse().reduce((e,n)=>{let i={};n.filter(e=>{let n,a=Object.keys(e);for(let r=0;r<a.length;r+=1){let i=a[r],o=i.toLowerCase();t.indexOf(o)!==-1&&(n!==`rel`||e[n].toLowerCase()!==`canonical`)&&(o!==`rel`||e[o].toLowerCase()!==`stylesheet`)&&(n=o),t.indexOf(i)!==-1&&(i===`innerHTML`||i===`cssText`||i===`itemprop`)&&(n=i)}if(!n||!e[n])return!1;let o=e[n].toLowerCase();return r[n]||(r[n]={}),i[n]||(i[n]={}),!r[n][o]&&(i[n][o]=!0,!0)}).reverse().forEach(t=>e.push(t));let a=Object.keys(i);for(let e=0;e<a.length;e+=1){let t=a[e],n={...r[t],...i[t]};r[t]=n}return e},[]).reverse()},cr=(e,t)=>{if(Array.isArray(e)&&e.length){for(let n=0;n<e.length;n+=1)if(e[n][t])return!0}return!1},lr=e=>({baseTag:ar([`href`],e),bodyAttributes:ir(`bodyAttributes`,e),defer:tr(e,er.DEFER),encode:tr(e,er.ENCODE_SPECIAL_CHARACTERS),htmlAttributes:ir(`htmlAttributes`,e),linkTags:sr(`link`,[`rel`,`href`],e),metaTags:sr(`meta`,[`name`,`charset`,`http-equiv`,`property`,`itemprop`],e),noscriptTags:sr(`noscript`,[`innerHTML`],e),onChangeClientState:rr(e),scriptTags:sr(`script`,[`src`,`innerHTML`],e),styleTags:sr(`style`,[`cssText`],e),title:nr(e),titleAttributes:ir(`titleAttributes`,e),prioritizeSeoTags:cr(e,er.PRIORITIZE_SEO_TAGS)}),ur=e=>Array.isArray(e)?e.join(``):e,dr=(e,t)=>{let n=Object.keys(e);for(let r=0;r<n.length;r+=1)if(t[n[r]]&&t[n[r]].includes(e[n[r]]))return!0;return!1},fr=(e,t)=>Array.isArray(e)?e.reduce((e,n)=>(dr(n,t)?e.priority.push(n):e.default.push(n),e),{priority:[],default:[]}):{default:e,priority:[]},pr=(e,t)=>({...e,[t]:void 0}),mr=[`noscript`,`script`,`style`],hr=(e,t=!0)=>t===!1?String(e):String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#x27;`),gr=e=>Object.keys(e).reduce((t,n)=>{let r=e[n]===void 0?`${n}`:`${n}="${e[n]}"`;return t?`${t} ${r}`:r},``),_r=(e,t,n,r)=>{let i=gr(n),a=ur(t);return i?`<${e} ${$n}="true" ${i}>${hr(a,r)}</${e}>`:`<${e} ${$n}="true">${hr(a,r)}</${e}>`},vr=(e,t,n=!0)=>t.reduce((t,r)=>{let i=r,a=Object.keys(i).filter(e=>e!==`innerHTML`&&e!==`cssText`).reduce((e,t)=>{let r=i[t]===void 0?t:`${t}="${hr(i[t],n)}"`;return e?`${e} ${r}`:r},``),o=i.innerHTML||i.cssText||``;return`${t}<${e} ${$n}="true" ${a}${mr.indexOf(e)===-1?`/>`:`>${o}</${e}>`}`},``),yr=(e,t={})=>Object.keys(e).reduce((t,n)=>{let r=Zn[n];return t[r||n]=e[n],t},t),br=(e,t,n)=>{let r=yr(n,{key:t,[$n]:!0});return[_.createElement(`title`,r,t)]},xr=(e,t)=>t.map((t,n)=>{let r={key:n,[$n]:!0};return Object.keys(t).forEach(e=>{let n=Zn[e]||e;if(n===`innerHTML`||n===`cssText`){let e=t.innerHTML||t.cssText;r.dangerouslySetInnerHTML={__html:e}}else r[n]=t[e]}),_.createElement(e,r)}),Sr=(e,t,n=!0)=>{switch(e){case`title`:return{toComponent:()=>br(e,t.title,t.titleAttributes),toString:()=>_r(e,t.title,t.titleAttributes,n)};case`bodyAttributes`:case`htmlAttributes`:return{toComponent:()=>yr(t),toString:()=>gr(t)};default:return{toComponent:()=>xr(e,t),toString:()=>vr(e,t,n)}}},Cr=({metaTags:e,linkTags:t,scriptTags:n,encode:r})=>{let i=fr(e,Yn.meta),a=fr(t,Yn.link),o=fr(n,Yn.script);return{priorityMethods:{toComponent:()=>[...xr(`meta`,i.priority),...xr(`link`,a.priority),...xr(`script`,o.priority)],toString:()=>`${Sr(`meta`,i.priority,r)} ${Sr(`link`,a.priority,r)} ${Sr(`script`,o.priority,r)}`},metaTags:i.default,linkTags:a.default,scriptTags:o.default}},wr=e=>{let{baseTag:t,bodyAttributes:n,encode:r=!0,htmlAttributes:i,noscriptTags:a,styleTags:o,title:s=``,titleAttributes:c,prioritizeSeoTags:l}=e,{linkTags:u,metaTags:d,scriptTags:f}=e,p={toComponent:()=>[],toString:()=>``};return l&&({priorityMethods:p,linkTags:u,metaTags:d,scriptTags:f}=Cr(e)),{priority:p,base:Sr(`base`,t,r),bodyAttributes:Sr(`bodyAttributes`,n,r),htmlAttributes:Sr(`htmlAttributes`,i,r),link:Sr(`link`,u,r),meta:Sr(`meta`,d,r),noscript:Sr(`noscript`,a,r),script:Sr(`script`,f,r),style:Sr(`style`,o,r),title:Sr(`title`,{title:s,titleAttributes:c},r)}},Tr=[],Er=!!(typeof window<`u`&&window.document&&window.document.createElement),Dr=class{instances=[];canUseDOM=Er;context;value={setHelmet:e=>{this.context.helmet=e},helmetInstances:{get:()=>this.canUseDOM?Tr:this.instances,add:e=>{(this.canUseDOM?Tr:this.instances).push(e)},remove:e=>{let t=(this.canUseDOM?Tr:this.instances).indexOf(e);(this.canUseDOM?Tr:this.instances).splice(t,1)}}};constructor(e,t){this.context=e,this.canUseDOM=t||!1,t||(e.helmet=wr({baseTag:[],bodyAttributes:{},encodeSpecialCharacters:!0,htmlAttributes:{},linkTags:[],metaTags:[],noscriptTags:[],scriptTags:[],styleTags:[],title:``,titleAttributes:{}}))}},Or=parseInt(`19.2.8`.split(`.`)[0],10)>=19,kr=_.createContext({}),Ar=class e extends _.Component{static canUseDOM=Er;helmetData;constructor(t){super(t),this.helmetData=Or?null:new Dr(this.props.context||{},e.canUseDOM)}render(){return Or?_.createElement(_.Fragment,null,this.props.children):_.createElement(kr.Provider,{value:this.helmetData.value},this.props.children)}},jr=(e,t)=>{let n=document.head||document.querySelector(`head`),r=n.querySelectorAll(`${e}[${$n}]`),i=[].slice.call(r),a=[],o;return t&&t.length&&t.forEach(t=>{let n=document.createElement(e);for(let e in t)if(Object.prototype.hasOwnProperty.call(t,e)){if(e===`innerHTML`)n.innerHTML=t.innerHTML;else if(e===`cssText`){let e=t.cssText;n.appendChild(document.createTextNode(e))}else{let r=e,i=t[r]===void 0?``:t[r];n.setAttribute(e,i)}}n.setAttribute($n,`true`),i.some((e,t)=>(o=t,n.isEqualNode(e)))?i.splice(o,1):a.push(n)}),i.forEach(e=>e.parentNode?.removeChild(e)),a.forEach(e=>n.appendChild(e)),{oldTags:i,newTags:a}},Mr=(e,t)=>{let n=document.getElementsByTagName(e)[0];if(!n)return;let r=n.getAttribute($n),i=r?r.split(`,`):[],a=[...i],o=Object.keys(t);for(let e of o){let r=t[e]||``;n.getAttribute(e)!==r&&n.setAttribute(e,r),i.indexOf(e)===-1&&i.push(e);let o=a.indexOf(e);o!==-1&&a.splice(o,1)}for(let e=a.length-1;e>=0;--e)n.removeAttribute(a[e]);i.length===a.length?n.removeAttribute($n):n.getAttribute($n)!==o.join(`,`)&&n.setAttribute($n,o.join(`,`))},Nr=(e,t)=>{e!==void 0&&document.title!==e&&(document.title=ur(e)),Mr(`title`,t)},Pr=(e,t)=>{let{baseTag:n,bodyAttributes:r,htmlAttributes:i,linkTags:a,metaTags:o,noscriptTags:s,onChangeClientState:c,scriptTags:l,styleTags:u,title:d,titleAttributes:f}=e;Mr(`body`,r),Mr(`html`,i),Nr(d,f);let p={baseTag:jr(`base`,n),linkTags:jr(`link`,a),metaTags:jr(`meta`,o),noscriptTags:jr(`noscript`,s),scriptTags:jr(`script`,l),styleTags:jr(`style`,u)},m={},h={};Object.keys(p).forEach(e=>{let{newTags:t,oldTags:n}=p[e];t.length&&(m[e]=t),n.length&&(h[e]=p[e].oldTags)}),t&&t(),c(e,m,h)},Fr=null,Ir=e=>{Fr&&cancelAnimationFrame(Fr),e.defer?Fr=requestAnimationFrame(()=>{Pr(e,()=>{Fr=null})}):(Pr(e),Fr=null)},Lr=class extends _.Component{rendered=!1;shouldComponentUpdate(e){return!(0,qn.default)(e,this.props)}componentDidUpdate(){this.emitChange()}componentWillUnmount(){let{helmetInstances:e}=this.props.context;e.remove(this),this.emitChange()}emitChange(){let{helmetInstances:e,setHelmet:t}=this.props.context,n=null,r=lr(e.get().map(e=>{let{context:t,...n}=e.props;return n}));Ar.canUseDOM?Ir(r):wr&&(n=wr(r)),t(n)}init(){if(this.rendered)return;this.rendered=!0;let{helmetInstances:e}=this.props.context;e.add(this),this.emitChange()}render(){return this.init(),null}},Rr=[],zr=e=>{let t={};for(let n of Object.keys(e))t[Qn[n]||n]=e[n];return t},Br=e=>{let t={};for(let n of Object.keys(e)){let r=Zn[n];t[r||n]=e[n]}return t},Vr=(e,t)=>{if(!Er)return;let n=document.getElementsByTagName(e)[0];if(!n)return;let r=`data-rh-managed`,i=n.getAttribute(r),a=i?i.split(`,`):[],o=Object.keys(t);for(let e of a)o.includes(e)||n.removeAttribute(e);for(let e of o){let r=t[e];r==null||r===!1?n.removeAttribute(e):r===!0?n.setAttribute(e,``):n.setAttribute(e,String(r))}o.length>0?n.setAttribute(r,o.join(`,`)):n.removeAttribute(r)},Hr=()=>{let e={},t={};for(let n of Rr){let{htmlAttributes:r,bodyAttributes:i}=n.props;r&&Object.assign(e,zr(r)),i&&Object.assign(t,zr(i))}Vr(`html`,e),Vr(`body`,t)},Ur=class extends _.Component{componentDidMount(){Rr.push(this),Hr()}componentDidUpdate(){Hr()}componentWillUnmount(){let e=Rr.indexOf(this);e!==-1&&Rr.splice(e,1),Hr()}resolveTitle(){let{title:e,titleTemplate:t,defaultTitle:n}=this.props;return e&&t?t.replace(/%s/g,()=>Array.isArray(e)?e.join(``):e):e||n||void 0}renderTitle(){let e=this.resolveTitle();if(e===void 0)return null;let t=this.props.titleAttributes||{};return _.createElement(`title`,Br(t),e)}renderBase(){let{base:e}=this.props;return e?_.createElement(`base`,Br(e)):null}renderMeta(){let{meta:e}=this.props;return!e||!Array.isArray(e)?null:e.map((e,t)=>_.createElement(`meta`,{key:t,...Br(e)}))}renderLink(){let{link:e}=this.props;return!e||!Array.isArray(e)?null:e.map((e,t)=>_.createElement(`link`,{key:t,...Br(e)}))}renderScript(){let{script:e}=this.props;return!e||!Array.isArray(e)?null:e.map((e,t)=>{let{innerHTML:n,...r}=e,i=Br(r);return n&&(i.dangerouslySetInnerHTML={__html:n}),_.createElement(`script`,{key:t,...i})})}renderStyle(){let{style:e}=this.props;return!e||!Array.isArray(e)?null:e.map((e,t)=>{let{cssText:n,...r}=e,i=Br(r);return n&&(i.dangerouslySetInnerHTML={__html:n}),_.createElement(`style`,{key:t,...i})})}renderNoscript(){let{noscript:e}=this.props;return!e||!Array.isArray(e)?null:e.map((e,t)=>{let{innerHTML:n,...r}=e,i=Br(r);return n&&(i.dangerouslySetInnerHTML={__html:n}),_.createElement(`noscript`,{key:t,...i})})}render(){return _.createElement(_.Fragment,null,this.renderTitle(),this.renderBase(),this.renderMeta(),this.renderLink(),this.renderScript(),this.renderStyle(),this.renderNoscript())}},Wr=class extends _.Component{static defaultProps={defer:!0,encodeSpecialCharacters:!0,prioritizeSeoTags:!1};shouldComponentUpdate(e){return!(0,Gn.default)(pr(this.props,`helmetData`),pr(e,`helmetData`))}mapNestedChildrenToProps(e,t){if(!t)return null;switch(e.type){case`script`:case`noscript`:return{innerHTML:t};case`style`:return{cssText:t};default:throw Error(`<${e.type} /> elements are self-closing and can not contain children. Refer to our API for more information.`)}}flattenArrayTypeChildren(e,t,n,r){return{...t,[e.type]:[...t[e.type]||[],{...n,...this.mapNestedChildrenToProps(e,r)}]}}mapObjectTypeChildren(e,t,n,r){switch(e.type){case`title`:return{...t,[e.type]:r,titleAttributes:{...n}};case`body`:return{...t,bodyAttributes:{...n}};case`html`:return{...t,htmlAttributes:{...n}};default:return{...t,[e.type]:{...n}}}}mapArrayTypeChildrenToProps(e,t){let n={...t};return Object.keys(e).forEach(t=>{n={...n,[t]:e[t]}}),n}warnOnInvalidChildren(e,t){return(0,Kn.default)(Xn.some(t=>e.type===t),typeof e.type==`function`?`You may be attempting to nest <Helmet> components within each other, which is not allowed. Refer to our API for more information.`:`Only elements types ${Xn.join(`, `)} are allowed. Helmet does not support rendering <${e.type}> elements. Refer to our API for more information.`),(0,Kn.default)(!t||typeof t==`string`||Array.isArray(t)&&!t.some(e=>typeof e!=`string`),`Helmet expects a string as a child of <${e.type}>. Did you forget to wrap your children in braces? ( <${e.type}>{\`\`}</${e.type}> ) Refer to our API for more information.`),!0}mapChildrenToProps(e,t){let n={};return _.Children.forEach(e,e=>{if(!e||!e.props)return;let{children:r,...i}=e.props,a=Object.keys(i).reduce((e,t)=>(e[Qn[t]||t]=i[t],e),{}),{type:o}=e;switch(typeof o==`symbol`?o=o.toString():this.warnOnInvalidChildren(e,r),o){case`Symbol(react.fragment)`:t=this.mapChildrenToProps(r,t);break;case`link`:case`meta`:case`noscript`:case`script`:case`style`:n=this.flattenArrayTypeChildren(e,n,a,r);break;default:t=this.mapObjectTypeChildren(e,t,a,r)}}),this.mapArrayTypeChildrenToProps(n,t)}render(){let{children:e,...t}=this.props,n={...t},{helmetData:r}=t;return e&&(n=this.mapChildrenToProps(e,n)),r&&!(r instanceof Dr)&&(r=new Dr(r.context,!0),delete n.helmetData),Or?_.createElement(Ur,{...n}):r?_.createElement(Lr,{...n,context:r.value}):_.createElement(kr.Consumer,null,e=>_.createElement(Lr,{...n,context:e}))}},Gr=(...e)=>e.filter((e,t,n)=>!!e&&e.trim()!==``&&n.indexOf(e)===t).join(` `).trim(),Kr=e=>e.replace(/([a-z0-9])([A-Z])/g,`$1-$2`).toLowerCase(),qr=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,n)=>n?n.toUpperCase():t.toLowerCase()),Jr=e=>{let t=qr(e);return t.charAt(0).toUpperCase()+t.slice(1)},Yr={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:2,strokeLinecap:`round`,strokeLinejoin:`round`},Xr=e=>{for(let t in e)if(t.startsWith(`aria-`)||t===`role`||t===`title`)return!0;return!1},Zr=(0,_.createContext)({}),Qr=()=>(0,_.useContext)(Zr),$r=(0,_.forwardRef)(({color:e,size:t,strokeWidth:n,absoluteStrokeWidth:r,className:i=``,children:a,iconNode:o,...s},c)=>{let{size:l=24,strokeWidth:u=2,absoluteStrokeWidth:d=!1,color:f=`currentColor`,className:p=``}=Qr()??{},m=r??d?Number(n??u)*24/Number(t??l):n??u;return(0,_.createElement)(`svg`,{ref:c,...Yr,width:t??l??Yr.width,height:t??l??Yr.height,stroke:e??f,strokeWidth:m,className:Gr(`lucide`,p,i),...!a&&!Xr(s)&&{"aria-hidden":`true`},...s},[...o.map(([e,t])=>(0,_.createElement)(e,t)),...Array.isArray(a)?a:[a]])}),k=(e,t)=>{let n=(0,_.forwardRef)(({className:n,...r},i)=>(0,_.createElement)($r,{ref:i,iconNode:t,className:Gr(`lucide-${Kr(Jr(e))}`,`lucide-${e}`,n),...r}));return n.displayName=Jr(e),n},ei=k(`arrow-left`,[[`path`,{d:`m12 19-7-7 7-7`,key:`1l729n`}],[`path`,{d:`M19 12H5`,key:`x3x0zl`}]]),ti=k(`arrow-right`,[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]),ni=k(`bell`,[[`path`,{d:`M10.268 21a2 2 0 0 0 3.464 0`,key:`vwvbt9`}],[`path`,{d:`M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326`,key:`11g9vi`}]]),ri=k(`book-open`,[[`path`,{d:`M12 5v16`,key:`1f6ucr`}],[`path`,{d:`M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z`,key:`1fyvmf`}]]),ii=k(`briefcase`,[[`path`,{d:`M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16`,key:`jecpp`}],[`rect`,{width:`20`,height:`14`,x:`2`,y:`6`,rx:`2`,key:`i6l2r4`}]]),ai=k(`calendar`,[[`path`,{d:`M8 2v3`,key:`1ioesn`}],[`path`,{d:`M16 2v3`,key:`otl347`}],[`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`2`,key:`h1oib`}],[`path`,{d:`M3 9h18`,key:`1pudct`}]]),oi=k(`chevron-down`,[[`path`,{d:`m6 9 6 6 6-6`,key:`qrunsl`}]]),si=k(`chevron-left`,[[`path`,{d:`m15 18-6-6 6-6`,key:`1wnfg3`}]]),ci=k(`chevron-right`,[[`path`,{d:`m9 18 6-6-6-6`,key:`mthhwq`}]]),li=k(`circle-check-big`,[[`path`,{d:`M21.801 10A10 10 0 1 1 17 3.335`,key:`yps3ct`}],[`path`,{d:`m9 11 3 3L22 4`,key:`1pflzl`}]]),ui=k(`clipboard-check`,[[`rect`,{width:`8`,height:`4`,x:`8`,y:`2`,rx:`1`,ry:`1`,key:`tgr4d6`}],[`path`,{d:`M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2`,key:`116196`}],[`path`,{d:`m9 14 2 2 4-4`,key:`df797q`}]]),di=k(`clock`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 6v6l4 2`,key:`mmk7yg`}]]),fi=k(`external-link`,[[`path`,{d:`M15 3h6v6`,key:`1q9fwt`}],[`path`,{d:`M10 14 21 3`,key:`gplh6r`}],[`path`,{d:`M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`,key:`a6xqqp`}]]),pi=k(`graduation-cap`,[[`path`,{d:`M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z`,key:`j76jl0`}],[`path`,{d:`M22 10v6`,key:`1lu8f3`}],[`path`,{d:`M6 12.5V16a6 3 0 0 0 12 0v-3.5`,key:`1r8lef`}]]),mi=k(`layers`,[[`path`,{d:`M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z`,key:`zw3jo`}],[`path`,{d:`M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12`,key:`1wduqc`}],[`path`,{d:`M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17`,key:`kqbvx6`}]]),hi=k(`leaf`,[[`path`,{d:`M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z`,key:`nnexq3`}],[`path`,{d:`M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12`,key:`mt58a7`}]]),gi=k(`mail`,[[`path`,{d:`m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7`,key:`132q7q`}],[`rect`,{x:`2`,y:`4`,width:`20`,height:`16`,rx:`2`,key:`izxlao`}]]),A=k(`map-pin`,[[`path`,{d:`M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`,key:`1r0f0z`}],[`circle`,{cx:`12`,cy:`10`,r:`3`,key:`ilqhr7`}]]),_i=k(`menu`,[[`path`,{d:`M4 5h16`,key:`1tepv9`}],[`path`,{d:`M4 12h16`,key:`1lakjw`}],[`path`,{d:`M4 19h16`,key:`1djgab`}]]),vi=k(`message-circle`,[[`path`,{d:`M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719`,key:`1sd12s`}]]),yi=k(`monitor`,[[`rect`,{width:`20`,height:`14`,x:`2`,y:`3`,rx:`2`,key:`48i651`}],[`line`,{x1:`8`,x2:`16`,y1:`21`,y2:`21`,key:`1svkeh`}],[`line`,{x1:`12`,x2:`12`,y1:`17`,y2:`21`,key:`vw1qmm`}]]),bi=k(`pen-line`,[[`path`,{d:`M13 21h8`,key:`1jsn5i`}],[`path`,{d:`M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`,key:`1a8usu`}]]),xi=k(`phone`,[[`path`,{d:`M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384`,key:`9njp5v`}]]),Si=k(`search`,[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]),Ci=k(`shield-check`,[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}],[`path`,{d:`m9 12 2 2 4-4`,key:`dzmm74`}]]),wi=k(`sparkles`,[[`path`,{d:`M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`,key:`1s2grr`}],[`path`,{d:`M20 2v4`,key:`1rf3ol`}],[`path`,{d:`M22 4h-4`,key:`gwowj6`}],[`circle`,{cx:`4`,cy:`20`,r:`2`,key:`6kqj1y`}]]),Ti=k(`star`,[[`path`,{d:`M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z`,key:`r04s7s`}]]),Ei=k(`trending-up`,[[`path`,{d:`M16 7h6v6`,key:`box55l`}],[`path`,{d:`m22 7-8.5 8.5-5-5L2 17`,key:`1t1m79`}]]),Di=k(`users`,[[`path`,{d:`M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`,key:`1yyitq`}],[`path`,{d:`M16 3.128a4 4 0 0 1 0 7.744`,key:`16gr8j`}],[`path`,{d:`M22 21v-2a4 4 0 0 0-3-3.87`,key:`kshegd`}],[`circle`,{cx:`9`,cy:`7`,r:`4`,key:`nufk8`}]]),Oi=k(`video`,[[`path`,{d:`m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5`,key:`ftymec`}],[`rect`,{x:`2`,y:`6`,width:`14`,height:`12`,rx:`2`,key:`158x01`}]]),ki=k(`x`,[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]),Ai=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),j=o(((e,t)=>{t.exports=Ai()}))(),ji=[{to:`/`,label:`Ana Sayfa`},{to:`/hakkimda/`,label:`Hakkımda`},{to:`/danismanlik/`,label:`Danışmanlık`},{to:`/akademi/`,label:`Akademi`},{to:`/beslenme-rehberi/`,label:`Beslenme Rehberi`},{to:`/iletisim/`,label:`İletişim`}],Mi=e=>e.length>1?e.replace(/\/+$/,``):e,Ni=()=>{let[e,t]=(0,_.useState)(!1),[n,r]=(0,_.useState)(!1),{pathname:i}=gt();return(0,_.useEffect)(()=>{let e=()=>t(window.scrollY>20);return window.addEventListener(`scroll`,e,{passive:!0}),()=>window.removeEventListener(`scroll`,e)},[]),(0,_.useEffect)(()=>{r(!1),window.scrollTo(0,0)},[i]),(0,_.useEffect)(()=>(document.body.style.overflow=n?`hidden`:``,()=>{document.body.style.overflow=``}),[n]),(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`nav`,{className:`navbar${e?` navbar--scrolled`:``}${Mi(i)===`/akademi`?` navbar--dark-page`:``}`,"aria-label":`Ana navigasyon`,children:(0,j.jsxs)(`div`,{className:`container navbar__inner`,children:[(0,j.jsx)(`div`,{className:`navbar__logo-spacer`}),(0,j.jsx)(`ul`,{className:`navbar__links`,role:`list`,children:ji.map(e=>{let t=Mi(i)===Mi(e.to);return(0,j.jsx)(`li`,{children:(0,j.jsx)(O,{to:e.to,className:`navbar__link${t?` navbar__link--active`:``}`,"aria-current":t?`page`:void 0,children:e.label})},e.to)})}),(0,j.jsx)(O,{to:`/iletisim/`,className:`btn btn-primary navbar__cta`,children:`Bilgi Al`}),(0,j.jsx)(`button`,{className:`navbar__burger`,onClick:()=>r(!n),"aria-label":n?`Menüyü kapat`:`Menüyü aç`,"aria-expanded":n,id:`mobile-menu-toggle`,children:n?(0,j.jsx)(ki,{size:22}):(0,j.jsx)(_i,{size:22})})]})}),n&&(0,j.jsx)(`div`,{className:`mobile-menu`,role:`dialog`,"aria-modal":`true`,"aria-label":`Mobil navigasyon`,children:(0,j.jsxs)(`ul`,{role:`list`,children:[ji.map(e=>(0,j.jsx)(`li`,{children:(0,j.jsx)(O,{to:e.to,className:`mobile-menu__link${Mi(i)===Mi(e.to)?` mobile-menu__link--active`:``}`,children:e.label})},e.to)),(0,j.jsx)(`li`,{children:(0,j.jsx)(O,{to:`/iletisim/`,className:`btn btn-primary mobile-menu__cta`,children:`Bilgi Al`})})]})}),(0,j.jsx)(`style`,{children:`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          height: var(--navbar-height);
          transition: background var(--transition-normal), box-shadow var(--transition-normal);
        }

        .navbar--dark-page:not(.navbar--scrolled) .navbar__link {
          color: rgba(250, 247, 242, 0.85);
        }

        .navbar--dark-page:not(.navbar--scrolled) .navbar__link:hover,
        .navbar--dark-page:not(.navbar--scrolled) .navbar__link--active {
          color: var(--color-white);
          background: rgba(255, 255, 255, 0.12);
        }

        .navbar--dark-page:not(.navbar--scrolled) .logo-text__name {
          color: var(--color-cream);
        }

        .navbar--dark-page:not(.navbar--scrolled) .logo-text__title {
          color: rgba(250, 247, 242, 0.65);
        }

        .navbar--dark-page:not(.navbar--scrolled) .logo-mark {
          color: var(--color-aqua-light);
        }

        .navbar--dark-page:not(.navbar--scrolled) .navbar__burger {
          color: var(--color-cream);
        }

        .navbar--scrolled {
          background: rgba(250, 247, 242, 0.95);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          box-shadow: 0 1px 20px rgba(44, 62, 53, 0.08);
        }

        .navbar__inner {
          display: flex;
          align-items: center;
          height: 100%;
          gap: var(--space-8);
        }

        .navbar__logo {
          display: flex;
          align-items: center;
          flex-shrink: 0;
          transition: opacity var(--transition-fast);
        }

        .navbar__logo:hover { opacity: 0.85; }

        .navbar__logo-img {
          height: 64px;
          width: auto;
          object-fit: contain;
          transition: transform var(--transition-fast);
        }

        .navbar__logo:hover .navbar__logo-img {
          transform: scale(1.03);
        }

        .logo-mark {
          color: var(--color-aqua);
        }

        .logo-text {
          display: flex;
          flex-direction: column;
          line-height: 1.2;
        }

        .logo-text__name {
          font-family: var(--font-display);
          font-size: var(--text-base);
          font-weight: 600;
          color: var(--color-text-dark);
          letter-spacing: 0.01em;
        }

        .logo-text__title {
          font-size: var(--text-xs);
          font-weight: 400;
          color: var(--color-text-light);
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }

        .navbar__links {
          display: flex;
          align-items: center;
          gap: var(--space-1);
          flex: 1;
          justify-content: center;
        }

        .navbar__link {
          font-size: var(--text-sm);
          font-weight: 400;
          color: var(--color-text-mid);
          padding: var(--space-2) var(--space-3);
          border-radius: var(--radius-sm);
          transition: color var(--transition-fast), background var(--transition-fast);
          white-space: nowrap;
        }

        .navbar__link:hover {
          color: var(--color-aqua-dark);
          background: rgba(91, 191, 181, 0.08);
        }

        .navbar__link--active {
          color: var(--color-aqua-dark);
          font-weight: 500;
        }

        .navbar__cta {
          flex-shrink: 0;
        }

        .navbar__burger {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          color: var(--color-text-dark);
          padding: var(--space-2);
          border-radius: var(--radius-sm);
          transition: background var(--transition-fast);
        }

        .navbar__burger:hover {
          background: rgba(44, 62, 53, 0.06);
        }

        .mobile-menu {
          position: fixed;
          top: var(--navbar-height);
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(250, 247, 242, 0.98);
          backdrop-filter: blur(16px);
          z-index: 999;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: var(--space-8);
          animation: fadeIn 0.2s ease;
        }

        .mobile-menu ul {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-2);
          width: 100%;
          max-width: 320px;
        }

        .mobile-menu__link {
          display: block;
          width: 100%;
          text-align: center;
          font-size: var(--text-xl);
          font-family: var(--font-display);
          font-weight: 400;
          color: var(--color-text-dark);
          padding: var(--space-3);
          border-radius: var(--radius-md);
          transition: color var(--transition-fast), background var(--transition-fast);
        }

        .mobile-menu__link:hover,
        .mobile-menu__link--active {
          color: var(--color-aqua-dark);
          background: rgba(91, 191, 181, 0.08);
        }

        .mobile-menu__cta {
          width: 100%;
          margin-top: var(--space-4);
        }

        .navbar__inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 100%;
        }

        @media (max-width: 900px) {
          .navbar__links, .navbar__cta { display: none; }
          .navbar__logo { display: none; }
          .navbar__burger { 
            display: flex;
            margin-left: auto;
            z-index: 1001;
            padding: 12px;
          }
        }

        .mobile-menu {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(250, 246, 240, 0.98);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          z-index: 999;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: calc(var(--navbar-height) + var(--space-4)) var(--space-6) var(--space-8);
          animation: fadeIn 0.25s ease-out;
        }

        @media (max-width: 640px) {
          .logo-text__name { font-size: var(--text-sm); }
        }
      `})]})},Pi=()=>{let e=new Date().getFullYear();return(0,j.jsxs)(`footer`,{className:`footer`,role:`contentinfo`,children:[(0,j.jsxs)(`div`,{className:`container`,children:[(0,j.jsxs)(`div`,{className:`footer__top`,children:[(0,j.jsxs)(`div`,{className:`footer__brand`,children:[(0,j.jsxs)(`div`,{className:`footer__logo`,children:[(0,j.jsxs)(`svg`,{width:`24`,height:`24`,viewBox:`0 0 44 44`,fill:`none`,"aria-hidden":`true`,children:[(0,j.jsx)(`path`,{d:`M22 6 C12 6 8 16 8 24 C8 32 15 38 22 38 C29 38 36 32 36 24 C36 16 32 6 22 6Z`,fill:`#E5C564`,opacity:`0.9`}),(0,j.jsx)(`path`,{d:`M22 6 C28 6 32 14 30 22 C28 30 22 36 16 34 C20 30 24 22 22 6Z`,fill:`#F7E9B0`,opacity:`0.8`}),(0,j.jsx)(`path`,{d:`M22 6 C20 2 16 2 14 4 C16 8 18 10 22 6Z`,fill:`#67826B`}),(0,j.jsx)(`path`,{d:`M22 6 C24 3 28 2 30 4 C28 8 26 10 22 6Z`,fill:`#4D6651`})]}),(0,j.jsx)(`span`,{children:`Ezgi Onaylı Küp`})]}),(0,j.jsxs)(`p`,{className:`footer__tagline`,children:[`Yeme davranışında beden ve zihin bütünlüğü.`,(0,j.jsx)(`br`,{}),`Sürdürülebilir kilo yönetimi.`]}),(0,j.jsxs)(`div`,{className:`footer__socials`,children:[(0,j.jsx)(`a`,{href:`https://www.instagram.com/diyetisyenezgionayli/`,target:`_blank`,rel:`noopener noreferrer`,className:`footer__social-link`,"aria-label":`Instagram'da takip edin`,children:(0,j.jsx)(fi,{size:18})}),(0,j.jsx)(`a`,{href:`https://wa.me/905542090903`,target:`_blank`,rel:`noopener noreferrer`,className:`footer__social-link`,"aria-label":`WhatsApp ile iletişim`,children:(0,j.jsx)(vi,{size:18})}),(0,j.jsx)(`a`,{href:`mailto:dytezgionayli@gmail.com`,className:`footer__social-link`,"aria-label":`E-posta gönder`,children:(0,j.jsx)(gi,{size:18})})]})]}),(0,j.jsxs)(`div`,{className:`footer__col`,children:[(0,j.jsx)(`h3`,{className:`footer__col-title`,children:`Sayfalar`}),(0,j.jsxs)(`ul`,{className:`footer__links`,children:[(0,j.jsx)(`li`,{children:(0,j.jsx)(O,{to:`/`,children:`Ana Sayfa`})}),(0,j.jsx)(`li`,{children:(0,j.jsx)(O,{to:`/hakkimda/`,children:`Hakkımda`})}),(0,j.jsx)(`li`,{children:(0,j.jsx)(O,{to:`/danismanlik/`,children:`Danışmanlık`})}),(0,j.jsx)(`li`,{children:(0,j.jsx)(O,{to:`/online-danismanlik/`,children:`Online Danışmanlık`})}),(0,j.jsx)(`li`,{children:(0,j.jsx)(O,{to:`/akademi/`,children:`Akademi`})}),(0,j.jsx)(`li`,{children:(0,j.jsx)(O,{to:`/beslenme-rehberi/`,children:`Beslenme Rehberi`})}),(0,j.jsx)(`li`,{children:(0,j.jsx)(O,{to:`/iletisim/`,children:`İletişim`})})]})]}),(0,j.jsxs)(`div`,{className:`footer__col`,children:[(0,j.jsx)(`h3`,{className:`footer__col-title`,children:`İletişim`}),(0,j.jsxs)(`ul`,{className:`footer__contact`,children:[(0,j.jsxs)(`li`,{children:[(0,j.jsx)(A,{size:15,"aria-hidden":`true`}),(0,j.jsxs)(`a`,{href:`https://maps.google.com/?q=Ba%C4%9Flarba%C5%9F%C4%B1+Mahallesi+Ba%C5%9F%C3%A7%C4%B1lar+Sokak+No:1+Life+226+Yalova`,target:`_blank`,rel:`noopener noreferrer`,title:`Google Haritalar'da aç`,children:[`Bağlarbaşı Mah. Başçılar Sok. No:1 Daire:9 (Life 226)`,(0,j.jsx)(`br`,{}),(0,j.jsx)(`small`,{children:`Yalova (Haritada Aç ↗)`})]})]}),(0,j.jsxs)(`li`,{children:[(0,j.jsx)(xi,{size:15,"aria-hidden":`true`}),(0,j.jsx)(`a`,{href:`tel:+905542090903`,children:`+90 (554) 209 09 03`})]}),(0,j.jsxs)(`li`,{children:[(0,j.jsx)(gi,{size:15,"aria-hidden":`true`}),(0,j.jsx)(`a`,{href:`mailto:dytezgionayli@gmail.com`,children:`dytezgionayli@gmail.com`})]}),(0,j.jsxs)(`li`,{children:[(0,j.jsx)(vi,{size:15,"aria-hidden":`true`}),(0,j.jsx)(`a`,{href:`https://wa.me/905542090903`,target:`_blank`,rel:`noopener noreferrer`,children:`WhatsApp ile ulaşın`})]})]})]})]}),(0,j.jsx)(`div`,{className:`footer__divider`}),(0,j.jsx)(`p`,{className:`footer__disclaimer`,children:`Bu web sitesinde yer alan içerikler yalnızca genel bilgilendirme amaçlıdır; tanı ve tedavi yerine geçmez. Sağlık durumunuz için mutlaka hekiminize başvurunuz. · Son güncelleme: Aralık 2026`}),(0,j.jsxs)(`div`,{className:`footer__bottom`,children:[(0,j.jsxs)(`p`,{children:[`© `,e,` Diyetisyen Ezgi Onaylı Küp · Tüm hakları saklıdır.`]}),(0,j.jsxs)(`div`,{className:`footer__legal`,children:[(0,j.jsx)(O,{to:`/kvkk/`,children:`KVKK`}),(0,j.jsx)(`span`,{children:`·`}),(0,j.jsx)(O,{to:`/gizlilik/`,children:`Gizlilik Politikası`}),(0,j.jsx)(`span`,{children:`·`}),(0,j.jsx)(O,{to:`/cerez/`,children:`Çerez Politikası`})]}),(0,j.jsxs)(`p`,{className:`footer__made`,children:[(0,j.jsx)(hi,{size:12,"aria-hidden":`true`}),` Sağlıklı yaşam için`]})]})]}),(0,j.jsx)(`style`,{children:`
        .footer {
          background: var(--color-text-dark);
          color: rgba(250, 247, 242, 0.7);
          padding: var(--space-16) 0 var(--space-8);
          margin-top: var(--space-24);
        }

        .footer__top {
          display: grid;
          grid-template-columns: 1.8fr 1fr 1.2fr;
          gap: var(--space-12);
          margin-bottom: var(--space-12);
        }

        .footer__logo {
          display: flex;
          align-items: center;
          margin-bottom: var(--space-4);
        }

        .footer__logo-img {
          height: 48px;
          width: auto;
          filter: brightness(0) invert(1) opacity(0.9);
        }

        .footer__tagline {
          font-size: var(--text-sm);
          line-height: 1.7;
          color: rgba(250, 247, 242, 0.55);
          margin-bottom: var(--space-6);
        }

        .footer__socials {
          display: flex;
          gap: var(--space-3);
        }

        .footer__social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid rgba(91, 191, 181, 0.3);
          color: var(--color-aqua-light);
          transition: all var(--transition-normal);
        }

        .footer__social-link:hover {
          background: rgba(91, 191, 181, 0.15);
          border-color: var(--color-aqua);
          color: var(--color-aqua);
          transform: translateY(-2px);
        }

        .footer__col-title {
          font-family: var(--font-body);
          font-size: var(--text-xs);
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--color-aqua-light);
          margin-bottom: var(--space-5);
        }

        .footer__links {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }

        .footer__links a {
          font-size: var(--text-sm);
          color: rgba(250, 247, 242, 0.6);
          transition: color var(--transition-fast);
        }

        .footer__links a:hover {
          color: var(--color-aqua-light);
        }

        .footer__contact {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }

        .footer__contact li {
          display: flex;
          align-items: flex-start;
          gap: var(--space-3);
          font-size: var(--text-sm);
          color: rgba(250, 247, 242, 0.6);
        }

        .footer__contact li svg {
          flex-shrink: 0;
          margin-top: 2px;
          color: var(--color-aqua-light);
          opacity: 0.7;
        }

        .footer__contact a {
          color: rgba(250, 247, 242, 0.6);
          transition: color var(--transition-fast);
        }

        .footer__contact a:hover {
          color: var(--color-aqua-light);
        }

        .footer__contact small {
          display: block;
          font-size: 0.7rem;
          opacity: 0.5;
          margin-top: 2px;
        }

        .footer__divider {
          height: 1px;
          background: rgba(91, 191, 181, 0.12);
          margin-bottom: var(--space-5);
        }

        .footer__disclaimer {
          font-size: var(--text-xs);
          line-height: 1.65;
          color: rgba(250, 247, 242, 0.5);
          text-align: center;
          max-width: 780px;
          margin: 0 auto var(--space-5);
        }

        .footer__bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: var(--space-4);
          font-size: var(--text-xs);
          color: rgba(250, 247, 242, 0.35);
        }

        .footer__legal {
          display: flex;
          gap: var(--space-2);
          align-items: center;
        }

        .footer__legal a {
          color: rgba(250, 247, 242, 0.4);
          transition: color var(--transition-fast);
        }

        .footer__legal a:hover {
          color: var(--color-aqua-light);
        }

        .footer__made {
          display: flex;
          align-items: center;
          gap: var(--space-1);
          color: rgba(250, 247, 242, 0.25);
        }

        @media (max-width: 900px) {
          .footer__top {
            grid-template-columns: 1fr 1fr;
          }

          .footer__brand {
            grid-column: 1 / -1;
          }
        }

        @media (max-width: 640px) {
          .footer__top {
            grid-template-columns: 1fr;
          }

          .footer__bottom {
            flex-direction: column;
            text-align: center;
          }
        }
      `})]})},Fi=({children:e})=>(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(Ni,{}),(0,j.jsx)(`main`,{id:`main-content`,tabIndex:-1,children:e}),(0,j.jsx)(Pi,{})]}),Ii={rating:5,reviewsCount:45,writeAReviewUri:`https://www.google.com/maps/place//data=!4m3!3m2!1s0x14cafbc29aa9228d:0x46745fdc0ec1b70f!12e1?g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAIYBCAA`,reviews:[{id:`5736a614-8276-49f6-89ea-5ceb06e41a5b`,authorName:`CIGDEM DOGRU`,avatarUrl:`https://lh3.googleusercontent.com/a/ACg8ocKLlJT1PC5ukuK2JYCfA5u47-eT5qasANn49NzOYLPT6l_3hg=s64-c-rp-mo-br100`,rating:5,text:`Hayatı boyunca diyet yapamamış bir insan olarak Ezgi hanımla sürece başlamaya karar verdiğimde kendime inancım yoktu. Ancak değişimi bu kadar kısa sürede ve etkili gözlemlemek çok şaşırdığım bir durum oldu. Nasıl beslenmem gerektiğini öğrenmenin yanısıra kendime yasaklar koymamayı keyifli yemek yemeyi de öğrendim. Bedenime iyi gelen bir şeyler yapıyor oluşum psikolojik olarak da beni besleyen bir alışkanlığa dönüştü ve daha iyisini yapmak için her gün daha motive hissetmeye başladım. Bu süreçte nezaketi ve samimiyetiyle bana rehberlik eden, yargılamadan suçlu hissettirmeden destek olan Ezgi hanıma teşekkürü borç bilirim.`,publishedAt:`2026-09-25T10:01:00.000Z`},{id:`a6307d72-1a88-4bbe-a2c0-30678a08425d`,authorName:`Hatice Hakan`,avatarUrl:`https://lh3.googleusercontent.com/a/ACg8ocIJmspvGpoV05ALnS6AYU-bVQn8n-hTwKEUTsFpCBnigVRDEw=s64-c-rp-mo-br100`,rating:5,text:`Ezgi Hanım’ın samimiyeti, ilgisi ve motive edişi gerçekten çok güzel. Danışanına güvenen ve süreci sıkmadan, zorlamadan ilerleten bir yaklaşımı var. Hazırladığı listeler uygulanabilir ve çok keyifli. Gönül rahatlığıyla tavsiye ederim.`,publishedAt:`2026-03-10T18:50:23.000Z`},{id:`c2f5df68-bd59-4261-9a47-22255995da85`,authorName:`Nurgül Küçükaydın Kırca`,avatarUrl:`https://lh3.googleusercontent.com/a-/ALV-UjX7FLuLeDyc_vM9m93lSCLv8i-7ZxIujn4tC_uE-AqyIZErLRxU=s64-c-rp-mo-br100`,rating:5,text:`Kendisini tanıyalı az bir süre olmasına rağmen karşısındaki kişiye pozitif enerji veren,insana güven verip motive edip yapabileceğimize inandıran samimi güler yüzlü bir kişiliğe sahip bir insan.iyiki tanımışım kendisini.Ben kilo vereceğime inanmıyordum taki kendisiyle tanışana kadar.`,publishedAt:`2026-03-04T10:02:39.000Z`},{id:`86c8ce77-8155-454d-bcd1-a82a601f1115`,authorName:`Yağmur Murat Erol`,avatarUrl:`https://lh3.googleusercontent.com/a-/ALV-UjWF_E84DpwGziXsqPmYNj4opNBRUhRDKSyKQGX-ZMx7MkAjamM=s64-c-rp-mo-br100`,rating:5,text:`Ezgi Hanım sayesinde klişe diyet listelerinden uzak bir şekilde sağlıklı beslenmeyi hayatıma entegre edebildim. Çok endişeliydim ancak kendisinin güler yüzü ve özeni ile kilo verme sürecimi konforlu br şekilde geçiriyorum.`,publishedAt:`2026-01-20T18:48:26.000Z`},{id:`fd4f07bb-aa72-43ab-ae72-d52bd2dd441a`,authorName:`Merve Birke`,avatarUrl:`https://lh3.googleusercontent.com/a-/ALV-UjVTI-BlMVX7ctjOIoad3fFPnYaH7-cnajN4A5cPZZO8brch7uxP=s64-c-rp-mo-br100`,rating:5,text:`Ezgi hanım gibi güler yüzlü ve tatlı tatlı konuşan bir diyetisyenle daha önce hiç çalışma fırsatım olmamıştı. İşini bu kadar seven ve iyi yapan aynı zamanda danışanına (ben) sonsuz yapabilirsin inancı olan biri olduğu için çok şanslıyım. Kilo vermek benim için çok zordu ama Ezgi hanımcımla çalışmaya başladığımızdan beri bu artık daha kolay. Kendisine çok teşekkür ederim.`,publishedAt:`2025-12-24T09:18:53.000Z`}]},Li=`https://diyetisyenezgionaylikup.com`.replace(/\/+$/,``),M={siteUrl:Li,brandName:`Diyetisyen Ezgi Onaylı Küp`,personName:`Ezgi Onaylı Küp`,jobTitle:`Diyetisyen`,locale:`tr_TR`,language:`tr`,phone:`+905542090903`,phoneDisplay:`+90 (554) 209 09 03`,whatsappUrl:`https://wa.me/905542090903`,email:`dytezgionayli@gmail.com`,instagramUrl:`https://www.instagram.com/diyetisyenezgionayli/`,instagramHandle:`@diyetisyenezgionayli`,linkedinUrl:`https://www.linkedin.com/in/ezgi-onayl%C4%B1-04308921b/`,almaMater:{name:`İstanbul Gelişim Üniversitesi`,department:`Beslenme ve Diyetetik (2015–2019)`,url:`https://www.gelisim.edu.tr/`},defaultOgImage:`${Li}/og-image.jpg`,address:{streetAddress:`Bağlarbaşı Mah. Başçılar Sok. No:1 Daire:9 (Life 226)`,addressLocality:`Yalova`,addressRegion:`Yalova`,postalCode:`77100`,addressCountry:`TR`},geo:{latitude:40.6486,longitude:29.2772,region:`TR-77`,placename:`Yalova`},mapsUrl:`https://www.google.com/maps/place//data=!4m2!3m1!1s0x14cafbc29aa9228d:0x46745fdc0ec1b70f`,googleProfileUrl:`https://share.google/rCPvv9EYYi97paeP6`,featurableWidgetId:`bb40c351-66f4-4a39-8f88-d37b86f41db0`,featurableApiUrl:`https://api.featurable.com/v2/widgets/bb40c351-66f4-4a39-8f88-d37b86f41db0`,googleRating:Ii.rating,googleReviewsCount:Ii.reviewsCount,areaServed:[`Yalova`,`Yalova Merkez`,`Çiftlikköy`,`Çınarcık`,`Altınova`,`Termal`,`Armutlu`,`Türkiye`],specialties:[`Yalova Diyetisyen`,`Sürdürülebilir Kilo Yönetimi`,`Yeme Davranışı Danışmanlığı`,`Sağlıklı Beslenme Danışmanlığı`,`Online Diyetisyen Danışmanlığı`,`Akdeniz Tipi Beslenme`,`Bariatrik ve Obezite Cerrahisi Beslenmesi`,`Hekim Yönlendirmesiyle Tıbbi Beslenme Desteği`,`Gebelik ve Emzirme Dönemi Beslenmesi`,`Anne-Çocuk ve Adölesan Beslenmesi`,`Sporcu Beslenmesi`],servicesCatalog:[{name:`Yalova Yüz Yüze Beslenme Danışmanlığı`,description:`Yalova Merkez'de (Bağlarbaşı Mah., Life 226) kapsamlı değerlendirme, antropometrik ölçüm, kişiye özel beslenme planı ve düzenli takip.`,area:`Yalova (Merkez, Çiftlikköy, Çınarcık, Altınova, Termal, Armutlu)`},{name:`Online Diyetisyen ve Beslenme Danışmanlığı`,description:`Türkiye'nin her yerinden ve yurt dışından görüntülü görüşme, dijital beslenme geçmişi analizi, kişiye özel program ve mesajlaşma takibi.`,area:`Türkiye ve Yurt Dışı`},{name:`Sürdürülebilir Kilo Yönetimi`,description:`Yasaklayıcı şok diyetler yerine bilimsel temelli, günlük yaşama uyumlu ve kalıcı kilo yönetimi programları.`,area:`Yalova & Online`},{name:`Yeme Davranışı ve Mindful Eating Danışmanlığı`,description:`Duygusal yeme, açlık-tokluk farkındalığı ve beslenmede beden-zihin bütünlüğüne odaklanan danışmanlık süreci.`,area:`Yalova & Online`}]},Ri=[{question:`Yalova beslenme ve diyet danışmanlık ofisiniz nerede bulunuyor?`,answer:`Danışmanlık ofisimiz Yalova Merkez'de, Bağlarbaşı Mahallesi Başçılar Sokak No:1 Daire:9 (Life 226) adresinde yer almaktadır. Yalova Merkez'in yanı sıra Çiftlikköy, Çınarcık, Termal ve Altınova'dan kolayca ulaşım sağlanabilmektedir.`},{question:`Yalova'da yüz yüze diyetisyen randevusu nasıl alabilirim?`,answer:`Web sitemizdeki iletişim formundan, +90 (554) 209 09 03 numaralı telefon ve WhatsApp hattından ya da @diyetisyenezgionayli Instagram hesabı üzerinden ön bilgi ve randevu talebi oluşturabilirsiniz.`},{question:`İlk yüz yüze beslenme danışmanlığı görüşmesinde neler yapılır?`,answer:`İlk görüşmede sağlık geçmişiniz, kan bulgularınız, yeme davranışınız, günlük rutininiz ve hedefleriniz ayrıntılı olarak değerlendirilir; antropometrik ölçümleriniz alınarak tamamen yaşam tarzınıza uygun, yasaksız ve sürdürülebilir bir beslenme planı oluşturulur.`},{question:`Yalova dışından online diyetisyen danışmanlığı alabilir miyim?`,answer:`Evet. Yalova'daki danışmanlık ofisimizde yüz yüze görüşmelerin yanı sıra Türkiye'nin her yerinden ve yurt dışından danışanlarla görüntülü online beslenme danışmanlığı, kişiye özel program hazırlama ve düzenli takip desteği sunuyoruz.`},{question:`Kısıtlayıcı diyet listeleri yerine nasıl bir yaklaşım uyguluyorsunuz?`,answer:`Kısa vadeli ve yasaklayıcı şok diyetler yerine, yeme davranışında beden ve zihin bütünlüğünü merkeze alan, bilimsel temelli ve günlük hayata kolayca uyum sağlayan sürdürülebilir beslenme alışkanlıkları kazandırmayı hedefliyoruz.`}];function N(e=`/`){let t=e.startsWith(`/`)?e:`/${e}`;return t===`/`?`${Li}/`:`${Li}${t.replace(/\/+$/,``)}/`}function P(){return{"@context":`https://schema.org`,"@type":`MedicalBusiness`,"@id":`${Li}/#clinic`,name:`${M.brandName} — Yalova Beslenme ve Diyet Danışmanlık Ofisi`,alternateName:[`Yalova Diyetisyen Ezgi Onaylı Küp`,`Dyt. Ezgi Onaylı Küp`],description:`Yalova Merkez'de (Bağlarbaşı, Life 226) yüz yüze beslenme danışmanlığı ve Türkiye genelinde online diyetisyen hizmeti. Yeme davranışında beden ve zihin bütünlüğü, sürdürülebilir kilo yönetimi.`,url:`${Li}/`,image:M.defaultOgImage,telephone:M.phone,email:M.email,medicalSpecialty:`DietNutrition`,priceRange:`₺₺`,address:{"@type":`PostalAddress`,streetAddress:M.address.streetAddress,addressLocality:M.address.addressLocality,addressRegion:M.address.addressRegion,postalCode:M.address.postalCode,addressCountry:M.address.addressCountry},geo:{"@type":`GeoCoordinates`,latitude:M.geo.latitude,longitude:M.geo.longitude},hasMap:M.mapsUrl,areaServed:M.areaServed.map(e=>({"@type":e===`Türkiye`?`Country`:`City`,name:e})),sameAs:[M.instagramUrl,M.googleProfileUrl],aggregateRating:{"@type":`AggregateRating`,ratingValue:M.googleRating,reviewCount:M.googleReviewsCount,bestRating:5,worstRating:1},hasOfferCatalog:{"@type":`OfferCatalog`,name:`Beslenme ve Diyetisyen Danışmanlığı Hizmetleri`,itemListElement:M.servicesCatalog.map(e=>({"@type":`Offer`,itemOffered:{"@type":`Service`,name:e.name,description:e.description}}))},speakable:{"@type":`SpeakableSpecification`,cssSelector:[`.hero__title`,`.hero__subtitle`,`.faq-item__answer`]},contactPoint:{"@type":`ContactPoint`,telephone:M.phone,contactType:`reservations`,availableLanguage:[`Turkish`],areaServed:`TR`}}}function F(){return{"@context":`https://schema.org`,"@type":`Person`,"@id":`${Li}/#person`,name:M.personName,honorificPrefix:`Dyt.`,jobTitle:`Diyetisyen`,description:`Yalova'da yüz yüze ve Türkiye genelinde online beslenme danışmanlığı sunan diyetisyen. Yeme davranışında beden ve zihin bütünlüğü ve sürdürülebilir kilo yönetimi.`,url:N(`/hakkimda`),image:M.defaultOgImage,telephone:M.phone,email:M.email,sameAs:[M.instagramUrl,M.linkedinUrl,M.googleProfileUrl],alumniOf:{"@type":`CollegeOrUniversity`,name:M.almaMater.name,sameAs:M.almaMater.url},knowsAbout:M.specialties,worksFor:{"@id":`${Li}/#clinic`},address:{"@type":`PostalAddress`,streetAddress:M.address.streetAddress,addressLocality:M.address.addressLocality,addressRegion:M.address.addressRegion,postalCode:M.address.postalCode,addressCountry:M.address.addressCountry}}}function zi(){return{"@context":`https://schema.org`,"@type":`WebSite`,"@id":`${Li}/#website`,name:M.brandName,alternateName:`Yalova Diyetisyen Ezgi Onaylı Küp`,url:`${Li}/`,inLanguage:`tr-TR`,publisher:{"@id":`${Li}/#clinic`}}}function I(e){return{"@context":`https://schema.org`,"@type":`BreadcrumbList`,itemListElement:e.map((e,t)=>({"@type":`ListItem`,position:t+1,name:e.name,item:N(e.path)}))}}function Bi(e){return{"@context":`https://schema.org`,"@type":`FAQPage`,mainEntity:e.map(e=>({"@type":`Question`,name:e.question,acceptedAnswer:{"@type":`Answer`,text:e.answer}}))}}var Vi=({title:e,description:t,path:n=`/`,canonicalPath:r,type:i=`website`,image:a,noindex:o=!1,keywords:s,publishedTime:c,schemas:l=[]})=>{let u=N(r??n),d=a?a.startsWith(`http`)?a:`${M.siteUrl}${a.startsWith(`/`)?``:`/`}${a}`:M.defaultOgImage,f=JSON.stringify(l),p=typeof window>`u`;return(0,_.useEffect)(()=>{document.head.querySelectorAll(`script[type="application/ld+json"]`).forEach(e=>e.remove());let e=JSON.parse(f),t=[];for(let n of e){let e=document.createElement(`script`);e.type=`application/ld+json`,e.setAttribute(`data-seo-jsonld`,`true`),e.textContent=JSON.stringify(n),document.head.appendChild(e),t.push(e)}return()=>{t.forEach(e=>e.remove())}},[f]),(0,j.jsxs)(Wr,{children:[(0,j.jsx)(`html`,{lang:M.language}),(0,j.jsx)(`title`,{children:e}),(0,j.jsx)(`meta`,{name:`description`,content:t}),s&&(0,j.jsx)(`meta`,{name:`keywords`,content:s}),(0,j.jsx)(`meta`,{name:`robots`,content:o?`noindex, nofollow`:`index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1`}),(0,j.jsx)(`link`,{rel:`canonical`,href:u}),(0,j.jsx)(`link`,{rel:`alternate`,type:`application/rss+xml`,title:`${M.brandName} — Beslenme Rehberi RSS`,href:`${M.siteUrl}/rss.xml`}),(0,j.jsx)(`link`,{rel:`alternate`,type:`text/plain`,title:`${M.brandName} — LLM Context`,href:`${M.siteUrl}/llms.txt`}),(0,j.jsx)(`meta`,{name:`geo.region`,content:M.geo.region}),(0,j.jsx)(`meta`,{name:`geo.placename`,content:M.geo.placename}),(0,j.jsx)(`meta`,{name:`geo.position`,content:`${M.geo.latitude};${M.geo.longitude}`}),(0,j.jsx)(`meta`,{name:`ICBM`,content:`${M.geo.latitude}, ${M.geo.longitude}`}),(0,j.jsx)(`meta`,{property:`og:locale`,content:M.locale}),(0,j.jsx)(`meta`,{property:`og:site_name`,content:M.brandName}),(0,j.jsx)(`meta`,{property:`og:type`,content:i}),(0,j.jsx)(`meta`,{property:`og:title`,content:e}),(0,j.jsx)(`meta`,{property:`og:description`,content:t}),(0,j.jsx)(`meta`,{property:`og:url`,content:u}),(0,j.jsx)(`meta`,{property:`og:image`,content:d}),(0,j.jsx)(`meta`,{property:`og:image:alt`,content:e}),c&&(0,j.jsx)(`meta`,{property:`article:published_time`,content:c}),(0,j.jsx)(`meta`,{name:`twitter:card`,content:`summary_large_image`}),(0,j.jsx)(`meta`,{name:`twitter:title`,content:e}),(0,j.jsx)(`meta`,{name:`twitter:description`,content:t}),(0,j.jsx)(`meta`,{name:`twitter:image`,content:d}),p&&l.map((e,t)=>(0,j.jsx)(`script`,{type:`application/ld+json`,children:JSON.stringify(e)},t))]})},Hi=`/assets/face-to-face-LS3rhCIu.webp`,Ui=`/assets/online-consulting-C-hm5F68.webp`,Wi=`/assets/insta-profile-BiZJ-F1j.png`,Gi=`/assets/hero-plant-topleft-BUgLaw15.jpg`,Ki=`/assets/hero-sea-bottomright-CErIaRDf.jpg`,qi=`# Blog Yazısı Ekleme Rehberi (Git Tabanlı CMS)

Yeni bir blog yazısı eklemek için bu klasöre (\`src/content/blog/\`) yeni bir \`.md\` dosyası eklemeniz yeterlidir (GitHub web arayüzünden **Add file → Create new file** diyerek bile ekleyebilirsiniz).

## Örnek Dosya (\`src/content/blog/yeni-yazi-slug.md\`)

\`\`\`markdown
---
title: "Yazının Başlığı"
slug: "yeni-yazi-slug"
excerpt: "Google ve blog listesinde görünecek 1-2 cümlelik özet."
category: "yazı"
readTime: 5
publishedAt: "2026-12-01"
image: "mediterranean"
imageAlt: "Görselin açıklaması"
keywords: "yalova diyetisyen, anahtar kelime 1, anahtar kelime 2"
---

Giriş paragrafı...

## Alt Başlık

- **Madde başlığı:** Açıklama
- **Diğer madde:** Açıklama

*Bu yazı genel bilgilendirme amaçlıdır.*
\`\`\`

### Kullanılabilir Hazır \`image\` Anahtarları
- \`mediterranean\` — Akdeniz beslenmesi görseli
- \`weight\` — Yeme davranışı / sürdürülebilir beslenme görseli
- \`protein\` — Protein kaynakları görseli
- \`water\` — Su ve hidrasyon görseli
- \`clinic\` — Yalova kliniği yüz yüze danışmanlık görseli
- \`online\` — Online danışmanlık görseli
- Veya doğrudan \`/gorsel-adi.webp\` / \`https://...\` şeklinde harici görsel URL'si.

Değişiklik \`main\` dalına kaydedildiğinde GitHub Actions otomatik olarak yeni yazıyı derler, statik HTML olarak pre-render eder, \`sitemap.xml\`, \`rss.xml\` ve \`llms.txt\` dosyalarını güncelleyip yayınlar.
`,Ji=`---
title: "Akdeniz Tipi Beslenme Nedir? Neden Bu Kadar Önemli?"
slug: "akdeniz-tipi-beslenme-nedir"
excerpt: "Akdeniz tipi beslenme, bilimsel araştırmalarla desteklenen ve sürdürülebilirliğiyle öne çıkan bir beslenme yaklaşımıdır. Yüzyıllardır Akdeniz coğrafyasında yaşayan toplulukların yaşam biçiminden ilham alan bu model, sağlıklı yağları, sebze-meyveyi ve tam tahılları ön plana çıkarır."
category: "yazı"
readTime: 5
publishedAt: "2025-03-15"
image: "mediterranean"
imageAlt: "Akdeniz tipi beslenme yiyecekleri"
keywords: "akdeniz tipi beslenme, sağlıklı beslenme, zeytinyağı, sürdürülebilir diyet, yalova diyetisyen"
---

Akdeniz tipi beslenme, yüzyıllardır Akdeniz ülkelerinde benimsenen geleneksel beslenme kalıplarından yola çıkılarak bilimsel çevreler tarafından tanımlanmış bir beslenme modelidir.

## Temel Özellikleri

Bu beslenme modelinin ayırt edici özellikleri şunlardır:

- **Bol sebze ve meyve:** Her öğünde renkli, mevsimsel sebzeler ve meyveler
- **Zeytinyağı:** Ana yağ kaynağı olarak sızma zeytinyağı
- **Tam tahıllar:** Rafine edilmemiş tahıl ürünleri
- **Baklagiller:** Haftada birkaç kez nohut, mercimek, fasulye
- **Balık ve deniz ürünleri:** Haftada en az 2 kez
- **Az miktarda kırmızı et**
- **Fermente süt ürünleri:** Yoğurt, peynir (ölçülü)

## Bilimsel Temeli

Bu beslenme modelini destekleyen pek çok bilimsel çalışma mevcuttur. Kardiyovasküler sağlık, metabolik sağlık ve genel yaşam kalitesi açısından olumlu bulgular elde edilmiştir.

## Sürdürülebilirlik

Akdeniz tipi beslenmenin en önemli özelliklerinden biri sürdürülebilirliğidir. Kısıtlayıcı bir diyet anlayışı yerine, zengin ve doyurucu bir beslenme kültürünü benimsemektedir.

*Bu yazı genel bilgilendirme amaçlıdır. Kişiye özel beslenme planı için diyetisyen desteği almanız önerilir.*
`,Yi=`---
title: "Günlük Ne Kadar Su İçmeliyiz?"
slug: "gunluk-su-ihtiyaci"
excerpt: "Su, vücudumuzun temel yapı taşıdır. Yeterli su tüketimi metabolizma, enerji düzeyi ve genel sağlık için kritik önemdedir. Peki gerçekten ne kadar su içmeliyiz?"
category: "yazı"
readTime: 4
publishedAt: "2025-04-20"
image: "water"
imageAlt: "Su ve hidrasyon"
keywords: "günlük su ihtiyacı, su tüketimi, hidrasyon, metabolizma, sağlıklı yaşam"
---

Su, insan vücudunun yaklaşık %60'ını oluşturur ve neredeyse tüm fizyolojik süreçlerde görev alır.

## Su İhtiyacı Nasıl Belirlenir?

Su ihtiyacı; yaş, cinsiyet, fiziksel aktivite düzeyi, iklim koşulları ve sağlık durumu gibi pek çok faktöre bağlıdır.

## Yeterli Su Tüketiminin Önemi

- Metabolik süreçlerin düzenlenmesi
- Vücut ısısının korunması
- Besin maddelerinin taşınması
- Atık maddelerin uzaklaştırılması

## Pratik İpuçları

Günlük su tüketiminizi artırmak için pratik yöntemler ve su tüketim alışkanlıkları oluşturmak için küçük adımlar atılabilir.

*Bu yazı genel bilgilendirme amaçlıdır.*
`,Xi=`---
title: "Protein Kaynakları Nelerdir?"
slug: "protein-kaynaklari"
excerpt: "Protein, kasların, enzimlerin ve hormonların yapı taşıdır. Beslenmenizde kaliteli protein kaynaklarını doğru dengede yer vermek, genel sağlığınız için büyük önem taşır."
category: "yazı"
readTime: 5
publishedAt: "2025-05-08"
image: "protein"
imageAlt: "Protein kaynakları"
keywords: "protein kaynakları, hayvansal protein, bitkisel protein, dengeli beslenme"
---

Proteinler, amino asitlerden oluşan ve vücudun temel yapı taşlarından birini oluşturan makro besin öğeleridir.

## Hayvansal Protein Kaynakları

Et, tavuk, balık, yumurta ve süt ürünleri, tam protein kaynakları olarak değerlendirilir.

## Bitkisel Protein Kaynakları

Baklagiller, tofu, tempeh, quinoa ve kuruyemişler önemli bitkisel protein kaynaklarıdır.

## Dengeli Bir Yaklaşım

Protein ihtiyacını karşılamak için tek bir kaynağa bağlı kalmak yerine, çeşitli kaynaklardan yararlanmak önerilmektedir.

*Bu yazı genel bilgilendirme amaçlıdır.*
`,Zi=`---
title: "Sürdürülebilir Beslenme Alışkanlıkları Nasıl Edinilir?"
slug: "surdurulebilir-beslenme"
excerpt: "Kısa süreli diyet listeleri değil, uzun vadeli ve sürdürülebilir beslenme alışkanlıkları kalıcı değişimin anahtarıdır. Küçük ama tutarlı adımlarla büyük farklar yaratılabilir."
category: "yazı"
readTime: 7
publishedAt: "2025-06-01"
image: "weight"
imageAlt: "Sürdürülebilir beslenme"
keywords: "sürdürülebilir beslenme, kalıcı kilo yönetimi, beslenme alışkanlığı, diyetisyen önerileri"
---

Sürdürülebilir bir beslenme düzeni oluşturmak, anlık kararlardan çok, yaşam tarzına entegre edilmiş alışkanlıklar bütününü gerektirir.

## Küçük Adımlarla Başlamak

Büyük değişiklikler yerine, günlük rutininize sığacak küçük ve sürdürülebilir adımlar çok daha etkili sonuçlar verebilir.

## Esneklik ve Denge

Katı kurallar yerine esneklik içeren bir beslenme yaklaşımı, uzun vadede daha başarılıdır.

## Alışkanlık Oluşturmanın Bilimi

Davranış değişikliği sürecini anlamak ve bu süreci kendi yaşamınıza uyarlamak, kalıcı bir beslenme düzeni oluşturmanın temelini atar.

*Bu yazı genel bilgilendirme amaçlıdır.*
`,Qi=`---
title: "Yalova'da Bariatrik (Obezite) Cerrahisi Sonrası Beslenme Rehberi"
slug: "yalova-bariatrik-cerrahi-sonrasi-beslenme"
excerpt: "Tüp mide ve gastrik bypass gibi bariatrik cerrahi operasyonları sonrasında aşamalı beslenme, protein yeterliliği ve uzun dönem diyetisyen takibi neden kritik önem taşır?"
category: "rehber"
readTime: 6
publishedAt: "2026-12-06"
image: "clinic"
imageAlt: "Yalova bariatrik cerrahi sonrası beslenme ve diyetisyen takibi"
keywords: "yalova bariatrik cerrahi diyetisyeni, yalova tüp mide beslenme, obezite cerrahisi sonrası diyetisyen, yalova diyetisyen"
---

Obezite ve bariatrik cerrahi (tüp mide / sleeve gastrektomi, gastrik bypass vb.) sonrasında kalıcı ve sağlıklı sonuç elde etmenin en önemli belirleyicisi, ameliyat sonrası dönemin bu alanda deneyimli bir **bariatrik cerrahi diyetisyeni** eşliğinde planlanmasıdır.

## Ameliyat Sonrası Aşamalı Beslenme Süreci

Bariatrik cerrahi sonrası mide hacmi küçüldüğü için beslenmeye belirli fizyolojik aşamalarla geçiş yapılır:

- **Berrak ve tam sıvı dönemi:** Yeterli sıvı alımı ve protein destekleriyle iyileşme sürecinin güvenle desteklenmesi
- **Püre ve yumuşak gıda dönemi:** Mide toleransına uygun, yavaş çiğneme alışkanlığı kazandıran besin geçişleri
- **Katı gıdaya geçiş ve kalıcı düzen:** Küçük porsiyonlarla yüksek besin değeri sağlayan, sürdürülebilir günlük öğün planı

## Uzun Dönem Diyetisyen Takibinde Neler Önemlidir?

- **Yeterli protein alımı:** Kas kütlesini korumak ve sağlıklı yağ kaybını desteklemek için her öğünde kaliteli protein planlaması yapılır.
- **Sıvı–katı ayrımı ve yeme hızı:** Yemek sırasında sıvı tüketmemek ve besinleri iyi çiğnemek konforlu sindirim için temel kurallardır.
- **Vitamin ve mineral takibi:** Hekiminizin talep ettiği kan tahlilleri doğrultusunda eksiklik riski düzenli izlenir.
- **Yeme davranışı desteği:** Duygusal yeme ve eski alışkanlıklara dönüş riskine karşı beden-zihin farkındalığı üzerinde çalışılır.

## Yalova'da Yüz Yüze ve Online Bariatrik Beslenme Takibi

Hastane ve bariatrik cerrahi deneyiminin ardından, **Yalova Merkez Bağlarbaşı (Life 226)** ofisimizde yüz yüze ve Türkiye genelinde online olarak bariatrik cerrahi sonrası beslenme danışmanlığı sunuyoruz.

*Bu rehber genel bilgilendirme amaçlıdır. Ameliyat sonrası beslenme planınız mutlaka cerrahınız ve diyetisyeniniz iş birliğinde kişiye özel hazırlanmalıdır.*
`,$i=`---
title: "Yalova'da Diyetisyen Seçerken Nelere Dikkat Etmeli? İlk Görüşme Rehberi"
slug: "yalova-diyetisyen-secimi-ve-ilk-gorusme-rehberi"
excerpt: "Yalova'da yüz yüze veya online beslenme danışmanlığı almayı düşünüyorsanız, doğru diyetisyeni seçmek ve ilk görüşmeye hazırlanmak süreci çok daha verimli kılar."
category: "rehber"
readTime: 6
publishedAt: "2026-11-30"
image: "clinic"
imageAlt: "Yalova beslenme ve diyet danışmanlık ofisinde yüz yüze görüşme"
keywords: "yalova diyetisyen, yalova diyetisyen seçimi, yalova yüz yüze diyetisyen, yalova beslenme danışmanlığı, ilk diyetisyen görüşmesi"
---

Sağlıklı beslenme ve kalıcı kilo yönetimi yolculuğuna çıkarken, sizin yaşam tarzınızı anlayan ve bilimsel temelli çalışan bir diyetisyenle ilerlemek büyük fark yaratır. Yalova'da yüz yüze diyetisyen arayanlar veya online danışmanlık düşünenler için dikkat edilmesi gereken temel noktaları bir araya getirdik.

## Doğru Diyetisyeni Seçerken Nelere Bakılmalı?

- **Kanıt temelli ve kişiye özel yaklaşım:** Herkese aynı hazır listeyi vermek yerine kan bulgularınızı, günlük çalışma düzeninizi, sevdiğiniz yiyecekleri ve sosyal hayatınızı dikkate alan bir plan hazırlanmalıdır.
- **Yasaksız ve sürdürülebilir yöntem:** Çok düşük kalorili şok diyetler kısa sürede sonuç verse de uzun vadede yeme ataklarına ve verilen kilonun geri alınmasına yol açabilir.
- **Yeme davranışı farkındalığı:** Sadece ne yediğiniz değil; neden, ne zaman ve hangi duyguyla yediğiniz de sürecin bir parçası olarak ele alınmalıdır.
- **Düzenli takip ve ulaşılabilirlik:** Haftalık veya planlanan aralıklarla yapılan değerlendirmeler, beslenme düzeninin gerçek hayata uyum sağlamasını kolaylaştırır.

## Yalova Ofisinde İlk Görüşme Nasıl Geçer?

Yalova Merkez'de (Bağlarbaşı Mahallesi, Life 226) gerçekleştirilen ilk yüz yüze beslenme danışmanlığı görüşmesinde şu adımlar izlenir:

- **Detaylı sağlık ve beslenme öyküsü:** Mevcut sağlık durumunuz, varsa son 6 aya ait kan tahlilleriniz, uyku düzeniniz ve günlük aktivite düzeyiniz değerlendirilir.
- **Antropometrik ölçüm ve vücut analizi:** Danışmanlık ofisimizde ölçümleriniz alınarak başlangıç noktanız netleştirilir.
- **Yeme davranışı değerlendirmesi:** Öğün saatleriniz, duygusal yeme tetikleyicileriniz ve alışkanlıklarınız birlikte incelenir.
- **Kişiye özel yol haritası:** Yasaklara değil farkındalığa dayanan, Yalova'daki günlük yaşamınıza ve ev mutfağınıza uyumlu beslenme planınız oluşturulur.

## Yalova Merkez ve Çevre İlçelerden Ulaşım

Danışmanlık ofisimiz Yalova Merkez Bağlarbaşı Mahallesi'nde bulunduğu için Çiftlikköy, Çınarcık, Termal ve Altınova'dan yüz yüze görüşmelere rahatlıkla gelinebilmektedir. Yoğun çalışma temposu olanlar veya Yalova dışından ulaşmak isteyenler için ise görüntülü **online diyetisyen danışmanlığı** ile aynı kapsamlı takip sunulmaktadır.

*Bu rehber genel bilgilendirme amaçlıdır. Kişiye özel beslenme danışmanlığı ve randevu bilgisi için iletişim sayfamızdan veya WhatsApp hattımızdan ulaşabilirsiniz.*
`,ea=`---
title: "Yalova Gebelik ve Emzirme Döneminde Sağlıklı Beslenme Rehberi"
slug: "yalova-gebelik-ve-emzirme-donemi-beslenme"
excerpt: "Hamilelikte sağlıklı kilo artışı, bebek gelişimi için temel besin öğeleri ve emzirme döneminde süt verimliliğini destekleyen dengeli beslenme yaklaşımı."
category: "rehber"
readTime: 5
publishedAt: "2026-12-06"
image: "mediterranean"
imageAlt: "Gebelik ve emzirme döneminde sağlıklı beslenme"
keywords: "yalova gebelik diyetisyeni, hamilelikte beslenme yalova, emzirme dönemi beslenme, anne çocuk diyetisyeni yalova, yalova diyetisyen"
---

Gebelik ve emzirme dönemi, hem annenin sağlığını korumak hem de bebeğin büyüme ve gelişimini en iyi şekilde desteklemek için beslenme kalitesinin en yüksek önem taşıdığı süreçtir.

## Gebelikte Dengeli Beslenmenin Temel İlkeleri

- **İki kişilik değil, kaliteli beslenme:** Amaç aşırı kalori almak değil; protein, demir, kalsiyum, folat ve omega-3 açısından zengin dengeli öğünler oluşturmaktır.
- **Trimesterlere göre planlama:** İlk, ikinci ve üçüncü trimesterde artan enerji ve besin öğesi gereksinimleri gebelik öncesi kiloya ve hekim takibine göre kişiselleştirilir.
- **Kan şekeri dengesi:** Gestasyonel diyabet riskini yönetmek ve gün içi enerji dalgalanmalarını azaltmak için kompleks karbonhidrat ve lif dengesi gözetilir.

## Emzirme Döneminde Beslenme ve Kilo Yönetimi

- **Yeterli sıvı tüketimi:** Anne sütü üretimi için gün boyu düzenli su tüketimi en temel destektir.
- **Kısıtlayıcı diyetlerden kaçınma:** Emzirme döneminde şok diyetler yerine süt kalitesini koruyan, anne yorgunluğunu azaltan besleyici planlarla sağlıklı kilo kontrolü sağlanır.
- **Sürdürülebilir rutin:** Yeni anne düzenine uyumlu, pratik hazırlanabilen öğün seçenekleri planlanır.

## Yalova'da Anne-Çocuk ve Gebelik Beslenme Danışmanlığı

Yalova Merkez'deki (Bağlarbaşı, Life 226) ofisimizde yüz yüze ya da evinizin konforunda görüntülü online görüşmelerle gebelik, emzirme ve anne-çocuk beslenmesi süreçlerinde kişiye özel takip desteği alabilirsiniz.

*Bu içerik genel bilgilendirme amaçlıdır. Gebelik ve emzirme dönemindeki tüm beslenme düzenlemeleri kadın doğum hekiminizin takibiyle uyumlu planlanmalıdır.*
`,ta=`---
title: "İnsülin Direnci ve Sürdürülebilir Kilo Yönetimi: Yalova Diyetisyen Önerileri"
slug: "yalova-insulin-direnci-ve-surdurulebilir-kilo-yonetimi"
excerpt: "Yemek sonrası uyku hali, sık tatlı isteği ve kilo vermede zorlanma yaşıyorsanız insülin direncine uygun, yasaksız ve bilimsel temelli beslenme yaklaşımını keşfedin."
category: "rehber"
readTime: 6
publishedAt: "2026-12-06"
image: "weight"
imageAlt: "İnsülin direnci ve sürdürülebilir kilo yönetimi beslenmesi"
keywords: "yalova insülin direnci diyetisyeni, insülin direnci beslenme, yalova kilo verme, sürdürülebilir diyet, yalova diyetisyen"
---

Kilo vermekte zorlanma, özellikle yemeklerden sonra gelen yoğun yorgunluk ve akşam saatlerinde artan tatlı isteği, pek çok danışanın ortak şikâyetidir. İnsülin direnci sürecinde doğru beslenme stratejisi, yasaklayıcı listeler yerine kan şekerini dengede tutan sürdürülebilir alışkanlıklar kurmaktan geçer.

## Kan Şekeri Dengesini Destekleyen Temel Alışkanlıklar

- **Dengeli tabak modeli:** Her ana öğünde lifli sebzeler, kaliteli protein ve sağlıklı yağları bir araya getirmek kan şekerinin ani yükselmesini önler.
- **Düşük glisemik yüklü seçimler:** Rafine un ve şekerli atıştırmalıklar yerine tam tahıllar, baklagiller ve posa oranı yüksek besinler tercih edilir.
- **Düzenli öğün ritmi:** Uzun süreli kontrolsüz açlıklar yerine gün içi açlık-tokluk sinyallerine uyumlu, sürdürülebilir öğün saatleri planlanır.
- **Uyku, stres ve hareket:** Beslenme kadar düzenli yürüyüş, kaliteli uyku ve stres yönetimi de insülin duyarlılığını doğrudan destekler.

## Yalova'da Kişiye Özel Beslenme Takibi

Yalova Merkez (Bağlarbaşı, Life 226) ofisimizde kan bulgularınız, yeme davranışınız ve günlük yaşam temponuz birlikte değerlendirilerek tamamen size özel, uzun vadede koruyabileceğiniz bir beslenme planı hazırlanır. Çiftlikköy, Çınarcık, Termal ve Altınova'dan yüz yüze; Türkiye'nin her yerinden online olarak danışmanlık alabilirsiniz.

*Bu içerik genel bilgilendirme amaçlıdır. İnsülin direnci tanı ve tıbbi tedavisi hekim kontrolünde yürütülmelidir.*
`,na=`---
title: "Yalova Sporcu Beslenmesi ve Vücut Analizi: Performans İçin Doğru Plan"
slug: "yalova-sporcu-beslenmesi-ve-vucut-analizi"
excerpt: "Düzenli spor yapanlar ve aktif yaşam sürenler için antrenman öncesi-sonrası beslenme, kas kütlesi koruma, yağ yakımı ve Yalova ofisinde vücut kompozisyonu takibi."
category: "rehber"
readTime: 5
publishedAt: "2026-12-06"
image: "protein"
imageAlt: "Sporcu beslenmesi ve kaliteli protein öğünleri"
keywords: "yalova sporcu diyetisyeni, yalova sporcu beslenmesi, vücut analizi yalova, kas kütlesi artırma beslenme, yalova diyetisyen"
---

İster düzenli fitness, koşu, yüzme yapıyor olun ister profesyonel bir branşta antrenman yapın; antrenman verimliliği, toparlanma hızı ve vücut kompozisyonu hedefleri doğrudan beslenme planınızla şekillenir.

## Sporcu Beslenmesinde Dikkat Edilen Başlıca Noktalar

- **Antrenman zamanlaması:** Egzersiz öncesi sindirimi kolay karbonhidrat kaynakları enerjiyi destekler; egzersiz sonrası kaliteli protein ve karbonhidrat kombinasyonu kas onarımını hızlandırır.
- **Kas koruyarak yağ yakımı:** Aşırı kalori kısıtlaması yerine hedefe uygun makro besin (protein, karbonhidrat, sağlıklı yağ) dengesi kurulur.
- **Hidrasyon ve elektrolit dengesi:** Antrenman şiddetine ve ter kaybına göre günlük sıvı planı kişiye özel belirlenir.

## Yalova Ofisinde Antropometrik Ölçüm ve Takip

Sadece tartıdaki toplam kilo değişimine değil; kas kütlesi, yağ oranı ve bölgesel değişimlere odaklanmak çok daha sağlıklı bir yol haritası sunar. **Yalova Merkez (Bağlarbaşı, Life 226)** ofisimizde düzenli antropometrik ölçümlerle ilerlemenizi takip ediyor, spor programınıza göre beslenme planınızı güncelliyoruz.

*Bu yazı genel bilgilendirme amaçlıdır. Kişiye özel sporcu beslenmesi planlaması için diyetisyen değerlendirmesi önerilir.*
`,ra=`---
title: "Yeme Davranışını Anlamak: Zihin ve Beden Bağlantısı"
slug: "yeme-davranisi-nedir"
excerpt: "Neden aç olmadan yiyoruz? Duygular beslenme davranışımızı nasıl şekillendiriyor? Yeme davranışını anlamak, sürdürülebilir bir beslenme düzeni kurmanın ilk adımıdır."
category: "yazı"
readTime: 6
publishedAt: "2025-04-02"
image: "weight"
imageAlt: "Dikkatli yeme ve zihin bağlantısı"
keywords: "yeme davranışı, duygusal yeme, mindful eating, dikkatli yeme, kilo yönetimi"
---

Yeme davranışı, yalnızca fiziksel açlık ve tokluk sinyallerinden ibaret değildir. Duygusal durumlar, çevre, alışkanlıklar ve düşünce kalıpları da yeme davranışını derinden etkiler.

## Duygusal Yeme

Stres, kaygı, sıkıntı ya da bazen sevinç anlarında yiyeceğe yönelmek oldukça yaygın bir davranış biçimidir. Bu durumun farkında olmak, değişimin ilk adımıdır.

## Dikkatli Yeme (Mindful Eating)

Dikkatli yeme yaklaşımı; yemeği yavaş yemeyi, açlık ve tokluk sinyallerini fark etmeyi, yiyeceğin tadını ve dokusunu deneyimlemeyi içerir.

## Alışkanlıklar ve Otomatik Davranışlar

Pek çok yeme davranışı zamanla otomatikleşir. Bu otomatik kalıpları fark etmek ve yeniden yapılandırmak mümkündür.

*Bu yazı genel bilgilendirme amaçlıdır.*
`,ia={mediterranean:`/assets/blog-mediterranean-B4nqyUXV.webp`,weight:`/assets/blog-weight-BXFiOQe4.webp`,protein:`/assets/blog-protein-CZQw2LTI.webp`,water:`/assets/blog-water-V44imVic.webp`,clinic:Hi,online:Ui};function aa(e){let t=e.replace(/\r\n/g,`
`),n=t.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);if(!n)return{data:{},body:t.trim()};let r={};for(let e of n[1].split(`
`)){let t=e.indexOf(`:`);if(t===-1)continue;let n=e.slice(0,t).trim(),i=e.slice(t+1).trim();(i.startsWith(`"`)&&i.endsWith(`"`)||i.startsWith(`'`)&&i.endsWith(`'`))&&(i=i.slice(1,-1)),r[n]=i}return{data:r,body:n[2].trim()}}var oa=Object.entries(Object.assign({"../content/blog/README.md":qi,"../content/blog/akdeniz-tipi-beslenme-nedir.md":Ji,"../content/blog/gunluk-su-ihtiyaci.md":Yi,"../content/blog/protein-kaynaklari.md":Xi,"../content/blog/surdurulebilir-beslenme.md":Zi,"../content/blog/yalova-bariatrik-cerrahi-sonrasi-beslenme.md":Qi,"../content/blog/yalova-diyetisyen-secimi-ve-ilk-gorusme-rehberi.md":$i,"../content/blog/yalova-gebelik-ve-emzirme-donemi-beslenme.md":ea,"../content/blog/yalova-insulin-direnci-ve-surdurulebilir-kilo-yonetimi.md":ta,"../content/blog/yalova-sporcu-beslenmesi-ve-vucut-analizi.md":na,"../content/blog/yeme-davranisi-nedir.md":ra})).filter(([e])=>!e.endsWith(`/README.md`)).map(([e,t],n)=>{let{data:r,body:i}=aa(t),a=e.split(`/`).pop()?.replace(/\.md$/,``)??`post-${n+1}`,o=r.category,s=o===`video`||o===`rehber`?o:`yazı`,c=r.image||`mediterranean`;return{id:r.slug||a,slug:r.slug||a,title:r.title||a,excerpt:r.excerpt||``,content:i,category:s,readTime:Number(r.readTime)||5,publishedAt:r.publishedAt||`2025-01-01`,updatedAt:r.updatedAt,image:ia[c]||c,imageAlt:r.imageAlt||r.title||`Beslenme rehberi görseli`,keywords:r.keywords}}).sort((e,t)=>t.publishedAt.localeCompare(e.publishedAt)),sa=[/\d/,/(?:saf\s*yağ|yağdan|yağ\s*yakt|kilo\s*verdim|kiloya\s*düşt|kiloydum|vermesinde|bir\s*buçuk\s*ay|ikinci\s*hafta|\bkg\b)/i,/(?:sihirli|mucize|garanti|kesin\s*sonuç|psikiyatr|tedavi\s*etti|kesinlikle\s*aç)/i];function ca(e){return e.trim().replace(/^[“"']+\s*|\s*[”"']+$/g,``).trim()}function la(e){let t=ca(e);return t?!sa.some(e=>e.test(t)):!1}var L=190;function ua(e){if(!e)return``;let t=new Date(e);return Number.isNaN(t.getTime())?``:t.toLocaleDateString(`tr-TR`,{month:`long`,year:`numeric`})}function da(e){return e.trim().split(/\s+/).slice(0,2).map(e=>e[0]?.toUpperCase()||``).join(``)}var fa=({size:e=20})=>(0,j.jsxs)(`svg`,{width:e,height:e,viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,j.jsx)(`path`,{fill:`#4285F4`,d:`M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.64v3h3.88c2.27-2.09 3.54-5.17 3.54-8.88z`}),(0,j.jsx)(`path`,{fill:`#34A853`,d:`M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.09A12 12 0 0 0 12 24z`}),(0,j.jsx)(`path`,{fill:`#FBBC05`,d:`M5.28 14.29A7.22 7.22 0 0 1 4.9 12c0-.79.14-1.56.38-2.29V6.62H1.29a12 12 0 0 0 0 10.76l3.99-3.09z`}),(0,j.jsx)(`path`,{fill:`#EA4335`,d:`M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.62l3.99 3.09c.95-2.85 3.6-4.96 6.72-4.96z`})]}),pa=()=>{let[e,t]=(0,_.useState)(()=>({rating:Ii.rating,reviewsCount:Ii.reviewsCount,writeAReviewUri:Ii.writeAReviewUri,reviews:Ii.reviews.map(e=>({...e,text:ca(e.text)})).filter(e=>la(e.text))})),[n,r]=(0,_.useState)(0),[i,a]=(0,_.useState)({}),[o,s]=(0,_.useState)({});(0,_.useEffect)(()=>{let e=new AbortController;async function n(){try{let n=await fetch(M.featurableApiUrl,{signal:e.signal,headers:{Accept:`application/json`}});if(!n.ok)return;let r=(await n.json()).widget;if(!r?.reviews?.length)return;let i=r.reviews.map(e=>({id:e.id,authorName:e.author?.name?.trim()||`Danışan`,avatarUrl:e.author?.avatarUrl||null,rating:e.rating?.value||5,text:ca(e.originalText||e.text||``),publishedAt:e.publishedAt||``})).filter(e=>la(e.text));i.length>0&&t({rating:r.gbpLocationSummary?.rating??Ii.rating,reviewsCount:r.gbpLocationSummary?.reviewsCount??i.length,writeAReviewUri:r.gbpLocationSummary?.writeAReviewUri??Ii.writeAReviewUri,reviews:i})}catch{}}return n(),()=>e.abort()},[]);let c=Math.max(1,Math.ceil(e.reviews.length/3)),l=n%c,u=e.reviews.slice(l*3,l*3+3),d=()=>r(e=>(e-1+c)%c),f=()=>r(e=>(e+1)%c),p=e=>a(t=>({...t,[e]:!t[e]}));return(0,j.jsxs)(`section`,{className:`section bg-cream-dark google-reviews-section`,"aria-label":`Google Danışan Yorumları`,children:[(0,j.jsxs)(`div`,{className:`container`,children:[(0,j.jsxs)(`div`,{className:`section-header section-header--center reveal`,children:[(0,j.jsx)(`div`,{className:`section-eyebrow`,children:`Google Değerlendirmeleri`}),(0,j.jsxs)(`h2`,{className:`section-title`,children:[`Danışanlarımın `,(0,j.jsx)(`em`,{children:`Yorumları`})]}),(0,j.jsx)(`p`,{className:`section-subtitle`,children:`Yalova ofisimizde yüz yüze ve online beslenme danışmanlığı alan danışanlarımızın iletişim ve süreç deneyimine dair Google Haritalar yorumları.`})]}),(0,j.jsxs)(`div`,{className:`greviews-summary reveal`,children:[(0,j.jsxs)(`div`,{className:`greviews-summary__left`,children:[(0,j.jsxs)(`div`,{className:`greviews-summary__brand`,children:[(0,j.jsx)(fa,{size:26}),(0,j.jsx)(`span`,{className:`greviews-summary__score`,children:e.rating.toFixed(1)})]}),(0,j.jsxs)(`div`,{className:`greviews-summary__meta`,children:[(0,j.jsx)(`div`,{className:`greviews-stars`,"aria-label":`5 üzerinden ${e.rating.toFixed(1)} yıldız`,children:Array.from({length:5}).map((e,t)=>(0,j.jsx)(Ti,{size:17,fill:`#E5A93B`,color:`#E5A93B`,"aria-hidden":`true`},t))}),(0,j.jsxs)(`p`,{className:`greviews-summary__count`,children:[(0,j.jsx)(`strong`,{children:e.reviewsCount}),` Google yorumu · Yalova Ofisi`]})]})]}),(0,j.jsxs)(`div`,{className:`greviews-summary__actions`,children:[(0,j.jsxs)(`a`,{href:M.googleProfileUrl,target:`_blank`,rel:`noopener noreferrer`,className:`btn btn-secondary greviews-btn`,children:[`Tüm Yorumları Gör `,(0,j.jsx)(fi,{size:15})]}),(0,j.jsxs)(`a`,{href:e.writeAReviewUri,target:`_blank`,rel:`noopener noreferrer`,className:`btn btn-primary greviews-btn`,children:[(0,j.jsx)(bi,{size:15}),` Yorum Yaz`]})]})]}),(0,j.jsx)(`div`,{className:`greviews-grid reveal`,children:u.map(e=>{let t=e.text.length>L,n=!!i[e.id],r=t&&!n?`${e.text.slice(0,L).trimEnd()}…`:e.text,a=!!e.avatarUrl&&!o[e.id];return(0,j.jsxs)(`article`,{className:`greview-card`,children:[(0,j.jsxs)(`div`,{className:`greview-card__head`,children:[(0,j.jsxs)(`div`,{className:`greview-card__author`,children:[a?(0,j.jsx)(`img`,{src:e.avatarUrl,alt:e.authorName,className:`greview-card__avatar`,width:42,height:42,loading:`lazy`,decoding:`async`,referrerPolicy:`no-referrer`,onError:()=>s(t=>({...t,[e.id]:!0}))}):(0,j.jsx)(`div`,{className:`greview-card__avatar greview-card__avatar--initials`,"aria-hidden":`true`,children:da(e.authorName)}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`h3`,{className:`greview-card__name`,children:e.authorName}),(0,j.jsx)(`span`,{className:`greview-card__date`,children:ua(e.publishedAt)})]})]}),(0,j.jsx)(fa,{size:18})]}),(0,j.jsx)(`div`,{className:`greviews-stars greview-card__stars`,"aria-label":`5 üzerinden ${e.rating} yıldız`,children:Array.from({length:e.rating}).map((e,t)=>(0,j.jsx)(Ti,{size:14,fill:`#E5A93B`,color:`#E5A93B`,"aria-hidden":`true`},t))}),(0,j.jsxs)(`p`,{className:`greview-card__text`,children:[`“`,r,`”`]}),t&&(0,j.jsx)(`button`,{type:`button`,className:`greview-card__toggle`,onClick:()=>p(e.id),children:n?`Daha az göster`:`Devamını oku`})]},e.id)})}),c>1&&(0,j.jsxs)(`div`,{className:`greviews-controls reveal`,children:[(0,j.jsx)(`button`,{type:`button`,onClick:d,className:`greviews-nav-btn`,"aria-label":`Önceki yorumlar`,children:(0,j.jsx)(si,{size:18})}),(0,j.jsx)(`div`,{className:`greviews-dots`,role:`tablist`,"aria-label":`Yorum sayfaları`,children:Array.from({length:c}).map((e,t)=>(0,j.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":t===l,"aria-label":`Yorum sayfası ${t+1}`,className:`greviews-dot${t===l?` greviews-dot--active`:``}`,onClick:()=>r(t)},t))}),(0,j.jsx)(`button`,{type:`button`,onClick:f,className:`greviews-nav-btn`,"aria-label":`Sonraki yorumlar`,children:(0,j.jsx)(ci,{size:18})})]})]}),(0,j.jsx)(`style`,{children:`
        .greviews-summary {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--space-6);
          background: var(--color-white);
          border: 1px solid var(--color-cream-border);
          border-radius: var(--radius-xl);
          padding: var(--space-6) var(--space-8);
          box-shadow: var(--shadow-sm);
          margin-bottom: var(--space-8);
          flex-wrap: wrap;
        }

        .greviews-summary__left {
          display: flex;
          align-items: center;
          gap: var(--space-5);
        }

        .greviews-summary__brand {
          display: flex;
          align-items: center;
          gap: var(--space-3);
        }

        .greviews-summary__score {
          font-family: var(--font-display);
          font-size: 2.75rem;
          font-weight: 600;
          line-height: 1;
          color: var(--color-text-dark);
        }

        .greviews-stars {
          display: inline-flex;
          align-items: center;
          gap: 3px;
        }

        .greviews-summary__count {
          margin-top: 4px;
          font-size: var(--text-sm);
          color: var(--color-text-mid);
        }

        .greviews-summary__actions {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          flex-wrap: wrap;
        }

        .greviews-btn {
          padding: 0.7rem 1.25rem;
          font-size: var(--text-sm);
        }

        .greviews-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-6);
          align-items: stretch;
        }

        .greview-card {
          background: var(--color-white);
          border: 1px solid var(--color-cream-border);
          border-radius: var(--radius-lg);
          padding: var(--space-6);
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
          box-shadow: var(--shadow-sm);
          transition: transform var(--transition-normal), box-shadow var(--transition-normal);
        }

        .greview-card:hover {
          transform: translateY(-3px);
          box-shadow: var(--shadow-md);
        }

        .greview-card__head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--space-3);
        }

        .greview-card__author {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          min-width: 0;
        }

        .greview-card__avatar {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          object-fit: cover;
          flex-shrink: 0;
          border: 1px solid var(--color-cream-border);
        }

        .greview-card__avatar--initials {
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(103, 130, 107, 0.14);
          color: var(--color-sage-dark);
          font-size: var(--text-sm);
          font-weight: 600;
        }

        .greview-card__name {
          font-family: var(--font-body);
          font-size: var(--text-sm);
          font-weight: 600;
          color: var(--color-text-dark);
          line-height: 1.3;
        }

        .greview-card__date {
          display: block;
          font-size: var(--text-xs);
          color: var(--color-text-light);
        }

        .greview-card__stars {
          margin-top: 2px;
        }

        .greview-card__text {
          font-size: var(--text-sm);
          line-height: 1.7;
          color: var(--color-text-mid);
          flex: 1;
        }

        .greview-card__toggle {
          align-self: flex-start;
          background: none;
          border: none;
          padding: 0;
          color: var(--color-sage-dark);
          font-size: var(--text-xs);
          font-weight: 600;
          cursor: pointer;
          text-decoration: underline;
          text-underline-offset: 3px;
        }

        .greviews-controls {
          margin-top: var(--space-8);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-4);
        }

        .greviews-nav-btn {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1px solid var(--color-cream-border);
          background: var(--color-white);
          color: var(--color-text-dark);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .greviews-nav-btn:hover {
          border-color: var(--color-sage);
          color: var(--color-sage-dark);
          box-shadow: var(--shadow-sm);
        }

        .greviews-dots {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .greviews-dot {
          width: 8px;
          height: 8px;
          border-radius: 999px;
          border: none;
          background: var(--color-cream-border);
          cursor: pointer;
          padding: 0;
          transition: all var(--transition-fast);
        }

        .greviews-dot--active {
          width: 24px;
          background: var(--color-sage-dark);
        }

        @media (max-width: 960px) {
          .greviews-grid {
            grid-template-columns: 1fr;
          }

          .greviews-summary {
            padding: var(--space-5);
          }

          .greviews-summary__actions {
            width: 100%;
          }

          .greviews-summary__actions .greviews-btn {
            flex: 1;
            justify-content: center;
          }
        }
      `})]})},ma=[{title:`Bariatrik & Obezite Cerrahisi Beslenmesi`,desc:`Tüp mide ve obezite cerrahisi sonrası aşamalı beslenme ve uzun dönem takip.`,to:`/beslenme-rehberi/yalova-bariatrik-cerrahi-sonrasi-beslenme/`},{title:`Gebelik & Emzirme Dönemi Beslenmesi`,desc:`Hamilelikte sağlıklı kilo takibi ve emzirme döneminde dengeli anne-çocuk beslenmesi.`,to:`/beslenme-rehberi/yalova-gebelik-ve-emzirme-donemi-beslenme/`},{title:`Sporcu Beslenmesi & Vücut Analizi`,desc:`Kas koruma, performans artışı ve Yalova ofisinde düzenli antropometrik ölçüm.`,to:`/beslenme-rehberi/yalova-sporcu-beslenmesi-ve-vucut-analizi/`},{title:`İnsülin Direnci & Sürdürülebilir Kilo Yönetimi`,desc:`Kan şekeri dengesini destekleyen, yasaksız ve kalıcı kilo verme programları.`,to:`/beslenme-rehberi/yalova-insulin-direnci-ve-surdurulebilir-kilo-yonetimi/`},{title:`Yalova Diyetisyen Seçimi & İlk Görüşme`,desc:`Yalova Merkez ofisimizde ilk değerlendirme, ölçüm ve kişiye özel süreç rehberi.`,to:`/beslenme-rehberi/yalova-diyetisyen-secimi-ve-ilk-gorusme-rehberi/`},{title:`Yeme Davranışı & Mindful Eating`,desc:`Duygusal yeme farkındalığı ve beslenmede beden-zihin bütünlüğü yaklaşımı.`,to:`/beslenme-rehberi/yeme-davranisi-nedir/`}],ha=Ri,ga=[{icon:(0,j.jsx)(wi,{size:24}),title:`Sürdürülebilir Kilo Yönetimi`,desc:`Kısa vadeli değil, uzun vadeli ve sürdürülebilir çözümler.`},{icon:(0,j.jsx)(hi,{size:24}),title:`Sağlıklı Beslenme`,desc:`Yaşam tarzınıza uygun, dengeli ve sağlıklı beslenme planları.`},{icon:(0,j.jsx)(yi,{size:24}),title:`Online Danışmanlık`,desc:`Türkiye'nin her yerinden online görüşme ve takip imkânı.`},{icon:(0,j.jsx)(Ti,{size:24}),title:`Beslenme Alışkanlıklarını Düzenleme`,desc:`Yeme davranışını anlamaya ve dönüştürmeye yönelik bütüncül yaklaşım.`},{icon:(0,j.jsx)(li,{size:24}),title:`Kişiye Özel Programlar`,desc:`Hedeflerinize, yaşamınıza ve ihtiyaçlarınıza özel beslenme planları.`},{icon:(0,j.jsx)(Ci,{size:24}),title:`Yeme Davranışı Danışmanlığı`,desc:`Duygusal yeme, sağlıklı alışkanlıklar ve farkındalık üzerine çalışmalar.`}],_a=oa.slice(0,4),va=()=>{let[e,t]=(0,_.useState)({followers:`1.417`,follows:`1.181`});return(0,_.useEffect)(()=>{let e=new AbortController;return fetch(`https://feeds.behold.so/5tcJsdosJ80J99KIq1dP`,{signal:e.signal}).then(e=>e.ok?e.json():null).then(e=>{e?.followersCount&&e?.followsCount&&t({followers:Number(e.followersCount).toLocaleString(`tr-TR`),follows:Number(e.followsCount).toLocaleString(`tr-TR`)})}).catch(()=>{}),()=>e.abort()},[]),(0,_.useEffect)(()=>{let e=document.querySelectorAll(`.reveal`),t=new IntersectionObserver(e=>e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`visible`),t.unobserve(e.target))}),{threshold:.1});return e.forEach(e=>t.observe(e)),()=>t.disconnect()},[]),(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(Vi,{title:`Yalova Diyetisyen | Diyetisyen Ezgi Onaylı Küp — Beslenme & Sağlıklı Yaşam`,description:`Yalova Merkez'de (Bağlarbaşı, Life 226) yüz yüze beslenme ve diyet danışmanlık ofisi ve Türkiye geneli online diyetisyen hizmeti. Diyetisyen Ezgi Onaylı Küp ile sürdürülebilir kilo yönetimi ve yeme davranışı danışmanlığı.`,path:`/`,keywords:`yalova diyetisyen, yalova merkez diyetisyen, yalova beslenme uzmanı, yalova yüz yüze diyetisyen, yalova kilo verme, diyetisyen ezgi onaylı küp, online diyetisyen, yeme davranışı danışmanlığı`,schemas:[P(),F(),zi(),Bi(ha)]}),(0,j.jsxs)(`section`,{className:`hero`,"aria-label":`Ana başlık bölümü`,children:[(0,j.jsx)(`div`,{className:`hero-top-left-plant`,"aria-hidden":`true`,children:(0,j.jsx)(`img`,{src:Gi,alt:``,width:320,height:320,decoding:`async`,className:`hero-plant-img`})}),(0,j.jsx)(`div`,{className:`hero-bottom-right-sea`,"aria-hidden":`true`,children:(0,j.jsx)(`img`,{src:Ki,alt:``,width:780,height:520,decoding:`async`,className:`hero-sea-img`})}),(0,j.jsx)(`div`,{className:`container hero__inner`,children:(0,j.jsxs)(`div`,{className:`hero__content animate-fade-up`,children:[(0,j.jsxs)(`div`,{className:`hero-centered-brand text-center mb-6`,children:[(0,j.jsx)(`div`,{className:`hero-lemon-icon-mark mb-2`,children:(0,j.jsxs)(`svg`,{width:`24`,height:`24`,viewBox:`0 0 44 44`,fill:`none`,"aria-hidden":`true`,children:[(0,j.jsx)(`path`,{d:`M22 6 C12 6 8 16 8 24 C8 32 15 38 22 38 C29 38 36 32 36 24 C36 16 32 6 22 6Z`,fill:`#E5C564`,opacity:`0.9`}),(0,j.jsx)(`path`,{d:`M22 6 C28 6 32 14 30 22 C28 30 22 36 16 34 C20 30 24 22 22 6Z`,fill:`#F7E9B0`,opacity:`0.8`}),(0,j.jsx)(`path`,{d:`M22 6 C20 2 16 2 14 4 C16 8 18 10 22 6Z`,fill:`#67826B`}),(0,j.jsx)(`path`,{d:`M22 6 C24 3 28 2 30 4 C28 8 26 10 22 6Z`,fill:`#4D6651`})]})}),(0,j.jsx)(`p`,{className:`hero-brand-subtitle`,children:`D İ Y E T İ S Y E N`}),(0,j.jsx)(`h1`,{className:`hero-brand-title`,children:`Ezgi Onaylı Küp`}),(0,j.jsx)(`div`,{className:`hero-brand-divider`,children:(0,j.jsx)(`span`,{className:`dot`})})]}),(0,j.jsx)(`div`,{className:`text-center mb-6`,children:(0,j.jsxs)(`span`,{className:`badge badge-aqua hero__badge mx-auto`,children:[(0,j.jsx)(hi,{size:12}),` YALOVA & TÜRKİYE GENELİ`]})}),(0,j.jsxs)(`h2`,{className:`hero__title text-center`,children:[`Yeme davranışında`,(0,j.jsx)(`br`,{}),(0,j.jsx)(`span`,{className:`hero-title-script`,children:`beden ve zihin`}),(0,j.jsx)(`br`,{}),`bütünlüğü.`]}),(0,j.jsxs)(`p`,{className:`hero__subtitle text-center`,children:[`Yalova'daki ofisimde yüz yüze,`,(0,j.jsx)(`br`,{}),`Türkiye'nin her yerinden online beslenme danışmanlığı.`]}),(0,j.jsxs)(`div`,{className:`hero__ctas justify-center`,children:[(0,j.jsxs)(O,{to:`/online-danismanlik/`,className:`btn btn-primary btn--lg hero-btn-pill`,id:`hero-online-btn`,children:[`Online Danışmanlık`,(0,j.jsx)(ti,{size:18})]}),(0,j.jsx)(O,{to:`/iletisim/`,className:`btn btn-secondary btn--lg hero-btn-pill`,id:`hero-contact-btn`,children:`Benimle İletişime Geç`})]}),(0,j.jsxs)(`div`,{className:`hero-trust-bar`,children:[(0,j.jsxs)(`div`,{className:`hero-trust-column`,children:[(0,j.jsx)(A,{size:22,className:`hero-trust-icon`}),(0,j.jsx)(`span`,{children:`Yalova Ofisi`})]}),(0,j.jsx)(`div`,{className:`hero-trust-divider`}),(0,j.jsxs)(`div`,{className:`hero-trust-column`,children:[(0,j.jsx)(yi,{size:22,className:`hero-trust-icon`}),(0,j.jsx)(`span`,{children:`Online Görüşme`})]}),(0,j.jsx)(`div`,{className:`hero-trust-divider`}),(0,j.jsxs)(`div`,{className:`hero-trust-column`,children:[(0,j.jsx)(hi,{size:22,className:`hero-trust-icon`}),(0,j.jsx)(`span`,{children:`Kişiye Özel Program`})]})]})]})})]}),(0,j.jsx)(`section`,{className:`section bg-white`,"aria-label":`Hizmetler`,children:(0,j.jsxs)(`div`,{className:`container`,children:[(0,j.jsxs)(`div`,{className:`section-header section-header--center reveal`,children:[(0,j.jsx)(`div`,{className:`section-eyebrow`,children:`Sana Nasıl Yardımcı Olabilirim?`}),(0,j.jsxs)(`h2`,{className:`section-title`,children:[`Birlikte `,(0,j.jsx)(`em`,{children:`neler çalışabiliriz`})]}),(0,j.jsx)(`p`,{className:`section-subtitle`,children:`Beslenme danışmanlığını sadece diyet listesi vermek olarak görmüyorum. Beden, zihin ve yaşam tarzını bir bütün olarak değerlendiriyorum.`})]}),(0,j.jsx)(`div`,{className:`services-grid reveal`,children:ga.map((e,t)=>(0,j.jsxs)(`div`,{className:`service-card`,style:{animationDelay:`${t*.08}s`},children:[(0,j.jsx)(`div`,{className:`service-card__icon`,"aria-hidden":`true`,children:e.icon}),(0,j.jsx)(`h3`,{className:`service-card__title`,children:e.title}),(0,j.jsx)(`p`,{className:`service-card__desc`,children:e.desc})]},t))})]})}),(0,j.jsx)(`section`,{className:`section about-section`,"aria-label":`Hakkımda ve beslenme felsefem`,children:(0,j.jsxs)(`div`,{className:`container`,children:[(0,j.jsxs)(`div`,{className:`about-preview`,children:[(0,j.jsx)(`div`,{className:`about-preview__img-col reveal`,children:(0,j.jsxs)(`div`,{className:`about-preview__img-wrapper`,children:[(0,j.jsx)(`img`,{src:Hi,alt:`Yalova Diyetisyen Ezgi Onaylı Küp — Danışmanlık ofisi`,className:`about-preview__img`,width:600,height:800,style:{objectPosition:`center 68%`},loading:`lazy`,decoding:`async`}),(0,j.jsx)(`div`,{className:`about-preview__img-bg-deco`,"aria-hidden":`true`})]})}),(0,j.jsxs)(`div`,{className:`about-preview__content reveal`,children:[(0,j.jsxs)(`div`,{className:`about-preview__header mb-6`,children:[(0,j.jsx)(`div`,{className:`section-eyebrow script-eyebrow mb-1`,children:`Merhaba!`}),(0,j.jsxs)(`h2`,{className:`section-title mb-3`,children:[`Ben Diyetisyen`,(0,j.jsx)(`br`,{}),(0,j.jsx)(`span`,{className:`ezgi-script-title`,children:`Ezgi Onaylı Küp.`})]}),(0,j.jsxs)(`div`,{className:`about-motto-pill mt-3`,children:[(0,j.jsx)(hi,{size:14,color:`var(--color-sage-dark)`}),(0,j.jsx)(`span`,{children:`Yasaklarla değil, farkındalıkla değişim.`})]})]}),(0,j.jsxs)(`div`,{className:`about-preview__body mb-6`,children:[(0,j.jsx)(`p`,{children:`Sağlıklı bir yaşamın, yasaklarla değil farkındalıkla mümkün olduğuna inanıyorum. Sürdürülebilir, dengeli ve besleyici bir yaşam tarzı için buradayım.`}),(0,j.jsx)(`p`,{children:`Bilimsel yaklaşım, gerçekçi planlar ve sana özel destekle; sadece kilo vermeyi değil, kendinle barışık bir yaşamı hedefliyoruz. Birlikte, sana iyi gelen seçimlerle güçlü bir dönüşüm yaratabiliriz.`})]}),(0,j.jsx)(`div`,{className:`poster-quote-box mb-8`,children:(0,j.jsxs)(`p`,{className:`poster-quote-text`,children:[`"Sadece kilo vermek değil, `,(0,j.jsx)(`em`,{children:`kendinle barışmak.`}),`"`]})}),(0,j.jsx)(`div`,{className:`about-preview__actions pt-2`,children:(0,j.jsxs)(O,{to:`/hakkimda/`,className:`btn btn-sage btn--lg`,id:`about-preview-btn`,children:[`Hakkımda Daha Fazla`,(0,j.jsx)(ti,{size:16})]})})]})]}),(0,j.jsx)(`div`,{className:`poster-features-grid reveal mt-16`,children:[{icon:(0,j.jsx)(hi,{size:22}),title:`KİŞİYE ÖZEL BESLENME PLANI`,desc:`Sana ve yaşam tarzına özel besleyici beslenme planı`},{icon:(0,j.jsx)(ui,{size:22}),title:`DÜZENLİ TAKİP VE DESTEK`,desc:`Haftalık seanslar ve kesintisiz iletişim desteği`},{icon:(0,j.jsx)(Ei,{size:22}),title:`BİLİMSEL VE SÜRDÜRÜLEBİLİR`,desc:`Kanıta dayalı, kalıcı sonuç hedefleyen yaklaşım`},{icon:(0,j.jsx)(wi,{size:22}),title:`SAĞLIKLI YAŞAM`,desc:`Bedeni ve zihni dengeye kavuşturan bütüncül yaşam`}].map((e,t)=>(0,j.jsxs)(`div`,{className:`poster-feature-card`,children:[(0,j.jsx)(`div`,{className:`poster-feature-icon`,children:e.icon}),(0,j.jsx)(`h4`,{className:`poster-feature-title`,children:e.title}),(0,j.jsx)(`p`,{className:`poster-feature-desc`,children:e.desc})]},t))})]})}),(0,j.jsx)(`section`,{className:`section bg-cream-dark`,"aria-label":`Danışmanlık seçenekleri`,children:(0,j.jsxs)(`div`,{className:`container`,children:[(0,j.jsxs)(`div`,{className:`section-header section-header--center reveal`,children:[(0,j.jsx)(`div`,{className:`section-eyebrow`,children:`Nasıl Çalışabiliriz?`}),(0,j.jsxs)(`h2`,{className:`section-title`,children:[`İki farklı `,(0,j.jsx)(`em`,{children:`danışmanlık seçeneği`})]})]}),(0,j.jsxs)(`div`,{className:`consulting-grid reveal`,children:[(0,j.jsxs)(`div`,{className:`consulting-card`,children:[(0,j.jsx)(`div`,{className:`consulting-card__icon`,children:(0,j.jsx)(A,{size:28})}),(0,j.jsx)(`div`,{className:`consulting-card__img`,children:(0,j.jsx)(`img`,{src:Hi,alt:`Yüz yüze beslenme danışmanlığı — Yalova danışmanlık ofisi`,width:600,height:440,style:{objectPosition:`center 72%`},loading:`lazy`,decoding:`async`})}),(0,j.jsxs)(`div`,{className:`consulting-card__body`,children:[(0,j.jsx)(`span`,{className:`badge badge-sage`,children:`Yalova Ofisi`}),(0,j.jsx)(`h3`,{children:`Yüz Yüze Danışmanlık`}),(0,j.jsx)(`ul`,{className:`checklist`,children:[`Kapsamlı kişisel değerlendirme`,`Ölçüm ve analiz`,`Kişiye özel beslenme programı`,`Düzenli takip ve motivasyon`].map(e=>(0,j.jsxs)(`li`,{className:`checklist-item`,children:[(0,j.jsx)(`div`,{className:`checklist-icon`,children:(0,j.jsx)(li,{size:12,color:`var(--color-sage)`})}),e]},e))}),(0,j.jsxs)(O,{to:`/danismanlik/`,className:`btn btn-sage`,id:`face-to-face-btn`,children:[`Detaylı Bilgi `,(0,j.jsx)(ti,{size:15})]})]})]}),(0,j.jsxs)(`div`,{className:`consulting-card consulting-card--aqua`,children:[(0,j.jsx)(`div`,{className:`consulting-card__icon`,children:(0,j.jsx)(yi,{size:28})}),(0,j.jsx)(`div`,{className:`consulting-card__img`,children:(0,j.jsx)(`img`,{src:Ui,alt:`Online diyetisyen danışmanlığı — görüntülü beslenme görüşmesi`,width:600,height:440,loading:`lazy`,decoding:`async`})}),(0,j.jsxs)(`div`,{className:`consulting-card__body`,children:[(0,j.jsx)(`span`,{className:`badge badge-aqua`,children:`Türkiye'nin Her Yerinden`}),(0,j.jsx)(`h3`,{children:`Online Danışmanlık`}),(0,j.jsx)(`ul`,{className:`checklist`,children:[`Online görüşme`,`Kişiye özel beslenme programı`,`Düzenli takip ve değerlendirme`,`Sürekli iletişim desteği`].map(e=>(0,j.jsxs)(`li`,{className:`checklist-item`,children:[(0,j.jsx)(`div`,{className:`checklist-icon`,children:(0,j.jsx)(li,{size:12,color:`var(--color-aqua)`})}),e]},e))}),(0,j.jsxs)(O,{to:`/online-danismanlik/`,className:`btn btn-primary`,id:`online-consulting-btn`,children:[`Detaylı Bilgi `,(0,j.jsx)(ti,{size:15})]})]})]})]})]})}),(0,j.jsx)(`section`,{className:`section bg-white`,"aria-label":`Program seçeneklerimiz`,children:(0,j.jsxs)(`div`,{className:`container`,children:[(0,j.jsxs)(`div`,{className:`section-header section-header--center reveal`,children:[(0,j.jsx)(`div`,{className:`section-eyebrow`,children:`Beslenme Paketleri`}),(0,j.jsxs)(`h2`,{className:`section-title`,children:[`Program `,(0,j.jsx)(`em`,{children:`Seçeneklerimiz`})]}),(0,j.jsx)(`p`,{className:`section-subtitle`,children:`Hedeflerinize ve yaşam temponuza en uygun süreyi seçerek hemen danışmanlığa başlayabilirsiniz.`})]}),(0,j.jsx)(`div`,{className:`program-options-grid reveal`,children:[{duration:`1 AYLIK PROGRAM`,sessions:`4 SEANS`,popular:!1},{duration:`2 AYLIK PROGRAM`,sessions:`8 SEANS`,popular:!0},{duration:`3 AYLIK PROGRAM`,sessions:`12 SEANS`,popular:!1}].map((e,t)=>(0,j.jsxs)(`div`,{className:`program-card ${e.popular?`program-card--popular`:``}`,children:[e.popular&&(0,j.jsx)(`span`,{className:`program-card__badge-popular`,children:`En Çok Tercih Edilen`}),(0,j.jsx)(`div`,{className:`program-card__duration`,children:e.duration}),(0,j.jsxs)(`div`,{className:`program-card__sessions-badge`,children:[(0,j.jsx)(ai,{size:18}),(0,j.jsx)(`span`,{children:e.sessions})]}),(0,j.jsx)(`div`,{className:`program-card__divider`}),(0,j.jsxs)(`a`,{href:`https://wa.me/905542090903`,target:`_blank`,rel:`noopener noreferrer`,className:`btn w-full justify-center ${e.popular?`btn-primary`:`btn-secondary`}`,id:`program-btn-${t+1}`,children:[`Bilgi Al & Başla `,(0,j.jsx)(ti,{size:16})]})]},t))}),(0,j.jsx)(`div`,{className:`program-options-footer text-center reveal mt-8`,children:(0,j.jsxs)(`div`,{className:`program-footer-pill`,children:[(0,j.jsx)(hi,{size:16,color:`var(--color-sage-dark)`}),(0,j.jsx)(`span`,{children:`Tüm programlarımızda haftalık düzenli seanslar ile takip, motivasyon ve kalıcı sonuç hedeflenir.`})]})})]})}),(0,j.jsx)(pa,{}),(0,j.jsx)(`section`,{className:`section bg-white`,"aria-label":`Beslenme Rehberi son yazılar`,children:(0,j.jsxs)(`div`,{className:`container`,children:[(0,j.jsxs)(`div`,{className:`section-header section-header--center reveal`,children:[(0,j.jsx)(`div`,{className:`section-eyebrow`,children:`Beslenme Rehberi`}),(0,j.jsxs)(`h2`,{className:`section-title`,children:[`Güncel `,(0,j.jsx)(`em`,{children:`içerikler`})]}),(0,j.jsx)(`p`,{className:`section-subtitle`,children:`Bilimsel temelli yazılar, beslenme rehberleri ve pratik öneriler.`})]}),(0,j.jsx)(`div`,{className:`blog-preview-grid reveal`,children:_a.map(e=>(0,j.jsxs)(`article`,{className:`blog-card`,children:[(0,j.jsx)(O,{to:`/beslenme-rehberi/${e.slug}/`,className:`blog-card__img-link`,"aria-label":e.title,children:(0,j.jsx)(`div`,{className:`blog-card__img`,children:(0,j.jsx)(`img`,{src:e.image,alt:e.imageAlt,width:400,height:260,loading:`lazy`,decoding:`async`})})}),(0,j.jsxs)(`div`,{className:`blog-card__body`,children:[(0,j.jsx)(`span`,{className:`badge badge-sage`,children:e.category}),(0,j.jsx)(`h3`,{className:`blog-card__title`,children:(0,j.jsx)(O,{to:`/beslenme-rehberi/${e.slug}/`,children:e.title})}),(0,j.jsxs)(`p`,{className:`blog-card__excerpt`,children:[e.excerpt.substring(0,100),`…`]}),(0,j.jsxs)(`div`,{className:`blog-card__footer`,children:[(0,j.jsxs)(`span`,{className:`blog-card__read-time`,children:[e.readTime,` dk okuma`]}),(0,j.jsxs)(O,{to:`/beslenme-rehberi/${e.slug}/`,className:`blog-card__cta`,children:[`Devamını Oku `,(0,j.jsx)(ti,{size:13})]})]})]})]},e.id))}),(0,j.jsx)(`div`,{className:`text-center mt-12 reveal`,children:(0,j.jsxs)(O,{to:`/beslenme-rehberi/`,className:`btn btn-ghost btn--lg`,id:`all-posts-btn`,children:[`Tüm Yazıları Gör `,(0,j.jsx)(ti,{size:16})]})})]})}),(0,j.jsx)(`section`,{className:`section bg-cream-dark`,"aria-label":`Instagram Topluluğumuz`,children:(0,j.jsxs)(`div`,{className:`container`,children:[(0,j.jsxs)(`div`,{className:`section-header section-header--center reveal`,children:[(0,j.jsx)(`div`,{className:`section-eyebrow`,children:`Sosyal Medya`}),(0,j.jsxs)(`h2`,{className:`section-title`,children:[`Instagram'da `,(0,j.jsx)(`em`,{children:`Buluşalım`})]}),(0,j.jsx)(`p`,{className:`section-subtitle`,children:`Günlük beslenme ipuçları, yeme davranışı farkındalıkları ve sağlıklı yaşam içeriklerim için beni Instagram'da takip edebilirsiniz.`})]}),(0,j.jsxs)(`div`,{className:`insta-native-app-card reveal`,children:[(0,j.jsxs)(`div`,{className:`insta-header-row`,children:[(0,j.jsx)(`div`,{className:`insta-avatar-col`,children:(0,j.jsx)(`div`,{className:`insta-story-ring`,children:(0,j.jsx)(`img`,{src:Wi,alt:`Yalova Diyetisyen Ezgi Onaylı Küp`,className:`insta-profile-photo`,width:88,height:88,loading:`lazy`,decoding:`async`})})}),(0,j.jsxs)(`div`,{className:`insta-counts-col`,children:[(0,j.jsxs)(`div`,{className:`insta-stat flex-col`,children:[(0,j.jsx)(`span`,{className:`stat-num`,children:e.followers}),(0,j.jsx)(`span`,{className:`stat-label`,children:`takipçi`})]}),(0,j.jsxs)(`div`,{className:`insta-stat flex-col`,children:[(0,j.jsx)(`span`,{className:`stat-num`,children:e.follows}),(0,j.jsx)(`span`,{className:`stat-label`,children:`takip`})]})]})]}),(0,j.jsxs)(`div`,{className:`insta-bio-block`,children:[(0,j.jsxs)(`div`,{className:`insta-name-line`,children:[(0,j.jsx)(`h3`,{className:`insta-real-name`,children:`Diyetisyen Ezgi Onaylı Küp`}),(0,j.jsx)(`span`,{className:`insta-badge-check`,children:`✓`})]}),(0,j.jsx)(`span`,{className:`insta-handle-sub`,children:`@diyetisyenezgionayli · Sağlık & Beslenme`}),(0,j.jsxs)(`p`,{className:`insta-bio-text`,children:[`🌿 Yeme davranışında beden ve zihin bütünlüğü.`,(0,j.jsx)(`br`,{}),`📍 Yalova Ofisi & Online Danışmanlık`,(0,j.jsx)(`br`,{}),`🌱 Sürdürülebilir kilo yönetimi ve beslenme farkındalığı.`]}),(0,j.jsx)(`a`,{href:`https://www.instagram.com/diyetisyenezgionayli/`,target:`_blank`,rel:`noopener noreferrer`,className:`insta-bio-url`,children:`instagram.com/diyetisyenezgionayli/`})]}),(0,j.jsxs)(`div`,{className:`insta-actions-bar`,children:[(0,j.jsx)(`a`,{href:`https://www.instagram.com/diyetisyenezgionayli/`,target:`_blank`,rel:`noopener noreferrer`,className:`insta-btn insta-btn-primary`,children:`Takip Et`}),(0,j.jsx)(`a`,{href:`https://www.instagram.com/diyetisyenezgionayli/`,target:`_blank`,rel:`noopener noreferrer`,className:`insta-btn insta-btn-secondary`,children:`Mesaj Gönder`})]}),(0,j.jsx)(`div`,{className:`insta-tab-strip`,children:(0,j.jsxs)(`div`,{className:`insta-tab active`,children:[(0,j.jsxs)(`svg`,{width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,children:[(0,j.jsx)(`rect`,{x:`3`,y:`3`,width:`7`,height:`7`}),(0,j.jsx)(`rect`,{x:`14`,y:`3`,width:`7`,height:`7`}),(0,j.jsx)(`rect`,{x:`14`,y:`14`,width:`7`,height:`7`}),(0,j.jsx)(`rect`,{x:`3`,y:`14`,width:`7`,height:`7`})]}),(0,j.jsx)(`span`,{children:`GÖNDERİLER`})]})}),(0,j.jsx)(`div`,{className:`behold-widget-wrapper`,children:(0,j.jsx)(`figure`,{className:`behold-container`,children:(0,j.jsx)(`behold-widget`,{"feed-id":`5tcJsdosJ80J99KIq1dP`})})})]})]})}),(0,j.jsx)(`section`,{className:`section academy-teaser`,"aria-label":`Ezgi Onaylı Küp Akademi`,children:(0,j.jsx)(`div`,{className:`container`,children:(0,j.jsx)(`div`,{className:`academy-teaser__inner reveal`,children:(0,j.jsxs)(`div`,{className:`academy-teaser__content`,children:[(0,j.jsx)(`span`,{className:`badge badge-lemon`,children:`Yakında`}),(0,j.jsxs)(`h2`,{className:`section-title`,style:{color:`white`},children:[`Ezgi Onaylı Küp `,(0,j.jsx)(`em`,{style:{color:`var(--color-lemon)`},children:`Akademi`})]}),(0,j.jsx)(`p`,{style:{color:`rgba(250,247,242,0.75)`,fontSize:`var(--text-lg)`,lineHeight:1.7,marginBottom:`var(--space-6)`},children:`E-kitaplar, beslenme rehberleri, video eğitimler ve çok daha fazlası yakında burada olacak.`}),(0,j.jsx)(`div`,{className:`academy-teaser__features`,children:[{icon:(0,j.jsx)(ri,{size:18}),text:`E-Kitaplar & Rehberler`},{icon:(0,j.jsx)(Oi,{size:18}),text:`Video Eğitimler`},{icon:(0,j.jsx)(Di,{size:18}),text:`Grup Çalışmaları`}].map(e=>(0,j.jsxs)(`div`,{className:`academy-feature`,children:[e.icon,(0,j.jsx)(`span`,{children:e.text})]},e.text))}),(0,j.jsxs)(O,{to:`/akademi/`,className:`btn btn--lg academy-teaser__btn`,id:`academy-teaser-btn`,children:[`Akademiye Göz At `,(0,j.jsx)(ti,{size:18})]})]})})})}),(0,j.jsx)(`section`,{className:`section bg-white`,"aria-label":`Sık Sorulan Sorular`,children:(0,j.jsxs)(`div`,{className:`container faq-container`,children:[(0,j.jsxs)(`div`,{className:`section-header section-header--center reveal`,children:[(0,j.jsx)(`div`,{className:`section-eyebrow`,children:`Yalova Ofisi & Online Danışmanlık`}),(0,j.jsxs)(`h2`,{className:`section-title`,children:[`Sık Sorulan `,(0,j.jsx)(`em`,{children:`Sorular`})]}),(0,j.jsx)(`p`,{className:`section-subtitle`,children:`Yalova Merkez ofisimizde yüz yüze beslenme danışmanlığı ve online diyetisyen süreci hakkında en çok merak edilenler.`})]}),(0,j.jsx)(`div`,{className:`faq-list reveal`,children:ha.map((e,t)=>(0,j.jsxs)(`details`,{className:`faq-item`,open:t===0,children:[(0,j.jsxs)(`summary`,{className:`faq-item__question`,children:[(0,j.jsx)(`span`,{children:e.question}),(0,j.jsx)(oi,{size:18,className:`faq-item__chevron`,"aria-hidden":`true`})]}),(0,j.jsx)(`p`,{className:`faq-item__answer`,children:e.answer})]},t))})]})}),(0,j.jsx)(`section`,{className:`section bg-cream-dark yalova-local-section`,"aria-label":`Yalova Beslenme ve Diyet Danışmanlık Ofisi ve Çalışma Alanları`,children:(0,j.jsx)(`div`,{className:`container`,children:(0,j.jsxs)(`div`,{className:`yalova-local-grid reveal`,children:[(0,j.jsxs)(`div`,{className:`yalova-local-info`,children:[(0,j.jsx)(`div`,{className:`section-eyebrow`,children:`Yalova Beslenme & Diyet Ofisi`}),(0,j.jsxs)(`h2`,{className:`section-title`,children:[`Yalova Merkez'de `,(0,j.jsx)(`em`,{children:`Yüz Yüze`}),` Beslenme Danışmanlığı`]}),(0,j.jsxs)(`p`,{className:`yalova-local-desc`,children:[`İstanbul Gelişim Üniversitesi Beslenme ve Diyetetik mezunu, hastane ve klinik deneyimine sahip `,(0,j.jsx)(`strong`,{children:`Diyetisyen Ezgi Onaylı Küp`}),` olarak;`,(0,j.jsx)(`strong`,{children:` Yalova Merkez Bağlarbaşı Mahallesi (Life 226)`}),` ofisimde yüz yüze, Türkiye'nin her yerinden ise görüntülü online beslenme danışmanlığı sunuyorum.`]}),(0,j.jsxs)(`div`,{className:`yalova-address-card`,children:[(0,j.jsx)(A,{size:18,className:`yalova-address-icon`,"aria-hidden":`true`}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`strong`,{children:`Yalova Merkez Danışmanlık Ofisi (Life 226)`}),(0,j.jsxs)(`p`,{children:[M.address.streetAddress,`, `,M.address.postalCode,` Yalova`]})]})]}),(0,j.jsx)(`div`,{className:`yalova-districts`,"aria-label":`Hizmet verilen Yalova ilçeleri`,children:M.areaServed.map(e=>(0,j.jsx)(`span`,{className:`yalova-district-pill`,children:e},e))}),(0,j.jsxs)(`div`,{className:`yalova-local-actions`,children:[(0,j.jsxs)(`a`,{href:M.mapsUrl,target:`_blank`,rel:`noopener noreferrer`,className:`btn btn-secondary`,children:[(0,j.jsx)(A,{size:15}),` Haritada Yol Tarifi`]}),(0,j.jsxs)(O,{to:`/danismanlik/`,className:`btn btn-sage`,children:[`Yüz Yüze Danışmanlık `,(0,j.jsx)(ti,{size:15})]})]})]}),(0,j.jsxs)(`div`,{className:`yalova-specialties-col`,children:[(0,j.jsx)(`h3`,{className:`yalova-specialties-title`,children:`Yalova'da Çalışma Alanlarımız & Rehberler`}),(0,j.jsx)(`div`,{className:`yalova-specialties-list`,children:ma.map(e=>(0,j.jsxs)(O,{to:e.to,className:`yalova-specialty-card`,children:[(0,j.jsxs)(`div`,{className:`yalova-specialty-card__content`,children:[(0,j.jsx)(`strong`,{children:e.title}),(0,j.jsx)(`span`,{children:e.desc})]}),(0,j.jsx)(ti,{size:16,className:`yalova-specialty-card__arrow`,"aria-hidden":`true`})]},e.to))})]})]})})}),(0,j.jsx)(`section`,{className:`section--sm`,"aria-label":`İletişim çağrısı`,children:(0,j.jsx)(`div`,{className:`container`,children:(0,j.jsxs)(`div`,{className:`contact-cta reveal`,children:[(0,j.jsx)(`div`,{children:(0,j.jsxs)(`h2`,{className:`contact-cta__title`,children:[`Benimle iletişime geç,`,(0,j.jsx)(`br`,{}),(0,j.jsx)(`em`,{children:`sağlıklı ve mutlu bir sen'e ilk adımı at.`})]})}),(0,j.jsxs)(`div`,{className:`contact-cta__actions`,children:[(0,j.jsx)(`a`,{href:`https://wa.me/905542090903`,target:`_blank`,rel:`noopener noreferrer`,className:`btn btn-primary btn--lg`,id:`whatsapp-cta-btn`,children:`WhatsApp ile Yaz`}),(0,j.jsx)(O,{to:`/iletisim/`,className:`btn btn-secondary btn--lg`,id:`contact-cta-btn`,children:`Randevu Talebi`})]})]})})}),(0,j.jsx)(`style`,{children:`
        /* ── HERO ── */
        .hero {
          min-height: 100vh;
          padding-top: calc(var(--navbar-height) + var(--space-4));
          padding-bottom: var(--space-12);
          display: flex;
          align-items: center;
          position: relative;
          overflow: hidden;
          background: #F9F5EF;
        }

        /* Top-Left Olive Branch Overlay - Stays fixed over scrolled navbar */
        .hero-top-left-plant {
          position: fixed;
          top: 0;
          left: 0;
          width: 320px;
          height: 320px;
          pointer-events: none;
          z-index: 1001;
          overflow: hidden;
        }

        .hero-plant-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: left top;
          mix-blend-mode: multiply;
          opacity: 0.85;
          filter: contrast(1.05) brightness(1.02);
          mask-image: radial-gradient(ellipse 85% 85% at 0% 0%, rgba(0,0,0,1) 20%, rgba(0,0,0,0.6) 55%, rgba(0,0,0,0) 90%);
          -webkit-mask-image: radial-gradient(ellipse 85% 85% at 0% 0%, rgba(0,0,0,1) 20%, rgba(0,0,0,0.6) 55%, rgba(0,0,0,0) 90%);
        }

       .hero-bottom-right-sea {
          position: absolute;
          right: 0;
          top: 42%;
          bottom: 0;
          width: 52vw;
          max-width: 780px;
          pointer-events: none;
          z-index: 1;
          overflow: hidden;
        }

        .hero-sea-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: right center;
          opacity: 0.72;
          filter: contrast(1.03) saturate(1.08);
          /* Soft edge fade */
          mask-image: linear-gradient(to left, rgba(0,0,0,0.9) 40%, rgba(0,0,0,0) 95%),
                      linear-gradient(to top, rgba(0,0,0,0.95) 40%, rgba(0,0,0,0) 95%);
          mask-composite: intersect;
          -webkit-mask-image: linear-gradient(to left, rgba(0,0,0,0.9) 40%, rgba(0,0,0,0) 95%),
                              linear-gradient(to top, rgba(0,0,0,0.95) 40%, rgba(0,0,0,0) 95%);
          -webkit-mask-composite: source-in;
        }

        .hero__inner {
          position: relative;
          z-index: 3;
        }

        .hero__inner {
          max-width: 760px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .hero__content {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .hero-lemon-icon-mark {
          display: flex;
          justify-content: center;
          align-items: center;
          margin: 0 auto;
        }

        .hero-lemon-img {
          width: 34px;
          height: 34px;
          object-fit: contain;
          display: block;
          margin: 0 auto;
        }

        .hero-brand-logo {
          height: 48px;
          width: auto;
          object-fit: contain;
        }

        .hero-brand-subtitle {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          font-family: var(--font-body);
          font-size: 0.7rem;
          letter-spacing: 0.34em;
          color: var(--color-sage-dark);
          font-weight: 600;
          margin-bottom: 6px;
        }

        .hero-brand-subtitle::before,
        .hero-brand-subtitle::after {
          content: '';
          width: 22px;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--color-sage-light));
        }

        .hero-brand-subtitle::after {
          background: linear-gradient(90deg, var(--color-sage-light), transparent);
        }

        .hero-brand-title {
          font-family: var(--font-display);
          font-size: clamp(2.35rem, 5.8vw, 3.65rem);
          color: var(--color-text-dark);
          line-height: 1.08;
          font-weight: 600;
          letter-spacing: 0.03em;
          -webkit-font-smoothing: antialiased;
        }

        .hero-brand-divider {
          width: 96px;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--color-sage-light), transparent);
          margin: var(--space-4) auto 0;
          position: relative;
        }

        .hero-brand-divider .dot {
          position: absolute;
          width: 7px;
          height: 7px;
          background: var(--color-lemon);
          border: 1px solid var(--color-sage-dark);
          border-radius: 1px;
          top: -3px;
          left: 50%;
          transform: translateX(-50%) rotate(45deg);
        }

        .hero__badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 16px;
          border-radius: 30px;
          font-size: var(--text-xs);
          letter-spacing: 0.08em;
          background: rgba(139, 175, 136, 0.15);
          color: #4A6E47;
          font-weight: 600;
        }

        .hero__title {
          font-family: var(--font-display);
          font-size: var(--text-5xl);
          font-weight: 500;
          line-height: 1.18;
          color: #243428;
          letter-spacing: -0.01em;
          margin-bottom: var(--space-4);
        }

        .hero-title-script {
          font-family: var(--font-display);
          font-size: 1.04em;
          color: var(--color-sage-dark);
          font-style: italic;
          font-weight: 500;
        }

        .hero__subtitle {
          font-size: var(--text-lg);
          color: #6B7B71;
          line-height: 1.6;
          margin-bottom: var(--space-8);
          max-width: 520px;
        }

        .hero__ctas {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
          width: 100%;
          max-width: 340px;
          margin-bottom: var(--space-10);
        }

        .hero-btn-pill {
          border-radius: 30px !important;
          padding: 14px 28px !important;
          justify-content: center;
          font-weight: 500 !important;
          font-size: var(--text-base) !important;
        }

        .btn-primary.hero-btn-pill {
          background: #5E7A5A !important;
          border-color: #5E7A5A !important;
          color: white !important;
        }

        .btn-secondary.hero-btn-pill {
          background: transparent !important;
          border: 1px solid #7E987A !important;
          color: #2D3E35 !important;
        }

        /* Bottom 3 Trust Columns */
        .hero-trust-bar {
          display: grid;
          grid-template-columns: 1fr auto 1fr auto 1fr;
          align-items: center;
          width: 100%;
          max-width: 560px;
          padding-top: var(--space-6);
          border-top: 1px solid rgba(0, 0, 0, 0.06);
        }

        .hero-trust-column {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          font-size: var(--text-xs);
          color: #5A6D61;
          font-weight: 500;
        }

        .hero-trust-icon {
          color: #6B8B67;
        }

        .hero-trust-divider {
          width: 1px;
          height: 36px;
          background: rgba(0, 0, 0, 0.08);
        }

        /* Bottom Keywords Bar */
        .hero-bottom-keywords {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-4);
          font-size: 11px;
          letter-spacing: 0.15em;
          color: #8A9B90;
          font-weight: 600;
          margin-top: var(--space-8);
        }

        .hero-bottom-keywords .bullet {
          font-size: 8px;
          opacity: 0.5;
        }

        .hero__title em {
          font-style: italic;
          color: var(--color-aqua-dark);
        }

        .hero__subtitle {
          font-size: var(--text-xl);
          color: var(--color-text-mid);
          line-height: 1.65;
          margin-bottom: var(--space-8);
        }

        .hero__ctas {
          display: flex;
          gap: var(--space-4);
          flex-wrap: wrap;
          margin-bottom: var(--space-8);
        }

        .hero__trust {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          font-size: var(--text-sm);
          color: var(--color-text-light);
          flex-wrap: wrap;
        }

        .trust-item {
          display: flex;
          align-items: center;
          gap: var(--space-1);
        }

        .trust-divider { opacity: 0.4; }

        .hero__visual {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .hero__img-wrapper {
          position: relative;
          border-radius: var(--radius-xl);
          overflow: visible;
        }

        .hero__img {
          width: 100%;
          max-width: 520px;
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-xl);
          object-fit: cover;
          aspect-ratio: 4/3;
        }

        .hero__img-card {
          position: absolute;
          background: white;
          border-radius: var(--radius-md);
          padding: var(--space-3) var(--space-4);
          box-shadow: var(--shadow-lg);
          display: flex;
          align-items: center;
          gap: var(--space-3);
          font-size: var(--text-sm);
          border: 1px solid var(--color-cream-border);
          animation: float 4s ease-in-out infinite;
        }

        .hero__img-card--1 {
          bottom: -16px;
          left: -24px;
          animation-delay: 0s;
        }

        .hero__img-card--2 {
          top: -16px;
          right: -24px;
          animation-delay: 2s;
        }

        .hero__img-card .card-icon {
          color: var(--color-aqua);
        }

        .hero__img-card div {
          display: flex;
          flex-direction: column;
          line-height: 1.3;
        }

        .hero__img-card strong {
          font-weight: 600;
          color: var(--color-text-dark);
          font-size: var(--text-sm);
        }

        .hero__img-card span {
          color: var(--color-text-light);
          font-size: var(--text-xs);
        }

        .hero__lemon {
          position: absolute;
          font-size: 2.5rem;
          opacity: 0.25;
          bottom: 80px;
          left: 40px;
          animation: float 5s ease-in-out infinite;
          pointer-events: none;
        }

        .hero__lemon--2 {
          font-size: 2rem;
          bottom: auto;
          left: auto;
          top: 120px;
          right: 20%;
          animation-delay: 2.5s;
        }

        /* ── SERVICES ── */
        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-5);
        }

        .service-card {
          padding: var(--space-6);
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-cream-border);
          background: var(--color-cream);
          transition: all var(--transition-normal);
          cursor: default;
        }

        .service-card:hover {
          border-color: var(--color-aqua-light);
          box-shadow: var(--shadow-md);
          transform: translateY(-3px);
        }

        .service-card__icon {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-md);
          background: rgba(91,191,181,0.12);
          color: var(--color-aqua-dark);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: var(--space-4);
        }

        .service-card__title {
          font-family: var(--font-display);
          font-size: var(--text-xl);
          font-weight: 500;
          color: var(--color-text-dark);
          margin-bottom: var(--space-2);
        }

        .service-card__desc {
          font-size: var(--text-sm);
          color: var(--color-text-mid);
          line-height: 1.65;
        }

        /* ── ABOUT PREVIEW (MERHABA SECTION) ── */
        .about-section {
          padding-top: var(--space-16);
          padding-bottom: var(--space-16);
        }

        .about-preview {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: var(--space-16);
          align-items: center;
        }

        .about-preview__img-wrapper {
          position: relative;
          z-index: 1;
        }

        .about-preview__img {
          width: 100%;
          max-height: 480px;
          border-radius: var(--radius-xl);
          box-shadow: 0 20px 48px rgba(44, 62, 53, 0.12);
          object-fit: cover;
          display: block;
          position: relative;
          z-index: 2;
        }

        .about-preview__img-bg-deco {
          position: absolute;
          top: 16px;
          left: -16px;
          right: 16px;
          bottom: -16px;
          background: rgba(229, 197, 100, 0.22);
          border-radius: var(--radius-xl);
          z-index: 1;
        }

        .about-preview__content {
          display: flex;
          flex-direction: column;
        }

        .about-motto-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: linear-gradient(135deg, rgba(229, 197, 100, 0.3), rgba(247, 233, 176, 0.4));
          border: 1px solid rgba(229, 197, 100, 0.5);
          padding: 6px 14px;
          border-radius: var(--radius-full);
          font-size: var(--text-xs);
          font-weight: 600;
          color: var(--color-sage-dark);
          letter-spacing: 0.02em;
          width: fit-content;
        }

        .about-preview__body p {
          font-size: 1.05rem;
          color: var(--color-text-mid);
          line-height: 1.8;
          margin-bottom: var(--space-4);
        }

        .about-preview__body p:last-child {
          margin-bottom: 0;
        }

        /* Poster elements */
        .poster-quote-box {
          background: linear-gradient(135deg, rgba(229,197,100,0.16), rgba(103,130,107,0.08));
          border-left: 4px solid var(--color-sage-dark);
          padding: var(--space-5) var(--space-6);
          border-radius: 0 var(--radius-lg) var(--radius-lg) 0;
          margin-top: var(--space-6);
          margin-bottom: var(--space-6);
        }

        .poster-quote-text {
          font-family: var(--font-display);
          font-size: var(--text-xl);
          color: var(--color-text-dark);
          font-weight: 500;
          line-height: 1.4;
          margin: 0;
        }

        .poster-quote-text em {
          font-family: var(--font-display);
          font-size: 1.1em;
          color: var(--color-sage-dark);
          font-style: italic;
          font-weight: 600;
          margin-left: 4px;
        }

        .about-preview__actions {
          margin-top: var(--space-4);
        }

        .poster-features-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-5);
        }

        .poster-feature-card {
          background: var(--color-white);
          border: 1px solid var(--color-cream-border);
          border-radius: var(--radius-lg);
          padding: var(--space-5);
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-3);
          box-shadow: var(--shadow-sm);
          transition: transform var(--transition-fast), box-shadow var(--transition-fast);
        }

        .poster-feature-card:hover {
          transform: translateY(-3px);
          box-shadow: var(--shadow-md);
        }

        .poster-feature-icon {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          background: rgba(103, 130, 107, 0.1);
          color: var(--color-sage-dark);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .poster-feature-title {
          font-size: var(--text-xs);
          font-weight: 700;
          letter-spacing: 0.05em;
          color: var(--color-text-dark);
          line-height: 1.35;
        }

        .poster-feature-desc {
          font-size: var(--text-xs);
          color: var(--color-text-mid);
          line-height: 1.5;
        }

        /* ── PROGRAM OPTIONS PACKAGES ── */
        .program-options-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-8);
          max-width: 1040px;
          margin: 0 auto;
          align-items: stretch;
        }

        .program-card {
          background: var(--color-white);
          border: 1.5px solid var(--color-cream-border);
          border-radius: var(--radius-xl);
          padding: var(--space-8) var(--space-6);
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          position: relative;
          transition: transform var(--transition-normal), box-shadow var(--transition-normal);
        }

        .program-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
        }

        .program-card--popular {
          border-color: var(--color-sage);
          background: linear-gradient(180deg, #FFFFFF 0%, rgba(240, 246, 243, 0.6) 100%);
          box-shadow: 0 10px 30px rgba(103, 130, 107, 0.12);
        }

        .program-card__badge-popular {
          position: absolute;
          top: -14px;
          background: var(--color-sage-dark);
          color: white;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 4px 14px;
          border-radius: var(--radius-full);
        }

        .program-card__duration {
          font-family: var(--font-display);
          font-size: var(--text-xl);
          font-weight: 700;
          color: var(--color-text-dark);
          letter-spacing: 0.04em;
          margin-bottom: var(--space-4);
          margin-top: var(--space-2);
        }

        .program-card__sessions-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(103, 130, 107, 0.1);
          color: var(--color-sage-dark);
          font-weight: 700;
          font-size: var(--text-base);
          padding: var(--space-3) var(--space-6);
          border-radius: var(--radius-lg);
          margin-bottom: var(--space-4);
        }

        .program-card__divider {
          width: 60px;
          height: 1px;
          background: var(--color-cream-border);
          margin: var(--space-2) auto var(--space-4);
        }

        .program-card__price {
          font-family: var(--font-body);
          font-size: var(--text-3xl);
          font-weight: 800;
          color: var(--color-text-dark);
          margin-bottom: var(--space-6);
          letter-spacing: -0.02em;
        }

        .program-footer-pill {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: var(--color-cream-dark);
          border: 1px solid var(--color-cream-border);
          padding: var(--space-4) var(--space-6);
          border-radius: var(--radius-full);
          font-size: var(--text-sm);
          color: var(--color-text-mid);
          font-weight: 500;
          max-width: 720px;
        }

        /* ── CONSULTING ── */
        .consulting-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-8);
        }

        .consulting-card {
          background: var(--color-white);
          border-radius: var(--radius-xl);
          border: 1px solid var(--color-cream-border);
          overflow: hidden;
          transition: all var(--transition-normal);
          display: flex;
          flex-direction: column;
        }

        .consulting-card:hover {
          box-shadow: var(--shadow-xl);
          transform: translateY(-4px);
        }

        .consulting-card__icon {
          position: absolute;
          top: var(--space-4);
          right: var(--space-4);
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: rgba(255,255,255,0.9);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-sage);
        }

        .consulting-card--aqua .consulting-card__icon {
          color: var(--color-aqua);
        }

        .consulting-card__img {
          position: relative;
          height: 220px;
          overflow: hidden;
        }

        .consulting-card__img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform var(--transition-slow);
        }

        .consulting-card:hover .consulting-card__img img {
          transform: scale(1.04);
        }

        .consulting-card__body {
          padding: var(--space-6);
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
          flex: 1;
        }

        .consulting-card__body h3 {
          font-family: var(--font-display);
          font-size: var(--text-2xl);
          font-weight: 500;
        }

        /* ── BLOG ── */
        .blog-preview-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-5);
        }

        .blog-card {
          background: var(--color-cream);
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-cream-border);
          overflow: hidden;
          transition: all var(--transition-normal);
          display: flex;
          flex-direction: column;
        }

        .blog-card:hover {
          box-shadow: var(--shadow-md);
          transform: translateY(-3px);
        }

        .blog-card__img {
          height: 160px;
          overflow: hidden;
        }

        .blog-card__img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform var(--transition-slow);
        }

        .blog-card:hover .blog-card__img img {
          transform: scale(1.05);
        }

        .blog-card__body {
          padding: var(--space-4);
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
          flex: 1;
        }

        .blog-card__title {
          font-family: var(--font-display);
          font-size: var(--text-lg);
          font-weight: 500;
          line-height: 1.35;
        }

        .blog-card__title a {
          color: var(--color-text-dark);
          transition: color var(--transition-fast);
        }

        .blog-card__title a:hover { color: var(--color-aqua-dark); }

        .blog-card__excerpt {
          font-size: var(--text-sm);
          color: var(--color-text-mid);
          line-height: 1.6;
          flex: 1;
        }

        .blog-card__footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: var(--space-3);
          padding-top: var(--space-3);
          border-top: 1px solid var(--color-cream-border);
        }

        .blog-card__read-time {
          font-size: var(--text-xs);
          color: var(--color-text-light);
        }

        .blog-card__cta {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: var(--text-xs);
          font-weight: 500;
          color: var(--color-aqua-dark);
          transition: gap var(--transition-fast);
        }

        .blog-card__cta:hover { gap: 8px; }

        /* ── ACADEMY TEASER ── */
        .academy-teaser {
          background: linear-gradient(135deg, var(--color-text-dark) 0%, #1A2B24 100%);
          margin-top: 0;
        }

        .academy-teaser__inner {
          padding: var(--space-16) 0;
          display: flex;
          align-items: center;
        }

        .academy-teaser__content {
          max-width: 640px;
        }

        .academy-teaser__content .badge-lemon {
          margin-bottom: var(--space-5);
        }

        .academy-teaser__features {
          display: flex;
          gap: var(--space-6);
          flex-wrap: wrap;
          margin-bottom: var(--space-8);
        }

        .academy-feature {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          color: rgba(250,247,242,0.65);
          font-size: var(--text-sm);
        }

        .academy-feature svg { color: var(--color-aqua); }

        .academy-teaser__btn {
          background: rgba(91,191,181,0.15);
          color: var(--color-aqua-light);
          border: 1.5px solid rgba(91,191,181,0.3);
        }

        .academy-teaser__btn:hover {
          background: var(--color-aqua);
          color: white;
          border-color: var(--color-aqua);
          transform: translateY(-2px);
        }

        /* ── CONTACT CTA ── */
        .contact-cta {
          background: linear-gradient(135deg, rgba(91,191,181,0.08), rgba(139,175,136,0.08));
          border: 1px solid var(--color-cream-border);
          border-radius: var(--radius-xl);
          padding: var(--space-12);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--space-8);
          flex-wrap: wrap;
        }

        .contact-cta__title {
          font-family: var(--font-display);
          font-size: var(--text-3xl);
          font-weight: 400;
          color: var(--color-text-dark);
          line-height: 1.3;
        }

        .contact-cta__title em {
          font-style: italic;
          color: var(--color-aqua-dark);
        }

        .contact-cta__actions {
          display: flex;
          gap: var(--space-3);
          flex-shrink: 0;
          flex-wrap: wrap;
        }

        /* ── AUTHENTIC INSTAGRAM NATIVE APP UI ── */
        .insta-native-app-card {
          max-width: 620px;
          margin: 0 auto;
          background: #FFFFFF;
          border-radius: var(--radius-xl);
          border: 1px solid rgba(0, 0, 0, 0.08);
          padding: 24px;
          box-shadow: 0 12px 36px rgba(0, 0, 0, 0.06);
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .insta-header-row {
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .insta-avatar-col {
          flex-shrink: 0;
        }

        .insta-story-ring {
          padding: 3px;
          background: linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888);
          border-radius: 50%;
        }

        .insta-profile-photo {
          width: 82px;
          height: 82px;
          border-radius: 50%;
          object-fit: cover;
          display: block;
          border: 3px solid #FFFFFF;
        }

        .insta-counts-col {
          display: flex;
          align-items: center;
          justify-content: space-around;
          flex: 1;
        }

        .insta-stat {
          display: flex;
          flex-direction: column;
          align-items: center;
          line-height: 1.25;
        }

        .stat-num {
          font-family: var(--font-body);
          font-size: var(--text-lg);
          font-weight: 700;
          color: #262626;
        }

        .stat-label {
          font-size: 13px;
          color: #737373;
          font-weight: 400;
        }

        .insta-bio-block {
          display: flex;
          flex-direction: column;
          gap: 4px;
          font-size: 14px;
          color: #262626;
          line-height: 1.5;
        }

        .insta-name-line {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .insta-real-name {
          font-family: var(--font-body);
          font-size: 15px;
          font-weight: 600;
          color: #000000;
        }

        .insta-badge-check {
          background: #0095F6;
          color: #FFFFFF;
          width: 15px;
          height: 15px;
          border-radius: 50%;
          font-size: 10px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
        }

        .insta-handle-sub {
          font-size: 13px;
          color: #737373;
          font-weight: 400;
          margin-bottom: 4px;
        }

        .insta-bio-text {
          font-size: 14px;
          color: #262626;
        }

        .insta-bio-url {
          color: #00376B;
          font-weight: 600;
          font-size: 13px;
        }

        .insta-actions-bar {
          display: flex;
          gap: 10px;
          margin-top: 4px;
        }

        .insta-btn {
          flex: 1;
          height: 36px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          font-weight: 600;
          transition: background 0.15s ease;
        }

        .insta-btn-primary {
          background: #0095F6;
          color: #FFFFFF;
        }

        .insta-btn-primary:hover {
          background: #1877F2;
        }

        .insta-btn-secondary {
          background: #EFEFEF;
          color: #000000;
        }

        .insta-btn-secondary:hover {
          background: #DBDBDB;
        }

        .insta-tab-strip {
          display: flex;
          align-items: center;
          justify-content: center;
          border-top: 1px solid #DBDBDB;
          margin-top: 8px;
          padding-top: 10px;
        }

        .insta-tab {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.1em;
          color: #000000;
          border-top: 1px solid #000000;
          margin-top: -11px;
          padding-top: 10px;
        }

        .behold-widget-wrapper {
          width: 100%;
          overflow: hidden;
          margin-top: 4px;
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 1024px) {
          .insta-feed-grid { grid-template-columns: repeat(2, 1fr); }
          .blog-preview-grid { grid-template-columns: repeat(2, 1fr); }
          .services-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 900px) {
          .hero__inner { grid-template-columns: 1fr; text-align: center; }
          .hero__ctas { justify-content: center; }
          .hero__trust { justify-content: center; }
          .hero__visual { display: none; }
          .hero__title { font-size: var(--text-5xl); }
          .about-preview { grid-template-columns: 1fr; gap: var(--space-8); text-align: center; }
          .about-preview__img-col { max-width: 380px; margin: 0 auto; }
          .about-preview__img-bg-deco { left: -8px; bottom: -8px; }
          .poster-quote-box {
            border-left: none;
            border-top: 3px solid var(--color-sage-dark);
            border-radius: var(--radius-lg);
            padding: var(--space-4);
          }
          .about-preview__actions {
            display: flex;
            justify-content: center;
          }
          .consulting-grid { grid-template-columns: 1fr; }
          .poster-features-grid { grid-template-columns: repeat(2, 1fr); }
          .program-options-grid { grid-template-columns: 1fr; max-width: 440px; }
        }

        @media (max-width: 640px) {
          .hero-brand-title {
            font-size: clamp(2rem, 8.2vw, 2.75rem);
            font-weight: 600;
            letter-spacing: 0.02em;
          }
          .hero__title { font-size: var(--text-4xl); }
          .blog-preview-grid { grid-template-columns: 1fr; }
          .services-grid { grid-template-columns: 1fr; }
          .poster-features-grid { grid-template-columns: 1fr; }
          
          /* Contact CTA mobile responsiveness */
          .contact-cta { 
            padding: var(--space-6); 
            text-align: center; 
            flex-direction: column;
            align-items: center;
          }
          .contact-cta__actions { 
            justify-content: center; 
            width: 100%;
            flex-direction: column;
          }
          .contact-cta__actions .btn { width: 100%; }
          .contact-cta__title { font-size: var(--text-xl); }
          
          /* Native Insta App Card Mobile Fixes */
          .insta-native-app-card {
            padding: 16px;
            border-radius: 16px;
          }
          .insta-header-row {
            gap: 16px;
          }
          .insta-profile-photo {
            width: 72px;
            height: 72px;
          }
          .stat-num { font-size: 15px; }
          .stat-label { font-size: 11px; }
          .insta-actions-bar {
            gap: 8px;
          }
          .insta-btn {
            font-size: 13px;
            height: 34px;
          }
          .academy-teaser__features { justify-content: center; }
        }

        /* ── FAQ SECTION ── */
        .faq-container {
          max-width: 820px;
        }

        .faq-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }

        .faq-item {
          background: var(--color-cream);
          border: 1px solid var(--color-cream-border);
          border-radius: var(--radius-lg);
          padding: var(--space-5) var(--space-6);
          transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
        }

        .faq-item[open] {
          border-color: var(--color-sage-light);
          box-shadow: var(--shadow-sm);
        }

        .faq-item__question {
          list-style: none;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--space-4);
          cursor: pointer;
          font-family: var(--font-display);
          font-size: var(--text-xl);
          font-weight: 600;
          color: var(--color-text-dark);
          line-height: 1.35;
        }

        .faq-item__question::-webkit-details-marker {
          display: none;
        }

        .faq-item__chevron {
          flex-shrink: 0;
          color: var(--color-sage-dark);
          transition: transform var(--transition-normal);
        }

        .faq-item[open] .faq-item__chevron {
          transform: rotate(180deg);
        }

        .faq-item__answer {
          margin-top: var(--space-3);
          padding-top: var(--space-3);
          border-top: 1px solid var(--color-cream-border);
          color: var(--color-text-mid);
          font-size: var(--text-base);
          line-height: 1.7;
        }

        /* ── YALOVA LOCAL SEO SECTION ── */
        .yalova-local-grid {
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: var(--space-10);
          align-items: start;
        }

        .yalova-local-desc {
          color: var(--color-text-mid);
          font-size: var(--text-base);
          line-height: 1.75;
          margin: var(--space-4) 0 var(--space-6);
        }

        .yalova-address-card {
          display: flex;
          align-items: flex-start;
          gap: var(--space-3);
          background: var(--color-white);
          border: 1px solid var(--color-cream-border);
          border-radius: var(--radius-lg);
          padding: var(--space-4) var(--space-5);
          margin-bottom: var(--space-5);
        }

        .yalova-address-icon {
          color: var(--color-sage-dark);
          flex-shrink: 0;
          margin-top: 3px;
        }

        .yalova-address-card strong {
          display: block;
          font-size: var(--text-sm);
          color: var(--color-text-dark);
          margin-bottom: 2px;
        }

        .yalova-address-card p {
          margin: 0;
          font-size: var(--text-sm);
          color: var(--color-text-mid);
          line-height: 1.5;
        }

        .yalova-districts {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-2);
          margin-bottom: var(--space-6);
        }

        .yalova-district-pill {
          display: inline-block;
          padding: 5px 12px;
          border-radius: var(--radius-full);
          background: rgba(103, 130, 107, 0.1);
          border: 1px solid rgba(103, 130, 107, 0.22);
          color: var(--color-sage-dark);
          font-size: var(--text-xs);
          font-weight: 500;
        }

        .yalova-local-actions {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-3);
        }

        .yalova-specialties-title {
          font-family: var(--font-display);
          font-size: var(--text-2xl);
          font-weight: 600;
          color: var(--color-text-dark);
          margin-bottom: var(--space-4);
        }

        .yalova-specialties-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }

        .yalova-specialty-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--space-4);
          background: var(--color-white);
          border: 1px solid var(--color-cream-border);
          border-radius: var(--radius-lg);
          padding: var(--space-4) var(--space-5);
          transition: border-color var(--transition-fast), transform var(--transition-fast), box-shadow var(--transition-fast);
        }

        .yalova-specialty-card:hover {
          border-color: var(--color-sage);
          transform: translateX(4px);
          box-shadow: var(--shadow-sm);
        }

        .yalova-specialty-card__content strong {
          display: block;
          font-size: var(--text-sm);
          font-weight: 600;
          color: var(--color-text-dark);
          margin-bottom: 2px;
        }

        .yalova-specialty-card__content span {
          display: block;
          font-size: var(--text-xs);
          color: var(--color-text-mid);
          line-height: 1.5;
        }

        .yalova-specialty-card__arrow {
          color: var(--color-sage-dark);
          flex-shrink: 0;
        }

        @media (max-width: 900px) {
          .yalova-local-grid {
            grid-template-columns: 1fr;
            gap: var(--space-8);
          }
        }
      `})]})},ya=[{year:`2015–2019`,title:`Beslenme ve Diyetetik Lisans`,institution:`İstanbul Gelişim Üniversitesi`,desc:`Sağlık Bilimleri Fakültesi Beslenme ve Diyetetik bölümünden Temmuz 2019'da mezun oldu.`},{year:`2018–2019`,title:`Klinik & Bariatrik Staj Deneyimleri`,institution:`Özel Avicenna Hastanesi · Özel Medifit Kliniği · İstanbul Bariatrics (Acıbadem Fulya)`,desc:`Lisans eğitimi süresince klinik beslenme, obezite ve bariatrik cerrahi beslenmesi alanlarında uygulamalı hastane ve klinik stajlarını tamamladı.`}],ba=[{year:`2020–2021`,title:`Diyetisyen`,institution:`FullFit Sağlıklı Yaşam ve Spor Merkezi`,desc:`Sporcu beslenmesi, vücut kompozisyonu takibi ve sağlıklı yaşam danışmanlığı alanlarında görev aldı.`},{year:`2021`,title:`Hastane & Bariatrik Cerrahi Diyetisyeni`,institution:`Yalova Özel Atakent Hastanesi`,desc:`Hekim tanısı ve yönlendirmesi doğrultusunda hastalıklarda tıbbi beslenme desteği, obezite ve bariatrik cerrahi beslenmesi, gebelik ve emzirme dönemi beslenmesi, anne-çocuk ve adölesan beslenmesi ile kurumsal beslenme alanlarında çalıştı.`},{year:`Halen`,title:`Kurucu Diyetisyen`,institution:`Diyetisyen Ezgi Onaylı Küp Beslenme ve Diyet Danışmanlık Ofisi — Yalova Merkez (Life 226)`,desc:`Yalova'da yüz yüze ve Türkiye'nin her yerinden online beslenme danışmanlığı; sürdürülebilir kilo yönetimi ve yeme davranışı odaklı bütüncül beslenme hizmetleri sunuyor.`}],xa=[{icon:(0,j.jsx)(wi,{size:22}),title:`Bütüncül Yaklaşım`,desc:`Beslenmeyi sadece yiyecek seçimleri olarak değil; duygular, alışkanlıklar, yaşam tarzı ve beden-zihin bütünlüğü çerçevesinde ele alıyorum.`},{icon:(0,j.jsx)(pi,{size:22}),title:`Bilimsel Temel`,desc:`Her önerim güncel bilimsel literatüre dayanır. Kanıt temelli beslenme yaklaşımı, çalışmamın temelini oluşturur.`},{icon:(0,j.jsx)(ii,{size:22}),title:`Kişiye Özellik`,desc:`Genel kalıplar yerine, her danışanın kendine özgü ihtiyaçlarını, hedeflerini ve yaşam koşullarını dikkate alarak plan oluştururum.`}],Sa=()=>((0,_.useEffect)(()=>{let e=document.querySelectorAll(`.reveal`),t=new IntersectionObserver(e=>e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`visible`),t.unobserve(e.target))}),{threshold:.1});return e.forEach(e=>t.observe(e)),()=>t.disconnect()},[]),(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(Vi,{title:`Hakkımda | Yalova Diyetisyen Ezgi Onaylı Küp`,description:`İstanbul Gelişim Üniversitesi Beslenme ve Diyetetik mezunu Yalova Diyetisyen Ezgi Onaylı Küp: hastane, bariatrik cerrahi, sporcu beslenmesi ve Yalova danışmanlık ofisi deneyimi.`,path:`/hakkimda`,type:`profile`,keywords:`diyetisyen ezgi onaylı küp, yalova diyetisyen kimdir, istanbul gelişim üniversitesi beslenme ve diyetetik, yalova bariatrik cerrahi diyetisyeni, yeme davranışı diyetisyeni`,schemas:[F(),I([{name:`Ana Sayfa`,path:`/`},{name:`Hakkımda`,path:`/hakkimda`}])]}),(0,j.jsxs)(`header`,{className:`page-header`,children:[(0,j.jsxs)(`div`,{className:`container`,children:[(0,j.jsx)(`p`,{className:`page-header__eyebrow animate-fade-up`,children:`Hakkımda`}),(0,j.jsxs)(`h1`,{className:`page-header__title animate-fade-up animate-fade-up-delay-1`,children:[`Diyetisyen`,(0,j.jsx)(`br`,{}),(0,j.jsx)(`span`,{className:`ezgi-script-title`,children:`Ezgi Onaylı Küp`})]}),(0,j.jsx)(`p`,{className:`page-header__subtitle animate-fade-up animate-fade-up-delay-2`,children:`Yasaklarla değil, farkındalıkla değişim. Sürdürülebilir, dengeli ve besleyici bir yaşam tarzı.`})]}),(0,j.jsx)(`div`,{className:`page-header-leaf page-header-leaf--1`,"aria-hidden":`true`,children:`🌿`}),(0,j.jsx)(`div`,{className:`page-header-leaf page-header-leaf--2`,"aria-hidden":`true`,children:`🍋`})]}),(0,j.jsx)(`section`,{className:`section bg-white`,children:(0,j.jsxs)(`div`,{className:`container about-intro`,children:[(0,j.jsxs)(`div`,{className:`about-intro__img reveal`,children:[(0,j.jsx)(`img`,{src:Hi,alt:`Diyetisyen Ezgi Onaylı Küp — Yalova Danışmanlık Ofisi`,className:`about-intro__img-el`,width:600,height:800,style:{objectPosition:`center 68%`},loading:`lazy`,decoding:`async`}),(0,j.jsx)(`div`,{className:`about-intro__img-deco`,"aria-hidden":`true`})]}),(0,j.jsxs)(`div`,{className:`about-intro__text reveal`,children:[(0,j.jsx)(`div`,{className:`section-eyebrow script-eyebrow`,children:`Merhaba!`}),(0,j.jsxs)(`h2`,{className:`section-title`,children:[`Ben `,(0,j.jsx)(`span`,{className:`ezgi-script-title`,children:`Ezgi Onaylı Küp.`})]}),(0,j.jsx)(`p`,{children:`Sağlıklı bir yaşamın, yasaklarla değil farkındalıkla mümkün olduğuna inanıyorum.`}),(0,j.jsx)(`p`,{style:{marginTop:`var(--space-3)`},children:`Sürdürülebilir, dengeli ve besleyici bir yaşam tarzı için buradayım.`}),(0,j.jsx)(`p`,{style:{marginTop:`var(--space-3)`},children:`Bilimsel yaklaşım, gerçekçi planlar ve sana özel destekle; sadece kilo vermeyi değil, kendinle barışık bir yaşamı hedefliyoruz.`}),(0,j.jsx)(`p`,{style:{marginTop:`var(--space-3)`},children:`Birlikte, sana iyi gelen seçimlerle güçlü bir dönüşüm yaratabiliriz.`}),(0,j.jsx)(`p`,{style:{marginTop:`var(--space-4)`},children:`Yalova'daki ofisimde yüz yüze çalışıyorum; aynı zamanda Türkiye'nin her yerinden danışanlara online görüşme imkânı sunuyorum.`}),(0,j.jsxs)(`div`,{style:{display:`flex`,gap:`var(--space-3)`,marginTop:`var(--space-8)`,flexWrap:`wrap`},children:[(0,j.jsxs)(O,{to:`/danismanlik/`,className:`btn btn-primary`,children:[`Danışmanlık Hizmetleri `,(0,j.jsx)(ti,{size:16})]}),(0,j.jsx)(O,{to:`/iletisim/`,className:`btn btn-secondary`,children:`İletişime Geç`})]})]})]})}),(0,j.jsx)(`section`,{className:`section bg-cream-dark`,children:(0,j.jsxs)(`div`,{className:`container`,children:[(0,j.jsxs)(`div`,{className:`section-header section-header--center reveal`,children:[(0,j.jsx)(`div`,{className:`section-eyebrow`,children:`Çalışma Yaklaşımım`}),(0,j.jsxs)(`h2`,{className:`section-title`,children:[`Temel `,(0,j.jsx)(`em`,{children:`değerlerim`})]})]}),(0,j.jsx)(`div`,{className:`values-grid reveal`,children:xa.map((e,t)=>(0,j.jsxs)(`div`,{className:`value-card`,children:[(0,j.jsx)(`div`,{className:`value-card__icon`,"aria-hidden":`true`,children:e.icon}),(0,j.jsx)(`h3`,{className:`value-card__title`,children:e.title}),(0,j.jsx)(`p`,{className:`value-card__desc`,children:e.desc})]},t))})]})}),(0,j.jsx)(`section`,{className:`section bg-white`,children:(0,j.jsx)(`div`,{className:`container`,children:(0,j.jsxs)(`div`,{className:`about-timeline-grid`,children:[(0,j.jsxs)(`div`,{className:`reveal`,children:[(0,j.jsx)(`div`,{className:`section-eyebrow`,children:`Eğitim`}),(0,j.jsxs)(`h2`,{className:`section-title`,style:{fontSize:`var(--text-3xl)`},children:[`Akademik `,(0,j.jsx)(`em`,{children:`geçmiş`})]}),(0,j.jsx)(`div`,{className:`timeline`,style:{marginTop:`var(--space-8)`},children:ya.map((e,t)=>(0,j.jsxs)(`div`,{className:`timeline-item`,children:[(0,j.jsx)(`div`,{className:`timeline-dot`,children:(0,j.jsx)(pi,{size:14})}),(0,j.jsxs)(`div`,{className:`timeline-content`,children:[(0,j.jsx)(`span`,{className:`timeline-year`,children:e.year}),(0,j.jsx)(`h3`,{className:`timeline-title`,children:e.title}),(0,j.jsx)(`p`,{className:`timeline-institution`,children:e.institution}),(0,j.jsx)(`p`,{className:`timeline-desc`,children:e.desc})]})]},t))})]}),(0,j.jsxs)(`div`,{className:`reveal`,children:[(0,j.jsx)(`div`,{className:`section-eyebrow`,children:`Deneyim`}),(0,j.jsxs)(`h2`,{className:`section-title`,style:{fontSize:`var(--text-3xl)`},children:[`Mesleki `,(0,j.jsx)(`em`,{children:`geçmiş`})]}),(0,j.jsx)(`div`,{className:`timeline`,style:{marginTop:`var(--space-8)`},children:ba.map((e,t)=>(0,j.jsxs)(`div`,{className:`timeline-item`,children:[(0,j.jsx)(`div`,{className:`timeline-dot`,children:(0,j.jsx)(ii,{size:14})}),(0,j.jsxs)(`div`,{className:`timeline-content`,children:[(0,j.jsx)(`span`,{className:`timeline-year`,children:e.year}),(0,j.jsx)(`h3`,{className:`timeline-title`,children:e.title}),(0,j.jsx)(`p`,{className:`timeline-institution`,children:e.institution}),(0,j.jsx)(`p`,{className:`timeline-desc`,children:e.desc})]})]},t))})]})]})})}),(0,j.jsx)(`section`,{className:`section--sm bg-aqua-light`,children:(0,j.jsx)(`div`,{className:`container`,children:(0,j.jsx)(`div`,{className:`mevzuat-note reveal`,children:(0,j.jsxs)(`p`,{children:[(0,j.jsx)(`strong`,{children:`Önemli Bilgi:`}),` Bu web sitesi, Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik kapsamında hazırlanmıştır. Sitedeki tüm içerikler genel bilgilendirme amaçlıdır ve bireysel tıbbi tavsiye, tanı veya tedavi niteliği taşımaz. Kişiye özel değerlendirme için hekiminize ve diyetisyeninize başvurabilirsiniz.`]})})})}),(0,j.jsx)(`style`,{children:`
        .page-header {
          position: relative;
          overflow: hidden;
        }

        .page-header-leaf {
          position: absolute;
          font-size: 4rem;
          opacity: 0.1;
          pointer-events: none;
          animation: float 5s ease-in-out infinite;
        }

        .page-header-leaf--1 { top: 20px; right: 10%; animation-delay: 0s; }
        .page-header-leaf--2 { bottom: 20px; right: 20%; animation-delay: 2.5s; }

        .about-intro {
          display: grid;
          grid-template-columns: 1fr 1.3fr;
          gap: var(--space-16);
          align-items: center;
        }

        .about-intro__img {
          position: relative;
        }

        .about-intro__img-el {
          width: 100%;
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-xl);
          object-fit: cover;
          aspect-ratio: 3/4;
          max-height: 540px;
        }

        .about-intro__img-deco {
          position: absolute;
          inset: -12px;
          border: 2px solid rgba(91,191,181,0.2);
          border-radius: calc(var(--radius-xl) + 8px);
          pointer-events: none;
        }

        .about-intro__text p {
          font-size: var(--text-lg);
          color: var(--color-text-mid);
          line-height: 1.75;
        }

        .values-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-6);
        }

        .value-card {
          background: var(--color-white);
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-cream-border);
          padding: var(--space-8);
          transition: all var(--transition-normal);
        }

        .value-card:hover {
          box-shadow: var(--shadow-md);
          transform: translateY(-3px);
          border-color: var(--color-aqua-light);
        }

        .value-card__icon {
          width: 52px;
          height: 52px;
          border-radius: var(--radius-md);
          background: rgba(91,191,181,0.1);
          color: var(--color-aqua-dark);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: var(--space-5);
        }

        .value-card__title {
          font-family: var(--font-display);
          font-size: var(--text-xl);
          font-weight: 500;
          margin-bottom: var(--space-3);
        }

        .value-card__desc {
          font-size: var(--text-sm);
          color: var(--color-text-mid);
          line-height: 1.7;
        }

        .about-timeline-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-16);
        }

        .timeline {
          display: flex;
          flex-direction: column;
          gap: var(--space-6);
        }

        .timeline-item {
          display: flex;
          gap: var(--space-5);
          position: relative;
        }

        .timeline-item::before {
          content: '';
          position: absolute;
          left: 19px;
          top: 40px;
          bottom: -24px;
          width: 1px;
          background: linear-gradient(to bottom, var(--color-aqua-light), transparent);
        }

        .timeline-item:last-child::before { display: none; }

        .timeline-dot {
          flex-shrink: 0;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(91,191,181,0.12);
          border: 2px solid var(--color-aqua-light);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-aqua-dark);
          margin-top: 2px;
        }

        .timeline-content { flex: 1; }

        .timeline-year {
          font-size: var(--text-xs);
          font-weight: 600;
          letter-spacing: 0.08em;
          color: var(--color-aqua-dark);
          text-transform: uppercase;
          display: block;
          margin-bottom: var(--space-1);
        }

        .timeline-title {
          font-family: var(--font-display);
          font-size: var(--text-xl);
          font-weight: 500;
          margin-bottom: var(--space-1);
        }

        .timeline-institution {
          font-size: var(--text-sm);
          font-weight: 500;
          color: var(--color-sage-dark);
          margin-bottom: var(--space-2);
        }

        .timeline-desc {
          font-size: var(--text-sm);
          color: var(--color-text-mid);
          line-height: 1.65;
        }

        .mevzuat-note {
          background: rgba(91,191,181,0.1);
          border: 1px solid rgba(91,191,181,0.25);
          border-radius: var(--radius-md);
          padding: var(--space-4) var(--space-6);
          font-size: var(--text-sm);
          color: var(--color-text-mid);
          line-height: 1.7;
        }

        @media (max-width: 900px) {
          .about-intro { grid-template-columns: 1fr; }
          .about-intro__img { max-width: 380px; margin: 0 auto; }
          .values-grid { grid-template-columns: 1fr; }
          .about-timeline-grid { grid-template-columns: 1fr; gap: var(--space-12); }
        }
      `})]})),Ca=[`Kapsamlı kişisel değerlendirme görüşmesi`,`Antropometrik ölçüm ve analiz`,`Kişiye özel beslenme planı hazırlanması`,`Yeme davranışı değerlendirmesi`,`Düzenli takip görüşmeleri`,`Süreç içi motivasyon ve destek`],wa=[`Video platformu üzerinden görüşme`,`Kişiye özel beslenme planı`,`Dijital form ile ayrıntılı başvuru`,`E-posta ve mesajlaşma ile düzenli takip`,`Esnek randevu imkânı`,`Türkiye'nin her yerinden erişim`],Ta=[{step:`01`,title:`İlk Başvuru`,desc:`İletişim formu veya WhatsApp üzerinden bilgi talebi oluşturursunuz.`},{step:`02`,title:`Ön Görüşme`,desc:`Kısa bir görüşme ile ihtiyaçlarınız ve sürece uygunluk değerlendirilir.`},{step:`03`,title:`Ayrıntılı Değerlendirme`,desc:`Beslenme alışkanlıklarınız, yaşam tarzınız ve hedefleriniz detaylıca ele alınır.`},{step:`04`,title:`Kişiye Özel Program`,desc:`Size özel beslenme planı ve yol haritası hazırlanır.`},{step:`05`,title:`Takip ve Destek`,desc:`Düzenli takip görüşmeleri ve ihtiyaç halinde güncelleme yapılır.`}],Ea=()=>((0,_.useEffect)(()=>{let e=document.querySelectorAll(`.reveal`),t=new IntersectionObserver(e=>e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`visible`),t.unobserve(e.target))}),{threshold:.1});return e.forEach(e=>t.observe(e)),()=>t.disconnect()},[]),(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(Vi,{title:`Yalova Yüz Yüze & Online Diyetisyen Danışmanlığı | Dyt. Ezgi Onaylı Küp`,description:`Yalova Merkez danışmanlık ofisinde yüz yüze diyetisyen görüşmeleri (antropometrik ölçüm, kişiye özel beslenme programı) ve Türkiye genelinde online beslenme danışmanlığı.`,path:`/danismanlik`,keywords:`yalova yüz yüze diyetisyen, yalova diyetisyen danışmanlık, yalova kilo yönetimi, kişiye özel beslenme programı yalova, online diyetisyen`,schemas:[{"@context":`https://schema.org`,"@type":`Service`,name:`Yalova Yüz Yüze ve Online Beslenme Danışmanlığı`,serviceType:`Beslenme ve Diyetisyen Danışmanlığı`,provider:{"@id":`${M.siteUrl}/#clinic`},areaServed:[`Yalova`,`Çiftlikköy`,`Çınarcık`,`Altınova`,`Termal`,`Türkiye`],description:`Yalova Merkez'de yüz yüze ölçüm ve değerlendirme ile Türkiye genelinde görüntülü online beslenme danışmanlığı.`},I([{name:`Ana Sayfa`,path:`/`},{name:`Danışmanlık`,path:`/danismanlik`}])]}),(0,j.jsx)(`header`,{className:`page-header`,children:(0,j.jsxs)(`div`,{className:`container`,children:[(0,j.jsx)(`p`,{className:`page-header__eyebrow animate-fade-up`,children:`Danışmanlık`}),(0,j.jsxs)(`h1`,{className:`page-header__title animate-fade-up animate-fade-up-delay-1`,children:[`Yüz Yüze & `,(0,j.jsx)(`span`,{style:{color:`var(--color-aqua-dark)`,fontStyle:`italic`},children:`Online`}),(0,j.jsx)(`br`,{}),`Danışmanlık`]}),(0,j.jsx)(`p`,{className:`page-header__subtitle animate-fade-up animate-fade-up-delay-2`,children:`Yalova'daki danışmanlık ofisinde ya da Türkiye'nin herhangi bir şehrinden — seçim sizin.`})]})}),(0,j.jsx)(`section`,{className:`section bg-white`,id:`yuz-yuze`,"aria-label":`Yüz yüze danışmanlık`,children:(0,j.jsxs)(`div`,{className:`container consulting-split`,children:[(0,j.jsx)(`div`,{className:`reveal`,children:(0,j.jsx)(`img`,{src:Hi,alt:`Yüz yüze danışmanlık — Yalova danışmanlık ofisi`,className:`consulting-img`,width:600,height:450,style:{objectPosition:`center 72%`},loading:`lazy`,decoding:`async`})}),(0,j.jsxs)(`div`,{className:`reveal`,children:[(0,j.jsxs)(`span`,{className:`badge badge-sage`,children:[(0,j.jsx)(A,{size:11}),` Yalova Ofisi`]}),(0,j.jsxs)(`h2`,{className:`section-title`,style:{marginTop:`var(--space-3)`},children:[`Yüz Yüze`,(0,j.jsx)(`br`,{}),(0,j.jsx)(`em`,{children:`Danışmanlık`})]}),(0,j.jsx)(`p`,{className:`consulting-desc`,children:`Yalova'daki danışmanlık ofisimde gerçekleştirilen yüz yüze seanslarda, sizinle doğrudan, kişisel ve derinlemesine bir değerlendirme süreci yürütüyorum.`}),(0,j.jsx)(`ul`,{className:`feature-list`,children:Ca.map(e=>(0,j.jsxs)(`li`,{children:[(0,j.jsx)(li,{size:16,color:`var(--color-sage)`}),e]},e))}),(0,j.jsx)(`div`,{style:{display:`flex`,gap:`var(--space-3)`,marginTop:`var(--space-8)`,flexWrap:`wrap`},children:(0,j.jsxs)(O,{to:`/iletisim/`,className:`btn btn-sage btn--lg`,id:`face-consult-apply-btn`,children:[`Bilgi Al / Başvur `,(0,j.jsx)(ti,{size:16})]})}),(0,j.jsx)(`p`,{className:`consulting-note`,children:`* Bu sayfadaki bilgiler genel bilgilendirme amaçlıdır. Kişiye özel değerlendirme için lütfen iletişime geçin.`})]})]})}),(0,j.jsx)(`section`,{className:`section bg-cream-dark`,id:`online`,"aria-label":`Online danışmanlık`,children:(0,j.jsxs)(`div`,{className:`container consulting-split consulting-split--reverse`,children:[(0,j.jsxs)(`div`,{className:`reveal`,children:[(0,j.jsxs)(`span`,{className:`badge badge-aqua`,children:[(0,j.jsx)(yi,{size:11}),` Türkiye Geneli`]}),(0,j.jsxs)(`h2`,{className:`section-title`,style:{marginTop:`var(--space-3)`},children:[`Online`,(0,j.jsx)(`br`,{}),(0,j.jsx)(`em`,{children:`Danışmanlık`})]}),(0,j.jsx)(`p`,{className:`consulting-desc`,children:`Türkiye'nin herhangi bir şehrinde olsanız da, yoğun iş temponuzda ofise gidemeseniz de online görüşmeler aracılığıyla aynı kaliteli danışmanlık sürecini yaşayabilirsiniz.`}),(0,j.jsx)(`ul`,{className:`feature-list`,children:wa.map(e=>(0,j.jsxs)(`li`,{children:[(0,j.jsx)(li,{size:16,color:`var(--color-aqua)`}),e]},e))}),(0,j.jsxs)(`div`,{style:{display:`flex`,gap:`var(--space-3)`,marginTop:`var(--space-8)`,flexWrap:`wrap`},children:[(0,j.jsxs)(O,{to:`/online-danismanlik/`,className:`btn btn-primary btn--lg`,id:`online-consult-detail-btn`,children:[`Detaylı Bilgi `,(0,j.jsx)(ti,{size:16})]}),(0,j.jsx)(O,{to:`/iletisim/`,className:`btn btn-secondary btn--lg`,children:`Bilgi Al`})]})]}),(0,j.jsx)(`div`,{className:`reveal`,children:(0,j.jsx)(`img`,{src:Ui,alt:`Online danışmanlık — video görüşme`,className:`consulting-img`,width:600,height:450,loading:`lazy`,decoding:`async`})})]})}),(0,j.jsx)(`section`,{className:`section bg-white`,"aria-label":`Danışmanlık süreci`,children:(0,j.jsxs)(`div`,{className:`container`,children:[(0,j.jsxs)(`div`,{className:`section-header section-header--center reveal`,children:[(0,j.jsx)(`div`,{className:`section-eyebrow`,children:`Süreç`}),(0,j.jsxs)(`h2`,{className:`section-title`,children:[`Nasıl `,(0,j.jsx)(`em`,{children:`ilerliyoruz?`})]}),(0,j.jsx)(`p`,{className:`section-subtitle`,children:`İlk temastan düzenli takibe kadar şeffaf ve net bir süreç.`})]}),(0,j.jsx)(`div`,{className:`process-steps reveal`,children:Ta.map((e,t)=>(0,j.jsxs)(`div`,{className:`process-item`,children:[(0,j.jsx)(`div`,{className:`process-item__num`,children:e.step}),(0,j.jsxs)(`div`,{className:`process-item__content`,children:[(0,j.jsx)(`h3`,{className:`process-item__title`,children:e.title}),(0,j.jsx)(`p`,{className:`process-item__desc`,children:e.desc})]}),t<Ta.length-1&&(0,j.jsx)(`div`,{className:`process-item__arrow`,"aria-hidden":`true`,children:(0,j.jsx)(ti,{size:16,color:`var(--color-aqua-light)`})})]},t))})]})}),(0,j.jsx)(`section`,{className:`section--sm bg-aqua-light`,"aria-label":`Bilgilendirme notu`,children:(0,j.jsx)(`div`,{className:`container`,children:(0,j.jsxs)(`div`,{className:`info-strip reveal`,children:[(0,j.jsxs)(`div`,{className:`info-strip__item`,children:[(0,j.jsx)(di,{size:20,color:`var(--color-aqua-dark)`}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`strong`,{children:`Randevu Süreci`}),(0,j.jsx)(`span`,{children:`İletişim formu veya WhatsApp üzerinden başvuru yapılır.`})]})]}),(0,j.jsxs)(`div`,{className:`info-strip__item`,children:[(0,j.jsx)(Di,{size:20,color:`var(--color-aqua-dark)`}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`strong`,{children:`Başvuru Niteliği`}),(0,j.jsx)(`span`,{children:`Başvurular randevu değil, bilgi talebi niteliğindedir.`})]})]}),(0,j.jsxs)(`div`,{className:`info-strip__item`,children:[(0,j.jsx)(A,{size:20,color:`var(--color-aqua-dark)`}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`strong`,{children:`Yüz Yüze`}),(0,j.jsx)(`span`,{children:`Yalova ofisinde gerçekleştirilir.`})]})]})]})})}),(0,j.jsx)(`style`,{children:`
        .consulting-split {
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: var(--space-16);
          align-items: center;
        }

        .consulting-split--reverse > *:first-child {
          order: 2;
        }

        .consulting-split--reverse > *:last-child {
          order: 1;
        }

        .consulting-img {
          width: 100%;
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-xl);
          object-fit: cover;
          aspect-ratio: 4/3;
        }

        .consulting-desc {
          font-size: var(--text-lg);
          color: var(--color-text-mid);
          line-height: 1.7;
          margin: var(--space-5) 0;
        }

        .feature-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
          margin-top: var(--space-6);
        }

        .feature-list li {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          font-size: var(--text-base);
          color: var(--color-text-mid);
        }

        .consulting-note {
          font-size: var(--text-xs);
          color: var(--color-text-light);
          margin-top: var(--space-4);
          font-style: italic;
        }

        .process-steps {
          display: flex;
          gap: var(--space-4);
          align-items: flex-start;
          position: relative;
        }

        .process-item {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          position: relative;
        }

        .process-item__num {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--color-aqua-light), var(--color-aqua));
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-display);
          font-size: var(--text-xl);
          font-weight: 600;
          margin-bottom: var(--space-4);
          box-shadow: 0 4px 12px rgba(91,191,181,0.3);
          flex-shrink: 0;
        }

        .process-item__title {
          font-family: var(--font-display);
          font-size: var(--text-xl);
          font-weight: 500;
          margin-bottom: var(--space-2);
        }

        .process-item__desc {
          font-size: var(--text-sm);
          color: var(--color-text-mid);
          line-height: 1.65;
        }

        .process-item__arrow {
          position: absolute;
          top: 24px;
          right: -12px;
          z-index: 1;
        }

        .info-strip {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-6);
        }

        .info-strip__item {
          display: flex;
          gap: var(--space-3);
          align-items: flex-start;
        }

        .info-strip__item div {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .info-strip__item strong {
          font-weight: 600;
          font-size: var(--text-sm);
          color: var(--color-text-dark);
        }

        .info-strip__item span {
          font-size: var(--text-sm);
          color: var(--color-text-mid);
        }

        @media (max-width: 900px) {
          .consulting-split { grid-template-columns: 1fr; gap: var(--space-10); }
          .consulting-split--reverse > * { order: unset !important; }
          .process-steps { flex-direction: column; }
          .process-item { flex-direction: row; text-align: left; align-items: flex-start; }
          .process-item__arrow { display: none; }
          .info-strip { grid-template-columns: 1fr; }
        }
      `})]})),Da=[{num:`01`,title:`Başvuru Formu`,desc:`Aşağıdaki formu doldurarak bilgi talebinde bulunun. İhtiyaçlarınızı ve beklentilerinizi kısaca paylaşın.`},{num:`02`,title:`İlk İletişim`,desc:`En kısa sürede sizinle iletişime geçilir ve ön görüşme için uygun zaman belirlenir.`},{num:`03`,title:`Online Görüşme`,desc:`Video platformu üzerinden gerçekleştirilecek görüşmede ihtiyaçlarınız ayrıntılı ele alınır.`},{num:`04`,title:`Kişiye Özel Program`,desc:`Değerlendirme sonrasında yaşam tarzınıza, ihtiyaçlarınıza ve hedeflerinize özel bir beslenme planı hazırlanır.`},{num:`05`,title:`Düzenli Takip`,desc:`Belirlenen aralıklarla online takip görüşmeleri yapılır, plan güncellenir.`}],Oa=[`Video platformu üzerinden detaylı görüşme`,`Kişiye özel beslenme planı`,`Yeme davranışı değerlendirmesi`,`Dijital form ile beslenme geçmişi analizi`,`Belirlenen aralıklarda takip görüşmeleri`,`Süreç içi mesajlaşma desteği`,`Plan güncellemeleri`],ka=()=>{let[e,t]=(0,_.useState)({name:``,city:``,message:``});return(0,_.useEffect)(()=>{let e=document.querySelectorAll(`.reveal`),t=new IntersectionObserver(e=>e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`visible`),t.unobserve(e.target))}),{threshold:.1});return e.forEach(e=>t.observe(e)),()=>t.disconnect()},[]),(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(Vi,{title:`Online Diyetisyen & Beslenme Danışmanlığı | Dyt. Ezgi Onaylı Küp`,description:`Türkiye'nin her yerinden görüntülü online diyetisyen danışmanlığı. Kişiye özel beslenme programı, yeme davranışı değerlendirmesi ve düzenli takip desteği.`,path:`/online-danismanlik`,keywords:`online diyetisyen, online beslenme danışmanlığı, uzaktan diyet takibi, yalova online diyetisyen, diyetisyen ezgi onaylı küp`,schemas:[{"@context":`https://schema.org`,"@type":`Service`,name:`Online Beslenme ve Diyetisyen Danışmanlığı`,serviceType:`Online Diyetisyen Hizmeti`,provider:{"@id":`${M.siteUrl}/#clinic`},areaServed:`Türkiye`,description:`Görüntülü görüşme, kişiye özel sürdürülebilir beslenme planı ve düzenli mesajlaşma takibi ile online diyetisyen danışmanlığı.`},I([{name:`Ana Sayfa`,path:`/`},{name:`Online Danışmanlık`,path:`/online-danismanlik`}])]}),(0,j.jsx)(`header`,{className:`page-header`,children:(0,j.jsxs)(`div`,{className:`container`,children:[(0,j.jsx)(`p`,{className:`page-header__eyebrow animate-fade-up`,children:`Online Danışmanlık`}),(0,j.jsxs)(`h1`,{className:`page-header__title animate-fade-up animate-fade-up-delay-1`,children:[`Türkiye'nin Her Yerinden`,(0,j.jsx)(`br`,{}),(0,j.jsx)(`span`,{style:{color:`var(--color-aqua-dark)`,fontStyle:`italic`},children:`Online Danışmanlık`})]}),(0,j.jsx)(`p`,{className:`page-header__subtitle animate-fade-up animate-fade-up-delay-2`,children:`Bulunduğunuz şehirden bağımsız olarak, aynı kaliteli ve kişiselleştirilmiş beslenme danışmanlığı hizmetine erişebilirsiniz.`})]})}),(0,j.jsx)(`section`,{className:`section bg-white`,"aria-label":`Online danışmanlık nasıl çalışır`,children:(0,j.jsxs)(`div`,{className:`container`,children:[(0,j.jsxs)(`div`,{className:`section-header section-header--center reveal`,children:[(0,j.jsx)(`div`,{className:`section-eyebrow`,children:`Süreç`}),(0,j.jsxs)(`h2`,{className:`section-title`,children:[`Nasıl `,(0,j.jsx)(`em`,{children:`çalışır?`})]})]}),(0,j.jsx)(`div`,{className:`online-steps reveal`,children:Da.map(e=>(0,j.jsxs)(`div`,{className:`online-step`,children:[(0,j.jsx)(`div`,{className:`online-step__num`,children:e.num}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`h3`,{className:`online-step__title`,children:e.title}),(0,j.jsx)(`p`,{className:`online-step__desc`,children:e.desc})]})]},e.num))})]})}),(0,j.jsx)(`section`,{className:`section bg-cream-dark`,"aria-label":`Neler dahil`,children:(0,j.jsxs)(`div`,{className:`container online-included-grid`,children:[(0,j.jsx)(`div`,{className:`reveal`,children:(0,j.jsx)(`img`,{src:Ui,alt:`Online beslenme danışmanlığı — video görüşme`,width:600,height:450,loading:`lazy`,decoding:`async`,style:{width:`100%`,borderRadius:`var(--radius-xl)`,boxShadow:`var(--shadow-xl)`,objectFit:`cover`,aspectRatio:`4/3`}})}),(0,j.jsxs)(`div`,{className:`reveal`,children:[(0,j.jsx)(`div`,{className:`section-eyebrow`,children:`Kapsam`}),(0,j.jsxs)(`h2`,{className:`section-title`,children:[`Neler `,(0,j.jsx)(`em`,{children:`dahil?`})]}),(0,j.jsx)(`ul`,{className:`online-included-list`,children:Oa.map(e=>(0,j.jsxs)(`li`,{children:[(0,j.jsx)(li,{size:18,color:`var(--color-aqua)`}),(0,j.jsx)(`span`,{children:e})]},e))}),(0,j.jsxs)(`div`,{className:`online-note`,children:[(0,j.jsx)(di,{size:16}),(0,j.jsxs)(`p`,{children:[(0,j.jsx)(`strong`,{children:`Önemli Not:`}),` Online danışmanlık sürecinin içeriği, seans sıklığı ve kapsamı bireysel ihtiyaçlara göre şekillendirilir. Detaylı bilgi için lütfen başvuru formu aracılığıyla iletişime geçin.`]})]})]})]})}),(0,j.jsx)(`section`,{className:`section bg-white`,"aria-label":`Başvuru formu`,id:`basvuru`,children:(0,j.jsx)(`div`,{className:`container`,children:(0,j.jsxs)(`div`,{className:`online-form-wrapper`,children:[(0,j.jsxs)(`div`,{className:`section-header reveal`,children:[(0,j.jsx)(`div`,{className:`section-eyebrow`,children:`Online Danışmanlık`}),(0,j.jsxs)(`h2`,{className:`section-title`,children:[`WhatsApp ile `,(0,j.jsx)(`em`,{children:`Hızlı Başvuru`})]}),(0,j.jsx)(`p`,{className:`section-subtitle`,children:`Bilgilerinizi girip butona bastığınızda mesajınız WhatsApp üzerinden doğrudan Ezgi Onaylı Küp'e aktarılır.`})]}),(0,j.jsxs)(`form`,{onSubmit:t=>{t.preventDefault();let n=[`Merhaba Ezgi Hanım, Online Danışmanlık için web sitenizden ulaşıyorum.`,``,`*İsim:* ${e.name.trim()||`Belirtilmedi`}`,`*Şehir:* ${e.city.trim()||`Belirtilmedi`}`,`*Not:* ${e.message.trim()||`Online danışmanlık hakkında bilgi ve randevu almak istiyorum.`}`].join(`
`),r=`https://api.whatsapp.com/send?phone=905542090903&text=${encodeURIComponent(n)}`;window.open(r,`_blank`,`noopener,noreferrer`)},className:`online-form reveal`,noValidate:!0,children:[(0,j.jsxs)(`div`,{className:`grid-2`,children:[(0,j.jsxs)(`div`,{className:`form-group`,children:[(0,j.jsx)(`label`,{htmlFor:`online-name`,className:`form-label`,children:`Adınız Soyadınız *`}),(0,j.jsx)(`input`,{id:`online-name`,type:`text`,className:`form-input`,placeholder:`Adınız Soyadınız`,value:e.name,onChange:n=>t({...e,name:n.target.value}),required:!0})]}),(0,j.jsxs)(`div`,{className:`form-group`,children:[(0,j.jsx)(`label`,{htmlFor:`online-city`,className:`form-label`,children:`Yaşadığınız Şehir`}),(0,j.jsx)(`input`,{id:`online-city`,type:`text`,className:`form-input`,placeholder:`Örn: İstanbul, İzmir, Ankara…`,value:e.city,onChange:n=>t({...e,city:n.target.value})})]})]}),(0,j.jsxs)(`div`,{className:`form-group`,style:{marginTop:`var(--space-4)`},children:[(0,j.jsx)(`label`,{htmlFor:`online-message`,className:`form-label`,children:`Hedefiniz veya Notunuz`}),(0,j.jsx)(`textarea`,{id:`online-message`,className:`form-textarea`,placeholder:`Online danışmanlık süreci veya randevu talebiniz hakkında kısaca yazabilirsiniz...`,value:e.message,onChange:n=>t({...e,message:n.target.value}),rows:4})]}),(0,j.jsxs)(`button`,{type:`submit`,className:`btn btn-primary btn--lg form-submit`,id:`online-form-submit`,style:{backgroundColor:`#25D366`,borderColor:`#25D366`,color:`#fff`},children:[(0,j.jsx)(vi,{size:18}),`WhatsApp'ta Başvuruyu Tamamla`]}),(0,j.jsxs)(`p`,{style:{fontSize:`var(--text-xs)`,color:`var(--color-text-light)`,lineHeight:1.6,marginTop:`var(--space-3)`},children:[`Bu form web sitesine veri kaydetmez; yalnızca cihazınızda WhatsApp sohbetini açar. Ön bilgi aşamasında sağlık raporu/tahlil paylaşmayınız. Detaylar için`,` `,(0,j.jsx)(O,{to:`/kvkk/`,style:{color:`var(--color-aqua-dark)`,textDecoration:`underline`},children:`KVKK Aydınlatma Metni`}),`’ni inceleyebilirsiniz.`]})]})]})})}),(0,j.jsx)(`style`,{children:`
        .online-steps {
          max-width: 720px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: var(--space-6);
        }

        .online-step {
          display: flex;
          gap: var(--space-5);
          align-items: flex-start;
          padding: var(--space-5);
          background: var(--color-cream);
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-cream-border);
          transition: all var(--transition-normal);
        }

        .online-step:hover {
          border-color: var(--color-aqua-light);
          box-shadow: var(--shadow-md);
        }

        .online-step__num {
          flex-shrink: 0;
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--color-aqua-light), var(--color-aqua));
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-display);
          font-size: var(--text-lg);
          font-weight: 600;
          box-shadow: 0 4px 12px rgba(91,191,181,0.25);
        }

        .online-step__title {
          font-family: var(--font-display);
          font-size: var(--text-xl);
          font-weight: 500;
          margin-bottom: var(--space-1);
        }

        .online-step__desc {
          font-size: var(--text-sm);
          color: var(--color-text-mid);
          line-height: 1.65;
        }

        .online-included-grid {
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: var(--space-16);
          align-items: center;
        }

        .online-included-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
          margin: var(--space-6) 0;
        }

        .online-included-list li {
          display: flex;
          align-items: flex-start;
          gap: var(--space-3);
          font-size: var(--text-base);
          color: var(--color-text-mid);
        }

        .online-included-list li svg { flex-shrink: 0; margin-top: 2px; }

        .online-note {
          display: flex;
          gap: var(--space-3);
          background: rgba(91,191,181,0.08);
          border: 1px solid rgba(91,191,181,0.2);
          border-radius: var(--radius-md);
          padding: var(--space-4);
          align-items: flex-start;
        }

        .online-note svg { flex-shrink: 0; color: var(--color-aqua-dark); margin-top: 2px; }
        .online-note p { font-size: var(--text-sm); color: var(--color-text-mid); line-height: 1.65; }

        .online-form-wrapper {
          max-width: 720px;
          margin: 0 auto;
        }

        .online-form {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }

        .form-disclaimer {
          background: var(--color-cream);
          border-radius: var(--radius-md);
          padding: var(--space-3) var(--space-4);
          font-size: var(--text-xs);
          color: var(--color-text-light);
          line-height: 1.65;
        }

        .form-disclaimer a {
          color: var(--color-aqua-dark);
          text-decoration: underline;
          text-underline-offset: 2px;
        }

        .form-submit {
          align-self: flex-start;
        }

        .form-success {
          text-align: center;
          padding: var(--space-16);
        }

        .form-success__icon {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          background: rgba(91,191,181,0.15);
          color: var(--color-aqua-dark);
          font-size: var(--text-2xl);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto var(--space-5);
          border: 2px solid rgba(91,191,181,0.3);
        }

        .form-success h3 {
          font-family: var(--font-display);
          font-size: var(--text-3xl);
          margin-bottom: var(--space-3);
        }

        .form-success p { color: var(--color-text-mid); font-size: var(--text-lg); }

        .or-divider {
          display: flex;
          align-items: center;
          gap: var(--space-4);
          margin: var(--space-8) 0 var(--space-5);
          color: var(--color-text-light);
          font-size: var(--text-sm);
        }

        .or-divider::before,
        .or-divider::after {
          content: '';
          flex: 1;
          height: 1px;
          background: var(--color-cream-border);
        }

        .contact-alternatives {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-4);
        }

        .alt-contact {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-4) var(--space-5);
          background: var(--color-cream);
          border: 1px solid var(--color-cream-border);
          border-radius: var(--radius-lg);
          transition: all var(--transition-normal);
          color: var(--color-text-dark);
        }

        .alt-contact:hover {
          border-color: var(--color-aqua);
          background: rgba(91,191,181,0.04);
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        .alt-contact svg:first-child { color: var(--color-aqua); flex-shrink: 0; }
        .alt-contact svg:last-child { margin-left: auto; color: var(--color-text-light); }
        .alt-contact div { display: flex; flex-direction: column; gap: 2px; }
        .alt-contact strong { font-weight: 600; font-size: var(--text-sm); }
        .alt-contact span { font-size: var(--text-xs); color: var(--color-text-mid); }

        @media (max-width: 900px) {
          .online-included-grid { grid-template-columns: 1fr; }
          .contact-alternatives { grid-template-columns: 1fr; }
        }
      `})]})},Aa=[{id:`1`,title:`Akdeniz Tipi Beslenme Rehberi`,description:`Akdeniz mutfağından ilham alan, günlük hayata kolayca uyarlanabilir kapsamlı bir beslenme rehberi. Haftalık örnek menüler ve pratik öneriler içerir.`,category:`rehber`,status:`coming-soon`,tag:`Yakında`},{id:`2`,title:`Yeme Davranışını Anlamak`,description:`Duygusal yeme, otomatik yeme davranışları ve zihin-beden bağlantısı üzerine kapsamlı bir e-kitap. Öz farkındalık egzersizleri ve pratik araçlar içerir.`,category:`e-kitap`,status:`coming-soon`,tag:`Yakında`},{id:`3`,title:`Sağlıklı Tarifler Koleksiyonu`,description:`Beslenme değeri hesaplanmış, hazırlanması kolay ve lezzetli 50 tarif. Mevsimsel malzemeler ve pratik mutfak önerileri.`,category:`e-kitap`,status:`coming-soon`,tag:`Yakında`},{id:`4`,title:`Beslenme Temelleri Video Serisi`,description:`Makro ve mikro besin öğelerinden, etiket okumaya kadar beslenme biliminin temellerini ele alan video eğitim serisi.`,category:`video`,status:`coming-soon`,tag:`Yakında`},{id:`5`,title:`Online Beslenme Semineri`,description:`Sürdürülebilir kilo yönetimi üzerine interaktif online seminer. Soru-cevap bölümü dahil.`,category:`seminer`,status:`coming-soon`,tag:`Yakında`},{id:`6`,title:`Kilo Yönetimi Çalışma Kitabı`,description:`Kilo yönetimi sürecinizi kendi hızınızda takip etmenizi sağlayan, bilimsel temelli bir çalışma kitabı.`,category:`rehber`,status:`coming-soon`,tag:`Yakında`}],ja={rehber:`Rehber`,"e-kitap":`E-Kitap`,video:`Video Eğitim`,seminer:`Online Seminer`,atölye:`Atölye`},Ma={rehber:(0,j.jsx)(ri,{size:18}),"e-kitap":(0,j.jsx)(mi,{size:18}),video:(0,j.jsx)(Oi,{size:18}),seminer:(0,j.jsx)(Di,{size:18}),atölye:(0,j.jsx)(Di,{size:18})},Na={rehber:`badge-sage`,"e-kitap":`badge-aqua`,video:`badge-lemon`,seminer:`badge-coming-soon`,atölye:`badge-sage`},Pa=()=>((0,_.useEffect)(()=>{let e=document.querySelectorAll(`.reveal`),t=new IntersectionObserver(e=>e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`visible`),t.unobserve(e.target))}),{threshold:.1});return e.forEach(e=>t.observe(e)),()=>t.disconnect()},[]),(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(Vi,{title:`Ezgi Onaylı Küp Akademi | Beslenme Eğitimleri & E-Kitaplar`,description:`Diyetisyen Ezgi Onaylı Küp Akademi — Beslenme eğitimleri, e-kitaplar, video rehberler ve grup çalışmaları. Bilimsel temelli dijital beslenme kaynakları.`,path:`/akademi`,keywords:`beslenme akademisi, beslenme e-kitap, sağlıklı beslenme eğitimleri, diyetisyen ezgi onaylı küp akademi`,schemas:[I([{name:`Ana Sayfa`,path:`/`},{name:`Akademi`,path:`/akademi`}])]}),(0,j.jsxs)(`header`,{className:`academy-header`,children:[(0,j.jsx)(`div`,{className:`container`,children:(0,j.jsxs)(`div`,{className:`academy-header__content animate-fade-up`,children:[(0,j.jsx)(`span`,{className:`badge badge-lemon`,children:`Dijital İçerikler`}),(0,j.jsxs)(`h1`,{className:`academy-header__title`,children:[`Ezgi Onaylı Küp `,(0,j.jsx)(`em`,{children:`Akademi`})]}),(0,j.jsx)(`p`,{className:`academy-header__subtitle`,children:`Kişiye özel danışmanlık hizmetinden bağımsız olarak, genel beslenme eğitimi ve bilgilendirme amaçlı dijital içerikler.`})]})}),(0,j.jsx)(`div`,{className:`academy-header-deco`,"aria-hidden":`true`,children:`📚`}),(0,j.jsx)(`div`,{className:`academy-header-deco academy-header-deco--2`,"aria-hidden":`true`,children:`🌿`})]}),(0,j.jsx)(`section`,{className:`section--sm bg-white`,"aria-label":`Akademi hakkında bilgilendirme`,children:(0,j.jsx)(`div`,{className:`container`,children:(0,j.jsxs)(`div`,{className:`academy-note reveal`,children:[(0,j.jsx)(`div`,{className:`academy-note__icon`,children:`ℹ️`}),(0,j.jsx)(`div`,{children:(0,j.jsxs)(`p`,{children:[(0,j.jsx)(`strong`,{children:`Akademi İçerikleri Hakkında:`}),` Bu bölümdeki dijital içerikler (e-kitaplar, rehberler, video eğitimler) `,(0,j.jsx)(`em`,{children:`genel eğitim ve bilgilendirme amacıyla`}),`hazırlanmaktadır. Kişiye özel sağlık danışmanlığı niteliği taşımaz ve bireysel tıbbi tavsiye yerine geçmez. Kişiselleştirilmiş beslenme danışmanlığı için lütfen "Danışmanlık" bölümüne göz atın.`]})})]})})}),(0,j.jsx)(`section`,{className:`section bg-cream-dark`,"aria-label":`Dijital içerikler kataloğu`,children:(0,j.jsxs)(`div`,{className:`container`,children:[(0,j.jsxs)(`div`,{className:`section-header section-header--center reveal`,children:[(0,j.jsx)(`div`,{className:`section-eyebrow`,children:`İçerik Kataloğu`}),(0,j.jsxs)(`h2`,{className:`section-title`,children:[`Yakında burada `,(0,j.jsx)(`em`,{children:`olacaklar`})]}),(0,j.jsx)(`p`,{className:`section-subtitle`,children:`Şu anda hazırlık aşamasındaki içerikler. Yayınlandıklarında Instagram hesabımız ve web sitemiz üzerinden duyurulacaktır.`})]}),(0,j.jsx)(`div`,{className:`academy-grid reveal`,children:Aa.map(e=>(0,j.jsxs)(`article`,{className:`academy-card`,children:[(0,j.jsxs)(`div`,{className:`academy-card__header`,children:[(0,j.jsx)(`div`,{className:`academy-card__icon`,"aria-hidden":`true`,children:Ma[e.category]}),(0,j.jsxs)(`div`,{style:{display:`flex`,gap:`var(--space-2)`,flexWrap:`wrap`},children:[(0,j.jsx)(`span`,{className:`badge ${Na[e.category]}`,children:ja[e.category]}),e.status===`coming-soon`&&(0,j.jsx)(`span`,{className:`badge badge-coming-soon`,children:`Yakında`})]})]}),(0,j.jsx)(`h3`,{className:`academy-card__title`,children:e.title}),(0,j.jsx)(`p`,{className:`academy-card__desc`,children:e.description}),(0,j.jsx)(`div`,{className:`academy-card__footer`,children:(0,j.jsxs)(`button`,{className:`btn btn-secondary btn--sm academy-card__notify`,disabled:!0,children:[(0,j.jsx)(ni,{size:13}),`Haberdar Ol`]})})]},e.id))})]})}),(0,j.jsx)(`section`,{className:`section bg-white`,"aria-label":`Neler geliyor`,children:(0,j.jsxs)(`div`,{className:`container`,children:[(0,j.jsxs)(`div`,{className:`section-header section-header--center reveal`,children:[(0,j.jsx)(`div`,{className:`section-eyebrow`,children:`Kategoriler`}),(0,j.jsxs)(`h2`,{className:`section-title`,children:[`Neler `,(0,j.jsx)(`em`,{children:`planlıyorum?`})]})]}),(0,j.jsx)(`div`,{className:`coming-categories reveal`,children:[{icon:(0,j.jsx)(ri,{size:24}),label:`E-Kitaplar`,desc:`Beslenme, yeme davranışı ve sağlıklı yaşam üzerine dijital kitaplar.`},{icon:(0,j.jsx)(mi,{size:24}),label:`Beslenme Rehberleri`,desc:`Belirli konulara odaklanan, uygulamalı rehber kitapçıklar.`},{icon:(0,j.jsx)(Oi,{size:24}),label:`Video Eğitimler`,desc:`Beslenme biliminin temellerini anlatan video ders serileri.`},{icon:(0,j.jsx)(Di,{size:24}),label:`Grup Çalışmaları`,desc:`Online seminerler, atölyeler ve grup destek programları.`}].map((e,t)=>(0,j.jsxs)(`div`,{className:`coming-cat`,children:[(0,j.jsx)(`div`,{className:`coming-cat__icon`,"aria-hidden":`true`,children:e.icon}),(0,j.jsx)(`h3`,{className:`coming-cat__label`,children:e.label}),(0,j.jsx)(`p`,{className:`coming-cat__desc`,children:e.desc})]},t))})]})}),(0,j.jsx)(`section`,{className:`section academy-subscribe`,"aria-label":`Duyurular`,children:(0,j.jsx)(`div`,{className:`container`,children:(0,j.jsxs)(`div`,{className:`academy-subscribe__inner reveal`,children:[(0,j.jsx)(ni,{size:32,color:`var(--color-lemon)`}),(0,j.jsxs)(`h2`,{className:`academy-subscribe__title`,children:[`Yeni içerikler yayınlandığında`,(0,j.jsx)(`br`,{}),(0,j.jsx)(`em`,{children:`Instagram’dan haberdar ol.`})]}),(0,j.jsx)(`p`,{className:`academy-subscribe__desc`,children:`E-posta listesi veya toplu mail gönderimi yapmıyoruz; yeni rehber ve eğitim duyurularını resmi Instagram hesabımız üzerinden paylaşıyoruz.`}),(0,j.jsxs)(`a`,{href:M.instagramUrl,target:`_blank`,rel:`noopener noreferrer`,className:`btn btn-primary btn--lg`,id:`academy-instagram-btn`,children:[M.instagramHandle,` Hesabını Takip Et `,(0,j.jsx)(fi,{size:16})]})]})})}),(0,j.jsx)(`style`,{children:`
        .academy-header {
          padding: calc(var(--navbar-height) + var(--space-20)) 0 var(--space-20);
          background: linear-gradient(135deg, var(--color-text-dark) 0%, #1A2B24 100%);
          position: relative;
          overflow: hidden;
        }

        .academy-header__content {
          position: relative;
          z-index: 1;
          max-width: 640px;
        }

        .academy-header__content .badge-lemon {
          margin-bottom: var(--space-5);
        }

        .academy-header__title {
          font-family: var(--font-display);
          font-size: var(--text-6xl);
          font-weight: 500;
          color: var(--color-cream);
          line-height: 1.1;
          margin-bottom: var(--space-5);
        }

        .academy-header__title em {
          font-style: italic;
          color: var(--color-lemon);
        }

        .academy-header__subtitle {
          font-size: var(--text-xl);
          color: rgba(250,247,242,0.65);
          line-height: 1.65;
        }

        .academy-header-deco {
          position: absolute;
          font-size: 5rem;
          opacity: 0.07;
          right: 10%;
          top: 15%;
          animation: float 5s ease-in-out infinite;
          pointer-events: none;
        }

        .academy-header-deco--2 {
          font-size: 3rem;
          right: 25%;
          top: auto;
          bottom: 10%;
          animation-delay: 2.5s;
        }

        .academy-note {
          display: flex;
          gap: var(--space-4);
          background: rgba(91,191,181,0.06);
          border: 1px solid rgba(91,191,181,0.2);
          border-radius: var(--radius-lg);
          padding: var(--space-5) var(--space-6);
          align-items: flex-start;
          max-width: 860px;
          margin: 0 auto;
        }

        .academy-note__icon {
          font-size: 1.25rem;
          flex-shrink: 0;
        }

        .academy-note p {
          font-size: var(--text-sm);
          color: var(--color-text-mid);
          line-height: 1.7;
        }

        .academy-note strong { color: var(--color-text-dark); }
        .academy-note em { font-style: italic; color: var(--color-aqua-dark); }

        .academy-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-5);
        }

        .academy-card {
          background: var(--color-white);
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-cream-border);
          padding: var(--space-6);
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
          transition: all var(--transition-normal);
        }

        .academy-card:hover {
          box-shadow: var(--shadow-md);
          transform: translateY(-3px);
          border-color: var(--color-aqua-light);
        }

        .academy-card__header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: var(--space-3);
          flex-wrap: wrap;
        }

        .academy-card__icon {
          width: 44px;
          height: 44px;
          border-radius: var(--radius-md);
          background: rgba(91,191,181,0.1);
          color: var(--color-aqua-dark);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .academy-card__title {
          font-family: var(--font-display);
          font-size: var(--text-xl);
          font-weight: 500;
          color: var(--color-text-dark);
        }

        .academy-card__desc {
          font-size: var(--text-sm);
          color: var(--color-text-mid);
          line-height: 1.7;
          flex: 1;
        }

        .academy-card__footer {
          border-top: 1px solid var(--color-cream-border);
          padding-top: var(--space-4);
        }

        .academy-card__notify {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .coming-categories {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-5);
        }

        .coming-cat {
          text-align: center;
          padding: var(--space-8) var(--space-4);
          background: var(--color-cream);
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-cream-border);
          transition: all var(--transition-normal);
        }

        .coming-cat:hover {
          border-color: var(--color-aqua-light);
          box-shadow: var(--shadow-md);
          transform: translateY(-3px);
        }

        .coming-cat__icon {
          width: 56px;
          height: 56px;
          border-radius: var(--radius-md);
          background: rgba(91,191,181,0.1);
          color: var(--color-aqua-dark);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto var(--space-4);
        }

        .coming-cat__label {
          font-family: var(--font-display);
          font-size: var(--text-xl);
          font-weight: 500;
          margin-bottom: var(--space-2);
        }

        .coming-cat__desc {
          font-size: var(--text-sm);
          color: var(--color-text-mid);
          line-height: 1.65;
        }

        .academy-subscribe {
          background: linear-gradient(135deg, var(--color-text-dark), #1A2B24);
          margin-top: 0;
        }

        .academy-subscribe__inner {
          text-align: center;
          max-width: 540px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-4);
        }

        .academy-subscribe__title {
          font-family: var(--font-display);
          font-size: var(--text-4xl);
          font-weight: 400;
          color: var(--color-cream);
        }

        .academy-subscribe__title em {
          font-style: italic;
          color: var(--color-lemon);
        }

        .academy-subscribe__desc {
          color: rgba(250,247,242,0.6);
          font-size: var(--text-lg);
        }

        .subscribe-form {
          display: flex;
          gap: var(--space-3);
          width: 100%;
          max-width: 440px;
          flex-wrap: wrap;
        }

        .subscribe-input {
          flex: 1;
          min-width: 200px;
          background: rgba(255,255,255,0.08);
          border-color: rgba(255,255,255,0.15);
          color: var(--color-cream);
        }

        .subscribe-input::placeholder { color: rgba(250,247,242,0.35); }
        .subscribe-input:focus { border-color: var(--color-aqua); }

        .subscribe-success {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          color: var(--color-aqua-light);
          font-size: var(--text-lg);
          font-weight: 500;
        }

        .subscribe-note {
          font-size: var(--text-xs);
          color: rgba(250,247,242,0.3);
        }

        @media (max-width: 1024px) {
          .academy-grid { grid-template-columns: repeat(2, 1fr); }
          .coming-categories { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 640px) {
          .academy-header__title { font-size: var(--text-4xl); }
          .academy-grid { grid-template-columns: 1fr; }
          .coming-categories { grid-template-columns: 1fr; }
          .academy-subscribe__title { font-size: var(--text-3xl); }
        }
      `})]})),Fa=()=>{let[e,t]=(0,_.useState)(`hepsi`),[n,r]=(0,_.useState)(``),i=oa.filter(t=>{let r=e===`hepsi`||t.category===e,i=n===``||t.title.toLowerCase().includes(n.toLowerCase())||t.excerpt.toLowerCase().includes(n.toLowerCase());return r&&i});return(0,_.useEffect)(()=>{let e=document.querySelectorAll(`.reveal`),t=new IntersectionObserver(e=>e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`visible`),t.unobserve(e.target))}),{threshold:.1});return e.forEach(e=>t.observe(e)),()=>t.disconnect()},[]),(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(Vi,{title:`Beslenme Rehberi & Diyetisyen Yazıları | Dyt. Ezgi Onaylı Küp`,description:`Yalova Diyetisyen Ezgi Onaylı Küp'ten bilimsel temelli beslenme yazıları: Akdeniz tipi beslenme, yeme davranışı, günlük su ihtiyacı, protein kaynakları ve sürdürülebilir beslenme.`,path:`/beslenme-rehberi`,keywords:`beslenme rehberi, diyetisyen yazıları, akdeniz tipi beslenme, yeme davranışı, sürdürülebilir beslenme, yalova diyetisyen blog`,schemas:[{"@context":`https://schema.org`,"@type":`Blog`,name:`Diyetisyen Ezgi Onaylı Küp — Beslenme Rehberi`,url:N(`/beslenme-rehberi`),inLanguage:`tr-TR`,author:{"@id":`${M.siteUrl}/#person`}},I([{name:`Ana Sayfa`,path:`/`},{name:`Beslenme Rehberi`,path:`/beslenme-rehberi`}])]}),(0,j.jsx)(`header`,{className:`page-header`,children:(0,j.jsxs)(`div`,{className:`container`,children:[(0,j.jsx)(`p`,{className:`page-header__eyebrow animate-fade-up`,children:`Beslenme Rehberi`}),(0,j.jsxs)(`h1`,{className:`page-header__title animate-fade-up animate-fade-up-delay-1`,children:[`Bilimsel temelli`,(0,j.jsx)(`br`,{}),(0,j.jsx)(`span`,{style:{color:`var(--color-aqua-dark)`,fontStyle:`italic`},children:`beslenme içerikleri`})]}),(0,j.jsx)(`p`,{className:`page-header__subtitle animate-fade-up animate-fade-up-delay-2`,children:`Genel bilgilendirme amaçlı yazılar, beslenme rehberleri ve içerikler. Tüm içerikler güncel bilimsel kaynaklara dayanmaktadır.`})]})}),(0,j.jsx)(`section`,{className:`section--sm bg-white sticky-filter`,"aria-label":`Filtreleme`,children:(0,j.jsx)(`div`,{className:`container`,children:(0,j.jsxs)(`div`,{className:`guide-toolbar reveal`,children:[(0,j.jsx)(`div`,{className:`guide-filter-tabs`,role:`tablist`,"aria-label":`İçerik kategorileri`,children:[`hepsi`,`yazı`,`video`,`rehber`].map(n=>(0,j.jsx)(`button`,{role:`tab`,"aria-selected":e===n,className:`filter-tab${e===n?` filter-tab--active`:``}`,onClick:()=>t(n),id:`tab-${n}`,children:n.charAt(0).toUpperCase()+n.slice(1)},n))}),(0,j.jsxs)(`div`,{className:`guide-search`,children:[(0,j.jsx)(Si,{size:16,"aria-hidden":`true`}),(0,j.jsx)(`input`,{type:`search`,className:`form-input guide-search-input`,placeholder:`İçeriklerde ara…`,value:n,onChange:e=>r(e.target.value),"aria-label":`İçeriklerde arama`,id:`blog-search`})]})]})})}),(0,j.jsxs)(`section`,{className:`section bg-cream-dark`,"aria-label":`İçerik listesi`,children:[(0,j.jsx)(`div`,{className:`container`,children:i.length===0?(0,j.jsx)(`div`,{className:`no-results`,children:(0,j.jsx)(`p`,{children:`Arama kriterlerine uygun içerik bulunamadı.`})}):(0,j.jsx)(`div`,{className:`guide-grid`,children:i.map((e,t)=>(0,j.jsxs)(`article`,{className:`guide-card reveal`,style:{animationDelay:`${t*.06}s`},children:[(0,j.jsx)(O,{to:`/beslenme-rehberi/${e.slug}/`,className:`guide-card__img-link`,"aria-label":e.title,children:(0,j.jsxs)(`div`,{className:`guide-card__img`,children:[(0,j.jsx)(`img`,{src:e.image,alt:e.imageAlt,width:400,height:260,loading:`lazy`,decoding:`async`}),(0,j.jsx)(`span`,{className:`guide-card__cat-badge`,children:e.category})]})}),(0,j.jsxs)(`div`,{className:`guide-card__body`,children:[(0,j.jsx)(`h2`,{className:`guide-card__title`,children:(0,j.jsx)(O,{to:`/beslenme-rehberi/${e.slug}/`,children:e.title})}),(0,j.jsxs)(`p`,{className:`guide-card__excerpt`,children:[e.excerpt.substring(0,140),`…`]}),(0,j.jsxs)(`div`,{className:`guide-card__meta`,children:[(0,j.jsxs)(`span`,{className:`guide-card__time`,children:[(0,j.jsx)(di,{size:13}),e.readTime,` dk okuma`]}),(0,j.jsxs)(O,{to:`/beslenme-rehberi/${e.slug}`,className:`guide-card__cta`,"aria-label":`${e.title} yazısını oku`,children:[`Devamını Oku `,(0,j.jsx)(ti,{size:13})]})]})]})]},e.id))})}),(0,j.jsx)(`div`,{className:`container`,style:{marginTop:`var(--space-12)`},children:(0,j.jsx)(`div`,{className:`guide-disclaimer reveal`,children:(0,j.jsxs)(`p`,{children:[(0,j.jsx)(`strong`,{children:`Önemli:`}),` Bu sayfadaki içerikler genel bilgilendirme ve eğitim amaçlıdır; bireysel tıbbi tavsiye veya tanı niteliği taşımaz. Kişiye özel beslenme danışmanlığı için lütfen bir sağlık profesyoneline başvurun.`]})})})]}),(0,j.jsx)(`style`,{children:`
        .guide-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--space-4);
          flex-wrap: wrap;
          padding: var(--space-3) 0;
        }

        .guide-filter-tabs {
          display: flex;
          gap: var(--space-2);
          background: var(--color-cream);
          border-radius: var(--radius-full);
          padding: var(--space-1);
          border: 1px solid var(--color-cream-border);
        }

        .filter-tab {
          padding: var(--space-2) var(--space-4);
          border-radius: var(--radius-full);
          font-size: var(--text-sm);
          font-weight: 400;
          color: var(--color-text-mid);
          border: none;
          background: none;
          cursor: pointer;
          transition: all var(--transition-fast);
          white-space: nowrap;
        }

        .filter-tab:hover { color: var(--color-aqua-dark); }

        .filter-tab--active {
          background: var(--color-aqua);
          color: white;
          font-weight: 500;
          box-shadow: 0 2px 8px rgba(91,191,181,0.3);
        }

        .guide-search {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          background: var(--color-cream);
          border: 1px solid var(--color-cream-border);
          border-radius: var(--radius-full);
          padding: var(--space-2) var(--space-4);
        }

        .guide-search svg { color: var(--color-text-light); flex-shrink: 0; }

        .guide-search-input {
          border: none;
          background: none;
          padding: 0;
          border-radius: 0;
          min-width: 220px;
          color: var(--color-text-dark);
        }

        .guide-search-input:focus { box-shadow: none; }

        .guide-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-6);
        }

        .guide-card {
          background: var(--color-white);
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-cream-border);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: all var(--transition-normal);
        }

        .guide-card:hover {
          box-shadow: var(--shadow-lg);
          transform: translateY(-4px);
        }

        .guide-card__img {
          height: 200px;
          overflow: hidden;
          position: relative;
        }

        .guide-card__img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform var(--transition-slow);
        }

        .guide-card:hover .guide-card__img img { transform: scale(1.04); }

        .guide-card__cat-badge {
          position: absolute;
          top: var(--space-3);
          left: var(--space-3);
          background: rgba(250,247,242,0.92);
          backdrop-filter: blur(4px);
          color: var(--color-text-dark);
          font-size: var(--text-xs);
          font-weight: 600;
          padding: var(--space-1) var(--space-3);
          border-radius: var(--radius-full);
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }

        .guide-card__body {
          padding: var(--space-5);
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
          flex: 1;
        }

        .guide-card__title {
          font-family: var(--font-display);
          font-size: var(--text-2xl);
          font-weight: 500;
          line-height: 1.3;
        }

        .guide-card__title a {
          color: var(--color-text-dark);
          transition: color var(--transition-fast);
        }

        .guide-card__title a:hover { color: var(--color-aqua-dark); }

        .guide-card__excerpt {
          font-size: var(--text-sm);
          color: var(--color-text-mid);
          line-height: 1.7;
          flex: 1;
        }

        .guide-card__meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: var(--space-3);
          border-top: 1px solid var(--color-cream-border);
        }

        .guide-card__time {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: var(--text-xs);
          color: var(--color-text-light);
        }

        .guide-card__cta {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: var(--text-xs);
          font-weight: 600;
          color: var(--color-aqua-dark);
          transition: gap var(--transition-fast);
        }

        .guide-card__cta:hover { gap: 8px; }

        .no-results {
          text-align: center;
          padding: var(--space-16);
          color: var(--color-text-mid);
          font-size: var(--text-lg);
        }

        .guide-disclaimer {
          background: rgba(91,191,181,0.06);
          border: 1px solid rgba(91,191,181,0.18);
          border-radius: var(--radius-md);
          padding: var(--space-4) var(--space-5);
          font-size: var(--text-sm);
          color: var(--color-text-mid);
          line-height: 1.7;
          max-width: 800px;
          margin: 0 auto;
        }

        @media (max-width: 1024px) {
          .guide-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 640px) {
          .guide-grid { grid-template-columns: 1fr; }
          .guide-toolbar { flex-direction: column; align-items: stretch; }
          .guide-search-input { min-width: 0; }
        }
      `})]})},Ia=()=>{let{slug:e}=xt(),t=oa.find(t=>t.slug===e),n=oa.filter(t=>t.slug!==e).slice(0,3);if((0,_.useEffect)(()=>{window.scrollTo(0,0)},[e]),!t)return(0,j.jsx)(Ut,{to:`/beslenme-rehberi/`,replace:!0});let r=e=>e.split(/(\*\*.*?\*\*)/g).map((e,t)=>e.startsWith(`**`)&&e.endsWith(`**`)?(0,j.jsx)(`strong`,{children:e.slice(2,-2)},t):(0,j.jsx)(_.Fragment,{children:e},t));return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(Vi,{title:`${t.title} | Diyetisyen Ezgi Onaylı Küp`,description:t.excerpt.substring(0,155),path:`/beslenme-rehberi/${t.slug}`,type:`article`,keywords:t.keywords,publishedTime:t.publishedAt,schemas:[{"@context":`https://schema.org`,"@type":`Article`,headline:t.title,description:t.excerpt.substring(0,155),inLanguage:`tr-TR`,mainEntityOfPage:N(`/beslenme-rehberi/${t.slug}`),author:{"@type":`Person`,"@id":`${M.siteUrl}/#person`,name:M.personName},publisher:{"@type":`Organization`,"@id":`${M.siteUrl}/#clinic`,name:M.brandName},datePublished:t.publishedAt,dateModified:t.updatedAt||t.publishedAt,image:M.defaultOgImage},I([{name:`Ana Sayfa`,path:`/`},{name:`Beslenme Rehberi`,path:`/beslenme-rehberi`},{name:t.title,path:`/beslenme-rehberi/${t.slug}`}])]}),(0,j.jsx)(`div`,{className:`post-back-bar`,children:(0,j.jsx)(`div`,{className:`container`,children:(0,j.jsxs)(O,{to:`/beslenme-rehberi/`,className:`post-back-link`,children:[(0,j.jsx)(ei,{size:16}),` Beslenme Rehberi`]})})}),(0,j.jsxs)(`div`,{className:`post-hero`,children:[(0,j.jsx)(`img`,{src:t.image,alt:t.imageAlt,width:1200,height:600,decoding:`async`,className:`post-hero-img`}),(0,j.jsx)(`div`,{className:`post-hero-overlay`,"aria-hidden":`true`})]}),(0,j.jsxs)(`div`,{className:`container post-layout`,children:[(0,j.jsxs)(`article`,{className:`post-article`,itemScope:!0,itemType:`https://schema.org/Article`,children:[(0,j.jsxs)(`header`,{className:`post-header`,children:[(0,j.jsxs)(`div`,{className:`post-meta`,children:[(0,j.jsx)(`span`,{className:`badge badge-sage`,children:t.category}),(0,j.jsxs)(`span`,{className:`post-read-time`,children:[(0,j.jsx)(di,{size:13}),` `,t.readTime,` dk okuma`]}),(0,j.jsx)(`time`,{dateTime:t.publishedAt,itemProp:`datePublished`,className:`post-date`,children:new Date(t.publishedAt).toLocaleDateString(`tr-TR`,{day:`numeric`,month:`long`,year:`numeric`})})]}),(0,j.jsx)(`h1`,{className:`post-title`,itemProp:`headline`,children:t.title}),(0,j.jsx)(`p`,{className:`post-excerpt`,itemProp:`description`,children:t.excerpt}),(0,j.jsxs)(`div`,{className:`post-author`,itemProp:`author`,itemScope:!0,itemType:`https://schema.org/Person`,children:[(0,j.jsx)(`div`,{className:`post-author__avatar`,children:`EO`}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`span`,{itemProp:`name`,className:`post-author__name`,children:`Diyetisyen Ezgi Onaylı Küp`}),(0,j.jsx)(`span`,{className:`post-author__role`,children:`Diyetisyen`})]})]})]}),(0,j.jsx)(`div`,{className:`post-content`,itemProp:`articleBody`,children:(e=>e.trim().split(`

`).map((e,t)=>{if(e.startsWith(`### `))return(0,j.jsx)(`h3`,{className:`post-h3`,children:e.replace(`### `,``)},t);if(e.startsWith(`## `))return(0,j.jsx)(`h2`,{className:`post-h2`,children:e.replace(`## `,``)},t);if(e.startsWith(`- `)){let n=e.split(`
`).filter(e=>e.startsWith(`- `));return(0,j.jsx)(`ul`,{className:`post-list`,children:n.map((e,t)=>(0,j.jsx)(`li`,{children:r(e.replace(`- `,``))},t))},t)}return e.startsWith(`*`)&&e.endsWith(`*`)&&!e.startsWith(`**`)?(0,j.jsx)(`p`,{className:`post-disclaimer`,children:e.slice(1,-1)},t):(0,j.jsx)(`p`,{className:`post-p`,children:r(e)},t)}))(t.content)}),(0,j.jsxs)(`div`,{className:`post-content-disclaimer`,children:[(0,j.jsx)(`strong`,{children:`⚠️ Önemli Bilgilendirme:`}),` Bu içerik yalnızca genel bilgilendirme amaçlıdır ve bireysel tıbbi tavsiye, tanı veya tedavi yerine geçmez. Sağlığınızla ilgili kararlar için lütfen bir sağlık profesyoneline danışın.`]})]}),(0,j.jsx)(`aside`,{className:`post-sidebar`,"aria-label":`Diğer içerikler`,children:(0,j.jsxs)(`div`,{className:`sidebar-sticky`,children:[(0,j.jsxs)(`div`,{className:`sidebar-card`,children:[(0,j.jsx)(`h3`,{className:`sidebar-title`,children:`Diğer Yazılar`}),(0,j.jsx)(`div`,{className:`sidebar-posts`,children:n.map(e=>(0,j.jsxs)(O,{to:`/beslenme-rehberi/${e.slug}/`,className:`sidebar-post`,children:[(0,j.jsx)(`span`,{className:`sidebar-post__title`,children:e.title}),(0,j.jsxs)(`span`,{className:`sidebar-post__time`,children:[(0,j.jsx)(di,{size:11}),` `,e.readTime,` dk`]})]},e.id))}),(0,j.jsxs)(O,{to:`/beslenme-rehberi/`,className:`btn btn-ghost btn--sm sidebar-all`,children:[`Tüm Yazılar `,(0,j.jsx)(ti,{size:13})]})]}),(0,j.jsxs)(`div`,{className:`sidebar-card sidebar-cta`,children:[(0,j.jsx)(`h3`,{children:`Kişisel danışmanlık almak ister misiniz?`}),(0,j.jsx)(`p`,{children:`Bu içerik genel bilgilendirme amaçlıdır. Kişiye özel destek için benimle iletişime geçebilirsiniz.`}),(0,j.jsx)(O,{to:`/iletisim/`,className:`btn btn-primary btn--sm`,children:`Bilgi Al`})]})]})})]}),(0,j.jsx)(`style`,{children:`
        .post-back-bar {
          padding: calc(var(--navbar-height) + var(--space-4)) 0 var(--space-2);
          background: var(--color-cream);
        }

        .post-back-link {
          display: inline-flex;
          align-items: center;
          gap: var(--space-2);
          font-size: var(--text-sm);
          color: var(--color-text-mid);
          transition: color var(--transition-fast);
        }

        .post-back-link:hover { color: var(--color-aqua-dark); }

        .post-hero {
          height: 380px;
          position: relative;
          overflow: hidden;
        }

        .post-hero-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .post-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, transparent 40%, rgba(250,247,242,0.8) 100%);
        }

        .post-layout {
          display: grid;
          grid-template-columns: 1fr 320px;
          gap: var(--space-12);
          padding-top: var(--space-10);
          padding-bottom: var(--space-16);
          align-items: flex-start;
        }

        .post-article {
          max-width: 720px;
        }

        .post-meta {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          flex-wrap: wrap;
          margin-bottom: var(--space-5);
        }

        .post-read-time {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: var(--text-xs);
          color: var(--color-text-light);
        }

        .post-date {
          font-size: var(--text-xs);
          color: var(--color-text-light);
        }

        .post-title {
          font-family: var(--font-display);
          font-size: var(--text-5xl);
          font-weight: 500;
          line-height: 1.15;
          color: var(--color-text-dark);
          margin-bottom: var(--space-5);
        }

        .post-excerpt {
          font-size: var(--text-xl);
          color: var(--color-text-mid);
          line-height: 1.65;
          border-left: 3px solid var(--color-aqua-light);
          padding-left: var(--space-5);
          margin-bottom: var(--space-6);
          font-style: italic;
        }

        .post-author {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-4) 0;
          border-top: 1px solid var(--color-cream-border);
          border-bottom: 1px solid var(--color-cream-border);
          margin-bottom: var(--space-10);
        }

        .post-author__avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--color-aqua-light), var(--color-aqua));
          color: white;
          font-size: var(--text-xs);
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .post-author__name {
          display: block;
          font-weight: 600;
          font-size: var(--text-sm);
          color: var(--color-text-dark);
        }

        .post-author__role {
          display: block;
          font-size: var(--text-xs);
          color: var(--color-text-light);
        }

        .post-content { line-height: 1.8; }

        .post-h2 {
          font-family: var(--font-display);
          font-size: var(--text-3xl);
          font-weight: 500;
          color: var(--color-text-dark);
          margin: var(--space-8) 0 var(--space-4);
        }

        .post-p {
          font-size: var(--text-lg);
          color: var(--color-text-mid);
          margin-bottom: var(--space-5);
          line-height: 1.8;
        }

        .post-list {
          margin: 0 0 var(--space-5) var(--space-6);
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }

        .post-list li {
          font-size: var(--text-lg);
          color: var(--color-text-mid);
          line-height: 1.7;
          position: relative;
        }

        .post-list li::before {
          content: '🌿';
          position: absolute;
          left: -28px;
          font-size: 0.9rem;
        }

        .post-disclaimer {
          font-size: var(--text-sm);
          color: var(--color-text-light);
          font-style: italic;
          margin-top: var(--space-4);
        }

        .post-content-disclaimer {
          margin-top: var(--space-10);
          background: rgba(232,216,124,0.1);
          border: 1px solid rgba(232,216,124,0.3);
          border-radius: var(--radius-md);
          padding: var(--space-5);
          font-size: var(--text-sm);
          color: var(--color-text-mid);
          line-height: 1.7;
        }

        /* Sidebar */
        .post-sidebar {}

        .sidebar-sticky {
          position: sticky;
          top: calc(var(--navbar-height) + var(--space-4));
          display: flex;
          flex-direction: column;
          gap: var(--space-5);
        }

        .sidebar-card {
          background: var(--color-white);
          border: 1px solid var(--color-cream-border);
          border-radius: var(--radius-lg);
          padding: var(--space-5);
        }

        .sidebar-title {
          font-family: var(--font-display);
          font-size: var(--text-xl);
          font-weight: 500;
          margin-bottom: var(--space-4);
          color: var(--color-text-dark);
        }

        .sidebar-posts {
          display: flex;
          flex-direction: column;
          gap: 0;
          margin-bottom: var(--space-4);
        }

        .sidebar-post {
          display: flex;
          flex-direction: column;
          gap: var(--space-1);
          padding: var(--space-3) 0;
          border-bottom: 1px solid var(--color-cream-border);
          transition: all var(--transition-fast);
          color: var(--color-text-dark);
        }

        .sidebar-post:last-child { border-bottom: none; }
        .sidebar-post:hover { color: var(--color-aqua-dark); }

        .sidebar-post__title {
          font-size: var(--text-sm);
          font-weight: 500;
          line-height: 1.4;
        }

        .sidebar-post__time {
          display: flex;
          align-items: center;
          gap: 3px;
          font-size: var(--text-xs);
          color: var(--color-text-light);
        }

        .sidebar-all {
          width: 100%;
          justify-content: center;
        }

        .sidebar-cta {
          background: linear-gradient(135deg, rgba(91,191,181,0.06), rgba(139,175,136,0.06));
        }

        .sidebar-cta h3 {
          font-family: var(--font-display);
          font-size: var(--text-lg);
          font-weight: 500;
          margin-bottom: var(--space-3);
          color: var(--color-text-dark);
        }

        .sidebar-cta p {
          font-size: var(--text-sm);
          color: var(--color-text-mid);
          line-height: 1.65;
          margin-bottom: var(--space-4);
        }

        @media (max-width: 900px) {
          .post-layout {
            grid-template-columns: 1fr;
          }
          .post-sidebar { order: -1; }
          .sidebar-sticky { position: static; }
          .post-title { font-size: var(--text-4xl); }
          .post-hero { height: 260px; }
        }
      `})]})},La=()=>{let[e,t]=(0,_.useState)({name:``,type:`Online Danışmanlık`,message:``});return(0,_.useEffect)(()=>{let e=document.querySelectorAll(`.reveal`),t=new IntersectionObserver(e=>e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`visible`),t.unobserve(e.target))}),{threshold:.1});return e.forEach(e=>t.observe(e)),()=>t.disconnect()},[]),(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(Vi,{title:`İletişim & Randevu — Yalova Beslenme ve Diyet Ofisi | Dyt. Ezgi Onaylı Küp`,description:`Yalova Diyetisyen Ezgi Onaylı Küp iletişim ve randevu: Bağlarbaşı Mah. Başçılar Sok. No:1 Daire:9 (Life 226) Yalova Merkez. Telefon, WhatsApp ve online danışmanlık başvurusu.`,path:`/iletisim`,keywords:`yalova diyetisyen randevu, yalova diyetisyen telefon, yalova diyetisyen adres, life 226 yalova diyetisyen, ezgi onaylı küp iletişim`,schemas:[P(),I([{name:`Ana Sayfa`,path:`/`},{name:`İletişim`,path:`/iletisim`}])]}),(0,j.jsx)(`header`,{className:`page-header`,children:(0,j.jsxs)(`div`,{className:`container`,children:[(0,j.jsx)(`span`,{className:`badge badge-olive mb-3`,children:`İletişim & Randevu`}),(0,j.jsx)(`h1`,{className:`page-header__title`,children:`Gelin, Birlikte Başlayalım`}),(0,j.jsx)(`p`,{className:`page-header__lead`,children:`Sağlıklı bir beslenme alışkanlığı edinmek için ilk adımı atın. Aşağıdaki kanallardan dilediğinizi seçebilirsiniz.`})]})}),(0,j.jsx)(`section`,{className:`section`,"aria-label":`İletişim formu ve bilgileri`,children:(0,j.jsxs)(`div`,{className:`container contact-layout`,children:[(0,j.jsxs)(`div`,{className:`contact-info reveal`,children:[(0,j.jsx)(`h2`,{className:`contact-info__title`,children:`Nasıl ulaşabilirsiniz?`}),(0,j.jsxs)(`div`,{className:`contact-methods`,children:[(0,j.jsxs)(`a`,{href:`https://wa.me/905542090903`,target:`_blank`,rel:`noopener noreferrer`,className:`contact-method contact-method--whatsapp`,id:`contact-whatsapp`,children:[(0,j.jsx)(`div`,{className:`contact-method__icon`,children:(0,j.jsx)(vi,{size:22})}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`strong`,{children:`WhatsApp`}),(0,j.jsx)(`span`,{children:`Hızlı yanıt için tercih edilir`})]})]}),(0,j.jsxs)(`a`,{href:`tel:+905542090903`,className:`contact-method`,id:`contact-phone`,children:[(0,j.jsx)(`div`,{className:`contact-method__icon`,children:(0,j.jsx)(xi,{size:22})}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`strong`,{children:`Telefon`}),(0,j.jsx)(`span`,{children:`+90 (554) 209 09 03`})]})]}),(0,j.jsxs)(`a`,{href:`mailto:dytezgionayli@gmail.com`,className:`contact-method`,id:`contact-email`,children:[(0,j.jsx)(`div`,{className:`contact-method__icon`,children:(0,j.jsx)(gi,{size:22})}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`strong`,{children:`E-posta`}),(0,j.jsx)(`span`,{children:`dytezgionayli@gmail.com`})]})]}),(0,j.jsxs)(`a`,{href:`https://www.instagram.com/diyetisyenezgionayli/`,target:`_blank`,rel:`noopener noreferrer`,className:`contact-method`,id:`contact-instagram`,children:[(0,j.jsx)(`div`,{className:`contact-method__icon`,children:(0,j.jsx)(fi,{size:22})}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`strong`,{children:`Instagram`}),(0,j.jsx)(`span`,{children:`@diyetisyenezgionayli`})]})]})]}),(0,j.jsxs)(`div`,{className:`clinic-info`,children:[(0,j.jsxs)(`h3`,{className:`clinic-info__title`,children:[(0,j.jsx)(A,{size:16}),`Ofis Bilgileri`]}),(0,j.jsxs)(`a`,{href:`https://maps.google.com/?q=Ba%C4%9Flarba%C5%9F%C4%B1+Mahallesi+Ba%C5%9F%C3%A7%C4%B1lar+Sokak+No:1+Life+226+Yalova`,target:`_blank`,rel:`noopener noreferrer`,className:`clinic-info__address clinic-info__address--link`,title:`Google Haritalar'da aç`,children:[`Bağlarbaşı Mah. Başçılar Sok. No:1 Daire:9 (Life 226)`,(0,j.jsx)(`br`,{}),`Yalova`,(0,j.jsx)(`span`,{className:`clinic-info__map-hint`,children:`Haritada Göster ↗`})]}),(0,j.jsxs)(`div`,{className:`clinic-hours`,children:[(0,j.jsx)(di,{size:14}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`strong`,{children:`Çalışma Saatleri`}),(0,j.jsx)(`span`,{children:`Bilgi için iletişime geçin`})]})]})]}),(0,j.jsx)(`div`,{className:`contact-note`,children:(0,j.jsxs)(`p`,{children:[(0,j.jsx)(`strong`,{children:`Başvuru Niteliği:`}),` İletişim formu ve mesajlaşma kanalları aracılığıyla yapılan başvurular `,(0,j.jsx)(`em`,{children:`bilgi talebi`}),` niteliğindedir; randevu oluşturmaz. Değerlendirme sonrasında sizinle iletişime geçilir.`]})})]}),(0,j.jsxs)(`div`,{className:`contact-form-wrapper reveal`,children:[(0,j.jsx)(`h2`,{className:`contact-form__title`,children:`WhatsApp ile Mesaj Gönderin`}),(0,j.jsx)(`p`,{className:`contact-form__subtitle`,children:`Aşağıdaki formu doldurup gönderdiğinizde mesajınız doğrudan WhatsApp üzerinden Ezgi Onaylı Küp'e iletilecektir.`}),(0,j.jsxs)(`form`,{onSubmit:t=>{t.preventDefault();let n=[`Merhaba Ezgi Hanım, web sitenizden ulaşıyorum.`,``,`*İsim:* ${e.name.trim()||`Belirtilmedi`}`,`*Konu:* ${e.type}`,`*Mesaj:* ${e.message.trim()||`Bilgi almak istiyorum.`}`].join(`
`),r=`https://api.whatsapp.com/send?phone=905542090903&text=${encodeURIComponent(n)}`;window.open(r,`_blank`,`noopener,noreferrer`)},className:`contact-form`,noValidate:!0,children:[(0,j.jsxs)(`div`,{className:`form-group`,children:[(0,j.jsx)(`label`,{htmlFor:`contact-name`,className:`form-label`,children:`Adınız Soyadınız *`}),(0,j.jsx)(`input`,{id:`contact-name`,type:`text`,className:`form-input`,placeholder:`Adınız Soyadınız`,value:e.name,onChange:n=>t({...e,name:n.target.value}),required:!0})]}),(0,j.jsxs)(`div`,{className:`form-group`,children:[(0,j.jsx)(`label`,{htmlFor:`contact-type`,className:`form-label`,children:`Danışmanlık / Konu Türü`}),(0,j.jsxs)(`select`,{id:`contact-type`,className:`form-select`,value:e.type,onChange:n=>t({...e,type:n.target.value}),children:[(0,j.jsx)(`option`,{value:`Online Danışmanlık`,children:`Online Danışmanlık`}),(0,j.jsx)(`option`,{value:`Yüz Yüze Danışmanlık (Yalova)`,children:`Yüz Yüze Danışmanlık (Yalova)`}),(0,j.jsx)(`option`,{value:`Kilo Yönetimi & Beslenme`,children:`Kilo Yönetimi & Beslenme`}),(0,j.jsx)(`option`,{value:`Akademi İçerikleri`,children:`Akademi İçerikleri`}),(0,j.jsx)(`option`,{value:`Diğer Sorular`,children:`Diğer Sorular`})]})]}),(0,j.jsxs)(`div`,{className:`form-group`,children:[(0,j.jsx)(`label`,{htmlFor:`contact-message`,className:`form-label`,children:`Mesajınız / Notunuz`}),(0,j.jsx)(`textarea`,{id:`contact-message`,className:`form-textarea`,placeholder:`Hedeflerinizden, sormak istediklerinizden veya randevu talebinizden bahsedin...`,value:e.message,onChange:n=>t({...e,message:n.target.value}),rows:4})]}),(0,j.jsxs)(`button`,{type:`submit`,className:`btn btn-primary btn--lg`,id:`contact-form-submit`,style:{backgroundColor:`#25D366`,borderColor:`#25D366`,color:`#fff`},children:[(0,j.jsx)(vi,{size:18}),`WhatsApp'ta Sohbeti Başlat`]}),(0,j.jsxs)(`p`,{style:{fontSize:`var(--text-xs)`,color:`var(--color-text-light)`,lineHeight:1.6},children:[`Bu form web sitesine veri kaydetmez; yalnızca cihazınızda WhatsApp mesajı başlatır. Lütfen ön iletişim aşamasında özel nitelikli sağlık bilgisi paylaşmayınız. Detaylar için`,` `,(0,j.jsx)(O,{to:`/kvkk/`,style:{color:`var(--color-aqua-dark)`,textDecoration:`underline`},children:`KVKK Aydınlatma Metni`}),`’ni inceleyebilirsiniz.`]})]})]})]})}),(0,j.jsx)(`style`,{children:`
        .contact-layout {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: var(--space-16);
          align-items: flex-start;
        }

        .contact-info__title,
        .contact-form__title {
          font-family: var(--font-display);
          font-size: var(--text-3xl);
          font-weight: 500;
          margin-bottom: var(--space-6);
          color: var(--color-text-dark);
        }

        .contact-form__subtitle {
          font-size: var(--text-base);
          color: var(--color-text-mid);
          margin-bottom: var(--space-8);
          line-height: 1.65;
        }

        .contact-methods {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
          margin-bottom: var(--space-8);
        }

        .contact-method {
          display: flex;
          align-items: center;
          gap: var(--space-4);
          padding: var(--space-4) var(--space-5);
          background: var(--color-cream);
          border: 1px solid var(--color-cream-border);
          border-radius: var(--radius-lg);
          transition: all var(--transition-normal);
          color: var(--color-text-dark);
        }

        .contact-method:hover {
          border-color: var(--color-aqua);
          background: rgba(91,191,181,0.04);
          transform: translateX(4px);
          box-shadow: var(--shadow-md);
        }

        .contact-method--whatsapp:hover {
          border-color: #25D366;
          background: rgba(37,211,102,0.04);
        }

        .contact-method__icon {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: rgba(91,191,181,0.12);
          color: var(--color-aqua-dark);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .contact-method--whatsapp .contact-method__icon {
          background: rgba(37,211,102,0.12);
          color: #25D366;
        }

        .contact-method div {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .contact-method strong {
          font-weight: 600;
          font-size: var(--text-sm);
        }

        .contact-method span {
          font-size: var(--text-sm);
          color: var(--color-text-mid);
        }

        .clinic-info {
          background: var(--color-cream-dark);
          border-radius: var(--radius-lg);
          padding: var(--space-5);
          margin-bottom: var(--space-6);
        }

        .clinic-info__title {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-family: var(--font-display);
          font-size: var(--text-xl);
          font-weight: 500;
          margin-bottom: var(--space-3);
          color: var(--color-text-dark);
        }

        .clinic-info__title svg { color: var(--color-aqua); }

        .clinic-info__address {
          display: block;
          font-size: var(--text-base);
          color: var(--color-text-mid);
          line-height: 1.65;
          margin-bottom: var(--space-4);
          text-decoration: none;
          transition: color var(--transition-fast);
        }

        .clinic-info__address--link:hover {
          color: var(--color-aqua-dark);
        }

        .clinic-info__map-hint {
          display: block;
          margin-top: 4px;
          font-size: var(--text-xs);
          color: var(--color-aqua);
          font-weight: 600;
        }

        .clinic-hours {
          display: flex;
          align-items: flex-start;
          gap: var(--space-3);
        }

        .clinic-hours svg { color: var(--color-aqua); margin-top: 2px; flex-shrink: 0; }

        .clinic-hours div {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .clinic-hours strong { font-weight: 600; font-size: var(--text-sm); }
        .clinic-hours span { font-size: var(--text-sm); color: var(--color-text-mid); }

        .contact-note {
          background: rgba(91,191,181,0.06);
          border: 1px solid rgba(91,191,181,0.18);
          border-radius: var(--radius-md);
          padding: var(--space-4);
          font-size: var(--text-sm);
          color: var(--color-text-mid);
          line-height: 1.7;
        }

        .contact-note em { color: var(--color-aqua-dark); font-style: italic; }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }

        .form-success {
          text-align: center;
          padding: var(--space-12);
        }

        .form-success__icon {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          background: rgba(91,191,181,0.15);
          color: var(--color-aqua-dark);
          font-size: var(--text-2xl);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto var(--space-5);
          border: 2px solid rgba(91,191,181,0.3);
        }

        .form-success h3 {
          font-family: var(--font-display);
          font-size: var(--text-3xl);
          margin-bottom: var(--space-3);
        }

        .form-success p { color: var(--color-text-mid); font-size: var(--text-lg); }

        @media (max-width: 900px) {
          .contact-layout { grid-template-columns: 1fr; }
        }
      `})]})},Ra=()=>(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(Vi,{title:`KVKK Aydınlatma Metni | Diyetisyen Ezgi Onaylı Küp`,description:`Diyetisyen Ezgi Onaylı Küp 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında web sitesi aydınlatma metni.`,path:`/kvkk`,canonicalPath:`/kvkk`,schemas:[I([{name:`Ana Sayfa`,path:`/`},{name:`KVKK Aydınlatma Metni`,path:`/kvkk`}])]}),(0,j.jsx)(`article`,{style:{paddingTop:`calc(var(--navbar-height) + 3.5rem)`,paddingBottom:`5rem`},children:(0,j.jsxs)(`div`,{className:`container`,style:{maxWidth:820},children:[(0,j.jsx)(`p`,{className:`section-eyebrow`,style:{marginBottom:`0.75rem`},children:`6698 Sayılı Kanun Kapsamında`}),(0,j.jsx)(`h1`,{style:{fontFamily:`var(--font-display)`,fontSize:`var(--text-4xl)`,marginBottom:`1rem`},children:`KVKK Aydınlatma Metni`}),(0,j.jsx)(`p`,{style:{fontSize:`var(--text-sm)`,color:`var(--color-text-light)`,marginBottom:`2.5rem`},children:`Son güncelleme: Aralık 2026`}),(0,j.jsxs)(`div`,{style:{color:`var(--color-text-mid)`,lineHeight:1.85,fontSize:`var(--text-base)`,display:`flex`,flexDirection:`column`,gap:`1.25rem`},children:[(0,j.jsxs)(`p`,{children:[`Bu aydınlatma metni, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) m. 10 ve Aydınlatma Yükümlülüğünün Yerine Getirilmesinde Uyulacak Usul ve Esaslar Hakkında Tebliğ uyarınca, veri sorumlusu sıfatıyla `,(0,j.jsxs)(`strong`,{children:[`Diyetisyen `,M.personName]}),` tarafından web sitesi ziyaretçilerini bilgilendirmek amacıyla hazırlanmıştır.`]}),(0,j.jsxs)(`section`,{children:[(0,j.jsx)(`h2`,{style:{fontFamily:`var(--font-display)`,fontSize:`var(--text-2xl)`,margin:`1rem 0 0.75rem`,color:`var(--color-text-dark)`},children:`1. Veri Sorumlusunun Kimliği`}),(0,j.jsxs)(`p`,{children:[(0,j.jsx)(`strong`,{children:`Veri Sorumlusu:`}),` Diyetisyen `,M.personName,(0,j.jsx)(`br`,{}),(0,j.jsx)(`strong`,{children:`Adres:`}),` `,M.address.streetAddress,`, `,M.address.postalCode,` `,M.address.addressLocality,(0,j.jsx)(`br`,{}),(0,j.jsx)(`strong`,{children:`Telefon:`}),` `,M.phoneDisplay,(0,j.jsx)(`br`,{}),(0,j.jsx)(`strong`,{children:`E-posta:`}),` `,M.email]})]}),(0,j.jsxs)(`section`,{children:[(0,j.jsx)(`h2`,{style:{fontFamily:`var(--font-display)`,fontSize:`var(--text-2xl)`,margin:`1rem 0 0.75rem`,color:`var(--color-text-dark)`},children:`2. Web Sitesinin Veri İşleme Yapısı (Kayıt Tutulmaması)`}),(0,j.jsxs)(`p`,{children:[(0,j.jsx)(`strong`,{children:M.siteUrl}),` adresi statik bir bilgilendirme sitesidir. Web sitemizde üyelik sistemi, kullanıcı hesabı, e-posta bülteni aboneliği, reklam/analitik takip çerezi veya sunucu taraflı bir form veritabanı `,(0,j.jsx)(`strong`,{children:`bulunmamaktadır`}),`. Ziyaretçilerden gereksiz kişisel veri toplanmaz ve site sunucularında kişisel veri saklanmaz.`]}),(0,j.jsxs)(`p`,{style:{marginTop:`0.75rem`},children:[`İletişim ve Online Danışmanlık sayfalarında yer alan formlar, girdiğiniz bilgileri web sitesine kaydetmez; yalnızca sizin gönder komutunuzla kendi cihazınızda `,(0,j.jsx)(`strong`,{children:`WhatsApp`}),` sohbet ekranını açmak üzere mesaj taslağı oluşturur.`]})]}),(0,j.jsxs)(`section`,{children:[(0,j.jsx)(`h2`,{style:{fontFamily:`var(--font-display)`,fontSize:`var(--text-2xl)`,margin:`1rem 0 0.75rem`,color:`var(--color-text-dark)`},children:`3. Kendi Talebinizle İlettiğiniz Kişisel Veriler ve İşleme Amaçları`}),(0,j.jsx)(`p`,{children:`Telefon, WhatsApp veya e-posta kanalları üzerinden bizimle kendi iradenizle iletişime geçmeniz halinde paylaştığınız ad-soyad, telefon numarası, e-posta adresi, şehir ve talep mesajı içerikleri yalnızca:`}),(0,j.jsxs)(`ul`,{style:{paddingLeft:`1.25rem`,marginTop:`0.5rem`,display:`flex`,flexDirection:`column`,gap:`0.35rem`},children:[(0,j.jsx)(`li`,{children:`Bilgi taleplerinizin yanıtlanması ve iletişim faaliyetlerinin yürütülmesi,`}),(0,j.jsx)(`li`,{children:`Talep etmeniz halinde yüz yüze veya online beslenme danışmanlığı randevusunun planlanması,`}),(0,j.jsx)(`li`,{children:`İlgili mevzuattan doğan yasal yükümlülüklerin yerine getirilmesi`})]}),(0,j.jsx)(`p`,{style:{marginTop:`0.5rem`},children:`amaçlarıyla sınırlı ve ölçülü olarak işlenmektedir. Ticari elektronik ileti, toplu e-posta veya tanıtım mesajı gönderimi yapılmamaktadır.`})]}),(0,j.jsxs)(`section`,{children:[(0,j.jsx)(`h2`,{style:{fontFamily:`var(--font-display)`,fontSize:`var(--text-2xl)`,margin:`1rem 0 0.75rem`,color:`var(--color-text-dark)`},children:`4. Toplama Yöntemi ve Hukuki Sebep`}),(0,j.jsx)(`p`,{children:`Kişisel verileriniz; telefon araması, WhatsApp mesajı veya e-posta yoluyla tamamen sizin tarafınızdan iletilmesi suretiyle elektronik veya sözlü ortamda elde edilir. Bu veriler KVKK m. 5/2-c (bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması), m. 5/2-ç (veri sorumlusunun hukuki yükümlülüğünü yerine getirmesi) ve m. 5/2-f (ilgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla meşru menfaat) hukuki sebeplerine dayanılarak işlenir. Ön iletişim aşamasında sağlık bilgisi paylaşmamanız önerilir; danışmanlık sürecinde paylaşılan sağlık verileri ise yalnızca KVKK m. 6 kapsamında açık rızanız ve ilgili sağlık mevzuatı çerçevesinde işlenir.`})]}),(0,j.jsxs)(`section`,{children:[(0,j.jsx)(`h2`,{style:{fontFamily:`var(--font-display)`,fontSize:`var(--text-2xl)`,margin:`1rem 0 0.75rem`,color:`var(--color-text-dark)`},children:`5. Kişisel Verilerin Aktarılması ve Yurt Dışı Altyapılar`}),(0,j.jsxs)(`p`,{children:[`İlettiğiniz bilgiler üçüncü kişi veya reklam/pazarlama kuruluşlarıyla paylaşılmaz, satılmaz. Ancak iletişim tercihiniz doğrultusunda `,(0,j.jsx)(`strong`,{children:`WhatsApp (WhatsApp LLC / Meta)`}),` veya e-posta servisi üzerinden mesaj göndermeniz halinde, söz konusu haberleşme bu platformların kendi gizlilik politikaları ve yurt dışı sunucuları üzerinden gerçekleşmektedir. Yurt dışı tabanlı mesajlaşma uygulamalarını kullanmak istememeniz halinde doğrudan `,(0,j.jsx)(`strong`,{children:M.phoneDisplay}),` numaralı telefon hattından ulaşabilirsiniz.`]})]}),(0,j.jsxs)(`section`,{children:[(0,j.jsx)(`h2`,{style:{fontFamily:`var(--font-display)`,fontSize:`var(--text-2xl)`,margin:`1rem 0 0.75rem`,color:`var(--color-text-dark)`},children:`6. Saklama Süresi ve İmha`}),(0,j.jsx)(`p`,{children:`Ön bilgi talebi niteliğindeki iletişim kayıtları, talebin yanıtlanması ve makul iletişim sürecinin tamamlanmasının ardından; danışmanlık ilişkisi kurulması halinde ise ilgili sağlık ve vergi mevzuatının öngördüğü yasal saklama süreleri boyunca muhafaza edilir, süre sonunda silinir veya yok edilir.`})]}),(0,j.jsxs)(`section`,{children:[(0,j.jsx)(`h2`,{style:{fontFamily:`var(--font-display)`,fontSize:`var(--text-2xl)`,margin:`1rem 0 0.75rem`,color:`var(--color-text-dark)`},children:`7. KVKK m. 11 Kapsamındaki Haklarınız ve Başvuru`}),(0,j.jsx)(`p`,{children:`KVKK’nın 11. maddesi uyarınca; kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, eksik veya yanlış işlenmişse düzeltilmesini isteme, kanunda öngörülen şartlar çerçevesinde silinmesini veya yok edilmesini talep etme ve zarara uğramanız halinde giderilmesini isteme haklarına sahipsiniz.`}),(0,j.jsxs)(`p`,{style:{marginTop:`0.75rem`},children:[`Haklarınıza ilişkin taleplerinizi `,(0,j.jsx)(`strong`,{children:M.email}),` e-posta adresine veya`,` `,(0,j.jsxs)(`strong`,{children:[M.address.streetAddress,`, `,M.address.postalCode,` `,M.address.addressLocality]}),` `,`adresine yazılı olarak iletebilirsiniz. Başvurularınız en geç 30 gün içinde ücretsiz olarak sonuçlandırılır.`]})]}),(0,j.jsxs)(`p`,{style:{marginTop:`1rem`,fontSize:`var(--text-sm)`,color:`var(--color-text-light)`},children:[`İlgili belgeler:`,` `,(0,j.jsx)(O,{to:`/gizlilik/`,style:{color:`var(--color-aqua-dark)`,textDecoration:`underline`},children:`Gizlilik Politikası`}),` `,`·`,` `,(0,j.jsx)(O,{to:`/cerez/`,style:{color:`var(--color-aqua-dark)`,textDecoration:`underline`},children:`Çerez Politikası`})]})]})]})})]}),za=()=>(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(Vi,{title:`Gizlilik Politikası | Diyetisyen Ezgi Onaylı Küp`,description:`Diyetisyen Ezgi Onaylı Küp web sitesi gizlilik politikası: veri minimizasyonu, statik yayın altyapısı ve üçüncü taraf bağlantılar.`,path:`/gizlilik`,canonicalPath:`/gizlilik`,schemas:[I([{name:`Ana Sayfa`,path:`/`},{name:`Gizlilik Politikası`,path:`/gizlilik`}])]}),(0,j.jsx)(`article`,{style:{paddingTop:`calc(var(--navbar-height) + 3.5rem)`,paddingBottom:`5rem`},children:(0,j.jsxs)(`div`,{className:`container`,style:{maxWidth:820},children:[(0,j.jsx)(`p`,{className:`section-eyebrow`,style:{marginBottom:`0.75rem`},children:`Veri Minimizasyonu & Gizlilik`}),(0,j.jsx)(`h1`,{style:{fontFamily:`var(--font-display)`,fontSize:`var(--text-4xl)`,marginBottom:`1rem`},children:`Gizlilik Politikası`}),(0,j.jsx)(`p`,{style:{fontSize:`var(--text-sm)`,color:`var(--color-text-light)`,marginBottom:`2.5rem`},children:`Son güncelleme: Aralık 2026`}),(0,j.jsxs)(`div`,{style:{color:`var(--color-text-mid)`,lineHeight:1.85,fontSize:`var(--text-base)`,display:`flex`,flexDirection:`column`,gap:`1.25rem`},children:[(0,j.jsxs)(`p`,{children:[(0,j.jsxs)(`strong`,{children:[`Diyetisyen `,M.personName]}),` olarak ziyaretçilerimizin gizliliğine önem veriyoruz. Bu politika, `,(0,j.jsx)(`strong`,{children:M.siteUrl}),` adresini ziyaret ettiğinizde hangi teknik verilerin işlendiğini ve gizliliğinizin nasıl korunduğunu açıklar.`]}),(0,j.jsxs)(`section`,{children:[(0,j.jsx)(`h2`,{style:{fontFamily:`var(--font-display)`,fontSize:`var(--text-2xl)`,margin:`1rem 0 0.75rem`,color:`var(--color-text-dark)`},children:`1. Kişisel Veri Toplamama İlkesi`}),(0,j.jsx)(`p`,{children:`Web sitemiz statik HTML/CSS/JavaScript dosyalarından oluşur. Sitemizde herhangi bir veritabanı, üyelik paneli, e-posta bülteni listesi, ödeme altyapısı veya ziyaretçi profilleme sistemi bulunmamaktadır. İletişim ve Online Danışmanlık sayfalarındaki formlar yalnızca tarayıcınızda bir WhatsApp mesaj taslağı oluşturur ve hiçbir veriyi site sunucusuna kaydetmez.`})]}),(0,j.jsxs)(`section`,{children:[(0,j.jsx)(`h2`,{style:{fontFamily:`var(--font-display)`,fontSize:`var(--text-2xl)`,margin:`1rem 0 0.75rem`,color:`var(--color-text-dark)`},children:`2. Barındırma ve Teknik İçerik Sağlayıcıları`}),(0,j.jsx)(`p`,{children:`Sayfaların güvenli şekilde görüntülenebilmesi (HTTPS) ve güncel sosyal/harita içeriklerinin yüklenebilmesi için tarayıcınız aşağıdaki dış servislerle doğrudan teknik bağlantı kurar (IP adresi ve standart tarayıcı başlıkları teknik gereklilik olarak bu sunuculara iletilir):`}),(0,j.jsxs)(`ul`,{style:{paddingLeft:`1.25rem`,marginTop:`0.5rem`,display:`flex`,flexDirection:`column`,gap:`0.35rem`},children:[(0,j.jsxs)(`li`,{children:[(0,j.jsx)(`strong`,{children:`GitHub Pages:`}),` Web sitesinin statik dosya barındırma ve SSL/HTTPS dağıtım altyapısı.`]}),(0,j.jsxs)(`li`,{children:[(0,j.jsx)(`strong`,{children:`Google Fonts:`}),` Sayfa yazı tiplerinin yüklenmesi.`]}),(0,j.jsxs)(`li`,{children:[(0,j.jsx)(`strong`,{children:`Behold (behold.so):`}),` Resmi Instagram hesabımızdaki herkese açık gönderilerin görüntülenmesi.`]}),(0,j.jsxs)(`li`,{children:[(0,j.jsx)(`strong`,{children:`Featurable (featurable.com):`}),` Google Haritalar’daki güncel değerlendirme özetinin görüntülenmesi.`]})]})]}),(0,j.jsxs)(`section`,{children:[(0,j.jsx)(`h2`,{style:{fontFamily:`var(--font-display)`,fontSize:`var(--text-2xl)`,margin:`1rem 0 0.75rem`,color:`var(--color-text-dark)`},children:`3. Harici Bağlantılar`}),(0,j.jsx)(`p`,{children:`Sitemizde WhatsApp, Instagram, LinkedIn ve Google Haritalar gibi harici platformlara yönlendiren bağlantılar yer almaktadır. Bu bağlantılara tıkladığınızda ilgili platformların kendi gizlilik politikaları geçerli olur.`})]}),(0,j.jsxs)(`section`,{children:[(0,j.jsx)(`h2`,{style:{fontFamily:`var(--font-display)`,fontSize:`var(--text-2xl)`,margin:`1rem 0 0.75rem`,color:`var(--color-text-dark)`},children:`4. İletişim`}),(0,j.jsxs)(`p`,{children:[`Gizlilik politikamızla ilgili sorularınız için `,(0,j.jsx)(`strong`,{children:M.email}),` veya`,` `,(0,j.jsx)(`strong`,{children:M.phoneDisplay}),` üzerinden bizimle iletişime geçebilirsiniz.`]})]}),(0,j.jsxs)(`p`,{style:{marginTop:`1rem`,fontSize:`var(--text-sm)`,color:`var(--color-text-light)`},children:[`İlgili belgeler:`,` `,(0,j.jsx)(O,{to:`/kvkk/`,style:{color:`var(--color-aqua-dark)`,textDecoration:`underline`},children:`KVKK Aydınlatma Metni`}),` `,`·`,` `,(0,j.jsx)(O,{to:`/cerez/`,style:{color:`var(--color-aqua-dark)`,textDecoration:`underline`},children:`Çerez Politikası`})]})]})]})})]}),Ba=()=>(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(Vi,{title:`Çerez Politikası | Diyetisyen Ezgi Onaylı Küp`,description:`Diyetisyen Ezgi Onaylı Küp web sitesi çerez politikası: reklam, analitik veya profilleme çerezi kullanılmamaktadır.`,path:`/cerez`,canonicalPath:`/cerez`,schemas:[I([{name:`Ana Sayfa`,path:`/`},{name:`Çerez Politikası`,path:`/cerez`}])]}),(0,j.jsx)(`article`,{style:{paddingTop:`calc(var(--navbar-height) + 3.5rem)`,paddingBottom:`5rem`},children:(0,j.jsxs)(`div`,{className:`container`,style:{maxWidth:820},children:[(0,j.jsx)(`p`,{className:`section-eyebrow`,style:{marginBottom:`0.75rem`},children:`Çerez Kullanımı Hakkında`}),(0,j.jsx)(`h1`,{style:{fontFamily:`var(--font-display)`,fontSize:`var(--text-4xl)`,marginBottom:`1rem`},children:`Çerez Politikası`}),(0,j.jsx)(`p`,{style:{fontSize:`var(--text-sm)`,color:`var(--color-text-light)`,marginBottom:`2.5rem`},children:`Son güncelleme: Aralık 2026`}),(0,j.jsxs)(`div`,{style:{color:`var(--color-text-mid)`,lineHeight:1.85,fontSize:`var(--text-base)`,display:`flex`,flexDirection:`column`,gap:`1.25rem`},children:[(0,j.jsxs)(`p`,{children:[(0,j.jsx)(`strong`,{children:M.siteUrl}),` web sitesi, ziyaretçileri izleyen veya profilleyen çerezler kullanmadan çalışacak şekilde tasarlanmıştır.`]}),(0,j.jsxs)(`section`,{children:[(0,j.jsx)(`h2`,{style:{fontFamily:`var(--font-display)`,fontSize:`var(--text-2xl)`,margin:`1rem 0 0.75rem`,color:`var(--color-text-dark)`},children:`1. Birinci Taraf Çerez Kullanmıyoruz`}),(0,j.jsxs)(`p`,{children:[`Web sitemiz tarafından tarayıcınıza herhangi bir `,(0,j.jsx)(`strong`,{children:`reklam, pazarlama, hedefleme, oturum veya analitik çerezi`}),` (Google Analytics, Meta Pixel vb.) yerleştirilmemektedir.`]})]}),(0,j.jsxs)(`section`,{children:[(0,j.jsx)(`h2`,{style:{fontFamily:`var(--font-display)`,fontSize:`var(--text-2xl)`,margin:`1rem 0 0.75rem`,color:`var(--color-text-dark)`},children:`2. Üçüncü Taraf Gömülü İçerikler`}),(0,j.jsxs)(`p`,{children:[`Ana sayfada yer alan Instagram akışı (`,(0,j.jsx)(`strong`,{children:`Behold`}),`), Google değerlendirme özeti (`,(0,j.jsx)(`strong`,{children:`Featurable`}),`) ve yazı tipi yüklemeleri (`,(0,j.jsx)(`strong`,{children:`Google Fonts`}),`) ilgili üçüncü taraf sunucularından doğrudan çekilir. Ayrıca WhatsApp, Instagram veya Google Haritalar bağlantılarına tıklayarak sitemizden ayrıldığınızda ilgili platformlar kendi çerez politikalarını uygulayabilir.`]})]}),(0,j.jsxs)(`section`,{children:[(0,j.jsx)(`h2`,{style:{fontFamily:`var(--font-display)`,fontSize:`var(--text-2xl)`,margin:`1rem 0 0.75rem`,color:`var(--color-text-dark)`},children:`3. Tarayıcı Ayarlarınız`}),(0,j.jsx)(`p`,{children:`Tarayıcınızın gizlilik ve güvenlik ayarları üzerinden üçüncü taraf çerezlerini dilediğiniz zaman engelleyebilir veya silebilirsiniz. Çerezleri devre dışı bırakmanız web sitemizin temel içeriğini okumanızı engellemez.`})]}),(0,j.jsxs)(`p`,{style:{marginTop:`1rem`,fontSize:`var(--text-sm)`,color:`var(--color-text-light)`},children:[`İlgili belgeler:`,` `,(0,j.jsx)(O,{to:`/kvkk/`,style:{color:`var(--color-aqua-dark)`,textDecoration:`underline`},children:`KVKK Aydınlatma Metni`}),` `,`·`,` `,(0,j.jsx)(O,{to:`/gizlilik/`,style:{color:`var(--color-aqua-dark)`,textDecoration:`underline`},children:`Gizlilik Politikası`})]})]})]})})]});function Va(){return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(Vi,{title:`Sayfa Bulunamadı | Diyetisyen Ezgi Onaylı Küp`,description:`Aradığınız sayfa mevcut değil.`,noindex:!0}),(0,j.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,justifyContent:`center`,minHeight:`60vh`,gap:`1.5rem`,textAlign:`center`,paddingTop:`var(--navbar-height)`},children:[(0,j.jsx)(`div`,{style:{fontSize:`4rem`},children:`🌿`}),(0,j.jsx)(`h1`,{style:{fontFamily:`var(--font-display)`,fontSize:`var(--text-4xl)`},children:`Sayfa Bulunamadı`}),(0,j.jsx)(`p`,{style:{color:`var(--color-text-mid)`},children:`Aradığınız sayfa mevcut değil.`}),(0,j.jsx)(O,{to:`/`,className:`btn btn-primary`,children:`Ana Sayfaya Dön`})]})]})}function Ha(){return(0,j.jsx)(Fi,{children:(0,j.jsxs)(Kt,{children:[(0,j.jsx)(Wt,{path:`/`,element:(0,j.jsx)(va,{})}),(0,j.jsx)(Wt,{path:`/hakkimda`,element:(0,j.jsx)(Sa,{})}),(0,j.jsx)(Wt,{path:`/danismanlik`,element:(0,j.jsx)(Ea,{})}),(0,j.jsx)(Wt,{path:`/online-danismanlik`,element:(0,j.jsx)(ka,{})}),(0,j.jsx)(Wt,{path:`/akademi`,element:(0,j.jsx)(Pa,{})}),(0,j.jsx)(Wt,{path:`/beslenme-rehberi`,element:(0,j.jsx)(Fa,{})}),(0,j.jsx)(Wt,{path:`/beslenme-rehberi/:slug`,element:(0,j.jsx)(Ia,{})}),(0,j.jsx)(Wt,{path:`/iletisim`,element:(0,j.jsx)(La,{})}),(0,j.jsx)(Wt,{path:`/kvkk`,element:(0,j.jsx)(Ra,{})}),(0,j.jsx)(Wt,{path:`/gizlilik`,element:(0,j.jsx)(za,{})}),(0,j.jsx)(Wt,{path:`/cerez`,element:(0,j.jsx)(Ba,{})}),(0,j.jsx)(Wt,{path:`*`,element:(0,j.jsx)(Va,{})})]})})}function Ua(){return(0,j.jsx)(Ar,{children:(0,j.jsx)(jn,{basename:`/`,children:(0,j.jsx)(Ha,{})})})}document.head.querySelectorAll(`[data-prerender="true"]`).forEach(e=>e.remove()),(0,v.createRoot)(document.getElementById(`root`)).render((0,j.jsx)(_.StrictMode,{children:(0,j.jsx)(Ua,{})}));