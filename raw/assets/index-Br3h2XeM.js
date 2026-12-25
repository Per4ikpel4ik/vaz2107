(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const c of o)if(c.type==="childList")for(const u of c.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&a(u)}).observe(document,{childList:!0,subtree:!0});function e(o){const c={};return o.integrity&&(c.integrity=o.integrity),o.referrerPolicy&&(c.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?c.credentials="include":o.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function a(o){if(o.ep)return;o.ep=!0;const c=e(o);fetch(o.href,c)}})();var Hd={exports:{}},Bl={};var S1;function yy(){if(S1)return Bl;S1=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function e(a,o,c){var u=null;if(c!==void 0&&(u=""+c),o.key!==void 0&&(u=""+o.key),"key"in o){c={};for(var d in o)d!=="key"&&(c[d]=o[d])}else c=o;return o=c.ref,{$$typeof:r,type:a,key:u,ref:o!==void 0?o:null,props:c}}return Bl.Fragment=t,Bl.jsx=e,Bl.jsxs=e,Bl}var b1;function Sy(){return b1||(b1=1,Hd.exports=yy()),Hd.exports}var B=Sy(),Gd={exports:{}},me={};var E1;function by(){if(E1)return me;E1=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),e=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),x=Symbol.iterator;function M(I){return I===null||typeof I!="object"?null:(I=x&&I[x]||I["@@iterator"],typeof I=="function"?I:null)}var y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,_={};function S(I,W,lt){this.props=I,this.context=W,this.refs=_,this.updater=lt||y}S.prototype.isReactComponent={},S.prototype.setState=function(I,W){if(typeof I!="object"&&typeof I!="function"&&I!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,I,W,"setState")},S.prototype.forceUpdate=function(I){this.updater.enqueueForceUpdate(this,I,"forceUpdate")};function A(){}A.prototype=S.prototype;function N(I,W,lt){this.props=I,this.context=W,this.refs=_,this.updater=lt||y}var C=N.prototype=new A;C.constructor=N,E(C,S.prototype),C.isPureReactComponent=!0;var D=Array.isArray;function w(){}var b={H:null,A:null,T:null,S:null},R=Object.prototype.hasOwnProperty;function P(I,W,lt){var j=lt.ref;return{$$typeof:r,type:I,key:W,ref:j!==void 0?j:null,props:lt}}function z(I,W){return P(I.type,W,I.props)}function F(I){return typeof I=="object"&&I!==null&&I.$$typeof===r}function X(I){var W={"=":"=0",":":"=2"};return"$"+I.replace(/[=:]/g,function(lt){return W[lt]})}var V=/\/+/g;function it(I,W){return typeof I=="object"&&I!==null&&I.key!=null?X(""+I.key):W.toString(36)}function $(I){switch(I.status){case"fulfilled":return I.value;case"rejected":throw I.reason;default:switch(typeof I.status=="string"?I.then(w,w):(I.status="pending",I.then(function(W){I.status==="pending"&&(I.status="fulfilled",I.value=W)},function(W){I.status==="pending"&&(I.status="rejected",I.reason=W)})),I.status){case"fulfilled":return I.value;case"rejected":throw I.reason}}throw I}function G(I,W,lt,j,ft){var yt=typeof I;(yt==="undefined"||yt==="boolean")&&(I=null);var ht=!1;if(I===null)ht=!0;else switch(yt){case"bigint":case"string":case"number":ht=!0;break;case"object":switch(I.$$typeof){case r:case t:ht=!0;break;case g:return ht=I._init,G(ht(I._payload),W,lt,j,ft)}}if(ht)return ft=ft(I),ht=j===""?"."+it(I,0):j,D(ft)?(lt="",ht!=null&&(lt=ht.replace(V,"$&/")+"/"),G(ft,W,lt,"",function(Qt){return Qt})):ft!=null&&(F(ft)&&(ft=z(ft,lt+(ft.key==null||I&&I.key===ft.key?"":(""+ft.key).replace(V,"$&/")+"/")+ht)),W.push(ft)),1;ht=0;var dt=j===""?".":j+":";if(D(I))for(var Tt=0;Tt<I.length;Tt++)j=I[Tt],yt=dt+it(j,Tt),ht+=G(j,W,lt,yt,ft);else if(Tt=M(I),typeof Tt=="function")for(I=Tt.call(I),Tt=0;!(j=I.next()).done;)j=j.value,yt=dt+it(j,Tt++),ht+=G(j,W,lt,yt,ft);else if(yt==="object"){if(typeof I.then=="function")return G($(I),W,lt,j,ft);throw W=String(I),Error("Objects are not valid as a React child (found: "+(W==="[object Object]"?"object with keys {"+Object.keys(I).join(", ")+"}":W)+"). If you meant to render a collection of children, use an array instead.")}return ht}function k(I,W,lt){if(I==null)return I;var j=[],ft=0;return G(I,j,"","",function(yt){return W.call(lt,yt,ft++)}),j}function Q(I){if(I._status===-1){var W=I._result;W=W(),W.then(function(lt){(I._status===0||I._status===-1)&&(I._status=1,I._result=lt)},function(lt){(I._status===0||I._status===-1)&&(I._status=2,I._result=lt)}),I._status===-1&&(I._status=0,I._result=W)}if(I._status===1)return I._result.default;throw I._result}var et=typeof reportError=="function"?reportError:function(I){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var W=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof I=="object"&&I!==null&&typeof I.message=="string"?String(I.message):String(I),error:I});if(!window.dispatchEvent(W))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",I);return}console.error(I)},st={map:k,forEach:function(I,W,lt){k(I,function(){W.apply(this,arguments)},lt)},count:function(I){var W=0;return k(I,function(){W++}),W},toArray:function(I){return k(I,function(W){return W})||[]},only:function(I){if(!F(I))throw Error("React.Children.only expected to receive a single React element child.");return I}};return me.Activity=m,me.Children=st,me.Component=S,me.Fragment=e,me.Profiler=o,me.PureComponent=N,me.StrictMode=a,me.Suspense=f,me.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=b,me.__COMPILER_RUNTIME={__proto__:null,c:function(I){return b.H.useMemoCache(I)}},me.cache=function(I){return function(){return I.apply(null,arguments)}},me.cacheSignal=function(){return null},me.cloneElement=function(I,W,lt){if(I==null)throw Error("The argument must be a React element, but you passed "+I+".");var j=E({},I.props),ft=I.key;if(W!=null)for(yt in W.key!==void 0&&(ft=""+W.key),W)!R.call(W,yt)||yt==="key"||yt==="__self"||yt==="__source"||yt==="ref"&&W.ref===void 0||(j[yt]=W[yt]);var yt=arguments.length-2;if(yt===1)j.children=lt;else if(1<yt){for(var ht=Array(yt),dt=0;dt<yt;dt++)ht[dt]=arguments[dt+2];j.children=ht}return P(I.type,ft,j)},me.createContext=function(I){return I={$$typeof:u,_currentValue:I,_currentValue2:I,_threadCount:0,Provider:null,Consumer:null},I.Provider=I,I.Consumer={$$typeof:c,_context:I},I},me.createElement=function(I,W,lt){var j,ft={},yt=null;if(W!=null)for(j in W.key!==void 0&&(yt=""+W.key),W)R.call(W,j)&&j!=="key"&&j!=="__self"&&j!=="__source"&&(ft[j]=W[j]);var ht=arguments.length-2;if(ht===1)ft.children=lt;else if(1<ht){for(var dt=Array(ht),Tt=0;Tt<ht;Tt++)dt[Tt]=arguments[Tt+2];ft.children=dt}if(I&&I.defaultProps)for(j in ht=I.defaultProps,ht)ft[j]===void 0&&(ft[j]=ht[j]);return P(I,yt,ft)},me.createRef=function(){return{current:null}},me.forwardRef=function(I){return{$$typeof:d,render:I}},me.isValidElement=F,me.lazy=function(I){return{$$typeof:g,_payload:{_status:-1,_result:I},_init:Q}},me.memo=function(I,W){return{$$typeof:h,type:I,compare:W===void 0?null:W}},me.startTransition=function(I){var W=b.T,lt={};b.T=lt;try{var j=I(),ft=b.S;ft!==null&&ft(lt,j),typeof j=="object"&&j!==null&&typeof j.then=="function"&&j.then(w,et)}catch(yt){et(yt)}finally{W!==null&&lt.types!==null&&(W.types=lt.types),b.T=W}},me.unstable_useCacheRefresh=function(){return b.H.useCacheRefresh()},me.use=function(I){return b.H.use(I)},me.useActionState=function(I,W,lt){return b.H.useActionState(I,W,lt)},me.useCallback=function(I,W){return b.H.useCallback(I,W)},me.useContext=function(I){return b.H.useContext(I)},me.useDebugValue=function(){},me.useDeferredValue=function(I,W){return b.H.useDeferredValue(I,W)},me.useEffect=function(I,W){return b.H.useEffect(I,W)},me.useEffectEvent=function(I){return b.H.useEffectEvent(I)},me.useId=function(){return b.H.useId()},me.useImperativeHandle=function(I,W,lt){return b.H.useImperativeHandle(I,W,lt)},me.useInsertionEffect=function(I,W){return b.H.useInsertionEffect(I,W)},me.useLayoutEffect=function(I,W){return b.H.useLayoutEffect(I,W)},me.useMemo=function(I,W){return b.H.useMemo(I,W)},me.useOptimistic=function(I,W){return b.H.useOptimistic(I,W)},me.useReducer=function(I,W,lt){return b.H.useReducer(I,W,lt)},me.useRef=function(I){return b.H.useRef(I)},me.useState=function(I){return b.H.useState(I)},me.useSyncExternalStore=function(I,W,lt){return b.H.useSyncExternalStore(I,W,lt)},me.useTransition=function(){return b.H.useTransition()},me.version="19.2.6",me}var w1;function Mp(){return w1||(w1=1,Gd.exports=by()),Gd.exports}var We=Mp(),kd={exports:{}},Hl={},Vd={exports:{}},qd={};var T1;function Ey(){return T1||(T1=1,(function(r){function t(G,k){var Q=G.length;G.push(k);t:for(;0<Q;){var et=Q-1>>>1,st=G[et];if(0<o(st,k))G[et]=k,G[Q]=st,Q=et;else break t}}function e(G){return G.length===0?null:G[0]}function a(G){if(G.length===0)return null;var k=G[0],Q=G.pop();if(Q!==k){G[0]=Q;t:for(var et=0,st=G.length,I=st>>>1;et<I;){var W=2*(et+1)-1,lt=G[W],j=W+1,ft=G[j];if(0>o(lt,Q))j<st&&0>o(ft,lt)?(G[et]=ft,G[j]=Q,et=j):(G[et]=lt,G[W]=Q,et=W);else if(j<st&&0>o(ft,Q))G[et]=ft,G[j]=Q,et=j;else break t}}return k}function o(G,k){var Q=G.sortIndex-k.sortIndex;return Q!==0?Q:G.id-k.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;r.unstable_now=function(){return c.now()}}else{var u=Date,d=u.now();r.unstable_now=function(){return u.now()-d}}var f=[],h=[],g=1,m=null,x=3,M=!1,y=!1,E=!1,_=!1,S=typeof setTimeout=="function"?setTimeout:null,A=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function C(G){for(var k=e(h);k!==null;){if(k.callback===null)a(h);else if(k.startTime<=G)a(h),k.sortIndex=k.expirationTime,t(f,k);else break;k=e(h)}}function D(G){if(E=!1,C(G),!y)if(e(f)!==null)y=!0,w||(w=!0,X());else{var k=e(h);k!==null&&$(D,k.startTime-G)}}var w=!1,b=-1,R=5,P=-1;function z(){return _?!0:!(r.unstable_now()-P<R)}function F(){if(_=!1,w){var G=r.unstable_now();P=G;var k=!0;try{t:{y=!1,E&&(E=!1,A(b),b=-1),M=!0;var Q=x;try{e:{for(C(G),m=e(f);m!==null&&!(m.expirationTime>G&&z());){var et=m.callback;if(typeof et=="function"){m.callback=null,x=m.priorityLevel;var st=et(m.expirationTime<=G);if(G=r.unstable_now(),typeof st=="function"){m.callback=st,C(G),k=!0;break e}m===e(f)&&a(f),C(G)}else a(f);m=e(f)}if(m!==null)k=!0;else{var I=e(h);I!==null&&$(D,I.startTime-G),k=!1}}break t}finally{m=null,x=Q,M=!1}k=void 0}}finally{k?X():w=!1}}}var X;if(typeof N=="function")X=function(){N(F)};else if(typeof MessageChannel<"u"){var V=new MessageChannel,it=V.port2;V.port1.onmessage=F,X=function(){it.postMessage(null)}}else X=function(){S(F,0)};function $(G,k){b=S(function(){G(r.unstable_now())},k)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(G){G.callback=null},r.unstable_forceFrameRate=function(G){0>G||125<G?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<G?Math.floor(1e3/G):5},r.unstable_getCurrentPriorityLevel=function(){return x},r.unstable_next=function(G){switch(x){case 1:case 2:case 3:var k=3;break;default:k=x}var Q=x;x=k;try{return G()}finally{x=Q}},r.unstable_requestPaint=function(){_=!0},r.unstable_runWithPriority=function(G,k){switch(G){case 1:case 2:case 3:case 4:case 5:break;default:G=3}var Q=x;x=G;try{return k()}finally{x=Q}},r.unstable_scheduleCallback=function(G,k,Q){var et=r.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?et+Q:et):Q=et,G){case 1:var st=-1;break;case 2:st=250;break;case 5:st=1073741823;break;case 4:st=1e4;break;default:st=5e3}return st=Q+st,G={id:g++,callback:k,priorityLevel:G,startTime:Q,expirationTime:st,sortIndex:-1},Q>et?(G.sortIndex=Q,t(h,G),e(f)===null&&G===e(h)&&(E?(A(b),b=-1):E=!0,$(D,Q-et))):(G.sortIndex=st,t(f,G),y||M||(y=!0,w||(w=!0,X()))),G},r.unstable_shouldYield=z,r.unstable_wrapCallback=function(G){var k=x;return function(){var Q=x;x=k;try{return G.apply(this,arguments)}finally{x=Q}}}})(qd)),qd}var A1;function wy(){return A1||(A1=1,Vd.exports=Ey()),Vd.exports}var Wd={exports:{}},ci={};var R1;function Ty(){if(R1)return ci;R1=1;var r=Mp();function t(f){var h="https://react.dev/errors/"+f;if(1<arguments.length){h+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)h+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+f+"; visit "+h+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function e(){}var a={d:{f:e,r:function(){throw Error(t(522))},D:e,C:e,L:e,m:e,X:e,S:e,M:e},p:0,findDOMNode:null},o=Symbol.for("react.portal");function c(f,h,g){var m=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:m==null?null:""+m,children:f,containerInfo:h,implementation:g}}var u=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(f,h){if(f==="font")return"";if(typeof h=="string")return h==="use-credentials"?h:""}return ci.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,ci.createPortal=function(f,h){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!h||h.nodeType!==1&&h.nodeType!==9&&h.nodeType!==11)throw Error(t(299));return c(f,h,null,g)},ci.flushSync=function(f){var h=u.T,g=a.p;try{if(u.T=null,a.p=2,f)return f()}finally{u.T=h,a.p=g,a.d.f()}},ci.preconnect=function(f,h){typeof f=="string"&&(h?(h=h.crossOrigin,h=typeof h=="string"?h==="use-credentials"?h:"":void 0):h=null,a.d.C(f,h))},ci.prefetchDNS=function(f){typeof f=="string"&&a.d.D(f)},ci.preinit=function(f,h){if(typeof f=="string"&&h&&typeof h.as=="string"){var g=h.as,m=d(g,h.crossOrigin),x=typeof h.integrity=="string"?h.integrity:void 0,M=typeof h.fetchPriority=="string"?h.fetchPriority:void 0;g==="style"?a.d.S(f,typeof h.precedence=="string"?h.precedence:void 0,{crossOrigin:m,integrity:x,fetchPriority:M}):g==="script"&&a.d.X(f,{crossOrigin:m,integrity:x,fetchPriority:M,nonce:typeof h.nonce=="string"?h.nonce:void 0})}},ci.preinitModule=function(f,h){if(typeof f=="string")if(typeof h=="object"&&h!==null){if(h.as==null||h.as==="script"){var g=d(h.as,h.crossOrigin);a.d.M(f,{crossOrigin:g,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0})}}else h==null&&a.d.M(f)},ci.preload=function(f,h){if(typeof f=="string"&&typeof h=="object"&&h!==null&&typeof h.as=="string"){var g=h.as,m=d(g,h.crossOrigin);a.d.L(f,g,{crossOrigin:m,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,type:typeof h.type=="string"?h.type:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0,referrerPolicy:typeof h.referrerPolicy=="string"?h.referrerPolicy:void 0,imageSrcSet:typeof h.imageSrcSet=="string"?h.imageSrcSet:void 0,imageSizes:typeof h.imageSizes=="string"?h.imageSizes:void 0,media:typeof h.media=="string"?h.media:void 0})}},ci.preloadModule=function(f,h){if(typeof f=="string")if(h){var g=d(h.as,h.crossOrigin);a.d.m(f,{as:typeof h.as=="string"&&h.as!=="script"?h.as:void 0,crossOrigin:g,integrity:typeof h.integrity=="string"?h.integrity:void 0})}else a.d.m(f)},ci.requestFormReset=function(f){a.d.r(f)},ci.unstable_batchedUpdates=function(f,h){return f(h)},ci.useFormState=function(f,h,g){return u.H.useFormState(f,h,g)},ci.useFormStatus=function(){return u.H.useHostTransitionStatus()},ci.version="19.2.6",ci}var C1;function Ay(){if(C1)return Wd.exports;C1=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),Wd.exports=Ty(),Wd.exports}var D1;function Ry(){if(D1)return Hl;D1=1;var r=wy(),t=Mp(),e=Ay();function a(n){var i="https://react.dev/errors/"+n;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var s=2;s<arguments.length;s++)i+="&args[]="+encodeURIComponent(arguments[s])}return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function c(n){var i=n,s=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(s=i.return),n=i.return;while(n)}return i.tag===3?s:null}function u(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function d(n){if(n.tag===31){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function f(n){if(c(n)!==n)throw Error(a(188))}function h(n){var i=n.alternate;if(!i){if(i=c(n),i===null)throw Error(a(188));return i!==n?null:n}for(var s=n,l=i;;){var p=s.return;if(p===null)break;var v=p.alternate;if(v===null){if(l=p.return,l!==null){s=l;continue}break}if(p.child===v.child){for(v=p.child;v;){if(v===s)return f(p),n;if(v===l)return f(p),i;v=v.sibling}throw Error(a(188))}if(s.return!==l.return)s=p,l=v;else{for(var T=!1,O=p.child;O;){if(O===s){T=!0,s=p,l=v;break}if(O===l){T=!0,l=p,s=v;break}O=O.sibling}if(!T){for(O=v.child;O;){if(O===s){T=!0,s=v,l=p;break}if(O===l){T=!0,l=v,s=p;break}O=O.sibling}if(!T)throw Error(a(189))}}if(s.alternate!==l)throw Error(a(190))}if(s.tag!==3)throw Error(a(188));return s.stateNode.current===s?n:i}function g(n){var i=n.tag;if(i===5||i===26||i===27||i===6)return n;for(n=n.child;n!==null;){if(i=g(n),i!==null)return i;n=n.sibling}return null}var m=Object.assign,x=Symbol.for("react.element"),M=Symbol.for("react.transitional.element"),y=Symbol.for("react.portal"),E=Symbol.for("react.fragment"),_=Symbol.for("react.strict_mode"),S=Symbol.for("react.profiler"),A=Symbol.for("react.consumer"),N=Symbol.for("react.context"),C=Symbol.for("react.forward_ref"),D=Symbol.for("react.suspense"),w=Symbol.for("react.suspense_list"),b=Symbol.for("react.memo"),R=Symbol.for("react.lazy"),P=Symbol.for("react.activity"),z=Symbol.for("react.memo_cache_sentinel"),F=Symbol.iterator;function X(n){return n===null||typeof n!="object"?null:(n=F&&n[F]||n["@@iterator"],typeof n=="function"?n:null)}var V=Symbol.for("react.client.reference");function it(n){if(n==null)return null;if(typeof n=="function")return n.$$typeof===V?null:n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case E:return"Fragment";case S:return"Profiler";case _:return"StrictMode";case D:return"Suspense";case w:return"SuspenseList";case P:return"Activity"}if(typeof n=="object")switch(n.$$typeof){case y:return"Portal";case N:return n.displayName||"Context";case A:return(n._context.displayName||"Context")+".Consumer";case C:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case b:return i=n.displayName||null,i!==null?i:it(n.type)||"Memo";case R:i=n._payload,n=n._init;try{return it(n(i))}catch{}}return null}var $=Array.isArray,G=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,k=e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q={pending:!1,data:null,method:null,action:null},et=[],st=-1;function I(n){return{current:n}}function W(n){0>st||(n.current=et[st],et[st]=null,st--)}function lt(n,i){st++,et[st]=n.current,n.current=i}var j=I(null),ft=I(null),yt=I(null),ht=I(null);function dt(n,i){switch(lt(yt,i),lt(ft,n),lt(j,null),i.nodeType){case 9:case 11:n=(n=i.documentElement)&&(n=n.namespaceURI)?Wg(n):0;break;default:if(n=i.tagName,i=i.namespaceURI)i=Wg(i),n=Xg(i,n);else switch(n){case"svg":n=1;break;case"math":n=2;break;default:n=0}}W(j),lt(j,n)}function Tt(){W(j),W(ft),W(yt)}function Qt(n){n.memoizedState!==null&&lt(ht,n);var i=j.current,s=Xg(i,n.type);i!==s&&(lt(ft,n),lt(j,s))}function Gt(n){ft.current===n&&(W(j),W(ft)),ht.current===n&&(W(ht),Ol._currentValue=Q)}var le,ce;function jt(n){if(le===void 0)try{throw Error()}catch(s){var i=s.stack.trim().match(/\n( *(at )?)/);le=i&&i[1]||"",ce=-1<s.stack.indexOf(`
    at`)?" (<anonymous>)":-1<s.stack.indexOf("@")?"@unknown:0:0":""}return`
`+le+n+ce}var Le=!1;function Ue(n,i){if(!n||Le)return"";Le=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(i){var Et=function(){throw Error()};if(Object.defineProperty(Et.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Et,[])}catch(vt){var pt=vt}Reflect.construct(n,[],Et)}else{try{Et.call()}catch(vt){pt=vt}n.call(Et.prototype)}}else{try{throw Error()}catch(vt){pt=vt}(Et=n())&&typeof Et.catch=="function"&&Et.catch(function(){})}}catch(vt){if(vt&&pt&&typeof vt.stack=="string")return[vt.stack,pt.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var p=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");p&&p.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var v=l.DetermineComponentFrameRoot(),T=v[0],O=v[1];if(T&&O){var Y=T.split(`
`),ut=O.split(`
`);for(p=l=0;l<Y.length&&!Y[l].includes("DetermineComponentFrameRoot");)l++;for(;p<ut.length&&!ut[p].includes("DetermineComponentFrameRoot");)p++;if(l===Y.length||p===ut.length)for(l=Y.length-1,p=ut.length-1;1<=l&&0<=p&&Y[l]!==ut[p];)p--;for(;1<=l&&0<=p;l--,p--)if(Y[l]!==ut[p]){if(l!==1||p!==1)do if(l--,p--,0>p||Y[l]!==ut[p]){var St=`
`+Y[l].replace(" at new "," at ");return n.displayName&&St.includes("<anonymous>")&&(St=St.replace("<anonymous>",n.displayName)),St}while(1<=l&&0<=p);break}}}finally{Le=!1,Error.prepareStackTrace=s}return(s=n?n.displayName||n.name:"")?jt(s):""}function cn(n,i){switch(n.tag){case 26:case 27:case 5:return jt(n.type);case 16:return jt("Lazy");case 13:return n.child!==i&&i!==null?jt("Suspense Fallback"):jt("Suspense");case 19:return jt("SuspenseList");case 0:case 15:return Ue(n.type,!1);case 11:return Ue(n.type.render,!1);case 1:return Ue(n.type,!0);case 31:return jt("Activity");default:return""}}function ye(n){try{var i="",s=null;do i+=cn(n,s),s=n,n=n.return;while(n);return i}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var wn=Object.prototype.hasOwnProperty,xn=r.unstable_scheduleCallback,Xe=r.unstable_cancelCallback,Tn=r.unstable_shouldYield,kn=r.unstable_requestPaint,Z=r.unstable_now,An=r.unstable_getCurrentPriorityLevel,Pe=r.unstable_ImmediatePriority,Te=r.unstable_UserBlockingPriority,Ct=r.unstable_NormalPriority,dn=r.unstable_LowPriority,ie=r.unstable_IdlePriority,ee=r.log,H=r.unstable_setDisableYieldValue,L=null,nt=null;function wt(n){if(typeof ee=="function"&&H(n),nt&&typeof nt.setStrictMode=="function")try{nt.setStrictMode(L,n)}catch{}}var gt=Math.clz32?Math.clz32:Mt,Lt=Math.log,Pt=Math.LN2;function Mt(n){return n>>>=0,n===0?32:31-(Lt(n)/Pt|0)|0}var _t=256,Ut=262144,Wt=4194304;function q(n){var i=n&42;if(i!==0)return i;switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return n&261888;case 262144:case 524288:case 1048576:case 2097152:return n&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return n&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return n}}function xt(n,i,s){var l=n.pendingLanes;if(l===0)return 0;var p=0,v=n.suspendedLanes,T=n.pingedLanes;n=n.warmLanes;var O=l&134217727;return O!==0?(l=O&~v,l!==0?p=q(l):(T&=O,T!==0?p=q(T):s||(s=O&~n,s!==0&&(p=q(s))))):(O=l&~v,O!==0?p=q(O):T!==0?p=q(T):s||(s=l&~n,s!==0&&(p=q(s)))),p===0?0:i!==0&&i!==p&&(i&v)===0&&(v=p&-p,s=i&-i,v>=s||v===32&&(s&4194048)!==0)?i:p}function At(n,i){return(n.pendingLanes&~(n.suspendedLanes&~n.pingedLanes)&i)===0}function Nt(n,i){switch(n){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function zt(){var n=Wt;return Wt<<=1,(Wt&62914560)===0&&(Wt=4194304),n}function It(n){for(var i=[],s=0;31>s;s++)i.push(n);return i}function ae(n,i){n.pendingLanes|=i,i!==268435456&&(n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0)}function Rt(n,i,s,l,p,v){var T=n.pendingLanes;n.pendingLanes=s,n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0,n.expiredLanes&=s,n.entangledLanes&=s,n.errorRecoveryDisabledLanes&=s,n.shellSuspendCounter=0;var O=n.entanglements,Y=n.expirationTimes,ut=n.hiddenUpdates;for(s=T&~s;0<s;){var St=31-gt(s),Et=1<<St;O[St]=0,Y[St]=-1;var pt=ut[St];if(pt!==null)for(ut[St]=null,St=0;St<pt.length;St++){var vt=pt[St];vt!==null&&(vt.lane&=-536870913)}s&=~Et}l!==0&&de(n,l,0),v!==0&&p===0&&n.tag!==0&&(n.suspendedLanes|=v&~(T&~i))}function de(n,i,s){n.pendingLanes|=i,n.suspendedLanes&=~i;var l=31-gt(i);n.entangledLanes|=i,n.entanglements[l]=n.entanglements[l]|1073741824|s&261930}function Kt(n,i){var s=n.entangledLanes|=i;for(n=n.entanglements;s;){var l=31-gt(s),p=1<<l;p&i|n[l]&i&&(n[l]|=i),s&=~p}}function Ft(n,i){var s=i&-i;return s=(s&42)!==0?1:pe(s),(s&(n.suspendedLanes|i))!==0?0:s}function pe(n){switch(n){case 2:n=1;break;case 8:n=4;break;case 32:n=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:n=128;break;case 268435456:n=134217728;break;default:n=0}return n}function pn(n){return n&=-n,2<n?8<n?(n&134217727)!==0?32:268435456:8:2}function bi(){var n=k.p;return n!==0?n:(n=window.event,n===void 0?32:m1(n.type))}function Zo(n,i){var s=k.p;try{return k.p=n,i()}finally{k.p=s}}var Wi=Math.random().toString(36).slice(2),Vn="__reactFiber$"+Wi,ei="__reactProps$"+Wi,ka="__reactContainer$"+Wi,oa="__reactEvents$"+Wi,Ko="__reactListeners$"+Wi,dc="__reactHandles$"+Wi,Qo="__reactResources$"+Wi,Sa="__reactMarker$"+Wi;function qr(n){delete n[Vn],delete n[ei],delete n[oa],delete n[Ko],delete n[dc]}function Va(n){var i=n[Vn];if(i)return i;for(var s=n.parentNode;s;){if(i=s[ka]||s[Vn]){if(s=i.alternate,i.child!==null||s!==null&&s.child!==null)for(n=$g(n);n!==null;){if(s=n[Vn])return s;n=$g(n)}return i}n=s,s=n.parentNode}return null}function Xi(n){if(n=n[Vn]||n[ka]){var i=n.tag;if(i===5||i===6||i===13||i===31||i===26||i===27||i===3)return n}return null}function cr(n){var i=n.tag;if(i===5||i===26||i===27||i===6)return n.stateNode;throw Error(a(33))}function qa(n){var i=n[Qo];return i||(i=n[Qo]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function Rn(n){n[Sa]=!0}var pc=new Set,mc={};function Wa(n,i){Xa(n,i),Xa(n+"Capture",i)}function Xa(n,i){for(mc[n]=i,n=0;n<i.length;n++)pc.add(i[n])}var U=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),K={},mt={};function rt(n){return wn.call(mt,n)?!0:wn.call(K,n)?!1:U.test(n)?mt[n]=!0:(K[n]=!0,!1)}function ot(n,i,s){if(rt(i))if(s===null)n.removeAttribute(i);else{switch(typeof s){case"undefined":case"function":case"symbol":n.removeAttribute(i);return;case"boolean":var l=i.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){n.removeAttribute(i);return}}n.setAttribute(i,""+s)}}function Ot(n,i,s){if(s===null)n.removeAttribute(i);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":n.removeAttribute(i);return}n.setAttribute(i,""+s)}}function Vt(n,i,s,l){if(l===null)n.removeAttribute(s);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":n.removeAttribute(s);return}n.setAttributeNS(i,s,""+l)}}function Dt(n){switch(typeof n){case"bigint":case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ht(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function ne(n,i,s){var l=Object.getOwnPropertyDescriptor(n.constructor.prototype,i);if(!n.hasOwnProperty(i)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var p=l.get,v=l.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return p.call(this)},set:function(T){s=""+T,v.call(this,T)}}),Object.defineProperty(n,i,{enumerable:l.enumerable}),{getValue:function(){return s},setValue:function(T){s=""+T},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function re(n){if(!n._valueTracker){var i=Ht(n)?"checked":"value";n._valueTracker=ne(n,i,""+n[i])}}function Se(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var s=i.getValue(),l="";return n&&(l=Ht(n)?n.checked?"true":"false":n.value),n=l,n!==s?(i.setValue(n),!0):!1}function Xt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}var _e=/[\n"\\]/g;function Oe(n){return n.replace(_e,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function Ze(n,i,s,l,p,v,T,O){n.name="",T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?n.type=T:n.removeAttribute("type"),i!=null?T==="number"?(i===0&&n.value===""||n.value!=i)&&(n.value=""+Dt(i)):n.value!==""+Dt(i)&&(n.value=""+Dt(i)):T!=="submit"&&T!=="reset"||n.removeAttribute("value"),i!=null?Pn(n,T,Dt(i)):s!=null?Pn(n,T,Dt(s)):l!=null&&n.removeAttribute("value"),p==null&&v!=null&&(n.defaultChecked=!!v),p!=null&&(n.checked=p&&typeof p!="function"&&typeof p!="symbol"),O!=null&&typeof O!="function"&&typeof O!="symbol"&&typeof O!="boolean"?n.name=""+Dt(O):n.removeAttribute("name")}function Ke(n,i,s,l,p,v,T,O){if(v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(n.type=v),i!=null||s!=null){if(!(v!=="submit"&&v!=="reset"||i!=null)){re(n);return}s=s!=null?""+Dt(s):"",i=i!=null?""+Dt(i):s,O||i===n.value||(n.value=i),n.defaultValue=i}l=l??p,l=typeof l!="function"&&typeof l!="symbol"&&!!l,n.checked=O?n.checked:!!l,n.defaultChecked=!!l,T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"&&(n.name=T),re(n)}function Pn(n,i,s){i==="number"&&Xt(n.ownerDocument)===n||n.defaultValue===""+s||(n.defaultValue=""+s)}function qt(n,i,s,l){if(n=n.options,i){i={};for(var p=0;p<s.length;p++)i["$"+s[p]]=!0;for(s=0;s<n.length;s++)p=i.hasOwnProperty("$"+n[s].value),n[s].selected!==p&&(n[s].selected=p),p&&l&&(n[s].defaultSelected=!0)}else{for(s=""+Dt(s),i=null,p=0;p<n.length;p++){if(n[p].value===s){n[p].selected=!0,l&&(n[p].defaultSelected=!0);return}i!==null||n[p].disabled||(i=n[p])}i!==null&&(i.selected=!0)}}function Kn(n,i,s){if(i!=null&&(i=""+Dt(i),i!==n.value&&(n.value=i),s==null)){n.defaultValue!==i&&(n.defaultValue=i);return}n.defaultValue=s!=null?""+Dt(s):""}function Be(n,i,s,l){if(i==null){if(l!=null){if(s!=null)throw Error(a(92));if($(l)){if(1<l.length)throw Error(a(93));l=l[0]}s=l}s==null&&(s=""),i=s}s=Dt(i),n.defaultValue=s,l=n.textContent,l===s&&l!==""&&l!==null&&(n.value=l),re(n)}function Ei(n,i){if(i){var s=n.firstChild;if(s&&s===n.lastChild&&s.nodeType===3){s.nodeValue=i;return}}n.textContent=i}var Qn=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function ur(n,i,s){var l=i.indexOf("--")===0;s==null||typeof s=="boolean"||s===""?l?n.setProperty(i,""):i==="float"?n.cssFloat="":n[i]="":l?n.setProperty(i,s):typeof s!="number"||s===0||Qn.has(i)?i==="float"?n.cssFloat=s:n[i]=(""+s).trim():n[i]=s+"px"}function la(n,i,s){if(i!=null&&typeof i!="object")throw Error(a(62));if(n=n.style,s!=null){for(var l in s)!s.hasOwnProperty(l)||i!=null&&i.hasOwnProperty(l)||(l.indexOf("--")===0?n.setProperty(l,""):l==="float"?n.cssFloat="":n[l]="");for(var p in i)l=i[p],i.hasOwnProperty(p)&&s[p]!==l&&ur(n,p,l)}else for(var v in i)i.hasOwnProperty(v)&&ur(n,v,i[v])}function ca(n){if(n.indexOf("-")===-1)return!1;switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ze=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),On=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function li(n){return On.test(""+n)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":n}function Ie(){}var _n=null;function wi(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ya=null,Wr=null;function qp(n){var i=Xi(n);if(i&&(n=i.stateNode)){var s=n[ei]||null;t:switch(n=i.stateNode,i.type){case"input":if(Ze(n,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name),i=s.name,s.type==="radio"&&i!=null){for(s=n;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll('input[name="'+Oe(""+i)+'"][type="radio"]'),i=0;i<s.length;i++){var l=s[i];if(l!==n&&l.form===n.form){var p=l[ei]||null;if(!p)throw Error(a(90));Ze(l,p.value,p.defaultValue,p.defaultValue,p.checked,p.defaultChecked,p.type,p.name)}}for(i=0;i<s.length;i++)l=s[i],l.form===n.form&&Se(l)}break t;case"textarea":Kn(n,s.value,s.defaultValue);break t;case"select":i=s.value,i!=null&&qt(n,!!s.multiple,i,!1)}}}var Bf=!1;function Wp(n,i,s){if(Bf)return n(i,s);Bf=!0;try{var l=n(i);return l}finally{if(Bf=!1,(Ya!==null||Wr!==null)&&(nu(),Ya&&(i=Ya,n=Wr,Wr=Ya=null,qp(i),n)))for(i=0;i<n.length;i++)qp(n[i])}}function Jo(n,i){var s=n.stateNode;if(s===null)return null;var l=s[ei]||null;if(l===null)return null;s=l[i];t:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(n=n.type,l=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!l;break t;default:n=!1}if(n)return null;if(s&&typeof s!="function")throw Error(a(231,i,typeof s));return s}var ja=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Hf=!1;if(ja)try{var $o={};Object.defineProperty($o,"passive",{get:function(){Hf=!0}}),window.addEventListener("test",$o,$o),window.removeEventListener("test",$o,$o)}catch{Hf=!1}var Ts=null,Gf=null,vc=null;function Xp(){if(vc)return vc;var n,i=Gf,s=i.length,l,p="value"in Ts?Ts.value:Ts.textContent,v=p.length;for(n=0;n<s&&i[n]===p[n];n++);var T=s-n;for(l=1;l<=T&&i[s-l]===p[v-l];l++);return vc=p.slice(n,1<l?1-l:void 0)}function gc(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function xc(){return!0}function Yp(){return!1}function Ti(n){function i(s,l,p,v,T){this._reactName=s,this._targetInst=p,this.type=l,this.nativeEvent=v,this.target=T,this.currentTarget=null;for(var O in n)n.hasOwnProperty(O)&&(s=n[O],this[O]=s?s(v):v[O]);return this.isDefaultPrevented=(v.defaultPrevented!=null?v.defaultPrevented:v.returnValue===!1)?xc:Yp,this.isPropagationStopped=Yp,this}return m(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=xc)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=xc)},persist:function(){},isPersistent:xc}),i}var fr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},_c=Ti(fr),tl=m({},fr,{view:0,detail:0}),_2=Ti(tl),kf,Vf,el,Mc=m({},tl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Wf,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==el&&(el&&n.type==="mousemove"?(kf=n.screenX-el.screenX,Vf=n.screenY-el.screenY):Vf=kf=0,el=n),kf)},movementY:function(n){return"movementY"in n?n.movementY:Vf}}),jp=Ti(Mc),M2=m({},Mc,{dataTransfer:0}),y2=Ti(M2),S2=m({},tl,{relatedTarget:0}),qf=Ti(S2),b2=m({},fr,{animationName:0,elapsedTime:0,pseudoElement:0}),E2=Ti(b2),w2=m({},fr,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),T2=Ti(w2),A2=m({},fr,{data:0}),Zp=Ti(A2),R2={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},C2={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},D2={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function N2(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=D2[n])?!!i[n]:!1}function Wf(){return N2}var L2=m({},tl,{key:function(n){if(n.key){var i=R2[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=gc(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?C2[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Wf,charCode:function(n){return n.type==="keypress"?gc(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?gc(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),U2=Ti(L2),P2=m({},Mc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Kp=Ti(P2),O2=m({},tl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Wf}),z2=Ti(O2),I2=m({},fr,{propertyName:0,elapsedTime:0,pseudoElement:0}),F2=Ti(I2),B2=m({},Mc,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),H2=Ti(B2),G2=m({},fr,{newState:0,oldState:0}),k2=Ti(G2),V2=[9,13,27,32],Xf=ja&&"CompositionEvent"in window,nl=null;ja&&"documentMode"in document&&(nl=document.documentMode);var q2=ja&&"TextEvent"in window&&!nl,Qp=ja&&(!Xf||nl&&8<nl&&11>=nl),Jp=" ",$p=!1;function tm(n,i){switch(n){case"keyup":return V2.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function em(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Xr=!1;function W2(n,i){switch(n){case"compositionend":return em(i);case"keypress":return i.which!==32?null:($p=!0,Jp);case"textInput":return n=i.data,n===Jp&&$p?null:n;default:return null}}function X2(n,i){if(Xr)return n==="compositionend"||!Xf&&tm(n,i)?(n=Xp(),vc=Gf=Ts=null,Xr=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Qp&&i.locale!=="ko"?null:i.data;default:return null}}var Y2={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function nm(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!Y2[n.type]:i==="textarea"}function im(n,i,s,l){Ya?Wr?Wr.push(l):Wr=[l]:Ya=l,i=cu(i,"onChange"),0<i.length&&(s=new _c("onChange","change",null,s,l),n.push({event:s,listeners:i}))}var il=null,al=null;function j2(n){Bg(n,0)}function yc(n){var i=cr(n);if(Se(i))return n}function am(n,i){if(n==="change")return i}var sm=!1;if(ja){var Yf;if(ja){var jf="oninput"in document;if(!jf){var rm=document.createElement("div");rm.setAttribute("oninput","return;"),jf=typeof rm.oninput=="function"}Yf=jf}else Yf=!1;sm=Yf&&(!document.documentMode||9<document.documentMode)}function om(){il&&(il.detachEvent("onpropertychange",lm),al=il=null)}function lm(n){if(n.propertyName==="value"&&yc(al)){var i=[];im(i,al,n,wi(n)),Wp(j2,i)}}function Z2(n,i,s){n==="focusin"?(om(),il=i,al=s,il.attachEvent("onpropertychange",lm)):n==="focusout"&&om()}function K2(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return yc(al)}function Q2(n,i){if(n==="click")return yc(i)}function J2(n,i){if(n==="input"||n==="change")return yc(i)}function $2(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var Oi=typeof Object.is=="function"?Object.is:$2;function sl(n,i){if(Oi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var s=Object.keys(n),l=Object.keys(i);if(s.length!==l.length)return!1;for(l=0;l<s.length;l++){var p=s[l];if(!wn.call(i,p)||!Oi(n[p],i[p]))return!1}return!0}function cm(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function um(n,i){var s=cm(n);n=0;for(var l;s;){if(s.nodeType===3){if(l=n+s.textContent.length,n<=i&&l>=i)return{node:s,offset:i-n};n=l}t:{for(;s;){if(s.nextSibling){s=s.nextSibling;break t}s=s.parentNode}s=void 0}s=cm(s)}}function fm(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?fm(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function hm(n){n=n!=null&&n.ownerDocument!=null&&n.ownerDocument.defaultView!=null?n.ownerDocument.defaultView:window;for(var i=Xt(n.document);i instanceof n.HTMLIFrameElement;){try{var s=typeof i.contentWindow.location.href=="string"}catch{s=!1}if(s)n=i.contentWindow;else break;i=Xt(n.document)}return i}function Zf(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}var tM=ja&&"documentMode"in document&&11>=document.documentMode,Yr=null,Kf=null,rl=null,Qf=!1;function dm(n,i,s){var l=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;Qf||Yr==null||Yr!==Xt(l)||(l=Yr,"selectionStart"in l&&Zf(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),rl&&sl(rl,l)||(rl=l,l=cu(Kf,"onSelect"),0<l.length&&(i=new _c("onSelect","select",null,i,s),n.push({event:i,listeners:l}),i.target=Yr)))}function hr(n,i){var s={};return s[n.toLowerCase()]=i.toLowerCase(),s["Webkit"+n]="webkit"+i,s["Moz"+n]="moz"+i,s}var jr={animationend:hr("Animation","AnimationEnd"),animationiteration:hr("Animation","AnimationIteration"),animationstart:hr("Animation","AnimationStart"),transitionrun:hr("Transition","TransitionRun"),transitionstart:hr("Transition","TransitionStart"),transitioncancel:hr("Transition","TransitionCancel"),transitionend:hr("Transition","TransitionEnd")},Jf={},pm={};ja&&(pm=document.createElement("div").style,"AnimationEvent"in window||(delete jr.animationend.animation,delete jr.animationiteration.animation,delete jr.animationstart.animation),"TransitionEvent"in window||delete jr.transitionend.transition);function dr(n){if(Jf[n])return Jf[n];if(!jr[n])return n;var i=jr[n],s;for(s in i)if(i.hasOwnProperty(s)&&s in pm)return Jf[n]=i[s];return n}var mm=dr("animationend"),vm=dr("animationiteration"),gm=dr("animationstart"),eM=dr("transitionrun"),nM=dr("transitionstart"),iM=dr("transitioncancel"),xm=dr("transitionend"),_m=new Map,$f="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");$f.push("scrollEnd");function ua(n,i){_m.set(n,i),Wa(i,[n])}var Sc=typeof reportError=="function"?reportError:function(n){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof n=="object"&&n!==null&&typeof n.message=="string"?String(n.message):String(n),error:n});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",n);return}console.error(n)},Yi=[],Zr=0,th=0;function bc(){for(var n=Zr,i=th=Zr=0;i<n;){var s=Yi[i];Yi[i++]=null;var l=Yi[i];Yi[i++]=null;var p=Yi[i];Yi[i++]=null;var v=Yi[i];if(Yi[i++]=null,l!==null&&p!==null){var T=l.pending;T===null?p.next=p:(p.next=T.next,T.next=p),l.pending=p}v!==0&&Mm(s,p,v)}}function Ec(n,i,s,l){Yi[Zr++]=n,Yi[Zr++]=i,Yi[Zr++]=s,Yi[Zr++]=l,th|=l,n.lanes|=l,n=n.alternate,n!==null&&(n.lanes|=l)}function eh(n,i,s,l){return Ec(n,i,s,l),wc(n)}function pr(n,i){return Ec(n,null,null,i),wc(n)}function Mm(n,i,s){n.lanes|=s;var l=n.alternate;l!==null&&(l.lanes|=s);for(var p=!1,v=n.return;v!==null;)v.childLanes|=s,l=v.alternate,l!==null&&(l.childLanes|=s),v.tag===22&&(n=v.stateNode,n===null||n._visibility&1||(p=!0)),n=v,v=v.return;return n.tag===3?(v=n.stateNode,p&&i!==null&&(p=31-gt(s),n=v.hiddenUpdates,l=n[p],l===null?n[p]=[i]:l.push(i),i.lane=s|536870912),v):null}function wc(n){if(50<Rl)throw Rl=0,ud=null,Error(a(185));for(var i=n.return;i!==null;)n=i,i=n.return;return n.tag===3?n.stateNode:null}var Kr={};function aM(n,i,s,l){this.tag=n,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function zi(n,i,s,l){return new aM(n,i,s,l)}function nh(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Za(n,i){var s=n.alternate;return s===null?(s=zi(n.tag,i,n.key,n.mode),s.elementType=n.elementType,s.type=n.type,s.stateNode=n.stateNode,s.alternate=n,n.alternate=s):(s.pendingProps=i,s.type=n.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=n.flags&65011712,s.childLanes=n.childLanes,s.lanes=n.lanes,s.child=n.child,s.memoizedProps=n.memoizedProps,s.memoizedState=n.memoizedState,s.updateQueue=n.updateQueue,i=n.dependencies,s.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},s.sibling=n.sibling,s.index=n.index,s.ref=n.ref,s.refCleanup=n.refCleanup,s}function ym(n,i){n.flags&=65011714;var s=n.alternate;return s===null?(n.childLanes=0,n.lanes=i,n.child=null,n.subtreeFlags=0,n.memoizedProps=null,n.memoizedState=null,n.updateQueue=null,n.dependencies=null,n.stateNode=null):(n.childLanes=s.childLanes,n.lanes=s.lanes,n.child=s.child,n.subtreeFlags=0,n.deletions=null,n.memoizedProps=s.memoizedProps,n.memoizedState=s.memoizedState,n.updateQueue=s.updateQueue,n.type=s.type,i=s.dependencies,n.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),n}function Tc(n,i,s,l,p,v){var T=0;if(l=n,typeof n=="function")nh(n)&&(T=1);else if(typeof n=="string")T=cy(n,s,j.current)?26:n==="html"||n==="head"||n==="body"?27:5;else t:switch(n){case P:return n=zi(31,s,i,p),n.elementType=P,n.lanes=v,n;case E:return mr(s.children,p,v,i);case _:T=8,p|=24;break;case S:return n=zi(12,s,i,p|2),n.elementType=S,n.lanes=v,n;case D:return n=zi(13,s,i,p),n.elementType=D,n.lanes=v,n;case w:return n=zi(19,s,i,p),n.elementType=w,n.lanes=v,n;default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case N:T=10;break t;case A:T=9;break t;case C:T=11;break t;case b:T=14;break t;case R:T=16,l=null;break t}T=29,s=Error(a(130,n===null?"null":typeof n,"")),l=null}return i=zi(T,s,i,p),i.elementType=n,i.type=l,i.lanes=v,i}function mr(n,i,s,l){return n=zi(7,n,l,i),n.lanes=s,n}function ih(n,i,s){return n=zi(6,n,null,i),n.lanes=s,n}function Sm(n){var i=zi(18,null,null,0);return i.stateNode=n,i}function ah(n,i,s){return i=zi(4,n.children!==null?n.children:[],n.key,i),i.lanes=s,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}var bm=new WeakMap;function ji(n,i){if(typeof n=="object"&&n!==null){var s=bm.get(n);return s!==void 0?s:(i={value:n,source:i,stack:ye(i)},bm.set(n,i),i)}return{value:n,source:i,stack:ye(i)}}var Qr=[],Jr=0,Ac=null,ol=0,Zi=[],Ki=0,As=null,ba=1,Ea="";function Ka(n,i){Qr[Jr++]=ol,Qr[Jr++]=Ac,Ac=n,ol=i}function Em(n,i,s){Zi[Ki++]=ba,Zi[Ki++]=Ea,Zi[Ki++]=As,As=n;var l=ba;n=Ea;var p=32-gt(l)-1;l&=~(1<<p),s+=1;var v=32-gt(i)+p;if(30<v){var T=p-p%5;v=(l&(1<<T)-1).toString(32),l>>=T,p-=T,ba=1<<32-gt(i)+p|s<<p|l,Ea=v+n}else ba=1<<v|s<<p|l,Ea=n}function sh(n){n.return!==null&&(Ka(n,1),Em(n,1,0))}function rh(n){for(;n===Ac;)Ac=Qr[--Jr],Qr[Jr]=null,ol=Qr[--Jr],Qr[Jr]=null;for(;n===As;)As=Zi[--Ki],Zi[Ki]=null,Ea=Zi[--Ki],Zi[Ki]=null,ba=Zi[--Ki],Zi[Ki]=null}function wm(n,i){Zi[Ki++]=ba,Zi[Ki++]=Ea,Zi[Ki++]=As,ba=i.id,Ea=i.overflow,As=n}var ni=null,un=null,Fe=!1,Rs=null,Qi=!1,oh=Error(a(519));function Cs(n){var i=Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ll(ji(i,n)),oh}function Tm(n){var i=n.stateNode,s=n.type,l=n.memoizedProps;switch(i[Vn]=n,i[ei]=l,s){case"dialog":we("cancel",i),we("close",i);break;case"iframe":case"object":case"embed":we("load",i);break;case"video":case"audio":for(s=0;s<Dl.length;s++)we(Dl[s],i);break;case"source":we("error",i);break;case"img":case"image":case"link":we("error",i),we("load",i);break;case"details":we("toggle",i);break;case"input":we("invalid",i),Ke(i,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":we("invalid",i);break;case"textarea":we("invalid",i),Be(i,l.value,l.defaultValue,l.children)}s=l.children,typeof s!="string"&&typeof s!="number"&&typeof s!="bigint"||i.textContent===""+s||l.suppressHydrationWarning===!0||Vg(i.textContent,s)?(l.popover!=null&&(we("beforetoggle",i),we("toggle",i)),l.onScroll!=null&&we("scroll",i),l.onScrollEnd!=null&&we("scrollend",i),l.onClick!=null&&(i.onclick=Ie),i=!0):i=!1,i||Cs(n,!0)}function Am(n){for(ni=n.return;ni;)switch(ni.tag){case 5:case 31:case 13:Qi=!1;return;case 27:case 3:Qi=!0;return;default:ni=ni.return}}function $r(n){if(n!==ni)return!1;if(!Fe)return Am(n),Fe=!0,!1;var i=n.tag,s;if((s=i!==3&&i!==27)&&((s=i===5)&&(s=n.type,s=!(s!=="form"&&s!=="button")||wd(n.type,n.memoizedProps)),s=!s),s&&un&&Cs(n),Am(n),i===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(a(317));un=Jg(n)}else if(i===31){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(a(317));un=Jg(n)}else i===27?(i=un,Vs(n.type)?(n=Dd,Dd=null,un=n):un=i):un=ni?$i(n.stateNode.nextSibling):null;return!0}function vr(){un=ni=null,Fe=!1}function lh(){var n=Rs;return n!==null&&(Di===null?Di=n:Di.push.apply(Di,n),Rs=null),n}function ll(n){Rs===null?Rs=[n]:Rs.push(n)}var ch=I(null),gr=null,Qa=null;function Ds(n,i,s){lt(ch,i._currentValue),i._currentValue=s}function Ja(n){n._currentValue=ch.current,W(ch)}function uh(n,i,s){for(;n!==null;){var l=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),n===s)break;n=n.return}}function fh(n,i,s,l){var p=n.child;for(p!==null&&(p.return=n);p!==null;){var v=p.dependencies;if(v!==null){var T=p.child;v=v.firstContext;t:for(;v!==null;){var O=v;v=p;for(var Y=0;Y<i.length;Y++)if(O.context===i[Y]){v.lanes|=s,O=v.alternate,O!==null&&(O.lanes|=s),uh(v.return,s,n),l||(T=null);break t}v=O.next}}else if(p.tag===18){if(T=p.return,T===null)throw Error(a(341));T.lanes|=s,v=T.alternate,v!==null&&(v.lanes|=s),uh(T,s,n),T=null}else T=p.child;if(T!==null)T.return=p;else for(T=p;T!==null;){if(T===n){T=null;break}if(p=T.sibling,p!==null){p.return=T.return,T=p;break}T=T.return}p=T}}function to(n,i,s,l){n=null;for(var p=i,v=!1;p!==null;){if(!v){if((p.flags&524288)!==0)v=!0;else if((p.flags&262144)!==0)break}if(p.tag===10){var T=p.alternate;if(T===null)throw Error(a(387));if(T=T.memoizedProps,T!==null){var O=p.type;Oi(p.pendingProps.value,T.value)||(n!==null?n.push(O):n=[O])}}else if(p===ht.current){if(T=p.alternate,T===null)throw Error(a(387));T.memoizedState.memoizedState!==p.memoizedState.memoizedState&&(n!==null?n.push(Ol):n=[Ol])}p=p.return}n!==null&&fh(i,n,s,l),i.flags|=262144}function Rc(n){for(n=n.firstContext;n!==null;){if(!Oi(n.context._currentValue,n.memoizedValue))return!0;n=n.next}return!1}function xr(n){gr=n,Qa=null,n=n.dependencies,n!==null&&(n.firstContext=null)}function ii(n){return Rm(gr,n)}function Cc(n,i){return gr===null&&xr(n),Rm(n,i)}function Rm(n,i){var s=i._currentValue;if(i={context:i,memoizedValue:s,next:null},Qa===null){if(n===null)throw Error(a(308));Qa=i,n.dependencies={lanes:0,firstContext:i},n.flags|=524288}else Qa=Qa.next=i;return s}var sM=typeof AbortController<"u"?AbortController:function(){var n=[],i=this.signal={aborted:!1,addEventListener:function(s,l){n.push(l)}};this.abort=function(){i.aborted=!0,n.forEach(function(s){return s()})}},rM=r.unstable_scheduleCallback,oM=r.unstable_NormalPriority,zn={$$typeof:N,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function hh(){return{controller:new sM,data:new Map,refCount:0}}function cl(n){n.refCount--,n.refCount===0&&rM(oM,function(){n.controller.abort()})}var ul=null,dh=0,eo=0,no=null;function lM(n,i){if(ul===null){var s=ul=[];dh=0,eo=vd(),no={status:"pending",value:void 0,then:function(l){s.push(l)}}}return dh++,i.then(Cm,Cm),i}function Cm(){if(--dh===0&&ul!==null){no!==null&&(no.status="fulfilled");var n=ul;ul=null,eo=0,no=null;for(var i=0;i<n.length;i++)(0,n[i])()}}function cM(n,i){var s=[],l={status:"pending",value:null,reason:null,then:function(p){s.push(p)}};return n.then(function(){l.status="fulfilled",l.value=i;for(var p=0;p<s.length;p++)(0,s[p])(i)},function(p){for(l.status="rejected",l.reason=p,p=0;p<s.length;p++)(0,s[p])(void 0)}),l}var Dm=G.S;G.S=function(n,i){dg=Z(),typeof i=="object"&&i!==null&&typeof i.then=="function"&&lM(n,i),Dm!==null&&Dm(n,i)};var _r=I(null);function ph(){var n=_r.current;return n!==null?n:an.pooledCache}function Dc(n,i){i===null?lt(_r,_r.current):lt(_r,i.pool)}function Nm(){var n=ph();return n===null?null:{parent:zn._currentValue,pool:n}}var io=Error(a(460)),mh=Error(a(474)),Nc=Error(a(542)),Lc={then:function(){}};function Lm(n){return n=n.status,n==="fulfilled"||n==="rejected"}function Um(n,i,s){switch(s=n[s],s===void 0?n.push(i):s!==i&&(i.then(Ie,Ie),i=s),i.status){case"fulfilled":return i.value;case"rejected":throw n=i.reason,Om(n),n;default:if(typeof i.status=="string")i.then(Ie,Ie);else{if(n=an,n!==null&&100<n.shellSuspendCounter)throw Error(a(482));n=i,n.status="pending",n.then(function(l){if(i.status==="pending"){var p=i;p.status="fulfilled",p.value=l}},function(l){if(i.status==="pending"){var p=i;p.status="rejected",p.reason=l}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw n=i.reason,Om(n),n}throw yr=i,io}}function Mr(n){try{var i=n._init;return i(n._payload)}catch(s){throw s!==null&&typeof s=="object"&&typeof s.then=="function"?(yr=s,io):s}}var yr=null;function Pm(){if(yr===null)throw Error(a(459));var n=yr;return yr=null,n}function Om(n){if(n===io||n===Nc)throw Error(a(483))}var ao=null,fl=0;function Uc(n){var i=fl;return fl+=1,ao===null&&(ao=[]),Um(ao,n,i)}function hl(n,i){i=i.props.ref,n.ref=i!==void 0?i:null}function Pc(n,i){throw i.$$typeof===x?Error(a(525)):(n=Object.prototype.toString.call(i),Error(a(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n)))}function zm(n){function i(at,J){if(n){var ct=at.deletions;ct===null?(at.deletions=[J],at.flags|=16):ct.push(J)}}function s(at,J){if(!n)return null;for(;J!==null;)i(at,J),J=J.sibling;return null}function l(at){for(var J=new Map;at!==null;)at.key!==null?J.set(at.key,at):J.set(at.index,at),at=at.sibling;return J}function p(at,J){return at=Za(at,J),at.index=0,at.sibling=null,at}function v(at,J,ct){return at.index=ct,n?(ct=at.alternate,ct!==null?(ct=ct.index,ct<J?(at.flags|=67108866,J):ct):(at.flags|=67108866,J)):(at.flags|=1048576,J)}function T(at){return n&&at.alternate===null&&(at.flags|=67108866),at}function O(at,J,ct,bt){return J===null||J.tag!==6?(J=ih(ct,at.mode,bt),J.return=at,J):(J=p(J,ct),J.return=at,J)}function Y(at,J,ct,bt){var se=ct.type;return se===E?St(at,J,ct.props.children,bt,ct.key):J!==null&&(J.elementType===se||typeof se=="object"&&se!==null&&se.$$typeof===R&&Mr(se)===J.type)?(J=p(J,ct.props),hl(J,ct),J.return=at,J):(J=Tc(ct.type,ct.key,ct.props,null,at.mode,bt),hl(J,ct),J.return=at,J)}function ut(at,J,ct,bt){return J===null||J.tag!==4||J.stateNode.containerInfo!==ct.containerInfo||J.stateNode.implementation!==ct.implementation?(J=ah(ct,at.mode,bt),J.return=at,J):(J=p(J,ct.children||[]),J.return=at,J)}function St(at,J,ct,bt,se){return J===null||J.tag!==7?(J=mr(ct,at.mode,bt,se),J.return=at,J):(J=p(J,ct),J.return=at,J)}function Et(at,J,ct){if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return J=ih(""+J,at.mode,ct),J.return=at,J;if(typeof J=="object"&&J!==null){switch(J.$$typeof){case M:return ct=Tc(J.type,J.key,J.props,null,at.mode,ct),hl(ct,J),ct.return=at,ct;case y:return J=ah(J,at.mode,ct),J.return=at,J;case R:return J=Mr(J),Et(at,J,ct)}if($(J)||X(J))return J=mr(J,at.mode,ct,null),J.return=at,J;if(typeof J.then=="function")return Et(at,Uc(J),ct);if(J.$$typeof===N)return Et(at,Cc(at,J),ct);Pc(at,J)}return null}function pt(at,J,ct,bt){var se=J!==null?J.key:null;if(typeof ct=="string"&&ct!==""||typeof ct=="number"||typeof ct=="bigint")return se!==null?null:O(at,J,""+ct,bt);if(typeof ct=="object"&&ct!==null){switch(ct.$$typeof){case M:return ct.key===se?Y(at,J,ct,bt):null;case y:return ct.key===se?ut(at,J,ct,bt):null;case R:return ct=Mr(ct),pt(at,J,ct,bt)}if($(ct)||X(ct))return se!==null?null:St(at,J,ct,bt,null);if(typeof ct.then=="function")return pt(at,J,Uc(ct),bt);if(ct.$$typeof===N)return pt(at,J,Cc(at,ct),bt);Pc(at,ct)}return null}function vt(at,J,ct,bt,se){if(typeof bt=="string"&&bt!==""||typeof bt=="number"||typeof bt=="bigint")return at=at.get(ct)||null,O(J,at,""+bt,se);if(typeof bt=="object"&&bt!==null){switch(bt.$$typeof){case M:return at=at.get(bt.key===null?ct:bt.key)||null,Y(J,at,bt,se);case y:return at=at.get(bt.key===null?ct:bt.key)||null,ut(J,at,bt,se);case R:return bt=Mr(bt),vt(at,J,ct,bt,se)}if($(bt)||X(bt))return at=at.get(ct)||null,St(J,at,bt,se,null);if(typeof bt.then=="function")return vt(at,J,ct,Uc(bt),se);if(bt.$$typeof===N)return vt(at,J,ct,Cc(J,bt),se);Pc(J,bt)}return null}function Yt(at,J,ct,bt){for(var se=null,ke=null,Jt=J,xe=J=0,Re=null;Jt!==null&&xe<ct.length;xe++){Jt.index>xe?(Re=Jt,Jt=null):Re=Jt.sibling;var Ve=pt(at,Jt,ct[xe],bt);if(Ve===null){Jt===null&&(Jt=Re);break}n&&Jt&&Ve.alternate===null&&i(at,Jt),J=v(Ve,J,xe),ke===null?se=Ve:ke.sibling=Ve,ke=Ve,Jt=Re}if(xe===ct.length)return s(at,Jt),Fe&&Ka(at,xe),se;if(Jt===null){for(;xe<ct.length;xe++)Jt=Et(at,ct[xe],bt),Jt!==null&&(J=v(Jt,J,xe),ke===null?se=Jt:ke.sibling=Jt,ke=Jt);return Fe&&Ka(at,xe),se}for(Jt=l(Jt);xe<ct.length;xe++)Re=vt(Jt,at,xe,ct[xe],bt),Re!==null&&(n&&Re.alternate!==null&&Jt.delete(Re.key===null?xe:Re.key),J=v(Re,J,xe),ke===null?se=Re:ke.sibling=Re,ke=Re);return n&&Jt.forEach(function(js){return i(at,js)}),Fe&&Ka(at,xe),se}function oe(at,J,ct,bt){if(ct==null)throw Error(a(151));for(var se=null,ke=null,Jt=J,xe=J=0,Re=null,Ve=ct.next();Jt!==null&&!Ve.done;xe++,Ve=ct.next()){Jt.index>xe?(Re=Jt,Jt=null):Re=Jt.sibling;var js=pt(at,Jt,Ve.value,bt);if(js===null){Jt===null&&(Jt=Re);break}n&&Jt&&js.alternate===null&&i(at,Jt),J=v(js,J,xe),ke===null?se=js:ke.sibling=js,ke=js,Jt=Re}if(Ve.done)return s(at,Jt),Fe&&Ka(at,xe),se;if(Jt===null){for(;!Ve.done;xe++,Ve=ct.next())Ve=Et(at,Ve.value,bt),Ve!==null&&(J=v(Ve,J,xe),ke===null?se=Ve:ke.sibling=Ve,ke=Ve);return Fe&&Ka(at,xe),se}for(Jt=l(Jt);!Ve.done;xe++,Ve=ct.next())Ve=vt(Jt,at,xe,Ve.value,bt),Ve!==null&&(n&&Ve.alternate!==null&&Jt.delete(Ve.key===null?xe:Ve.key),J=v(Ve,J,xe),ke===null?se=Ve:ke.sibling=Ve,ke=Ve);return n&&Jt.forEach(function(My){return i(at,My)}),Fe&&Ka(at,xe),se}function nn(at,J,ct,bt){if(typeof ct=="object"&&ct!==null&&ct.type===E&&ct.key===null&&(ct=ct.props.children),typeof ct=="object"&&ct!==null){switch(ct.$$typeof){case M:t:{for(var se=ct.key;J!==null;){if(J.key===se){if(se=ct.type,se===E){if(J.tag===7){s(at,J.sibling),bt=p(J,ct.props.children),bt.return=at,at=bt;break t}}else if(J.elementType===se||typeof se=="object"&&se!==null&&se.$$typeof===R&&Mr(se)===J.type){s(at,J.sibling),bt=p(J,ct.props),hl(bt,ct),bt.return=at,at=bt;break t}s(at,J);break}else i(at,J);J=J.sibling}ct.type===E?(bt=mr(ct.props.children,at.mode,bt,ct.key),bt.return=at,at=bt):(bt=Tc(ct.type,ct.key,ct.props,null,at.mode,bt),hl(bt,ct),bt.return=at,at=bt)}return T(at);case y:t:{for(se=ct.key;J!==null;){if(J.key===se)if(J.tag===4&&J.stateNode.containerInfo===ct.containerInfo&&J.stateNode.implementation===ct.implementation){s(at,J.sibling),bt=p(J,ct.children||[]),bt.return=at,at=bt;break t}else{s(at,J);break}else i(at,J);J=J.sibling}bt=ah(ct,at.mode,bt),bt.return=at,at=bt}return T(at);case R:return ct=Mr(ct),nn(at,J,ct,bt)}if($(ct))return Yt(at,J,ct,bt);if(X(ct)){if(se=X(ct),typeof se!="function")throw Error(a(150));return ct=se.call(ct),oe(at,J,ct,bt)}if(typeof ct.then=="function")return nn(at,J,Uc(ct),bt);if(ct.$$typeof===N)return nn(at,J,Cc(at,ct),bt);Pc(at,ct)}return typeof ct=="string"&&ct!==""||typeof ct=="number"||typeof ct=="bigint"?(ct=""+ct,J!==null&&J.tag===6?(s(at,J.sibling),bt=p(J,ct),bt.return=at,at=bt):(s(at,J),bt=ih(ct,at.mode,bt),bt.return=at,at=bt),T(at)):s(at,J)}return function(at,J,ct,bt){try{fl=0;var se=nn(at,J,ct,bt);return ao=null,se}catch(Jt){if(Jt===io||Jt===Nc)throw Jt;var ke=zi(29,Jt,null,at.mode);return ke.lanes=bt,ke.return=at,ke}}}var Sr=zm(!0),Im=zm(!1),Ns=!1;function vh(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function gh(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,callbacks:null})}function Ls(n){return{lane:n,tag:0,payload:null,callback:null,next:null}}function Us(n,i,s){var l=n.updateQueue;if(l===null)return null;if(l=l.shared,(Ye&2)!==0){var p=l.pending;return p===null?i.next=i:(i.next=p.next,p.next=i),l.pending=i,i=wc(n),Mm(n,null,s),i}return Ec(n,l,i,s),wc(n)}function dl(n,i,s){if(i=i.updateQueue,i!==null&&(i=i.shared,(s&4194048)!==0)){var l=i.lanes;l&=n.pendingLanes,s|=l,i.lanes=s,Kt(n,s)}}function xh(n,i){var s=n.updateQueue,l=n.alternate;if(l!==null&&(l=l.updateQueue,s===l)){var p=null,v=null;if(s=s.firstBaseUpdate,s!==null){do{var T={lane:s.lane,tag:s.tag,payload:s.payload,callback:null,next:null};v===null?p=v=T:v=v.next=T,s=s.next}while(s!==null);v===null?p=v=i:v=v.next=i}else p=v=i;s={baseState:l.baseState,firstBaseUpdate:p,lastBaseUpdate:v,shared:l.shared,callbacks:l.callbacks},n.updateQueue=s;return}n=s.lastBaseUpdate,n===null?s.firstBaseUpdate=i:n.next=i,s.lastBaseUpdate=i}var _h=!1;function pl(){if(_h){var n=no;if(n!==null)throw n}}function ml(n,i,s,l){_h=!1;var p=n.updateQueue;Ns=!1;var v=p.firstBaseUpdate,T=p.lastBaseUpdate,O=p.shared.pending;if(O!==null){p.shared.pending=null;var Y=O,ut=Y.next;Y.next=null,T===null?v=ut:T.next=ut,T=Y;var St=n.alternate;St!==null&&(St=St.updateQueue,O=St.lastBaseUpdate,O!==T&&(O===null?St.firstBaseUpdate=ut:O.next=ut,St.lastBaseUpdate=Y))}if(v!==null){var Et=p.baseState;T=0,St=ut=Y=null,O=v;do{var pt=O.lane&-536870913,vt=pt!==O.lane;if(vt?(Ae&pt)===pt:(l&pt)===pt){pt!==0&&pt===eo&&(_h=!0),St!==null&&(St=St.next={lane:0,tag:O.tag,payload:O.payload,callback:null,next:null});t:{var Yt=n,oe=O;pt=i;var nn=s;switch(oe.tag){case 1:if(Yt=oe.payload,typeof Yt=="function"){Et=Yt.call(nn,Et,pt);break t}Et=Yt;break t;case 3:Yt.flags=Yt.flags&-65537|128;case 0:if(Yt=oe.payload,pt=typeof Yt=="function"?Yt.call(nn,Et,pt):Yt,pt==null)break t;Et=m({},Et,pt);break t;case 2:Ns=!0}}pt=O.callback,pt!==null&&(n.flags|=64,vt&&(n.flags|=8192),vt=p.callbacks,vt===null?p.callbacks=[pt]:vt.push(pt))}else vt={lane:pt,tag:O.tag,payload:O.payload,callback:O.callback,next:null},St===null?(ut=St=vt,Y=Et):St=St.next=vt,T|=pt;if(O=O.next,O===null){if(O=p.shared.pending,O===null)break;vt=O,O=vt.next,vt.next=null,p.lastBaseUpdate=vt,p.shared.pending=null}}while(!0);St===null&&(Y=Et),p.baseState=Y,p.firstBaseUpdate=ut,p.lastBaseUpdate=St,v===null&&(p.shared.lanes=0),Fs|=T,n.lanes=T,n.memoizedState=Et}}function Fm(n,i){if(typeof n!="function")throw Error(a(191,n));n.call(i)}function Bm(n,i){var s=n.callbacks;if(s!==null)for(n.callbacks=null,n=0;n<s.length;n++)Fm(s[n],i)}var so=I(null),Oc=I(0);function Hm(n,i){n=os,lt(Oc,n),lt(so,i),os=n|i.baseLanes}function Mh(){lt(Oc,os),lt(so,so.current)}function yh(){os=Oc.current,W(so),W(Oc)}var Ii=I(null),Ji=null;function Ps(n){var i=n.alternate;lt(Cn,Cn.current&1),lt(Ii,n),Ji===null&&(i===null||so.current!==null||i.memoizedState!==null)&&(Ji=n)}function Sh(n){lt(Cn,Cn.current),lt(Ii,n),Ji===null&&(Ji=n)}function Gm(n){n.tag===22?(lt(Cn,Cn.current),lt(Ii,n),Ji===null&&(Ji=n)):Os()}function Os(){lt(Cn,Cn.current),lt(Ii,Ii.current)}function Fi(n){W(Ii),Ji===n&&(Ji=null),W(Cn)}var Cn=I(0);function zc(n){for(var i=n;i!==null;){if(i.tag===13){var s=i.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||Rd(s)||Cd(s)))return i}else if(i.tag===19&&(i.memoizedProps.revealOrder==="forwards"||i.memoizedProps.revealOrder==="backwards"||i.memoizedProps.revealOrder==="unstable_legacy-backwards"||i.memoizedProps.revealOrder==="together")){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var $a=0,ge=null,tn=null,In=null,Ic=!1,ro=!1,br=!1,Fc=0,vl=0,oo=null,uM=0;function yn(){throw Error(a(321))}function bh(n,i){if(i===null)return!1;for(var s=0;s<i.length&&s<n.length;s++)if(!Oi(n[s],i[s]))return!1;return!0}function Eh(n,i,s,l,p,v){return $a=v,ge=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,G.H=n===null||n.memoizedState===null?Ev:Bh,br=!1,v=s(l,p),br=!1,ro&&(v=Vm(i,s,l,p)),km(n),v}function km(n){G.H=_l;var i=tn!==null&&tn.next!==null;if($a=0,In=tn=ge=null,Ic=!1,vl=0,oo=null,i)throw Error(a(300));n===null||Fn||(n=n.dependencies,n!==null&&Rc(n)&&(Fn=!0))}function Vm(n,i,s,l){ge=n;var p=0;do{if(ro&&(oo=null),vl=0,ro=!1,25<=p)throw Error(a(301));if(p+=1,In=tn=null,n.updateQueue!=null){var v=n.updateQueue;v.lastEffect=null,v.events=null,v.stores=null,v.memoCache!=null&&(v.memoCache.index=0)}G.H=wv,v=i(s,l)}while(ro);return v}function fM(){var n=G.H,i=n.useState()[0];return i=typeof i.then=="function"?gl(i):i,n=n.useState()[0],(tn!==null?tn.memoizedState:null)!==n&&(ge.flags|=1024),i}function wh(){var n=Fc!==0;return Fc=0,n}function Th(n,i,s){i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~s}function Ah(n){if(Ic){for(n=n.memoizedState;n!==null;){var i=n.queue;i!==null&&(i.pending=null),n=n.next}Ic=!1}$a=0,In=tn=ge=null,ro=!1,vl=Fc=0,oo=null}function vi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return In===null?ge.memoizedState=In=n:In=In.next=n,In}function Dn(){if(tn===null){var n=ge.alternate;n=n!==null?n.memoizedState:null}else n=tn.next;var i=In===null?ge.memoizedState:In.next;if(i!==null)In=i,tn=n;else{if(n===null)throw ge.alternate===null?Error(a(467)):Error(a(310));tn=n,n={memoizedState:tn.memoizedState,baseState:tn.baseState,baseQueue:tn.baseQueue,queue:tn.queue,next:null},In===null?ge.memoizedState=In=n:In=In.next=n}return In}function Bc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function gl(n){var i=vl;return vl+=1,oo===null&&(oo=[]),n=Um(oo,n,i),i=ge,(In===null?i.memoizedState:In.next)===null&&(i=i.alternate,G.H=i===null||i.memoizedState===null?Ev:Bh),n}function Hc(n){if(n!==null&&typeof n=="object"){if(typeof n.then=="function")return gl(n);if(n.$$typeof===N)return ii(n)}throw Error(a(438,String(n)))}function Rh(n){var i=null,s=ge.updateQueue;if(s!==null&&(i=s.memoCache),i==null){var l=ge.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(i={data:l.data.map(function(p){return p.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),s===null&&(s=Bc(),ge.updateQueue=s),s.memoCache=i,s=i.data[i.index],s===void 0)for(s=i.data[i.index]=Array(n),l=0;l<n;l++)s[l]=z;return i.index++,s}function ts(n,i){return typeof i=="function"?i(n):i}function Gc(n){var i=Dn();return Ch(i,tn,n)}function Ch(n,i,s){var l=n.queue;if(l===null)throw Error(a(311));l.lastRenderedReducer=s;var p=n.baseQueue,v=l.pending;if(v!==null){if(p!==null){var T=p.next;p.next=v.next,v.next=T}i.baseQueue=p=v,l.pending=null}if(v=n.baseState,p===null)n.memoizedState=v;else{i=p.next;var O=T=null,Y=null,ut=i,St=!1;do{var Et=ut.lane&-536870913;if(Et!==ut.lane?(Ae&Et)===Et:($a&Et)===Et){var pt=ut.revertLane;if(pt===0)Y!==null&&(Y=Y.next={lane:0,revertLane:0,gesture:null,action:ut.action,hasEagerState:ut.hasEagerState,eagerState:ut.eagerState,next:null}),Et===eo&&(St=!0);else if(($a&pt)===pt){ut=ut.next,pt===eo&&(St=!0);continue}else Et={lane:0,revertLane:ut.revertLane,gesture:null,action:ut.action,hasEagerState:ut.hasEagerState,eagerState:ut.eagerState,next:null},Y===null?(O=Y=Et,T=v):Y=Y.next=Et,ge.lanes|=pt,Fs|=pt;Et=ut.action,br&&s(v,Et),v=ut.hasEagerState?ut.eagerState:s(v,Et)}else pt={lane:Et,revertLane:ut.revertLane,gesture:ut.gesture,action:ut.action,hasEagerState:ut.hasEagerState,eagerState:ut.eagerState,next:null},Y===null?(O=Y=pt,T=v):Y=Y.next=pt,ge.lanes|=Et,Fs|=Et;ut=ut.next}while(ut!==null&&ut!==i);if(Y===null?T=v:Y.next=O,!Oi(v,n.memoizedState)&&(Fn=!0,St&&(s=no,s!==null)))throw s;n.memoizedState=v,n.baseState=T,n.baseQueue=Y,l.lastRenderedState=v}return p===null&&(l.lanes=0),[n.memoizedState,l.dispatch]}function Dh(n){var i=Dn(),s=i.queue;if(s===null)throw Error(a(311));s.lastRenderedReducer=n;var l=s.dispatch,p=s.pending,v=i.memoizedState;if(p!==null){s.pending=null;var T=p=p.next;do v=n(v,T.action),T=T.next;while(T!==p);Oi(v,i.memoizedState)||(Fn=!0),i.memoizedState=v,i.baseQueue===null&&(i.baseState=v),s.lastRenderedState=v}return[v,l]}function qm(n,i,s){var l=ge,p=Dn(),v=Fe;if(v){if(s===void 0)throw Error(a(407));s=s()}else s=i();var T=!Oi((tn||p).memoizedState,s);if(T&&(p.memoizedState=s,Fn=!0),p=p.queue,Uh(Ym.bind(null,l,p,n),[n]),p.getSnapshot!==i||T||In!==null&&In.memoizedState.tag&1){if(l.flags|=2048,lo(9,{destroy:void 0},Xm.bind(null,l,p,s,i),null),an===null)throw Error(a(349));v||($a&127)!==0||Wm(l,i,s)}return s}function Wm(n,i,s){n.flags|=16384,n={getSnapshot:i,value:s},i=ge.updateQueue,i===null?(i=Bc(),ge.updateQueue=i,i.stores=[n]):(s=i.stores,s===null?i.stores=[n]:s.push(n))}function Xm(n,i,s,l){i.value=s,i.getSnapshot=l,jm(i)&&Zm(n)}function Ym(n,i,s){return s(function(){jm(i)&&Zm(n)})}function jm(n){var i=n.getSnapshot;n=n.value;try{var s=i();return!Oi(n,s)}catch{return!0}}function Zm(n){var i=pr(n,2);i!==null&&Ni(i,n,2)}function Nh(n){var i=vi();if(typeof n=="function"){var s=n;if(n=s(),br){wt(!0);try{s()}finally{wt(!1)}}}return i.memoizedState=i.baseState=n,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ts,lastRenderedState:n},i}function Km(n,i,s,l){return n.baseState=s,Ch(n,tn,typeof l=="function"?l:ts)}function hM(n,i,s,l,p){if(qc(n))throw Error(a(485));if(n=i.action,n!==null){var v={payload:p,action:n,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(T){v.listeners.push(T)}};G.T!==null?s(!0):v.isTransition=!1,l(v),s=i.pending,s===null?(v.next=i.pending=v,Qm(i,v)):(v.next=s.next,i.pending=s.next=v)}}function Qm(n,i){var s=i.action,l=i.payload,p=n.state;if(i.isTransition){var v=G.T,T={};G.T=T;try{var O=s(p,l),Y=G.S;Y!==null&&Y(T,O),Jm(n,i,O)}catch(ut){Lh(n,i,ut)}finally{v!==null&&T.types!==null&&(v.types=T.types),G.T=v}}else try{v=s(p,l),Jm(n,i,v)}catch(ut){Lh(n,i,ut)}}function Jm(n,i,s){s!==null&&typeof s=="object"&&typeof s.then=="function"?s.then(function(l){$m(n,i,l)},function(l){return Lh(n,i,l)}):$m(n,i,s)}function $m(n,i,s){i.status="fulfilled",i.value=s,tv(i),n.state=s,i=n.pending,i!==null&&(s=i.next,s===i?n.pending=null:(s=s.next,i.next=s,Qm(n,s)))}function Lh(n,i,s){var l=n.pending;if(n.pending=null,l!==null){l=l.next;do i.status="rejected",i.reason=s,tv(i),i=i.next;while(i!==l)}n.action=null}function tv(n){n=n.listeners;for(var i=0;i<n.length;i++)(0,n[i])()}function ev(n,i){return i}function nv(n,i){if(Fe){var s=an.formState;if(s!==null){t:{var l=ge;if(Fe){if(un){e:{for(var p=un,v=Qi;p.nodeType!==8;){if(!v){p=null;break e}if(p=$i(p.nextSibling),p===null){p=null;break e}}v=p.data,p=v==="F!"||v==="F"?p:null}if(p){un=$i(p.nextSibling),l=p.data==="F!";break t}}Cs(l)}l=!1}l&&(i=s[0])}}return s=vi(),s.memoizedState=s.baseState=i,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ev,lastRenderedState:i},s.queue=l,s=yv.bind(null,ge,l),l.dispatch=s,l=Nh(!1),v=Fh.bind(null,ge,!1,l.queue),l=vi(),p={state:i,dispatch:null,action:n,pending:null},l.queue=p,s=hM.bind(null,ge,p,v,s),p.dispatch=s,l.memoizedState=n,[i,s,!1]}function iv(n){var i=Dn();return av(i,tn,n)}function av(n,i,s){if(i=Ch(n,i,ev)[0],n=Gc(ts)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var l=gl(i)}catch(T){throw T===io?Nc:T}else l=i;i=Dn();var p=i.queue,v=p.dispatch;return s!==i.memoizedState&&(ge.flags|=2048,lo(9,{destroy:void 0},dM.bind(null,p,s),null)),[l,v,n]}function dM(n,i){n.action=i}function sv(n){var i=Dn(),s=tn;if(s!==null)return av(i,s,n);Dn(),i=i.memoizedState,s=Dn();var l=s.queue.dispatch;return s.memoizedState=n,[i,l,!1]}function lo(n,i,s,l){return n={tag:n,create:s,deps:l,inst:i,next:null},i=ge.updateQueue,i===null&&(i=Bc(),ge.updateQueue=i),s=i.lastEffect,s===null?i.lastEffect=n.next=n:(l=s.next,s.next=n,n.next=l,i.lastEffect=n),n}function rv(){return Dn().memoizedState}function kc(n,i,s,l){var p=vi();ge.flags|=n,p.memoizedState=lo(1|i,{destroy:void 0},s,l===void 0?null:l)}function Vc(n,i,s,l){var p=Dn();l=l===void 0?null:l;var v=p.memoizedState.inst;tn!==null&&l!==null&&bh(l,tn.memoizedState.deps)?p.memoizedState=lo(i,v,s,l):(ge.flags|=n,p.memoizedState=lo(1|i,v,s,l))}function ov(n,i){kc(8390656,8,n,i)}function Uh(n,i){Vc(2048,8,n,i)}function pM(n){ge.flags|=4;var i=ge.updateQueue;if(i===null)i=Bc(),ge.updateQueue=i,i.events=[n];else{var s=i.events;s===null?i.events=[n]:s.push(n)}}function lv(n){var i=Dn().memoizedState;return pM({ref:i,nextImpl:n}),function(){if((Ye&2)!==0)throw Error(a(440));return i.impl.apply(void 0,arguments)}}function cv(n,i){return Vc(4,2,n,i)}function uv(n,i){return Vc(4,4,n,i)}function fv(n,i){if(typeof i=="function"){n=n();var s=i(n);return function(){typeof s=="function"?s():i(null)}}if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function hv(n,i,s){s=s!=null?s.concat([n]):null,Vc(4,4,fv.bind(null,i,n),s)}function Ph(){}function dv(n,i){var s=Dn();i=i===void 0?null:i;var l=s.memoizedState;return i!==null&&bh(i,l[1])?l[0]:(s.memoizedState=[n,i],n)}function pv(n,i){var s=Dn();i=i===void 0?null:i;var l=s.memoizedState;if(i!==null&&bh(i,l[1]))return l[0];if(l=n(),br){wt(!0);try{n()}finally{wt(!1)}}return s.memoizedState=[l,i],l}function Oh(n,i,s){return s===void 0||($a&1073741824)!==0&&(Ae&261930)===0?n.memoizedState=i:(n.memoizedState=s,n=mg(),ge.lanes|=n,Fs|=n,s)}function mv(n,i,s,l){return Oi(s,i)?s:so.current!==null?(n=Oh(n,s,l),Oi(n,i)||(Fn=!0),n):($a&42)===0||($a&1073741824)!==0&&(Ae&261930)===0?(Fn=!0,n.memoizedState=s):(n=mg(),ge.lanes|=n,Fs|=n,i)}function vv(n,i,s,l,p){var v=k.p;k.p=v!==0&&8>v?v:8;var T=G.T,O={};G.T=O,Fh(n,!1,i,s);try{var Y=p(),ut=G.S;if(ut!==null&&ut(O,Y),Y!==null&&typeof Y=="object"&&typeof Y.then=="function"){var St=cM(Y,l);xl(n,i,St,Gi(n))}else xl(n,i,l,Gi(n))}catch(Et){xl(n,i,{then:function(){},status:"rejected",reason:Et},Gi())}finally{k.p=v,T!==null&&O.types!==null&&(T.types=O.types),G.T=T}}function mM(){}function zh(n,i,s,l){if(n.tag!==5)throw Error(a(476));var p=gv(n).queue;vv(n,p,i,Q,s===null?mM:function(){return xv(n),s(l)})}function gv(n){var i=n.memoizedState;if(i!==null)return i;i={memoizedState:Q,baseState:Q,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ts,lastRenderedState:Q},next:null};var s={};return i.next={memoizedState:s,baseState:s,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ts,lastRenderedState:s},next:null},n.memoizedState=i,n=n.alternate,n!==null&&(n.memoizedState=i),i}function xv(n){var i=gv(n);i.next===null&&(i=n.alternate.memoizedState),xl(n,i.next.queue,{},Gi())}function Ih(){return ii(Ol)}function _v(){return Dn().memoizedState}function Mv(){return Dn().memoizedState}function vM(n){for(var i=n.return;i!==null;){switch(i.tag){case 24:case 3:var s=Gi();n=Ls(s);var l=Us(i,n,s);l!==null&&(Ni(l,i,s),dl(l,i,s)),i={cache:hh()},n.payload=i;return}i=i.return}}function gM(n,i,s){var l=Gi();s={lane:l,revertLane:0,gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},qc(n)?Sv(i,s):(s=eh(n,i,s,l),s!==null&&(Ni(s,n,l),bv(s,i,l)))}function yv(n,i,s){var l=Gi();xl(n,i,s,l)}function xl(n,i,s,l){var p={lane:l,revertLane:0,gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null};if(qc(n))Sv(i,p);else{var v=n.alternate;if(n.lanes===0&&(v===null||v.lanes===0)&&(v=i.lastRenderedReducer,v!==null))try{var T=i.lastRenderedState,O=v(T,s);if(p.hasEagerState=!0,p.eagerState=O,Oi(O,T))return Ec(n,i,p,0),an===null&&bc(),!1}catch{}if(s=eh(n,i,p,l),s!==null)return Ni(s,n,l),bv(s,i,l),!0}return!1}function Fh(n,i,s,l){if(l={lane:2,revertLane:vd(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},qc(n)){if(i)throw Error(a(479))}else i=eh(n,s,l,2),i!==null&&Ni(i,n,2)}function qc(n){var i=n.alternate;return n===ge||i!==null&&i===ge}function Sv(n,i){ro=Ic=!0;var s=n.pending;s===null?i.next=i:(i.next=s.next,s.next=i),n.pending=i}function bv(n,i,s){if((s&4194048)!==0){var l=i.lanes;l&=n.pendingLanes,s|=l,i.lanes=s,Kt(n,s)}}var _l={readContext:ii,use:Hc,useCallback:yn,useContext:yn,useEffect:yn,useImperativeHandle:yn,useLayoutEffect:yn,useInsertionEffect:yn,useMemo:yn,useReducer:yn,useRef:yn,useState:yn,useDebugValue:yn,useDeferredValue:yn,useTransition:yn,useSyncExternalStore:yn,useId:yn,useHostTransitionStatus:yn,useFormState:yn,useActionState:yn,useOptimistic:yn,useMemoCache:yn,useCacheRefresh:yn};_l.useEffectEvent=yn;var Ev={readContext:ii,use:Hc,useCallback:function(n,i){return vi().memoizedState=[n,i===void 0?null:i],n},useContext:ii,useEffect:ov,useImperativeHandle:function(n,i,s){s=s!=null?s.concat([n]):null,kc(4194308,4,fv.bind(null,i,n),s)},useLayoutEffect:function(n,i){return kc(4194308,4,n,i)},useInsertionEffect:function(n,i){kc(4,2,n,i)},useMemo:function(n,i){var s=vi();i=i===void 0?null:i;var l=n();if(br){wt(!0);try{n()}finally{wt(!1)}}return s.memoizedState=[l,i],l},useReducer:function(n,i,s){var l=vi();if(s!==void 0){var p=s(i);if(br){wt(!0);try{s(i)}finally{wt(!1)}}}else p=i;return l.memoizedState=l.baseState=p,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:p},l.queue=n,n=n.dispatch=gM.bind(null,ge,n),[l.memoizedState,n]},useRef:function(n){var i=vi();return n={current:n},i.memoizedState=n},useState:function(n){n=Nh(n);var i=n.queue,s=yv.bind(null,ge,i);return i.dispatch=s,[n.memoizedState,s]},useDebugValue:Ph,useDeferredValue:function(n,i){var s=vi();return Oh(s,n,i)},useTransition:function(){var n=Nh(!1);return n=vv.bind(null,ge,n.queue,!0,!1),vi().memoizedState=n,[!1,n]},useSyncExternalStore:function(n,i,s){var l=ge,p=vi();if(Fe){if(s===void 0)throw Error(a(407));s=s()}else{if(s=i(),an===null)throw Error(a(349));(Ae&127)!==0||Wm(l,i,s)}p.memoizedState=s;var v={value:s,getSnapshot:i};return p.queue=v,ov(Ym.bind(null,l,v,n),[n]),l.flags|=2048,lo(9,{destroy:void 0},Xm.bind(null,l,v,s,i),null),s},useId:function(){var n=vi(),i=an.identifierPrefix;if(Fe){var s=Ea,l=ba;s=(l&~(1<<32-gt(l)-1)).toString(32)+s,i="_"+i+"R_"+s,s=Fc++,0<s&&(i+="H"+s.toString(32)),i+="_"}else s=uM++,i="_"+i+"r_"+s.toString(32)+"_";return n.memoizedState=i},useHostTransitionStatus:Ih,useFormState:nv,useActionState:nv,useOptimistic:function(n){var i=vi();i.memoizedState=i.baseState=n;var s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=s,i=Fh.bind(null,ge,!0,s),s.dispatch=i,[n,i]},useMemoCache:Rh,useCacheRefresh:function(){return vi().memoizedState=vM.bind(null,ge)},useEffectEvent:function(n){var i=vi(),s={impl:n};return i.memoizedState=s,function(){if((Ye&2)!==0)throw Error(a(440));return s.impl.apply(void 0,arguments)}}},Bh={readContext:ii,use:Hc,useCallback:dv,useContext:ii,useEffect:Uh,useImperativeHandle:hv,useInsertionEffect:cv,useLayoutEffect:uv,useMemo:pv,useReducer:Gc,useRef:rv,useState:function(){return Gc(ts)},useDebugValue:Ph,useDeferredValue:function(n,i){var s=Dn();return mv(s,tn.memoizedState,n,i)},useTransition:function(){var n=Gc(ts)[0],i=Dn().memoizedState;return[typeof n=="boolean"?n:gl(n),i]},useSyncExternalStore:qm,useId:_v,useHostTransitionStatus:Ih,useFormState:iv,useActionState:iv,useOptimistic:function(n,i){var s=Dn();return Km(s,tn,n,i)},useMemoCache:Rh,useCacheRefresh:Mv};Bh.useEffectEvent=lv;var wv={readContext:ii,use:Hc,useCallback:dv,useContext:ii,useEffect:Uh,useImperativeHandle:hv,useInsertionEffect:cv,useLayoutEffect:uv,useMemo:pv,useReducer:Dh,useRef:rv,useState:function(){return Dh(ts)},useDebugValue:Ph,useDeferredValue:function(n,i){var s=Dn();return tn===null?Oh(s,n,i):mv(s,tn.memoizedState,n,i)},useTransition:function(){var n=Dh(ts)[0],i=Dn().memoizedState;return[typeof n=="boolean"?n:gl(n),i]},useSyncExternalStore:qm,useId:_v,useHostTransitionStatus:Ih,useFormState:sv,useActionState:sv,useOptimistic:function(n,i){var s=Dn();return tn!==null?Km(s,tn,n,i):(s.baseState=n,[n,s.queue.dispatch])},useMemoCache:Rh,useCacheRefresh:Mv};wv.useEffectEvent=lv;function Hh(n,i,s,l){i=n.memoizedState,s=s(l,i),s=s==null?i:m({},i,s),n.memoizedState=s,n.lanes===0&&(n.updateQueue.baseState=s)}var Gh={enqueueSetState:function(n,i,s){n=n._reactInternals;var l=Gi(),p=Ls(l);p.payload=i,s!=null&&(p.callback=s),i=Us(n,p,l),i!==null&&(Ni(i,n,l),dl(i,n,l))},enqueueReplaceState:function(n,i,s){n=n._reactInternals;var l=Gi(),p=Ls(l);p.tag=1,p.payload=i,s!=null&&(p.callback=s),i=Us(n,p,l),i!==null&&(Ni(i,n,l),dl(i,n,l))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var s=Gi(),l=Ls(s);l.tag=2,i!=null&&(l.callback=i),i=Us(n,l,s),i!==null&&(Ni(i,n,s),dl(i,n,s))}};function Tv(n,i,s,l,p,v,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(l,v,T):i.prototype&&i.prototype.isPureReactComponent?!sl(s,l)||!sl(p,v):!0}function Av(n,i,s,l){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(s,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(s,l),i.state!==n&&Gh.enqueueReplaceState(i,i.state,null)}function Er(n,i){var s=i;if("ref"in i){s={};for(var l in i)l!=="ref"&&(s[l]=i[l])}if(n=n.defaultProps){s===i&&(s=m({},s));for(var p in n)s[p]===void 0&&(s[p]=n[p])}return s}function Rv(n){Sc(n)}function Cv(n){console.error(n)}function Dv(n){Sc(n)}function Wc(n,i){try{var s=n.onUncaughtError;s(i.value,{componentStack:i.stack})}catch(l){setTimeout(function(){throw l})}}function Nv(n,i,s){try{var l=n.onCaughtError;l(s.value,{componentStack:s.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(p){setTimeout(function(){throw p})}}function kh(n,i,s){return s=Ls(s),s.tag=3,s.payload={element:null},s.callback=function(){Wc(n,i)},s}function Lv(n){return n=Ls(n),n.tag=3,n}function Uv(n,i,s,l){var p=s.type.getDerivedStateFromError;if(typeof p=="function"){var v=l.value;n.payload=function(){return p(v)},n.callback=function(){Nv(i,s,l)}}var T=s.stateNode;T!==null&&typeof T.componentDidCatch=="function"&&(n.callback=function(){Nv(i,s,l),typeof p!="function"&&(Bs===null?Bs=new Set([this]):Bs.add(this));var O=l.stack;this.componentDidCatch(l.value,{componentStack:O!==null?O:""})})}function xM(n,i,s,l,p){if(s.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(i=s.alternate,i!==null&&to(i,s,p,!0),s=Ii.current,s!==null){switch(s.tag){case 31:case 13:return Ji===null?iu():s.alternate===null&&Sn===0&&(Sn=3),s.flags&=-257,s.flags|=65536,s.lanes=p,l===Lc?s.flags|=16384:(i=s.updateQueue,i===null?s.updateQueue=new Set([l]):i.add(l),dd(n,l,p)),!1;case 22:return s.flags|=65536,l===Lc?s.flags|=16384:(i=s.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([l])},s.updateQueue=i):(s=i.retryQueue,s===null?i.retryQueue=new Set([l]):s.add(l)),dd(n,l,p)),!1}throw Error(a(435,s.tag))}return dd(n,l,p),iu(),!1}if(Fe)return i=Ii.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=p,l!==oh&&(n=Error(a(422),{cause:l}),ll(ji(n,s)))):(l!==oh&&(i=Error(a(423),{cause:l}),ll(ji(i,s))),n=n.current.alternate,n.flags|=65536,p&=-p,n.lanes|=p,l=ji(l,s),p=kh(n.stateNode,l,p),xh(n,p),Sn!==4&&(Sn=2)),!1;var v=Error(a(520),{cause:l});if(v=ji(v,s),Al===null?Al=[v]:Al.push(v),Sn!==4&&(Sn=2),i===null)return!0;l=ji(l,s),s=i;do{switch(s.tag){case 3:return s.flags|=65536,n=p&-p,s.lanes|=n,n=kh(s.stateNode,l,n),xh(s,n),!1;case 1:if(i=s.type,v=s.stateNode,(s.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(Bs===null||!Bs.has(v))))return s.flags|=65536,p&=-p,s.lanes|=p,p=Lv(p),Uv(p,n,s,l),xh(s,p),!1}s=s.return}while(s!==null);return!1}var Vh=Error(a(461)),Fn=!1;function ai(n,i,s,l){i.child=n===null?Im(i,null,s,l):Sr(i,n.child,s,l)}function Pv(n,i,s,l,p){s=s.render;var v=i.ref;if("ref"in l){var T={};for(var O in l)O!=="ref"&&(T[O]=l[O])}else T=l;return xr(i),l=Eh(n,i,s,T,v,p),O=wh(),n!==null&&!Fn?(Th(n,i,p),es(n,i,p)):(Fe&&O&&sh(i),i.flags|=1,ai(n,i,l,p),i.child)}function Ov(n,i,s,l,p){if(n===null){var v=s.type;return typeof v=="function"&&!nh(v)&&v.defaultProps===void 0&&s.compare===null?(i.tag=15,i.type=v,zv(n,i,v,l,p)):(n=Tc(s.type,null,l,i,i.mode,p),n.ref=i.ref,n.return=i,i.child=n)}if(v=n.child,!Qh(n,p)){var T=v.memoizedProps;if(s=s.compare,s=s!==null?s:sl,s(T,l)&&n.ref===i.ref)return es(n,i,p)}return i.flags|=1,n=Za(v,l),n.ref=i.ref,n.return=i,i.child=n}function zv(n,i,s,l,p){if(n!==null){var v=n.memoizedProps;if(sl(v,l)&&n.ref===i.ref)if(Fn=!1,i.pendingProps=l=v,Qh(n,p))(n.flags&131072)!==0&&(Fn=!0);else return i.lanes=n.lanes,es(n,i,p)}return qh(n,i,s,l,p)}function Iv(n,i,s,l){var p=l.children,v=n!==null?n.memoizedState:null;if(n===null&&i.stateNode===null&&(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((i.flags&128)!==0){if(v=v!==null?v.baseLanes|s:s,n!==null){for(l=i.child=n.child,p=0;l!==null;)p=p|l.lanes|l.childLanes,l=l.sibling;l=p&~v}else l=0,i.child=null;return Fv(n,i,v,s,l)}if((s&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},n!==null&&Dc(i,v!==null?v.cachePool:null),v!==null?Hm(i,v):Mh(),Gm(i);else return l=i.lanes=536870912,Fv(n,i,v!==null?v.baseLanes|s:s,s,l)}else v!==null?(Dc(i,v.cachePool),Hm(i,v),Os(),i.memoizedState=null):(n!==null&&Dc(i,null),Mh(),Os());return ai(n,i,p,s),i.child}function Ml(n,i){return n!==null&&n.tag===22||i.stateNode!==null||(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.sibling}function Fv(n,i,s,l,p){var v=ph();return v=v===null?null:{parent:zn._currentValue,pool:v},i.memoizedState={baseLanes:s,cachePool:v},n!==null&&Dc(i,null),Mh(),Gm(i),n!==null&&to(n,i,l,!0),i.childLanes=p,null}function Xc(n,i){return i=jc({mode:i.mode,children:i.children},n.mode),i.ref=n.ref,n.child=i,i.return=n,i}function Bv(n,i,s){return Sr(i,n.child,null,s),n=Xc(i,i.pendingProps),n.flags|=2,Fi(i),i.memoizedState=null,n}function _M(n,i,s){var l=i.pendingProps,p=(i.flags&128)!==0;if(i.flags&=-129,n===null){if(Fe){if(l.mode==="hidden")return n=Xc(i,l),i.lanes=536870912,Ml(null,n);if(Sh(i),(n=un)?(n=Qg(n,Qi),n=n!==null&&n.data==="&"?n:null,n!==null&&(i.memoizedState={dehydrated:n,treeContext:As!==null?{id:ba,overflow:Ea}:null,retryLane:536870912,hydrationErrors:null},s=Sm(n),s.return=i,i.child=s,ni=i,un=null)):n=null,n===null)throw Cs(i);return i.lanes=536870912,null}return Xc(i,l)}var v=n.memoizedState;if(v!==null){var T=v.dehydrated;if(Sh(i),p)if(i.flags&256)i.flags&=-257,i=Bv(n,i,s);else if(i.memoizedState!==null)i.child=n.child,i.flags|=128,i=null;else throw Error(a(558));else if(Fn||to(n,i,s,!1),p=(s&n.childLanes)!==0,Fn||p){if(l=an,l!==null&&(T=Ft(l,s),T!==0&&T!==v.retryLane))throw v.retryLane=T,pr(n,T),Ni(l,n,T),Vh;iu(),i=Bv(n,i,s)}else n=v.treeContext,un=$i(T.nextSibling),ni=i,Fe=!0,Rs=null,Qi=!1,n!==null&&wm(i,n),i=Xc(i,l),i.flags|=4096;return i}return n=Za(n.child,{mode:l.mode,children:l.children}),n.ref=i.ref,i.child=n,n.return=i,n}function Yc(n,i){var s=i.ref;if(s===null)n!==null&&n.ref!==null&&(i.flags|=4194816);else{if(typeof s!="function"&&typeof s!="object")throw Error(a(284));(n===null||n.ref!==s)&&(i.flags|=4194816)}}function qh(n,i,s,l,p){return xr(i),s=Eh(n,i,s,l,void 0,p),l=wh(),n!==null&&!Fn?(Th(n,i,p),es(n,i,p)):(Fe&&l&&sh(i),i.flags|=1,ai(n,i,s,p),i.child)}function Hv(n,i,s,l,p,v){return xr(i),i.updateQueue=null,s=Vm(i,l,s,p),km(n),l=wh(),n!==null&&!Fn?(Th(n,i,v),es(n,i,v)):(Fe&&l&&sh(i),i.flags|=1,ai(n,i,s,v),i.child)}function Gv(n,i,s,l,p){if(xr(i),i.stateNode===null){var v=Kr,T=s.contextType;typeof T=="object"&&T!==null&&(v=ii(T)),v=new s(l,v),i.memoizedState=v.state!==null&&v.state!==void 0?v.state:null,v.updater=Gh,i.stateNode=v,v._reactInternals=i,v=i.stateNode,v.props=l,v.state=i.memoizedState,v.refs={},vh(i),T=s.contextType,v.context=typeof T=="object"&&T!==null?ii(T):Kr,v.state=i.memoizedState,T=s.getDerivedStateFromProps,typeof T=="function"&&(Hh(i,s,T,l),v.state=i.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof v.getSnapshotBeforeUpdate=="function"||typeof v.UNSAFE_componentWillMount!="function"&&typeof v.componentWillMount!="function"||(T=v.state,typeof v.componentWillMount=="function"&&v.componentWillMount(),typeof v.UNSAFE_componentWillMount=="function"&&v.UNSAFE_componentWillMount(),T!==v.state&&Gh.enqueueReplaceState(v,v.state,null),ml(i,l,v,p),pl(),v.state=i.memoizedState),typeof v.componentDidMount=="function"&&(i.flags|=4194308),l=!0}else if(n===null){v=i.stateNode;var O=i.memoizedProps,Y=Er(s,O);v.props=Y;var ut=v.context,St=s.contextType;T=Kr,typeof St=="object"&&St!==null&&(T=ii(St));var Et=s.getDerivedStateFromProps;St=typeof Et=="function"||typeof v.getSnapshotBeforeUpdate=="function",O=i.pendingProps!==O,St||typeof v.UNSAFE_componentWillReceiveProps!="function"&&typeof v.componentWillReceiveProps!="function"||(O||ut!==T)&&Av(i,v,l,T),Ns=!1;var pt=i.memoizedState;v.state=pt,ml(i,l,v,p),pl(),ut=i.memoizedState,O||pt!==ut||Ns?(typeof Et=="function"&&(Hh(i,s,Et,l),ut=i.memoizedState),(Y=Ns||Tv(i,s,Y,l,pt,ut,T))?(St||typeof v.UNSAFE_componentWillMount!="function"&&typeof v.componentWillMount!="function"||(typeof v.componentWillMount=="function"&&v.componentWillMount(),typeof v.UNSAFE_componentWillMount=="function"&&v.UNSAFE_componentWillMount()),typeof v.componentDidMount=="function"&&(i.flags|=4194308)):(typeof v.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=ut),v.props=l,v.state=ut,v.context=T,l=Y):(typeof v.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{v=i.stateNode,gh(n,i),T=i.memoizedProps,St=Er(s,T),v.props=St,Et=i.pendingProps,pt=v.context,ut=s.contextType,Y=Kr,typeof ut=="object"&&ut!==null&&(Y=ii(ut)),O=s.getDerivedStateFromProps,(ut=typeof O=="function"||typeof v.getSnapshotBeforeUpdate=="function")||typeof v.UNSAFE_componentWillReceiveProps!="function"&&typeof v.componentWillReceiveProps!="function"||(T!==Et||pt!==Y)&&Av(i,v,l,Y),Ns=!1,pt=i.memoizedState,v.state=pt,ml(i,l,v,p),pl();var vt=i.memoizedState;T!==Et||pt!==vt||Ns||n!==null&&n.dependencies!==null&&Rc(n.dependencies)?(typeof O=="function"&&(Hh(i,s,O,l),vt=i.memoizedState),(St=Ns||Tv(i,s,St,l,pt,vt,Y)||n!==null&&n.dependencies!==null&&Rc(n.dependencies))?(ut||typeof v.UNSAFE_componentWillUpdate!="function"&&typeof v.componentWillUpdate!="function"||(typeof v.componentWillUpdate=="function"&&v.componentWillUpdate(l,vt,Y),typeof v.UNSAFE_componentWillUpdate=="function"&&v.UNSAFE_componentWillUpdate(l,vt,Y)),typeof v.componentDidUpdate=="function"&&(i.flags|=4),typeof v.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof v.componentDidUpdate!="function"||T===n.memoizedProps&&pt===n.memoizedState||(i.flags|=4),typeof v.getSnapshotBeforeUpdate!="function"||T===n.memoizedProps&&pt===n.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=vt),v.props=l,v.state=vt,v.context=Y,l=St):(typeof v.componentDidUpdate!="function"||T===n.memoizedProps&&pt===n.memoizedState||(i.flags|=4),typeof v.getSnapshotBeforeUpdate!="function"||T===n.memoizedProps&&pt===n.memoizedState||(i.flags|=1024),l=!1)}return v=l,Yc(n,i),l=(i.flags&128)!==0,v||l?(v=i.stateNode,s=l&&typeof s.getDerivedStateFromError!="function"?null:v.render(),i.flags|=1,n!==null&&l?(i.child=Sr(i,n.child,null,p),i.child=Sr(i,null,s,p)):ai(n,i,s,p),i.memoizedState=v.state,n=i.child):n=es(n,i,p),n}function kv(n,i,s,l){return vr(),i.flags|=256,ai(n,i,s,l),i.child}var Wh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Xh(n){return{baseLanes:n,cachePool:Nm()}}function Yh(n,i,s){return n=n!==null?n.childLanes&~s:0,i&&(n|=Hi),n}function Vv(n,i,s){var l=i.pendingProps,p=!1,v=(i.flags&128)!==0,T;if((T=v)||(T=n!==null&&n.memoizedState===null?!1:(Cn.current&2)!==0),T&&(p=!0,i.flags&=-129),T=(i.flags&32)!==0,i.flags&=-33,n===null){if(Fe){if(p?Ps(i):Os(),(n=un)?(n=Qg(n,Qi),n=n!==null&&n.data!=="&"?n:null,n!==null&&(i.memoizedState={dehydrated:n,treeContext:As!==null?{id:ba,overflow:Ea}:null,retryLane:536870912,hydrationErrors:null},s=Sm(n),s.return=i,i.child=s,ni=i,un=null)):n=null,n===null)throw Cs(i);return Cd(n)?i.lanes=32:i.lanes=536870912,null}var O=l.children;return l=l.fallback,p?(Os(),p=i.mode,O=jc({mode:"hidden",children:O},p),l=mr(l,p,s,null),O.return=i,l.return=i,O.sibling=l,i.child=O,l=i.child,l.memoizedState=Xh(s),l.childLanes=Yh(n,T,s),i.memoizedState=Wh,Ml(null,l)):(Ps(i),jh(i,O))}var Y=n.memoizedState;if(Y!==null&&(O=Y.dehydrated,O!==null)){if(v)i.flags&256?(Ps(i),i.flags&=-257,i=Zh(n,i,s)):i.memoizedState!==null?(Os(),i.child=n.child,i.flags|=128,i=null):(Os(),O=l.fallback,p=i.mode,l=jc({mode:"visible",children:l.children},p),O=mr(O,p,s,null),O.flags|=2,l.return=i,O.return=i,l.sibling=O,i.child=l,Sr(i,n.child,null,s),l=i.child,l.memoizedState=Xh(s),l.childLanes=Yh(n,T,s),i.memoizedState=Wh,i=Ml(null,l));else if(Ps(i),Cd(O)){if(T=O.nextSibling&&O.nextSibling.dataset,T)var ut=T.dgst;T=ut,l=Error(a(419)),l.stack="",l.digest=T,ll({value:l,source:null,stack:null}),i=Zh(n,i,s)}else if(Fn||to(n,i,s,!1),T=(s&n.childLanes)!==0,Fn||T){if(T=an,T!==null&&(l=Ft(T,s),l!==0&&l!==Y.retryLane))throw Y.retryLane=l,pr(n,l),Ni(T,n,l),Vh;Rd(O)||iu(),i=Zh(n,i,s)}else Rd(O)?(i.flags|=192,i.child=n.child,i=null):(n=Y.treeContext,un=$i(O.nextSibling),ni=i,Fe=!0,Rs=null,Qi=!1,n!==null&&wm(i,n),i=jh(i,l.children),i.flags|=4096);return i}return p?(Os(),O=l.fallback,p=i.mode,Y=n.child,ut=Y.sibling,l=Za(Y,{mode:"hidden",children:l.children}),l.subtreeFlags=Y.subtreeFlags&65011712,ut!==null?O=Za(ut,O):(O=mr(O,p,s,null),O.flags|=2),O.return=i,l.return=i,l.sibling=O,i.child=l,Ml(null,l),l=i.child,O=n.child.memoizedState,O===null?O=Xh(s):(p=O.cachePool,p!==null?(Y=zn._currentValue,p=p.parent!==Y?{parent:Y,pool:Y}:p):p=Nm(),O={baseLanes:O.baseLanes|s,cachePool:p}),l.memoizedState=O,l.childLanes=Yh(n,T,s),i.memoizedState=Wh,Ml(n.child,l)):(Ps(i),s=n.child,n=s.sibling,s=Za(s,{mode:"visible",children:l.children}),s.return=i,s.sibling=null,n!==null&&(T=i.deletions,T===null?(i.deletions=[n],i.flags|=16):T.push(n)),i.child=s,i.memoizedState=null,s)}function jh(n,i){return i=jc({mode:"visible",children:i},n.mode),i.return=n,n.child=i}function jc(n,i){return n=zi(22,n,null,i),n.lanes=0,n}function Zh(n,i,s){return Sr(i,n.child,null,s),n=jh(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function qv(n,i,s){n.lanes|=i;var l=n.alternate;l!==null&&(l.lanes|=i),uh(n.return,i,s)}function Kh(n,i,s,l,p,v){var T=n.memoizedState;T===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:s,tailMode:p,treeForkCount:v}:(T.isBackwards=i,T.rendering=null,T.renderingStartTime=0,T.last=l,T.tail=s,T.tailMode=p,T.treeForkCount=v)}function Wv(n,i,s){var l=i.pendingProps,p=l.revealOrder,v=l.tail;l=l.children;var T=Cn.current,O=(T&2)!==0;if(O?(T=T&1|2,i.flags|=128):T&=1,lt(Cn,T),ai(n,i,l,s),l=Fe?ol:0,!O&&n!==null&&(n.flags&128)!==0)t:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&qv(n,s,i);else if(n.tag===19)qv(n,s,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break t;for(;n.sibling===null;){if(n.return===null||n.return===i)break t;n=n.return}n.sibling.return=n.return,n=n.sibling}switch(p){case"forwards":for(s=i.child,p=null;s!==null;)n=s.alternate,n!==null&&zc(n)===null&&(p=s),s=s.sibling;s=p,s===null?(p=i.child,i.child=null):(p=s.sibling,s.sibling=null),Kh(i,!1,p,s,v,l);break;case"backwards":case"unstable_legacy-backwards":for(s=null,p=i.child,i.child=null;p!==null;){if(n=p.alternate,n!==null&&zc(n)===null){i.child=p;break}n=p.sibling,p.sibling=s,s=p,p=n}Kh(i,!0,s,null,v,l);break;case"together":Kh(i,!1,null,null,void 0,l);break;default:i.memoizedState=null}return i.child}function es(n,i,s){if(n!==null&&(i.dependencies=n.dependencies),Fs|=i.lanes,(s&i.childLanes)===0)if(n!==null){if(to(n,i,s,!1),(s&i.childLanes)===0)return null}else return null;if(n!==null&&i.child!==n.child)throw Error(a(153));if(i.child!==null){for(n=i.child,s=Za(n,n.pendingProps),i.child=s,s.return=i;n.sibling!==null;)n=n.sibling,s=s.sibling=Za(n,n.pendingProps),s.return=i;s.sibling=null}return i.child}function Qh(n,i){return(n.lanes&i)!==0?!0:(n=n.dependencies,!!(n!==null&&Rc(n)))}function MM(n,i,s){switch(i.tag){case 3:dt(i,i.stateNode.containerInfo),Ds(i,zn,n.memoizedState.cache),vr();break;case 27:case 5:Qt(i);break;case 4:dt(i,i.stateNode.containerInfo);break;case 10:Ds(i,i.type,i.memoizedProps.value);break;case 31:if(i.memoizedState!==null)return i.flags|=128,Sh(i),null;break;case 13:var l=i.memoizedState;if(l!==null)return l.dehydrated!==null?(Ps(i),i.flags|=128,null):(s&i.child.childLanes)!==0?Vv(n,i,s):(Ps(i),n=es(n,i,s),n!==null?n.sibling:null);Ps(i);break;case 19:var p=(n.flags&128)!==0;if(l=(s&i.childLanes)!==0,l||(to(n,i,s,!1),l=(s&i.childLanes)!==0),p){if(l)return Wv(n,i,s);i.flags|=128}if(p=i.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),lt(Cn,Cn.current),l)break;return null;case 22:return i.lanes=0,Iv(n,i,s,i.pendingProps);case 24:Ds(i,zn,n.memoizedState.cache)}return es(n,i,s)}function Xv(n,i,s){if(n!==null)if(n.memoizedProps!==i.pendingProps)Fn=!0;else{if(!Qh(n,s)&&(i.flags&128)===0)return Fn=!1,MM(n,i,s);Fn=(n.flags&131072)!==0}else Fn=!1,Fe&&(i.flags&1048576)!==0&&Em(i,ol,i.index);switch(i.lanes=0,i.tag){case 16:t:{var l=i.pendingProps;if(n=Mr(i.elementType),i.type=n,typeof n=="function")nh(n)?(l=Er(n,l),i.tag=1,i=Gv(null,i,n,l,s)):(i.tag=0,i=qh(null,i,n,l,s));else{if(n!=null){var p=n.$$typeof;if(p===C){i.tag=11,i=Pv(null,i,n,l,s);break t}else if(p===b){i.tag=14,i=Ov(null,i,n,l,s);break t}}throw i=it(n)||n,Error(a(306,i,""))}}return i;case 0:return qh(n,i,i.type,i.pendingProps,s);case 1:return l=i.type,p=Er(l,i.pendingProps),Gv(n,i,l,p,s);case 3:t:{if(dt(i,i.stateNode.containerInfo),n===null)throw Error(a(387));l=i.pendingProps;var v=i.memoizedState;p=v.element,gh(n,i),ml(i,l,null,s);var T=i.memoizedState;if(l=T.cache,Ds(i,zn,l),l!==v.cache&&fh(i,[zn],s,!0),pl(),l=T.element,v.isDehydrated)if(v={element:l,isDehydrated:!1,cache:T.cache},i.updateQueue.baseState=v,i.memoizedState=v,i.flags&256){i=kv(n,i,l,s);break t}else if(l!==p){p=ji(Error(a(424)),i),ll(p),i=kv(n,i,l,s);break t}else for(n=i.stateNode.containerInfo,n.nodeType===9?n=n.body:n=n.nodeName==="HTML"?n.ownerDocument.body:n,un=$i(n.firstChild),ni=i,Fe=!0,Rs=null,Qi=!0,s=Im(i,null,l,s),i.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling;else{if(vr(),l===p){i=es(n,i,s);break t}ai(n,i,l,s)}i=i.child}return i;case 26:return Yc(n,i),n===null?(s=i1(i.type,null,i.pendingProps,null))?i.memoizedState=s:Fe||(s=i.type,n=i.pendingProps,l=uu(yt.current).createElement(s),l[Vn]=i,l[ei]=n,si(l,s,n),Rn(l),i.stateNode=l):i.memoizedState=i1(i.type,n.memoizedProps,i.pendingProps,n.memoizedState),null;case 27:return Qt(i),n===null&&Fe&&(l=i.stateNode=t1(i.type,i.pendingProps,yt.current),ni=i,Qi=!0,p=un,Vs(i.type)?(Dd=p,un=$i(l.firstChild)):un=p),ai(n,i,i.pendingProps.children,s),Yc(n,i),n===null&&(i.flags|=4194304),i.child;case 5:return n===null&&Fe&&((p=l=un)&&(l=KM(l,i.type,i.pendingProps,Qi),l!==null?(i.stateNode=l,ni=i,un=$i(l.firstChild),Qi=!1,p=!0):p=!1),p||Cs(i)),Qt(i),p=i.type,v=i.pendingProps,T=n!==null?n.memoizedProps:null,l=v.children,wd(p,v)?l=null:T!==null&&wd(p,T)&&(i.flags|=32),i.memoizedState!==null&&(p=Eh(n,i,fM,null,null,s),Ol._currentValue=p),Yc(n,i),ai(n,i,l,s),i.child;case 6:return n===null&&Fe&&((n=s=un)&&(s=QM(s,i.pendingProps,Qi),s!==null?(i.stateNode=s,ni=i,un=null,n=!0):n=!1),n||Cs(i)),null;case 13:return Vv(n,i,s);case 4:return dt(i,i.stateNode.containerInfo),l=i.pendingProps,n===null?i.child=Sr(i,null,l,s):ai(n,i,l,s),i.child;case 11:return Pv(n,i,i.type,i.pendingProps,s);case 7:return ai(n,i,i.pendingProps,s),i.child;case 8:return ai(n,i,i.pendingProps.children,s),i.child;case 12:return ai(n,i,i.pendingProps.children,s),i.child;case 10:return l=i.pendingProps,Ds(i,i.type,l.value),ai(n,i,l.children,s),i.child;case 9:return p=i.type._context,l=i.pendingProps.children,xr(i),p=ii(p),l=l(p),i.flags|=1,ai(n,i,l,s),i.child;case 14:return Ov(n,i,i.type,i.pendingProps,s);case 15:return zv(n,i,i.type,i.pendingProps,s);case 19:return Wv(n,i,s);case 31:return _M(n,i,s);case 22:return Iv(n,i,s,i.pendingProps);case 24:return xr(i),l=ii(zn),n===null?(p=ph(),p===null&&(p=an,v=hh(),p.pooledCache=v,v.refCount++,v!==null&&(p.pooledCacheLanes|=s),p=v),i.memoizedState={parent:l,cache:p},vh(i),Ds(i,zn,p)):((n.lanes&s)!==0&&(gh(n,i),ml(i,null,null,s),pl()),p=n.memoizedState,v=i.memoizedState,p.parent!==l?(p={parent:l,cache:l},i.memoizedState=p,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=p),Ds(i,zn,l)):(l=v.cache,Ds(i,zn,l),l!==p.cache&&fh(i,[zn],s,!0))),ai(n,i,i.pendingProps.children,s),i.child;case 29:throw i.pendingProps}throw Error(a(156,i.tag))}function ns(n){n.flags|=4}function Jh(n,i,s,l,p){if((i=(n.mode&32)!==0)&&(i=!1),i){if(n.flags|=16777216,(p&335544128)===p)if(n.stateNode.complete)n.flags|=8192;else if(_g())n.flags|=8192;else throw yr=Lc,mh}else n.flags&=-16777217}function Yv(n,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)n.flags&=-16777217;else if(n.flags|=16777216,!l1(i))if(_g())n.flags|=8192;else throw yr=Lc,mh}function Zc(n,i){i!==null&&(n.flags|=4),n.flags&16384&&(i=n.tag!==22?zt():536870912,n.lanes|=i,ho|=i)}function yl(n,i){if(!Fe)switch(n.tailMode){case"hidden":i=n.tail;for(var s=null;i!==null;)i.alternate!==null&&(s=i),i=i.sibling;s===null?n.tail=null:s.sibling=null;break;case"collapsed":s=n.tail;for(var l=null;s!==null;)s.alternate!==null&&(l=s),s=s.sibling;l===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:l.sibling=null}}function fn(n){var i=n.alternate!==null&&n.alternate.child===n.child,s=0,l=0;if(i)for(var p=n.child;p!==null;)s|=p.lanes|p.childLanes,l|=p.subtreeFlags&65011712,l|=p.flags&65011712,p.return=n,p=p.sibling;else for(p=n.child;p!==null;)s|=p.lanes|p.childLanes,l|=p.subtreeFlags,l|=p.flags,p.return=n,p=p.sibling;return n.subtreeFlags|=l,n.childLanes=s,i}function yM(n,i,s){var l=i.pendingProps;switch(rh(i),i.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return fn(i),null;case 1:return fn(i),null;case 3:return s=i.stateNode,l=null,n!==null&&(l=n.memoizedState.cache),i.memoizedState.cache!==l&&(i.flags|=2048),Ja(zn),Tt(),s.pendingContext&&(s.context=s.pendingContext,s.pendingContext=null),(n===null||n.child===null)&&($r(i)?ns(i):n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,lh())),fn(i),null;case 26:var p=i.type,v=i.memoizedState;return n===null?(ns(i),v!==null?(fn(i),Yv(i,v)):(fn(i),Jh(i,p,null,l,s))):v?v!==n.memoizedState?(ns(i),fn(i),Yv(i,v)):(fn(i),i.flags&=-16777217):(n=n.memoizedProps,n!==l&&ns(i),fn(i),Jh(i,p,n,l,s)),null;case 27:if(Gt(i),s=yt.current,p=i.type,n!==null&&i.stateNode!=null)n.memoizedProps!==l&&ns(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return fn(i),null}n=j.current,$r(i)?Tm(i):(n=t1(p,l,s),i.stateNode=n,ns(i))}return fn(i),null;case 5:if(Gt(i),p=i.type,n!==null&&i.stateNode!=null)n.memoizedProps!==l&&ns(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return fn(i),null}if(v=j.current,$r(i))Tm(i);else{var T=uu(yt.current);switch(v){case 1:v=T.createElementNS("http://www.w3.org/2000/svg",p);break;case 2:v=T.createElementNS("http://www.w3.org/1998/Math/MathML",p);break;default:switch(p){case"svg":v=T.createElementNS("http://www.w3.org/2000/svg",p);break;case"math":v=T.createElementNS("http://www.w3.org/1998/Math/MathML",p);break;case"script":v=T.createElement("div"),v.innerHTML="<script><\/script>",v=v.removeChild(v.firstChild);break;case"select":v=typeof l.is=="string"?T.createElement("select",{is:l.is}):T.createElement("select"),l.multiple?v.multiple=!0:l.size&&(v.size=l.size);break;default:v=typeof l.is=="string"?T.createElement(p,{is:l.is}):T.createElement(p)}}v[Vn]=i,v[ei]=l;t:for(T=i.child;T!==null;){if(T.tag===5||T.tag===6)v.appendChild(T.stateNode);else if(T.tag!==4&&T.tag!==27&&T.child!==null){T.child.return=T,T=T.child;continue}if(T===i)break t;for(;T.sibling===null;){if(T.return===null||T.return===i)break t;T=T.return}T.sibling.return=T.return,T=T.sibling}i.stateNode=v;t:switch(si(v,p,l),p){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break t;case"img":l=!0;break t;default:l=!1}l&&ns(i)}}return fn(i),Jh(i,i.type,n===null?null:n.memoizedProps,i.pendingProps,s),null;case 6:if(n&&i.stateNode!=null)n.memoizedProps!==l&&ns(i);else{if(typeof l!="string"&&i.stateNode===null)throw Error(a(166));if(n=yt.current,$r(i)){if(n=i.stateNode,s=i.memoizedProps,l=null,p=ni,p!==null)switch(p.tag){case 27:case 5:l=p.memoizedProps}n[Vn]=i,n=!!(n.nodeValue===s||l!==null&&l.suppressHydrationWarning===!0||Vg(n.nodeValue,s)),n||Cs(i,!0)}else n=uu(n).createTextNode(l),n[Vn]=i,i.stateNode=n}return fn(i),null;case 31:if(s=i.memoizedState,n===null||n.memoizedState!==null){if(l=$r(i),s!==null){if(n===null){if(!l)throw Error(a(318));if(n=i.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(a(557));n[Vn]=i}else vr(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;fn(i),n=!1}else s=lh(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=s),n=!0;if(!n)return i.flags&256?(Fi(i),i):(Fi(i),null);if((i.flags&128)!==0)throw Error(a(558))}return fn(i),null;case 13:if(l=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(p=$r(i),l!==null&&l.dehydrated!==null){if(n===null){if(!p)throw Error(a(318));if(p=i.memoizedState,p=p!==null?p.dehydrated:null,!p)throw Error(a(317));p[Vn]=i}else vr(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;fn(i),p=!1}else p=lh(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=p),p=!0;if(!p)return i.flags&256?(Fi(i),i):(Fi(i),null)}return Fi(i),(i.flags&128)!==0?(i.lanes=s,i):(s=l!==null,n=n!==null&&n.memoizedState!==null,s&&(l=i.child,p=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(p=l.alternate.memoizedState.cachePool.pool),v=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(v=l.memoizedState.cachePool.pool),v!==p&&(l.flags|=2048)),s!==n&&s&&(i.child.flags|=8192),Zc(i,i.updateQueue),fn(i),null);case 4:return Tt(),n===null&&Md(i.stateNode.containerInfo),fn(i),null;case 10:return Ja(i.type),fn(i),null;case 19:if(W(Cn),l=i.memoizedState,l===null)return fn(i),null;if(p=(i.flags&128)!==0,v=l.rendering,v===null)if(p)yl(l,!1);else{if(Sn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(v=zc(n),v!==null){for(i.flags|=128,yl(l,!1),n=v.updateQueue,i.updateQueue=n,Zc(i,n),i.subtreeFlags=0,n=s,s=i.child;s!==null;)ym(s,n),s=s.sibling;return lt(Cn,Cn.current&1|2),Fe&&Ka(i,l.treeForkCount),i.child}n=n.sibling}l.tail!==null&&Z()>tu&&(i.flags|=128,p=!0,yl(l,!1),i.lanes=4194304)}else{if(!p)if(n=zc(v),n!==null){if(i.flags|=128,p=!0,n=n.updateQueue,i.updateQueue=n,Zc(i,n),yl(l,!0),l.tail===null&&l.tailMode==="hidden"&&!v.alternate&&!Fe)return fn(i),null}else 2*Z()-l.renderingStartTime>tu&&s!==536870912&&(i.flags|=128,p=!0,yl(l,!1),i.lanes=4194304);l.isBackwards?(v.sibling=i.child,i.child=v):(n=l.last,n!==null?n.sibling=v:i.child=v,l.last=v)}return l.tail!==null?(n=l.tail,l.rendering=n,l.tail=n.sibling,l.renderingStartTime=Z(),n.sibling=null,s=Cn.current,lt(Cn,p?s&1|2:s&1),Fe&&Ka(i,l.treeForkCount),n):(fn(i),null);case 22:case 23:return Fi(i),yh(),l=i.memoizedState!==null,n!==null?n.memoizedState!==null!==l&&(i.flags|=8192):l&&(i.flags|=8192),l?(s&536870912)!==0&&(i.flags&128)===0&&(fn(i),i.subtreeFlags&6&&(i.flags|=8192)):fn(i),s=i.updateQueue,s!==null&&Zc(i,s.retryQueue),s=null,n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),l=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(l=i.memoizedState.cachePool.pool),l!==s&&(i.flags|=2048),n!==null&&W(_r),null;case 24:return s=null,n!==null&&(s=n.memoizedState.cache),i.memoizedState.cache!==s&&(i.flags|=2048),Ja(zn),fn(i),null;case 25:return null;case 30:return null}throw Error(a(156,i.tag))}function SM(n,i){switch(rh(i),i.tag){case 1:return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Ja(zn),Tt(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 26:case 27:case 5:return Gt(i),null;case 31:if(i.memoizedState!==null){if(Fi(i),i.alternate===null)throw Error(a(340));vr()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 13:if(Fi(i),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(a(340));vr()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return W(Cn),null;case 4:return Tt(),null;case 10:return Ja(i.type),null;case 22:case 23:return Fi(i),yh(),n!==null&&W(_r),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 24:return Ja(zn),null;case 25:return null;default:return null}}function jv(n,i){switch(rh(i),i.tag){case 3:Ja(zn),Tt();break;case 26:case 27:case 5:Gt(i);break;case 4:Tt();break;case 31:i.memoizedState!==null&&Fi(i);break;case 13:Fi(i);break;case 19:W(Cn);break;case 10:Ja(i.type);break;case 22:case 23:Fi(i),yh(),n!==null&&W(_r);break;case 24:Ja(zn)}}function Sl(n,i){try{var s=i.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var p=l.next;s=p;do{if((s.tag&n)===n){l=void 0;var v=s.create,T=s.inst;l=v(),T.destroy=l}s=s.next}while(s!==p)}}catch(O){Je(i,i.return,O)}}function zs(n,i,s){try{var l=i.updateQueue,p=l!==null?l.lastEffect:null;if(p!==null){var v=p.next;l=v;do{if((l.tag&n)===n){var T=l.inst,O=T.destroy;if(O!==void 0){T.destroy=void 0,p=i;var Y=s,ut=O;try{ut()}catch(St){Je(p,Y,St)}}}l=l.next}while(l!==v)}}catch(St){Je(i,i.return,St)}}function Zv(n){var i=n.updateQueue;if(i!==null){var s=n.stateNode;try{Bm(i,s)}catch(l){Je(n,n.return,l)}}}function Kv(n,i,s){s.props=Er(n.type,n.memoizedProps),s.state=n.memoizedState;try{s.componentWillUnmount()}catch(l){Je(n,i,l)}}function bl(n,i){try{var s=n.ref;if(s!==null){switch(n.tag){case 26:case 27:case 5:var l=n.stateNode;break;case 30:l=n.stateNode;break;default:l=n.stateNode}typeof s=="function"?n.refCleanup=s(l):s.current=l}}catch(p){Je(n,i,p)}}function wa(n,i){var s=n.ref,l=n.refCleanup;if(s!==null)if(typeof l=="function")try{l()}catch(p){Je(n,i,p)}finally{n.refCleanup=null,n=n.alternate,n!=null&&(n.refCleanup=null)}else if(typeof s=="function")try{s(null)}catch(p){Je(n,i,p)}else s.current=null}function Qv(n){var i=n.type,s=n.memoizedProps,l=n.stateNode;try{t:switch(i){case"button":case"input":case"select":case"textarea":s.autoFocus&&l.focus();break t;case"img":s.src?l.src=s.src:s.srcSet&&(l.srcset=s.srcSet)}}catch(p){Je(n,n.return,p)}}function $h(n,i,s){try{var l=n.stateNode;qM(l,n.type,s,i),l[ei]=i}catch(p){Je(n,n.return,p)}}function Jv(n){return n.tag===5||n.tag===3||n.tag===26||n.tag===27&&Vs(n.type)||n.tag===4}function td(n){t:for(;;){for(;n.sibling===null;){if(n.return===null||Jv(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.tag===27&&Vs(n.type)||n.flags&2||n.child===null||n.tag===4)continue t;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function ed(n,i,s){var l=n.tag;if(l===5||l===6)n=n.stateNode,i?(s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s).insertBefore(n,i):(i=s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s,i.appendChild(n),s=s._reactRootContainer,s!=null||i.onclick!==null||(i.onclick=Ie));else if(l!==4&&(l===27&&Vs(n.type)&&(s=n.stateNode,i=null),n=n.child,n!==null))for(ed(n,i,s),n=n.sibling;n!==null;)ed(n,i,s),n=n.sibling}function Kc(n,i,s){var l=n.tag;if(l===5||l===6)n=n.stateNode,i?s.insertBefore(n,i):s.appendChild(n);else if(l!==4&&(l===27&&Vs(n.type)&&(s=n.stateNode),n=n.child,n!==null))for(Kc(n,i,s),n=n.sibling;n!==null;)Kc(n,i,s),n=n.sibling}function $v(n){var i=n.stateNode,s=n.memoizedProps;try{for(var l=n.type,p=i.attributes;p.length;)i.removeAttributeNode(p[0]);si(i,l,s),i[Vn]=n,i[ei]=s}catch(v){Je(n,n.return,v)}}var is=!1,Bn=!1,nd=!1,tg=typeof WeakSet=="function"?WeakSet:Set,Jn=null;function bM(n,i){if(n=n.containerInfo,bd=gu,n=hm(n),Zf(n)){if("selectionStart"in n)var s={start:n.selectionStart,end:n.selectionEnd};else t:{s=(s=n.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var p=l.anchorOffset,v=l.focusNode;l=l.focusOffset;try{s.nodeType,v.nodeType}catch{s=null;break t}var T=0,O=-1,Y=-1,ut=0,St=0,Et=n,pt=null;e:for(;;){for(var vt;Et!==s||p!==0&&Et.nodeType!==3||(O=T+p),Et!==v||l!==0&&Et.nodeType!==3||(Y=T+l),Et.nodeType===3&&(T+=Et.nodeValue.length),(vt=Et.firstChild)!==null;)pt=Et,Et=vt;for(;;){if(Et===n)break e;if(pt===s&&++ut===p&&(O=T),pt===v&&++St===l&&(Y=T),(vt=Et.nextSibling)!==null)break;Et=pt,pt=Et.parentNode}Et=vt}s=O===-1||Y===-1?null:{start:O,end:Y}}else s=null}s=s||{start:0,end:0}}else s=null;for(Ed={focusedElem:n,selectionRange:s},gu=!1,Jn=i;Jn!==null;)if(i=Jn,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Jn=n;else for(;Jn!==null;){switch(i=Jn,v=i.alternate,n=i.flags,i.tag){case 0:if((n&4)!==0&&(n=i.updateQueue,n=n!==null?n.events:null,n!==null))for(s=0;s<n.length;s++)p=n[s],p.ref.impl=p.nextImpl;break;case 11:case 15:break;case 1:if((n&1024)!==0&&v!==null){n=void 0,s=i,p=v.memoizedProps,v=v.memoizedState,l=s.stateNode;try{var Yt=Er(s.type,p);n=l.getSnapshotBeforeUpdate(Yt,v),l.__reactInternalSnapshotBeforeUpdate=n}catch(oe){Je(s,s.return,oe)}}break;case 3:if((n&1024)!==0){if(n=i.stateNode.containerInfo,s=n.nodeType,s===9)Ad(n);else if(s===1)switch(n.nodeName){case"HEAD":case"HTML":case"BODY":Ad(n);break;default:n.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((n&1024)!==0)throw Error(a(163))}if(n=i.sibling,n!==null){n.return=i.return,Jn=n;break}Jn=i.return}}function eg(n,i,s){var l=s.flags;switch(s.tag){case 0:case 11:case 15:ss(n,s),l&4&&Sl(5,s);break;case 1:if(ss(n,s),l&4)if(n=s.stateNode,i===null)try{n.componentDidMount()}catch(T){Je(s,s.return,T)}else{var p=Er(s.type,i.memoizedProps);i=i.memoizedState;try{n.componentDidUpdate(p,i,n.__reactInternalSnapshotBeforeUpdate)}catch(T){Je(s,s.return,T)}}l&64&&Zv(s),l&512&&bl(s,s.return);break;case 3:if(ss(n,s),l&64&&(n=s.updateQueue,n!==null)){if(i=null,s.child!==null)switch(s.child.tag){case 27:case 5:i=s.child.stateNode;break;case 1:i=s.child.stateNode}try{Bm(n,i)}catch(T){Je(s,s.return,T)}}break;case 27:i===null&&l&4&&$v(s);case 26:case 5:ss(n,s),i===null&&l&4&&Qv(s),l&512&&bl(s,s.return);break;case 12:ss(n,s);break;case 31:ss(n,s),l&4&&ag(n,s);break;case 13:ss(n,s),l&4&&sg(n,s),l&64&&(n=s.memoizedState,n!==null&&(n=n.dehydrated,n!==null&&(s=LM.bind(null,s),JM(n,s))));break;case 22:if(l=s.memoizedState!==null||is,!l){i=i!==null&&i.memoizedState!==null||Bn,p=is;var v=Bn;is=l,(Bn=i)&&!v?rs(n,s,(s.subtreeFlags&8772)!==0):ss(n,s),is=p,Bn=v}break;case 30:break;default:ss(n,s)}}function ng(n){var i=n.alternate;i!==null&&(n.alternate=null,ng(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&qr(i)),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}var mn=null,Ai=!1;function as(n,i,s){for(s=s.child;s!==null;)ig(n,i,s),s=s.sibling}function ig(n,i,s){if(nt&&typeof nt.onCommitFiberUnmount=="function")try{nt.onCommitFiberUnmount(L,s)}catch{}switch(s.tag){case 26:Bn||wa(s,i),as(n,i,s),s.memoizedState?s.memoizedState.count--:s.stateNode&&(s=s.stateNode,s.parentNode.removeChild(s));break;case 27:Bn||wa(s,i);var l=mn,p=Ai;Vs(s.type)&&(mn=s.stateNode,Ai=!1),as(n,i,s),Ll(s.stateNode),mn=l,Ai=p;break;case 5:Bn||wa(s,i);case 6:if(l=mn,p=Ai,mn=null,as(n,i,s),mn=l,Ai=p,mn!==null)if(Ai)try{(mn.nodeType===9?mn.body:mn.nodeName==="HTML"?mn.ownerDocument.body:mn).removeChild(s.stateNode)}catch(v){Je(s,i,v)}else try{mn.removeChild(s.stateNode)}catch(v){Je(s,i,v)}break;case 18:mn!==null&&(Ai?(n=mn,Zg(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,s.stateNode),yo(n)):Zg(mn,s.stateNode));break;case 4:l=mn,p=Ai,mn=s.stateNode.containerInfo,Ai=!0,as(n,i,s),mn=l,Ai=p;break;case 0:case 11:case 14:case 15:zs(2,s,i),Bn||zs(4,s,i),as(n,i,s);break;case 1:Bn||(wa(s,i),l=s.stateNode,typeof l.componentWillUnmount=="function"&&Kv(s,i,l)),as(n,i,s);break;case 21:as(n,i,s);break;case 22:Bn=(l=Bn)||s.memoizedState!==null,as(n,i,s),Bn=l;break;default:as(n,i,s)}}function ag(n,i){if(i.memoizedState===null&&(n=i.alternate,n!==null&&(n=n.memoizedState,n!==null))){n=n.dehydrated;try{yo(n)}catch(s){Je(i,i.return,s)}}}function sg(n,i){if(i.memoizedState===null&&(n=i.alternate,n!==null&&(n=n.memoizedState,n!==null&&(n=n.dehydrated,n!==null))))try{yo(n)}catch(s){Je(i,i.return,s)}}function EM(n){switch(n.tag){case 31:case 13:case 19:var i=n.stateNode;return i===null&&(i=n.stateNode=new tg),i;case 22:return n=n.stateNode,i=n._retryCache,i===null&&(i=n._retryCache=new tg),i;default:throw Error(a(435,n.tag))}}function Qc(n,i){var s=EM(n);i.forEach(function(l){if(!s.has(l)){s.add(l);var p=UM.bind(null,n,l);l.then(p,p)}})}function Ri(n,i){var s=i.deletions;if(s!==null)for(var l=0;l<s.length;l++){var p=s[l],v=n,T=i,O=T;t:for(;O!==null;){switch(O.tag){case 27:if(Vs(O.type)){mn=O.stateNode,Ai=!1;break t}break;case 5:mn=O.stateNode,Ai=!1;break t;case 3:case 4:mn=O.stateNode.containerInfo,Ai=!0;break t}O=O.return}if(mn===null)throw Error(a(160));ig(v,T,p),mn=null,Ai=!1,v=p.alternate,v!==null&&(v.return=null),p.return=null}if(i.subtreeFlags&13886)for(i=i.child;i!==null;)rg(i,n),i=i.sibling}var fa=null;function rg(n,i){var s=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:Ri(i,n),Ci(n),l&4&&(zs(3,n,n.return),Sl(3,n),zs(5,n,n.return));break;case 1:Ri(i,n),Ci(n),l&512&&(Bn||s===null||wa(s,s.return)),l&64&&is&&(n=n.updateQueue,n!==null&&(l=n.callbacks,l!==null&&(s=n.shared.hiddenCallbacks,n.shared.hiddenCallbacks=s===null?l:s.concat(l))));break;case 26:var p=fa;if(Ri(i,n),Ci(n),l&512&&(Bn||s===null||wa(s,s.return)),l&4){var v=s!==null?s.memoizedState:null;if(l=n.memoizedState,s===null)if(l===null)if(n.stateNode===null){t:{l=n.type,s=n.memoizedProps,p=p.ownerDocument||p;e:switch(l){case"title":v=p.getElementsByTagName("title")[0],(!v||v[Sa]||v[Vn]||v.namespaceURI==="http://www.w3.org/2000/svg"||v.hasAttribute("itemprop"))&&(v=p.createElement(l),p.head.insertBefore(v,p.querySelector("head > title"))),si(v,l,s),v[Vn]=n,Rn(v),l=v;break t;case"link":var T=r1("link","href",p).get(l+(s.href||""));if(T){for(var O=0;O<T.length;O++)if(v=T[O],v.getAttribute("href")===(s.href==null||s.href===""?null:s.href)&&v.getAttribute("rel")===(s.rel==null?null:s.rel)&&v.getAttribute("title")===(s.title==null?null:s.title)&&v.getAttribute("crossorigin")===(s.crossOrigin==null?null:s.crossOrigin)){T.splice(O,1);break e}}v=p.createElement(l),si(v,l,s),p.head.appendChild(v);break;case"meta":if(T=r1("meta","content",p).get(l+(s.content||""))){for(O=0;O<T.length;O++)if(v=T[O],v.getAttribute("content")===(s.content==null?null:""+s.content)&&v.getAttribute("name")===(s.name==null?null:s.name)&&v.getAttribute("property")===(s.property==null?null:s.property)&&v.getAttribute("http-equiv")===(s.httpEquiv==null?null:s.httpEquiv)&&v.getAttribute("charset")===(s.charSet==null?null:s.charSet)){T.splice(O,1);break e}}v=p.createElement(l),si(v,l,s),p.head.appendChild(v);break;default:throw Error(a(468,l))}v[Vn]=n,Rn(v),l=v}n.stateNode=l}else o1(p,n.type,n.stateNode);else n.stateNode=s1(p,l,n.memoizedProps);else v!==l?(v===null?s.stateNode!==null&&(s=s.stateNode,s.parentNode.removeChild(s)):v.count--,l===null?o1(p,n.type,n.stateNode):s1(p,l,n.memoizedProps)):l===null&&n.stateNode!==null&&$h(n,n.memoizedProps,s.memoizedProps)}break;case 27:Ri(i,n),Ci(n),l&512&&(Bn||s===null||wa(s,s.return)),s!==null&&l&4&&$h(n,n.memoizedProps,s.memoizedProps);break;case 5:if(Ri(i,n),Ci(n),l&512&&(Bn||s===null||wa(s,s.return)),n.flags&32){p=n.stateNode;try{Ei(p,"")}catch(Yt){Je(n,n.return,Yt)}}l&4&&n.stateNode!=null&&(p=n.memoizedProps,$h(n,p,s!==null?s.memoizedProps:p)),l&1024&&(nd=!0);break;case 6:if(Ri(i,n),Ci(n),l&4){if(n.stateNode===null)throw Error(a(162));l=n.memoizedProps,s=n.stateNode;try{s.nodeValue=l}catch(Yt){Je(n,n.return,Yt)}}break;case 3:if(du=null,p=fa,fa=fu(i.containerInfo),Ri(i,n),fa=p,Ci(n),l&4&&s!==null&&s.memoizedState.isDehydrated)try{yo(i.containerInfo)}catch(Yt){Je(n,n.return,Yt)}nd&&(nd=!1,og(n));break;case 4:l=fa,fa=fu(n.stateNode.containerInfo),Ri(i,n),Ci(n),fa=l;break;case 12:Ri(i,n),Ci(n);break;case 31:Ri(i,n),Ci(n),l&4&&(l=n.updateQueue,l!==null&&(n.updateQueue=null,Qc(n,l)));break;case 13:Ri(i,n),Ci(n),n.child.flags&8192&&n.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&($c=Z()),l&4&&(l=n.updateQueue,l!==null&&(n.updateQueue=null,Qc(n,l)));break;case 22:p=n.memoizedState!==null;var Y=s!==null&&s.memoizedState!==null,ut=is,St=Bn;if(is=ut||p,Bn=St||Y,Ri(i,n),Bn=St,is=ut,Ci(n),l&8192)t:for(i=n.stateNode,i._visibility=p?i._visibility&-2:i._visibility|1,p&&(s===null||Y||is||Bn||wr(n)),s=null,i=n;;){if(i.tag===5||i.tag===26){if(s===null){Y=s=i;try{if(v=Y.stateNode,p)T=v.style,typeof T.setProperty=="function"?T.setProperty("display","none","important"):T.display="none";else{O=Y.stateNode;var Et=Y.memoizedProps.style,pt=Et!=null&&Et.hasOwnProperty("display")?Et.display:null;O.style.display=pt==null||typeof pt=="boolean"?"":(""+pt).trim()}}catch(Yt){Je(Y,Y.return,Yt)}}}else if(i.tag===6){if(s===null){Y=i;try{Y.stateNode.nodeValue=p?"":Y.memoizedProps}catch(Yt){Je(Y,Y.return,Yt)}}}else if(i.tag===18){if(s===null){Y=i;try{var vt=Y.stateNode;p?Kg(vt,!0):Kg(Y.stateNode,!1)}catch(Yt){Je(Y,Y.return,Yt)}}}else if((i.tag!==22&&i.tag!==23||i.memoizedState===null||i===n)&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break t;for(;i.sibling===null;){if(i.return===null||i.return===n)break t;s===i&&(s=null),i=i.return}s===i&&(s=null),i.sibling.return=i.return,i=i.sibling}l&4&&(l=n.updateQueue,l!==null&&(s=l.retryQueue,s!==null&&(l.retryQueue=null,Qc(n,s))));break;case 19:Ri(i,n),Ci(n),l&4&&(l=n.updateQueue,l!==null&&(n.updateQueue=null,Qc(n,l)));break;case 30:break;case 21:break;default:Ri(i,n),Ci(n)}}function Ci(n){var i=n.flags;if(i&2){try{for(var s,l=n.return;l!==null;){if(Jv(l)){s=l;break}l=l.return}if(s==null)throw Error(a(160));switch(s.tag){case 27:var p=s.stateNode,v=td(n);Kc(n,v,p);break;case 5:var T=s.stateNode;s.flags&32&&(Ei(T,""),s.flags&=-33);var O=td(n);Kc(n,O,T);break;case 3:case 4:var Y=s.stateNode.containerInfo,ut=td(n);ed(n,ut,Y);break;default:throw Error(a(161))}}catch(St){Je(n,n.return,St)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function og(n){if(n.subtreeFlags&1024)for(n=n.child;n!==null;){var i=n;og(i),i.tag===5&&i.flags&1024&&i.stateNode.reset(),n=n.sibling}}function ss(n,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)eg(n,i.alternate,i),i=i.sibling}function wr(n){for(n=n.child;n!==null;){var i=n;switch(i.tag){case 0:case 11:case 14:case 15:zs(4,i,i.return),wr(i);break;case 1:wa(i,i.return);var s=i.stateNode;typeof s.componentWillUnmount=="function"&&Kv(i,i.return,s),wr(i);break;case 27:Ll(i.stateNode);case 26:case 5:wa(i,i.return),wr(i);break;case 22:i.memoizedState===null&&wr(i);break;case 30:wr(i);break;default:wr(i)}n=n.sibling}}function rs(n,i,s){for(s=s&&(i.subtreeFlags&8772)!==0,i=i.child;i!==null;){var l=i.alternate,p=n,v=i,T=v.flags;switch(v.tag){case 0:case 11:case 15:rs(p,v,s),Sl(4,v);break;case 1:if(rs(p,v,s),l=v,p=l.stateNode,typeof p.componentDidMount=="function")try{p.componentDidMount()}catch(ut){Je(l,l.return,ut)}if(l=v,p=l.updateQueue,p!==null){var O=l.stateNode;try{var Y=p.shared.hiddenCallbacks;if(Y!==null)for(p.shared.hiddenCallbacks=null,p=0;p<Y.length;p++)Fm(Y[p],O)}catch(ut){Je(l,l.return,ut)}}s&&T&64&&Zv(v),bl(v,v.return);break;case 27:$v(v);case 26:case 5:rs(p,v,s),s&&l===null&&T&4&&Qv(v),bl(v,v.return);break;case 12:rs(p,v,s);break;case 31:rs(p,v,s),s&&T&4&&ag(p,v);break;case 13:rs(p,v,s),s&&T&4&&sg(p,v);break;case 22:v.memoizedState===null&&rs(p,v,s),bl(v,v.return);break;case 30:break;default:rs(p,v,s)}i=i.sibling}}function id(n,i){var s=null;n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),n=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(n=i.memoizedState.cachePool.pool),n!==s&&(n!=null&&n.refCount++,s!=null&&cl(s))}function ad(n,i){n=null,i.alternate!==null&&(n=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==n&&(i.refCount++,n!=null&&cl(n))}function ha(n,i,s,l){if(i.subtreeFlags&10256)for(i=i.child;i!==null;)lg(n,i,s,l),i=i.sibling}function lg(n,i,s,l){var p=i.flags;switch(i.tag){case 0:case 11:case 15:ha(n,i,s,l),p&2048&&Sl(9,i);break;case 1:ha(n,i,s,l);break;case 3:ha(n,i,s,l),p&2048&&(n=null,i.alternate!==null&&(n=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==n&&(i.refCount++,n!=null&&cl(n)));break;case 12:if(p&2048){ha(n,i,s,l),n=i.stateNode;try{var v=i.memoizedProps,T=v.id,O=v.onPostCommit;typeof O=="function"&&O(T,i.alternate===null?"mount":"update",n.passiveEffectDuration,-0)}catch(Y){Je(i,i.return,Y)}}else ha(n,i,s,l);break;case 31:ha(n,i,s,l);break;case 13:ha(n,i,s,l);break;case 23:break;case 22:v=i.stateNode,T=i.alternate,i.memoizedState!==null?v._visibility&2?ha(n,i,s,l):El(n,i):v._visibility&2?ha(n,i,s,l):(v._visibility|=2,co(n,i,s,l,(i.subtreeFlags&10256)!==0||!1)),p&2048&&id(T,i);break;case 24:ha(n,i,s,l),p&2048&&ad(i.alternate,i);break;default:ha(n,i,s,l)}}function co(n,i,s,l,p){for(p=p&&((i.subtreeFlags&10256)!==0||!1),i=i.child;i!==null;){var v=n,T=i,O=s,Y=l,ut=T.flags;switch(T.tag){case 0:case 11:case 15:co(v,T,O,Y,p),Sl(8,T);break;case 23:break;case 22:var St=T.stateNode;T.memoizedState!==null?St._visibility&2?co(v,T,O,Y,p):El(v,T):(St._visibility|=2,co(v,T,O,Y,p)),p&&ut&2048&&id(T.alternate,T);break;case 24:co(v,T,O,Y,p),p&&ut&2048&&ad(T.alternate,T);break;default:co(v,T,O,Y,p)}i=i.sibling}}function El(n,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var s=n,l=i,p=l.flags;switch(l.tag){case 22:El(s,l),p&2048&&id(l.alternate,l);break;case 24:El(s,l),p&2048&&ad(l.alternate,l);break;default:El(s,l)}i=i.sibling}}var wl=8192;function uo(n,i,s){if(n.subtreeFlags&wl)for(n=n.child;n!==null;)cg(n,i,s),n=n.sibling}function cg(n,i,s){switch(n.tag){case 26:uo(n,i,s),n.flags&wl&&n.memoizedState!==null&&uy(s,fa,n.memoizedState,n.memoizedProps);break;case 5:uo(n,i,s);break;case 3:case 4:var l=fa;fa=fu(n.stateNode.containerInfo),uo(n,i,s),fa=l;break;case 22:n.memoizedState===null&&(l=n.alternate,l!==null&&l.memoizedState!==null?(l=wl,wl=16777216,uo(n,i,s),wl=l):uo(n,i,s));break;default:uo(n,i,s)}}function ug(n){var i=n.alternate;if(i!==null&&(n=i.child,n!==null)){i.child=null;do i=n.sibling,n.sibling=null,n=i;while(n!==null)}}function Tl(n){var i=n.deletions;if((n.flags&16)!==0){if(i!==null)for(var s=0;s<i.length;s++){var l=i[s];Jn=l,hg(l,n)}ug(n)}if(n.subtreeFlags&10256)for(n=n.child;n!==null;)fg(n),n=n.sibling}function fg(n){switch(n.tag){case 0:case 11:case 15:Tl(n),n.flags&2048&&zs(9,n,n.return);break;case 3:Tl(n);break;case 12:Tl(n);break;case 22:var i=n.stateNode;n.memoizedState!==null&&i._visibility&2&&(n.return===null||n.return.tag!==13)?(i._visibility&=-3,Jc(n)):Tl(n);break;default:Tl(n)}}function Jc(n){var i=n.deletions;if((n.flags&16)!==0){if(i!==null)for(var s=0;s<i.length;s++){var l=i[s];Jn=l,hg(l,n)}ug(n)}for(n=n.child;n!==null;){switch(i=n,i.tag){case 0:case 11:case 15:zs(8,i,i.return),Jc(i);break;case 22:s=i.stateNode,s._visibility&2&&(s._visibility&=-3,Jc(i));break;default:Jc(i)}n=n.sibling}}function hg(n,i){for(;Jn!==null;){var s=Jn;switch(s.tag){case 0:case 11:case 15:zs(8,s,i);break;case 23:case 22:if(s.memoizedState!==null&&s.memoizedState.cachePool!==null){var l=s.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:cl(s.memoizedState.cache)}if(l=s.child,l!==null)l.return=s,Jn=l;else t:for(s=n;Jn!==null;){l=Jn;var p=l.sibling,v=l.return;if(ng(l),l===s){Jn=null;break t}if(p!==null){p.return=v,Jn=p;break t}Jn=v}}}var wM={getCacheForType:function(n){var i=ii(zn),s=i.data.get(n);return s===void 0&&(s=n(),i.data.set(n,s)),s},cacheSignal:function(){return ii(zn).controller.signal}},TM=typeof WeakMap=="function"?WeakMap:Map,Ye=0,an=null,Ee=null,Ae=0,Qe=0,Bi=null,Is=!1,fo=!1,sd=!1,os=0,Sn=0,Fs=0,Tr=0,rd=0,Hi=0,ho=0,Al=null,Di=null,od=!1,$c=0,dg=0,tu=1/0,eu=null,Bs=null,qn=0,Hs=null,po=null,ls=0,ld=0,cd=null,pg=null,Rl=0,ud=null;function Gi(){return(Ye&2)!==0&&Ae!==0?Ae&-Ae:G.T!==null?vd():bi()}function mg(){if(Hi===0)if((Ae&536870912)===0||Fe){var n=Ut;Ut<<=1,(Ut&3932160)===0&&(Ut=262144),Hi=n}else Hi=536870912;return n=Ii.current,n!==null&&(n.flags|=32),Hi}function Ni(n,i,s){(n===an&&(Qe===2||Qe===9)||n.cancelPendingCommit!==null)&&(mo(n,0),Gs(n,Ae,Hi,!1)),ae(n,s),((Ye&2)===0||n!==an)&&(n===an&&((Ye&2)===0&&(Tr|=s),Sn===4&&Gs(n,Ae,Hi,!1)),Ta(n))}function vg(n,i,s){if((Ye&6)!==0)throw Error(a(327));var l=!s&&(i&127)===0&&(i&n.expiredLanes)===0||At(n,i),p=l?CM(n,i):hd(n,i,!0),v=l;do{if(p===0){fo&&!l&&Gs(n,i,0,!1);break}else{if(s=n.current.alternate,v&&!AM(s)){p=hd(n,i,!1),v=!1;continue}if(p===2){if(v=i,n.errorRecoveryDisabledLanes&v)var T=0;else T=n.pendingLanes&-536870913,T=T!==0?T:T&536870912?536870912:0;if(T!==0){i=T;t:{var O=n;p=Al;var Y=O.current.memoizedState.isDehydrated;if(Y&&(mo(O,T).flags|=256),T=hd(O,T,!1),T!==2){if(sd&&!Y){O.errorRecoveryDisabledLanes|=v,Tr|=v,p=4;break t}v=Di,Di=p,v!==null&&(Di===null?Di=v:Di.push.apply(Di,v))}p=T}if(v=!1,p!==2)continue}}if(p===1){mo(n,0),Gs(n,i,0,!0);break}t:{switch(l=n,v=p,v){case 0:case 1:throw Error(a(345));case 4:if((i&4194048)!==i)break;case 6:Gs(l,i,Hi,!Is);break t;case 2:Di=null;break;case 3:case 5:break;default:throw Error(a(329))}if((i&62914560)===i&&(p=$c+300-Z(),10<p)){if(Gs(l,i,Hi,!Is),xt(l,0,!0)!==0)break t;ls=i,l.timeoutHandle=Yg(gg.bind(null,l,s,Di,eu,od,i,Hi,Tr,ho,Is,v,"Throttled",-0,0),p);break t}gg(l,s,Di,eu,od,i,Hi,Tr,ho,Is,v,null,-0,0)}}break}while(!0);Ta(n)}function gg(n,i,s,l,p,v,T,O,Y,ut,St,Et,pt,vt){if(n.timeoutHandle=-1,Et=i.subtreeFlags,Et&8192||(Et&16785408)===16785408){Et={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ie},cg(i,v,Et);var Yt=(v&62914560)===v?$c-Z():(v&4194048)===v?dg-Z():0;if(Yt=fy(Et,Yt),Yt!==null){ls=v,n.cancelPendingCommit=Yt(wg.bind(null,n,i,v,s,l,p,T,O,Y,St,Et,null,pt,vt)),Gs(n,v,T,!ut);return}}wg(n,i,v,s,l,p,T,O,Y)}function AM(n){for(var i=n;;){var s=i.tag;if((s===0||s===11||s===15)&&i.flags&16384&&(s=i.updateQueue,s!==null&&(s=s.stores,s!==null)))for(var l=0;l<s.length;l++){var p=s[l],v=p.getSnapshot;p=p.value;try{if(!Oi(v(),p))return!1}catch{return!1}}if(s=i.child,i.subtreeFlags&16384&&s!==null)s.return=i,i=s;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Gs(n,i,s,l){i&=~rd,i&=~Tr,n.suspendedLanes|=i,n.pingedLanes&=~i,l&&(n.warmLanes|=i),l=n.expirationTimes;for(var p=i;0<p;){var v=31-gt(p),T=1<<v;l[v]=-1,p&=~T}s!==0&&de(n,s,i)}function nu(){return(Ye&6)===0?(Cl(0),!1):!0}function fd(){if(Ee!==null){if(Qe===0)var n=Ee.return;else n=Ee,Qa=gr=null,Ah(n),ao=null,fl=0,n=Ee;for(;n!==null;)jv(n.alternate,n),n=n.return;Ee=null}}function mo(n,i){var s=n.timeoutHandle;s!==-1&&(n.timeoutHandle=-1,YM(s)),s=n.cancelPendingCommit,s!==null&&(n.cancelPendingCommit=null,s()),ls=0,fd(),an=n,Ee=s=Za(n.current,null),Ae=i,Qe=0,Bi=null,Is=!1,fo=At(n,i),sd=!1,ho=Hi=rd=Tr=Fs=Sn=0,Di=Al=null,od=!1,(i&8)!==0&&(i|=i&32);var l=n.entangledLanes;if(l!==0)for(n=n.entanglements,l&=i;0<l;){var p=31-gt(l),v=1<<p;i|=n[p],l&=~v}return os=i,bc(),s}function xg(n,i){ge=null,G.H=_l,i===io||i===Nc?(i=Pm(),Qe=3):i===mh?(i=Pm(),Qe=4):Qe=i===Vh?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,Bi=i,Ee===null&&(Sn=1,Wc(n,ji(i,n.current)))}function _g(){var n=Ii.current;return n===null?!0:(Ae&4194048)===Ae?Ji===null:(Ae&62914560)===Ae||(Ae&536870912)!==0?n===Ji:!1}function Mg(){var n=G.H;return G.H=_l,n===null?_l:n}function yg(){var n=G.A;return G.A=wM,n}function iu(){Sn=4,Is||(Ae&4194048)!==Ae&&Ii.current!==null||(fo=!0),(Fs&134217727)===0&&(Tr&134217727)===0||an===null||Gs(an,Ae,Hi,!1)}function hd(n,i,s){var l=Ye;Ye|=2;var p=Mg(),v=yg();(an!==n||Ae!==i)&&(eu=null,mo(n,i)),i=!1;var T=Sn;t:do try{if(Qe!==0&&Ee!==null){var O=Ee,Y=Bi;switch(Qe){case 8:fd(),T=6;break t;case 3:case 2:case 9:case 6:Ii.current===null&&(i=!0);var ut=Qe;if(Qe=0,Bi=null,vo(n,O,Y,ut),s&&fo){T=0;break t}break;default:ut=Qe,Qe=0,Bi=null,vo(n,O,Y,ut)}}RM(),T=Sn;break}catch(St){xg(n,St)}while(!0);return i&&n.shellSuspendCounter++,Qa=gr=null,Ye=l,G.H=p,G.A=v,Ee===null&&(an=null,Ae=0,bc()),T}function RM(){for(;Ee!==null;)Sg(Ee)}function CM(n,i){var s=Ye;Ye|=2;var l=Mg(),p=yg();an!==n||Ae!==i?(eu=null,tu=Z()+500,mo(n,i)):fo=At(n,i);t:do try{if(Qe!==0&&Ee!==null){i=Ee;var v=Bi;e:switch(Qe){case 1:Qe=0,Bi=null,vo(n,i,v,1);break;case 2:case 9:if(Lm(v)){Qe=0,Bi=null,bg(i);break}i=function(){Qe!==2&&Qe!==9||an!==n||(Qe=7),Ta(n)},v.then(i,i);break t;case 3:Qe=7;break t;case 4:Qe=5;break t;case 7:Lm(v)?(Qe=0,Bi=null,bg(i)):(Qe=0,Bi=null,vo(n,i,v,7));break;case 5:var T=null;switch(Ee.tag){case 26:T=Ee.memoizedState;case 5:case 27:var O=Ee;if(T?l1(T):O.stateNode.complete){Qe=0,Bi=null;var Y=O.sibling;if(Y!==null)Ee=Y;else{var ut=O.return;ut!==null?(Ee=ut,au(ut)):Ee=null}break e}}Qe=0,Bi=null,vo(n,i,v,5);break;case 6:Qe=0,Bi=null,vo(n,i,v,6);break;case 8:fd(),Sn=6;break t;default:throw Error(a(462))}}DM();break}catch(St){xg(n,St)}while(!0);return Qa=gr=null,G.H=l,G.A=p,Ye=s,Ee!==null?0:(an=null,Ae=0,bc(),Sn)}function DM(){for(;Ee!==null&&!Tn();)Sg(Ee)}function Sg(n){var i=Xv(n.alternate,n,os);n.memoizedProps=n.pendingProps,i===null?au(n):Ee=i}function bg(n){var i=n,s=i.alternate;switch(i.tag){case 15:case 0:i=Hv(s,i,i.pendingProps,i.type,void 0,Ae);break;case 11:i=Hv(s,i,i.pendingProps,i.type.render,i.ref,Ae);break;case 5:Ah(i);default:jv(s,i),i=Ee=ym(i,os),i=Xv(s,i,os)}n.memoizedProps=n.pendingProps,i===null?au(n):Ee=i}function vo(n,i,s,l){Qa=gr=null,Ah(i),ao=null,fl=0;var p=i.return;try{if(xM(n,p,i,s,Ae)){Sn=1,Wc(n,ji(s,n.current)),Ee=null;return}}catch(v){if(p!==null)throw Ee=p,v;Sn=1,Wc(n,ji(s,n.current)),Ee=null;return}i.flags&32768?(Fe||l===1?n=!0:fo||(Ae&536870912)!==0?n=!1:(Is=n=!0,(l===2||l===9||l===3||l===6)&&(l=Ii.current,l!==null&&l.tag===13&&(l.flags|=16384))),Eg(i,n)):au(i)}function au(n){var i=n;do{if((i.flags&32768)!==0){Eg(i,Is);return}n=i.return;var s=yM(i.alternate,i,os);if(s!==null){Ee=s;return}if(i=i.sibling,i!==null){Ee=i;return}Ee=i=n}while(i!==null);Sn===0&&(Sn=5)}function Eg(n,i){do{var s=SM(n.alternate,n);if(s!==null){s.flags&=32767,Ee=s;return}if(s=n.return,s!==null&&(s.flags|=32768,s.subtreeFlags=0,s.deletions=null),!i&&(n=n.sibling,n!==null)){Ee=n;return}Ee=n=s}while(n!==null);Sn=6,Ee=null}function wg(n,i,s,l,p,v,T,O,Y){n.cancelPendingCommit=null;do su();while(qn!==0);if((Ye&6)!==0)throw Error(a(327));if(i!==null){if(i===n.current)throw Error(a(177));if(v=i.lanes|i.childLanes,v|=th,Rt(n,s,v,T,O,Y),n===an&&(Ee=an=null,Ae=0),po=i,Hs=n,ls=s,ld=v,cd=p,pg=l,(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?(n.callbackNode=null,n.callbackPriority=0,PM(Ct,function(){return Dg(),null})):(n.callbackNode=null,n.callbackPriority=0),l=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||l){l=G.T,G.T=null,p=k.p,k.p=2,T=Ye,Ye|=4;try{bM(n,i,s)}finally{Ye=T,k.p=p,G.T=l}}qn=1,Tg(),Ag(),Rg()}}function Tg(){if(qn===1){qn=0;var n=Hs,i=po,s=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||s){s=G.T,G.T=null;var l=k.p;k.p=2;var p=Ye;Ye|=4;try{rg(i,n);var v=Ed,T=hm(n.containerInfo),O=v.focusedElem,Y=v.selectionRange;if(T!==O&&O&&O.ownerDocument&&fm(O.ownerDocument.documentElement,O)){if(Y!==null&&Zf(O)){var ut=Y.start,St=Y.end;if(St===void 0&&(St=ut),"selectionStart"in O)O.selectionStart=ut,O.selectionEnd=Math.min(St,O.value.length);else{var Et=O.ownerDocument||document,pt=Et&&Et.defaultView||window;if(pt.getSelection){var vt=pt.getSelection(),Yt=O.textContent.length,oe=Math.min(Y.start,Yt),nn=Y.end===void 0?oe:Math.min(Y.end,Yt);!vt.extend&&oe>nn&&(T=nn,nn=oe,oe=T);var at=um(O,oe),J=um(O,nn);if(at&&J&&(vt.rangeCount!==1||vt.anchorNode!==at.node||vt.anchorOffset!==at.offset||vt.focusNode!==J.node||vt.focusOffset!==J.offset)){var ct=Et.createRange();ct.setStart(at.node,at.offset),vt.removeAllRanges(),oe>nn?(vt.addRange(ct),vt.extend(J.node,J.offset)):(ct.setEnd(J.node,J.offset),vt.addRange(ct))}}}}for(Et=[],vt=O;vt=vt.parentNode;)vt.nodeType===1&&Et.push({element:vt,left:vt.scrollLeft,top:vt.scrollTop});for(typeof O.focus=="function"&&O.focus(),O=0;O<Et.length;O++){var bt=Et[O];bt.element.scrollLeft=bt.left,bt.element.scrollTop=bt.top}}gu=!!bd,Ed=bd=null}finally{Ye=p,k.p=l,G.T=s}}n.current=i,qn=2}}function Ag(){if(qn===2){qn=0;var n=Hs,i=po,s=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||s){s=G.T,G.T=null;var l=k.p;k.p=2;var p=Ye;Ye|=4;try{eg(n,i.alternate,i)}finally{Ye=p,k.p=l,G.T=s}}qn=3}}function Rg(){if(qn===4||qn===3){qn=0,kn();var n=Hs,i=po,s=ls,l=pg;(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?qn=5:(qn=0,po=Hs=null,Cg(n,n.pendingLanes));var p=n.pendingLanes;if(p===0&&(Bs=null),pn(s),i=i.stateNode,nt&&typeof nt.onCommitFiberRoot=="function")try{nt.onCommitFiberRoot(L,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=G.T,p=k.p,k.p=2,G.T=null;try{for(var v=n.onRecoverableError,T=0;T<l.length;T++){var O=l[T];v(O.value,{componentStack:O.stack})}}finally{G.T=i,k.p=p}}(ls&3)!==0&&su(),Ta(n),p=n.pendingLanes,(s&261930)!==0&&(p&42)!==0?n===ud?Rl++:(Rl=0,ud=n):Rl=0,Cl(0)}}function Cg(n,i){(n.pooledCacheLanes&=i)===0&&(i=n.pooledCache,i!=null&&(n.pooledCache=null,cl(i)))}function su(){return Tg(),Ag(),Rg(),Dg()}function Dg(){if(qn!==5)return!1;var n=Hs,i=ld;ld=0;var s=pn(ls),l=G.T,p=k.p;try{k.p=32>s?32:s,G.T=null,s=cd,cd=null;var v=Hs,T=ls;if(qn=0,po=Hs=null,ls=0,(Ye&6)!==0)throw Error(a(331));var O=Ye;if(Ye|=4,fg(v.current),lg(v,v.current,T,s),Ye=O,Cl(0,!1),nt&&typeof nt.onPostCommitFiberRoot=="function")try{nt.onPostCommitFiberRoot(L,v)}catch{}return!0}finally{k.p=p,G.T=l,Cg(n,i)}}function Ng(n,i,s){i=ji(s,i),i=kh(n.stateNode,i,2),n=Us(n,i,2),n!==null&&(ae(n,2),Ta(n))}function Je(n,i,s){if(n.tag===3)Ng(n,n,s);else for(;i!==null;){if(i.tag===3){Ng(i,n,s);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Bs===null||!Bs.has(l))){n=ji(s,n),s=Lv(2),l=Us(i,s,2),l!==null&&(Uv(s,l,i,n),ae(l,2),Ta(l));break}}i=i.return}}function dd(n,i,s){var l=n.pingCache;if(l===null){l=n.pingCache=new TM;var p=new Set;l.set(i,p)}else p=l.get(i),p===void 0&&(p=new Set,l.set(i,p));p.has(s)||(sd=!0,p.add(s),n=NM.bind(null,n,i,s),i.then(n,n))}function NM(n,i,s){var l=n.pingCache;l!==null&&l.delete(i),n.pingedLanes|=n.suspendedLanes&s,n.warmLanes&=~s,an===n&&(Ae&s)===s&&(Sn===4||Sn===3&&(Ae&62914560)===Ae&&300>Z()-$c?(Ye&2)===0&&mo(n,0):rd|=s,ho===Ae&&(ho=0)),Ta(n)}function Lg(n,i){i===0&&(i=zt()),n=pr(n,i),n!==null&&(ae(n,i),Ta(n))}function LM(n){var i=n.memoizedState,s=0;i!==null&&(s=i.retryLane),Lg(n,s)}function UM(n,i){var s=0;switch(n.tag){case 31:case 13:var l=n.stateNode,p=n.memoizedState;p!==null&&(s=p.retryLane);break;case 19:l=n.stateNode;break;case 22:l=n.stateNode._retryCache;break;default:throw Error(a(314))}l!==null&&l.delete(i),Lg(n,s)}function PM(n,i){return xn(n,i)}var ru=null,go=null,pd=!1,ou=!1,md=!1,ks=0;function Ta(n){n!==go&&n.next===null&&(go===null?ru=go=n:go=go.next=n),ou=!0,pd||(pd=!0,zM())}function Cl(n,i){if(!md&&ou){md=!0;do for(var s=!1,l=ru;l!==null;){if(n!==0){var p=l.pendingLanes;if(p===0)var v=0;else{var T=l.suspendedLanes,O=l.pingedLanes;v=(1<<31-gt(42|n)+1)-1,v&=p&~(T&~O),v=v&201326741?v&201326741|1:v?v|2:0}v!==0&&(s=!0,zg(l,v))}else v=Ae,v=xt(l,l===an?v:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(v&3)===0||At(l,v)||(s=!0,zg(l,v));l=l.next}while(s);md=!1}}function OM(){Ug()}function Ug(){ou=pd=!1;var n=0;ks!==0&&XM()&&(n=ks);for(var i=Z(),s=null,l=ru;l!==null;){var p=l.next,v=Pg(l,i);v===0?(l.next=null,s===null?ru=p:s.next=p,p===null&&(go=s)):(s=l,(n!==0||(v&3)!==0)&&(ou=!0)),l=p}qn!==0&&qn!==5||Cl(n),ks!==0&&(ks=0)}function Pg(n,i){for(var s=n.suspendedLanes,l=n.pingedLanes,p=n.expirationTimes,v=n.pendingLanes&-62914561;0<v;){var T=31-gt(v),O=1<<T,Y=p[T];Y===-1?((O&s)===0||(O&l)!==0)&&(p[T]=Nt(O,i)):Y<=i&&(n.expiredLanes|=O),v&=~O}if(i=an,s=Ae,s=xt(n,n===i?s:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),l=n.callbackNode,s===0||n===i&&(Qe===2||Qe===9)||n.cancelPendingCommit!==null)return l!==null&&l!==null&&Xe(l),n.callbackNode=null,n.callbackPriority=0;if((s&3)===0||At(n,s)){if(i=s&-s,i===n.callbackPriority)return i;switch(l!==null&&Xe(l),pn(s)){case 2:case 8:s=Te;break;case 32:s=Ct;break;case 268435456:s=ie;break;default:s=Ct}return l=Og.bind(null,n),s=xn(s,l),n.callbackPriority=i,n.callbackNode=s,i}return l!==null&&l!==null&&Xe(l),n.callbackPriority=2,n.callbackNode=null,2}function Og(n,i){if(qn!==0&&qn!==5)return n.callbackNode=null,n.callbackPriority=0,null;var s=n.callbackNode;if(su()&&n.callbackNode!==s)return null;var l=Ae;return l=xt(n,n===an?l:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),l===0?null:(vg(n,l,i),Pg(n,Z()),n.callbackNode!=null&&n.callbackNode===s?Og.bind(null,n):null)}function zg(n,i){if(su())return null;vg(n,i,!0)}function zM(){jM(function(){(Ye&6)!==0?xn(Pe,OM):Ug()})}function vd(){if(ks===0){var n=eo;n===0&&(n=_t,_t<<=1,(_t&261888)===0&&(_t=256)),ks=n}return ks}function Ig(n){return n==null||typeof n=="symbol"||typeof n=="boolean"?null:typeof n=="function"?n:li(""+n)}function Fg(n,i){var s=i.ownerDocument.createElement("input");return s.name=i.name,s.value=i.value,n.id&&s.setAttribute("form",n.id),i.parentNode.insertBefore(s,i),n=new FormData(n),s.parentNode.removeChild(s),n}function IM(n,i,s,l,p){if(i==="submit"&&s&&s.stateNode===p){var v=Ig((p[ei]||null).action),T=l.submitter;T&&(i=(i=T[ei]||null)?Ig(i.formAction):T.getAttribute("formAction"),i!==null&&(v=i,T=null));var O=new _c("action","action",null,l,p);n.push({event:O,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(ks!==0){var Y=T?Fg(p,T):new FormData(p);zh(s,{pending:!0,data:Y,method:p.method,action:v},null,Y)}}else typeof v=="function"&&(O.preventDefault(),Y=T?Fg(p,T):new FormData(p),zh(s,{pending:!0,data:Y,method:p.method,action:v},v,Y))},currentTarget:p}]})}}for(var gd=0;gd<$f.length;gd++){var xd=$f[gd],FM=xd.toLowerCase(),BM=xd[0].toUpperCase()+xd.slice(1);ua(FM,"on"+BM)}ua(mm,"onAnimationEnd"),ua(vm,"onAnimationIteration"),ua(gm,"onAnimationStart"),ua("dblclick","onDoubleClick"),ua("focusin","onFocus"),ua("focusout","onBlur"),ua(eM,"onTransitionRun"),ua(nM,"onTransitionStart"),ua(iM,"onTransitionCancel"),ua(xm,"onTransitionEnd"),Xa("onMouseEnter",["mouseout","mouseover"]),Xa("onMouseLeave",["mouseout","mouseover"]),Xa("onPointerEnter",["pointerout","pointerover"]),Xa("onPointerLeave",["pointerout","pointerover"]),Wa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Wa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Wa("onBeforeInput",["compositionend","keypress","textInput","paste"]),Wa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Wa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Wa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Dl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),HM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Dl));function Bg(n,i){i=(i&4)!==0;for(var s=0;s<n.length;s++){var l=n[s],p=l.event;l=l.listeners;t:{var v=void 0;if(i)for(var T=l.length-1;0<=T;T--){var O=l[T],Y=O.instance,ut=O.currentTarget;if(O=O.listener,Y!==v&&p.isPropagationStopped())break t;v=O,p.currentTarget=ut;try{v(p)}catch(St){Sc(St)}p.currentTarget=null,v=Y}else for(T=0;T<l.length;T++){if(O=l[T],Y=O.instance,ut=O.currentTarget,O=O.listener,Y!==v&&p.isPropagationStopped())break t;v=O,p.currentTarget=ut;try{v(p)}catch(St){Sc(St)}p.currentTarget=null,v=Y}}}}function we(n,i){var s=i[oa];s===void 0&&(s=i[oa]=new Set);var l=n+"__bubble";s.has(l)||(Hg(i,n,2,!1),s.add(l))}function _d(n,i,s){var l=0;i&&(l|=4),Hg(s,n,l,i)}var lu="_reactListening"+Math.random().toString(36).slice(2);function Md(n){if(!n[lu]){n[lu]=!0,pc.forEach(function(s){s!=="selectionchange"&&(HM.has(s)||_d(s,!1,n),_d(s,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[lu]||(i[lu]=!0,_d("selectionchange",!1,i))}}function Hg(n,i,s,l){switch(m1(i)){case 2:var p=py;break;case 8:p=my;break;default:p=Od}s=p.bind(null,i,s,n),p=void 0,!Hf||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(p=!0),l?p!==void 0?n.addEventListener(i,s,{capture:!0,passive:p}):n.addEventListener(i,s,!0):p!==void 0?n.addEventListener(i,s,{passive:p}):n.addEventListener(i,s,!1)}function yd(n,i,s,l,p){var v=l;if((i&1)===0&&(i&2)===0&&l!==null)t:for(;;){if(l===null)return;var T=l.tag;if(T===3||T===4){var O=l.stateNode.containerInfo;if(O===p)break;if(T===4)for(T=l.return;T!==null;){var Y=T.tag;if((Y===3||Y===4)&&T.stateNode.containerInfo===p)return;T=T.return}for(;O!==null;){if(T=Va(O),T===null)return;if(Y=T.tag,Y===5||Y===6||Y===26||Y===27){l=v=T;continue t}O=O.parentNode}}l=l.return}Wp(function(){var ut=v,St=wi(s),Et=[];t:{var pt=_m.get(n);if(pt!==void 0){var vt=_c,Yt=n;switch(n){case"keypress":if(gc(s)===0)break t;case"keydown":case"keyup":vt=U2;break;case"focusin":Yt="focus",vt=qf;break;case"focusout":Yt="blur",vt=qf;break;case"beforeblur":case"afterblur":vt=qf;break;case"click":if(s.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":vt=jp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":vt=y2;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":vt=z2;break;case mm:case vm:case gm:vt=E2;break;case xm:vt=F2;break;case"scroll":case"scrollend":vt=_2;break;case"wheel":vt=H2;break;case"copy":case"cut":case"paste":vt=T2;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":vt=Kp;break;case"toggle":case"beforetoggle":vt=k2}var oe=(i&4)!==0,nn=!oe&&(n==="scroll"||n==="scrollend"),at=oe?pt!==null?pt+"Capture":null:pt;oe=[];for(var J=ut,ct;J!==null;){var bt=J;if(ct=bt.stateNode,bt=bt.tag,bt!==5&&bt!==26&&bt!==27||ct===null||at===null||(bt=Jo(J,at),bt!=null&&oe.push(Nl(J,bt,ct))),nn)break;J=J.return}0<oe.length&&(pt=new vt(pt,Yt,null,s,St),Et.push({event:pt,listeners:oe}))}}if((i&7)===0){t:{if(pt=n==="mouseover"||n==="pointerover",vt=n==="mouseout"||n==="pointerout",pt&&s!==_n&&(Yt=s.relatedTarget||s.fromElement)&&(Va(Yt)||Yt[ka]))break t;if((vt||pt)&&(pt=St.window===St?St:(pt=St.ownerDocument)?pt.defaultView||pt.parentWindow:window,vt?(Yt=s.relatedTarget||s.toElement,vt=ut,Yt=Yt?Va(Yt):null,Yt!==null&&(nn=c(Yt),oe=Yt.tag,Yt!==nn||oe!==5&&oe!==27&&oe!==6)&&(Yt=null)):(vt=null,Yt=ut),vt!==Yt)){if(oe=jp,bt="onMouseLeave",at="onMouseEnter",J="mouse",(n==="pointerout"||n==="pointerover")&&(oe=Kp,bt="onPointerLeave",at="onPointerEnter",J="pointer"),nn=vt==null?pt:cr(vt),ct=Yt==null?pt:cr(Yt),pt=new oe(bt,J+"leave",vt,s,St),pt.target=nn,pt.relatedTarget=ct,bt=null,Va(St)===ut&&(oe=new oe(at,J+"enter",Yt,s,St),oe.target=ct,oe.relatedTarget=nn,bt=oe),nn=bt,vt&&Yt)e:{for(oe=GM,at=vt,J=Yt,ct=0,bt=at;bt;bt=oe(bt))ct++;bt=0;for(var se=J;se;se=oe(se))bt++;for(;0<ct-bt;)at=oe(at),ct--;for(;0<bt-ct;)J=oe(J),bt--;for(;ct--;){if(at===J||J!==null&&at===J.alternate){oe=at;break e}at=oe(at),J=oe(J)}oe=null}else oe=null;vt!==null&&Gg(Et,pt,vt,oe,!1),Yt!==null&&nn!==null&&Gg(Et,nn,Yt,oe,!0)}}t:{if(pt=ut?cr(ut):window,vt=pt.nodeName&&pt.nodeName.toLowerCase(),vt==="select"||vt==="input"&&pt.type==="file")var ke=am;else if(nm(pt))if(sm)ke=J2;else{ke=K2;var Jt=Z2}else vt=pt.nodeName,!vt||vt.toLowerCase()!=="input"||pt.type!=="checkbox"&&pt.type!=="radio"?ut&&ca(ut.elementType)&&(ke=am):ke=Q2;if(ke&&(ke=ke(n,ut))){im(Et,ke,s,St);break t}Jt&&Jt(n,pt,ut),n==="focusout"&&ut&&pt.type==="number"&&ut.memoizedProps.value!=null&&Pn(pt,"number",pt.value)}switch(Jt=ut?cr(ut):window,n){case"focusin":(nm(Jt)||Jt.contentEditable==="true")&&(Yr=Jt,Kf=ut,rl=null);break;case"focusout":rl=Kf=Yr=null;break;case"mousedown":Qf=!0;break;case"contextmenu":case"mouseup":case"dragend":Qf=!1,dm(Et,s,St);break;case"selectionchange":if(tM)break;case"keydown":case"keyup":dm(Et,s,St)}var xe;if(Xf)t:{switch(n){case"compositionstart":var Re="onCompositionStart";break t;case"compositionend":Re="onCompositionEnd";break t;case"compositionupdate":Re="onCompositionUpdate";break t}Re=void 0}else Xr?tm(n,s)&&(Re="onCompositionEnd"):n==="keydown"&&s.keyCode===229&&(Re="onCompositionStart");Re&&(Qp&&s.locale!=="ko"&&(Xr||Re!=="onCompositionStart"?Re==="onCompositionEnd"&&Xr&&(xe=Xp()):(Ts=St,Gf="value"in Ts?Ts.value:Ts.textContent,Xr=!0)),Jt=cu(ut,Re),0<Jt.length&&(Re=new Zp(Re,n,null,s,St),Et.push({event:Re,listeners:Jt}),xe?Re.data=xe:(xe=em(s),xe!==null&&(Re.data=xe)))),(xe=q2?W2(n,s):X2(n,s))&&(Re=cu(ut,"onBeforeInput"),0<Re.length&&(Jt=new Zp("onBeforeInput","beforeinput",null,s,St),Et.push({event:Jt,listeners:Re}),Jt.data=xe)),IM(Et,n,ut,s,St)}Bg(Et,i)})}function Nl(n,i,s){return{instance:n,listener:i,currentTarget:s}}function cu(n,i){for(var s=i+"Capture",l=[];n!==null;){var p=n,v=p.stateNode;if(p=p.tag,p!==5&&p!==26&&p!==27||v===null||(p=Jo(n,s),p!=null&&l.unshift(Nl(n,p,v)),p=Jo(n,i),p!=null&&l.push(Nl(n,p,v))),n.tag===3)return l;n=n.return}return[]}function GM(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5&&n.tag!==27);return n||null}function Gg(n,i,s,l,p){for(var v=i._reactName,T=[];s!==null&&s!==l;){var O=s,Y=O.alternate,ut=O.stateNode;if(O=O.tag,Y!==null&&Y===l)break;O!==5&&O!==26&&O!==27||ut===null||(Y=ut,p?(ut=Jo(s,v),ut!=null&&T.unshift(Nl(s,ut,Y))):p||(ut=Jo(s,v),ut!=null&&T.push(Nl(s,ut,Y)))),s=s.return}T.length!==0&&n.push({event:i,listeners:T})}var kM=/\r\n?/g,VM=/\u0000|\uFFFD/g;function kg(n){return(typeof n=="string"?n:""+n).replace(kM,`
`).replace(VM,"")}function Vg(n,i){return i=kg(i),kg(n)===i}function en(n,i,s,l,p,v){switch(s){case"children":typeof l=="string"?i==="body"||i==="textarea"&&l===""||Ei(n,l):(typeof l=="number"||typeof l=="bigint")&&i!=="body"&&Ei(n,""+l);break;case"className":Ot(n,"class",l);break;case"tabIndex":Ot(n,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Ot(n,s,l);break;case"style":la(n,l,v);break;case"data":if(i!=="object"){Ot(n,"data",l);break}case"src":case"href":if(l===""&&(i!=="a"||s!=="href")){n.removeAttribute(s);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){n.removeAttribute(s);break}l=li(""+l),n.setAttribute(s,l);break;case"action":case"formAction":if(typeof l=="function"){n.setAttribute(s,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof v=="function"&&(s==="formAction"?(i!=="input"&&en(n,i,"name",p.name,p,null),en(n,i,"formEncType",p.formEncType,p,null),en(n,i,"formMethod",p.formMethod,p,null),en(n,i,"formTarget",p.formTarget,p,null)):(en(n,i,"encType",p.encType,p,null),en(n,i,"method",p.method,p,null),en(n,i,"target",p.target,p,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){n.removeAttribute(s);break}l=li(""+l),n.setAttribute(s,l);break;case"onClick":l!=null&&(n.onclick=Ie);break;case"onScroll":l!=null&&we("scroll",n);break;case"onScrollEnd":l!=null&&we("scrollend",n);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(s=l.__html,s!=null){if(p.children!=null)throw Error(a(60));n.innerHTML=s}}break;case"multiple":n.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":n.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){n.removeAttribute("xlink:href");break}s=li(""+l),n.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",s);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?n.setAttribute(s,""+l):n.removeAttribute(s);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?n.setAttribute(s,""):n.removeAttribute(s);break;case"capture":case"download":l===!0?n.setAttribute(s,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?n.setAttribute(s,l):n.removeAttribute(s);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?n.setAttribute(s,l):n.removeAttribute(s);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?n.removeAttribute(s):n.setAttribute(s,l);break;case"popover":we("beforetoggle",n),we("toggle",n),ot(n,"popover",l);break;case"xlinkActuate":Vt(n,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Vt(n,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Vt(n,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Vt(n,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Vt(n,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Vt(n,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Vt(n,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Vt(n,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Vt(n,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":ot(n,"is",l);break;case"innerText":case"textContent":break;default:(!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(s=ze.get(s)||s,ot(n,s,l))}}function Sd(n,i,s,l,p,v){switch(s){case"style":la(n,l,v);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(s=l.__html,s!=null){if(p.children!=null)throw Error(a(60));n.innerHTML=s}}break;case"children":typeof l=="string"?Ei(n,l):(typeof l=="number"||typeof l=="bigint")&&Ei(n,""+l);break;case"onScroll":l!=null&&we("scroll",n);break;case"onScrollEnd":l!=null&&we("scrollend",n);break;case"onClick":l!=null&&(n.onclick=Ie);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!mc.hasOwnProperty(s))t:{if(s[0]==="o"&&s[1]==="n"&&(p=s.endsWith("Capture"),i=s.slice(2,p?s.length-7:void 0),v=n[ei]||null,v=v!=null?v[s]:null,typeof v=="function"&&n.removeEventListener(i,v,p),typeof l=="function")){typeof v!="function"&&v!==null&&(s in n?n[s]=null:n.hasAttribute(s)&&n.removeAttribute(s)),n.addEventListener(i,l,p);break t}s in n?n[s]=l:l===!0?n.setAttribute(s,""):ot(n,s,l)}}}function si(n,i,s){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":we("error",n),we("load",n);var l=!1,p=!1,v;for(v in s)if(s.hasOwnProperty(v)){var T=s[v];if(T!=null)switch(v){case"src":l=!0;break;case"srcSet":p=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:en(n,i,v,T,s,null)}}p&&en(n,i,"srcSet",s.srcSet,s,null),l&&en(n,i,"src",s.src,s,null);return;case"input":we("invalid",n);var O=v=T=p=null,Y=null,ut=null;for(l in s)if(s.hasOwnProperty(l)){var St=s[l];if(St!=null)switch(l){case"name":p=St;break;case"type":T=St;break;case"checked":Y=St;break;case"defaultChecked":ut=St;break;case"value":v=St;break;case"defaultValue":O=St;break;case"children":case"dangerouslySetInnerHTML":if(St!=null)throw Error(a(137,i));break;default:en(n,i,l,St,s,null)}}Ke(n,v,O,Y,ut,T,p,!1);return;case"select":we("invalid",n),l=T=v=null;for(p in s)if(s.hasOwnProperty(p)&&(O=s[p],O!=null))switch(p){case"value":v=O;break;case"defaultValue":T=O;break;case"multiple":l=O;default:en(n,i,p,O,s,null)}i=v,s=T,n.multiple=!!l,i!=null?qt(n,!!l,i,!1):s!=null&&qt(n,!!l,s,!0);return;case"textarea":we("invalid",n),v=p=l=null;for(T in s)if(s.hasOwnProperty(T)&&(O=s[T],O!=null))switch(T){case"value":l=O;break;case"defaultValue":p=O;break;case"children":v=O;break;case"dangerouslySetInnerHTML":if(O!=null)throw Error(a(91));break;default:en(n,i,T,O,s,null)}Be(n,l,p,v);return;case"option":for(Y in s)s.hasOwnProperty(Y)&&(l=s[Y],l!=null)&&(Y==="selected"?n.selected=l&&typeof l!="function"&&typeof l!="symbol":en(n,i,Y,l,s,null));return;case"dialog":we("beforetoggle",n),we("toggle",n),we("cancel",n),we("close",n);break;case"iframe":case"object":we("load",n);break;case"video":case"audio":for(l=0;l<Dl.length;l++)we(Dl[l],n);break;case"image":we("error",n),we("load",n);break;case"details":we("toggle",n);break;case"embed":case"source":case"link":we("error",n),we("load",n);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(ut in s)if(s.hasOwnProperty(ut)&&(l=s[ut],l!=null))switch(ut){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:en(n,i,ut,l,s,null)}return;default:if(ca(i)){for(St in s)s.hasOwnProperty(St)&&(l=s[St],l!==void 0&&Sd(n,i,St,l,s,void 0));return}}for(O in s)s.hasOwnProperty(O)&&(l=s[O],l!=null&&en(n,i,O,l,s,null))}function qM(n,i,s,l){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var p=null,v=null,T=null,O=null,Y=null,ut=null,St=null;for(vt in s){var Et=s[vt];if(s.hasOwnProperty(vt)&&Et!=null)switch(vt){case"checked":break;case"value":break;case"defaultValue":Y=Et;default:l.hasOwnProperty(vt)||en(n,i,vt,null,l,Et)}}for(var pt in l){var vt=l[pt];if(Et=s[pt],l.hasOwnProperty(pt)&&(vt!=null||Et!=null))switch(pt){case"type":v=vt;break;case"name":p=vt;break;case"checked":ut=vt;break;case"defaultChecked":St=vt;break;case"value":T=vt;break;case"defaultValue":O=vt;break;case"children":case"dangerouslySetInnerHTML":if(vt!=null)throw Error(a(137,i));break;default:vt!==Et&&en(n,i,pt,vt,l,Et)}}Ze(n,T,O,Y,ut,St,v,p);return;case"select":vt=T=O=pt=null;for(v in s)if(Y=s[v],s.hasOwnProperty(v)&&Y!=null)switch(v){case"value":break;case"multiple":vt=Y;default:l.hasOwnProperty(v)||en(n,i,v,null,l,Y)}for(p in l)if(v=l[p],Y=s[p],l.hasOwnProperty(p)&&(v!=null||Y!=null))switch(p){case"value":pt=v;break;case"defaultValue":O=v;break;case"multiple":T=v;default:v!==Y&&en(n,i,p,v,l,Y)}i=O,s=T,l=vt,pt!=null?qt(n,!!s,pt,!1):!!l!=!!s&&(i!=null?qt(n,!!s,i,!0):qt(n,!!s,s?[]:"",!1));return;case"textarea":vt=pt=null;for(O in s)if(p=s[O],s.hasOwnProperty(O)&&p!=null&&!l.hasOwnProperty(O))switch(O){case"value":break;case"children":break;default:en(n,i,O,null,l,p)}for(T in l)if(p=l[T],v=s[T],l.hasOwnProperty(T)&&(p!=null||v!=null))switch(T){case"value":pt=p;break;case"defaultValue":vt=p;break;case"children":break;case"dangerouslySetInnerHTML":if(p!=null)throw Error(a(91));break;default:p!==v&&en(n,i,T,p,l,v)}Kn(n,pt,vt);return;case"option":for(var Yt in s)pt=s[Yt],s.hasOwnProperty(Yt)&&pt!=null&&!l.hasOwnProperty(Yt)&&(Yt==="selected"?n.selected=!1:en(n,i,Yt,null,l,pt));for(Y in l)pt=l[Y],vt=s[Y],l.hasOwnProperty(Y)&&pt!==vt&&(pt!=null||vt!=null)&&(Y==="selected"?n.selected=pt&&typeof pt!="function"&&typeof pt!="symbol":en(n,i,Y,pt,l,vt));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var oe in s)pt=s[oe],s.hasOwnProperty(oe)&&pt!=null&&!l.hasOwnProperty(oe)&&en(n,i,oe,null,l,pt);for(ut in l)if(pt=l[ut],vt=s[ut],l.hasOwnProperty(ut)&&pt!==vt&&(pt!=null||vt!=null))switch(ut){case"children":case"dangerouslySetInnerHTML":if(pt!=null)throw Error(a(137,i));break;default:en(n,i,ut,pt,l,vt)}return;default:if(ca(i)){for(var nn in s)pt=s[nn],s.hasOwnProperty(nn)&&pt!==void 0&&!l.hasOwnProperty(nn)&&Sd(n,i,nn,void 0,l,pt);for(St in l)pt=l[St],vt=s[St],!l.hasOwnProperty(St)||pt===vt||pt===void 0&&vt===void 0||Sd(n,i,St,pt,l,vt);return}}for(var at in s)pt=s[at],s.hasOwnProperty(at)&&pt!=null&&!l.hasOwnProperty(at)&&en(n,i,at,null,l,pt);for(Et in l)pt=l[Et],vt=s[Et],!l.hasOwnProperty(Et)||pt===vt||pt==null&&vt==null||en(n,i,Et,pt,l,vt)}function qg(n){switch(n){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function WM(){if(typeof performance.getEntriesByType=="function"){for(var n=0,i=0,s=performance.getEntriesByType("resource"),l=0;l<s.length;l++){var p=s[l],v=p.transferSize,T=p.initiatorType,O=p.duration;if(v&&O&&qg(T)){for(T=0,O=p.responseEnd,l+=1;l<s.length;l++){var Y=s[l],ut=Y.startTime;if(ut>O)break;var St=Y.transferSize,Et=Y.initiatorType;St&&qg(Et)&&(Y=Y.responseEnd,T+=St*(Y<O?1:(O-ut)/(Y-ut)))}if(--l,i+=8*(v+T)/(p.duration/1e3),n++,10<n)break}}if(0<n)return i/n/1e6}return navigator.connection&&(n=navigator.connection.downlink,typeof n=="number")?n:5}var bd=null,Ed=null;function uu(n){return n.nodeType===9?n:n.ownerDocument}function Wg(n){switch(n){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Xg(n,i){if(n===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return n===1&&i==="foreignObject"?0:n}function wd(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Td=null;function XM(){var n=window.event;return n&&n.type==="popstate"?n===Td?!1:(Td=n,!0):(Td=null,!1)}var Yg=typeof setTimeout=="function"?setTimeout:void 0,YM=typeof clearTimeout=="function"?clearTimeout:void 0,jg=typeof Promise=="function"?Promise:void 0,jM=typeof queueMicrotask=="function"?queueMicrotask:typeof jg<"u"?function(n){return jg.resolve(null).then(n).catch(ZM)}:Yg;function ZM(n){setTimeout(function(){throw n})}function Vs(n){return n==="head"}function Zg(n,i){var s=i,l=0;do{var p=s.nextSibling;if(n.removeChild(s),p&&p.nodeType===8)if(s=p.data,s==="/$"||s==="/&"){if(l===0){n.removeChild(p),yo(i);return}l--}else if(s==="$"||s==="$?"||s==="$~"||s==="$!"||s==="&")l++;else if(s==="html")Ll(n.ownerDocument.documentElement);else if(s==="head"){s=n.ownerDocument.head,Ll(s);for(var v=s.firstChild;v;){var T=v.nextSibling,O=v.nodeName;v[Sa]||O==="SCRIPT"||O==="STYLE"||O==="LINK"&&v.rel.toLowerCase()==="stylesheet"||s.removeChild(v),v=T}}else s==="body"&&Ll(n.ownerDocument.body);s=p}while(s);yo(i)}function Kg(n,i){var s=n;n=0;do{var l=s.nextSibling;if(s.nodeType===1?i?(s._stashedDisplay=s.style.display,s.style.display="none"):(s.style.display=s._stashedDisplay||"",s.getAttribute("style")===""&&s.removeAttribute("style")):s.nodeType===3&&(i?(s._stashedText=s.nodeValue,s.nodeValue=""):s.nodeValue=s._stashedText||""),l&&l.nodeType===8)if(s=l.data,s==="/$"){if(n===0)break;n--}else s!=="$"&&s!=="$?"&&s!=="$~"&&s!=="$!"||n++;s=l}while(s)}function Ad(n){var i=n.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var s=i;switch(i=i.nextSibling,s.nodeName){case"HTML":case"HEAD":case"BODY":Ad(s),qr(s);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(s.rel.toLowerCase()==="stylesheet")continue}n.removeChild(s)}}function KM(n,i,s,l){for(;n.nodeType===1;){var p=s;if(n.nodeName.toLowerCase()!==i.toLowerCase()){if(!l&&(n.nodeName!=="INPUT"||n.type!=="hidden"))break}else if(l){if(!n[Sa])switch(i){case"meta":if(!n.hasAttribute("itemprop"))break;return n;case"link":if(v=n.getAttribute("rel"),v==="stylesheet"&&n.hasAttribute("data-precedence"))break;if(v!==p.rel||n.getAttribute("href")!==(p.href==null||p.href===""?null:p.href)||n.getAttribute("crossorigin")!==(p.crossOrigin==null?null:p.crossOrigin)||n.getAttribute("title")!==(p.title==null?null:p.title))break;return n;case"style":if(n.hasAttribute("data-precedence"))break;return n;case"script":if(v=n.getAttribute("src"),(v!==(p.src==null?null:p.src)||n.getAttribute("type")!==(p.type==null?null:p.type)||n.getAttribute("crossorigin")!==(p.crossOrigin==null?null:p.crossOrigin))&&v&&n.hasAttribute("async")&&!n.hasAttribute("itemprop"))break;return n;default:return n}}else if(i==="input"&&n.type==="hidden"){var v=p.name==null?null:""+p.name;if(p.type==="hidden"&&n.getAttribute("name")===v)return n}else return n;if(n=$i(n.nextSibling),n===null)break}return null}function QM(n,i,s){if(i==="")return null;for(;n.nodeType!==3;)if((n.nodeType!==1||n.nodeName!=="INPUT"||n.type!=="hidden")&&!s||(n=$i(n.nextSibling),n===null))return null;return n}function Qg(n,i){for(;n.nodeType!==8;)if((n.nodeType!==1||n.nodeName!=="INPUT"||n.type!=="hidden")&&!i||(n=$i(n.nextSibling),n===null))return null;return n}function Rd(n){return n.data==="$?"||n.data==="$~"}function Cd(n){return n.data==="$!"||n.data==="$?"&&n.ownerDocument.readyState!=="loading"}function JM(n,i){var s=n.ownerDocument;if(n.data==="$~")n._reactRetry=i;else if(n.data!=="$?"||s.readyState!=="loading")i();else{var l=function(){i(),s.removeEventListener("DOMContentLoaded",l)};s.addEventListener("DOMContentLoaded",l),n._reactRetry=l}}function $i(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"||i==="F!"||i==="F")break;if(i==="/$"||i==="/&")return null}}return n}var Dd=null;function Jg(n){n=n.nextSibling;for(var i=0;n;){if(n.nodeType===8){var s=n.data;if(s==="/$"||s==="/&"){if(i===0)return $i(n.nextSibling);i--}else s!=="$"&&s!=="$!"&&s!=="$?"&&s!=="$~"&&s!=="&"||i++}n=n.nextSibling}return null}function $g(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var s=n.data;if(s==="$"||s==="$!"||s==="$?"||s==="$~"||s==="&"){if(i===0)return n;i--}else s!=="/$"&&s!=="/&"||i++}n=n.previousSibling}return null}function t1(n,i,s){switch(i=uu(s),n){case"html":if(n=i.documentElement,!n)throw Error(a(452));return n;case"head":if(n=i.head,!n)throw Error(a(453));return n;case"body":if(n=i.body,!n)throw Error(a(454));return n;default:throw Error(a(451))}}function Ll(n){for(var i=n.attributes;i.length;)n.removeAttributeNode(i[0]);qr(n)}var ta=new Map,e1=new Set;function fu(n){return typeof n.getRootNode=="function"?n.getRootNode():n.nodeType===9?n:n.ownerDocument}var cs=k.d;k.d={f:$M,r:ty,D:ey,C:ny,L:iy,m:ay,X:ry,S:sy,M:oy};function $M(){var n=cs.f(),i=nu();return n||i}function ty(n){var i=Xi(n);i!==null&&i.tag===5&&i.type==="form"?xv(i):cs.r(n)}var xo=typeof document>"u"?null:document;function n1(n,i,s){var l=xo;if(l&&typeof i=="string"&&i){var p=Oe(i);p='link[rel="'+n+'"][href="'+p+'"]',typeof s=="string"&&(p+='[crossorigin="'+s+'"]'),e1.has(p)||(e1.add(p),n={rel:n,crossOrigin:s,href:i},l.querySelector(p)===null&&(i=l.createElement("link"),si(i,"link",n),Rn(i),l.head.appendChild(i)))}}function ey(n){cs.D(n),n1("dns-prefetch",n,null)}function ny(n,i){cs.C(n,i),n1("preconnect",n,i)}function iy(n,i,s){cs.L(n,i,s);var l=xo;if(l&&n&&i){var p='link[rel="preload"][as="'+Oe(i)+'"]';i==="image"&&s&&s.imageSrcSet?(p+='[imagesrcset="'+Oe(s.imageSrcSet)+'"]',typeof s.imageSizes=="string"&&(p+='[imagesizes="'+Oe(s.imageSizes)+'"]')):p+='[href="'+Oe(n)+'"]';var v=p;switch(i){case"style":v=_o(n);break;case"script":v=Mo(n)}ta.has(v)||(n=m({rel:"preload",href:i==="image"&&s&&s.imageSrcSet?void 0:n,as:i},s),ta.set(v,n),l.querySelector(p)!==null||i==="style"&&l.querySelector(Ul(v))||i==="script"&&l.querySelector(Pl(v))||(i=l.createElement("link"),si(i,"link",n),Rn(i),l.head.appendChild(i)))}}function ay(n,i){cs.m(n,i);var s=xo;if(s&&n){var l=i&&typeof i.as=="string"?i.as:"script",p='link[rel="modulepreload"][as="'+Oe(l)+'"][href="'+Oe(n)+'"]',v=p;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":v=Mo(n)}if(!ta.has(v)&&(n=m({rel:"modulepreload",href:n},i),ta.set(v,n),s.querySelector(p)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(s.querySelector(Pl(v)))return}l=s.createElement("link"),si(l,"link",n),Rn(l),s.head.appendChild(l)}}}function sy(n,i,s){cs.S(n,i,s);var l=xo;if(l&&n){var p=qa(l).hoistableStyles,v=_o(n);i=i||"default";var T=p.get(v);if(!T){var O={loading:0,preload:null};if(T=l.querySelector(Ul(v)))O.loading=5;else{n=m({rel:"stylesheet",href:n,"data-precedence":i},s),(s=ta.get(v))&&Nd(n,s);var Y=T=l.createElement("link");Rn(Y),si(Y,"link",n),Y._p=new Promise(function(ut,St){Y.onload=ut,Y.onerror=St}),Y.addEventListener("load",function(){O.loading|=1}),Y.addEventListener("error",function(){O.loading|=2}),O.loading|=4,hu(T,i,l)}T={type:"stylesheet",instance:T,count:1,state:O},p.set(v,T)}}}function ry(n,i){cs.X(n,i);var s=xo;if(s&&n){var l=qa(s).hoistableScripts,p=Mo(n),v=l.get(p);v||(v=s.querySelector(Pl(p)),v||(n=m({src:n,async:!0},i),(i=ta.get(p))&&Ld(n,i),v=s.createElement("script"),Rn(v),si(v,"link",n),s.head.appendChild(v)),v={type:"script",instance:v,count:1,state:null},l.set(p,v))}}function oy(n,i){cs.M(n,i);var s=xo;if(s&&n){var l=qa(s).hoistableScripts,p=Mo(n),v=l.get(p);v||(v=s.querySelector(Pl(p)),v||(n=m({src:n,async:!0,type:"module"},i),(i=ta.get(p))&&Ld(n,i),v=s.createElement("script"),Rn(v),si(v,"link",n),s.head.appendChild(v)),v={type:"script",instance:v,count:1,state:null},l.set(p,v))}}function i1(n,i,s,l){var p=(p=yt.current)?fu(p):null;if(!p)throw Error(a(446));switch(n){case"meta":case"title":return null;case"style":return typeof s.precedence=="string"&&typeof s.href=="string"?(i=_o(s.href),s=qa(p).hoistableStyles,l=s.get(i),l||(l={type:"style",instance:null,count:0,state:null},s.set(i,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(s.rel==="stylesheet"&&typeof s.href=="string"&&typeof s.precedence=="string"){n=_o(s.href);var v=qa(p).hoistableStyles,T=v.get(n);if(T||(p=p.ownerDocument||p,T={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},v.set(n,T),(v=p.querySelector(Ul(n)))&&!v._p&&(T.instance=v,T.state.loading=5),ta.has(n)||(s={rel:"preload",as:"style",href:s.href,crossOrigin:s.crossOrigin,integrity:s.integrity,media:s.media,hrefLang:s.hrefLang,referrerPolicy:s.referrerPolicy},ta.set(n,s),v||ly(p,n,s,T.state))),i&&l===null)throw Error(a(528,""));return T}if(i&&l!==null)throw Error(a(529,""));return null;case"script":return i=s.async,s=s.src,typeof s=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(i=Mo(s),s=qa(p).hoistableScripts,l=s.get(i),l||(l={type:"script",instance:null,count:0,state:null},s.set(i,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,n))}}function _o(n){return'href="'+Oe(n)+'"'}function Ul(n){return'link[rel="stylesheet"]['+n+"]"}function a1(n){return m({},n,{"data-precedence":n.precedence,precedence:null})}function ly(n,i,s,l){n.querySelector('link[rel="preload"][as="style"]['+i+"]")?l.loading=1:(i=n.createElement("link"),l.preload=i,i.addEventListener("load",function(){return l.loading|=1}),i.addEventListener("error",function(){return l.loading|=2}),si(i,"link",s),Rn(i),n.head.appendChild(i))}function Mo(n){return'[src="'+Oe(n)+'"]'}function Pl(n){return"script[async]"+n}function s1(n,i,s){if(i.count++,i.instance===null)switch(i.type){case"style":var l=n.querySelector('style[data-href~="'+Oe(s.href)+'"]');if(l)return i.instance=l,Rn(l),l;var p=m({},s,{"data-href":s.href,"data-precedence":s.precedence,href:null,precedence:null});return l=(n.ownerDocument||n).createElement("style"),Rn(l),si(l,"style",p),hu(l,s.precedence,n),i.instance=l;case"stylesheet":p=_o(s.href);var v=n.querySelector(Ul(p));if(v)return i.state.loading|=4,i.instance=v,Rn(v),v;l=a1(s),(p=ta.get(p))&&Nd(l,p),v=(n.ownerDocument||n).createElement("link"),Rn(v);var T=v;return T._p=new Promise(function(O,Y){T.onload=O,T.onerror=Y}),si(v,"link",l),i.state.loading|=4,hu(v,s.precedence,n),i.instance=v;case"script":return v=Mo(s.src),(p=n.querySelector(Pl(v)))?(i.instance=p,Rn(p),p):(l=s,(p=ta.get(v))&&(l=m({},s),Ld(l,p)),n=n.ownerDocument||n,p=n.createElement("script"),Rn(p),si(p,"link",l),n.head.appendChild(p),i.instance=p);case"void":return null;default:throw Error(a(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(l=i.instance,i.state.loading|=4,hu(l,s.precedence,n));return i.instance}function hu(n,i,s){for(var l=s.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),p=l.length?l[l.length-1]:null,v=p,T=0;T<l.length;T++){var O=l[T];if(O.dataset.precedence===i)v=O;else if(v!==p)break}v?v.parentNode.insertBefore(n,v.nextSibling):(i=s.nodeType===9?s.head:s,i.insertBefore(n,i.firstChild))}function Nd(n,i){n.crossOrigin==null&&(n.crossOrigin=i.crossOrigin),n.referrerPolicy==null&&(n.referrerPolicy=i.referrerPolicy),n.title==null&&(n.title=i.title)}function Ld(n,i){n.crossOrigin==null&&(n.crossOrigin=i.crossOrigin),n.referrerPolicy==null&&(n.referrerPolicy=i.referrerPolicy),n.integrity==null&&(n.integrity=i.integrity)}var du=null;function r1(n,i,s){if(du===null){var l=new Map,p=du=new Map;p.set(s,l)}else p=du,l=p.get(s),l||(l=new Map,p.set(s,l));if(l.has(n))return l;for(l.set(n,null),s=s.getElementsByTagName(n),p=0;p<s.length;p++){var v=s[p];if(!(v[Sa]||v[Vn]||n==="link"&&v.getAttribute("rel")==="stylesheet")&&v.namespaceURI!=="http://www.w3.org/2000/svg"){var T=v.getAttribute(i)||"";T=n+T;var O=l.get(T);O?O.push(v):l.set(T,[v])}}return l}function o1(n,i,s){n=n.ownerDocument||n,n.head.insertBefore(s,i==="title"?n.querySelector("head > title"):null)}function cy(n,i,s){if(s===1||i.itemProp!=null)return!1;switch(n){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;return i.rel==="stylesheet"?(n=i.disabled,typeof i.precedence=="string"&&n==null):!0;case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function l1(n){return!(n.type==="stylesheet"&&(n.state.loading&3)===0)}function uy(n,i,s,l){if(s.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(s.state.loading&4)===0){if(s.instance===null){var p=_o(l.href),v=i.querySelector(Ul(p));if(v){i=v._p,i!==null&&typeof i=="object"&&typeof i.then=="function"&&(n.count++,n=pu.bind(n),i.then(n,n)),s.state.loading|=4,s.instance=v,Rn(v);return}v=i.ownerDocument||i,l=a1(l),(p=ta.get(p))&&Nd(l,p),v=v.createElement("link"),Rn(v);var T=v;T._p=new Promise(function(O,Y){T.onload=O,T.onerror=Y}),si(v,"link",l),s.instance=v}n.stylesheets===null&&(n.stylesheets=new Map),n.stylesheets.set(s,i),(i=s.state.preload)&&(s.state.loading&3)===0&&(n.count++,s=pu.bind(n),i.addEventListener("load",s),i.addEventListener("error",s))}}var Ud=0;function fy(n,i){return n.stylesheets&&n.count===0&&vu(n,n.stylesheets),0<n.count||0<n.imgCount?function(s){var l=setTimeout(function(){if(n.stylesheets&&vu(n,n.stylesheets),n.unsuspend){var v=n.unsuspend;n.unsuspend=null,v()}},6e4+i);0<n.imgBytes&&Ud===0&&(Ud=62500*WM());var p=setTimeout(function(){if(n.waitingForImages=!1,n.count===0&&(n.stylesheets&&vu(n,n.stylesheets),n.unsuspend)){var v=n.unsuspend;n.unsuspend=null,v()}},(n.imgBytes>Ud?50:800)+i);return n.unsuspend=s,function(){n.unsuspend=null,clearTimeout(l),clearTimeout(p)}}:null}function pu(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)vu(this,this.stylesheets);else if(this.unsuspend){var n=this.unsuspend;this.unsuspend=null,n()}}}var mu=null;function vu(n,i){n.stylesheets=null,n.unsuspend!==null&&(n.count++,mu=new Map,i.forEach(hy,n),mu=null,pu.call(n))}function hy(n,i){if(!(i.state.loading&4)){var s=mu.get(n);if(s)var l=s.get(null);else{s=new Map,mu.set(n,s);for(var p=n.querySelectorAll("link[data-precedence],style[data-precedence]"),v=0;v<p.length;v++){var T=p[v];(T.nodeName==="LINK"||T.getAttribute("media")!=="not all")&&(s.set(T.dataset.precedence,T),l=T)}l&&s.set(null,l)}p=i.instance,T=p.getAttribute("data-precedence"),v=s.get(T)||l,v===l&&s.set(null,p),s.set(T,p),this.count++,l=pu.bind(this),p.addEventListener("load",l),p.addEventListener("error",l),v?v.parentNode.insertBefore(p,v.nextSibling):(n=n.nodeType===9?n.head:n,n.insertBefore(p,n.firstChild)),i.state.loading|=4}}var Ol={$$typeof:N,Provider:null,Consumer:null,_currentValue:Q,_currentValue2:Q,_threadCount:0};function dy(n,i,s,l,p,v,T,O,Y){this.tag=1,this.containerInfo=n,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=It(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=It(0),this.hiddenUpdates=It(null),this.identifierPrefix=l,this.onUncaughtError=p,this.onCaughtError=v,this.onRecoverableError=T,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=Y,this.incompleteTransitions=new Map}function c1(n,i,s,l,p,v,T,O,Y,ut,St,Et){return n=new dy(n,i,s,T,Y,ut,St,Et,O),i=1,v===!0&&(i|=24),v=zi(3,null,null,i),n.current=v,v.stateNode=n,i=hh(),i.refCount++,n.pooledCache=i,i.refCount++,v.memoizedState={element:l,isDehydrated:s,cache:i},vh(v),n}function u1(n){return n?(n=Kr,n):Kr}function f1(n,i,s,l,p,v){p=u1(p),l.context===null?l.context=p:l.pendingContext=p,l=Ls(i),l.payload={element:s},v=v===void 0?null:v,v!==null&&(l.callback=v),s=Us(n,l,i),s!==null&&(Ni(s,n,i),dl(s,n,i))}function h1(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var s=n.retryLane;n.retryLane=s!==0&&s<i?s:i}}function Pd(n,i){h1(n,i),(n=n.alternate)&&h1(n,i)}function d1(n){if(n.tag===13||n.tag===31){var i=pr(n,67108864);i!==null&&Ni(i,n,67108864),Pd(n,67108864)}}function p1(n){if(n.tag===13||n.tag===31){var i=Gi();i=pe(i);var s=pr(n,i);s!==null&&Ni(s,n,i),Pd(n,i)}}var gu=!0;function py(n,i,s,l){var p=G.T;G.T=null;var v=k.p;try{k.p=2,Od(n,i,s,l)}finally{k.p=v,G.T=p}}function my(n,i,s,l){var p=G.T;G.T=null;var v=k.p;try{k.p=8,Od(n,i,s,l)}finally{k.p=v,G.T=p}}function Od(n,i,s,l){if(gu){var p=zd(l);if(p===null)yd(n,i,l,xu,s),v1(n,l);else if(gy(p,n,i,s,l))l.stopPropagation();else if(v1(n,l),i&4&&-1<vy.indexOf(n)){for(;p!==null;){var v=Xi(p);if(v!==null)switch(v.tag){case 3:if(v=v.stateNode,v.current.memoizedState.isDehydrated){var T=q(v.pendingLanes);if(T!==0){var O=v;for(O.pendingLanes|=2,O.entangledLanes|=2;T;){var Y=1<<31-gt(T);O.entanglements[1]|=Y,T&=~Y}Ta(v),(Ye&6)===0&&(tu=Z()+500,Cl(0))}}break;case 31:case 13:O=pr(v,2),O!==null&&Ni(O,v,2),nu(),Pd(v,2)}if(v=zd(l),v===null&&yd(n,i,l,xu,s),v===p)break;p=v}p!==null&&l.stopPropagation()}else yd(n,i,l,null,s)}}function zd(n){return n=wi(n),Id(n)}var xu=null;function Id(n){if(xu=null,n=Va(n),n!==null){var i=c(n);if(i===null)n=null;else{var s=i.tag;if(s===13){if(n=u(i),n!==null)return n;n=null}else if(s===31){if(n=d(i),n!==null)return n;n=null}else if(s===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null)}}return xu=n,null}function m1(n){switch(n){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(An()){case Pe:return 2;case Te:return 8;case Ct:case dn:return 32;case ie:return 268435456;default:return 32}default:return 32}}var Fd=!1,qs=null,Ws=null,Xs=null,zl=new Map,Il=new Map,Ys=[],vy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function v1(n,i){switch(n){case"focusin":case"focusout":qs=null;break;case"dragenter":case"dragleave":Ws=null;break;case"mouseover":case"mouseout":Xs=null;break;case"pointerover":case"pointerout":zl.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Il.delete(i.pointerId)}}function Fl(n,i,s,l,p,v){return n===null||n.nativeEvent!==v?(n={blockedOn:i,domEventName:s,eventSystemFlags:l,nativeEvent:v,targetContainers:[p]},i!==null&&(i=Xi(i),i!==null&&d1(i)),n):(n.eventSystemFlags|=l,i=n.targetContainers,p!==null&&i.indexOf(p)===-1&&i.push(p),n)}function gy(n,i,s,l,p){switch(i){case"focusin":return qs=Fl(qs,n,i,s,l,p),!0;case"dragenter":return Ws=Fl(Ws,n,i,s,l,p),!0;case"mouseover":return Xs=Fl(Xs,n,i,s,l,p),!0;case"pointerover":var v=p.pointerId;return zl.set(v,Fl(zl.get(v)||null,n,i,s,l,p)),!0;case"gotpointercapture":return v=p.pointerId,Il.set(v,Fl(Il.get(v)||null,n,i,s,l,p)),!0}return!1}function g1(n){var i=Va(n.target);if(i!==null){var s=c(i);if(s!==null){if(i=s.tag,i===13){if(i=u(s),i!==null){n.blockedOn=i,Zo(n.priority,function(){p1(s)});return}}else if(i===31){if(i=d(s),i!==null){n.blockedOn=i,Zo(n.priority,function(){p1(s)});return}}else if(i===3&&s.stateNode.current.memoizedState.isDehydrated){n.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}n.blockedOn=null}function _u(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var s=zd(n.nativeEvent);if(s===null){s=n.nativeEvent;var l=new s.constructor(s.type,s);_n=l,s.target.dispatchEvent(l),_n=null}else return i=Xi(s),i!==null&&d1(i),n.blockedOn=s,!1;i.shift()}return!0}function x1(n,i,s){_u(n)&&s.delete(i)}function xy(){Fd=!1,qs!==null&&_u(qs)&&(qs=null),Ws!==null&&_u(Ws)&&(Ws=null),Xs!==null&&_u(Xs)&&(Xs=null),zl.forEach(x1),Il.forEach(x1)}function Mu(n,i){n.blockedOn===i&&(n.blockedOn=null,Fd||(Fd=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,xy)))}var yu=null;function _1(n){yu!==n&&(yu=n,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){yu===n&&(yu=null);for(var i=0;i<n.length;i+=3){var s=n[i],l=n[i+1],p=n[i+2];if(typeof l!="function"){if(Id(l||s)===null)continue;break}var v=Xi(s);v!==null&&(n.splice(i,3),i-=3,zh(v,{pending:!0,data:p,method:s.method,action:l},l,p))}}))}function yo(n){function i(Y){return Mu(Y,n)}qs!==null&&Mu(qs,n),Ws!==null&&Mu(Ws,n),Xs!==null&&Mu(Xs,n),zl.forEach(i),Il.forEach(i);for(var s=0;s<Ys.length;s++){var l=Ys[s];l.blockedOn===n&&(l.blockedOn=null)}for(;0<Ys.length&&(s=Ys[0],s.blockedOn===null);)g1(s),s.blockedOn===null&&Ys.shift();if(s=(n.ownerDocument||n).$$reactFormReplay,s!=null)for(l=0;l<s.length;l+=3){var p=s[l],v=s[l+1],T=p[ei]||null;if(typeof v=="function")T||_1(s);else if(T){var O=null;if(v&&v.hasAttribute("formAction")){if(p=v,T=v[ei]||null)O=T.formAction;else if(Id(p)!==null)continue}else O=T.action;typeof O=="function"?s[l+1]=O:(s.splice(l,3),l-=3),_1(s)}}}function M1(){function n(v){v.canIntercept&&v.info==="react-transition"&&v.intercept({handler:function(){return new Promise(function(T){return p=T})},focusReset:"manual",scroll:"manual"})}function i(){p!==null&&(p(),p=null),l||setTimeout(s,20)}function s(){if(!l&&!navigation.transition){var v=navigation.currentEntry;v&&v.url!=null&&navigation.navigate(v.url,{state:v.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,p=null;return navigation.addEventListener("navigate",n),navigation.addEventListener("navigatesuccess",i),navigation.addEventListener("navigateerror",i),setTimeout(s,100),function(){l=!0,navigation.removeEventListener("navigate",n),navigation.removeEventListener("navigatesuccess",i),navigation.removeEventListener("navigateerror",i),p!==null&&(p(),p=null)}}}function Bd(n){this._internalRoot=n}Su.prototype.render=Bd.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(a(409));var s=i.current,l=Gi();f1(s,l,n,i,null,null)},Su.prototype.unmount=Bd.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;f1(n.current,2,null,n,null,null),nu(),i[ka]=null}};function Su(n){this._internalRoot=n}Su.prototype.unstable_scheduleHydration=function(n){if(n){var i=bi();n={blockedOn:null,target:n,priority:i};for(var s=0;s<Ys.length&&i!==0&&i<Ys[s].priority;s++);Ys.splice(s,0,n),s===0&&g1(n)}};var y1=t.version;if(y1!=="19.2.6")throw Error(a(527,y1,"19.2.6"));k.findDOMNode=function(n){var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(a(188)):(n=Object.keys(n).join(","),Error(a(268,n)));return n=h(i),n=n!==null?g(n):null,n=n===null?null:n.stateNode,n};var _y={bundleType:0,version:"19.2.6",rendererPackageName:"react-dom",currentDispatcherRef:G,reconcilerVersion:"19.2.6"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var bu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!bu.isDisabled&&bu.supportsFiber)try{L=bu.inject(_y),nt=bu}catch{}}return Hl.createRoot=function(n,i){if(!o(n))throw Error(a(299));var s=!1,l="",p=Rv,v=Cv,T=Dv;return i!=null&&(i.unstable_strictMode===!0&&(s=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(p=i.onUncaughtError),i.onCaughtError!==void 0&&(v=i.onCaughtError),i.onRecoverableError!==void 0&&(T=i.onRecoverableError)),i=c1(n,1,!1,null,null,s,l,null,p,v,T,M1),n[ka]=i.current,Md(n),new Bd(i)},Hl.hydrateRoot=function(n,i,s){if(!o(n))throw Error(a(299));var l=!1,p="",v=Rv,T=Cv,O=Dv,Y=null;return s!=null&&(s.unstable_strictMode===!0&&(l=!0),s.identifierPrefix!==void 0&&(p=s.identifierPrefix),s.onUncaughtError!==void 0&&(v=s.onUncaughtError),s.onCaughtError!==void 0&&(T=s.onCaughtError),s.onRecoverableError!==void 0&&(O=s.onRecoverableError),s.formState!==void 0&&(Y=s.formState)),i=c1(n,1,!0,i,s??null,l,p,Y,v,T,O,M1),i.context=u1(null),s=i.current,l=Gi(),l=pe(l),p=Ls(l),p.callback=null,Us(s,p,l),s=l,i.current.lanes=s,ae(i,s),Ta(i),n[ka]=i.current,Md(n),new Su(i)},Hl.version="19.2.6",Hl}var N1;function Cy(){if(N1)return kd.exports;N1=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),kd.exports=Ry(),kd.exports}var Dy=Cy();const yp="188",Ny=0,L1=1,Ly=2,lf=1,Uy=2,Ql=3,Ir=0,Mi=1,oi=2,Go=0,ec=1,_f=2,U1=3,P1=4,p_=5,Io=100,Py=101,Oy=102,zy=103,Iy=104,Fy=200,C0=201,By=202,Hy=203,m_=204,v_=205,Gy=206,ky=207,Vy=208,qy=209,Wy=210,Xy=211,Yy=212,jy=213,Zy=214,D0=0,N0=1,L0=2,sc=3,U0=4,P0=5,O0=6,z0=7,g_=0,Ky=1,Qy=2,Ms=0,x_=1,__=2,M_=3,y_=4,S_=5,b_=6,E_=7,w_=300,rr=301,Fr=302,cf=303,uf=304,rc=1e3,Fa=1001,I0=1002,hn=1003,Xd=1004,O1=1005,Un=1006,Jy=1007,Ss=1008,pi=1009,T_=1010,A_=1011,oc=1012,Sp=1013,Ba=1014,ga=1015,Ma=1016,bp=1017,Ep=1018,Vo=1020,R_=35902,C_=35899,D_=1021,N_=1022,sa=1023,bs=1026,gs=1027,L_=1028,wp=1029,or=1030,Tp=1031,Ap=1033,ff=33776,hf=33777,df=33778,pf=33779,F0=35840,B0=35841,H0=35842,G0=35843,k0=36196,V0=37492,q0=37496,W0=37488,X0=37489,Mf=37490,Y0=37491,j0=37808,Z0=37809,K0=37810,Q0=37811,J0=37812,$0=37813,tp=37814,ep=37815,np=37816,ip=37817,ap=37818,sp=37819,rp=37820,op=37821,lp=36492,cp=36494,up=36495,fp=36283,hp=36284,yf=36285,dp=36286,$y=3200,z1=0,tS=1,xs="",_i="srgb",lc="srgb-linear",Sf="linear",$e="srgb",Yd=7680,eS=519,nS=512,iS=513,aS=514,Rp=515,sS=516,rS=517,U_=518,P_=519,O_=35044,cc=35048,I1="300 es",xa=2e3,bf=2001;function oS(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Ef(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function lS(){const r=Ef("canvas");return r.style.display="block",r}const F1={};function wf(...r){const t="THREE."+r.shift();console.log(t,...r)}function z_(r){const t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function fe(...r){r=z_(r);const t="THREE."+r.shift();{const e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function qe(...r){r=z_(r);const t="THREE."+r.shift();{const e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function _s(...r){const t=r.join(" ");t in F1||(F1[t]=!0,fe(...r))}function cS(r,t,e){return new Promise(function(a,o){function c(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:o();break;case r.TIMEOUT_EXPIRED:setTimeout(c,e);break;default:a()}}setTimeout(c,e)})}const uS={[D0]:D0,[L0]:O0,[U0]:U0,[sc]:P0,[N0]:N0,[O0]:L0,[z0]:z0,[P0]:sc};class Gr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const a=this._listeners;a[t]===void 0&&(a[t]=[]),a[t].indexOf(e)===-1&&a[t].push(e)}hasEventListener(t,e){const a=this._listeners;return a===void 0?!1:a[t]!==void 0&&a[t].indexOf(e)!==-1}removeEventListener(t,e){const a=this._listeners;if(a===void 0)return;const o=a[t];if(o!==void 0){const c=o.indexOf(e);c!==-1&&o.splice(c,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const a=e[t.type];if(a!==void 0){t.target=this;const o=a.slice(0);for(let c=0,u=o.length;c<u;c++)o[c].call(this,t);t.target=null}}}const ui=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jd=Math.PI/180,pp=180/Math.PI;function kr(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(ui[r&255]+ui[r>>8&255]+ui[r>>16&255]+ui[r>>24&255]+"-"+ui[t&255]+ui[t>>8&255]+"-"+ui[t>>16&15|64]+ui[t>>24&255]+"-"+ui[e&63|128]+ui[e>>8&255]+"-"+ui[e>>16&255]+ui[e>>24&255]+ui[a&255]+ui[a>>8&255]+ui[a>>16&255]+ui[a>>24&255]).toLowerCase()}function De(r,t,e){return Math.max(t,Math.min(e,r))}function fS(r,t){return(r%t+t)%t}function Zd(r,t,e){return(1-e)*r+e*t}function mp(r){return Math.pow(2,Math.floor(Math.log2(r)))}function Of(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function I_(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;const e=Of(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function F_(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;const e=Of(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}const Hp=class Hp{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,a=this.y,o=t.elements;return this.x=o[0]*e+o[3]*a+o[6],this.y=o[1]*e+o[4]*a+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this}clampLength(t,e){const a=this.length();return this.divideScalar(a||1).multiplyScalar(De(a,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const a=this.dot(t)/e;return Math.acos(De(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,a=this.y-t.y;return e*e+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,a){return this.x=t.x+(e.x-t.x)*a,this.y=t.y+(e.y-t.y)*a,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const a=Math.cos(e),o=Math.sin(e),c=this.x-t.x,u=this.y-t.y;return this.x=c*a-u*o+t.x,this.y=c*o+u*a+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hp.prototype.isVector2=!0;let ve=Hp;class Vr{constructor(t=0,e=0,a=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=a,this._w=o}static slerpFlat(t,e,a,o,c,u,d){let f=a[o+0],h=a[o+1],g=a[o+2],m=a[o+3],x=c[u+0],M=c[u+1],y=c[u+2],E=c[u+3];if(m!==E||f!==x||h!==M||g!==y){let _=f*x+h*M+g*y+m*E;_<0&&(x=-x,M=-M,y=-y,E=-E,_=-_);let S=1-d;if(_<.9995){const A=Math.acos(_),N=Math.sin(A);S=Math.sin(S*A)/N,d=Math.sin(d*A)/N,f=f*S+x*d,h=h*S+M*d,g=g*S+y*d,m=m*S+E*d}else{f=f*S+x*d,h=h*S+M*d,g=g*S+y*d,m=m*S+E*d;const A=1/Math.sqrt(f*f+h*h+g*g+m*m);f*=A,h*=A,g*=A,m*=A}}t[e]=f,t[e+1]=h,t[e+2]=g,t[e+3]=m}static multiplyQuaternionsFlat(t,e,a,o,c,u){const d=a[o],f=a[o+1],h=a[o+2],g=a[o+3],m=c[u],x=c[u+1],M=c[u+2],y=c[u+3];return t[e]=d*y+g*m+f*M-h*x,t[e+1]=f*y+g*x+h*m-d*M,t[e+2]=h*y+g*M+d*x-f*m,t[e+3]=g*y-d*m-f*x-h*M,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,a,o){return this._x=t,this._y=e,this._z=a,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const a=t._x,o=t._y,c=t._z,u=t._order,d=Math.cos,f=Math.sin,h=d(a/2),g=d(o/2),m=d(c/2),x=f(a/2),M=f(o/2),y=f(c/2);switch(u){case"XYZ":this._x=x*g*m+h*M*y,this._y=h*M*m-x*g*y,this._z=h*g*y+x*M*m,this._w=h*g*m-x*M*y;break;case"YXZ":this._x=x*g*m+h*M*y,this._y=h*M*m-x*g*y,this._z=h*g*y-x*M*m,this._w=h*g*m+x*M*y;break;case"ZXY":this._x=x*g*m-h*M*y,this._y=h*M*m+x*g*y,this._z=h*g*y+x*M*m,this._w=h*g*m-x*M*y;break;case"ZYX":this._x=x*g*m-h*M*y,this._y=h*M*m+x*g*y,this._z=h*g*y-x*M*m,this._w=h*g*m+x*M*y;break;case"YZX":this._x=x*g*m+h*M*y,this._y=h*M*m+x*g*y,this._z=h*g*y-x*M*m,this._w=h*g*m-x*M*y;break;case"XZY":this._x=x*g*m-h*M*y,this._y=h*M*m-x*g*y,this._z=h*g*y+x*M*m,this._w=h*g*m+x*M*y;break;default:fe("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const a=e/2,o=Math.sin(a);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,a=e[0],o=e[4],c=e[8],u=e[1],d=e[5],f=e[9],h=e[2],g=e[6],m=e[10],x=a+d+m;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(g-f)*M,this._y=(c-h)*M,this._z=(u-o)*M}else if(a>d&&a>m){const M=2*Math.sqrt(1+a-d-m);this._w=(g-f)/M,this._x=.25*M,this._y=(o+u)/M,this._z=(c+h)/M}else if(d>m){const M=2*Math.sqrt(1+d-a-m);this._w=(c-h)/M,this._x=(o+u)/M,this._y=.25*M,this._z=(f+g)/M}else{const M=2*Math.sqrt(1+m-a-d);this._w=(u-o)/M,this._x=(c+h)/M,this._y=(f+g)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let a=t.dot(e)+1;return a<1e-8?(a=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=a):(this._x=0,this._y=-t.z,this._z=t.y,this._w=a)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=a),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){const a=this.angleTo(t);if(a===0)return this;const o=Math.min(1,e/a);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const a=t._x,o=t._y,c=t._z,u=t._w,d=e._x,f=e._y,h=e._z,g=e._w;return this._x=a*g+u*d+o*h-c*f,this._y=o*g+u*f+c*d-a*h,this._z=c*g+u*h+a*f-o*d,this._w=u*g-a*d-o*f-c*h,this._onChangeCallback(),this}slerp(t,e){let a=t._x,o=t._y,c=t._z,u=t._w,d=this.dot(t);d<0&&(a=-a,o=-o,c=-c,u=-u,d=-d);let f=1-e;if(d<.9995){const h=Math.acos(d),g=Math.sin(h);f=Math.sin(f*h)/g,e=Math.sin(e*h)/g,this._x=this._x*f+a*e,this._y=this._y*f+o*e,this._z=this._z*f+c*e,this._w=this._w*f+u*e,this._onChangeCallback()}else this._x=this._x*f+a*e,this._y=this._y*f+o*e,this._z=this._z*f+c*e,this._w=this._w*f+u*e,this.normalize();return this}slerpQuaternions(t,e,a){return this.copy(t).slerp(e,a)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),a=Math.random(),o=Math.sqrt(1-a),c=Math.sqrt(a);return this.set(o*Math.sin(t),o*Math.cos(t),c*Math.sin(e),c*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Gp=class Gp{constructor(t=0,e=0,a=0){this.x=t,this.y=e,this.z=a}set(t,e,a){return a===void 0&&(a=this.z),this.x=t,this.y=e,this.z=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(B1.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(B1.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,a=this.y,o=this.z,c=t.elements;return this.x=c[0]*e+c[3]*a+c[6]*o,this.y=c[1]*e+c[4]*a+c[7]*o,this.z=c[2]*e+c[5]*a+c[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,a=this.y,o=this.z,c=t.elements,u=1/(c[3]*e+c[7]*a+c[11]*o+c[15]);return this.x=(c[0]*e+c[4]*a+c[8]*o+c[12])*u,this.y=(c[1]*e+c[5]*a+c[9]*o+c[13])*u,this.z=(c[2]*e+c[6]*a+c[10]*o+c[14])*u,this}applyQuaternion(t){const e=this.x,a=this.y,o=this.z,c=t.x,u=t.y,d=t.z,f=t.w,h=2*(u*o-d*a),g=2*(d*e-c*o),m=2*(c*a-u*e);return this.x=e+f*h+u*m-d*g,this.y=a+f*g+d*h-c*m,this.z=o+f*m+c*g-u*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,a=this.y,o=this.z,c=t.elements;return this.x=c[0]*e+c[4]*a+c[8]*o,this.y=c[1]*e+c[5]*a+c[9]*o,this.z=c[2]*e+c[6]*a+c[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this.z=De(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this.z=De(this.z,t,e),this}clampLength(t,e){const a=this.length();return this.divideScalar(a||1).multiplyScalar(De(a,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,a){return this.x=t.x+(e.x-t.x)*a,this.y=t.y+(e.y-t.y)*a,this.z=t.z+(e.z-t.z)*a,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const a=t.x,o=t.y,c=t.z,u=e.x,d=e.y,f=e.z;return this.x=o*f-c*d,this.y=c*u-a*f,this.z=a*d-o*u,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const a=t.dot(this)/e;return this.copy(t).multiplyScalar(a)}projectOnPlane(t){return Kd.copy(this).projectOnVector(t),this.sub(Kd)}reflect(t){return this.sub(Kd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const a=this.dot(t)/e;return Math.acos(De(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,a=this.y-t.y,o=this.z-t.z;return e*e+a*a+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,a){const o=Math.sin(e)*t;return this.x=o*Math.sin(a),this.y=Math.cos(e)*t,this.z=o*Math.cos(a),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,a){return this.x=t*Math.sin(e),this.y=a,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),a=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=a,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,a=Math.sqrt(1-e*e);return this.x=a*Math.cos(t),this.y=e,this.z=a*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gp.prototype.isVector3=!0;let tt=Gp;const Kd=new tt,B1=new Vr,kp=class kp{constructor(t,e,a,o,c,u,d,f,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,a,o,c,u,d,f,h)}set(t,e,a,o,c,u,d,f,h){const g=this.elements;return g[0]=t,g[1]=o,g[2]=d,g[3]=e,g[4]=c,g[5]=f,g[6]=a,g[7]=u,g[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,a=t.elements;return e[0]=a[0],e[1]=a[1],e[2]=a[2],e[3]=a[3],e[4]=a[4],e[5]=a[5],e[6]=a[6],e[7]=a[7],e[8]=a[8],this}extractBasis(t,e,a){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const a=t.elements,o=e.elements,c=this.elements,u=a[0],d=a[3],f=a[6],h=a[1],g=a[4],m=a[7],x=a[2],M=a[5],y=a[8],E=o[0],_=o[3],S=o[6],A=o[1],N=o[4],C=o[7],D=o[2],w=o[5],b=o[8];return c[0]=u*E+d*A+f*D,c[3]=u*_+d*N+f*w,c[6]=u*S+d*C+f*b,c[1]=h*E+g*A+m*D,c[4]=h*_+g*N+m*w,c[7]=h*S+g*C+m*b,c[2]=x*E+M*A+y*D,c[5]=x*_+M*N+y*w,c[8]=x*S+M*C+y*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],a=t[1],o=t[2],c=t[3],u=t[4],d=t[5],f=t[6],h=t[7],g=t[8];return e*u*g-e*d*h-a*c*g+a*d*f+o*c*h-o*u*f}invert(){const t=this.elements,e=t[0],a=t[1],o=t[2],c=t[3],u=t[4],d=t[5],f=t[6],h=t[7],g=t[8],m=g*u-d*h,x=d*f-g*c,M=h*c-u*f,y=e*m+a*x+o*M;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/y;return t[0]=m*E,t[1]=(o*h-g*a)*E,t[2]=(d*a-o*u)*E,t[3]=x*E,t[4]=(g*e-o*f)*E,t[5]=(o*c-d*e)*E,t[6]=M*E,t[7]=(a*f-h*e)*E,t[8]=(u*e-a*c)*E,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,a,o,c,u,d){const f=Math.cos(c),h=Math.sin(c);return this.set(a*f,a*h,-a*(f*u+h*d)+u+t,-o*h,o*f,-o*(-h*u+f*d)+d+e,0,0,1),this}scale(t,e){return _s("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qd.makeScale(t,e)),this}rotate(t){return _s("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qd.makeRotation(-t)),this}translate(t,e){return _s("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),a=Math.sin(t);return this.set(e,-a,0,a,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,a=t.elements;for(let o=0;o<9;o++)if(e[o]!==a[o])return!1;return!0}fromArray(t,e=0){for(let a=0;a<9;a++)this.elements[a]=t[a+e];return this}toArray(t=[],e=0){const a=this.elements;return t[e]=a[0],t[e+1]=a[1],t[e+2]=a[2],t[e+3]=a[3],t[e+4]=a[4],t[e+5]=a[5],t[e+6]=a[6],t[e+7]=a[7],t[e+8]=a[8],t}clone(){return new this.constructor().fromArray(this.elements)}};kp.prototype.isMatrix3=!0;let ue=kp;const Qd=new ue,H1=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),G1=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hS(){const r={enabled:!0,workingColorSpace:lc,spaces:{},convert:function(o,c,u){return this.enabled===!1||c===u||!c||!u||(this.spaces[c].transfer===$e&&(o.r=ys(o.r),o.g=ys(o.g),o.b=ys(o.b)),this.spaces[c].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[c].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===$e&&(o.r=ko(o.r),o.g=ko(o.g),o.b=ko(o.b))),o},workingToColorSpace:function(o,c){return this.convert(o,this.workingColorSpace,c)},colorSpaceToWorking:function(o,c){return this.convert(o,c,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===xs?Sf:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,c=this.workingColorSpace){return o.fromArray(this.spaces[c].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,c,u){return o.copy(this.spaces[u].fromXYZ).multiply(this.spaces[c].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],a=[.3127,.329];return r.define({[lc]:{primaries:t,whitePoint:a,transfer:Sf,toXYZ:H1,fromXYZ:G1,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_i},outputColorSpaceConfig:{drawingBufferColorSpace:_i}},[_i]:{primaries:t,whitePoint:a,transfer:$e,toXYZ:H1,fromXYZ:G1,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_i}}}),r}const Ce=hS();function ys(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ko(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let So;class dS{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let a;if(t instanceof HTMLCanvasElement)a=t;else{So===void 0&&(So=Ef("canvas")),So.width=t.width,So.height=t.height;const o=So.getContext("2d");t instanceof ImageData?o.putImageData(t,0,0):o.drawImage(t,0,0,t.width,t.height),a=So}return a.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ef("canvas");e.width=t.width,e.height=t.height;const a=e.getContext("2d");a.drawImage(t,0,0,t.width,t.height);const o=a.getImageData(0,0,t.width,t.height),c=o.data;for(let u=0;u<c.length;u++)c[u]=ys(c[u]/255)*255;return a.putImageData(o,0,0),e}else if(t.data){const e=t.data.slice(0);for(let a=0;a<e.length;a++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[a]=Math.floor(ys(e[a]/255)*255):e[a]=ys(e[a]);return{data:e,width:t.width,height:t.height}}else return fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let pS=0;class Cp{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pS++}),this.uuid=kr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const a={uuid:this.uuid,url:""},o=this.data;if(o!==null){let c;if(Array.isArray(o)){c=[];for(let u=0,d=o.length;u<d;u++)o[u].isDataTexture?c.push(Jd(o[u].image)):c.push(Jd(o[u]))}else c=Jd(o);a.url=c}return e||(t.images[this.uuid]=a),a}}function Jd(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?dS.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(fe("Texture: Unable to serialize Texture."),{})}let mS=0;const $d=new tt;class mi extends Gr{constructor(t=mi.DEFAULT_IMAGE,e=mi.DEFAULT_MAPPING,a=Fa,o=Fa,c=Un,u=Ss,d=sa,f=pi,h=mi.DEFAULT_ANISOTROPY,g=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mS++}),this.uuid=kr(),this.name="",this.source=new Cp(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=a,this.wrapT=o,this.magFilter=c,this.minFilter=u,this.anisotropy=h,this.format=d,this.internalFormat=null,this.type=f,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($d).x}get height(){return this.source.getSize($d).y}get depth(){return this.source.getSize($d).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const a=t[e];if(a===void 0){fe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){fe(`Texture.setValues(): property '${e}' does not exist.`);continue}o&&a&&o.isVector2&&a.isVector2||o&&a&&o.isVector3&&a.isVector3||o&&a&&o.isMatrix3&&a.isMatrix3?o.copy(a):this[e]=a}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),e||(t.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==w_)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rc:t.x=t.x-Math.floor(t.x);break;case Fa:t.x=t.x<0?0:1;break;case I0:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rc:t.y=t.y-Math.floor(t.y);break;case Fa:t.y=t.y<0?0:1;break;case I0:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}mi.DEFAULT_IMAGE=null;mi.DEFAULT_MAPPING=w_;mi.DEFAULT_ANISOTROPY=1;const Vp=class Vp{constructor(t=0,e=0,a=0,o=1){this.x=t,this.y=e,this.z=a,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,a,o){return this.x=t,this.y=e,this.z=a,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,a=this.y,o=this.z,c=this.w,u=t.elements;return this.x=u[0]*e+u[4]*a+u[8]*o+u[12]*c,this.y=u[1]*e+u[5]*a+u[9]*o+u[13]*c,this.z=u[2]*e+u[6]*a+u[10]*o+u[14]*c,this.w=u[3]*e+u[7]*a+u[11]*o+u[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=De(t.w,-1,1);this.w=2*Math.acos(e);const a=Math.sqrt(1-e*e);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/a,this.y=t.y/a,this.z=t.z/a),this}setAxisAngleFromRotationMatrix(t){let e,a,o,c;const f=t.elements,h=f[0],g=f[4],m=f[8],x=f[1],M=f[5],y=f[9],E=f[2],_=f[6],S=f[10];if(Math.abs(g-x)<.01&&Math.abs(m-E)<.01&&Math.abs(y-_)<.01){if(Math.abs(g+x)<.1&&Math.abs(m+E)<.1&&Math.abs(y+_)<.1&&Math.abs(h+M+S-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const N=(h+1)/2,C=(M+1)/2,D=(S+1)/2,w=(g+x)/4,b=(m+E)/4,R=(y+_)/4;return N>C&&N>D?N<.01?(a=0,o=.707106781,c=.707106781):(a=Math.sqrt(N),o=w/a,c=b/a):C>D?C<.01?(a=.707106781,o=0,c=.707106781):(o=Math.sqrt(C),a=w/o,c=R/o):D<.01?(a=.707106781,o=.707106781,c=0):(c=Math.sqrt(D),a=b/c,o=R/c),this.set(a,o,c,e),this}let A=Math.sqrt((_-y)*(_-y)+(m-E)*(m-E)+(x-g)*(x-g));return Math.abs(A)<.001&&(A=1),this.x=(_-y)/A,this.y=(m-E)/A,this.z=(x-g)/A,this.w=Math.acos((h+M+S-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this.z=De(this.z,t.z,e.z),this.w=De(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this.z=De(this.z,t,e),this.w=De(this.w,t,e),this}clampLength(t,e){const a=this.length();return this.divideScalar(a||1).multiplyScalar(De(a,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,a){return this.x=t.x+(e.x-t.x)*a,this.y=t.y+(e.y-t.y)*a,this.z=t.z+(e.z-t.z)*a,this.w=t.w+(e.w-t.w)*a,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vp.prototype.isVector4=!0;let rn=Vp;class vS extends Gr{constructor(t=1,e=1,a={}){super(),a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},a),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=a.depth,this.scissor=new rn(0,0,t,e),this.scissorTest=!1,this.viewport=new rn(0,0,t,e),this.textures=[];const o=a.count;for(let c=0;c<o;c++)this.textures[c]=new mi({width:t,height:e,depth:a.depth}),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveColorBuffer=a.resolveColorBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this.storeMultisampledColorBuffer=a.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=a.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=a.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview,this.useArrayDepthTexture=a.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,a=1){if(this.width!==t||this.height!==e||this.depth!==a){this.width=t,this.height=e,this.depth=a;for(let c=0,u=this.textures.length;c<u;c++){const d=this.textures[c],f=d.images?d.images[0]:d.image;f.width=t,f.height=e,f.depth=a,d.isData3DTexture!==!0&&(d.isArrayTexture=f.depth>1)}const o=this._depthTexture;this.textures.length===0&&o!==null&&o.renderTarget===this&&(o.image.width=t,o.image.height=e,o.image.depth=a),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,a=t.textures.length;e<a;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const o=Object.assign({},t.textures[e].image);this.textures[e].source=new Cp(o)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends vS{constructor(t=1,e=1,a={}){super(t,e,a),this.isWebGLRenderTarget=!0}}class B_ extends mi{constructor(t=null,e=1,a=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:a,depth:o},this.magFilter=hn,this.minFilter=hn,this.wrapR=Fa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class gS extends mi{constructor(t=null,e=1,a=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:a,depth:o},this.magFilter=hn,this.minFilter=hn,this.wrapR=Fa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Pf=class Pf{constructor(t,e,a,o,c,u,d,f,h,g,m,x,M,y,E,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,a,o,c,u,d,f,h,g,m,x,M,y,E,_)}set(t,e,a,o,c,u,d,f,h,g,m,x,M,y,E,_){const S=this.elements;return S[0]=t,S[4]=e,S[8]=a,S[12]=o,S[1]=c,S[5]=u,S[9]=d,S[13]=f,S[2]=h,S[6]=g,S[10]=m,S[14]=x,S[3]=M,S[7]=y,S[11]=E,S[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pf().fromArray(this.elements)}copy(t){const e=this.elements,a=t.elements;return e[0]=a[0],e[1]=a[1],e[2]=a[2],e[3]=a[3],e[4]=a[4],e[5]=a[5],e[6]=a[6],e[7]=a[7],e[8]=a[8],e[9]=a[9],e[10]=a[10],e[11]=a[11],e[12]=a[12],e[13]=a[13],e[14]=a[14],e[15]=a[15],this}copyPosition(t){const e=this.elements,a=t.elements;return e[12]=a[12],e[13]=a[13],e[14]=a[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,a){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),a.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this)}makeBasis(t,e,a){return this.set(t.x,e.x,a.x,0,t.y,e.y,a.y,0,t.z,e.z,a.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,a=t.elements,o=1/bo.setFromMatrixColumn(t,0).length(),c=1/bo.setFromMatrixColumn(t,1).length(),u=1/bo.setFromMatrixColumn(t,2).length();return e[0]=a[0]*o,e[1]=a[1]*o,e[2]=a[2]*o,e[3]=0,e[4]=a[4]*c,e[5]=a[5]*c,e[6]=a[6]*c,e[7]=0,e[8]=a[8]*u,e[9]=a[9]*u,e[10]=a[10]*u,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,a=t.x,o=t.y,c=t.z,u=Math.cos(a),d=Math.sin(a),f=Math.cos(o),h=Math.sin(o),g=Math.cos(c),m=Math.sin(c);if(t.order==="XYZ"){const x=u*g,M=u*m,y=d*g,E=d*m;e[0]=f*g,e[4]=-f*m,e[8]=h,e[1]=M+y*h,e[5]=x-E*h,e[9]=-d*f,e[2]=E-x*h,e[6]=y+M*h,e[10]=u*f}else if(t.order==="YXZ"){const x=f*g,M=f*m,y=h*g,E=h*m;e[0]=x+E*d,e[4]=y*d-M,e[8]=u*h,e[1]=u*m,e[5]=u*g,e[9]=-d,e[2]=M*d-y,e[6]=E+x*d,e[10]=u*f}else if(t.order==="ZXY"){const x=f*g,M=f*m,y=h*g,E=h*m;e[0]=x-E*d,e[4]=-u*m,e[8]=y+M*d,e[1]=M+y*d,e[5]=u*g,e[9]=E-x*d,e[2]=-u*h,e[6]=d,e[10]=u*f}else if(t.order==="ZYX"){const x=u*g,M=u*m,y=d*g,E=d*m;e[0]=f*g,e[4]=y*h-M,e[8]=x*h+E,e[1]=f*m,e[5]=E*h+x,e[9]=M*h-y,e[2]=-h,e[6]=d*f,e[10]=u*f}else if(t.order==="YZX"){const x=u*f,M=u*h,y=d*f,E=d*h;e[0]=f*g,e[4]=E-x*m,e[8]=y*m+M,e[1]=m,e[5]=u*g,e[9]=-d*g,e[2]=-h*g,e[6]=M*m+y,e[10]=x-E*m}else if(t.order==="XZY"){const x=u*f,M=u*h,y=d*f,E=d*h;e[0]=f*g,e[4]=-m,e[8]=h*g,e[1]=x*m+E,e[5]=u*g,e[9]=M*m-y,e[2]=y*m-M,e[6]=d*g,e[10]=E*m+x}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xS,t,_S)}lookAt(t,e,a){const o=this.elements;return ki.subVectors(t,e),ki.lengthSq()===0&&(ki.z=1),ki.normalize(),Zs.crossVectors(a,ki),Zs.lengthSq()===0&&(Math.abs(a.z)===1?ki.x+=1e-4:ki.z+=1e-4,ki.normalize(),Zs.crossVectors(a,ki)),Zs.normalize(),Eu.crossVectors(ki,Zs),o[0]=Zs.x,o[4]=Eu.x,o[8]=ki.x,o[1]=Zs.y,o[5]=Eu.y,o[9]=ki.y,o[2]=Zs.z,o[6]=Eu.z,o[10]=ki.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const a=t.elements,o=e.elements,c=this.elements,u=a[0],d=a[4],f=a[8],h=a[12],g=a[1],m=a[5],x=a[9],M=a[13],y=a[2],E=a[6],_=a[10],S=a[14],A=a[3],N=a[7],C=a[11],D=a[15],w=o[0],b=o[4],R=o[8],P=o[12],z=o[1],F=o[5],X=o[9],V=o[13],it=o[2],$=o[6],G=o[10],k=o[14],Q=o[3],et=o[7],st=o[11],I=o[15];return c[0]=u*w+d*z+f*it+h*Q,c[4]=u*b+d*F+f*$+h*et,c[8]=u*R+d*X+f*G+h*st,c[12]=u*P+d*V+f*k+h*I,c[1]=g*w+m*z+x*it+M*Q,c[5]=g*b+m*F+x*$+M*et,c[9]=g*R+m*X+x*G+M*st,c[13]=g*P+m*V+x*k+M*I,c[2]=y*w+E*z+_*it+S*Q,c[6]=y*b+E*F+_*$+S*et,c[10]=y*R+E*X+_*G+S*st,c[14]=y*P+E*V+_*k+S*I,c[3]=A*w+N*z+C*it+D*Q,c[7]=A*b+N*F+C*$+D*et,c[11]=A*R+N*X+C*G+D*st,c[15]=A*P+N*V+C*k+D*I,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],a=t[4],o=t[8],c=t[12],u=t[1],d=t[5],f=t[9],h=t[13],g=t[2],m=t[6],x=t[10],M=t[14],y=t[3],E=t[7],_=t[11],S=t[15],A=f*M-h*x,N=d*M-h*m,C=d*x-f*m,D=u*M-h*g,w=u*x-f*g,b=u*m-d*g;return e*(E*A-_*N+S*C)-a*(y*A-_*D+S*w)+o*(y*N-E*D+S*b)-c*(y*C-E*w+_*b)}determinantAffine(){const t=this.elements,e=t[0],a=t[4],o=t[8],c=t[1],u=t[5],d=t[9],f=t[2],h=t[6],g=t[10];return e*(u*g-d*h)-a*(c*g-d*f)+o*(c*h-u*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,a){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=a),this}invert(){const t=this.elements,e=t[0],a=t[1],o=t[2],c=t[3],u=t[4],d=t[5],f=t[6],h=t[7],g=t[8],m=t[9],x=t[10],M=t[11],y=t[12],E=t[13],_=t[14],S=t[15],A=e*d-a*u,N=e*f-o*u,C=e*h-c*u,D=a*f-o*d,w=a*h-c*d,b=o*h-c*f,R=g*E-m*y,P=g*_-x*y,z=g*S-M*y,F=m*_-x*E,X=m*S-M*E,V=x*S-M*_,it=A*V-N*X+C*F+D*z-w*P+b*R;if(it===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const $=1/it;return t[0]=(d*V-f*X+h*F)*$,t[1]=(o*X-a*V-c*F)*$,t[2]=(E*b-_*w+S*D)*$,t[3]=(x*w-m*b-M*D)*$,t[4]=(f*z-u*V-h*P)*$,t[5]=(e*V-o*z+c*P)*$,t[6]=(_*C-y*b-S*N)*$,t[7]=(g*b-x*C+M*N)*$,t[8]=(u*X-d*z+h*R)*$,t[9]=(a*z-e*X-c*R)*$,t[10]=(y*w-E*C+S*A)*$,t[11]=(m*C-g*w-M*A)*$,t[12]=(d*P-u*F-f*R)*$,t[13]=(e*F-a*P+o*R)*$,t[14]=(E*N-y*D-_*A)*$,t[15]=(g*D-m*N+x*A)*$,this}scale(t){const e=this.elements,a=t.x,o=t.y,c=t.z;return e[0]*=a,e[4]*=o,e[8]*=c,e[1]*=a,e[5]*=o,e[9]*=c,e[2]*=a,e[6]*=o,e[10]*=c,e[3]*=a,e[7]*=o,e[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,a,o))}makeTranslation(t,e,a){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,a,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),a=Math.sin(t);return this.set(1,0,0,0,0,e,-a,0,0,a,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),a=Math.sin(t);return this.set(e,0,a,0,0,1,0,0,-a,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),a=Math.sin(t);return this.set(e,-a,0,0,a,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const a=Math.cos(e),o=Math.sin(e),c=1-a,u=t.x,d=t.y,f=t.z,h=c*u,g=c*d;return this.set(h*u+a,h*d-o*f,h*f+o*d,0,h*d+o*f,g*d+a,g*f-o*u,0,h*f-o*d,g*f+o*u,c*f*f+a,0,0,0,0,1),this}makeScale(t,e,a){return this.set(t,0,0,0,0,e,0,0,0,0,a,0,0,0,0,1),this}makeShear(t,e,a,o,c,u){return this.set(1,a,c,0,t,1,u,0,e,o,1,0,0,0,0,1),this}compose(t,e,a){const o=this.elements,c=e._x,u=e._y,d=e._z,f=e._w,h=c+c,g=u+u,m=d+d,x=c*h,M=c*g,y=c*m,E=u*g,_=u*m,S=d*m,A=f*h,N=f*g,C=f*m,D=a.x,w=a.y,b=a.z;return o[0]=(1-(E+S))*D,o[1]=(M+C)*D,o[2]=(y-N)*D,o[3]=0,o[4]=(M-C)*w,o[5]=(1-(x+S))*w,o[6]=(_+A)*w,o[7]=0,o[8]=(y+N)*b,o[9]=(_-A)*b,o[10]=(1-(x+E))*b,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,a){const o=this.elements;t.x=o[12],t.y=o[13],t.z=o[14];const c=this.determinantAffine();if(c===0)return a.set(1,1,1),e.identity(),this;let u=bo.set(o[0],o[1],o[2]).length();const d=bo.set(o[4],o[5],o[6]).length(),f=bo.set(o[8],o[9],o[10]).length();c<0&&(u=-u),da.copy(this);const h=1/u,g=1/d,m=1/f;return da.elements[0]*=h,da.elements[1]*=h,da.elements[2]*=h,da.elements[4]*=g,da.elements[5]*=g,da.elements[6]*=g,da.elements[8]*=m,da.elements[9]*=m,da.elements[10]*=m,e.setFromRotationMatrix(da),a.x=u,a.y=d,a.z=f,this}makePerspective(t,e,a,o,c,u,d=xa,f=!1){const h=this.elements,g=2*c/(e-t),m=2*c/(a-o),x=(e+t)/(e-t),M=(a+o)/(a-o);let y,E;if(f)y=c/(u-c),E=u*c/(u-c);else if(d===xa)y=-(u+c)/(u-c),E=-2*u*c/(u-c);else if(d===bf)y=-u/(u-c),E=-u*c/(u-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return h[0]=g,h[4]=0,h[8]=x,h[12]=0,h[1]=0,h[5]=m,h[9]=M,h[13]=0,h[2]=0,h[6]=0,h[10]=y,h[14]=E,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,a,o,c,u,d=xa,f=!1){const h=this.elements,g=2/(e-t),m=2/(a-o),x=-(e+t)/(e-t),M=-(a+o)/(a-o);let y,E;if(f)y=1/(u-c),E=u/(u-c);else if(d===xa)y=-2/(u-c),E=-(u+c)/(u-c);else if(d===bf)y=-1/(u-c),E=-c/(u-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return h[0]=g,h[4]=0,h[8]=0,h[12]=x,h[1]=0,h[5]=m,h[9]=0,h[13]=M,h[2]=0,h[6]=0,h[10]=y,h[14]=E,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){const e=this.elements,a=t.elements;for(let o=0;o<16;o++)if(e[o]!==a[o])return!1;return!0}fromArray(t,e=0){for(let a=0;a<16;a++)this.elements[a]=t[a+e];return this}toArray(t=[],e=0){const a=this.elements;return t[e]=a[0],t[e+1]=a[1],t[e+2]=a[2],t[e+3]=a[3],t[e+4]=a[4],t[e+5]=a[5],t[e+6]=a[6],t[e+7]=a[7],t[e+8]=a[8],t[e+9]=a[9],t[e+10]=a[10],t[e+11]=a[11],t[e+12]=a[12],t[e+13]=a[13],t[e+14]=a[14],t[e+15]=a[15],t}};Pf.prototype.isMatrix4=!0;let He=Pf;const bo=new tt,da=new He,xS=new tt(0,0,0),_S=new tt(1,1,1),Zs=new tt,Eu=new tt,ki=new tt,k1=new He,V1=new Vr;class Es{constructor(t=0,e=0,a=0,o=Es.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=a,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,a,o=this._order){return this._x=t,this._y=e,this._z=a,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,a=!0){const o=t.elements,c=o[0],u=o[4],d=o[8],f=o[1],h=o[5],g=o[9],m=o[2],x=o[6],M=o[10];switch(e){case"XYZ":this._y=Math.asin(De(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,M),this._z=Math.atan2(-u,c)):(this._x=Math.atan2(x,h),this._z=0);break;case"YXZ":this._x=Math.asin(-De(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(f,h)):(this._y=Math.atan2(-m,c),this._z=0);break;case"ZXY":this._x=Math.asin(De(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-m,M),this._z=Math.atan2(-u,h)):(this._y=0,this._z=Math.atan2(f,c));break;case"ZYX":this._y=Math.asin(-De(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(f,c)):(this._x=0,this._z=Math.atan2(-u,h));break;case"YZX":this._z=Math.asin(De(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-g,h),this._y=Math.atan2(-m,c)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-De(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(x,h),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-g,M),this._y=0);break;default:fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,a===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,a){return k1.makeRotationFromQuaternion(t),this.setFromRotationMatrix(k1,e,a)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return V1.setFromEuler(this),this.setFromQuaternion(V1,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Es.DEFAULT_ORDER="XYZ";class Dp{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let MS=0;const q1=new tt,Eo=new Vr,us=new He,wu=new tt,Gl=new tt,yS=new tt,SS=new Vr,W1=new tt(1,0,0),X1=new tt(0,1,0),Y1=new tt(0,0,1),j1={type:"added"},bS={type:"removed"},wo={type:"childadded",child:null},t0={type:"childremoved",child:null};let e0=!0,n0=!0;class Ha extends Gr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:MS++}),this.uuid=kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ha.DEFAULT_UP.clone();const t=new tt,e=new Es,a=new Vr,o=new tt(1,1,1);function c(){a.setFromEuler(e,!1)}function u(){e.setFromQuaternion(a,void 0,!1)}e._onChange(c),a._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new He},normalMatrix:{value:new ue}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=e0,this.matrixWorldAutoUpdate=n0,this.matrixWorldNeedsUpdate=!1,this.layers=new Dp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Eo.setFromAxisAngle(t,e),this.quaternion.multiply(Eo),this}rotateOnWorldAxis(t,e){return Eo.setFromAxisAngle(t,e),this.quaternion.premultiply(Eo),this}rotateX(t){return this.rotateOnAxis(W1,t)}rotateY(t){return this.rotateOnAxis(X1,t)}rotateZ(t){return this.rotateOnAxis(Y1,t)}translateOnAxis(t,e){return q1.copy(t).applyQuaternion(this.quaternion),this.position.add(q1.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(W1,t)}translateY(t){return this.translateOnAxis(X1,t)}translateZ(t){return this.translateOnAxis(Y1,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(us.copy(this.matrixWorld).invert())}lookAt(t,e,a){t.isVector3?wu.copy(t):wu.set(t,e,a);const o=this.parent;this.updateWorldMatrix(!0,!1),Gl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?us.lookAt(Gl,wu,this.up):us.lookAt(wu,Gl,this.up),this.quaternion.setFromRotationMatrix(us),o&&(us.extractRotation(o.matrixWorld),Eo.setFromRotationMatrix(us),this.quaternion.premultiply(Eo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(j1),wo.child=t,this.dispatchEvent(wo),wo.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bS),t0.child=t,this.dispatchEvent(t0),t0.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),us.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),us.multiply(t.parent.matrixWorld)),t.applyMatrix4(us),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(j1),wo.child=t,this.dispatchEvent(wo),wo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let a=0,o=this.children.length;a<o;a++){const u=this.children[a].getObjectByProperty(t,e);if(u!==void 0)return u}}getObjectsByProperty(t,e,a=[]){this[t]===e&&a.push(this);const o=this.children;for(let c=0,u=o.length;c<u;c++)o[c].getObjectsByProperty(t,e,a);return a}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gl,t,yS),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gl,SS,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let a=0,o=e.length;a<o;a++)e[a].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let a=0,o=e.length;a<o;a++)e[a].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,a=t.y,o=t.z,c=this.matrix.elements;c[12]+=e-c[0]*e-c[4]*a-c[8]*o,c[13]+=a-c[1]*e-c[5]*a-c[9]*o,c[14]+=o-c[2]*e-c[6]*a-c[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let a=0,o=e.length;a<o;a++)e[a].updateMatrixWorld(t)}updateWorldMatrix(t,e,a=!1){const o=this.parent;if(t===!0&&o!==null&&o.updateWorldMatrix(!0,!1)===!0&&(a=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0),e===!0){const c=this.children;for(let u=0,d=c.length;u<d;u++)c[u].updateWorldMatrix(!1,!0,a)}return a}toJSON(t){const e=t===void 0||typeof t=="string",a={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,o.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(o.count=this.count),this.isInstancedMesh&&(o.type="InstancedMesh",o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(o.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(d=>({...d})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(t),o.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function c(d,f){return d[f.uuid]===void 0&&(d[f.uuid]=f.toJSON(t)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=c(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const f=d.shapes;if(Array.isArray(f))for(let h=0,g=f.length;h<g;h++){const m=f[h];c(t.shapes,m)}else c(t.shapes,f)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let f=0,h=this.material.length;f<h;f++)d.push(c(t.materials,this.material[f]));o.material=d}else o.material=c(t.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const f=this.animations[d];o.animations.push(c(t.animations,f))}}if(e){const d=u(t.geometries),f=u(t.materials),h=u(t.textures),g=u(t.images),m=u(t.shapes),x=u(t.skeletons),M=u(t.animations),y=u(t.nodes);d.length>0&&(a.geometries=d),f.length>0&&(a.materials=f),h.length>0&&(a.textures=h),g.length>0&&(a.images=g),m.length>0&&(a.shapes=m),x.length>0&&(a.skeletons=x),M.length>0&&(a.animations=M),y.length>0&&(a.nodes=y)}return a.object=o,a;function u(d){const f=[];for(const h in d){const g=d[h];delete g.metadata,f.push(g)}return f}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let a=0;a<t.children.length;a++){const o=t.children[a];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _s('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),e0}static set DEFAULT_MATRIX_AUTO_UPDATE(t){_s('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),e0=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _s('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),n0}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){_s('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),n0=t}}Ha.DEFAULT_UP=new tt(0,1,0);class bn extends Ha{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ES={type:"move"};class i0{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const a of t.hand.values())this._getHandJoint(e,a)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,a){let o=null,c=null,u=null;const d=this._targetRay,f=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){u=!0;for(const E of t.hand.values()){const _=e.getJointPose(E,a),S=this._getHandJoint(h,E);_!==null&&(S.matrix.fromArray(_.transform.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=_.radius),S.visible=_!==null}const g=h.joints["index-finger-tip"],m=h.joints["thumb-tip"],x=g.position.distanceTo(m.position),M=.02,y=.005;h.inputState.pinching&&x>M+y?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&x<=M-y&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else f!==null&&t.gripSpace&&(c=e.getPose(t.gripSpace,a),c!==null&&(f.matrix.fromArray(c.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,c.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(c.linearVelocity)):f.hasLinearVelocity=!1,c.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(c.angularVelocity)):f.hasAngularVelocity=!1,f.eventsEnabled&&f.dispatchEvent({type:"gripUpdated",data:t,target:this})));d!==null&&(o=e.getPose(t.targetRaySpace,a),o===null&&c!==null&&(o=c),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(ES)))}return d!==null&&(d.visible=o!==null),f!==null&&(f.visible=c!==null),h!==null&&(h.visible=u!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const a=new bn;a.matrixAutoUpdate=!1,a.visible=!1,t.joints[e.jointName]=a,t.add(a)}return t.joints[e.jointName]}}const H_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pa={h:0,s:0,l:0},Ar={h:0,s:0,l:0};function a0(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class je{constructor(t,e,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,a)}set(t,e,a){if(e===void 0&&a===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,a);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_i){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,e),this}setRGB(t,e,a,o=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=a,Ce.colorSpaceToWorking(this,o),this}setHSL(t,e,a,o=Ce.workingColorSpace){if(t=fS(t,1),e=De(e,0,1),a=De(a,0,1),e===0)this.r=this.g=this.b=a;else{const c=a<=.5?a*(1+e):a+e-a*e,u=2*a-c;this.r=a0(u,c,t+1/3),this.g=a0(u,c,t),this.b=a0(u,c,t-1/3)}return Ce.colorSpaceToWorking(this,o),this}setStyle(t,e=_i){function a(c){c!==void 0&&parseFloat(c)<1&&fe("Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const u=o[1],d=o[2];switch(u){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return a(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,e);if(c=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return a(c[4]),this.setRGB(Math.min(100,parseFloat(c[1]))/100,Math.min(100,parseFloat(c[2]))/100,Math.min(100,parseFloat(c[3]))/100,e);break;case"hsl":case"hsla":if(c=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return a(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,e);break;default:fe("Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=o[1],u=c.length;if(u===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,e);if(u===6)return this.setHex(parseInt(c,16),e);fe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_i){const a=H_[t.toLowerCase()];return a!==void 0?this.setHex(a,e):fe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}copyLinearToSRGB(t){return this.r=ko(t.r),this.g=ko(t.g),this.b=ko(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_i){return Ce.workingToColorSpace(fi.copy(this),t),Math.round(De(fi.r*255,0,255))*65536+Math.round(De(fi.g*255,0,255))*256+Math.round(De(fi.b*255,0,255))}getHexString(t=_i){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.workingToColorSpace(fi.copy(this),e);const a=fi.r,o=fi.g,c=fi.b,u=Math.max(a,o,c),d=Math.min(a,o,c);let f,h;const g=(d+u)/2;if(d===u)f=0,h=0;else{const m=u-d;switch(h=g<=.5?m/(u+d):m/(2-u-d),u){case a:f=(o-c)/m+(o<c?6:0);break;case o:f=(c-a)/m+2;break;case c:f=(a-o)/m+4;break}f/=6}return t.h=f,t.s=h,t.l=g,t}getRGB(t,e=Ce.workingColorSpace){return Ce.workingToColorSpace(fi.copy(this),e),t.r=fi.r,t.g=fi.g,t.b=fi.b,t}getStyle(t=_i){Ce.workingToColorSpace(fi.copy(this),t);const e=fi.r,a=fi.g,o=fi.b;return t!==_i?`color(${t} ${e.toFixed(3)} ${a.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(a*255)},${Math.round(o*255)})`}offsetHSL(t,e,a){return this.getHSL(pa),this.setHSL(pa.h+t,pa.s+e,pa.l+a)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,a){return this.r=t.r+(e.r-t.r)*a,this.g=t.g+(e.g-t.g)*a,this.b=t.b+(e.b-t.b)*a,this}lerpHSL(t,e){this.getHSL(pa),t.getHSL(Ar),pa.s===0&&(pa.h=Ar.h),Ar.s===0&&(Ar.h=pa.h);const a=Zd(pa.h,Ar.h,e),o=Zd(pa.s,Ar.s,e),c=Zd(pa.l,Ar.l,e);return this.setHSL(a,o,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,a=this.g,o=this.b,c=t.elements;return this.r=c[0]*e+c[3]*a+c[6]*o,this.g=c[1]*e+c[4]*a+c[7]*o,this.b=c[2]*e+c[5]*a+c[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const fi=new je;je.NAMES=H_;class Np extends Ha{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Es,this.environmentIntensity=1,this.environmentRotation=new Es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const ma=new tt,fs=new tt,s0=new tt,hs=new tt,To=new tt,Ao=new tt,Z1=new tt,r0=new tt,o0=new tt,l0=new tt,c0=new rn,u0=new rn,f0=new rn;class sr{constructor(t=new tt,e=new tt,a=new tt){this.a=t,this.b=e,this.c=a}static getNormal(t,e,a,o){o.subVectors(a,e),ma.subVectors(t,e),o.cross(ma);const c=o.lengthSq();return c>0?o.multiplyScalar(1/Math.sqrt(c)):o.set(0,0,0)}static getBarycoord(t,e,a,o,c){ma.subVectors(o,e),fs.subVectors(a,e),s0.subVectors(t,e);const u=ma.dot(ma),d=ma.dot(fs),f=ma.dot(s0),h=fs.dot(fs),g=fs.dot(s0),m=u*h-d*d;if(m===0)return c.set(0,0,0),null;const x=1/m,M=(h*f-d*g)*x,y=(u*g-d*f)*x;return c.set(1-M-y,y,M)}static containsPoint(t,e,a,o){return this.getBarycoord(t,e,a,o,hs)===null?!1:hs.x>=0&&hs.y>=0&&hs.x+hs.y<=1}static getInterpolation(t,e,a,o,c,u,d,f){return this.getBarycoord(t,e,a,o,hs)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(c,hs.x),f.addScaledVector(u,hs.y),f.addScaledVector(d,hs.z),f)}static getInterpolatedAttribute(t,e,a,o,c,u){return c0.setScalar(0),u0.setScalar(0),f0.setScalar(0),c0.fromBufferAttribute(t,e),u0.fromBufferAttribute(t,a),f0.fromBufferAttribute(t,o),u.setScalar(0),u.addScaledVector(c0,c.x),u.addScaledVector(u0,c.y),u.addScaledVector(f0,c.z),u}static isFrontFacing(t,e,a,o){return ma.subVectors(a,e),fs.subVectors(t,e),ma.cross(fs).dot(o)<0}set(t,e,a){return this.a.copy(t),this.b.copy(e),this.c.copy(a),this}setFromPointsAndIndices(t,e,a,o){return this.a.copy(t[e]),this.b.copy(t[a]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,a,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,a),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ma.subVectors(this.c,this.b),fs.subVectors(this.a,this.b),ma.cross(fs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return sr.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return sr.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,a,o,c){return sr.getInterpolation(t,this.a,this.b,this.c,e,a,o,c)}containsPoint(t){return sr.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return sr.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const a=this.a,o=this.b,c=this.c;let u,d;To.subVectors(o,a),Ao.subVectors(c,a),r0.subVectors(t,a);const f=To.dot(r0),h=Ao.dot(r0);if(f<=0&&h<=0)return e.copy(a);o0.subVectors(t,o);const g=To.dot(o0),m=Ao.dot(o0);if(g>=0&&m<=g)return e.copy(o);const x=f*m-g*h;if(x<=0&&f>=0&&g<=0&&f-g>0)return u=f/(f-g),e.copy(a).addScaledVector(To,u);l0.subVectors(t,c);const M=To.dot(l0),y=Ao.dot(l0);if(y>=0&&M<=y)return e.copy(c);const E=M*h-f*y;if(E<=0&&h>=0&&y<=0)return d=h/(h-y),e.copy(a).addScaledVector(Ao,d);const _=g*y-M*m;if(_<=0&&m-g>=0&&M-y>=0)return Z1.subVectors(c,o),d=(m-g)/(m-g+(M-y)),e.copy(o).addScaledVector(Z1,d);const S=1/(_+E+x);return u=E*S,d=x*S,e.copy(a).addScaledVector(To,u).addScaledVector(Ao,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class uc{constructor(t=new tt(1/0,1/0,1/0),e=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,a=t.length;e<a;e+=3)this.expandByPoint(va.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,a=t.count;e<a;e++)this.expandByPoint(va.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,a=t.length;e<a;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const a=va.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(a),this.max.copy(t).add(a),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const a=t.geometry;if(a!==void 0){const c=a.getAttribute("position");if(e===!0&&c!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let u=0,d=c.count;u<d;u++)t.isMesh===!0?t.getVertexPosition(u,va):va.fromBufferAttribute(c,u),va.applyMatrix4(t.matrixWorld),this.expandByPoint(va);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tu.copy(t.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),Tu.copy(a.boundingBox)),Tu.applyMatrix4(t.matrixWorld),this.union(Tu)}const o=t.children;for(let c=0,u=o.length;c<u;c++)this.expandByObject(o[c],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,va),va.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,a;return t.normal.x>0?(e=t.normal.x*this.min.x,a=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,a=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,a+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,a+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,a+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,a+=t.normal.z*this.min.z),e<=-t.constant&&a>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(kl),Au.subVectors(this.max,kl),Ro.subVectors(t.a,kl),Co.subVectors(t.b,kl),Do.subVectors(t.c,kl),!h0(wS,Ro,Co,Do,Au)))return!1;Ks.subVectors(Co,Ro),Qs.subVectors(Do,Co),Rr.subVectors(Ro,Do);let e=[0,-Ks.z,Ks.y,0,-Qs.z,Qs.y,0,-Rr.z,Rr.y,Ks.z,0,-Ks.x,Qs.z,0,-Qs.x,Rr.z,0,-Rr.x,-Ks.y,Ks.x,0,-Qs.y,Qs.x,0,-Rr.y,Rr.x,0];return h0(e,Ro,Co,Do,Au)?(Ru.crossVectors(Ks,Qs),e=[Ru.x,Ru.y,Ru.z],h0(e,Ro,Co,Do,Au)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,va).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(va).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ds),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ds=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],va=new tt,Tu=new uc,Ro=new tt,Co=new tt,Do=new tt,Ks=new tt,Qs=new tt,Rr=new tt,kl=new tt,Au=new tt,Ru=new tt,Cr=new tt,wS=[1,0,0,0,1,0,0,0,1];function h0(r,t,e,a,o){for(let c=0,u=r.length-3;c<=u;c+=3){Cr.fromArray(r,c);const d=o.x*Math.abs(Cr.x)+o.y*Math.abs(Cr.y)+o.z*Math.abs(Cr.z),f=t.dot(Cr),h=e.dot(Cr),g=a.dot(Cr);if(Math.max(-Math.max(f,h,g),Math.min(f,h,g))>d)return!1}return!0}const Hn=new tt,Cu=new ve;let TS=0;class ln extends Gr{constructor(t,e,a=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:TS++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=a,this.usage=O_,this.updateRanges=[],this.gpuType=ga,this.version=0,this._normalizationScale=t!==void 0?Of(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,a){t*=this.itemSize,a*=e.itemSize;for(let o=0,c=this.itemSize;o<c;o++)this.array[t+o]=e.array[a+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,a=this.count;e<a;e++)Cu.fromBufferAttribute(this,e),Cu.applyMatrix3(t),this.setXY(e,Cu.x,Cu.y);else if(this.itemSize===3)for(let e=0,a=this.count;e<a;e++)Hn.fromBufferAttribute(this,e),Hn.applyMatrix3(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}applyMatrix4(t){for(let e=0,a=this.count;e<a;e++)Hn.fromBufferAttribute(this,e),Hn.applyMatrix4(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(t){for(let e=0,a=this.count;e<a;e++)Hn.fromBufferAttribute(this,e),Hn.applyNormalMatrix(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}transformDirection(t){for(let e=0,a=this.count;e<a;e++)Hn.fromBufferAttribute(this,e),Hn.transformDirection(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let a=this.array[t*this.itemSize+e];return this.normalized&&(a=this._denormalize(a)),a}setComponent(t,e,a){return this.normalized&&(a=this._normalize(a)),this.array[t*this.itemSize+e]=a,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=a,this}setXYZ(t,e,a,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),a=this._normalize(a),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=a,this.array[t+2]=o,this}setXYZW(t,e,a,o,c){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),a=this._normalize(a),o=this._normalize(o),c=this._normalize(c)),this.array[t+0]=e,this.array[t+1]=a,this.array[t+2]=o,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):I_(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):F_(t,this.array)}}class G_ extends ln{constructor(t,e,a){super(new Uint16Array(t),e,a)}}class k_ extends ln{constructor(t,e,a){super(new Uint32Array(t),e,a)}}class Ne extends ln{constructor(t,e,a){super(new Float32Array(t),e,a)}}const AS=new uc,Vl=new tt,d0=new tt;class zf{constructor(t=new tt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const a=this.center;e!==void 0?a.copy(e):AS.setFromPoints(t).getCenter(a);let o=0;for(let c=0,u=t.length;c<u;c++)o=Math.max(o,a.distanceToSquared(t[c]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const a=this.center.distanceToSquared(t);return e.copy(t),a>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vl.subVectors(t,this.center);const e=Vl.lengthSq();if(e>this.radius*this.radius){const a=Math.sqrt(e),o=(a-this.radius)*.5;this.center.addScaledVector(Vl,o/a),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(d0.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vl.copy(t.center).add(d0)),this.expandByPoint(Vl.copy(t.center).sub(d0))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let RS=0;const ea=new He,p0=new Ha,No=new tt,Vi=new uc,ql=new uc,Aa=new tt,Du=new tt,Nu=new tt;class Yn extends Gr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:RS++}),this.uuid=kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(oS(t)?k_:G_)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,a=0){this.groups.push({start:t,count:e,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const a=this.attributes.normal;if(a!==void 0){const c=new ue().getNormalMatrix(t);a.applyNormalMatrix(c),a.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ea.makeRotationFromQuaternion(t),this.applyMatrix4(ea),this}rotateX(t){return ea.makeRotationX(t),this.applyMatrix4(ea),this}rotateY(t){return ea.makeRotationY(t),this.applyMatrix4(ea),this}rotateZ(t){return ea.makeRotationZ(t),this.applyMatrix4(ea),this}translate(t,e,a){return ea.makeTranslation(t,e,a),this.applyMatrix4(ea),this}scale(t,e,a){return ea.makeScale(t,e,a),this.applyMatrix4(ea),this}lookAt(t){return p0.lookAt(t),p0.updateMatrix(),this.applyMatrix4(p0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(No).negate(),this.translate(No.x,No.y,No.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const a=[];for(let o=0,c=t.length;o<c;o++){const u=t[o];a.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Ne(a,3))}else{const a=Math.min(t.length,e.count);for(let o=0;o<a;o++){const c=t[o];e.setXYZ(o,c.x,c.y,c.z||0)}t.length>e.count&&fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new uc);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let a=0,o=e.length;a<o;a++){const c=e[a];Vi.setFromBufferAttribute(c),this.morphTargetsRelative?(Du.addVectors(this.boundingBox.min,Vi.min),Nu.addVectors(this.boundingBox.max,Vi.max),this.boundingBox.expandByPoint(Du),this.boundingBox.expandByPoint(Nu)):(this.boundingBox.expandByPoint(Vi.min),this.boundingBox.expandByPoint(Vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zf);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(t){const a=this.boundingSphere.center;if(Vi.setFromBufferAttribute(t),e)for(let c=0,u=e.length;c<u;c++){const d=e[c];ql.setFromBufferAttribute(d),this.morphTargetsRelative?(Du.addVectors(Vi.min,ql.min),Nu.addVectors(Vi.max,ql.max),Vi.expandByPoint(Du),Vi.expandByPoint(Nu)):(Vi.expandByPoint(ql.min),Vi.expandByPoint(ql.max))}Vi.getCenter(a);let o=0;for(let c=0,u=t.count;c<u;c++)Aa.fromBufferAttribute(t,c),o=Math.max(o,a.distanceToSquared(Aa));if(e)for(let c=0,u=e.length;c<u;c++){const d=e[c],f=this.morphTargetsRelative;for(let h=0,g=d.count;h<g;h++)Aa.fromBufferAttribute(d,h),f&&(No.fromBufferAttribute(t,h),Aa.add(No)),o=Math.max(o,a.distanceToSquared(Aa))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const a=e.position,o=e.normal,c=e.uv;let u=this.getAttribute("tangent");(u===void 0||u.count!==a.count)&&(u=new ln(new Float32Array(4*a.count),4),this.setAttribute("tangent",u));const d=[],f=[],h=new Uint8Array(a.count);for(let P=0;P<a.count;P++)d[P]=new tt,f[P]=new tt;const g=new tt,m=new tt,x=new tt,M=new ve,y=new ve,E=new ve,_=new tt,S=new tt;function A(P,z,F){h[P]=h[z]=h[F]=1,g.fromBufferAttribute(a,P),m.fromBufferAttribute(a,z),x.fromBufferAttribute(a,F),M.fromBufferAttribute(c,P),y.fromBufferAttribute(c,z),E.fromBufferAttribute(c,F),m.sub(g),x.sub(g),y.sub(M),E.sub(M);const X=1/(y.x*E.y-E.x*y.y);isFinite(X)&&(_.copy(m).multiplyScalar(E.y).addScaledVector(x,-y.y).multiplyScalar(X),S.copy(x).multiplyScalar(y.x).addScaledVector(m,-E.x).multiplyScalar(X),d[P].add(_),d[z].add(_),d[F].add(_),f[P].add(S),f[z].add(S),f[F].add(S))}let N=this.groups;N.length===0&&(N=[{start:0,count:t.count}]);for(let P=0,z=N.length;P<z;++P){const F=N[P],X=F.start,V=F.count;for(let it=X,$=Math.min(t.count,X+V);it<$;it+=3)A(t.getX(it+0),t.getX(it+1),t.getX(it+2))}const C=new tt,D=new tt,w=new tt,b=new tt;function R(P){w.fromBufferAttribute(o,P),b.copy(w);const z=d[P];C.copy(z),C.sub(w.multiplyScalar(w.dot(z))).normalize(),C.lengthSq()===0&&(Math.abs(b.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(b,C).normalize()),D.crossVectors(b,z);const X=D.dot(f[P])<0?-1:1;u.setXYZW(P,C.x,C.y,C.z,X)}for(let P=0,z=a.count;P<z;++P)h[P]&&R(P);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let a=this.getAttribute("normal");if(a===void 0||a.count!==e.count)a=new ln(new Float32Array(e.count*3),3),this.setAttribute("normal",a);else for(let x=0,M=a.count;x<M;x++)a.setXYZ(x,0,0,0);const o=new tt,c=new tt,u=new tt,d=new tt,f=new tt,h=new tt,g=new tt,m=new tt;if(t)for(let x=0,M=t.count;x<M;x+=3){const y=t.getX(x+0),E=t.getX(x+1),_=t.getX(x+2);o.fromBufferAttribute(e,y),c.fromBufferAttribute(e,E),u.fromBufferAttribute(e,_),g.subVectors(u,c),m.subVectors(o,c),g.cross(m),d.fromBufferAttribute(a,y),f.fromBufferAttribute(a,E),h.fromBufferAttribute(a,_),d.add(g),f.add(g),h.add(g),a.setXYZ(y,d.x,d.y,d.z),a.setXYZ(E,f.x,f.y,f.z),a.setXYZ(_,h.x,h.y,h.z)}else for(let x=0,M=e.count;x<M;x+=3)o.fromBufferAttribute(e,x+0),c.fromBufferAttribute(e,x+1),u.fromBufferAttribute(e,x+2),g.subVectors(u,c),m.subVectors(o,c),g.cross(m),a.setXYZ(x+0,g.x,g.y,g.z),a.setXYZ(x+1,g.x,g.y,g.z),a.setXYZ(x+2,g.x,g.y,g.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,a=t.count;e<a;e++)Aa.fromBufferAttribute(t,e),Aa.normalize(),t.setXYZ(e,Aa.x,Aa.y,Aa.z)}toNonIndexed(){function t(d,f){const h=d.array,g=d.itemSize,m=d.normalized,x=new h.constructor(f.length*g);let M=0,y=0;for(let E=0,_=f.length;E<_;E++){d.isInterleavedBufferAttribute?M=f[E]*d.data.stride+d.offset:M=f[E]*g;for(let S=0;S<g;S++)x[y++]=h[M++]}return new ln(x,g,m)}if(this.index===null)return fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Yn,a=this.index.array,o=this.attributes;for(const d in o){const f=o[d],h=t(f,a);e.setAttribute(d,h)}const c=this.morphAttributes;for(const d in c){const f=[],h=c[d];for(let g=0,m=h.length;g<m;g++){const x=h[g],M=t(x,a);f.push(M)}e.morphAttributes[d]=f}e.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,f=u.length;d<f;d++){const h=u[d];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const f=this.parameters;for(const h in f)f[h]!==void 0&&(t[h]=f[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const a=this.attributes;for(const f in a){const h=a[f];t.data.attributes[f]=h.toJSON(t.data)}const o={};let c=!1;for(const f in this.morphAttributes){const h=this.morphAttributes[f],g=[];for(let m=0,x=h.length;m<x;m++){const M=h[m];g.push(M.toJSON(t.data))}g.length>0&&(o[f]=g,c=!0)}c&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(t.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere=d.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const a=t.index;a!==null&&this.setIndex(a.clone());const o=t.attributes;for(const h in o){const g=o[h];this.setAttribute(h,g.clone(e))}const c=t.morphAttributes;for(const h in c){const g=[],m=c[h];for(let x=0,M=m.length;x<M;x++)g.push(m[x].clone(e));this.morphAttributes[h]=g}this.morphTargetsRelative=t.morphTargetsRelative;const u=t.groups;for(let h=0,g=u.length;h<g;h++){const m=u[h];this.addGroup(m.start,m.count,m.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const f=t.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class CS{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=O_,this.updateRanges=[],this.version=0,this.uuid=kr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,a){t*=this.stride,a*=e.stride;for(let o=0,c=this.stride;o<c;o++)this.array[t+o]=e.array[a+o];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=K1(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const a=new this.array.constructor(t.arrayBuffers[e]),o=new this.constructor(a,this.stride);return o.setUsage(this.usage),o}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=K1(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const a={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return a.usage=this.usage,a}}function K1(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=kr()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}const gi=new tt;class Bo{constructor(t,e,a,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=a,this.normalized=o,this._normalizationScale=t!==void 0?Of(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,a=this.data.count;e<a;e++)gi.fromBufferAttribute(this,e),gi.applyMatrix4(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}applyNormalMatrix(t){for(let e=0,a=this.count;e<a;e++)gi.fromBufferAttribute(this,e),gi.applyNormalMatrix(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}transformDirection(t){for(let e=0,a=this.count;e<a;e++)gi.fromBufferAttribute(this,e),gi.transformDirection(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}getComponent(t,e){let a=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(a=this._denormalize(a)),a}setComponent(t,e,a){return this.normalized&&(a=this._normalize(a)),this.data.array[t*this.data.stride+this.offset+e]=a,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),a=this._normalize(a)),this.data.array[t+0]=e,this.data.array[t+1]=a,this}setXYZ(t,e,a,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),a=this._normalize(a),o=this._normalize(o)),this.data.array[t+0]=e,this.data.array[t+1]=a,this.data.array[t+2]=o,this}setXYZW(t,e,a,o,c){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),a=this._normalize(a),o=this._normalize(o),c=this._normalize(c)),this.data.array[t+0]=e,this.data.array[t+1]=a,this.data.array[t+2]=o,this.data.array[t+3]=c,this}clone(t){if(t===void 0){wf("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let a=0;a<this.count;a++){const o=a*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)e.push(this.data.array[o+c])}return new ln(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Bo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){wf("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let a=0;a<this.count;a++){const o=a*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)e.push(this.data.array[o+c])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):I_(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):F_(t,this.data.array)}}const m0=new tt,DS=new tt,NS=new ue;class er{constructor(t=new tt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,a,o){return this.normal.set(t,e,a),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,a){const o=m0.subVectors(a,e).cross(DS.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,a=!0){const o=t.delta(m0),c=this.normal.dot(o);if(c===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const u=-(t.start.dot(this.normal)+this.constant)/c;return a===!0&&(u<0||u>1)?null:e.copy(t.start).addScaledVector(o,u)}intersectsLine(t){const e=this.distanceToPoint(t.start),a=this.distanceToPoint(t.end);return e<0&&a>0||a<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const a=e||NS.getNormalMatrix(t),o=this.coplanarPoint(m0).applyMatrix4(t),c=this.normal.applyMatrix3(a).normalize();return this.constant=-o.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let LS=0;class fc extends Gr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:LS++}),this.uuid=kr(),this.name="",this.type="Material",this.blending=ec,this.side=Ir,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=m_,this.blendDst=v_,this.blendEquation=Io,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=sc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yd,this.stencilZFail=Yd,this.stencilZPass=Yd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const a=t[e];if(a===void 0){fe(`Material: parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){fe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(a):o&&o.isVector2&&a&&a.isVector2||o&&o.isEuler&&a&&a.isEuler||o&&o.isVector3&&a&&a.isVector3?o.copy(a):this[e]=a}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,a.blending=this.blending,a.side=this.side,a.shadowSide=this.shadowSide,a.vertexColors=this.vertexColors,a.opacity=this.opacity,a.transparent=this.transparent,a.blendSrc=this.blendSrc,a.blendDst=this.blendDst,a.blendEquation=this.blendEquation,a.blendSrcAlpha=this.blendSrcAlpha,a.blendDstAlpha=this.blendDstAlpha,a.blendEquationAlpha=this.blendEquationAlpha,a.blendColor=this.blendColor.getHex(),a.blendAlpha=this.blendAlpha,a.depthFunc=this.depthFunc,a.depthTest=this.depthTest,a.depthWrite=this.depthWrite,a.colorWrite=this.colorWrite,a.clipIntersection=this.clipIntersection,a.clipShadows=this.clipShadows,a.stencilWriteMask=this.stencilWriteMask,a.stencilFunc=this.stencilFunc,a.stencilRef=this.stencilRef,a.stencilFuncMask=this.stencilFuncMask,a.stencilFail=this.stencilFail,a.stencilZFail=this.stencilZFail,a.stencilZPass=this.stencilZPass,a.stencilWrite=this.stencilWrite,a.polygonOffset=this.polygonOffset,a.polygonOffsetFactor=this.polygonOffsetFactor,a.polygonOffsetUnits=this.polygonOffsetUnits,a.dithering=this.dithering,a.alphaTest=this.alphaTest,a.alphaHash=this.alphaHash,a.alphaToCoverage=this.alphaToCoverage,a.premultipliedAlpha=this.premultipliedAlpha,a.forceSinglePass=this.forceSinglePass,a.allowOverride=this.allowOverride,a.visible=this.visible,a.toneMapped=this.toneMapped,a.name=this.name,this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(a.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(a.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(a.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(a.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(a.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(a.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(t).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(t).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(t).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(t).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(t).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(a.clippingPlanes=this.clippingPlanes.map(c=>c.toJSON())),this.rotation!==void 0&&(a.rotation=this.rotation),this.depthPacking!==void 0&&(a.depthPacking=this.depthPacking),this.linewidth!==void 0&&(a.linewidth=this.linewidth),this.linecap!==void 0&&(a.linecap=this.linecap),this.linejoin!==void 0&&(a.linejoin=this.linejoin),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.wireframe!==void 0&&(a.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(a.flatShading=this.flatShading),this.fog!==void 0&&(a.fog=this.fog),Object.keys(this.userData).length>0&&(a.userData=this.userData);function o(c){const u=[];for(const d in c){const f=c[d];delete f.metadata,u.push(f)}return u}if(e){const c=o(t.textures),u=o(t.images);c.length>0&&(a.textures=c),u.length>0&&(a.images=u)}return a}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new je().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(a=>new er().fromJSON(a))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let a=t.normalScale;Array.isArray(a)===!1&&(a=[a,a]),this.normalScale=new ve().fromArray(a)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let a=null;if(e!==null){const o=e.length;a=new Array(o);for(let c=0;c!==o;++c)a[c]=e[c].clone()}return this.clippingPlanes=a,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const ps=new tt,v0=new tt,Lu=new tt,Uu=new tt;class Lp{constructor(t=new tt,e=new tt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ps)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const a=e.dot(this.direction);return a<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ps.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ps.copy(this.origin).addScaledVector(this.direction,e),ps.distanceToSquared(t))}distanceSqToSegment(t,e,a,o){v0.copy(t).add(e).multiplyScalar(.5),Lu.copy(e).sub(t).normalize(),Uu.copy(this.origin).sub(v0);const c=t.distanceTo(e)*.5,u=-this.direction.dot(Lu),d=Uu.dot(this.direction),f=-Uu.dot(Lu),h=Uu.lengthSq(),g=Math.abs(1-u*u);let m,x,M,y;if(g>0)if(m=u*f-d,x=u*d-f,y=c*g,m>=0)if(x>=-y)if(x<=y){const E=1/g;m*=E,x*=E,M=m*(m+u*x+2*d)+x*(u*m+x+2*f)+h}else x=c,m=Math.max(0,-(u*x+d)),M=-m*m+x*(x+2*f)+h;else x=-c,m=Math.max(0,-(u*x+d)),M=-m*m+x*(x+2*f)+h;else x<=-y?(m=Math.max(0,-(-u*c+d)),x=m>0?-c:Math.min(Math.max(-c,-f),c),M=-m*m+x*(x+2*f)+h):x<=y?(m=0,x=Math.min(Math.max(-c,-f),c),M=x*(x+2*f)+h):(m=Math.max(0,-(u*c+d)),x=m>0?c:Math.min(Math.max(-c,-f),c),M=-m*m+x*(x+2*f)+h);else x=u>0?-c:c,m=Math.max(0,-(u*x+d)),M=-m*m+x*(x+2*f)+h;return a&&a.copy(this.origin).addScaledVector(this.direction,m),o&&o.copy(v0).addScaledVector(Lu,x),M}intersectSphere(t,e){if(t.radius<0)return null;ps.subVectors(t.center,this.origin);const a=ps.dot(this.direction),o=ps.dot(ps)-a*a,c=t.radius*t.radius;if(o>c)return null;const u=Math.sqrt(c-o),d=a-u,f=a+u;return f<0?null:d<0?this.at(f,e):this.at(d,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const a=-(this.origin.dot(t.normal)+t.constant)/e;return a>=0?a:null}intersectPlane(t,e){const a=this.distanceToPlane(t);return a===null?null:this.at(a,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let a,o,c,u,d,f;const h=1/this.direction.x,g=1/this.direction.y,m=1/this.direction.z,x=this.origin;return h>=0?(a=(t.min.x-x.x)*h,o=(t.max.x-x.x)*h):(a=(t.max.x-x.x)*h,o=(t.min.x-x.x)*h),g>=0?(c=(t.min.y-x.y)*g,u=(t.max.y-x.y)*g):(c=(t.max.y-x.y)*g,u=(t.min.y-x.y)*g),a>u||c>o||((c>a||isNaN(a))&&(a=c),(u<o||isNaN(o))&&(o=u),m>=0?(d=(t.min.z-x.z)*m,f=(t.max.z-x.z)*m):(d=(t.max.z-x.z)*m,f=(t.min.z-x.z)*m),a>f||d>o)||((d>a||a!==a)&&(a=d),(f<o||o!==o)&&(o=f),o<0)?null:this.at(a>=0?a:o,e)}intersectsBox(t){return this.intersectBox(t,ps)!==null}intersectTriangle(t,e,a,o,c){const u=this.origin,d=this.direction,f=d.x,h=d.y,g=d.z,m=t.x-u.x,x=t.y-u.y,M=t.z-u.z,y=e.x-u.x,E=e.y-u.y,_=e.z-u.z,S=a.x-u.x,A=a.y-u.y,N=a.z-u.z,C=Math.abs(f),D=Math.abs(h),w=Math.abs(g);let b,R,P,z,F,X,V,it,$,G,k,Q;if(C>=D&&C>=w?(P=f,X=m,$=y,Q=S,f>=0?(b=h,R=g,z=x,F=M,V=E,it=_,G=A,k=N):(b=g,R=h,z=M,F=x,V=_,it=E,G=N,k=A)):D>=w?(P=h,X=x,$=E,Q=A,h>=0?(b=g,R=f,z=M,F=m,V=_,it=y,G=N,k=S):(b=f,R=g,z=m,F=M,V=y,it=_,G=S,k=N)):(P=g,X=M,$=_,Q=N,g>=0?(b=f,R=h,z=m,F=x,V=y,it=E,G=S,k=A):(b=h,R=f,z=x,F=m,V=E,it=y,G=A,k=S)),P===0)return null;const et=b/P,st=R/P,I=1/P,W=z-et*X,lt=F-st*X,j=V-et*$,ft=it-st*$,yt=G-et*Q,ht=k-st*Q,dt=yt*ft-ht*j,Tt=W*ht-lt*yt,Qt=j*lt-ft*W;if(o){if(dt<0||Tt<0||Qt<0)return null}else if((dt<0||Tt<0||Qt<0)&&(dt>0||Tt>0||Qt>0))return null;const Gt=dt+Tt+Qt;if(Gt===0)return null;const le=I*(dt*X+Tt*$+Qt*Q);return(Gt>0?le<0:le>0)?null:this.at(le/Gt,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class US extends fc{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Es,this.combine=g_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Q1=new He,Dr=new Lp,Pu=new zf,J1=new tt,Ou=new tt,zu=new tt,Iu=new tt,$1=new tt,tx=new tt,ex=new tt,Fu=new ve,Bu=new ve,Hu=new ve,g0=new rn,Gu=new rn,nx=new tt,ku=new tt;class te extends Ha{constructor(t=new Yn,e=new US){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,a=Object.keys(e);if(a.length>0){const o=e[a[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=o.length;c<u;c++){const d=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,a){const o=this.geometry,c=o.attributes[t],u=o.morphAttributes[t],d=o.morphTargetsRelative;a.fromBufferAttribute(c,e);const f=this.morphTargetInfluences;if(u&&f){Gu.setScalar(0);for(let h=0,g=u.length;h<g;h++){const m=f[h];m!==0&&(g0.fromBufferAttribute(u[h],e),d?Gu.addScaledVector(g0,m):Gu.addScaledVector(g0.sub(a),m))}a.add(Gu)}return a}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const a=this.geometry,o=this.material,c=this.matrixWorld;o!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),Pu.copy(a.boundingSphere),Pu.applyMatrix4(c),Dr.copy(t.ray).recast(t.near),!(Pu.containsPoint(Dr.origin)===!1&&(Dr.intersectSphere(Pu,J1)===null||Dr.origin.distanceToSquared(J1)>(t.far-t.near)**2))&&(Q1.copy(c).invert(),Dr.copy(t.ray).applyMatrix4(Q1),!(a.boundingBox!==null&&Dr.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(t,e,Dr)))}_computeIntersections(t,e,a){let o;const c=this.geometry,u=this.material,d=c.index,f=c.attributes.position,h=c.attributes.uv,g=c.attributes.uv1,m=c.attributes.normal,x=c.groups,M=c.drawRange;if(d!==null)if(Array.isArray(u))for(let y=0,E=x.length;y<E;y++){const _=x[y],S=u[_.materialIndex],A=Math.max(_.start,M.start),N=Math.min(d.count,Math.min(_.start+_.count,M.start+M.count));for(let C=A,D=N;C<D;C+=3){const w=d.getX(C),b=d.getX(C+1),R=d.getX(C+2);o=Vu(this,S,t,a,h,g,m,w,b,R),o&&(o.faceIndex=Math.floor(C/3),o.face.materialIndex=_.materialIndex,e.push(o))}}else{const y=Math.max(0,M.start),E=Math.min(d.count,M.start+M.count);for(let _=y,S=E;_<S;_+=3){const A=d.getX(_),N=d.getX(_+1),C=d.getX(_+2);o=Vu(this,u,t,a,h,g,m,A,N,C),o&&(o.faceIndex=Math.floor(_/3),e.push(o))}}else if(f!==void 0)if(Array.isArray(u))for(let y=0,E=x.length;y<E;y++){const _=x[y],S=u[_.materialIndex],A=Math.max(_.start,M.start),N=Math.min(f.count,Math.min(_.start+_.count,M.start+M.count));for(let C=A,D=N;C<D;C+=3){const w=C,b=C+1,R=C+2;o=Vu(this,S,t,a,h,g,m,w,b,R),o&&(o.faceIndex=Math.floor(C/3),o.face.materialIndex=_.materialIndex,e.push(o))}}else{const y=Math.max(0,M.start),E=Math.min(f.count,M.start+M.count);for(let _=y,S=E;_<S;_+=3){const A=_,N=_+1,C=_+2;o=Vu(this,u,t,a,h,g,m,A,N,C),o&&(o.faceIndex=Math.floor(_/3),e.push(o))}}}}function PS(r,t,e,a,o,c,u,d){let f;if(t.side===Mi?f=a.intersectTriangle(u,c,o,!0,d):f=a.intersectTriangle(o,c,u,t.side===Ir,d),f===null)return null;ku.copy(d),ku.applyMatrix4(r.matrixWorld);const h=e.ray.origin.distanceTo(ku);return h<e.near||h>e.far?null:{distance:h,point:ku.clone(),object:r}}function Vu(r,t,e,a,o,c,u,d,f,h){r.getVertexAttribute("position",d,Ou),r.getVertexAttribute("position",f,zu),r.getVertexAttribute("position",h,Iu);const g=PS(r,t,e,a,Ou,zu,Iu,nx);if(g){const m=new tt;sr.getBarycoord(nx,Ou,zu,Iu,m),o&&(r.getVertexAttribute("uv",d,Fu),r.getVertexAttribute("uv",f,Bu),r.getVertexAttribute("uv",h,Hu),g.uv=new ve().addScaledVector(Fu,m.x).addScaledVector(Bu,m.y).addScaledVector(Hu,m.z)),c&&(r.getVertexAttribute("uv1",d,Fu),r.getVertexAttribute("uv1",f,Bu),r.getVertexAttribute("uv1",h,Hu),g.uv1=new ve().addScaledVector(Fu,m.x).addScaledVector(Bu,m.y).addScaledVector(Hu,m.z)),u&&(r.getVertexAttribute("normal",d,$1),r.getVertexAttribute("normal",f,tx),r.getVertexAttribute("normal",h,ex),g.normal=new tt().addScaledVector($1,m.x).addScaledVector(tx,m.y).addScaledVector(ex,m.z),g.normal.dot(a.direction)>0&&g.normal.multiplyScalar(-1));const x={a:d,b:f,c:h,normal:new tt,materialIndex:0};sr.getNormal(Ou,zu,Iu,x.normal),g.face=x,g.barycoord=m}return g}class hc extends mi{constructor(t=null,e=1,a=1,o,c,u,d,f,h=hn,g=hn,m,x){super(null,u,d,f,h,g,o,c,m,x),this.isDataTexture=!0,this.image={data:t,width:e,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Br extends ln{constructor(t,e,a,o=1){super(t,e,a),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Nr=new zf,OS=new ve(.5,.5),qu=new tt;class Tf{constructor(t=new er,e=new er,a=new er,o=new er,c=new er,u=new er){this.planes=[t,e,a,o,c,u]}set(t,e,a,o,c,u){const d=this.planes;return d[0].copy(t),d[1].copy(e),d[2].copy(a),d[3].copy(o),d[4].copy(c),d[5].copy(u),this}copy(t){const e=this.planes;for(let a=0;a<6;a++)e[a].copy(t.planes[a]);return this}setFromProjectionMatrix(t,e=xa,a=!1){const o=this.planes,c=t.elements,u=c[0],d=c[1],f=c[2],h=c[3],g=c[4],m=c[5],x=c[6],M=c[7],y=c[8],E=c[9],_=c[10],S=c[11],A=c[12],N=c[13],C=c[14],D=c[15];if(o[0].setComponents(h-u,M-g,S-y,D-A).normalize(),o[1].setComponents(h+u,M+g,S+y,D+A).normalize(),o[2].setComponents(h+d,M+m,S+E,D+N).normalize(),o[3].setComponents(h-d,M-m,S-E,D-N).normalize(),a)o[4].setComponents(f,x,_,C).normalize(),o[5].setComponents(h-f,M-x,S-_,D-C).normalize();else if(o[4].setComponents(h-f,M-x,S-_,D-C).normalize(),e===xa)o[5].setComponents(h+f,M+x,S+_,D+C).normalize();else if(e===bf)o[5].setComponents(f,x,_,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Nr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Nr)}intersectsSprite(t){Nr.center.set(0,0,0);const e=OS.distanceTo(t.center);return Nr.radius=.7071067811865476+e,Nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Nr)}intersectsSphere(t){const e=this.planes,a=t.center,o=-t.radius;for(let c=0;c<6;c++)if(e[c].distanceToPoint(a)<o)return!1;return!0}intersectsBox(t){const e=this.planes;for(let a=0;a<6;a++){const o=e[a];if(qu.x=o.normal.x>0?t.max.x:t.min.x,qu.y=o.normal.y>0?t.max.y:t.min.y,qu.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(qu)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let a=0;a<6;a++)if(e[a].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ix=new He;class Up{constructor(){this.coordinateSystem=xa,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,a=this._frustums;for(let o=0;o<e.length;o++){const c=e[o];ix.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),a[o]===void 0&&(a[o]=new Tf),a[o].setFromProjectionMatrix(ix,c.coordinateSystem,c.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let a=0;a<this._count;a++)if(e[a].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let a=0;a<this._count;a++)if(e[a].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let a=0;a<this._count;a++)if(e[a].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let a=0;a<this._count;a++)if(e[a].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let a=0;a<this._count;a++)if(e[a].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,a=t._frustums;for(let o=0;o<t._count;o++)e[o]===void 0&&(e[o]=new Tf),e[o].copy(a[o]);return this._count=t._count,this}clone(){return new Up().copy(this)}}class zS extends fc{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Af=new tt,Rf=new tt,ax=new He,Wl=new Lp,Wu=new zf,x0=new tt,sx=new tt;class IS extends Ha{constructor(t=new Yn,e=new zS){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,a=[0];for(let o=1,c=e.count;o<c;o++)Af.fromBufferAttribute(e,o-1),Rf.fromBufferAttribute(e,o),a[o]=a[o-1],a[o]+=Af.distanceTo(Rf);t.setAttribute("lineDistance",new Ne(a,1))}else fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const a=this.geometry,o=this.matrixWorld,c=t.params.Line.threshold,u=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),Wu.copy(a.boundingSphere),Wu.applyMatrix4(o),Wu.radius+=c,t.ray.intersectsSphere(Wu)===!1)return;ax.copy(o).invert(),Wl.copy(t.ray).applyMatrix4(ax);const d=c/o.getMaxScaleOnAxis(),f=d*d,h=this.isLineSegments?2:1,g=a.index,x=a.attributes.position;if(g!==null){const M=Math.max(0,u.start),y=Math.min(g.count,u.start+u.count);for(let E=M,_=y-1;E<_;E+=h){const S=g.getX(E),A=g.getX(E+1),N=Xu(this,t,Wl,f,S,A,E);N&&e.push(N)}if(this.isLineLoop){const E=g.getX(y-1),_=g.getX(M),S=Xu(this,t,Wl,f,E,_,y-1);S&&e.push(S)}}else{const M=Math.max(0,u.start),y=Math.min(x.count,u.start+u.count);for(let E=M,_=y-1;E<_;E+=h){const S=Xu(this,t,Wl,f,E,E+1,E);S&&e.push(S)}if(this.isLineLoop){const E=Xu(this,t,Wl,f,y-1,M,y-1);E&&e.push(E)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,a=Object.keys(e);if(a.length>0){const o=e[a[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=o.length;c<u;c++){const d=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function Xu(r,t,e,a,o,c,u){const d=r.geometry.attributes.position;if(Af.fromBufferAttribute(d,o),Rf.fromBufferAttribute(d,c),e.distanceSqToSegment(Af,Rf,x0,sx)>a)return;x0.applyMatrix4(r.matrixWorld);const h=t.ray.origin.distanceTo(x0);if(!(h<t.near||h>t.far))return{distance:h,point:sx.clone().applyMatrix4(r.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:r}}const rx=new tt,ox=new tt;class FS extends IS{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,a=[];for(let o=0,c=e.count;o<c;o+=2)rx.fromBufferAttribute(e,o),ox.fromBufferAttribute(e,o+1),a[o]=o===0?0:a[o-1],a[o+1]=a[o]+rx.distanceTo(ox);t.setAttribute("lineDistance",new Ne(a,1))}else fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class V_ extends mi{constructor(t=[],e=rr,a,o,c,u,d,f,h,g){super(t,e,a,o,c,u,d,f,h,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class q_ extends mi{constructor(t,e,a,o,c,u,d,f,h){super(t,e,a,o,c,u,d,f,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class lr extends mi{constructor(t,e,a=Ba,o,c,u,d=hn,f=hn,h,g=bs,m=1){if(g!==bs&&g!==gs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:t,height:e,depth:m};super(x,o,c,u,d,f,g,a,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cp(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class W_ extends lr{constructor(t,e=Ba,a=rr,o,c,u=hn,d=hn,f,h=bs){const g={width:t,height:t,depth:1},m=[g,g,g,g,g,g];super(t,t,e,a,o,c,u,d,f,h),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class X_ extends mi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Wo extends Yn{constructor(t=1,e=1,a=1,o=1,c=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:a,widthSegments:o,heightSegments:c,depthSegments:u};const d=this;o=Math.floor(o),c=Math.floor(c),u=Math.floor(u);const f=[],h=[],g=[],m=[];let x=0,M=0;y("z","y","x",-1,-1,a,e,t,u,c,0),y("z","y","x",1,-1,a,e,-t,u,c,1),y("x","z","y",1,1,t,a,e,o,u,2),y("x","z","y",1,-1,t,a,-e,o,u,3),y("x","y","z",1,-1,t,e,a,o,c,4),y("x","y","z",-1,-1,t,e,-a,o,c,5),this.setIndex(f),this.setAttribute("position",new Ne(h,3)),this.setAttribute("normal",new Ne(g,3)),this.setAttribute("uv",new Ne(m,2));function y(E,_,S,A,N,C,D,w,b,R,P){const z=C/b,F=D/R,X=C/2,V=D/2,it=w/2,$=b+1,G=R+1;let k=0,Q=0;const et=new tt;for(let st=0;st<G;st++){const I=st*F-V;for(let W=0;W<$;W++){const lt=W*z-X;et[E]=lt*A,et[_]=I*N,et[S]=it,h.push(et.x,et.y,et.z),et[E]=0,et[_]=0,et[S]=w>0?1:-1,g.push(et.x,et.y,et.z),m.push(W/b),m.push(1-st/R),k+=1}}for(let st=0;st<R;st++)for(let I=0;I<b;I++){const W=x+I+$*st,lt=x+I+$*(st+1),j=x+(I+1)+$*(st+1),ft=x+(I+1)+$*st;f.push(W,lt,ft),f.push(lt,j,ft),Q+=6}d.addGroup(M,Q,P),M+=Q,x+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wo(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Hr extends Yn{constructor(t=1,e=1,a=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:a,heightSegments:o};const c=t/2,u=e/2,d=Math.floor(a),f=Math.floor(o),h=d+1,g=f+1,m=t/d,x=e/f,M=[],y=[],E=[],_=[];for(let S=0;S<g;S++){const A=S*x-u;for(let N=0;N<h;N++){const C=N*m-c;y.push(C,-A,0),E.push(0,0,1),_.push(N/d),_.push(1-S/f)}}for(let S=0;S<f;S++)for(let A=0;A<d;A++){const N=A+h*S,C=A+h*(S+1),D=A+1+h*(S+1),w=A+1+h*S;M.push(N,C,w),M.push(C,D,w)}this.setIndex(M),this.setAttribute("position",new Ne(y,3)),this.setAttribute("normal",new Ne(E,3)),this.setAttribute("uv",new Ne(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hr(t.width,t.height,t.widthSegments,t.heightSegments)}}function qo(r){const t={};for(const e in r){t[e]={};for(const a in r[e]){const o=r[e][a];if(lx(o))o.isRenderTargetTexture?(fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][a]=null):t[e][a]=o.clone();else if(Array.isArray(o))if(lx(o[0])){const c=[];for(let u=0,d=o.length;u<d;u++)c[u]=o[u].clone();t[e][a]=c}else t[e][a]=o.slice();else t[e][a]=o}}return t}function xi(r){const t={};for(let e=0;e<r.length;e++){const a=qo(r[e]);for(const o in a)t[o]=a[o]}return t}function lx(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function BS(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Y_(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}const HS={clone:qo,merge:xi};var GS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yi extends fc{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=GS,this.fragmentShader=kS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qo(t.uniforms),this.uniformsGroups=BS(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?e.uniforms[o]={type:"t",value:u.toJSON(t).uuid}:u&&u.isColor?e.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?e.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?e.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?e.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?e.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?e.uniforms[o]={type:"m4",value:u.toArray()}:e.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const a={};for(const o in this.extensions)this.extensions[o]===!0&&(a[o]=!0);return Object.keys(a).length>0&&(e.extensions=a),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const a in t.uniforms){const o=t.uniforms[a];switch(this.uniforms[a]={},o.type){case"t":this.uniforms[a].value=e[o.value]||null;break;case"c":this.uniforms[a].value=new je().setHex(o.value);break;case"v2":this.uniforms[a].value=new ve().fromArray(o.value);break;case"v3":this.uniforms[a].value=new tt().fromArray(o.value);break;case"v4":this.uniforms[a].value=new rn().fromArray(o.value);break;case"m3":this.uniforms[a].value=new ue().fromArray(o.value);break;case"m4":this.uniforms[a].value=new He().fromArray(o.value);break;default:this.uniforms[a].value=o.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const a in t.extensions)this.extensions[a]=t.extensions[a];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class VS extends yi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class qS extends fc{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$y,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class WS extends fc{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Yu=new tt,ju=new Vr,Ra=new tt;class j_ extends Ha{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=xa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Yu,ju,Ra),Ra.x===1&&Ra.y===1&&Ra.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yu,ju,Ra.set(1,1,1)).invert()}updateWorldMatrix(t,e,a=!1){const o=super.updateWorldMatrix(t,e,a);return this.matrixWorld.decompose(Yu,ju,Ra),Ra.x===1&&Ra.y===1&&Ra.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yu,ju,Ra.set(1,1,1)).invert(),o}clone(){return new this.constructor().copy(this)}}const Js=new tt,cx=new ve,ux=new ve;class Pi extends j_{constructor(t=50,e=1,a=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=a,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=pp*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(jd*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pp*2*Math.atan(Math.tan(jd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,a){Js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Js.x,Js.y).multiplyScalar(-t/Js.z),Js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(Js.x,Js.y).multiplyScalar(-t/Js.z)}getViewSize(t,e){return this.getViewBounds(t,cx,ux),e.subVectors(ux,cx)}setViewOffset(t,e,a,o,c,u){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=a,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(jd*.5*this.fov)/this.zoom,a=2*e,o=this.aspect*a,c=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const f=u.fullWidth,h=u.fullHeight;c+=u.offsetX*o/f,e-=u.offsetY*a/h,o*=u.width/f,a*=u.height/h}const d=this.filmOffset;d!==0&&(c+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+o,e,e-a,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Z_ extends j_{constructor(t=-1,e=1,a=1,o=-1,c=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=a,this.bottom=o,this.near=c,this.far=u,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,a,o,c,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=a,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let c=a-t,u=a+t,d=o+e,f=o-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=h*this.view.offsetX,u=c+h*this.view.width,d-=g*this.view.offsetY,f=d-g*this.view.height}this.projectionMatrix.makeOrthographic(c,u,d,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class vp extends Yn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class XS extends CS{constructor(t,e,a=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=a}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}const Lo=-90,Uo=1;class Pp extends Ha{constructor(t,e,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Pi(Lo,Uo,t,e);o.layers=this.layers,this.add(o);const c=new Pi(Lo,Uo,t,e);c.layers=this.layers,this.add(c);const u=new Pi(Lo,Uo,t,e);u.layers=this.layers,this.add(u);const d=new Pi(Lo,Uo,t,e);d.layers=this.layers,this.add(d);const f=new Pi(Lo,Uo,t,e);f.layers=this.layers,this.add(f);const h=new Pi(Lo,Uo,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[a,o,c,u,d,f]=e;for(const h of e)this.remove(h);if(t===xa)a.up.set(0,1,0),a.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(t===bf)a.up.set(0,-1,0),a.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:a,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,u,d,f,h,g]=this.children,m=t.getRenderTarget(),x=t.getActiveCubeFace(),M=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;const E=a.texture.mipmapsAutoUpdate;a.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(a,0,o),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(a,1,o),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(a,2,o),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(a,3,o),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(a,4,o),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),a.texture.mipmapsAutoUpdate=E,t.setRenderTarget(a,5,o),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,g),t.setRenderTarget(m,x,M),t.xr.enabled=y,a.texture.needsPMREMUpdate=!0}}class YS extends Pi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const fx=new He;class jS{constructor(t,e,a=0,o=1/0){this.ray=new Lp(t,e),this.near=a,this.far=o,this.camera=null,this.layers=new Dp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):qe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return fx.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fx),this}intersectObject(t,e=!0,a=[]){return gp(t,this,a,e),a.sort(hx),a}intersectObjects(t,e=!0,a=[]){for(let o=0,c=t.length;o<c;o++)gp(t[o],this,a,e);return a.sort(hx),a}}function hx(r,t){return r.distance-t.distance}function gp(r,t,e,a){let o=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(o=!1),o===!0&&a===!0){const c=r.children;for(let u=0,d=c.length;u<d;u++)gp(c[u],t,e,!0)}}function dx(r,t,e,a){const o=ZS(a);switch(e){case D_:return r*t;case L_:return r*t/o.components*o.byteLength;case wp:return r*t/o.components*o.byteLength;case or:return r*t*2/o.components*o.byteLength;case Tp:return r*t*2/o.components*o.byteLength;case N_:return r*t*3/o.components*o.byteLength;case sa:return r*t*4/o.components*o.byteLength;case Ap:return r*t*4/o.components*o.byteLength;case ff:case hf:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case df:case pf:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case B0:case G0:return Math.max(r,16)*Math.max(t,8)/4;case F0:case H0:return Math.max(r,8)*Math.max(t,8)/2;case k0:case V0:case W0:case X0:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case q0:case Mf:case Y0:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case j0:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Z0:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case K0:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Q0:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case J0:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case $0:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case tp:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case ep:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case np:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case ip:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case ap:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case sp:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case rp:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case op:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case lp:case cp:case up:return Math.ceil(r/4)*Math.ceil(t/4)*16;case fp:case hp:return Math.ceil(r/4)*Math.ceil(t/4)*8;case yf:case dp:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ZS(r){switch(r){case pi:case T_:return{byteLength:1,components:1};case oc:case A_:case Ma:return{byteLength:2,components:1};case bp:case Ep:return{byteLength:2,components:4};case Ba:case Sp:case ga:return{byteLength:4,components:1};case R_:case C_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yp}}));typeof window<"u"&&(window.__THREE__?fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yp);function K_(){let r=null,t=!1,e=null,a=null;function o(c,u){a=r.requestAnimationFrame(o),e(c,u)}return{start:function(){t!==!0&&e!==null&&r!==null&&(a=r.requestAnimationFrame(o),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(a),t=!1},setAnimationLoop:function(c){e=c},setContext:function(c){r=c}}}function KS(r){const t=new WeakMap;function e(f,h){const g=f.array,m=f.usage,x=g.byteLength,M=r.createBuffer();r.bindBuffer(h,M),r.bufferData(h,g,m),f.onUploadCallback();let y;if(g instanceof Float32Array)y=r.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)y=r.HALF_FLOAT;else if(g instanceof Uint16Array)y=r.UNSIGNED_SHORT;else if(g instanceof Int16Array)y=r.SHORT;else if(g instanceof Uint32Array)y=r.UNSIGNED_INT;else if(g instanceof Int32Array)y=r.INT;else if(g instanceof Int8Array)y=r.BYTE;else if(g instanceof Uint8Array)y=r.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)y=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:M,type:y,bytesPerElement:g.BYTES_PER_ELEMENT,version:f.version,size:x}}function a(f,h,g){const m=h.array,x=h.updateRanges;if(r.bindBuffer(g,f),x.length===0)r.bufferSubData(g,0,m);else{x.sort(o);let M=0;for(let y=1;y<x.length;y++){const E=x[M],_=x[y];_.start<=E.start+E.count+1?E.count=Math.max(E.count,_.start+_.count-E.start):(++M,x[M]=_)}x.length=M+1;for(let y=0,E=x.length;y<E;y++){const _=x[y];r.bufferSubData(g,_.start*m.BYTES_PER_ELEMENT,m,_.start,_.count)}h.clearUpdateRanges()}h.onUploadCallback()}function o(f,h){return f.start-h.start}function c(f){return f.isInterleavedBufferAttribute&&(f=f.data),t.get(f)}function u(f){f.isInterleavedBufferAttribute&&(f=f.data);const h=t.get(f);h&&(r.deleteBuffer(h.buffer),t.delete(f))}function d(f,h){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const m=t.get(f);(!m||m.version<f.version)&&t.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const g=t.get(f);if(g===void 0)t.set(f,e(f,h));else if(g.version<f.version){if(g.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(g.buffer,f,h),g.version=f.version}}return{get:c,remove:u,update:d}}var QS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,JS=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,$S=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i3=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,a3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s3=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,r3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c3=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,u3=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,f3=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,h3=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,d3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,v3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,g3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,x3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,M3=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,y3=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,S3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T3="gl_FragColor = linearToOutputTexel( gl_FragColor );",A3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,C3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,D3=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,N3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,U3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,P3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I3=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,F3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,B3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H3=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,G3=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,k3=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,V3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q3=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X3=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y3=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,j3=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Z3=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,K3=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Q3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J3=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,$3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ib=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ab=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,rb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ob=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ub=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,db=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,mb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,vb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_b=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Mb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Eb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Tb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ab=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Db=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ub=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Pb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ob=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,zb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ib=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Fb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Hb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,qb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Xb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Yb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Zb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Kb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$b=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,iE=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,aE=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,sE=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,rE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lE=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cE=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,uE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,fE=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hE=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dE=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pE=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,mE=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vE=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,gE=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,xE=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_E=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ME=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,yE=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,SE=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bE=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,EE=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,wE=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,TE=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,AE=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,RE=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,CE=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Me={alphahash_fragment:QS,alphahash_pars_fragment:JS,alphamap_fragment:$S,alphamap_pars_fragment:t3,alphatest_fragment:e3,alphatest_pars_fragment:n3,aomap_fragment:i3,aomap_pars_fragment:a3,batching_pars_vertex:s3,batching_vertex:r3,begin_vertex:o3,beginnormal_vertex:l3,bsdfs:c3,iridescence_fragment:u3,bumpmap_pars_fragment:f3,clipping_planes_fragment:h3,clipping_planes_pars_fragment:d3,clipping_planes_pars_vertex:p3,clipping_planes_vertex:m3,color_fragment:v3,color_pars_fragment:g3,color_pars_vertex:x3,color_vertex:_3,common:M3,defaultnormal_vertex:y3,displacementmap_pars_vertex:S3,displacementmap_vertex:b3,emissivemap_fragment:E3,emissivemap_pars_fragment:w3,colorspace_fragment:T3,colorspace_pars_fragment:A3,envmap_fragment:R3,envmap_common_pars_fragment:C3,envmap_pars_fragment:D3,envmap_pars_vertex:N3,envmap_physical_pars_fragment:k3,envmap_vertex:L3,fog_vertex:U3,fog_pars_vertex:P3,fog_fragment:O3,fog_pars_fragment:z3,gradientmap_pars_fragment:I3,lightmap_pars_fragment:F3,lights_lambert_fragment:B3,lights_lambert_pars_fragment:H3,lights_pars_begin:G3,lights_toon_fragment:V3,lights_toon_pars_fragment:q3,lights_phong_fragment:W3,lights_phong_pars_fragment:X3,lights_physical_fragment:Y3,lights_physical_pars_fragment:j3,lights_fragment_begin:Z3,lights_fragment_maps:K3,lights_fragment_end:Q3,lightprobes_pars_fragment:J3,logdepthbuf_fragment:$3,logdepthbuf_pars_fragment:tb,logdepthbuf_pars_vertex:eb,logdepthbuf_vertex:nb,map_fragment:ib,map_pars_fragment:ab,map_particle_fragment:sb,map_particle_pars_fragment:rb,metalnessmap_fragment:ob,metalnessmap_pars_fragment:lb,morphinstance_vertex:cb,morphcolor_vertex:ub,morphnormal_vertex:fb,morphtarget_pars_vertex:hb,morphtarget_vertex:db,normal_fragment_begin:pb,normal_fragment_maps:mb,normal_pars_fragment:vb,normal_pars_vertex:gb,normal_vertex:xb,normalmap_pars_fragment:_b,clearcoat_normal_fragment_begin:Mb,clearcoat_normal_fragment_maps:yb,clearcoat_pars_fragment:Sb,iridescence_pars_fragment:bb,opaque_fragment:Eb,packing:wb,premultiplied_alpha_fragment:Tb,project_vertex:Ab,dithering_fragment:Rb,dithering_pars_fragment:Cb,roughnessmap_fragment:Db,roughnessmap_pars_fragment:Nb,shadowmap_pars_fragment:Lb,shadowmap_pars_vertex:Ub,shadowmap_vertex:Pb,shadowmask_pars_fragment:Ob,skinbase_vertex:zb,skinning_pars_vertex:Ib,skinning_vertex:Fb,skinnormal_vertex:Bb,specularmap_fragment:Hb,specularmap_pars_fragment:Gb,tonemapping_fragment:kb,tonemapping_pars_fragment:Vb,transmission_fragment:qb,transmission_pars_fragment:Wb,uv_pars_fragment:Xb,uv_pars_vertex:Yb,uv_vertex:jb,worldpos_vertex:Zb,background_vert:Kb,background_frag:Qb,backgroundCube_vert:Jb,backgroundCube_frag:$b,cube_vert:tE,cube_frag:eE,depth_vert:nE,depth_frag:iE,distance_vert:aE,distance_frag:sE,equirect_vert:rE,equirect_frag:oE,linedashed_vert:lE,linedashed_frag:cE,meshbasic_vert:uE,meshbasic_frag:fE,meshlambert_vert:hE,meshlambert_frag:dE,meshmatcap_vert:pE,meshmatcap_frag:mE,meshnormal_vert:vE,meshnormal_frag:gE,meshphong_vert:xE,meshphong_frag:_E,meshphysical_vert:ME,meshphysical_frag:yE,meshtoon_vert:SE,meshtoon_frag:bE,points_vert:EE,points_frag:wE,shadow_vert:TE,shadow_frag:AE,sprite_vert:RE,sprite_frag:CE};class Op extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const a={width:t,height:t,depth:1},o=[a,a,a,a,a,a];this.texture=new V_(o),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const a={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},o=new Wo(5,5,5),c=new yi({name:"CubemapFromEquirect",uniforms:qo(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:Mi,blending:Go});c.uniforms.tEquirect.value=e;const u=new te(o,c),d=e.minFilter;return e.minFilter===Ss&&(e.minFilter=Un),new Pp(1,10,this).update(t,u),e.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(t,e=!0,a=!0,o=!0){const c=t.getRenderTarget();for(let u=0;u<6;u++)t.setRenderTarget(this,u),t.clear(e,a,o);t.setRenderTarget(c)}}class Q_{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Pp(1,10,null),this._boxMesh=new te(new Wo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let a;return t.mapping===rr||t.mapping===Fr?(this._cubemapMaterial===null&&(this._cubemapMaterial=mx(this._name)),a=this._cubemapMaterial,a.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=px(this._name)),a=this._equirectMaterial),a.uniforms.envMap.value=t,this.render(e,0,a),e}render(t,e,a){const o=this._boxMesh,c=this._cubeCamera;o.material=a,c.renderTarget=t,c.activeMipmapLevel=e;const u=t.width>>e;t.viewport.set(0,0,u,u),c.update(this._renderer,o),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=px(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Cf(r,t,e){return new Op(r,{minFilter:Ss,generateMipmaps:t,type:Ma,colorSpace:lc,depthBuffer:e})}function Xo(r,t,e){return new yi({name:r,uniforms:t,vertexShader:Me.cube_vert,fragmentShader:e,side:Mi,blending:Go,depthTest:!1,depthWrite:!1})}function px(r){return Xo(r+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function mx(r){return Xo(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const DE=256,vx=256,NE=512;class LE{constructor(t){this._cubeMapGenerator=new Q_(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,a=null){const o=e*9-1,c=(o<0?Math.max(o+1,0):Math.pow(2,o))/64,u=Math.min(Math.max(mp(6/c),16),DE),d=Math.min(2*u,vx),f=2/d,h=2/u,g=Math.max(Math.sqrt(Math.max(c*c-h*h/3-f*f/6,0)),.25*h);a!==null&&a.width!==u&&(a.dispose(),a=null),a===null&&(a=Cf(u,!1,!1),a.texture.minFilter=Un);const m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=UE());const x=this._blurMaterial.uniforms;return x.envMap.value=m.texture,x.falloff.value=-.5/(g*g),x.level.value=Math.log2(m.width/d),x.sourceSize.value=d,x.radius.value=u>16?Math.ceil(4*g/f):0,this._cubeMapGenerator.render(a,0,this._blurMaterial),a}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,o=t.mapping===rr||t.mapping===Fr?e[0].width||e[0].image.width:e.width/8,c=Math.min(Math.max(mp(o),vx),NE);return this._sourceTarget!==null&&this._sourceTarget.width!==c&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cf(c,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function UE(){return Xo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const kt={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},Oa={basic:{uniforms:xi([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:xi([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:xi([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:xi([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:xi([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new je(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:xi([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:xi([kt.points,kt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:xi([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:xi([kt.common,kt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:xi([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:xi([kt.sprite,kt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:xi([kt.common,kt.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:xi([kt.lights,kt.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};Oa.physical={uniforms:xi([Oa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};const Zu={r:0,b:0,g:0},PE=new He,J_=new ue;J_.set(-1,0,0,0,1,0,0,0,1);function OE(r,t,e,a,o,c){const u=new je(0);let d=o===!0?0:1,f,h,g=null,m=0,x=null,M=new WeakMap,y=null;function E(D){let w=D.isScene===!0?D.background:null;if(w&&w.isTexture){const b=w.mapping;(b===rr||b===Fr||b===cf||b===uf)&&D.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=_(D):w=t.get(w)}return w}function _(D){const w=D.background;let b=M.get(D);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},M.set(D,b));const R=D.backgroundBlurriness;if(b.texture!==w||b.version!==w.pmremVersion||b.blurriness!==R){const P=w.image;if(!(P&&(w.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;y===null&&(y=new LE(r)),b.renderTarget=y.fromTexture(w,R,b.renderTarget),b.texture!==w&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),w.addEventListener("dispose",b.onTextureDispose),b.texture=w),b.version=w.pmremVersion,b.blurriness=R}return b.renderTarget.texture}function S(D){let w=!1;const b=E(D);b===null?N(u,d):b&&b.isColor&&(N(b,1),w=!0);const R=r.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,c):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,c),(r.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function A(D,w){const b=E(w);b&&b.isCubeTexture?(h===void 0&&(h=new te(new Wo(1,1,1),new yi({name:"BackgroundCubeMaterial",uniforms:qo(Oa.backgroundCube.uniforms),vertexShader:Oa.backgroundCube.vertexShader,fragmentShader:Oa.backgroundCube.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,P,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(h)),h.material.uniforms.envMap.value=b,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(PE.makeRotationFromEuler(w.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(J_),h.material.toneMapped=Ce.getTransfer(b.colorSpace)!==$e,(g!==b||m!==b.version||x!==r.toneMapping)&&(h.material.needsUpdate=!0,g=b,m=b.version,x=r.toneMapping),h.layers.enableAll(),D.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(f===void 0&&(f=new te(new Hr(2,2),new yi({name:"BackgroundMaterial",uniforms:qo(Oa.background.uniforms),vertexShader:Oa.background.vertexShader,fragmentShader:Oa.background.fragmentShader,side:Ir,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(f)),f.material.uniforms.t2D.value=b,f.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,f.material.toneMapped=Ce.getTransfer(b.colorSpace)!==$e,b.matrixAutoUpdate===!0&&b.updateMatrix(),f.material.uniforms.uvTransform.value.copy(b.matrix),(g!==b||m!==b.version||x!==r.toneMapping)&&(f.material.needsUpdate=!0,g=b,m=b.version,x=r.toneMapping),f.layers.enableAll(),D.unshift(f,f.geometry,f.material,0,0,null))}function N(D,w){D.getRGB(Zu,Y_(r)),e.buffers.color.setClear(Zu.r,Zu.g,Zu.b,w,c)}function C(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),M=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return u},setClearColor:function(D,w=1){u.set(D),d=w,N(u,d)},getClearAlpha:function(){return d},setClearAlpha:function(D){d=D,N(u,d)},render:S,addToRenderList:A,dispose:C}}function zE(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),a={},o=x(null);let c=o,u=!1;function d(F,X,V,it,$){let G=!1;const k=m(F,it,V,X);c!==k&&(c=k,h(c.object)),G=M(F,it,V,$),G&&y(F,it,V,$),$!==null&&t.update($,r.ELEMENT_ARRAY_BUFFER),(G||u)&&(u=!1,C(F,X,V,it),$!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function f(){return r.createVertexArray()}function h(F){return r.bindVertexArray(F)}function g(F){return r.deleteVertexArray(F)}function m(F,X,V,it){const $=it.wireframe===!0;let G=a[X.id];G===void 0&&(G={},a[X.id]=G);const k=F.isInstancedMesh===!0?F.id:0;let Q=G[k];Q===void 0&&(Q={},G[k]=Q);let et=Q[V.id];et===void 0&&(et={},Q[V.id]=et);let st=et[$];return st===void 0&&(st=x(f()),et[$]=st),st}function x(F){const X=[],V=[],it=[];for(let $=0;$<e;$++)X[$]=0,V[$]=0,it[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:V,attributeDivisors:it,object:F,attributes:{},index:null}}function M(F,X,V,it){const $=c.attributes,G=X.attributes;let k=0;const Q=V.getAttributes();for(const et in Q)if(Q[et].location>=0){const I=$[et];let W=G[et];if(W===void 0&&(et==="instanceMatrix"&&F.instanceMatrix&&(W=F.instanceMatrix),et==="instanceColor"&&F.instanceColor&&(W=F.instanceColor)),I===void 0||I.attribute!==W||W&&I.data!==W.data)return!0;k++}return c.attributesNum!==k||c.index!==it}function y(F,X,V,it){const $={},G=X.attributes;let k=0;const Q=V.getAttributes();for(const et in Q)if(Q[et].location>=0){let I=G[et];I===void 0&&(et==="instanceMatrix"&&F.instanceMatrix&&(I=F.instanceMatrix),et==="instanceColor"&&F.instanceColor&&(I=F.instanceColor));const W={};W.attribute=I,I&&I.data&&(W.data=I.data),$[et]=W,k++}c.attributes=$,c.attributesNum=k,c.index=it}function E(){const F=c.newAttributes;for(let X=0,V=F.length;X<V;X++)F[X]=0}function _(F){S(F,0)}function S(F,X){const V=c.newAttributes,it=c.enabledAttributes,$=c.attributeDivisors;V[F]=1,it[F]===0&&(r.enableVertexAttribArray(F),it[F]=1),$[F]!==X&&(r.vertexAttribDivisor(F,X),$[F]=X)}function A(){const F=c.newAttributes,X=c.enabledAttributes;for(let V=0,it=X.length;V<it;V++)X[V]!==F[V]&&(r.disableVertexAttribArray(V),X[V]=0)}function N(F,X,V,it,$,G,k){k===!0?r.vertexAttribIPointer(F,X,V,$,G):r.vertexAttribPointer(F,X,V,it,$,G)}function C(F,X,V,it){E();const $=it.attributes,G=V.getAttributes(),k=X.defaultAttributeValues;for(const Q in G){const et=G[Q];if(et.location>=0){let st=$[Q];if(st===void 0&&(Q==="instanceMatrix"&&F.instanceMatrix&&(st=F.instanceMatrix),Q==="instanceColor"&&F.instanceColor&&(st=F.instanceColor)),st!==void 0){const I=st.normalized,W=st.itemSize,lt=t.get(st);if(lt===void 0)continue;const j=lt.buffer,ft=lt.type,yt=lt.bytesPerElement,ht=ft===r.INT||ft===r.UNSIGNED_INT||st.gpuType===Sp;if(st.isInterleavedBufferAttribute){const dt=st.data,Tt=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,Qt=st.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Gt=0;Gt<et.locationSize;Gt++)S(et.location+Gt,dt.meshPerAttribute);F.isInstancedMesh!==!0&&it._maxInstanceCount===void 0&&(it._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Gt=0;Gt<et.locationSize;Gt++)_(et.location+Gt);r.bindBuffer(r.ARRAY_BUFFER,j);for(let Gt=0;Gt<et.locationSize;Gt++)N(et.location+Gt,W/et.locationSize,ft,I,Tt*yt,(Qt+W/et.locationSize*Gt)*yt,ht)}else{if(st.isInstancedBufferAttribute){for(let dt=0;dt<et.locationSize;dt++)S(et.location+dt,st.meshPerAttribute);F.isInstancedMesh!==!0&&it._maxInstanceCount===void 0&&(it._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let dt=0;dt<et.locationSize;dt++)_(et.location+dt);r.bindBuffer(r.ARRAY_BUFFER,j);for(let dt=0;dt<et.locationSize;dt++)N(et.location+dt,W/et.locationSize,ft,I,W*yt,W/et.locationSize*dt*yt,ht)}}else if(k!==void 0){const I=k[Q];if(I!==void 0)switch(I.length){case 2:r.vertexAttrib2fv(et.location,I);break;case 3:r.vertexAttrib3fv(et.location,I);break;case 4:r.vertexAttrib4fv(et.location,I);break;default:r.vertexAttrib1fv(et.location,I)}}}}A()}function D(){P();for(const F in a){const X=a[F];for(const V in X){const it=X[V];for(const $ in it){const G=it[$];for(const k in G)g(G[k].object),delete G[k];delete it[$]}}delete a[F]}}function w(F){if(a[F.id]===void 0)return;const X=a[F.id];for(const V in X){const it=X[V];for(const $ in it){const G=it[$];for(const k in G)g(G[k].object),delete G[k];delete it[$]}}delete a[F.id]}function b(F){for(const X in a){const V=a[X];for(const it in V){const $=V[it];if($[F.id]===void 0)continue;const G=$[F.id];for(const k in G)g(G[k].object),delete G[k];delete $[F.id]}}}function R(F){for(const X in a){const V=a[X],it=F.isInstancedMesh===!0?F.id:0,$=V[it];if($!==void 0){for(const G in $){const k=$[G];for(const Q in k)g(k[Q].object),delete k[Q];delete $[G]}delete V[it],Object.keys(V).length===0&&delete a[X]}}}function P(){z(),u=!0,c!==o&&(c=o,h(c.object))}function z(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:P,resetDefaultState:z,dispose:D,releaseStatesOfGeometry:w,releaseStatesOfObject:R,releaseStatesOfProgram:b,initAttributes:E,enableAttribute:_,disableUnusedAttributes:A}}function IE(r,t,e){let a;function o(f){a=f}function c(f,h){r.drawArrays(a,f,h),e.update(h,a,1)}function u(f,h,g){g!==0&&(r.drawArraysInstanced(a,f,h,g),e.update(h,a,g))}function d(f,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,f,0,h,0,g);let x=0;for(let M=0;M<g;M++)x+=h[M];e.update(x,a,1)}this.setMode=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=d}function FE(r,t,e,a){let o;function c(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");o=r.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(b){return!(b!==sa&&a.convert(b)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(b){const R=b===Ma&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==pi&&b!==ga&&!R&&a.convert(b)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function f(b){if(b==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const g=f(h);g!==h&&(fe("WebGLRenderer:",h,"not supported, using",g,"instead."),h=g);const m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),x=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const M=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),y=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=r.getParameter(r.MAX_TEXTURE_SIZE),_=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),S=r.getParameter(r.MAX_VERTEX_ATTRIBS),A=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),N=r.getParameter(r.MAX_VARYING_VECTORS),C=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),D=r.getParameter(r.MAX_SAMPLES),w=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:f,textureFormatReadable:u,textureTypeReadable:d,precision:h,logarithmicDepthBuffer:x,reversedDepthBuffer:m,maxTextures:M,maxVertexTextures:y,maxTextureSize:E,maxCubemapSize:_,maxAttributes:S,maxVertexUniforms:A,maxVaryings:N,maxFragmentUniforms:C,maxSamples:D,samples:w}}function BE(r){const t=this;let e=null,a=0,o=!1,c=!1;const u=new er,d=new ue,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(m,x){const M=m.length!==0||x||a!==0||o;return o=x,a=m.length,M},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(m,x){e=g(m,x,0)},this.setState=function(m,x,M){const y=m.clippingPlanes,E=m.clipIntersection,_=m.clipShadows,S=r.get(m);if(!o||y===null||y.length===0||c&&!_)c?g(null):h();else{const A=c?0:a,N=A*4;let C=S.clippingState||null;f.value=C,C=g(y,x,N,M);for(let D=0;D!==N;++D)C[D]=e[D];S.clippingState=C,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=A}};function h(){f.value!==e&&(f.value=e,f.needsUpdate=a>0),t.numPlanes=a,t.numIntersection=0}function g(m,x,M,y){const E=m!==null?m.length:0;let _=null;if(E!==0){if(_=f.value,y!==!0||_===null){const S=M+E*4,A=x.matrixWorldInverse;d.getNormalMatrix(A),(_===null||_.length<S)&&(_=new Float32Array(S));for(let N=0,C=M;N!==E;++N,C+=4)u.copy(m[N]).applyMatrix4(A,d),u.normal.toArray(_,C),_[C+3]=u.constant}f.value=_,f.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,_}}const gx=256,HE=3,GE=20,$_=256,t2=16,kE=3,VE=new tt,qE=new je;class Df{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Q_(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,a=.1,o=100,c={}){const{size:u=256,position:d=VE}=c,f=this._renderer;this._setSize(u);const h=this._allocateTarget(),g=this._getSourceTarget(!0);e>0&&(g.texture.mipmapsAutoUpdate=!1);const m=f.autoClear,x=f.autoClearColor,M=f.autoClearDepth,y=f.autoClearStencil,E=t.background;f.autoClear=!0,f.autoClearColor=!0,f.autoClearDepth=!0,f.autoClearStencil=!0,E===null&&(t.background=f.getClearColor(qE));const _=new Pp(a,o,g);return _.position.copy(d),_.update(f,t),f.autoClear=m,f.autoClearColor=x,f.autoClearDepth=M,f.autoClearStencil=y,t.background=E,e>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gx,mp(t))}_fromTexture(t,e){t.mapping===rr||t.mapping===Fr?this._setSize(t.image.length===0?gx:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const a=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(a),a}_allocateTarget(){const t=this._cubeSize,e=Cf(t,!1,!1),a=Math.log2(t)-HE;for(let o=0;o<=a;o++)e.texture.mipmaps.push({width:t>>o,height:t>>o});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,a=this._sourceTarget;return(a===null||a.width!==e||t&&a.depthBuffer===!1)&&(a!==null&&a.dispose(),this._sourceTarget=Cf(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=WE(),this._integrationMaterial=XE());const e=this._cubeSize,a=t.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const c=this._integrationMaterial.uniforms;c.envMap.value=this._sourceTarget.texture,c.sourceLod.value=Math.log2(e/t2);for(let u=0;u<=a;u++){const d=Df.lodToRoughness(u,a);if(u>a-kE)c.roughness.value=d,this._cubeMapGenerator.render(t,u,this._integrationMaterial);else{const f=d>0?Math.log2(e)+.5*Math.log2(6/($_*Math.pow(d,4)))+.5:0;o.roughness.value=d,o.lodBias.value=f,this._cubeMapGenerator.render(t,u,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=YE());const a=this._blurMaterial,o=a.uniforms,c=this._sourceTarget;o.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,o.envMap.value=c.texture,this._cubeMapGenerator.render(t,0,a),o.envMap.value=t.texture,this._cubeMapGenerator.render(c,0,a)}}function WE(){return Xo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function XE(){return Xo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:t2}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function YE(){return Xo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${GE}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function jE(r){let t=new WeakMap,e=new WeakMap,a=null;function o(x,M=!1){return x==null?null:M?u(x):c(x)}function c(x){if(x&&x.isTexture){const M=x.mapping;if(M===cf||M===uf)if(t.has(x)){const y=t.get(x).texture;return d(y,x.mapping)}else{const y=x.image;if(y&&y.height>0){const E=new Op(y.height);return E.fromEquirectangularTexture(r,x),t.set(x,E),x.addEventListener("dispose",h),d(E.texture,x.mapping)}else return null}}return x}function u(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){const M=x.mapping,y=M===cf||M===uf,E=M===rr||M===Fr;if(y||E){let _=e.get(x);const S=_!==void 0?_.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==S)return a===null&&(a=new Df(r)),_=y?a.fromEquirectangular(x,_):a.fromCubemap(x,_),_.texture.pmremVersion=x.pmremVersion,e.set(x,_),_.texture;if(_!==void 0)return _.texture;{const A=x.image;return y&&A&&A.height>0||E&&A&&f(A)?(a===null&&(a=new Df(r)),_=y?a.fromEquirectangular(x):a.fromCubemap(x),_.texture.pmremVersion=x.pmremVersion,e.set(x,_),x.addEventListener("dispose",g),_.texture):null}}}return x}function d(x,M){return M===cf?x.mapping=rr:M===uf&&(x.mapping=Fr),x}function f(x){let M=0;const y=6;for(let E=0;E<y;E++)x[E]!==void 0&&M++;return M===y}function h(x){const M=x.target;M.removeEventListener("dispose",h);const y=t.get(M);y!==void 0&&(t.delete(M),y.dispose())}function g(x){const M=x.target;M.removeEventListener("dispose",g);const y=e.get(M);y!==void 0&&(e.delete(M),y.dispose())}function m(){t=new WeakMap,e=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:o,dispose:m}}function ZE(r){const t={};function e(a){if(t[a]!==void 0)return t[a];const o=r.getExtension(a);return t[a]=o,o}return{has:function(a){return e(a)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(a){const o=e(a);return o===null&&_s("WebGLRenderer: "+a+" extension not supported."),o}}}function KE(r,t,e,a){const o={},c=new WeakMap,u=new FinalizationRegistry(y=>delete o[y]);function d(y){f(y.target)}function f(y){y.index!==null&&t.remove(y.index);for(const _ in y.attributes)t.remove(y.attributes[_]);y.removeEventListener("dispose",d),delete o[y.id],u.unregister(y);const E=c.get(y);E&&(t.remove(E),c.delete(y)),a.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function h(y,E){return o[E.id]!==void 0||(E.addEventListener("dispose",d),o[E.id]=new WeakRef(E),u.register(E,E.id,E),e.memory.geometries++),E}function g(y){const E=y.attributes;for(const _ in E)t.update(E[_],r.ARRAY_BUFFER)}function m(y){const E=y.index,_=y.attributes.position;let S=0;if(_===void 0)return;const A=E!==null?E.count:_.count-1,N=_.count>=65535?k_:G_,C=new N(Math.ceil(A/3)*6,1),D=C.array;if(E!==null){const b=E.array;S=E.version;for(let R=0,P=0;R<A;R+=3){const z=b[R+0],F=b[R+1],X=b[R+2];D[P++]=z,D[P++]=F,D[P++]=F,D[P++]=X,D[P++]=X,D[P++]=z}}else{S=_.version;for(let b=0,R=0;b<A;b+=3){const P=b+0,z=b+1,F=b+2;D[R++]=P,D[R++]=z,D[R++]=z,D[R++]=F,D[R++]=F,D[R++]=P}}C.version=S;const w=c.get(y);w&&t.remove(w),c.set(y,C)}function x(y){const E=c.get(y);if(E){const _=y.index;_!==null&&E.version<_.version&&m(y)}else m(y);return c.get(y)}function M(){for(const y in o){const E=o[y].deref();E!==void 0&&f(E)}}return{get:h,update:g,getWireframeAttribute:x,dispose:M}}function QE(r,t,e){let a;function o(m){a=m}let c,u;function d(m){c=m.type,u=m.bytesPerElement}function f(m,x){r.drawElements(a,x,c,m*u),e.update(x,a,1)}function h(m,x,M){M!==0&&(r.drawElementsInstanced(a,x,c,m*u,M),e.update(x,a,M))}function g(m,x,M){if(M===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,x,0,c,m,0,M);let E=0;for(let _=0;_<M;_++)E+=x[_];e.update(E,a,1)}this.setMode=o,this.setIndex=d,this.render=f,this.renderInstances=h,this.renderMultiDraw=g}function JE(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function a(c,u,d){switch(e.calls++,u){case r.TRIANGLES:e.triangles+=d*(c/3);break;case r.LINES:e.lines+=d*(c/2);break;case r.LINE_STRIP:e.lines+=d*(c-1);break;case r.LINE_LOOP:e.lines+=d*c;break;case r.POINTS:e.points+=d*c;break;default:qe("WebGLInfo: Unknown draw mode:",u);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:a}}function $E(r,t,e){const a=new WeakMap,o=new rn;function c(u,d,f){const h=u.morphTargetInfluences,g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=g!==void 0?g.length:0;let x=a.get(d);if(x===void 0||x.count!==m){let z=function(){R.dispose(),a.delete(d),d.removeEventListener("dispose",z)};var M=z;x!==void 0&&x.texture.dispose();const y=d.morphAttributes.position!==void 0,E=d.morphAttributes.normal!==void 0,_=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],A=d.morphAttributes.normal||[],N=d.morphAttributes.color||[];let C=0;y===!0&&(C=1),E===!0&&(C=2),_===!0&&(C=3);let D=d.attributes.position.count*C,w=1;D>t.maxTextureSize&&(w=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);const b=new Float32Array(D*w*4*m),R=new B_(b,D,w,m);R.type=ga,R.needsUpdate=!0;const P=C*4;for(let F=0;F<m;F++){const X=S[F],V=A[F],it=N[F],$=D*w*4*F;for(let G=0;G<X.count;G++){const k=G*P;y===!0&&(o.fromBufferAttribute(X,G),b[$+k+0]=o.x,b[$+k+1]=o.y,b[$+k+2]=o.z,b[$+k+3]=0),E===!0&&(o.fromBufferAttribute(V,G),b[$+k+4]=o.x,b[$+k+5]=o.y,b[$+k+6]=o.z,b[$+k+7]=0),_===!0&&(o.fromBufferAttribute(it,G),b[$+k+8]=o.x,b[$+k+9]=o.y,b[$+k+10]=o.z,b[$+k+11]=it.itemSize===4?o.w:1)}}x={count:m,texture:R,size:new ve(D,w)},a.set(d,x),d.addEventListener("dispose",z)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)f.getUniforms().setValue(r,"morphTexture",u.morphTexture,e);else{let y=0;for(let _=0;_<h.length;_++)y+=h[_];const E=d.morphTargetsRelative?1:1-y;f.getUniforms().setValue(r,"morphTargetBaseInfluence",E),f.getUniforms().setValue(r,"morphTargetInfluences",h)}f.getUniforms().setValue(r,"morphTargetsTexture",x.texture,e),f.getUniforms().setValue(r,"morphTargetsTextureSize",x.size)}return{update:c}}function tw(r,t,e,a,o){let c=new WeakMap;function u(h){const g=o.render.frame,m=h.geometry,x=t.get(h,m);if(c.get(x)!==g&&(t.update(x),c.set(x,g)),h.isInstancedMesh&&(h.hasEventListener("dispose",f)===!1&&h.addEventListener("dispose",f),c.get(h)!==g&&(e.update(h.instanceMatrix,r.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,r.ARRAY_BUFFER),c.set(h,g))),h.isSkinnedMesh){const M=h.skeleton;c.get(M)!==g&&(M.update(),c.set(M,g))}return x}function d(){c=new WeakMap}function f(h){const g=h.target;g.removeEventListener("dispose",f),a.releaseStatesOfObject(g),e.remove(g.instanceMatrix),g.instanceColor!==null&&e.remove(g.instanceColor)}return{update:u,dispose:d}}const ew={[x_]:"LINEAR_TONE_MAPPING",[__]:"REINHARD_TONE_MAPPING",[M_]:"CINEON_TONE_MAPPING",[y_]:"ACES_FILMIC_TONE_MAPPING",[b_]:"AGX_TONE_MAPPING",[E_]:"NEUTRAL_TONE_MAPPING",[S_]:"CUSTOM_TONE_MAPPING"};function nw(r,t,e,a,o,c){const u=new di(t,e,{type:r,depthBuffer:o,stencilBuffer:c,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,f=null,h=null;const g=new Yn;g.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new Ne([0,2,0,0,2,0],2));const m=new VS({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),x=new te(g,m),M=new Z_(-1,1,1,-1,0,1);let y=null,E=null,_=!1,S,A=null,N=[],C=!1,D=performance.now();this.setSize=function(w,b){u.setSize(w,b),d!==null&&d.setSize(w,b),f!==null&&f.setSize(w,b);for(let R=0;R<N.length;R++){const P=N[R];P.setSize&&P.setSize(w,b)}},this.setEffects=function(w){N=w,C=N.length>0&&N[0].isRenderPass===!0;const b=u.width,R=u.height;N.length>0&&d===null&&(d=new di(b,R,{type:Ma,depthBuffer:!1,stencilBuffer:!1}),f=new di(b,R,{type:Ma,depthBuffer:!1,stencilBuffer:!1}));const P=o===!0&&N.some(z=>z.needsDepthTexture===!0);P!==(u.depthTexture!==null)&&(P===!0&&h===null&&(h=new lr(b,R),c===!0&&(h.format=gs,h.type=Vo)),u.dispose(),u.depthTexture=P?h:null,u.resolveDepthBuffer=P,u.storeMultisampledDepthBuffer=P);for(let z=0;z<N.length;z++){const F=N[z];F.setSize&&F.setSize(b,R),P&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(h)}},this.begin=function(w,b){if(_||w.toneMapping===Ms&&N.length===0)return!1;if(A=b,b!==null){const R=b.width,P=b.height;(u.width!==R||u.height!==P)&&this.setSize(R,P)}return C===!1&&w.setRenderTarget(u),S=w.toneMapping,w.toneMapping=Ms,!0},this.hasRenderPass=function(){return C},this.end=function(w){w.toneMapping=S,_=!0;const b=performance.now(),R=(b-D)/1e3;D=b;let P=u,z=d;for(let F=0;F<N.length;F++){const X=N[F];X.enabled!==!1&&(X.render(w,z,P,R),X.needsSwap!==!1&&(P=z,z=z===d?f:d))}if(y!==w.outputColorSpace||E!==w.toneMapping){y=w.outputColorSpace,E=w.toneMapping,m.defines={},Ce.getTransfer(y)===$e&&(m.defines.SRGB_TRANSFER="");const F=ew[E];F&&(m.defines[F]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=P.texture,w.setRenderTarget(A),w.render(x,M),A=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){u.dispose(),d!==null&&d.dispose(),f!==null&&f.dispose(),h!==null&&h.dispose(),g.dispose(),m.dispose()}}const e2=new mi,n2=new lr(1,1),i2=new W_(1),a2=new B_,s2=new gS,r2=new V_,xx=[],_x=[],Mx=new Float32Array(16),yx=new Float32Array(9),Sx=new Float32Array(4);function Yo(r,t,e){const a=r[0];if(a<=0||a>0)return r;const o=t*e;let c=xx[o];if(c===void 0&&(c=new Float32Array(o),xx[o]=c),t!==0){a.toArray(c,0);for(let u=1,d=0;u!==t;++u)d+=e,r[u].toArray(c,d)}return c}function jn(r,t){if(r.length!==t.length)return!1;for(let e=0,a=r.length;e<a;e++)if(r[e]!==t[e])return!1;return!0}function Zn(r,t){for(let e=0,a=t.length;e<a;e++)r[e]=t[e]}function If(r,t){let e=_x[t];e===void 0&&(e=new Int32Array(t),_x[t]=e);for(let a=0;a!==t;++a)e[a]=r.allocateTextureUnit();return e}function iw(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function aw(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(jn(e,t))return;r.uniform2fv(this.addr,t),Zn(e,t)}}function sw(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(jn(e,t))return;r.uniform3fv(this.addr,t),Zn(e,t)}}function rw(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(jn(e,t))return;r.uniform4fv(this.addr,t),Zn(e,t)}}function ow(r,t){const e=this.cache,a=t.elements;if(a===void 0){if(jn(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Zn(e,t)}else{if(jn(e,a))return;Sx.set(a),r.uniformMatrix2fv(this.addr,!1,Sx),Zn(e,a)}}function lw(r,t){const e=this.cache,a=t.elements;if(a===void 0){if(jn(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Zn(e,t)}else{if(jn(e,a))return;yx.set(a),r.uniformMatrix3fv(this.addr,!1,yx),Zn(e,a)}}function cw(r,t){const e=this.cache,a=t.elements;if(a===void 0){if(jn(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Zn(e,t)}else{if(jn(e,a))return;Mx.set(a),r.uniformMatrix4fv(this.addr,!1,Mx),Zn(e,a)}}function uw(r,t){const e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function fw(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(jn(e,t))return;r.uniform2iv(this.addr,t),Zn(e,t)}}function hw(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(jn(e,t))return;r.uniform3iv(this.addr,t),Zn(e,t)}}function dw(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(jn(e,t))return;r.uniform4iv(this.addr,t),Zn(e,t)}}function pw(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function mw(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(jn(e,t))return;r.uniform2uiv(this.addr,t),Zn(e,t)}}function vw(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(jn(e,t))return;r.uniform3uiv(this.addr,t),Zn(e,t)}}function gw(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(jn(e,t))return;r.uniform4uiv(this.addr,t),Zn(e,t)}}function Ff(r){return r.version===0&&(r.compareFunction=P_,r.needsUpdate=!0),r}function xw(r,t,e){const a=this.cache,o=e.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o);let c;this.type===r.SAMPLER_2D_SHADOW?c=Ff(n2):c=e2,e.setTexture2D(t||c,o)}function _w(r,t,e){const a=this.cache,o=e.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o),e.setTexture3D(t||s2,o)}function Mw(r,t,e){const a=this.cache,o=e.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o);let c;this.type===r.SAMPLER_CUBE_SHADOW?c=Ff(i2):c=r2,e.setTextureCube(t||c,o)}function yw(r,t,e){const a=this.cache,o=e.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o),e.setTexture2DArray(t||a2,o)}function Sw(r){switch(r){case 5126:return iw;case 35664:return aw;case 35665:return sw;case 35666:return rw;case 35674:return ow;case 35675:return lw;case 35676:return cw;case 5124:case 35670:return uw;case 35667:case 35671:return fw;case 35668:case 35672:return hw;case 35669:case 35673:return dw;case 5125:return pw;case 36294:return mw;case 36295:return vw;case 36296:return gw;case 35678:case 36198:case 36298:case 36306:case 35682:return xw;case 35679:case 36299:case 36307:return _w;case 35680:case 36300:case 36308:case 36293:return Mw;case 36289:case 36303:case 36311:case 36292:return yw}}function bw(r,t){r.uniform1fv(this.addr,t)}function Ew(r,t){const e=Yo(t,this.size,2);r.uniform2fv(this.addr,e)}function ww(r,t){const e=Yo(t,this.size,3);r.uniform3fv(this.addr,e)}function Tw(r,t){const e=Yo(t,this.size,4);r.uniform4fv(this.addr,e)}function Aw(r,t){const e=Yo(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Rw(r,t){const e=Yo(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Cw(r,t){const e=Yo(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Dw(r,t){r.uniform1iv(this.addr,t)}function Nw(r,t){r.uniform2iv(this.addr,t)}function Lw(r,t){r.uniform3iv(this.addr,t)}function Uw(r,t){r.uniform4iv(this.addr,t)}function Pw(r,t){r.uniform1uiv(this.addr,t)}function Ow(r,t){r.uniform2uiv(this.addr,t)}function zw(r,t){r.uniform3uiv(this.addr,t)}function Iw(r,t){r.uniform4uiv(this.addr,t)}function Fw(r,t,e){const a=this.cache,o=t.length,c=If(e,o);jn(a,c)||(r.uniform1iv(this.addr,c),Zn(a,c));let u;this.type===r.SAMPLER_2D_SHADOW?u=Ff(n2):u=e2;for(let d=0;d!==o;++d)e.setTexture2D(t[d]||u,c[d])}function Bw(r,t,e){const a=this.cache,o=t.length,c=If(e,o);jn(a,c)||(r.uniform1iv(this.addr,c),Zn(a,c));for(let u=0;u!==o;++u)e.setTexture3D(t[u]||s2,c[u])}function Hw(r,t,e){const a=this.cache,o=t.length,c=If(e,o);jn(a,c)||(r.uniform1iv(this.addr,c),Zn(a,c));let u;this.type===r.SAMPLER_CUBE_SHADOW?u=Ff(i2):u=r2;for(let d=0;d!==o;++d)e.setTextureCube(t[d]||u,c[d])}function Gw(r,t,e){const a=this.cache,o=t.length,c=If(e,o);jn(a,c)||(r.uniform1iv(this.addr,c),Zn(a,c));for(let u=0;u!==o;++u)e.setTexture2DArray(t[u]||a2,c[u])}function kw(r){switch(r){case 5126:return bw;case 35664:return Ew;case 35665:return ww;case 35666:return Tw;case 35674:return Aw;case 35675:return Rw;case 35676:return Cw;case 5124:case 35670:return Dw;case 35667:case 35671:return Nw;case 35668:case 35672:return Lw;case 35669:case 35673:return Uw;case 5125:return Pw;case 36294:return Ow;case 36295:return zw;case 36296:return Iw;case 35678:case 36198:case 36298:case 36306:case 35682:return Fw;case 35679:case 36299:case 36307:return Bw;case 35680:case 36300:case 36308:case 36293:return Hw;case 36289:case 36303:case 36311:case 36292:return Gw}}class Vw{constructor(t,e,a){this.id=t,this.addr=a,this.cache=[],this.type=e.type,this.setValue=Sw(e.type)}}class qw{constructor(t,e,a){this.id=t,this.addr=a,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kw(e.type)}}class Ww{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,a){const o=this.seq;for(let c=0,u=o.length;c!==u;++c){const d=o[c];d.setValue(t,e[d.id],a)}}}const _0=/(\w+)(\])?(\[|\.)?/g;function bx(r,t){r.seq.push(t),r.map[t.id]=t}function Xw(r,t,e){const a=r.name,o=a.length;for(_0.lastIndex=0;;){const c=_0.exec(a),u=_0.lastIndex;let d=c[1];const f=c[2]==="]",h=c[3];if(f&&(d=d|0),h===void 0||h==="["&&u+2===o){bx(e,h===void 0?new Vw(d,r,t):new qw(d,r,t));break}else{let m=e.map[d];m===void 0&&(m=new Ww(d),bx(e,m)),e=m}}}class mf{constructor(t,e){this.seq=[],this.map={};const a=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let u=0;u<a;++u){const d=t.getActiveUniform(e,u),f=t.getUniformLocation(e,d.name);Xw(d,f,this)}const o=[],c=[];for(const u of this.seq)u.type===t.SAMPLER_2D_SHADOW||u.type===t.SAMPLER_CUBE_SHADOW||u.type===t.SAMPLER_2D_ARRAY_SHADOW?o.push(u):c.push(u);o.length>0&&(this.seq=o.concat(c))}setValue(t,e,a,o){const c=this.map[e];c!==void 0&&c.setValue(t,a,o)}setOptional(t,e,a){const o=e[a];o!==void 0&&this.setValue(t,a,o)}static upload(t,e,a,o){for(let c=0,u=e.length;c!==u;++c){const d=e[c],f=a[d.id];f.needsUpdate!==!1&&d.setValue(t,f.value,o)}}static seqWithValue(t,e){const a=[];for(let o=0,c=t.length;o!==c;++o){const u=t[o];u.id in e&&a.push(u)}return a}}function Ex(r,t,e){const a=r.createShader(t);return r.shaderSource(a,e),r.compileShader(a),a}const Yw=37297;let jw=0;function Zw(r,t){const e=r.split(`
`),a=[],o=Math.max(t-6,0),c=Math.min(t+6,e.length);for(let u=o;u<c;u++){const d=u+1;a.push(`${d===t?">":" "} ${d}: ${e[u]}`)}return a.join(`
`)}const wx=new ue;function Kw(r){Ce._getMatrix(wx,Ce.workingColorSpace,r);const t=`mat3( ${wx.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(r)){case Sf:return[t,"LinearTransferOETF"];case $e:return[t,"sRGBTransferOETF"];default:return fe("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Tx(r,t,e){const a=r.getShaderParameter(t,r.COMPILE_STATUS),c=(r.getShaderInfoLog(t)||"").trim();if(a&&c==="")return"";const u=/ERROR: 0:(\d+)/.exec(c);if(u){const d=parseInt(u[1]);return e.toUpperCase()+`

`+c+`

`+Zw(r.getShaderSource(t),d)}else return c}function Qw(r,t){const e=Kw(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Jw={[x_]:"Linear",[__]:"Reinhard",[M_]:"Cineon",[y_]:"ACESFilmic",[b_]:"AgX",[E_]:"Neutral",[S_]:"Custom"};function $w(r,t){const e=Jw[t];return e===void 0?(fe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ku=new tt;function tT(){Ce.getLuminanceCoefficients(Ku);const r=Ku.x.toFixed(4),t=Ku.y.toFixed(4),e=Ku.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eT(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jl).join(`
`)}function nT(r){const t=[];for(const e in r){const a=r[e];a!==!1&&t.push("#define "+e+" "+a)}return t.join(`
`)}function iT(r,t){const e={},a=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let o=0;o<a;o++){const c=r.getActiveAttrib(t,o),u=c.name;let d=1;c.type===r.FLOAT_MAT2&&(d=2),c.type===r.FLOAT_MAT3&&(d=3),c.type===r.FLOAT_MAT4&&(d=4),e[u]={type:c.type,location:r.getAttribLocation(t,u),locationSize:d}}return e}function Jl(r){return r!==""}function Ax(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rx(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const aT=/^[ \t]*#include +<([\w\d./]+)>/gm;function xp(r){return r.replace(aT,sT)}function sT(r,t){const e=Me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return xp(e)}const rT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cx(r){return r.replace(rT,oT)}function oT(r,t,e,a){let o="";for(let c=parseInt(t);c<parseInt(e);c++)o+=a.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return o}function Dx(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const lT={[lf]:"SHADOWMAP_TYPE_PCF",[Ql]:"SHADOWMAP_TYPE_VSM"};function cT(r){return lT[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const uT={[Fr]:"ENVMAP_MODE_REFRACTION"};function fT(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":uT[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const hT={[g_]:"ENVMAP_BLENDING_MULTIPLY",[Ky]:"ENVMAP_BLENDING_MIX",[Qy]:"ENVMAP_BLENDING_ADD"};function dT(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":hT[r.combine]||"ENVMAP_BLENDING_NONE"}function pT(r,t,e,a){const o=r.getContext(),c=e.defines;let u=e.vertexShader,d=e.fragmentShader;const f=cT(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=fT(e),m=dT(e),x=eT(e),M=nT(c),y=o.createProgram();let E,_,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(E=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(Jl).join(`
`),E.length>0&&(E+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(Jl).join(`
`),_.length>0&&(_+=`
`)):(E=[Dx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+g:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+f:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jl).join(`
`),_=[Dx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+g:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+f:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ms?"#define TONE_MAPPING":"",e.toneMapping!==Ms?Me.tonemapping_pars_fragment:"",e.toneMapping!==Ms?$w("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,Qw("linearToOutputTexel",e.outputColorSpace),tT(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Jl).join(`
`)),u=xp(u),u=Ax(u,e),u=Rx(u,e),d=xp(d),d=Ax(d,e),d=Rx(d,e),u=Cx(u),d=Cx(d),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,E=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,_=["#define varying in",e.glslVersion===I1?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===I1?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const A=S+E+u,N=S+_+d,C=Ex(o,o.VERTEX_SHADER,A),D=Ex(o,o.FRAGMENT_SHADER,N);o.attachShader(y,C),o.attachShader(y,D),e.index0AttributeName!==void 0?o.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&o.bindAttribLocation(y,0,"position"),o.linkProgram(y);function w(z){if(r.debug.checkShaderErrors){const F=o.getProgramInfoLog(y)||"",X=o.getShaderInfoLog(C)||"",V=o.getShaderInfoLog(D)||"",it=F.trim(),$=X.trim(),G=V.trim();let k=!0,Q=!0;if(o.getProgramParameter(y,o.LINK_STATUS)===!1)if(k=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(o,y,C,D);else{const et=Tx(o,C,"vertex"),st=Tx(o,D,"fragment");qe("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(y,o.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+it+`
`+et+`
`+st)}else it!==""?fe("WebGLProgram: Program Info Log:",it):($===""||G==="")&&(Q=!1);Q&&(z.diagnostics={runnable:k,programLog:it,vertexShader:{log:$,prefix:E},fragmentShader:{log:G,prefix:_}})}o.deleteShader(C),o.deleteShader(D),b=new mf(o,y),R=iT(o,y)}let b;this.getUniforms=function(){return b===void 0&&w(this),b};let R;this.getAttributes=function(){return R===void 0&&w(this),R};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=o.getProgramParameter(y,Yw)),P},this.destroy=function(){a.releaseStatesOfProgram(this),o.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jw++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=D,this}let mT=0;class vT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,a){const o=this._getShaderCacheForMaterial(t);return o.has(e)===!1&&(o.add(e),e.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const a of e)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let a=e.get(t);return a===void 0&&(a=new Set,e.set(t,a)),a}_getShaderStage(t){const e=this.shaderCache;let a=e.get(t);return a===void 0&&(a=new gT(t),e.set(t,a)),a}}class gT{constructor(t){this.id=mT++,this.code=t,this.usedTimes=0}}function xT(r){return r===or||r===Mf||r===yf}function _T(r,t,e,a,o,c){const u=new Dp,d=new vT,f=new Set,h=[],g=new Map,m=a.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(b){return f.add(b),b===0?"uv":`uv${b}`}function y(b,R,P,z,F,X){const V=z.fog,it=F.geometry,$=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?z.environment:null,G=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,k=t.get(b.envMap||$,G),Q=x[b.type];let et=a.precision;b.precision!==null&&(et=a.getMaxPrecision(b.precision),et!==b.precision&&fe("WebGLProgram.getParameters:",b.precision,"not supported, using",et,"instead."));const st=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,I=st!==void 0?st.length:0;let W=0;it.morphAttributes.position!==void 0&&(W=1),it.morphAttributes.normal!==void 0&&(W=2),it.morphAttributes.color!==void 0&&(W=3);let lt,j,ft,yt;if(Q){const Ft=Oa[Q];lt=Ft.vertexShader,j=Ft.fragmentShader}else{lt=b.vertexShader,j=b.fragmentShader;const Ft=d.getVertexShaderStage(b),pe=d.getFragmentShaderStage(b);d.update(b,Ft,pe),ft=Ft.id,yt=pe.id}const ht=r.getRenderTarget(),dt=r.state.buffers.depth.getReversed(),Tt=F.isInstancedMesh===!0,Qt=F.isBatchedMesh===!0,Gt=!!b.map,le=!!b.matcap,ce=!!k,jt=ce&&k.isPMREMTexture===!0,Le=!!b.aoMap,Ue=!!b.lightMap,cn=!!b.bumpMap&&b.wireframe===!1,ye=!!b.normalMap,wn=!!b.displacementMap,xn=!!b.emissiveMap,Xe=!!b.metalnessMap,Tn=!!b.roughnessMap,kn=b.anisotropy>0,Z=b.clearcoat>0,An=b.diffuseRoughness>0,Pe=b.dispersion>0,Te=b.retroreflectivity>0,Ct=b.iridescence>0,dn=b.sheen>0,ie=b.transmission>0,ee=kn&&!!b.anisotropyMap,H=Z&&!!b.clearcoatMap,L=Z&&!!b.clearcoatNormalMap,nt=Z&&!!b.clearcoatRoughnessMap,wt=An&&!!b.diffuseRoughnessMap,gt=Ct&&!!b.iridescenceMap,Lt=Ct&&!!b.iridescenceThicknessMap,Pt=dn&&!!b.sheenColorMap,Mt=dn&&!!b.sheenRoughnessMap,_t=!!b.specularMap,Ut=!!b.specularColorMap,Wt=!!b.specularIntensityMap,q=ie&&!!b.transmissionMap,xt=ie&&!!b.thicknessMap,At=!!b.gradientMap,Nt=!!b.alphaMap,zt=b.alphaTest>0,It=!!b.alphaHash,ae=!!b.extensions;let Rt=Ms;b.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Rt=r.toneMapping);const de=jt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Kt={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:lt,fragmentShader:j,defines:b.defines,customVertexShaderID:ft,customFragmentShaderID:yt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:et,batching:Qt,batchingColor:Qt&&F._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&F.instanceColor!==null,instancingMorph:Tt&&F.morphTexture!==null,outputColorSpace:ht===null?r.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Gt,matcap:le,envMap:ce,envMapMode:ce&&k.mapping,envMapPMREM:jt,envMapMaxLod:jt?de.length-1:null,envMapSize:jt?de[0].width:null,aoMap:Le,lightMap:Ue,bumpMap:cn,normalMap:ye,displacementMap:wn,emissiveMap:xn,normalMapObjectSpace:ye&&b.normalMapType===tS,normalMapTangentSpace:ye&&b.normalMapType===z1,packedNormalMap:ye&&b.normalMapType===z1&&xT(b.normalMap.format),metalnessMap:Xe,roughnessMap:Tn,anisotropy:kn,anisotropyMap:ee,clearcoat:Z,clearcoatMap:H,clearcoatNormalMap:L,clearcoatRoughnessMap:nt,diffuseRoughness:An,diffuseRoughnessMap:wt,dispersion:Pe,retroreflection:Te,iridescence:Ct,iridescenceMap:gt,iridescenceThicknessMap:Lt,sheen:dn,sheenColorMap:Pt,sheenRoughnessMap:Mt,specularMap:_t,specularColorMap:Ut,specularIntensityMap:Wt,transmission:ie,transmissionMap:q,thicknessMap:xt,gradientMap:At,opaque:b.transparent===!1&&b.blending===ec&&b.alphaToCoverage===!1,alphaMap:Nt,alphaTest:zt,alphaHash:It,combine:b.combine,mapUv:Gt&&M(b.map.channel),aoMapUv:Le&&M(b.aoMap.channel),lightMapUv:Ue&&M(b.lightMap.channel),bumpMapUv:cn&&M(b.bumpMap.channel),normalMapUv:ye&&M(b.normalMap.channel),displacementMapUv:wn&&M(b.displacementMap.channel),emissiveMapUv:xn&&M(b.emissiveMap.channel),metalnessMapUv:Xe&&M(b.metalnessMap.channel),roughnessMapUv:Tn&&M(b.roughnessMap.channel),anisotropyMapUv:ee&&M(b.anisotropyMap.channel),clearcoatMapUv:H&&M(b.clearcoatMap.channel),clearcoatNormalMapUv:L&&M(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&M(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:wt&&M(b.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&M(b.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&M(b.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&M(b.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&M(b.sheenRoughnessMap.channel),specularMapUv:_t&&M(b.specularMap.channel),specularColorMapUv:Ut&&M(b.specularColorMap.channel),specularIntensityMapUv:Wt&&M(b.specularIntensityMap.channel),transmissionMapUv:q&&M(b.transmissionMap.channel),thicknessMapUv:xt&&M(b.thicknessMap.channel),alphaMapUv:Nt&&M(b.alphaMap.channel),vertexTangents:!!it.attributes.tangent&&(ye||kn),vertexNormals:!!it.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!it.attributes.uv&&(Gt||Nt),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||it.attributes.normal===void 0&&ye===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:dt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:it.attributes.position!==void 0,morphTargets:it.morphAttributes.position!==void 0,morphNormals:it.morphAttributes.normal!==void 0,morphColors:it.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:W,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:Rt,decodeVideoTexture:Gt&&b.map.isVideoTexture===!0&&Ce.getTransfer(b.map.colorSpace)===$e,decodeVideoTextureEmissive:xn&&b.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(b.emissiveMap.colorSpace)===$e,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===oi,flipSided:b.side===Mi,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ae&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&b.extensions.multiDraw===!0||Qt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Kt.vertexUv1s=f.has(1),Kt.vertexUv2s=f.has(2),Kt.vertexUv3s=f.has(3),f.clear(),Kt}function E(b){const R=[];if(b.shaderID?R.push(b.shaderID):(R.push(b.customVertexShaderID),R.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)R.push(P),R.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(_(R,b),S(R,b)),R.push(b.customProgramCacheKey),R.join()}function _(b,R){b.push(R.precision),b.push(R.outputColorSpace),b.push(R.envMapMode),b.push(R.envMapPMREM),b.push(R.envMapMaxLod),b.push(R.envMapSize),b.push(R.mapUv),b.push(R.alphaMapUv),b.push(R.lightMapUv),b.push(R.aoMapUv),b.push(R.bumpMapUv),b.push(R.normalMapUv),b.push(R.displacementMapUv),b.push(R.emissiveMapUv),b.push(R.metalnessMapUv),b.push(R.roughnessMapUv),b.push(R.anisotropyMapUv),b.push(R.clearcoatMapUv),b.push(R.clearcoatNormalMapUv),b.push(R.clearcoatRoughnessMapUv),b.push(R.diffuseRoughnessMapUv),b.push(R.iridescenceMapUv),b.push(R.iridescenceThicknessMapUv),b.push(R.sheenColorMapUv),b.push(R.sheenRoughnessMapUv),b.push(R.specularMapUv),b.push(R.specularColorMapUv),b.push(R.specularIntensityMapUv),b.push(R.transmissionMapUv),b.push(R.thicknessMapUv),b.push(R.combine),b.push(R.fogExp2),b.push(R.sizeAttenuation),b.push(R.morphTargetsCount),b.push(R.numSunLights),b.push(R.numDirLights),b.push(R.numPointLights),b.push(R.numSpotLights),b.push(R.numSpotLightMaps),b.push(R.numHemiLights),b.push(R.numRectAreaLights),b.push(R.numSunLightShadows),b.push(R.numDirLightShadows),b.push(R.numPointLightShadows),b.push(R.numSpotLightShadows),b.push(R.numSpotLightShadowsWithMaps),b.push(R.numLightProbeGrids),b.push(R.shadowMapType),b.push(R.toneMapping),b.push(R.numClippingPlanes),b.push(R.numClipIntersection),b.push(R.depthPacking)}function S(b,R){u.disableAll(),R.instancing&&u.enable(0),R.instancingColor&&u.enable(1),R.instancingMorph&&u.enable(2),R.matcap&&u.enable(3),R.envMap&&u.enable(4),R.normalMapObjectSpace&&u.enable(5),R.normalMapTangentSpace&&u.enable(6),R.clearcoat&&u.enable(7),R.iridescence&&u.enable(8),R.alphaTest&&u.enable(9),R.vertexColors&&u.enable(10),R.vertexAlphas&&u.enable(11),R.vertexUv1s&&u.enable(12),R.vertexUv2s&&u.enable(13),R.vertexUv3s&&u.enable(14),R.vertexTangents&&u.enable(15),R.anisotropy&&u.enable(16),R.alphaHash&&u.enable(17),R.batching&&u.enable(18),R.dispersion&&u.enable(19),R.retroreflection&&u.enable(24),R.diffuseRoughness&&u.enable(25),R.batchingColor&&u.enable(20),R.gradientMap&&u.enable(21),R.packedNormalMap&&u.enable(22),R.vertexNormals&&u.enable(23),b.push(u.mask),u.disableAll(),R.fog&&u.enable(0),R.useFog&&u.enable(1),R.flatShading&&u.enable(2),R.logarithmicDepthBuffer&&u.enable(3),R.reversedDepthBuffer&&u.enable(4),R.skinning&&u.enable(5),R.morphTargets&&u.enable(6),R.morphNormals&&u.enable(7),R.morphColors&&u.enable(8),R.premultipliedAlpha&&u.enable(9),R.shadowMapEnabled&&u.enable(10),R.doubleSided&&u.enable(11),R.flipSided&&u.enable(12),R.useDepthPacking&&u.enable(13),R.dithering&&u.enable(14),R.transmission&&u.enable(15),R.sheen&&u.enable(16),R.opaque&&u.enable(17),R.pointsUvs&&u.enable(18),R.decodeVideoTexture&&u.enable(19),R.decodeVideoTextureEmissive&&u.enable(20),R.alphaToCoverage&&u.enable(21),R.numLightProbeGrids>0&&u.enable(22),R.hasPositionAttribute&&u.enable(23),b.push(u.mask)}function A(b){const R=x[b.type];let P;if(R){const z=Oa[R];P=HS.clone(z.uniforms)}else P=b.uniforms;return P}function N(b,R){let P=g.get(R);return P!==void 0?++P.usedTimes:(P=new pT(r,R,b,o),h.push(P),g.set(R,P)),P}function C(b){if(--b.usedTimes===0){const R=h.indexOf(b);h[R]=h[h.length-1],h.pop(),g.delete(b.cacheKey),b.destroy()}}function D(b){d.remove(b)}function w(){d.dispose()}return{getParameters:y,getProgramCacheKey:E,getUniforms:A,acquireProgram:N,releaseProgram:C,releaseShaderCache:D,programs:h,dispose:w}}function MT(){let r=new WeakMap;function t(u){return r.has(u)}function e(u){let d=r.get(u);return d===void 0&&(d={},r.set(u,d)),d}function a(u){r.delete(u)}function o(u,d,f){r.get(u)[d]=f}function c(){r=new WeakMap}return{has:t,get:e,remove:a,update:o,dispose:c}}function yT(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function Nx(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Lx(){const r=[];let t=0;const e=[],a=[],o=[];function c(){t=0,e.length=0,a.length=0,o.length=0}function u(x){let M=0;return x.isInstancedMesh&&(M+=2),x.isSkinnedMesh&&(M+=1),M}function d(x,M,y,E,_,S){let A=r[t];return A===void 0?(A={id:x.id,object:x,geometry:M,material:y,materialVariant:u(x),groupOrder:E,renderOrder:x.renderOrder,z:_,group:S},r[t]=A):(A.id=x.id,A.object=x,A.geometry=M,A.material=y,A.materialVariant=u(x),A.groupOrder=E,A.renderOrder=x.renderOrder,A.z=_,A.group=S),t++,A}function f(x,M,y,E,_,S,A){A.reversedDepth===!0&&(_=-_);const N=d(x,M,y,E,_,S);y.transmission>0?a.push(N):y.transparent===!0?o.push(N):e.push(N)}function h(x,M,y,E,_,S){const A=d(x,M,y,E,_,S);y.transmission>0?a.unshift(A):y.transparent===!0?o.unshift(A):e.unshift(A)}function g(x,M){e.length>1&&e.sort(x||yT),a.length>1&&a.sort(M||Nx),o.length>1&&o.sort(M||Nx)}function m(){for(let x=t,M=r.length;x<M;x++){const y=r[x];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:a,transparent:o,init:c,push:f,unshift:h,finish:m,sort:g}}function ST(){let r=new WeakMap;function t(a,o){const c=r.get(a);let u;return c===void 0?(u=new Lx,r.set(a,[u])):o>=c.length?(u=new Lx,c.push(u)):u=c[o],u}function e(){r=new WeakMap}return{get:t,dispose:e}}function bT(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new tt,color:new je};break;case"SpotLight":e={position:new tt,direction:new tt,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new tt,color:new je,distance:0,decay:0};break;case"HemisphereLight":e={direction:new tt,skyColor:new je,groundColor:new je};break;case"RectAreaLight":e={color:new je,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return r[t.id]=e,e}}}function ET(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let wT=0;function TT(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function AT(r){const t=new bT,e=ET(),a={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},o=new tt,c=new He,u=new He;function d(h){let g=0,m=0,x=0,M=0,y=0,E=0,_=0,S=0,A=0,N=0,C=0,D=0,w=0,b=0,R=0,P=0;h.sort(TT);for(let F=0,X=h.length;F<X;F++){const V=h[F],it=V.color,$=V.intensity,G=V.distance;let k=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===or?k=V.shadow.map.texture:k=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)g+=it.r*$,m+=it.g*$,x+=it.b*$;else if(V.isSunLight){const Q=t.get(V);if(Q.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const et=V.shadow,st=e.get(V);st.shadowIntensity=et.intensity,st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),a.sunShadow[y]=st,a.sunShadowMap[y]=k;const I=et.getViewportCount();for(let W=0;W<I;W++)a.sunShadowMatrix[E+W]=et.getMatrix(W),a.sunShadowCascade[E+W]=et._cascadeData[W];E+=I,y++}a.sun[M]=Q,M++}else if(V.isDirectionalLight){const Q=t.get(V);if(Q.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const et=V.shadow,st=e.get(V);st.shadowIntensity=et.intensity,st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize=et.mapSize,a.directionalShadow[_]=st,a.directionalShadowMap[_]=k,a.directionalShadowMatrix[_]=V.shadow.matrix,D++}a.directional[_]=Q,_++}else if(V.isSpotLight){const Q=t.get(V);Q.position.setFromMatrixPosition(V.matrixWorld),Q.color.copy(it).multiplyScalar($),Q.distance=G,Q.coneCos=Math.cos(V.angle),Q.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),Q.decay=V.decay,a.spot[A]=Q;const et=V.shadow;if(V.map&&(a.spotLightMap[R]=V.map,R++,et.updateMatrices(V),V.castShadow&&P++),a.spotLightMatrix[A]=et.matrix,V.castShadow){const st=e.get(V);st.shadowIntensity=et.intensity,st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize=et.mapSize,a.spotShadow[A]=st,a.spotShadowMap[A]=k,b++}A++}else if(V.isRectAreaLight){const Q=t.get(V);Q.color.copy(it).multiplyScalar($),Q.halfWidth.set(V.width*.5,0,0),Q.halfHeight.set(0,V.height*.5,0),a.rectArea[N]=Q,N++}else if(V.isPointLight){const Q=t.get(V);if(Q.color.copy(V.color).multiplyScalar(V.intensity),Q.distance=V.distance,Q.decay=V.decay,V.castShadow){const et=V.shadow,st=e.get(V);st.shadowIntensity=et.intensity,st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize=et.mapSize,st.shadowCameraNear=et.camera.near,st.shadowCameraFar=et.camera.far,a.pointShadow[S]=st,a.pointShadowMap[S]=k,a.pointShadowMatrix[S]=V.shadow.matrix,w++}a.point[S]=Q,S++}else if(V.isHemisphereLight){const Q=t.get(V);Q.skyColor.copy(V.color).multiplyScalar($),Q.groundColor.copy(V.groundColor).multiplyScalar($),a.hemi[C]=Q,C++}}N>0&&(r.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=kt.LTC_FLOAT_1,a.rectAreaLTC2=kt.LTC_FLOAT_2):(a.rectAreaLTC1=kt.LTC_HALF_1,a.rectAreaLTC2=kt.LTC_HALF_2)),a.ambient[0]=g,a.ambient[1]=m,a.ambient[2]=x;const z=a.hash;(z.sunLength!==M||z.directionalLength!==_||z.pointLength!==S||z.spotLength!==A||z.rectAreaLength!==N||z.hemiLength!==C||z.numSunShadows!==y||z.numDirectionalShadows!==D||z.numPointShadows!==w||z.numSpotShadows!==b||z.numSpotMaps!==R)&&(a.sun.length=M,a.directional.length=_,a.spot.length=A,a.rectArea.length=N,a.point.length=S,a.hemi.length=C,a.sunShadow.length=y,a.sunShadowMap.length=y,a.sunShadowMatrix.length=E,a.sunShadowCascade.length=E,a.directionalShadow.length=D,a.directionalShadowMap.length=D,a.directionalShadowMatrix.length=D,a.pointShadow.length=w,a.pointShadowMap.length=w,a.pointShadowMatrix.length=w,a.spotShadow.length=b,a.spotShadowMap.length=b,a.spotLightMatrix.length=b+R-P,a.spotLightMap.length=R,a.numSpotLightShadowsWithMaps=P,z.sunLength=M,z.directionalLength=_,z.pointLength=S,z.spotLength=A,z.rectAreaLength=N,z.hemiLength=C,z.numSunShadows=y,z.numDirectionalShadows=D,z.numPointShadows=w,z.numSpotShadows=b,z.numSpotMaps=R,a.version=wT++)}function f(h,g){let m=0,x=0,M=0,y=0,E=0,_=0;const S=g.matrixWorldInverse;for(let A=0,N=h.length;A<N;A++){const C=h[A];if(C.isSunLight){const D=a.sun[m];D.direction.setFromMatrixPosition(C.matrixWorld),D.direction.transformDirection(S),m++}else if(C.isDirectionalLight){const D=a.directional[x];D.direction.setFromMatrixPosition(C.matrixWorld),o.setFromMatrixPosition(C.target.matrixWorld),D.direction.sub(o),D.direction.transformDirection(S),x++}else if(C.isSpotLight){const D=a.spot[y];D.position.setFromMatrixPosition(C.matrixWorld),D.position.applyMatrix4(S),D.direction.setFromMatrixPosition(C.matrixWorld),o.setFromMatrixPosition(C.target.matrixWorld),D.direction.sub(o),D.direction.transformDirection(S),y++}else if(C.isRectAreaLight){const D=a.rectArea[E];D.position.setFromMatrixPosition(C.matrixWorld),D.position.applyMatrix4(S),u.identity(),c.copy(C.matrixWorld),c.premultiply(S),u.extractRotation(c),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),D.halfWidth.applyMatrix4(u),D.halfHeight.applyMatrix4(u),E++}else if(C.isPointLight){const D=a.point[M];D.position.setFromMatrixPosition(C.matrixWorld),D.position.applyMatrix4(S),M++}else if(C.isHemisphereLight){const D=a.hemi[_];D.direction.setFromMatrixPosition(C.matrixWorld),D.direction.transformDirection(S),_++}}}return{setup:d,setupView:f,state:a}}function Ux(r){const t=new AT(r),e=[],a=[],o=[];function c(m){g.camera=m,e.length=0,a.length=0,o.length=0}function u(m){m.isLightProbeGrid?o.push(m):e.push(m)}function d(m){a.push(m)}function f(){t.setup(e),o.sort((m,x)=>m.priority-x.priority||m.id-x.id)}function h(m){t.setupView(e,m)}const g={lightsArray:e,shadowsArray:a,lightProbeGridArray:o,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:g,setupLights:f,setupLightsView:h,pushLight:u,pushShadow:d}}function RT(r){let t=new WeakMap;function e(o,c=0){const u=t.get(o);let d;return u===void 0?(d=new Ux(r),t.set(o,[d])):c>=u.length?(d=new Ux(r),u.push(d)):d=u[c],d}function a(){t=new WeakMap}return{get:e,dispose:a}}const CT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DT=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,NT=[new tt(1,0,0),new tt(-1,0,0),new tt(0,1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1)],LT=[new tt(0,-1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1),new tt(0,-1,0),new tt(0,-1,0)],Px=new He,Xl=new tt,M0=new tt;function UT(r,t,e){let a=new Tf;const o=new ve,c=new ve,u=new rn,d=new qS,f=new WS,h={},g=e.maxTextureSize,m={[Ir]:Mi,[Mi]:Ir,[oi]:oi},x=new yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:CT,fragmentShader:DT}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const y=new Yn;y.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new te(y,x),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lf;let S=this.type;this.render=function(w,b,R){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||w.length===0)return;this.type===Uy&&(fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lf);const P=r.getRenderTarget(),z=r.getActiveCubeFace(),F=r.getActiveMipmapLevel(),X=r.state;X.setBlending(Go),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const V=S!==this.type;V&&b.traverse(function(it){it.material&&(Array.isArray(it.material)?it.material.forEach($=>$.needsUpdate=!0):it.material.needsUpdate=!0)});for(let it=0,$=w.length;it<$;it++){const G=w[it],k=G.shadow;if(k===void 0){fe("WebGLShadowMap:",G,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;o.copy(k.mapSize);const Q=k.getFrameExtents();o.multiply(Q),c.copy(k.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(c.x=Math.floor(g/Q.x),o.x=c.x*Q.x,k.mapSize.x=c.x),o.y>g&&(c.y=Math.floor(g/Q.y),o.y=c.y*Q.y,k.mapSize.y=c.y));const et=r.state.buffers.depth.getReversed();if(k.camera._reversedDepth=et,k.map===null||V===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ql){if(G.isPointLight){fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new di(o.x,o.y,{format:or,type:Ma,minFilter:Un,magFilter:Un,generateMipmaps:!1}),k.map.texture.name=G.name+".shadowMap",k.map.depthTexture=new lr(o.x,o.y,ga),k.map.depthTexture.name=G.name+".shadowMapDepth",k.map.depthTexture.format=bs,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=hn,k.map.depthTexture.magFilter=hn}else G.isPointLight?(k.map=new Op(o.x),k.map.depthTexture=new W_(o.x,Ba)):(k.map=new di(o.x,o.y),k.map.depthTexture=new lr(o.x,o.y,Ba)),k.map.depthTexture.name=G.name+".shadowMap",k.map.depthTexture.format=bs,this.type===lf?(k.map.depthTexture.compareFunction=et?U_:Rp,k.map.depthTexture.minFilter=Un,k.map.depthTexture.magFilter=Un):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=hn,k.map.depthTexture.magFilter=hn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==o.x||k.map.height!==o.y)&&k.map.setSize(o.x,o.y);const st=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();G.isPointLight!==!0&&k.updateMatrices(G,R);const I=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:R.layers;for(let W=0;W<st;W++){const lt=k.getCamera(W);if(G.isPointLight){const j=k.camera,ft=k.matrix,yt=G.distance||j.far;yt!==j.far&&(j.far=yt,j.updateProjectionMatrix()),Xl.setFromMatrixPosition(G.matrixWorld),j.position.copy(Xl),M0.copy(j.position),M0.add(NT[W]),j.up.copy(LT[W]),j.lookAt(M0),j.updateMatrixWorld(),ft.makeTranslation(-Xl.x,-Xl.y,-Xl.z),Px.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Px,j.coordinateSystem,j.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)r.setRenderTarget(k.map,W),r.clear();else{W===0&&(r.setRenderTarget(k.map),r.clear());const j=k.getViewport(W);u.set(c.x*j.x,c.y*j.y,c.x*j.z,c.y*j.w),X.viewport(u)}a=k.getFrustum(W),C(b,R,lt,G,I,this.type)}k.isPointLightShadow!==!0&&this.type===Ql&&A(k,R),k.needsUpdate=!1}S=this.type,_.needsUpdate=!1,r.setRenderTarget(P,z,F)};function A(w,b){const R=t.update(E);x.defines.VSM_SAMPLES!==w.blurSamples&&(x.defines.VSM_SAMPLES=w.blurSamples,M.defines.VSM_SAMPLES=w.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),w.mapPass===null?w.mapPass=new di(o.x,o.y,{format:or,type:Ma}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),x.uniforms.shadow_pass.value=w.map.depthTexture,x.uniforms.resolution.value.set(w.map.width,w.map.height),x.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(b,null,R,x,E,null),M.uniforms.shadow_pass.value=w.mapPass.texture,M.uniforms.resolution.value.set(w.map.width,w.map.height),M.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(b,null,R,M,E,null)}function N(w,b,R,P){let z=null;const F=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)z=F;else if(z=R.isPointLight===!0?f:d,r.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const X=z.uuid,V=b.uuid;let it=h[X];it===void 0&&(it={},h[X]=it);let $=it[V];$===void 0&&($=z.clone(),it[V]=$,b.addEventListener("dispose",D)),z=$}if(z.visible=b.visible,z.wireframe=b.wireframe,P===Ql?z.side=b.shadowSide!==null?b.shadowSide:b.side:z.side=b.shadowSide!==null?b.shadowSide:m[b.side],z.alphaMap=b.alphaMap,z.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,z.map=b.map,z.clipShadows=b.clipShadows,z.clippingPlanes=b.clippingPlanes,z.clipIntersection=b.clipIntersection,z.displacementMap=b.displacementMap,z.displacementScale=b.displacementScale,z.displacementBias=b.displacementBias,z.wireframeLinewidth=b.wireframeLinewidth,z.linewidth=b.linewidth,R.isPointLight===!0&&z.isMeshDistanceMaterial===!0){const X=r.properties.get(z);X.light=R}return z}function C(w,b,R,P,z,F){if(w.visible===!1)return;if(w.layers.test(z)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&F===Ql)&&(!w.frustumCulled||w.intersectsFrustum(a))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const it=t.update(w),$=w.material;if(Array.isArray($)){const G=it.groups;for(let k=0,Q=G.length;k<Q;k++){const et=G[k],st=$[et.materialIndex];if(st&&st.visible){const I=N(w,st,P,F);w.onBeforeShadow(r,w,b,R,it,I,et),r.renderBufferDirect(R,null,it,I,w,et),w.onAfterShadow(r,w,b,R,it,I,et)}}}else if($.visible){const G=N(w,$,P,F);w.onBeforeShadow(r,w,b,R,it,G,null),r.renderBufferDirect(R,null,it,G,w,null),w.onAfterShadow(r,w,b,R,it,G,null)}}const V=w.children;for(let it=0,$=V.length;it<$;it++)C(V[it],b,R,P,z,F)}function D(w){w.target.removeEventListener("dispose",D);for(const R in h){const P=h[R],z=w.target.uuid;z in P&&(P[z].dispose(),delete P[z])}}}function PT(r,t){function e(){let q=!1;const xt=new rn;let At=null;const Nt=new rn(0,0,0,0);return{setMask:function(zt){At!==zt&&!q&&(r.colorMask(zt,zt,zt,zt),At=zt)},setLocked:function(zt){q=zt},setClear:function(zt,It,ae,Rt,de){de===!0&&(zt*=Rt,It*=Rt,ae*=Rt),xt.set(zt,It,ae,Rt),Nt.equals(xt)===!1&&(r.clearColor(zt,It,ae,Rt),Nt.copy(xt))},reset:function(){q=!1,At=null,Nt.set(-1,0,0,0)}}}function a(){let q=!1,xt=!1,At=null,Nt=null,zt=null;return{setReversed:function(It){if(xt!==It){const ae=t.get("EXT_clip_control");It?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),xt=It;const Rt=zt;zt=null,this.setClear(Rt)}},getReversed:function(){return xt},setTest:function(It){It?dt(r.DEPTH_TEST):Tt(r.DEPTH_TEST)},setMask:function(It){At!==It&&!q&&(r.depthMask(It),At=It)},setFunc:function(It){if(xt&&(It=uS[It]),Nt!==It){switch(It){case D0:r.depthFunc(r.NEVER);break;case N0:r.depthFunc(r.ALWAYS);break;case L0:r.depthFunc(r.LESS);break;case sc:r.depthFunc(r.LEQUAL);break;case U0:r.depthFunc(r.EQUAL);break;case P0:r.depthFunc(r.GEQUAL);break;case O0:r.depthFunc(r.GREATER);break;case z0:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Nt=It}},setLocked:function(It){q=It},setClear:function(It){zt!==It&&(zt=It,xt&&(It=1-It),r.clearDepth(It))},reset:function(){q=!1,At=null,Nt=null,zt=null,xt=!1}}}function o(){let q=!1,xt=null,At=null,Nt=null,zt=null,It=null,ae=null,Rt=null,de=null;return{setTest:function(Kt){q||(Kt?dt(r.STENCIL_TEST):Tt(r.STENCIL_TEST))},setMask:function(Kt){xt!==Kt&&!q&&(r.stencilMask(Kt),xt=Kt)},setFunc:function(Kt,Ft,pe){(At!==Kt||Nt!==Ft||zt!==pe)&&(r.stencilFunc(Kt,Ft,pe),At=Kt,Nt=Ft,zt=pe)},setOp:function(Kt,Ft,pe){(It!==Kt||ae!==Ft||Rt!==pe)&&(r.stencilOp(Kt,Ft,pe),It=Kt,ae=Ft,Rt=pe)},setLocked:function(Kt){q=Kt},setClear:function(Kt){de!==Kt&&(r.clearStencil(Kt),de=Kt)},reset:function(){q=!1,xt=null,At=null,Nt=null,zt=null,It=null,ae=null,Rt=null,de=null}}}const c=new e,u=new a,d=new o;let f={};const h=new WeakMap;let g={},m={},x={},M=new WeakMap,y=[],E=null,_=!1,S=null,A=null,N=null,C=null,D=null,w=null,b=null,R=new je(0,0,0),P=0,z=!1,F=null,X=null,V=null,it=null,$=null;const G=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,Q=0;const et=r.getParameter(r.VERSION);et.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(et)[1]),k=Q>=1):et.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),k=Q>=2);let st=null,I={};const W=r.getParameter(r.SCISSOR_BOX),lt=r.getParameter(r.VIEWPORT),j=new rn().fromArray(W),ft=new rn().fromArray(lt);function yt(q,xt,At,Nt){const zt=new Uint8Array(4),It=r.createTexture();r.bindTexture(q,It),r.texParameteri(q,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(q,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ae=0;ae<At;ae++)q===r.TEXTURE_3D||q===r.TEXTURE_2D_ARRAY?r.texImage3D(xt,0,r.RGBA,1,1,Nt,0,r.RGBA,r.UNSIGNED_BYTE,zt):r.texImage2D(xt+ae,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,zt);return It}const ht={};ht[r.TEXTURE_2D]=yt(r.TEXTURE_2D,r.TEXTURE_2D,1),ht[r.TEXTURE_CUBE_MAP]=yt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[r.TEXTURE_2D_ARRAY]=yt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ht[r.TEXTURE_3D]=yt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),c.setClear(0,0,0,1),u.setClear(1),d.setClear(0),dt(r.DEPTH_TEST),u.setFunc(sc),ye(!1),wn(L1),dt(r.CULL_FACE),Ue(Go);function dt(q){g[q]!==!0&&(r.enable(q),g[q]=!0)}function Tt(q){g[q]!==!1&&(r.disable(q),g[q]=!1)}function Qt(q,xt){return q===r.FRAMEBUFFER?x[r.DRAW_FRAMEBUFFER]===xt&&x[r.READ_FRAMEBUFFER]===xt?!1:(r.bindFramebuffer(r.FRAMEBUFFER,xt),x[r.DRAW_FRAMEBUFFER]=xt,x[r.READ_FRAMEBUFFER]=xt,!0):x[q]===xt?!1:(r.bindFramebuffer(q,xt),x[q]=xt,!0)}function Gt(q){return q===r.FRAMEBUFFER&&(q=r.DRAW_FRAMEBUFFER),x[q]||null}function le(q,xt){let At=y,Nt=!1;if(q){At=M.get(xt),At===void 0&&(At=[],M.set(xt,At));const zt=q.textures;if(At.length!==zt.length||At[0]!==r.COLOR_ATTACHMENT0){for(let It=0,ae=zt.length;It<ae;It++)At[It]=r.COLOR_ATTACHMENT0+It;At.length=zt.length,Nt=!0}}else At[0]!==r.BACK&&(At[0]=r.BACK,Nt=!0);Nt&&r.drawBuffers(At)}function ce(q){return E!==q?(r.useProgram(q),E=q,!0):!1}const jt={[Io]:r.FUNC_ADD,[Py]:r.FUNC_SUBTRACT,[Oy]:r.FUNC_REVERSE_SUBTRACT};jt[zy]=r.MIN,jt[Iy]=r.MAX;const Le={[Fy]:r.ZERO,[C0]:r.ONE,[By]:r.SRC_COLOR,[m_]:r.SRC_ALPHA,[Wy]:r.SRC_ALPHA_SATURATE,[Vy]:r.DST_COLOR,[Gy]:r.DST_ALPHA,[Hy]:r.ONE_MINUS_SRC_COLOR,[v_]:r.ONE_MINUS_SRC_ALPHA,[qy]:r.ONE_MINUS_DST_COLOR,[ky]:r.ONE_MINUS_DST_ALPHA,[Xy]:r.CONSTANT_COLOR,[Yy]:r.ONE_MINUS_CONSTANT_COLOR,[jy]:r.CONSTANT_ALPHA,[Zy]:r.ONE_MINUS_CONSTANT_ALPHA};function Ue(q,xt,At,Nt,zt,It,ae,Rt,de,Kt){if(q===Go){_===!0&&(Tt(r.BLEND),_=!1);return}if(_===!1&&(dt(r.BLEND),_=!0),q!==p_){if(q!==S||Kt!==z){if((A!==Io||D!==Io)&&(r.blendEquation(r.FUNC_ADD),A=Io,D=Io),Kt)switch(q){case ec:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case _f:r.blendFunc(r.ONE,r.ONE);break;case U1:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case P1:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:qe("WebGLState: Invalid blending: ",q);break}else switch(q){case ec:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case _f:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case U1:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case P1:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",q);break}N=null,C=null,w=null,b=null,R.set(0,0,0),P=0,S=q,z=Kt}return}zt=zt||xt,It=It||At,ae=ae||Nt,(xt!==A||zt!==D)&&(r.blendEquationSeparate(jt[xt],jt[zt]),A=xt,D=zt),(At!==N||Nt!==C||It!==w||ae!==b)&&(r.blendFuncSeparate(Le[At],Le[Nt],Le[It],Le[ae]),N=At,C=Nt,w=It,b=ae),(Rt.equals(R)===!1||de!==P)&&(r.blendColor(Rt.r,Rt.g,Rt.b,de),R.copy(Rt),P=de),S=q,z=!1}function cn(q,xt){q.side===oi?Tt(r.CULL_FACE):dt(r.CULL_FACE);let At=q.side===Mi;xt&&(At=!At),ye(At),q.blending===ec&&q.transparent===!1?Ue(Go):Ue(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),u.setFunc(q.depthFunc),u.setTest(q.depthTest),u.setMask(q.depthWrite),c.setMask(q.colorWrite);const Nt=q.stencilWrite;d.setTest(Nt),Nt&&(d.setMask(q.stencilWriteMask),d.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),d.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Xe(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?dt(r.SAMPLE_ALPHA_TO_COVERAGE):Tt(r.SAMPLE_ALPHA_TO_COVERAGE)}function ye(q){F!==q&&(q?r.frontFace(r.CW):r.frontFace(r.CCW),F=q)}function wn(q){q!==Ny?(dt(r.CULL_FACE),q!==X&&(q===L1?r.cullFace(r.BACK):q===Ly?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Tt(r.CULL_FACE),X=q}function xn(q){q!==V&&(k&&r.lineWidth(q),V=q)}function Xe(q,xt,At){q?(dt(r.POLYGON_OFFSET_FILL),(it!==xt||$!==At)&&(it=xt,$=At,u.getReversed()&&(xt=-xt,At=-At),r.polygonOffset(xt,At))):Tt(r.POLYGON_OFFSET_FILL)}function Tn(q){q?dt(r.SCISSOR_TEST):Tt(r.SCISSOR_TEST)}function kn(q){q===void 0&&(q=r.TEXTURE0+G-1),st!==q&&(r.activeTexture(q),st=q)}function Z(q,xt,At){At===void 0&&(st===null?At=r.TEXTURE0+G-1:At=st);let Nt=I[At];Nt===void 0&&(Nt={type:void 0,texture:void 0},I[At]=Nt),(Nt.type!==q||Nt.texture!==xt)&&(st!==At&&(r.activeTexture(At),st=At),r.bindTexture(q,xt||ht[q]),Nt.type=q,Nt.texture=xt)}function An(){const q=I[st];q!==void 0&&q.type!==void 0&&(r.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Pe(){try{r.compressedTexImage2D(...arguments)}catch(q){qe("WebGLState:",q)}}function Te(){try{r.compressedTexImage3D(...arguments)}catch(q){qe("WebGLState:",q)}}function Ct(){try{r.texSubImage2D(...arguments)}catch(q){qe("WebGLState:",q)}}function dn(){try{r.texSubImage3D(...arguments)}catch(q){qe("WebGLState:",q)}}function ie(){try{r.compressedTexSubImage2D(...arguments)}catch(q){qe("WebGLState:",q)}}function ee(){try{r.compressedTexSubImage3D(...arguments)}catch(q){qe("WebGLState:",q)}}function H(){try{r.texStorage2D(...arguments)}catch(q){qe("WebGLState:",q)}}function L(){try{r.texStorage3D(...arguments)}catch(q){qe("WebGLState:",q)}}function nt(){try{r.texImage2D(...arguments)}catch(q){qe("WebGLState:",q)}}function wt(){try{r.texImage3D(...arguments)}catch(q){qe("WebGLState:",q)}}function gt(q){return m[q]!==void 0?m[q]:r.getParameter(q)}function Lt(q,xt){m[q]!==xt&&(r.pixelStorei(q,xt),m[q]=xt)}function Pt(q){j.equals(q)===!1&&(r.scissor(q.x,q.y,q.z,q.w),j.copy(q))}function Mt(q){ft.equals(q)===!1&&(r.viewport(q.x,q.y,q.z,q.w),ft.copy(q))}function _t(q,xt){let At=h.get(xt);At===void 0&&(At=new WeakMap,h.set(xt,At));let Nt=At.get(q);Nt===void 0&&(Nt=r.getUniformBlockIndex(xt,q.name),r.uniformBlockBinding(xt,Nt,Nt),At.set(q,Nt))}function Ut(q,xt,At){const zt=h.get(xt).get(q);f[zt]!==At&&(r.bindBufferBase(r.UNIFORM_BUFFER,zt,At),f[zt]=At)}function Wt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),u.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),g={},m={},st=null,I={},x={},f={},M=new WeakMap,y=[],E=null,_=!1,S=null,A=null,N=null,C=null,D=null,w=null,b=null,R=new je(0,0,0),P=0,z=!1,F=null,X=null,V=null,it=null,$=null,j.set(0,0,r.canvas.width,r.canvas.height),ft.set(0,0,r.canvas.width,r.canvas.height),c.reset(),u.reset(),d.reset()}return{buffers:{color:c,depth:u,stencil:d},enable:dt,disable:Tt,bindFramebuffer:Qt,getBoundFramebuffer:Gt,drawBuffers:le,useProgram:ce,setBlending:Ue,setMaterial:cn,setFlipSided:ye,setCullFace:wn,setLineWidth:xn,setPolygonOffset:Xe,setScissorTest:Tn,activeTexture:kn,bindTexture:Z,unbindTexture:An,compressedTexImage2D:Pe,compressedTexImage3D:Te,texImage2D:nt,texImage3D:wt,pixelStorei:Lt,getParameter:gt,updateUBOMapping:_t,uniformBlockBinding:Ut,texStorage2D:H,texStorage3D:L,texSubImage2D:Ct,texSubImage3D:dn,compressedTexSubImage2D:ie,compressedTexSubImage3D:ee,scissor:Pt,viewport:Mt,reset:Wt}}function OT(r,t,e,a,o,c,u){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ve,g=new WeakMap,m=new Set;let x;const M=new WeakMap,y=new Set,E=new FinalizationRegistry(H=>y.delete(H));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(H,L){return _?new OffscreenCanvas(H,L):Ef("canvas")}function A(H,L,nt){let wt=1;const gt=ee(H);if((gt.width>nt||gt.height>nt)&&(wt=nt/Math.max(gt.width,gt.height)),wt<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){const Lt=Math.floor(wt*gt.width),Pt=Math.floor(wt*gt.height);x===void 0&&(x=S(Lt,Pt));const Mt=L?S(Lt,Pt):x;return Mt.width=Lt,Mt.height=Pt,Mt.getContext("2d").drawImage(H,0,0,Lt,Pt),fe("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+Lt+"x"+Pt+")."),Mt}else return"data"in H&&fe("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),H;return H}function N(H){return H.type===ga&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:H.generateMipmaps}function C(H){r.generateMipmap(H)}function D(H){return H.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?r.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function w(H,L,nt,wt,gt,Lt=!1){if(H!==null){if(r[H]!==void 0)return r[H];fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let Pt;wt&&(Pt=t.get("EXT_texture_norm16"),Pt||fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Mt=L;if(L===r.RED&&(nt===r.FLOAT&&(Mt=r.R32F),nt===r.HALF_FLOAT&&(Mt=r.R16F),nt===r.UNSIGNED_BYTE&&(Mt=r.R8),nt===r.UNSIGNED_SHORT&&Pt&&(Mt=Pt.R16_EXT),nt===r.SHORT&&Pt&&(Mt=Pt.R16_SNORM_EXT)),L===r.RED_INTEGER&&(nt===r.UNSIGNED_BYTE&&(Mt=r.R8UI),nt===r.UNSIGNED_SHORT&&(Mt=r.R16UI),nt===r.UNSIGNED_INT&&(Mt=r.R32UI),nt===r.BYTE&&(Mt=r.R8I),nt===r.SHORT&&(Mt=r.R16I),nt===r.INT&&(Mt=r.R32I)),L===r.RG&&(nt===r.FLOAT&&(Mt=r.RG32F),nt===r.HALF_FLOAT&&(Mt=r.RG16F),nt===r.UNSIGNED_BYTE&&(Mt=r.RG8),nt===r.UNSIGNED_SHORT&&Pt&&(Mt=Pt.RG16_EXT),nt===r.SHORT&&Pt&&(Mt=Pt.RG16_SNORM_EXT)),L===r.RG_INTEGER&&(nt===r.UNSIGNED_BYTE&&(Mt=r.RG8UI),nt===r.UNSIGNED_SHORT&&(Mt=r.RG16UI),nt===r.UNSIGNED_INT&&(Mt=r.RG32UI),nt===r.BYTE&&(Mt=r.RG8I),nt===r.SHORT&&(Mt=r.RG16I),nt===r.INT&&(Mt=r.RG32I)),L===r.RGB_INTEGER&&(nt===r.UNSIGNED_BYTE&&(Mt=r.RGB8UI),nt===r.UNSIGNED_SHORT&&(Mt=r.RGB16UI),nt===r.UNSIGNED_INT&&(Mt=r.RGB32UI),nt===r.BYTE&&(Mt=r.RGB8I),nt===r.SHORT&&(Mt=r.RGB16I),nt===r.INT&&(Mt=r.RGB32I)),L===r.RGBA_INTEGER&&(nt===r.UNSIGNED_BYTE&&(Mt=r.RGBA8UI),nt===r.UNSIGNED_SHORT&&(Mt=r.RGBA16UI),nt===r.UNSIGNED_INT&&(Mt=r.RGBA32UI),nt===r.BYTE&&(Mt=r.RGBA8I),nt===r.SHORT&&(Mt=r.RGBA16I),nt===r.INT&&(Mt=r.RGBA32I)),L===r.RGB&&(nt===r.UNSIGNED_SHORT&&Pt&&(Mt=Pt.RGB16_EXT),nt===r.SHORT&&Pt&&(Mt=Pt.RGB16_SNORM_EXT),nt===r.UNSIGNED_INT_5_9_9_9_REV&&(Mt=r.RGB9_E5),nt===r.UNSIGNED_INT_10F_11F_11F_REV&&(Mt=r.R11F_G11F_B10F)),L===r.RGBA){const _t=Lt?Sf:Ce.getTransfer(gt);nt===r.FLOAT&&(Mt=r.RGBA32F),nt===r.HALF_FLOAT&&(Mt=r.RGBA16F),nt===r.UNSIGNED_BYTE&&(Mt=_t===$e?r.SRGB8_ALPHA8:r.RGBA8),nt===r.UNSIGNED_SHORT&&Pt&&(Mt=Pt.RGBA16_EXT),nt===r.SHORT&&Pt&&(Mt=Pt.RGBA16_SNORM_EXT),nt===r.UNSIGNED_SHORT_4_4_4_4&&(Mt=r.RGBA4),nt===r.UNSIGNED_SHORT_5_5_5_1&&(Mt=r.RGB5_A1)}return(Mt===r.R16F||Mt===r.R32F||Mt===r.RG16F||Mt===r.RG32F||Mt===r.RGBA16F||Mt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Mt}function b(H,L){let nt;return H?L===null||L===Ba||L===Vo?nt=r.DEPTH24_STENCIL8:L===ga?nt=r.DEPTH32F_STENCIL8:L===oc&&(nt=r.DEPTH24_STENCIL8,fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Ba||L===Vo?nt=r.DEPTH_COMPONENT24:L===ga?nt=r.DEPTH_COMPONENT32F:L===oc&&(nt=r.DEPTH_COMPONENT16),nt}function R(H,L){return N(H)===!0||H.isFramebufferTexture&&H.minFilter!==hn&&H.minFilter!==Un?Math.log2(Math.max(L.width,L.height))+1:H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?L.mipmaps.length:1}function P(H){const L=new WeakRef(H);a.get(H).__ref=L,y.add(L),E.register(H,L,L)}function z(H){const L=a.get(H).__ref;L!==void 0&&(y.delete(L),E.unregister(L))}function F(H){V(H.target)}function X(H){it(H.target)}function V(H){H.removeEventListener("dispose",F),z(H),G(H),H.isVideoTexture&&g.delete(H),H.isHTMLTexture&&m.delete(H)}function it(H){H.removeEventListener("dispose",X),z(H),Q(H)}function $(){for(const H of y){const L=H.deref();L!==void 0&&(L.isRenderTarget===!0?it(L):V(L))}y.clear(),m.clear()}function G(H){const L=a.get(H);if(L.__webglInit===void 0)return;const nt=H.source,wt=M.get(nt);if(wt){const gt=wt[L.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&k(H),Object.keys(wt).length===0&&M.delete(nt)}a.remove(H)}function k(H){const L=a.get(H);r.deleteTexture(L.__webglTexture);const nt=H.source,wt=M.get(nt);delete wt[L.__cacheKey],u.memory.textures--}function Q(H){const L=a.get(H);L.__depthDisposeCallback&&L.__depthDisposeCallback();const nt=H.depthTexture;if(nt&&nt.renderTarget===H&&V(nt),H.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(L.__webglFramebuffer[gt]))for(let Lt=0;Lt<L.__webglFramebuffer[gt].length;Lt++)r.deleteFramebuffer(L.__webglFramebuffer[gt][Lt]);else r.deleteFramebuffer(L.__webglFramebuffer[gt]);L.__webglDepthbuffer&&r.deleteRenderbuffer(L.__webglDepthbuffer[gt])}else{if(Array.isArray(L.__webglFramebuffer))for(let gt=0;gt<L.__webglFramebuffer.length;gt++)r.deleteFramebuffer(L.__webglFramebuffer[gt]);else r.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&r.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&r.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let gt=0;gt<L.__webglColorRenderbuffer.length;gt++)L.__webglColorRenderbuffer[gt]&&r.deleteRenderbuffer(L.__webglColorRenderbuffer[gt]);L.__webglDepthRenderbuffer&&r.deleteRenderbuffer(L.__webglDepthRenderbuffer)}const wt=H.textures;for(let gt=0,Lt=wt.length;gt<Lt;gt++){const Pt=a.get(wt[gt]);Pt.__webglTexture&&(r.deleteTexture(Pt.__webglTexture),u.memory.textures--),a.remove(wt[gt])}a.remove(H)}let et=0;function st(){et=0}function I(){return et}function W(H){et=H}function lt(){const H=et;return H>=o.maxTextures&&fe("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+o.maxTextures),et+=1,H}function j(H){const L=[];return L.push(H.wrapS),L.push(H.wrapT),L.push(H.wrapR||0),L.push(H.magFilter),L.push(H.minFilter),L.push(H.anisotropy),L.push(H.internalFormat),L.push(H.format),L.push(H.type),L.push(H.generateMipmaps),L.push(H.mipmapsAutoUpdate),L.push(H.premultiplyAlpha),L.push(H.flipY),L.push(H.unpackAlignment),L.push(H.colorSpace),L.join()}function ft(H,L){const nt=a.get(H);if(H.isVideoTexture&&dn(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&nt.__version!==H.version){const wt=H.image;if(wt===null)fe("WebGLRenderer: Texture marked for update but no image data found.");else if(wt.complete===!1)fe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ue(nt,H,L);return}}else H.isExternalTexture&&(nt.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,nt.__webglTexture,r.TEXTURE0+L)}function yt(H,L){const nt=a.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&nt.__version!==H.version){Ue(nt,H,L);return}else H.isExternalTexture&&(nt.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,nt.__webglTexture,r.TEXTURE0+L)}function ht(H,L){const nt=a.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&nt.__version!==H.version){Ue(nt,H,L);return}e.bindTexture(r.TEXTURE_3D,nt.__webglTexture,r.TEXTURE0+L)}function dt(H,L){const nt=a.get(H);if(H.version>0&&nt.__version!==H.version){cn(nt,H,L);return}e.bindTexture(r.TEXTURE_CUBE_MAP,nt.__webglTexture,r.TEXTURE0+L)}const Tt={[rc]:r.REPEAT,[Fa]:r.CLAMP_TO_EDGE,[I0]:r.MIRRORED_REPEAT},Qt={[hn]:r.NEAREST,[Xd]:r.NEAREST_MIPMAP_NEAREST,[O1]:r.NEAREST_MIPMAP_LINEAR,[Un]:r.LINEAR,[Jy]:r.LINEAR_MIPMAP_NEAREST,[Ss]:r.LINEAR_MIPMAP_LINEAR},Gt={[nS]:r.NEVER,[P_]:r.ALWAYS,[iS]:r.LESS,[Rp]:r.LEQUAL,[aS]:r.EQUAL,[U_]:r.GEQUAL,[sS]:r.GREATER,[rS]:r.NOTEQUAL};function le(H,L){let nt=L.magFilter,wt=L.minFilter;if(L.type===ga&&L.format!==bs&&L.format!==gs&&t.has("OES_texture_float_linear")===!1&&((nt!==hn||wt!==hn&&wt!==Xd)&&_s("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),nt=hn,wt=wt!==hn&&wt!==Un&&L.mipmaps.length>0?Xd:hn),r.texParameteri(H,r.TEXTURE_WRAP_S,Tt[L.wrapS]),r.texParameteri(H,r.TEXTURE_WRAP_T,Tt[L.wrapT]),(H===r.TEXTURE_3D||H===r.TEXTURE_2D_ARRAY)&&r.texParameteri(H,r.TEXTURE_WRAP_R,Tt[L.wrapR]),r.texParameteri(H,r.TEXTURE_MAG_FILTER,Qt[nt]),r.texParameteri(H,r.TEXTURE_MIN_FILTER,Qt[wt]),L.compareFunction&&(r.texParameteri(H,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(H,r.TEXTURE_COMPARE_FUNC,Gt[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===hn||L.minFilter!==O1&&L.minFilter!==Ss||L.type===ga&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||a.get(L).__currentAnisotropy){const gt=t.get("EXT_texture_filter_anisotropic");r.texParameterf(H,gt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,o.getMaxAnisotropy())),a.get(L).__currentAnisotropy=L.anisotropy}}}function ce(H,L){let nt=!1;H.__webglInit===void 0&&(H.__webglInit=!0,L.addEventListener("dispose",F),P(L));const wt=L.source;let gt=M.get(wt);gt===void 0&&(gt={},M.set(wt,gt));const Lt=j(L);if(Lt!==H.__cacheKey){gt[Lt]===void 0&&(gt[Lt]={texture:r.createTexture(),usedTimes:0},u.memory.textures++,nt=!0),gt[Lt].usedTimes++;const Pt=gt[H.__cacheKey];Pt!==void 0&&(gt[H.__cacheKey].usedTimes--,Pt.usedTimes===0&&k(L)),H.__cacheKey=Lt,H.__webglTexture=gt[Lt].texture}return nt}function jt(H,L,nt){return Math.floor(Math.floor(H/nt)/L)}function Le(H,L,nt,wt){const Lt=H.updateRanges;if(Lt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,L.width,L.height,nt,wt,L.data);else{Lt.sort((Wt,q)=>Wt.start-q.start);let Pt=0;for(let Wt=1;Wt<Lt.length;Wt++){const q=Lt[Pt],xt=Lt[Wt],At=q.start+q.count,Nt=jt(xt.start,L.width,4),zt=jt(q.start,L.width,4);xt.start<=At+1&&Nt===zt&&jt(xt.start+xt.count-1,L.width,4)===Nt?q.count=Math.max(q.count,xt.start+xt.count-q.start):(++Pt,Lt[Pt]=xt)}Lt.length=Pt+1;const Mt=e.getParameter(r.UNPACK_ROW_LENGTH),_t=e.getParameter(r.UNPACK_SKIP_PIXELS),Ut=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,L.width);for(let Wt=0,q=Lt.length;Wt<q;Wt++){const xt=Lt[Wt],At=Math.floor(xt.start/4),Nt=Math.ceil(xt.count/4),zt=At%L.width,It=Math.floor(At/L.width),ae=Nt,Rt=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,zt),e.pixelStorei(r.UNPACK_SKIP_ROWS,It),e.texSubImage2D(r.TEXTURE_2D,0,zt,It,ae,Rt,nt,wt,L.data)}H.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,Mt),e.pixelStorei(r.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(r.UNPACK_SKIP_ROWS,Ut)}}function Ue(H,L,nt){let wt=r.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(wt=r.TEXTURE_2D_ARRAY),L.isData3DTexture&&(wt=r.TEXTURE_3D);const gt=ce(H,L),Lt=L.source;e.bindTexture(wt,H.__webglTexture,r.TEXTURE0+nt);const Pt=a.get(Lt);if(Lt.version!==Pt.__version||gt===!0){if(e.activeTexture(r.TEXTURE0+nt),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){const Rt=Ce.getPrimaries(Ce.workingColorSpace),de=L.colorSpace===xs?null:Ce.getPrimaries(L.colorSpace),Kt=L.colorSpace===xs||Rt===de?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}e.pixelStorei(r.UNPACK_ALIGNMENT,L.unpackAlignment);let _t=A(L.image,!1,o.maxTextureSize);_t=ie(L,_t);const Ut=c.convert(L.format,L.colorSpace),Wt=c.convert(L.type);let q=w(L.internalFormat,Ut,Wt,L.normalized,L.colorSpace,L.isVideoTexture);le(wt,L);let xt;const At=L.mipmaps,Nt=L.isVideoTexture!==!0,zt=Pt.__version===void 0||gt===!0,It=Lt.dataReady,ae=R(L,_t);if(L.isDepthTexture)q=b(L.format===gs,L.type),zt&&(Nt?e.texStorage2D(r.TEXTURE_2D,1,q,_t.width,_t.height):e.texImage2D(r.TEXTURE_2D,0,q,_t.width,_t.height,0,Ut,Wt,null));else if(L.isDataTexture)if(At.length>0){Nt&&zt&&e.texStorage2D(r.TEXTURE_2D,ae,q,At[0].width,At[0].height);for(let Rt=0,de=At.length;Rt<de;Rt++)xt=At[Rt],Nt?It&&e.texSubImage2D(r.TEXTURE_2D,Rt,0,0,xt.width,xt.height,Ut,Wt,xt.data):e.texImage2D(r.TEXTURE_2D,Rt,q,xt.width,xt.height,0,Ut,Wt,xt.data);L.generateMipmaps=!1}else Nt?(zt&&e.texStorage2D(r.TEXTURE_2D,ae,q,_t.width,_t.height),It&&Le(L,_t,Ut,Wt)):e.texImage2D(r.TEXTURE_2D,0,q,_t.width,_t.height,0,Ut,Wt,_t.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){Nt&&zt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ae,q,At[0].width,At[0].height,_t.depth);for(let Rt=0,de=At.length;Rt<de;Rt++)if(xt=At[Rt],L.format!==sa)if(Ut!==null)if(Nt){if(It)if(L.layerUpdates.size>0){const Kt=dx(xt.width,xt.height,L.format,L.type);for(const Ft of L.layerUpdates){const pe=xt.data.subarray(Ft*Kt/xt.data.BYTES_PER_ELEMENT,(Ft+1)*Kt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Rt,0,0,Ft,xt.width,xt.height,1,Ut,pe)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Rt,0,0,0,xt.width,xt.height,_t.depth,Ut,xt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Rt,q,xt.width,xt.height,_t.depth,0,xt.data,0,0);else fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?It&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Rt,0,0,0,xt.width,xt.height,_t.depth,Ut,Wt,xt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Rt,q,xt.width,xt.height,_t.depth,0,Ut,Wt,xt.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{Nt&&zt&&e.texStorage2D(r.TEXTURE_2D,ae,q,At[0].width,At[0].height);for(let Rt=0,de=At.length;Rt<de;Rt++)xt=At[Rt],L.format!==sa?Ut!==null?Nt?It&&e.compressedTexSubImage2D(r.TEXTURE_2D,Rt,0,0,xt.width,xt.height,Ut,xt.data):e.compressedTexImage2D(r.TEXTURE_2D,Rt,q,xt.width,xt.height,0,xt.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?It&&e.texSubImage2D(r.TEXTURE_2D,Rt,0,0,xt.width,xt.height,Ut,Wt,xt.data):e.texImage2D(r.TEXTURE_2D,Rt,q,xt.width,xt.height,0,Ut,Wt,xt.data)}else if(L.isDataArrayTexture)if(Nt){if(zt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ae,q,_t.width,_t.height,_t.depth),It)if(L.layerUpdates.size>0){const Rt=dx(_t.width,_t.height,L.format,L.type);for(const de of L.layerUpdates){const Kt=_t.data.subarray(de*Rt/_t.data.BYTES_PER_ELEMENT,(de+1)*Rt/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,de,_t.width,_t.height,1,Ut,Wt,Kt)}L.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Ut,Wt,_t.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,q,_t.width,_t.height,_t.depth,0,Ut,Wt,_t.data);else if(L.isData3DTexture)Nt?(zt&&e.texStorage3D(r.TEXTURE_3D,ae,q,_t.width,_t.height,_t.depth),It&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Ut,Wt,_t.data)):e.texImage3D(r.TEXTURE_3D,0,q,_t.width,_t.height,_t.depth,0,Ut,Wt,_t.data);else if(L.isFramebufferTexture){if(zt)if(Nt)e.texStorage2D(r.TEXTURE_2D,ae,q,_t.width,_t.height);else{let Rt=_t.width,de=_t.height;for(let Kt=0;Kt<ae;Kt++)e.texImage2D(r.TEXTURE_2D,Kt,q,Rt,de,0,Ut,Wt,null),Rt>>=1,de>>=1}}else if(L.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){const Rt=r.canvas;if(Rt.getAttribute("content")!=="drawable"&&Rt.setAttribute("content","drawable"),_t.hasAttribute("drawable")||_t.setAttribute("drawable",""),_t.parentNode!==Rt){Rt.appendChild(_t),m.add(L),Rt.onpaint=pe=>{const pn=pe.changedElements;for(const bi of m)pn.includes(bi.image)&&(bi.needsUpdate=!0)},Rt.requestPaint();return}let de;try{de=Rt.getElementImageDefaultSize(_t)}catch(pe){if(pe.name!=="InvalidStateError")throw pe;Rt.requestPaint();return}const Kt=Math.ceil(de.width),Ft=Math.ceil(de.height);if(Kt===0||Ft===0)return;(zt||H.__width!==Kt||H.__height!==Ft)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,Kt,Ft,0,r.RGBA,r.UNSIGNED_BYTE,null),H.__width=Kt,H.__height=Ft),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,_t,{width:Kt,height:Ft}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(At.length>0){if(Nt&&zt){const Rt=ee(At[0]);e.texStorage2D(r.TEXTURE_2D,ae,q,Rt.width,Rt.height)}for(let Rt=0,de=At.length;Rt<de;Rt++)xt=At[Rt],Nt?It&&e.texSubImage2D(r.TEXTURE_2D,Rt,0,0,Ut,Wt,xt):e.texImage2D(r.TEXTURE_2D,Rt,q,Ut,Wt,xt);L.generateMipmaps=!1}else if(Nt){if(zt){const Rt=ee(_t);e.texStorage2D(r.TEXTURE_2D,ae,q,Rt.width,Rt.height)}It&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Ut,Wt,_t)}else e.texImage2D(r.TEXTURE_2D,0,q,Ut,Wt,_t);N(L)&&L.mipmapsAutoUpdate===!0&&C(wt),Pt.__version=Lt.version,L.onUpdate&&L.onUpdate(L)}H.__version=L.version}function cn(H,L,nt){if(L.image.length!==6)return;const wt=ce(H,L),gt=L.source;e.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+nt);const Lt=a.get(gt);if(gt.version!==Lt.__version||wt===!0){e.activeTexture(r.TEXTURE0+nt);const Pt=Ce.getPrimaries(Ce.workingColorSpace),Mt=L.colorSpace===xs?null:Ce.getPrimaries(L.colorSpace),_t=L.colorSpace===xs||Pt===Mt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,L.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const Ut=L.isCompressedTexture||L.image[0].isCompressedTexture,Wt=L.image[0]&&L.image[0].isDataTexture,q=[];for(let Ft=0;Ft<6;Ft++)!Ut&&!Wt?q[Ft]=A(L.image[Ft],!0,o.maxCubemapSize):q[Ft]=Wt?L.image[Ft].image:L.image[Ft],q[Ft]=ie(L,q[Ft]);const xt=q[0],At=c.convert(L.format,L.colorSpace),Nt=c.convert(L.type);let zt=w(L.internalFormat,At,Nt,L.normalized,L.colorSpace);const It=L.isVideoTexture!==!0,ae=Lt.__version===void 0||wt===!0,Rt=gt.dataReady;let de=R(L,xt);le(r.TEXTURE_CUBE_MAP,L);let Kt;if(L.isDepthTexture){if(zt=b(L.format===gs,L.type),ae)if(It)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,zt,xt.width,xt.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,zt,xt.width,xt.height,0,At,Nt,null)}else if(Ut){It&&ae&&e.texStorage2D(r.TEXTURE_CUBE_MAP,de,zt,xt.width,xt.height);for(let Ft=0;Ft<6;Ft++){Kt=q[Ft].mipmaps;for(let pe=0;pe<Kt.length;pe++){const pn=Kt[pe];L.format!==sa?At!==null?It?Rt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,pe,0,0,pn.width,pn.height,At,pn.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,pe,zt,pn.width,pn.height,0,pn.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?Rt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,pe,0,0,pn.width,pn.height,At,Nt,pn.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,pe,zt,pn.width,pn.height,0,At,Nt,pn.data)}}}else{if(Kt=L.mipmaps,It&&ae){Kt.length>0&&de++;const Ft=ee(q[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,de,zt,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(Wt){It?Rt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,q[Ft].width,q[Ft].height,At,Nt,q[Ft].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,zt,q[Ft].width,q[Ft].height,0,At,Nt,q[Ft].data);for(let pe=0;pe<Kt.length;pe++){const bi=Kt[pe].image[Ft].image;It?Rt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,pe+1,0,0,bi.width,bi.height,At,Nt,bi.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,pe+1,zt,bi.width,bi.height,0,At,Nt,bi.data)}}else{It?Rt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,At,Nt,q[Ft]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,zt,At,Nt,q[Ft]);for(let pe=0;pe<Kt.length;pe++){const pn=Kt[pe];It?Rt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,pe+1,0,0,At,Nt,pn.image[Ft]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,pe+1,zt,At,Nt,pn.image[Ft])}}}N(L)&&L.mipmapsAutoUpdate===!0&&C(r.TEXTURE_CUBE_MAP),Lt.__version=gt.version,L.onUpdate&&L.onUpdate(L)}H.__version=L.version}function ye(H,L,nt,wt,gt,Lt){const Pt=c.convert(nt.format,nt.colorSpace),Mt=c.convert(nt.type),_t=w(nt.internalFormat,Pt,Mt,nt.normalized,nt.colorSpace),Ut=a.get(L),Wt=a.get(nt);if(Wt.__renderTarget=L,!Ut.__hasExternalTextures){const q=Math.max(1,L.width>>Lt),xt=Math.max(1,L.height>>Lt);gt===r.TEXTURE_3D||gt===r.TEXTURE_2D_ARRAY?e.texImage3D(gt,Lt,_t,q,xt,L.depth,0,Pt,Mt,null):e.texImage2D(gt,Lt,_t,q,xt,0,Pt,Mt,null)}e.bindFramebuffer(r.FRAMEBUFFER,H),Ct(L)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,wt,gt,Wt.__webglTexture,0,Te(L)):(gt===r.TEXTURE_2D||gt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,wt,gt,Wt.__webglTexture,Lt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function wn(H,L,nt){if(r.bindRenderbuffer(r.RENDERBUFFER,H),L.depthBuffer){const wt=L.depthTexture,gt=wt&&wt.isDepthTexture?wt.type:null,Lt=b(L.stencilBuffer,gt),Pt=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Ct(L)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Te(L),Lt,L.width,L.height):nt?r.renderbufferStorageMultisample(r.RENDERBUFFER,Te(L),Lt,L.width,L.height):r.renderbufferStorage(r.RENDERBUFFER,Lt,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Pt,r.RENDERBUFFER,H)}else{const wt=L.textures;for(let gt=0;gt<wt.length;gt++){const Lt=wt[gt],Pt=c.convert(Lt.format,Lt.colorSpace),Mt=c.convert(Lt.type),_t=w(Lt.internalFormat,Pt,Mt,Lt.normalized,Lt.colorSpace);Ct(L)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Te(L),_t,L.width,L.height):nt?r.renderbufferStorageMultisample(r.RENDERBUFFER,Te(L),_t,L.width,L.height):r.renderbufferStorage(r.RENDERBUFFER,_t,L.width,L.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function xn(H,L,nt){const wt=L.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,H),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const gt=a.get(L.depthTexture);gt.__renderTarget=L;const Lt=wt?L.depthTexture.image[0]:L.depthTexture.image;(!gt.__webglTexture||Lt.width!==L.width||Lt.height!==L.height)&&(Lt.width=L.width,Lt.height=L.height,L.depthTexture.needsUpdate=!0),wt?dt(L.depthTexture,0):ft(L.depthTexture,0);const Pt=gt.__webglTexture,Mt=Te(L),_t=wt?r.TEXTURE_CUBE_MAP_POSITIVE_X+nt:r.TEXTURE_2D,Ut=L.depthTexture.format===gs?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(L.depthTexture.format===bs)Ct(L)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Ut,_t,Pt,0,Mt):r.framebufferTexture2D(r.FRAMEBUFFER,Ut,_t,Pt,0);else if(L.depthTexture.format===gs)Ct(L)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Ut,_t,Pt,0,Mt):r.framebufferTexture2D(r.FRAMEBUFFER,Ut,_t,Pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xe(H){const L=a.get(H),nt=H.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==H.depthTexture){const wt=H.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),wt){const gt=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,wt.removeEventListener("dispose",gt)};wt.addEventListener("dispose",gt),L.__depthDisposeCallback=gt}L.__boundDepthTexture=wt}if(H.depthTexture&&!L.__autoAllocateDepthBuffer)if(nt)for(let wt=0;wt<6;wt++)xn(L.__webglFramebuffer[wt],H,wt);else H.texture.mipmaps.length>0?xn(L.__webglFramebuffer[0],H,0):xn(L.__webglFramebuffer,H,0);else if(nt){L.__webglDepthbuffer=[];for(let wt=0;wt<6;wt++)if(e.bindFramebuffer(r.FRAMEBUFFER,L.__webglFramebuffer[wt]),L.__webglDepthbuffer[wt]===void 0)L.__webglDepthbuffer[wt]=r.createRenderbuffer(),wn(L.__webglDepthbuffer[wt],H,!1);else{const gt=H.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Lt=L.__webglDepthbuffer[wt];r.bindRenderbuffer(r.RENDERBUFFER,Lt),r.framebufferRenderbuffer(r.FRAMEBUFFER,gt,r.RENDERBUFFER,Lt)}}else if(H.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=r.createRenderbuffer(),wn(L.__webglDepthbuffer,H,!1);else{const gt=H.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Lt=L.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Lt),r.framebufferRenderbuffer(r.FRAMEBUFFER,gt,r.RENDERBUFFER,Lt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Tn(H,L,nt){const wt=a.get(H);L!==void 0&&ye(wt.__webglFramebuffer,H,H.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),nt!==void 0&&Xe(H)}function kn(H){const L=H.texture,nt=a.get(H),wt=a.get(L);H.addEventListener("dispose",X),P(H);const gt=H.textures,Lt=H.isWebGLCubeRenderTarget===!0,Pt=gt.length>1;if(Pt||(wt.__webglTexture===void 0&&(wt.__webglTexture=r.createTexture()),wt.__version=L.version,u.memory.textures++),Lt){nt.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(L.mipmaps.length>0){nt.__webglFramebuffer[Mt]=[];for(let _t=0;_t<L.mipmaps.length;_t++)nt.__webglFramebuffer[Mt][_t]=r.createFramebuffer()}else nt.__webglFramebuffer[Mt]=r.createFramebuffer()}else{if(L.mipmaps.length>0){nt.__webglFramebuffer=[];for(let Mt=0;Mt<L.mipmaps.length;Mt++)nt.__webglFramebuffer[Mt]=r.createFramebuffer()}else nt.__webglFramebuffer=r.createFramebuffer();if(Pt)for(let Mt=0,_t=gt.length;Mt<_t;Mt++){const Ut=a.get(gt[Mt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=r.createTexture(),u.memory.textures++)}if(H.samples>0&&Ct(H)===!1){nt.__webglMultisampledFramebuffer=r.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let Mt=0;Mt<gt.length;Mt++){const _t=gt[Mt];nt.__webglColorRenderbuffer[Mt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,nt.__webglColorRenderbuffer[Mt]);const Ut=c.convert(_t.format,_t.colorSpace),Wt=c.convert(_t.type),q=w(_t.internalFormat,Ut,Wt,_t.normalized,_t.colorSpace,H.isXRRenderTarget===!0),xt=Te(H);r.renderbufferStorageMultisample(r.RENDERBUFFER,xt,q,H.width,H.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.RENDERBUFFER,nt.__webglColorRenderbuffer[Mt])}r.bindRenderbuffer(r.RENDERBUFFER,null),H.depthBuffer&&(nt.__webglDepthRenderbuffer=r.createRenderbuffer(),wn(nt.__webglDepthRenderbuffer,H,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Lt){e.bindTexture(r.TEXTURE_CUBE_MAP,wt.__webglTexture),le(r.TEXTURE_CUBE_MAP,L);for(let Mt=0;Mt<6;Mt++)if(L.mipmaps.length>0)for(let _t=0;_t<L.mipmaps.length;_t++)ye(nt.__webglFramebuffer[Mt][_t],H,L,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,_t);else ye(nt.__webglFramebuffer[Mt],H,L,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);N(L)?C(r.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}else if(Pt){for(let Mt=0,_t=gt.length;Mt<_t;Mt++){const Ut=gt[Mt],Wt=a.get(Ut);let q=r.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(q=H.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(q,Wt.__webglTexture),le(q,Ut),ye(nt.__webglFramebuffer,H,Ut,r.COLOR_ATTACHMENT0+Mt,q,0),N(Ut)&&C(q)}e.unbindTexture()}else{let Mt=r.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Mt=H.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Mt,wt.__webglTexture),le(Mt,L),L.mipmaps.length>0)for(let _t=0;_t<L.mipmaps.length;_t++)ye(nt.__webglFramebuffer[_t],H,L,r.COLOR_ATTACHMENT0,Mt,_t);else ye(nt.__webglFramebuffer,H,L,r.COLOR_ATTACHMENT0,Mt,0);N(L)?C(Mt):L.mipmaps.length>0&&r.texParameteri(Mt,r.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}H.depthBuffer&&Xe(H)}function Z(H){const L=H.textures;for(let nt=0,wt=L.length;nt<wt;nt++){const gt=L[nt];if(N(gt)&&gt.mipmapsAutoUpdate===!0){const Lt=D(H),Pt=a.get(gt).__webglTexture;e.bindTexture(Lt,Pt),C(Lt),e.unbindTexture()}}}const An=[];function Pe(H){if(H.samples>0){if(Ct(H)===!1){const L=H.textures,nt=H.width,wt=H.height;let gt=r.COLOR_BUFFER_BIT;const Lt=H.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Pt=a.get(H),Mt=L.length>1;if(Mt)for(let Ut=0;Ut<L.length;Ut++)e.bindFramebuffer(r.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Pt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),H.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Ut=0;Ut<L.length;Ut++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(gt|=r.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(gt|=r.STENCIL_BUFFER_BIT)),Mt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Pt.__webglColorRenderbuffer[Ut]);const Wt=a.get(L[Ut]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Wt,0)}r.blitFramebuffer(0,0,nt,wt,0,0,nt,wt,gt,r.NEAREST),f===!0&&(An.length=0,An.push(r.COLOR_ATTACHMENT0+Ut),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&An.push(Lt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,An))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Mt)for(let Ut=0;Ut<L.length;Ut++){e.bindFramebuffer(r.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.RENDERBUFFER,Pt.__webglColorRenderbuffer[Ut]);const Wt=a.get(L[Ut]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Pt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.TEXTURE_2D,Wt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&f){const L=H.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[L])}}}function Te(H){return Math.min(o.maxSamples,H.samples)}function Ct(H){const L=a.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function dn(H){const L=u.render.frame;g.get(H)!==L&&(g.set(H,L),H.update())}function ie(H,L){const nt=H.colorSpace,wt=H.format,gt=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||nt!==lc&&nt!==xs&&(Ce.getTransfer(nt)===$e?(wt!==sa||gt!==pi)&&fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",nt)),L}function ee(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(h.width=H.naturalWidth||H.width,h.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(h.width=H.displayWidth,h.height=H.displayHeight):(h.width=H.width,h.height=H.height),h}this.allocateTextureUnit=lt,this.resetTextureUnits=st,this.getTextureUnits=I,this.setTextureUnits=W,this.setTexture2D=ft,this.setTexture2DArray=yt,this.setTexture3D=ht,this.setTextureCube=dt,this.rebindTextures=Tn,this.setupRenderTarget=kn,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Ct,this.dispose=$}function zT(r,t){function e(a,o=xs){let c;const u=Ce.getTransfer(o);if(a===pi)return r.UNSIGNED_BYTE;if(a===bp)return r.UNSIGNED_SHORT_4_4_4_4;if(a===Ep)return r.UNSIGNED_SHORT_5_5_5_1;if(a===R_)return r.UNSIGNED_INT_5_9_9_9_REV;if(a===C_)return r.UNSIGNED_INT_10F_11F_11F_REV;if(a===T_)return r.BYTE;if(a===A_)return r.SHORT;if(a===oc)return r.UNSIGNED_SHORT;if(a===Sp)return r.INT;if(a===Ba)return r.UNSIGNED_INT;if(a===ga)return r.FLOAT;if(a===Ma)return r.HALF_FLOAT;if(a===D_)return r.ALPHA;if(a===N_)return r.RGB;if(a===sa)return r.RGBA;if(a===bs)return r.DEPTH_COMPONENT;if(a===gs)return r.DEPTH_STENCIL;if(a===L_)return r.RED;if(a===wp)return r.RED_INTEGER;if(a===or)return r.RG;if(a===Tp)return r.RG_INTEGER;if(a===Ap)return r.RGBA_INTEGER;if(a===ff||a===hf||a===df||a===pf)if(u===$e)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(a===ff)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===hf)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===df)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===pf)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(a===ff)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===hf)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===df)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===pf)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===F0||a===B0||a===H0||a===G0)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(a===F0)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===B0)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===H0)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===G0)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===k0||a===V0||a===q0||a===W0||a===X0||a===Mf||a===Y0)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(a===k0||a===V0)return u===$e?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(a===q0)return u===$e?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(a===W0)return c.COMPRESSED_R11_EAC;if(a===X0)return c.COMPRESSED_SIGNED_R11_EAC;if(a===Mf)return c.COMPRESSED_RG11_EAC;if(a===Y0)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===j0||a===Z0||a===K0||a===Q0||a===J0||a===$0||a===tp||a===ep||a===np||a===ip||a===ap||a===sp||a===rp||a===op)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(a===j0)return u===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===Z0)return u===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===K0)return u===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===Q0)return u===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===J0)return u===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===$0)return u===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===tp)return u===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===ep)return u===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===np)return u===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===ip)return u===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===ap)return u===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===sp)return u===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===rp)return u===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===op)return u===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===lp||a===cp||a===up)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(a===lp)return u===$e?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===cp)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===up)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===fp||a===hp||a===yf||a===dp)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(a===fp)return c.COMPRESSED_RED_RGTC1_EXT;if(a===hp)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===yf)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===dp)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===Vo?r.UNSIGNED_INT_24_8:r[a]!==void 0?r[a]:null}return{convert:e}}const IT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FT=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class BT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const a=new X_(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,a=new yi({vertexShader:IT,fragmentShader:FT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new Hr(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class HT extends Gr{constructor(t,e){super();const a=this;let o=null,c=1,u=null,d="local-floor",f=1,h=null,g=null,m=null,x=null,M=null,y=null;const E=typeof XRWebGLBinding<"u",_=new BT,S={},A=e.getContextAttributes();let N=null,C=null;const D=[],w=[],b=new ve;let R=null,P=null;const z=new Pi;z.viewport=new rn;const F=new Pi;F.viewport=new rn;const X=[z,F],V=new YS;let it=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ft=D[j];return ft===void 0&&(ft=new i0,D[j]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(j){let ft=D[j];return ft===void 0&&(ft=new i0,D[j]=ft),ft.getGripSpace()},this.getHand=function(j){let ft=D[j];return ft===void 0&&(ft=new i0,D[j]=ft),ft.getHandSpace()};function G(j){const ft=w.indexOf(j.inputSource);if(ft===-1)return;const yt=D[ft];yt!==void 0&&(yt.update(j.inputSource,j.frame,h||u),yt.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){o.removeEventListener("select",G),o.removeEventListener("selectstart",G),o.removeEventListener("selectend",G),o.removeEventListener("squeeze",G),o.removeEventListener("squeezestart",G),o.removeEventListener("squeezeend",G),o.removeEventListener("end",k),o.removeEventListener("inputsourceschange",Q);for(let j=0;j<D.length;j++){const ft=w[j];ft!==null&&(w[j]=null,D[j].disconnect(ft))}it=null,$=null,_.reset();for(const j in S)delete S[j];if(t.setRenderTarget(N),M=null,x=null,m=null,o=null,C=null,lt.stop(),a.isPresenting=!1,t.setPixelRatio(R),t.setSize(b.width,b.height,!1),P!==null){const j=P.camera;j.fov=P.fov,j.zoom=P.zoom,j.updateProjectionMatrix(),P=null}a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){c=j,a.isPresenting===!0&&fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){d=j,a.isPresenting===!0&&fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||u},this.setReferenceSpace=function(j){h=j},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return m===null&&E&&(m=new XRWebGLBinding(o,e)),m},this.getFrame=function(){return y},this.getSession=function(){return o},this.setSession=async function(j){if(o=j,o!==null){if(N=t.getRenderTarget(),o.addEventListener("select",G),o.addEventListener("selectstart",G),o.addEventListener("selectend",G),o.addEventListener("squeeze",G),o.addEventListener("squeezestart",G),o.addEventListener("squeezeend",G),o.addEventListener("end",k),o.addEventListener("inputsourceschange",Q),A.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(b),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,ht=null,dt=null;A.depth&&(dt=A.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=A.stencil?gs:bs,ht=A.stencil?Vo:Ba);const Tt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:c};m=this.getBinding(),x=m.createProjectionLayer(Tt),o.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),C=new di(x.textureWidth,x.textureHeight,{format:sa,type:pi,depthTexture:new lr(x.textureWidth,x.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{const yt={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:c};M=new XRWebGLLayer(o,e,yt),o.updateRenderState({baseLayer:M}),t.setPixelRatio(1),t.setSize(M.framebufferWidth,M.framebufferHeight,!1),C=new di(M.framebufferWidth,M.framebufferHeight,{format:sa,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(f),h=null,u=await o.requestReferenceSpace(d),lt.setContext(o),lt.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Q(j){for(let ft=0;ft<j.removed.length;ft++){const yt=j.removed[ft],ht=w.indexOf(yt);ht>=0&&(w[ht]=null,D[ht].disconnect(yt))}for(let ft=0;ft<j.added.length;ft++){const yt=j.added[ft];let ht=w.indexOf(yt);if(ht===-1){for(let Tt=0;Tt<D.length;Tt++)if(Tt>=w.length){w.push(yt),ht=Tt;break}else if(w[Tt]===null){w[Tt]=yt,ht=Tt;break}if(ht===-1)break}const dt=D[ht];dt&&dt.connect(yt)}}function et(j,ft){ft===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ft.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(o===null)return;let ft=j.near,yt=j.far;_.texture!==null&&(_.depthNear>0&&(ft=_.depthNear),_.depthFar>0&&(yt=_.depthFar)),V.near=F.near=z.near=ft,V.far=F.far=z.far=yt,(it!==V.near||$!==V.far)&&(o.updateRenderState({depthNear:V.near,depthFar:V.far}),it=V.near,$=V.far),V.layers.mask=j.layers.mask|6,z.layers.mask=V.layers.mask&-5,F.layers.mask=V.layers.mask&-3;const ht=j.parent,dt=V.cameras;et(V,ht);for(let Tt=0;Tt<dt.length;Tt++)et(dt[Tt],ht);V.projectionMatrix.copy(z.projectionMatrix),V.projectionMatrixInverse.copy(z.projectionMatrixInverse),P===null&&j.isPerspectiveCamera&&(P={camera:j,fov:j.fov,zoom:j.zoom}),st(j,V,ht)};function st(j,ft,yt){yt===null?j.matrix.copy(ft.matrixWorld):(j.matrix.copy(yt.matrixWorld),j.matrix.invert(),j.matrix.multiply(ft.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ft.projectionMatrix),j.projectionMatrixInverse.copy(ft.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=pp*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(x===null&&M===null))return f},this.setFoveation=function(j){f=j,x!==null&&(x.fixedFoveation=j),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(V)},this.getCameraTexture=function(j){return S[j]};let I=null;function W(j,ft){if(g=ft.getViewerPose(h||u),y=ft,g!==null){const yt=g.views;M!==null&&(t.setRenderTargetFramebuffer(C,M.framebuffer),t.setRenderTarget(C));let ht=!1;yt.length!==V.cameras.length&&(V.cameras.length=0,ht=!0);for(let Gt=0;Gt<yt.length;Gt++){const le=yt[Gt];let ce=null;if(M!==null)ce=M.getViewport(le);else{const Le=m.getViewSubImage(x,le);ce=Le.viewport,Gt===0&&(t.setRenderTargetTextures(C,Le.colorTexture,Le.depthStencilTexture),t.setRenderTarget(C))}let jt=X[Gt];jt===void 0&&(jt=new Pi,jt.layers.enable(Gt),jt.viewport=new rn,X[Gt]=jt),jt.matrix.fromArray(le.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(le.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(ce.x,ce.y,ce.width,ce.height),Gt===0&&(V.matrix.copy(jt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),ht===!0&&V.cameras.push(jt)}const dt=o.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&E){m=a.getBinding();const Gt=m.getDepthInformation(yt[0]);Gt&&Gt.isValid&&Gt.texture&&_.init(Gt,o.renderState)}if(dt&&dt.includes("camera-access")&&E){t.state.unbindTexture(),m=a.getBinding();for(let Gt=0;Gt<yt.length;Gt++){const le=yt[Gt].camera;if(le){let ce=S[le];ce||(ce=new X_,S[le]=ce);const jt=m.getCameraImage(le);ce.sourceTexture=jt}}}}for(let yt=0;yt<D.length;yt++){const ht=w[yt],dt=D[yt];ht!==null&&dt!==void 0&&dt.update(ht,ft,h||u)}I&&I(j,ft),ft.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:ft}),y=null}const lt=new K_;lt.setAnimationLoop(W),this.setAnimationLoop=function(j){I=j},this.dispose=function(){}}}const GT=new He,o2=new ue;o2.set(-1,0,0,0,1,0,0,0,1);function kT(r,t){function e(_,S){_.matrixAutoUpdate===!0&&_.updateMatrix(),S.value.copy(_.matrix)}function a(_,S){S.color.getRGB(_.fogColor.value,Y_(r)),S.isFog?(_.fogNear.value=S.near,_.fogFar.value=S.far):S.isFogExp2&&(_.fogDensity.value=S.density)}function o(_,S,A,N,C){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?c(_,S):S.isMeshLambertMaterial?(c(_,S),S.envMap&&(_.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(c(_,S),m(_,S)):S.isMeshPhongMaterial?(c(_,S),g(_,S),S.envMap&&(_.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(c(_,S),x(_,S),S.isMeshPhysicalMaterial&&M(_,S,C)):S.isMeshMatcapMaterial?(c(_,S),y(_,S)):S.isMeshDepthMaterial?c(_,S):S.isMeshDistanceMaterial?(c(_,S),E(_,S)):S.isMeshNormalMaterial?c(_,S):S.isLineBasicMaterial?(u(_,S),S.isLineDashedMaterial&&d(_,S)):S.isPointsMaterial?f(_,S,A,N):S.isSpriteMaterial?h(_,S):S.isShadowMaterial?(_.color.value.copy(S.color),_.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function c(_,S){_.opacity.value=S.opacity,S.color&&_.diffuse.value.copy(S.color),S.emissive&&_.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(_.map.value=S.map,e(S.map,_.mapTransform)),S.alphaMap&&(_.alphaMap.value=S.alphaMap,e(S.alphaMap,_.alphaMapTransform)),S.bumpMap&&(_.bumpMap.value=S.bumpMap,e(S.bumpMap,_.bumpMapTransform),_.bumpScale.value=S.bumpScale,S.side===Mi&&(_.bumpScale.value*=-1)),S.normalMap&&(_.normalMap.value=S.normalMap,e(S.normalMap,_.normalMapTransform),_.normalScale.value.copy(S.normalScale),S.side===Mi&&_.normalScale.value.negate()),S.displacementMap&&(_.displacementMap.value=S.displacementMap,e(S.displacementMap,_.displacementMapTransform),_.displacementScale.value=S.displacementScale,_.displacementBias.value=S.displacementBias),S.emissiveMap&&(_.emissiveMap.value=S.emissiveMap,e(S.emissiveMap,_.emissiveMapTransform)),S.specularMap&&(_.specularMap.value=S.specularMap,e(S.specularMap,_.specularMapTransform)),S.alphaTest>0&&(_.alphaTest.value=S.alphaTest);const A=t.get(S),N=A.envMap,C=A.envMapRotation;N&&(_.envMap.value=N,_.envMapRotation.value.setFromMatrix4(GT.makeRotationFromEuler(C)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(o2),_.reflectivity.value=S.reflectivity,_.ior.value=S.ior,_.refractionRatio.value=S.refractionRatio),S.lightMap&&(_.lightMap.value=S.lightMap,_.lightMapIntensity.value=S.lightMapIntensity,e(S.lightMap,_.lightMapTransform)),S.aoMap&&(_.aoMap.value=S.aoMap,_.aoMapIntensity.value=S.aoMapIntensity,e(S.aoMap,_.aoMapTransform))}function u(_,S){_.diffuse.value.copy(S.color),_.opacity.value=S.opacity,S.map&&(_.map.value=S.map,e(S.map,_.mapTransform))}function d(_,S){_.dashSize.value=S.dashSize,_.totalSize.value=S.dashSize+S.gapSize,_.scale.value=S.scale}function f(_,S,A,N){_.diffuse.value.copy(S.color),_.opacity.value=S.opacity,_.size.value=S.size*A,_.scale.value=N*.5,S.map&&(_.map.value=S.map,e(S.map,_.uvTransform)),S.alphaMap&&(_.alphaMap.value=S.alphaMap,e(S.alphaMap,_.alphaMapTransform)),S.alphaTest>0&&(_.alphaTest.value=S.alphaTest)}function h(_,S){_.diffuse.value.copy(S.color),_.opacity.value=S.opacity,_.rotation.value=S.rotation,S.map&&(_.map.value=S.map,e(S.map,_.mapTransform)),S.alphaMap&&(_.alphaMap.value=S.alphaMap,e(S.alphaMap,_.alphaMapTransform)),S.alphaTest>0&&(_.alphaTest.value=S.alphaTest)}function g(_,S){_.specular.value.copy(S.specular),_.shininess.value=Math.max(S.shininess,1e-4)}function m(_,S){S.gradientMap&&(_.gradientMap.value=S.gradientMap)}function x(_,S){_.metalness.value=S.metalness,S.metalnessMap&&(_.metalnessMap.value=S.metalnessMap,e(S.metalnessMap,_.metalnessMapTransform)),_.roughness.value=S.roughness,S.roughnessMap&&(_.roughnessMap.value=S.roughnessMap,e(S.roughnessMap,_.roughnessMapTransform)),S.envMap&&(_.envMapIntensity.value=S.envMapIntensity)}function M(_,S,A){_.ior.value=S.ior,S.diffuseRoughness>0&&(_.diffuseRoughness.value=S.diffuseRoughness,S.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=S.diffuseRoughnessMap,e(S.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),S.sheen>0&&(_.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),_.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(_.sheenColorMap.value=S.sheenColorMap,e(S.sheenColorMap,_.sheenColorMapTransform)),S.sheenRoughnessMap&&(_.sheenRoughnessMap.value=S.sheenRoughnessMap,e(S.sheenRoughnessMap,_.sheenRoughnessMapTransform))),S.clearcoat>0&&(_.clearcoat.value=S.clearcoat,_.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(_.clearcoatMap.value=S.clearcoatMap,e(S.clearcoatMap,_.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,e(S.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(_.clearcoatNormalMap.value=S.clearcoatNormalMap,e(S.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===Mi&&_.clearcoatNormalScale.value.negate())),S.dispersion>0&&(_.dispersion.value=S.dispersion),S.retroreflectivity>0&&(_.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(_.iridescence.value=S.iridescence,_.iridescenceIOR.value=S.iridescenceIOR,_.iridescenceThicknessMinimum.value=S.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=S.iridescenceThicknessMaximum,S.iridescenceMap&&(_.iridescenceMap.value=S.iridescenceMap,e(S.iridescenceMap,_.iridescenceMapTransform)),S.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=S.iridescenceThicknessMap,e(S.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),S.transmission>0&&(_.transmission.value=S.transmission,_.transmissionSamplerMap.value=A.texture,_.transmissionSamplerSize.value.set(A.width,A.height),S.transmissionMap&&(_.transmissionMap.value=S.transmissionMap,e(S.transmissionMap,_.transmissionMapTransform)),_.thickness.value=S.thickness,S.thicknessMap&&(_.thicknessMap.value=S.thicknessMap,e(S.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=S.attenuationDistance,_.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(_.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(_.anisotropyMap.value=S.anisotropyMap,e(S.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=S.specularIntensity,_.specularColor.value.copy(S.specularColor),S.specularColorMap&&(_.specularColorMap.value=S.specularColorMap,e(S.specularColorMap,_.specularColorMapTransform)),S.specularIntensityMap&&(_.specularIntensityMap.value=S.specularIntensityMap,e(S.specularIntensityMap,_.specularIntensityMapTransform))}function y(_,S){S.matcap&&(_.matcap.value=S.matcap)}function E(_,S){const A=t.get(S).light;_.referencePosition.value.setFromMatrixPosition(A.matrixWorld),_.nearDistance.value=A.shadow.camera.near,_.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:o}}function VT(r,t,e,a){let o={},c={};function u(A,N){const C=N.program;a.uniformBlockBinding(A,C,o[A.id])}function d(A,N){let C=o[A.id];C===void 0&&(y(A),C=f(A),o[A.id]=C,A.addEventListener("dispose",_));const D=N.program;a.updateUBOMapping(A,D);const w=t.render.frame;c[A.id]!==w&&(h(A),c[A.id]=w)}function f(A){const N=r.createBuffer(),C=A.__size,D=A.usage;return r.bindBuffer(r.UNIFORM_BUFFER,N),r.bufferData(r.UNIFORM_BUFFER,C,D),r.bindBuffer(r.UNIFORM_BUFFER,null),N}function h(A){const N=o[A.id],C=A.uniforms,D=A.__cache;r.bindBuffer(r.UNIFORM_BUFFER,N);for(let w=0,b=C.length;w<b;w++){const R=C[w];if(Array.isArray(R))for(let P=0,z=R.length;P<z;P++)g(R[P],w,P,D);else g(R,w,0,D)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function g(A,N,C,D){if(x(A,N,C,D)===!0){const w=A.__offset,b=A.value;if(Array.isArray(b)){let R=0;for(let P=0;P<b.length;P++){const z=b[P],F=E(z,!0);m(z,A.__data,R),R+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else m(b,A.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,w,A.__data)}}function m(A,N,C){typeof A=="number"||typeof A=="boolean"?N[C]=A:A.isMatrix3?(N[C]=A.elements[0],N[C+1]=A.elements[1],N[C+2]=A.elements[2],N[C+3]=0,N[C+4]=A.elements[3],N[C+5]=A.elements[4],N[C+6]=A.elements[5],N[C+7]=0,N[C+8]=A.elements[6],N[C+9]=A.elements[7],N[C+10]=A.elements[8],N[C+11]=0):ArrayBuffer.isView(A)?N.set(A.subarray(0,N.length-C),C):A.toArray(N,C)}function x(A,N,C,D){const w=A.value,b=N+"_"+C;if(Array.isArray(w)){D[b]===void 0&&(D[b]=[]);const R=D[b];let P=!1;for(let z=0;z<w.length;z++)M(w[z],R,z)===!0&&(P=!0);return P}return M(w,D,b)}function M(A,N,C){if(N[C]===void 0)return typeof A=="number"||typeof A=="boolean"?N[C]=A:ArrayBuffer.isView(A)?N[C]=A.slice():N[C]=A.clone(),!0;{const D=N[C];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return N[C]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(D.equals(A)===!1)return D.copy(A),!0}}return!1}function y(A){const N=A.uniforms;let C=0;const D=16;for(let b=0,R=N.length;b<R;b++){const P=Array.isArray(N[b])?N[b]:[N[b]];for(let z=0,F=P.length;z<F;z++){const X=P[z],V=Array.isArray(X.value)?X.value:[X.value],it=Array.isArray(N[b])||Array.isArray(X.value);let $=C;for(let k=0,Q=V.length;k<Q;k++){const et=V[k],st=E(et,it),I=C%D,W=I%st.boundary,lt=I+W;C+=W,lt!==0&&D-lt<st.storage&&(C+=D-lt),k===0&&($=C),C+=st.storage}const G=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new G((C-$)/Float32Array.BYTES_PER_ELEMENT),X.__offset=$}}const w=C%D;return w>0&&(C+=D-w),A.__size=C,A.__cache={},this}function E(A,N){const C={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(C.boundary=4,C.storage=4):A.isVector2?(C.boundary=8,C.storage=8):A.isVector3||A.isColor?(C.boundary=16,C.storage=12):A.isVector4?(C.boundary=16,C.storage=16):A.isMatrix3?(C.boundary=16,C.storage=48):A.isMatrix4?(C.boundary=16,C.storage=64):A.isTexture?fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(C.boundary=16,C.storage=A.byteLength):fe("WebGLRenderer: Unsupported uniform value type.",A),N===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function _(A){const N=A.target;N.removeEventListener("dispose",_),r.deleteBuffer(o[N.id]),delete o[N.id],delete c[N.id]}function S(){for(const A in o)r.deleteBuffer(o[A]);o={},c={}}return{bind:u,update:d,dispose:S}}const qT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ca=null;function WT(){return Ca===null&&(Ca=new hc(qT,16,16,or,Ma),Ca.name="DFG_LUT",Ca.minFilter=Un,Ca.magFilter=Un,Ca.wrapS=Fa,Ca.wrapT=Fa,Ca.generateMipmaps=!1,Ca.needsUpdate=!0),Ca}class XT{constructor(t={}){const{canvas:e=lS(),context:a=null,depth:o=!0,stencil:c=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:h=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:x=!1,outputBufferType:M=pi}=t;this.isWebGLRenderer=!0;let y;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=a.getContextAttributes().alpha}else y=u;const E=M,_=new Set([Ap,Tp,wp]),S=new Set([pi,Ba,oc,Vo,bp,Ep]),A=new Uint32Array(4),N=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]};let D=null,w=null;const b=[],R=[];let P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ms,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const z=this;let F=!1,X=null,V=null,it=null,$=null;this._outputColorSpace=_i;let G=0,k=0,Q=null,et=-1,st=null;const I=new rn,W=new rn;let lt=null;const j=new je(0);let ft=0,yt=e.width,ht=e.height,dt=1,Tt=null,Qt=null;const Gt=new rn(0,0,yt,ht),le=new rn(0,0,yt,ht);let ce=!1;const jt=new Tf,Le=new Up;let Ue=!1,cn=!1;const ye=new He,wn=new tt,xn=new rn,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Tn=!1;function kn(){return Q===null?dt:1}let Z=a;function An(U,K){return e.getContext(U,K)}let Pe,Te,Ct,dn,ie,ee,H,L,nt,wt,gt,Lt,Pt,Mt,_t,Ut,Wt,q,xt,At,Nt,zt,It;try{const U={alpha:!0,depth:o,stencil:c,antialias:d,premultipliedAlpha:f,preserveDrawingBuffer:h,powerPreference:g,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${yp}`),e.addEventListener("webglcontextlost",de,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),Z===null){const K="webgl2";if(Z=An(K,U),Z===null)throw An(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(U){throw e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),qe("WebGLRenderer: "+U.message),U}function ae(){Pe=new ZE(Z),Pe.init(),Nt=new zT(Z,Pe),Te=new FE(Z,Pe,t,Nt),Ct=new PT(Z,Pe),Te.reversedDepthBuffer&&x&&Ct.buffers.depth.setReversed(!0),V=Z.createFramebuffer(),it=Z.createFramebuffer(),$=Z.createFramebuffer(),dn=new JE(Z),ie=new MT,ee=new OT(Z,Pe,Ct,ie,Te,Nt,dn),H=new jE(z),L=new KS(Z),zt=new zE(Z,L),nt=new KE(Z,L,dn,zt),wt=new tw(Z,nt,L,zt,dn),q=new $E(Z,Te,ee),_t=new BE(ie),gt=new _T(z,H,Pe,Te,zt,_t),Lt=new kT(z,ie),Pt=new ST,Mt=new RT(Pe),Wt=new OE(z,H,Ct,wt,y,f),Ut=new UT(z,wt,Te),It=new VT(Z,dn,Te,Ct),xt=new IE(Z,Pe,dn),At=new QE(Z,Pe,dn),dn.programs=gt.programs,z.capabilities=Te,z.extensions=Pe,z.properties=ie,z.renderLists=Pt,z.shadowMap=Ut,z.state=Ct,z.info=dn}E!==pi&&(P=new nw(E,e.width,e.height,d,o,c));const Rt=new HT(z,Z);this.xr=Rt,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){const U=Pe.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){const U=Pe.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(U){U===void 0||U===dt||(dt=U,this.setSize(yt,ht,!1))},this.getSize=function(U){return U.set(yt,ht)},this.setSize=function(U,K,mt=!0){if(Rt.isPresenting){fe("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=U,ht=K,e.width=Math.floor(U*dt),e.height=Math.floor(K*dt),mt===!0&&(e.style.width=U+"px",e.style.height=K+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,U,K)},this.getDrawingBufferSize=function(U){return U.set(yt*dt,ht*dt).floor()},this.setDrawingBufferSize=function(U,K,mt){yt=U,ht=K,dt=mt,e.width=Math.floor(U*mt),e.height=Math.floor(K*mt),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,U,K)},this.setEffects=function(U){if(E===pi){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let K=0;K<U.length;K++)if(U[K].isOutputPass===!0){fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(I)},this.getViewport=function(U){return U.copy(Gt)},this.setViewport=function(U,K,mt,rt){U.isVector4?Gt.set(U.x,U.y,U.z,U.w):Gt.set(U,K,mt,rt),Ct.viewport(I.copy(Gt).multiplyScalar(kn()).round())},this.getScissor=function(U){return U.copy(le)},this.setScissor=function(U,K,mt,rt){U.isVector4?le.set(U.x,U.y,U.z,U.w):le.set(U,K,mt,rt),Ct.scissor(W.copy(le).multiplyScalar(kn()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(U){Ct.setScissorTest(ce=U)},this.setOpaqueSort=function(U){Tt=U},this.setTransparentSort=function(U){Qt=U},this.getClearColor=function(U){return U.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor(...arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha(...arguments)},this.clear=function(U=!0,K=!0,mt=!0){let rt=0;if(U){let ot=!1;if(Q!==null){const Ot=Q.texture.format;ot=_.has(Ot)}if(ot){const Ot=Q.texture.type,Vt=S.has(Ot),Dt=Wt.getClearColor(),Ht=Wt.getClearAlpha(),ne=Dt.r,re=Dt.g,Se=Dt.b;Vt?(A[0]=ne,A[1]=re,A[2]=Se,A[3]=Ht,Z.clearBufferuiv(Z.COLOR,0,A)):(N[0]=ne,N[1]=re,N[2]=Se,N[3]=Ht,Z.clearBufferiv(Z.COLOR,0,N))}else rt|=Z.COLOR_BUFFER_BIT}K&&(rt|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),mt&&(rt|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt!==0&&Z.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),X=U},this.dispose=function(){e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),P!==null&&P.dispose(),Wt.dispose(),Pt.dispose(),Mt.dispose(),ee.dispose(),ie.dispose(),H.dispose(),wt.dispose(),nt.dispose(),zt.dispose(),It.dispose(),gt.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",ei),Rt.removeEventListener("sessionend",ka),oa.stop()};function de(U){U.preventDefault(),wf("WebGLRenderer: Context Lost."),F=!0}function Kt(){wf("WebGLRenderer: Context Restored."),F=!1;const U=dn.autoReset,K=Ut.enabled,mt=Ut.autoUpdate,rt=Ut.needsUpdate,ot=Ut.type;ae(),dn.autoReset=U,Ut.enabled=K,Ut.autoUpdate=mt,Ut.needsUpdate=rt,Ut.type=ot}function Ft(U){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function pe(U){const K=U.target;K.removeEventListener("dispose",pe),pn(K)}function pn(U){bi(U),ie.remove(U)}function bi(U){const K=ie.get(U).programs;K!==void 0&&(K.forEach(function(mt){gt.releaseProgram(mt)}),(U.isShaderMaterial||U.isNodeMaterial)&&gt.releaseShaderCache(U))}this.renderBufferDirect=function(U,K,mt,rt,ot,Ot){K===null&&(K=Xe);const Vt=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Dt=pc(U,K,mt,rt,ot);Ct.setMaterial(rt,Vt);let Ht=mt.index,ne=1;if(rt.wireframe===!0){if(Ht=nt.getWireframeAttribute(mt),Ht===void 0)return;ne=2}const re=mt.drawRange,Se=mt.attributes.position;let Xt=re.start*ne,_e=(re.start+re.count)*ne;Ot!==null&&(Xt=Math.max(Xt,Ot.start*ne),_e=Math.min(_e,(Ot.start+Ot.count)*ne)),Ht!==null?(Xt=Math.max(Xt,0),_e=Math.min(_e,Ht.count)):Se!=null&&(Xt=Math.max(Xt,0),_e=Math.min(_e,Se.count));const Oe=_e-Xt;if(Oe<0||Oe===1/0)return;zt.setup(ot,rt,Dt,mt,Ht);let Ze,Ke=xt;if(Ht!==null&&(Ze=L.get(Ht),Ke=At,Ke.setIndex(Ze)),ot.isMesh)rt.wireframe===!0?(Ct.setLineWidth(rt.wireframeLinewidth*kn()),Ke.setMode(Z.LINES)):Ke.setMode(Z.TRIANGLES);else if(ot.isLine){let Pn=rt.linewidth;Pn===void 0&&(Pn=1),Ct.setLineWidth(Pn*kn()),ot.isLineSegments?Ke.setMode(Z.LINES):ot.isLineLoop?Ke.setMode(Z.LINE_LOOP):Ke.setMode(Z.LINE_STRIP)}else ot.isPoints?Ke.setMode(Z.POINTS):ot.isSprite&&Ke.setMode(Z.TRIANGLES);if(ot.isBatchedMesh)if(Pe.get("WEBGL_multi_draw"))Ke.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{const Pn=ot._multiDrawStarts,qt=ot._multiDrawCounts,Kn=ot._multiDrawCount,Be=Ht?L.get(Ht).bytesPerElement:1,Ei=ie.get(rt).currentProgram.getUniforms();for(let Qn=0;Qn<Kn;Qn++)Ei.setValue(Z,"_gl_DrawID",Qn),Ke.render(Pn[Qn]/Be,qt[Qn])}else if(ot.isInstancedMesh)Ke.renderInstances(Xt,Oe,ot.count);else if(mt.isInstancedBufferGeometry){const Pn=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,qt=Math.min(mt.instanceCount,Pn);Ke.renderInstances(Xt,Oe,qt)}else Ke.render(Xt,Oe)};function Zo(U,K,mt,rt){X!==null&&U.isNodeMaterial&&X.setObject(rt,U),Ue===!0&&_t.setState(U,mt,!1),U.transparent===!0&&U.side===oi&&U.forceSinglePass===!1?(U.side=Mi,U.needsUpdate=!0,Xi(U,K,rt),U.side=Ir,U.needsUpdate=!0,Xi(U,K,rt),U.side=oi):Xi(U,K,rt)}this.compile=function(U,K,mt=null){mt===null&&(mt=U),X!==null&&X.renderStart(U,K,mt),w=Mt.get(mt),w.init(K),R.push(w),mt.traverseVisible(function(ot){ot.isLight&&ot.layers.test(K.layers)&&(w.pushLight(ot),ot.castShadow&&w.pushShadow(ot))}),U!==mt&&U.traverseVisible(function(ot){ot.isLight&&ot.layers.test(K.layers)&&(w.pushLight(ot),ot.castShadow&&w.pushShadow(ot))}),w.setupLights(),X!==null&&X.updateLights(w.state.lightsArray),cn=this.localClippingEnabled,Ue=_t.init(this.clippingPlanes,cn),Ue===!0&&_t.setGlobalState(this.clippingPlanes,K),X!==null&&Ut.render(w.state.shadowsArray,mt,K);const rt=new Set;return U.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;const Ot=ot.material;if(Ot)if(Array.isArray(Ot))for(let Vt=0;Vt<Ot.length;Vt++){const Dt=Ot[Vt];Zo(Dt,mt,K,ot),rt.add(Dt)}else Zo(Ot,mt,K,ot),rt.add(Ot)}),w=R.pop(),X!==null&&X.renderEnd(),rt},this.compileAsync=function(U,K,mt=null){const rt=this.compile(U,K,mt);return new Promise(ot=>{function Ot(){if(rt.forEach(function(Vt){const Ht=ie.get(Vt).currentProgram;(Ht===void 0||Ht.isReady())&&rt.delete(Vt)}),rt.size===0){ot(U);return}setTimeout(Ot,10)}Pe.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let Wi=null;function Vn(U){Wi&&Wi(U)}function ei(){oa.stop()}function ka(){oa.start()}const oa=new K_;oa.setAnimationLoop(Vn),typeof self<"u"&&oa.setContext(self),this.setAnimationLoop=function(U){Wi=U,Rt.setAnimationLoop(U),U===null?oa.stop():oa.start()},Rt.addEventListener("sessionstart",ei),Rt.addEventListener("sessionend",ka),this.render=function(U,K){if(K!==void 0&&K.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;X!==null&&X.renderStart(U,K);const mt=Rt.enabled===!0&&Rt.isPresenting===!0,rt=P!==null&&(Q===null||mt)&&P.begin(z,Q);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera(K),K=Rt.getCamera()),U.isScene===!0&&U.onBeforeRender(z,U,K,Q),w=Mt.get(U,R.length),w.init(K),w.state.textureUnits=ee.getTextureUnits(),R.push(w),ye.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?Le.setFromArrayCamera(K):jt.setFromProjectionMatrix(ye,xa,K.reversedDepth),cn=this.localClippingEnabled,Ue=_t.init(this.clippingPlanes,cn),D=Pt.get(U,b.length),D.init(),b.push(D),this.info.render.frame++,Rt.enabled===!0&&Rt.isPresenting===!0){const Vt=z.xr.getDepthSensingMesh();Vt!==null&&Ko(Vt,K,-1/0,z.sortObjects)}Ko(U,K,0,z.sortObjects),D.finish(),X!==null&&X.updateLights(w.state.lightsArray),z.sortObjects===!0&&D.sort(Tt,Qt),Tn=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,Tn&&Wt.addToRenderList(D,U),this.info.autoReset===!0&&this.info.reset(),Ue===!0&&_t.beginShadows();const ot=w.state.shadowsArray;if(Ut.render(ot,U,K),Ue===!0&&_t.endShadows(),(rt&&P.hasRenderPass())===!1){const Vt=D.opaque,Dt=D.transmissive;if(w.setupLights(),K.isArrayCamera){const Ht=K.cameras;if(Dt.length>0)for(let ne=0,re=Ht.length;ne<re;ne++){const Se=Ht[ne];Qo(Vt,Dt,U,Se)}Tn&&Wt.render(U);for(let ne=0,re=Ht.length;ne<re;ne++){const Se=Ht[ne];dc(D,U,Se,Se.viewport)}}else Dt.length>0&&Qo(Vt,Dt,U,K),Tn&&Wt.render(U),dc(D,U,K)}Q!==null&&k===0&&(ee.updateMultisampleRenderTarget(Q),ee.updateRenderTargetMipmap(Q)),rt&&P.end(z),U.isScene===!0&&U.onAfterRender(z,U,K),zt.resetDefaultState(),et=-1,st=null,R.pop(),R.length>0?(w=R[R.length-1],ee.setTextureUnits(w.state.textureUnits),Ue===!0&&_t.setGlobalState(z.clippingPlanes,w.state.camera)):w=null,b.pop(),b.length>0?D=b[b.length-1]:D=null,X!==null&&X.renderEnd()};function Ko(U,K,mt,rt){if(U.visible===!1)return;if(U.layers.test(K.layers)){if(U.isGroup)mt=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(K);else if(U.isLight)w.pushLight(U),U.castShadow&&w.pushShadow(U);else if(U.isSprite){const Vt=K.isArrayCamera?Le:jt;if(!U.frustumCulled||U.intersectsFrustum(Vt)){rt&&xn.setFromMatrixPosition(U.matrixWorld).applyMatrix4(ye);const Dt=wt.update(U),Ht=U.material;Ht.visible&&D.push(U,Dt,Ht,mt,xn.z,null,K)}}else if(U.isMesh||U.isLine||U.isPoints){const Vt=K.isArrayCamera?Le:jt;if(!U.frustumCulled||U.intersectsFrustum(Vt)){const Dt=wt.update(U),Ht=U.material;if(rt&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),xn.copy(U.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),xn.copy(Dt.boundingSphere.center)),xn.applyMatrix4(U.matrixWorld).applyMatrix4(ye)),Array.isArray(Ht)){const ne=Dt.groups;for(let re=0,Se=ne.length;re<Se;re++){const Xt=ne[re],_e=Ht[Xt.materialIndex];_e&&_e.visible&&D.push(U,Dt,_e,mt,xn.z,Xt,K)}}else Ht.visible&&D.push(U,Dt,Ht,mt,xn.z,null,K)}}}const Ot=U.children;for(let Vt=0,Dt=Ot.length;Vt<Dt;Vt++)Ko(Ot[Vt],K,mt,rt)}function dc(U,K,mt,rt){const{opaque:ot,transmissive:Ot,transparent:Vt}=U;w.setupLightsView(mt),Ue===!0&&_t.setGlobalState(z.clippingPlanes,mt),rt&&Ct.viewport(I.copy(rt)),ot.length>0&&Sa(ot,K,mt),Ot.length>0&&Sa(Ot,K,mt),Vt.length>0&&Sa(Vt,K,mt),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Qo(U,K,mt,rt){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[rt.id]===void 0){const Xt=Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[rt.id]=new di(1,1,{generateMipmaps:!0,type:Xt?Ma:pi,minFilter:Ss,samples:Math.max(4,Te.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}const Ot=w.state.transmissionRenderTarget[rt.id],Vt=rt.viewport||I;Ot.setSize(Vt.z*z.transmissionResolutionScale,Vt.w*z.transmissionResolutionScale);const Dt=z.getRenderTarget(),Ht=z.getActiveCubeFace(),ne=z.getActiveMipmapLevel();z.setRenderTarget(Ot),z.getClearColor(j),ft=z.getClearAlpha(),ft<1&&z.setClearColor(16777215,.5),z.clear(),Tn&&Wt.render(mt);const re=z.toneMapping;z.toneMapping=Ms;const Se=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),w.setupLightsView(rt),Ue===!0&&_t.setGlobalState(z.clippingPlanes,rt),Sa(U,mt,rt),ee.updateMultisampleRenderTarget(Ot),ee.updateRenderTargetMipmap(Ot),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let _e=0,Oe=K.length;_e<Oe;_e++){const Ze=K[_e],{object:Ke,geometry:Pn,material:qt,group:Kn}=Ze;if(qt.side===oi&&Ke.layers.test(rt.layers)){const Be=qt.side;qt.side=Mi,qt.needsUpdate=!0,qr(Ke,mt,rt,Pn,qt,Kn),qt.side=Be,qt.needsUpdate=!0,Xt=!0}}Xt===!0&&(ee.updateMultisampleRenderTarget(Ot),ee.updateRenderTargetMipmap(Ot))}z.setRenderTarget(Dt,Ht,ne),z.setClearColor(j,ft),Se!==void 0&&(rt.viewport=Se),z.toneMapping=re}function Sa(U,K,mt){const rt=K.isScene===!0?K.overrideMaterial:null;for(let ot=0,Ot=U.length;ot<Ot;ot++){const Vt=U[ot],{object:Dt,geometry:Ht,group:ne}=Vt;let re=Vt.material;re.allowOverride===!0&&rt!==null&&(re=rt),Dt.layers.test(mt.layers)&&qr(Dt,K,mt,Ht,re,ne)}}function qr(U,K,mt,rt,ot,Ot){X!==null&&ot.isNodeMaterial&&X.setObject(U,ot),U.onBeforeRender(z,K,mt,rt,ot,Ot),U.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),ot.onBeforeRender(z,K,mt,rt,U,Ot),ot.transparent===!0&&ot.side===oi&&ot.forceSinglePass===!1?(ot.side=Mi,ot.needsUpdate=!0,z.renderBufferDirect(mt,K,rt,ot,U,Ot),ot.side=Ir,ot.needsUpdate=!0,z.renderBufferDirect(mt,K,rt,ot,U,Ot),ot.side=oi):z.renderBufferDirect(mt,K,rt,ot,U,Ot),U.onAfterRender(z,K,mt,rt,ot,Ot)}function Va(U){let K=0;for(const mt of U)mt.texture!==null&&K++;return K}function Xi(U,K,mt){K.isScene!==!0&&(K=Xe);const rt=ie.get(U),ot=w.state.lights,Ot=w.state.shadowsArray,Vt=ot.state.version,Dt=gt.getParameters(U,ot.state,Ot,K,mt,w.state.lightProbeGridArray),Ht=gt.getProgramCacheKey(Dt);let ne=rt.programs;rt.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?K.environment:null,rt.fog=K.fog;const re=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;rt.envMap=H.get(U.envMap||rt.environment,re),rt.envMapRotation=rt.environment!==null&&U.envMap===null?K.environmentRotation:U.envMapRotation,ne===void 0&&(U.addEventListener("dispose",pe),ne=new Map,rt.programs=ne,rt.programVariants=new Map);let Se=ne.get(Ht);if(Se!==void 0){if(rt.currentProgram===Se&&rt.lightsStateVersion===Vt)return Rn(U,Dt),Se}else Dt.uniforms=gt.getUniforms(U),X!==null&&U.isNodeMaterial&&X.build(U,mt,Dt),U.onBeforeCompile(Dt,z),Se=gt.acquireProgram(Dt,Ht),ne.set(Ht,Se),rt.uniforms=Dt.uniforms;const Xt=rt.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Xt.clippingPlanes=_t.uniform),Rn(U,Dt),rt.needsLights=Wa(U),rt.lightsStateVersion=Vt,rt.needsLights&&(Xt.ambientLightColor.value=ot.state.ambient,Xt.sunLights.value=ot.state.sun,Xt.sunLightShadows.value=ot.state.sunShadow,Xt.directionalLights.value=ot.state.directional,Xt.directionalLightShadows.value=ot.state.directionalShadow,Xt.spotLights.value=ot.state.spot,Xt.spotLightShadows.value=ot.state.spotShadow,Xt.rectAreaLights.value=ot.state.rectArea,Xt.ltc_1.value=ot.state.rectAreaLTC1,Xt.ltc_2.value=ot.state.rectAreaLTC2,Xt.pointLights.value=ot.state.point,Xt.pointLightShadows.value=ot.state.pointShadow,Xt.hemisphereLights.value=ot.state.hemi,Xt.sunShadowMatrix.value=ot.state.sunShadowMatrix,Xt.sunShadowCascade.value=ot.state.sunShadowCascade,Xt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,Xt.spotLightMatrix.value=ot.state.spotLightMatrix,Xt.spotLightMap.value=ot.state.spotLightMap,Xt.pointShadowMatrix.value=ot.state.pointShadowMatrix),rt.numLightProbeGrids=Va(w.state.lightProbeGridArray),rt.currentProgram=Se,rt.uniformsList=null,Se}function cr(U,K,mt,rt,ot){const Ot=ie.get(U),Vt=Ot.currentProgram.id+","+rt+","+ot;let Dt=Ot.programVariants.get(Vt);return Dt===void 0?(Dt=Xi(U,K,mt),Ot.programVariants.set(Vt,Dt)):(Ot.currentProgram=Dt,Ot.uniformsList=null,Ot.outputColorSpace=rt,Ot.toneMapping=ot),Dt}function qa(U){if(U.uniformsList===null){const K=U.currentProgram.getUniforms();U.uniformsList=mf.seqWithValue(K.seq,U.uniforms)}return U.uniformsList}function Rn(U,K){const mt=ie.get(U);mt.outputColorSpace=K.outputColorSpace,mt.batching=K.batching,mt.batchingColor=K.batchingColor,mt.instancing=K.instancing,mt.instancingColor=K.instancingColor,mt.instancingMorph=K.instancingMorph,mt.skinning=K.skinning,mt.morphTargets=K.morphTargets,mt.morphNormals=K.morphNormals,mt.morphColors=K.morphColors,mt.morphTargetsCount=K.morphTargetsCount,mt.numClippingPlanes=K.numClippingPlanes,mt.numIntersection=K.numClipIntersection,mt.vertexAlphas=K.vertexAlphas,mt.vertexTangents=K.vertexTangents,mt.toneMapping=K.toneMapping}function pc(U,K,mt,rt,ot){K.isScene!==!0&&(K=Xe),ee.resetTextureUnits();const Ot=K.fog,Vt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial?K.environment:null,Dt=Q===null?z.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ce.workingColorSpace,Ht=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial&&!rt.envMap||rt.isMeshPhongMaterial&&!rt.envMap,ne=H.get(rt.envMap||Vt,Ht),re=rt.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,Se=!!mt.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Xt=!!mt.morphAttributes.position,_e=!!mt.morphAttributes.normal,Oe=!!mt.morphAttributes.color;let Ze=Ms;rt.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ze=z.toneMapping);const Ke=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,Pn=Ke!==void 0?Ke.length:0,qt=ie.get(rt),Kn=w.state.lights;if(Ue===!0&&(cn===!0||U!==st)){const Ie=U===st&&rt.id===et;_t.setState(rt,U,Ie)}let Be=!1,Ei=!1;rt.version===qt.__version?qt.needsLights&&qt.lightsStateVersion!==Kn.state.version||ot.isBatchedMesh&&qt.batching===!1||!ot.isBatchedMesh&&qt.batching===!0||ot.isBatchedMesh&&qt.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&qt.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&qt.instancing===!1||!ot.isInstancedMesh&&qt.instancing===!0||ot.isSkinnedMesh&&qt.skinning===!1||!ot.isSkinnedMesh&&qt.skinning===!0||ot.isInstancedMesh&&qt.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&qt.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&qt.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&qt.instancingMorph===!1&&ot.morphTexture!==null||qt.envMap!==ne||rt.fog===!0&&qt.fog!==Ot||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==_t.numPlanes||qt.numIntersection!==_t.numIntersection)||qt.vertexAlphas!==re||qt.vertexTangents!==Se||qt.morphTargets!==Xt||qt.morphNormals!==_e||qt.morphColors!==Oe||qt.morphTargetsCount!==Pn||qt.numLightProbeGrids!==Va(w.state.lightProbeGridArray)?Be=!0:(qt.outputColorSpace!==Dt||qt.toneMapping!==Ze)&&(Ei=!0):(Be=!0,qt.__version=rt.version);let Qn=qt.currentProgram;(Be===!0||Ei===!0)&&(Qn=Ei===!0?cr(rt,K,ot,Dt,Ze):Xi(rt,K,ot),X&&rt.isNodeMaterial&&X.onUpdateProgram(rt,Qn,qt));let ur=!1,la=!1,ca=!1;const ze=Qn.getUniforms(),On=qt.uniforms;if(Ct.useProgram(Qn.program)&&(ur=!0,la=!0,ca=!0),rt.id!==et&&(et=rt.id,la=!0),ur||st!==U){Ct.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),ze.setValue(Z,"projectionMatrix",U.projectionMatrix),ze.setValue(Z,"viewMatrix",U.matrixWorldInverse);const _n=ze.map.cameraPosition;_n!==void 0&&_n.setValue(Z,wn.setFromMatrixPosition(U.matrixWorld)),Te.logarithmicDepthBuffer&&ze.setValue(Z,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&ze.setValue(Z,"isOrthographic",U.isOrthographicCamera===!0),st!==U&&(st=U,la=!0,ca=!0)}if(qt.needsLights&&(Kn.state.sunShadowMap.length>0&&ze.setValue(Z,"sunShadowMap",Kn.state.sunShadowMap,ee),Kn.state.directionalShadowMap.length>0&&ze.setValue(Z,"directionalShadowMap",Kn.state.directionalShadowMap,ee),Kn.state.spotShadowMap.length>0&&ze.setValue(Z,"spotShadowMap",Kn.state.spotShadowMap,ee),Kn.state.pointShadowMap.length>0&&ze.setValue(Z,"pointShadowMap",Kn.state.pointShadowMap,ee)),ot.isSkinnedMesh){ze.setOptional(Z,ot,"bindMatrix"),ze.setOptional(Z,ot,"bindMatrixInverse");const Ie=ot.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),ze.setValue(Z,"boneTexture",Ie.boneTexture,ee))}ot.isBatchedMesh&&(ze.setOptional(Z,ot,"batchingTexture"),ze.setValue(Z,"batchingTexture",ot._matricesTexture,ee),ze.setOptional(Z,ot,"batchingIdTexture"),ze.setValue(Z,"batchingIdTexture",ot._indirectTexture,ee),ze.setOptional(Z,ot,"batchingColorTexture"),ot._colorsTexture!==null&&ze.setValue(Z,"batchingColorTexture",ot._colorsTexture,ee));const li=mt.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&q.update(ot,mt,Qn),(la||qt.receiveShadow!==ot.receiveShadow)&&(qt.receiveShadow=ot.receiveShadow,ze.setValue(Z,"receiveShadow",ot.receiveShadow)),(rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial)&&rt.envMap===null&&K.environment!==null&&(On.envMapIntensity.value=K.environmentIntensity),On.dfgLUT!==void 0&&(On.dfgLUT.value=WT()),la){if(ze.setValue(Z,"toneMappingExposure",z.toneMappingExposure),qt.needsLights&&mc(On,ca),Ot&&rt.fog===!0&&Lt.refreshFogUniforms(On,Ot),Lt.refreshMaterialUniforms(On,rt,dt,ht,w.state.transmissionRenderTarget[U.id]),qt.needsLights&&qt.numLightProbeGrids>0){const Ie=C;let _n=0;for(const wi of w.state.lightProbeGridArray)wi.texture!==null&&(Ie.textures[_n]=wi.texture,Ie.min[_n]=wi.boundingBox.min,Ie.max[_n]=wi.boundingBox.max,Ie.resolution[_n]=wi.resolution,Ie.intensity[_n]=wi.intensity,_n++);for(const wi in Ie)Ie[wi].length=_n;On.probesSH.value=Ie.textures,On.probesMin.value=Ie.min,On.probesMax.value=Ie.max,On.probesResolution.value=Ie.resolution,On.probesIntensity.value=Ie.intensity}mf.upload(Z,qa(qt),On,ee)}if(rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(mf.upload(Z,qa(qt),On,ee),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&ze.setValue(Z,"center",ot.center),ze.setValue(Z,"modelViewMatrix",ot.modelViewMatrix),ze.setValue(Z,"normalMatrix",ot.normalMatrix),ze.setValue(Z,"modelMatrix",ot.matrixWorld),rt.uniformsGroups!==void 0){const Ie=rt.uniformsGroups;for(let _n=0,wi=Ie.length;_n<wi;_n++){const Ya=Ie[_n];It.update(Ya,Qn),It.bind(Ya,Qn)}}return Qn}function mc(U,K){U.ambientLightColor.needsUpdate=K,U.sunLights.needsUpdate=K,U.sunLightShadows.needsUpdate=K,U.directionalLights.needsUpdate=K,U.directionalLightShadows.needsUpdate=K,U.pointLights.needsUpdate=K,U.pointLightShadows.needsUpdate=K,U.spotLights.needsUpdate=K,U.spotLightShadows.needsUpdate=K,U.rectAreaLights.needsUpdate=K,U.hemisphereLights.needsUpdate=K}function Wa(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(U,K,mt){const rt=ie.get(U);rt.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),ie.get(U.texture).__webglTexture=K,ie.get(U.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:mt,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,K){const mt=ie.get(U);mt.__webglFramebuffer=K,mt.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(U,K=0,mt=0){Q=U,G=K,k=mt;let rt=null,ot=!1,Ot=!1;if(U){const Dt=ie.get(U);if(Dt.__useDefaultFramebuffer!==void 0){Ct.bindFramebuffer(Z.FRAMEBUFFER,Dt.__webglFramebuffer),I.copy(U.viewport),W.copy(U.scissor),lt=U.scissorTest,Ct.viewport(I),Ct.scissor(W),Ct.setScissorTest(lt),et=-1;return}else if(Dt.__webglFramebuffer===void 0)ee.setupRenderTarget(U);else if(Dt.__hasExternalTextures)ee.rebindTextures(U,ie.get(U.texture).__webglTexture,ie.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){const re=U.depthTexture;if(Dt.__boundDepthTexture!==re){if(re!==null&&ie.has(re)&&(U.width!==re.image.width||U.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(U)}}const Ht=U.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Ot=!0);const ne=ie.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(ne[K])?rt=ne[K][mt]:rt=ne[K],ot=!0):U.samples>0&&ee.useMultisampledRTT(U)===!1?rt=ie.get(U).__webglMultisampledFramebuffer:Array.isArray(ne)?rt=ne[mt]:rt=ne,I.copy(U.viewport),W.copy(U.scissor),lt=U.scissorTest}else I.copy(Gt).multiplyScalar(dt).round(),W.copy(le).multiplyScalar(dt).round(),lt=ce;if(mt!==0&&(rt=V),Ct.bindFramebuffer(Z.FRAMEBUFFER,rt)&&Ct.drawBuffers(U,rt),Ct.viewport(I),Ct.scissor(W),Ct.setScissorTest(lt),ot){const Dt=ie.get(U.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+K,Dt.__webglTexture,mt)}else if(Ot){const Dt=K;for(let Ht=0;Ht<U.textures.length;Ht++){const ne=ie.get(U.textures[Ht]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Ht,ne.__webglTexture,mt,Dt)}}else if(U!==null&&mt!==0){const Dt=ie.get(U.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Dt.__webglTexture,mt)}et=-1};function Xa(U){const K=ie.get(U);return(K.__readFormat!==U.format||K.__readType!==U.type)&&(K.__readFormat=U.format,K.__readType=U.type,K.__formatReadable=Te.textureFormatReadable(U.format),K.__typeReadable=Te.textureTypeReadable(U.type)),K}this.readRenderTargetPixels=function(U,K,mt,rt,ot,Ot,Vt,Dt=0){if(!(U&&U.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=ie.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ht=Ht[Vt]),Array.isArray(Ht)&&(Ht=Ht[0]),Ht){const ne=Ct.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Ct.bindFramebuffer(Z.READ_FRAMEBUFFER,Ht);try{const re=U.textures[Dt],Se=re.format,Xt=re.type;U.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Dt);const _e=Xa(re);if(_e.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_e.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=U.width-rt&&mt>=0&&mt<=U.height-ot&&Z.readPixels(K,mt,rt,ot,Nt.convert(Se),Nt.convert(Xt),Ot)}finally{Ct.bindFramebuffer(Z.READ_FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(U,K,mt,rt,ot,Ot,Vt,Dt=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=ie.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ht=Ht[Vt]),Array.isArray(Ht)&&(Ht=Ht[0]),Ht)if(K>=0&&K<=U.width-rt&&mt>=0&&mt<=U.height-ot){const ne=Ct.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Ct.bindFramebuffer(Z.READ_FRAMEBUFFER,Ht);const re=U.textures[Dt],Se=re.format,Xt=re.type;U.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Dt);const _e=Xa(re);if(_e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Oe=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Oe),Z.bufferData(Z.PIXEL_PACK_BUFFER,Ot.byteLength,Z.STREAM_READ),Z.readPixels(K,mt,rt,ot,Nt.convert(Se),Nt.convert(Xt),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Ct.bindFramebuffer(Z.READ_FRAMEBUFFER,ne);const Ze=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await cS(Z,Ze,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Oe),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Ot),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Oe),Z.deleteSync(Ze),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,K=null,mt=0){const rt=Math.pow(2,-mt),ot=Math.floor(U.image.width*rt),Ot=Math.floor(U.image.height*rt),Vt=K!==null?K.x:0,Dt=K!==null?K.y:0;ee.setTexture2D(U,0),Ct.activeTexture(Z.TEXTURE0),Z.copyTexSubImage2D(Z.TEXTURE_2D,mt,0,0,Vt,Dt,ot,Ot),Ct.unbindTexture()},this.copyTextureToTexture=function(U,K,mt=null,rt=null,ot=0,Ot=0){let Vt,Dt,Ht,ne,re,Se,Xt,_e,Oe;const Ze=U.isCompressedTexture?U.mipmaps[Ot]:U.image;if(mt!==null)Vt=mt.max.x-mt.min.x,Dt=mt.max.y-mt.min.y,Ht=mt.isBox3?mt.max.z-mt.min.z:1,ne=mt.min.x,re=mt.min.y,Se=mt.isBox3?mt.min.z:0;else{const ze=Math.pow(2,-ot);Vt=Math.floor(U.width*ze),Dt=Math.floor(U.height*ze),U.isDataArrayTexture?Ht=Ze.depth:U.isData3DTexture?Ht=Math.floor(Ze.depth*ze):Ht=1,ne=0,re=0,Se=0}rt!==null?(Xt=rt.x,_e=rt.y,Oe=rt.z):(Xt=0,_e=0,Oe=0);const Ke=Nt.convert(K.format),Pn=Nt.convert(K.type);let qt;K.isData3DTexture?(ee.setTexture3D(K,0),qt=Z.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(ee.setTexture2DArray(K,0),qt=Z.TEXTURE_2D_ARRAY):(ee.setTexture2D(K,0),qt=Z.TEXTURE_2D),Ct.activeTexture(Z.TEXTURE0),Ct.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,K.flipY),Ct.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),Ct.pixelStorei(Z.UNPACK_ALIGNMENT,K.unpackAlignment);const Kn=Ct.getParameter(Z.UNPACK_ROW_LENGTH),Be=Ct.getParameter(Z.UNPACK_IMAGE_HEIGHT),Ei=Ct.getParameter(Z.UNPACK_SKIP_PIXELS),Qn=Ct.getParameter(Z.UNPACK_SKIP_ROWS),ur=Ct.getParameter(Z.UNPACK_SKIP_IMAGES);Ct.pixelStorei(Z.UNPACK_ROW_LENGTH,Ze.width),Ct.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ze.height),Ct.pixelStorei(Z.UNPACK_SKIP_PIXELS,ne),Ct.pixelStorei(Z.UNPACK_SKIP_ROWS,re),Ct.pixelStorei(Z.UNPACK_SKIP_IMAGES,Se);const la=U.isDataArrayTexture||U.isData3DTexture,ca=K.isDataArrayTexture||K.isData3DTexture;if(U.isDepthTexture){const ze=ie.get(U),On=ie.get(K),li=ie.get(ze.__renderTarget),Ie=ie.get(On.__renderTarget);Ct.bindFramebuffer(Z.READ_FRAMEBUFFER,li.__webglFramebuffer),Ct.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let _n=0;_n<Ht;_n++)la&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ie.get(U).__webglTexture,ot,Se+_n),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ie.get(K).__webglTexture,Ot,Oe+_n)),Z.blitFramebuffer(ne,re,ne+Vt,re+Dt,Xt,_e,Xt+Vt,_e+Dt,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Ct.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(ot!==0||U.isRenderTargetTexture||ie.has(U)){const ze=ie.get(U),On=ie.get(K);Ct.bindFramebuffer(Z.READ_FRAMEBUFFER,it),Ct.bindFramebuffer(Z.DRAW_FRAMEBUFFER,$);for(let li=0;li<Ht;li++)la?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ze.__webglTexture,ot,Se+li):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,ze.__webglTexture,ot),ca?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,On.__webglTexture,Ot,Oe+li):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,On.__webglTexture,Ot),ot!==0?Z.blitFramebuffer(ne,re,ne+Vt,re+Dt,Xt,_e,Xt+Vt,_e+Dt,Z.COLOR_BUFFER_BIT,Z.NEAREST):ca?Z.copyTexSubImage3D(qt,Ot,Xt,_e,Oe+li,ne,re,Vt,Dt):Z.copyTexSubImage2D(qt,Ot,Xt,_e,ne,re,Vt,Dt);Ct.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else ca?U.isDataTexture||U.isData3DTexture?Z.texSubImage3D(qt,Ot,Xt,_e,Oe,Vt,Dt,Ht,Ke,Pn,Ze.data):K.isCompressedArrayTexture?Z.compressedTexSubImage3D(qt,Ot,Xt,_e,Oe,Ze.width,Ze.height,Ht,Ke,Ze.data):Z.texSubImage3D(qt,Ot,Xt,_e,Oe,Vt,Dt,Ht,Ke,Pn,Ze):U.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Ot,Xt,_e,Vt,Dt,Ke,Pn,Ze.data):U.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Ot,Xt,_e,Ze.width,Ze.height,Ke,Ze.data):Z.texSubImage2D(Z.TEXTURE_2D,Ot,Xt,_e,Vt,Dt,Ke,Pn,Ze);Ct.pixelStorei(Z.UNPACK_ROW_LENGTH,Kn),Ct.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Be),Ct.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ei),Ct.pixelStorei(Z.UNPACK_SKIP_ROWS,Qn),Ct.pixelStorei(Z.UNPACK_SKIP_IMAGES,ur),Ot===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&Z.generateMipmap(qt),Ct.unbindTexture()},this.initRenderTarget=function(U){ie.get(U).__webglFramebuffer===void 0&&ee.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?ee.setTextureCube(U,0):U.isData3DTexture?ee.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?ee.setTexture2DArray(U,0):ee.setTexture2D(U,0),Ct.unbindTexture()},this.resetState=function(){G=0,k=0,Q=null,Ct.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}}const Ox="/vaz2107/assets/frost-BKVOsQYr.webp",zx="/vaz2107/assets/hand-a-KbPJ97_G.webp",Ix="/vaz2107/assets/hand-n-nX81gPDM.webp",Fx="/vaz2107/assets/hand-Zd8iPAvC.webp",YT={fir:[[.001953125,.65625,.123046875,.998046875,.3543],[.126953125,.65625,.28515625,.998046875,.4629],[.2890625,.65625,.4140625,.998046875,.3657],[.41796875,.65625,.5830078125,.998046875,.4829]],pine:[[.5869140625,.65625,.7236328125,.998046875,.4],[.7275390625,.65625,.826171875,.998046875,.2886],[.830078125,.65625,.9931640625,.998046875,.4771]],birch:[[.001953125,.310546875,.14306640625,.65234375,.4129],[.14697265625,.310546875,.30322265625,.65234375,.4571],[.30712890625,.310546875,.42431640625,.65234375,.3429],[.42822265625,.310546875,.59912109375,.65234375,.5]],bush:[[.60302734375,.310546875,.72998046875,.4814453125,.7429],[.73388671875,.310546875,.90625,.4814453125,1.0086]],line:[[.001953125,.0986328125,.998046875,.306640625,4.7887]]},jT={izba:[.0009765625,.2993055555555556,.5380859375,.9986111111111111],panes:[{px:[392,1026,500,1204],uv:[.13435752878838453,.42594941403352615,.1730810351301736,.5167185877466252]},{px:[710,1026,822,1204],uv:[.2483767419058745,.42594941403352615,.28853445218624835,.5167185877466252]},{px:[1033,1026,1145,1204],uv:[.36418870994659547,.42594941403352615,.4043464202269693,.5167185877466252]},{px:[718,484,812,612],uv:[.2512451497830441,.7278334075063047,.2849489423397864,.7931056223112298]}],moose:[.546875,.6069444444444445,.91796875,.9986111111111111,1.3475],logs:[.54736328125,.3006944444444445,.85888671875,.5826388888888889],white:[.9765625,.02083333333333337],car:{side:[.0009765625,.07499999999999996,.4140625,.2777777777777778],front:[.419921875,.01736111111111116,.65185546875,.2777777777777778],rear:[.6591796875,.01736111111111116,.88232421875,.2777777777777778]}},Li={trees:YT,photo:jT},Bx="/vaz2107/assets/photo-a-CUiHCane.webp",Hx="/vaz2107/assets/photo-BaHyt8Hu.webp",Gx="/vaz2107/assets/road-Ch_NZK69.webp",kx="/vaz2107/assets/snow-C8YLbhQl.webp",Vx="/vaz2107/assets/trees-a-ScFsO_GC.webp",qx="/vaz2107/assets/trees-BKQEKg7e.webp",tr=r=>({u0:r[0],v0:r[1],u1:r[2],v1:r[3]}),Yl=r=>r.map(t=>({...tr(t),aspect:t[4]})),Lr={fir:Yl(Li.trees.fir),pine:Yl(Li.trees.pine),birch:Yl(Li.trees.birch),bush:Yl(Li.trees.bush),line:Yl(Li.trees.line)},_a={izba:tr(Li.photo.izba),panes:Li.photo.panes.map(r=>({px:r.px,uv:tr(r.uv)})),moose:{...tr(Li.photo.moose),aspect:Li.photo.moose[4]},logs:tr(Li.photo.logs),white:Li.photo.white,car:{side:tr(Li.photo.car.side),front:tr(Li.photo.car.front),rear:tr(Li.photo.car.rear)}};async function ZT(r){const t=new Image;t.src=r,await t.decode();const e=document.createElement("canvas"),a=e.width=t.naturalWidth,o=e.height=t.naturalHeight,c=e.getContext("2d",{willReadFrequently:!0});c.drawImage(t,0,0);const u=c.getImageData(0,0,a,o).data;return e.width=e.height=0,{d:u,w:a,h:o}}function $s(r,t,e,a,o=!1){const c=new hc(r,t,e,sa,pi);return c.colorSpace=a?_i:xs,c.magFilter=Un,c.minFilter=Ss,c.generateMipmaps=!0,c.anisotropy=8,o&&(c.wrapS=c.wrapT=rc),c.needsUpdate=!0,c}function Ur(r,t){const{w:e,h:a}=r,o=new Uint8Array(e*a*4);for(let c=0;c<a;c++){let u=c*e*4,d=(a-1-c)*e*4;for(let f=0;f<e;f++,u+=4,d+=4)o[d]=r.d[u],o[d+1]=r.d[u+1],o[d+2]=r.d[u+2],o[d+3]=t?t.d[u]:255}return o}function Wx(r,t,e,a,o){const c=new Float32Array(t*e);for(let f=0;f<t*e;f++)c[f]=r[f*4]*.3+r[f*4+1]*.5+r[f*4+2]*.2;const u=new Uint8Array(t*e*4),d=f=>o?(f+t)%t:Math.min(t-1,Math.max(0,f));for(let f=0;f<e;f++){const h=(f-1+e)%e*t,g=(f+1)%e*t;for(let m=0;m<t;m++){const x=f*t+m,M=(c[f*t+d(m-1)]-c[f*t+d(m+1)])*.7+(c[f*t+d(m-3)]-c[f*t+d(m+3)])*.3,y=(c[h+m]-c[g+m])*.7+(c[(f-3+e)%e*t+m]-c[(f+3)%e*t+m])*.3;u[x*4]=Math.min(255,Math.max(0,128+M*a)),u[x*4+1]=Math.min(255,Math.max(0,128+y*a)),u[x*4+2]=c[x],u[x*4+3]=Math.min(255,Math.max(0,(150-c[x])*3))}}return u}async function KT(r){const t=[qx,Vx,Hx,Bx,Gx,kx,Ox,Fx,zx,Ix];let e=0;const a=async N=>{const C=await ZT(N);return r(++e/t.length),C},o=await a(qx),c=$s(Ur(o,await a(Vx)),o.w,o.h,!0),u=await a(Hx),d=$s(Ur(u,await a(Bx)),u.w,u.h,!0),f=await a(Gx),h=Ur(f,null),g=$s(h,f.w,f.h,!0,!0),m=$s(Wx(h,f.w,f.h,1.1,!1),f.w,f.h,!1,!0);g.wrapS=m.wrapS=Fa;const x=await a(kx),M=$s(Wx(Ur(x,null),x.w,x.h,2.4,!0),x.w,x.h,!1,!0),y=await a(Ox),E=$s(Ur(y,null),y.w,y.h,!1),_=await a(Fx),S=$s(Ur(_,await a(zx)),_.w,_.h,!0),A=await a(Ix);return{trees:c,photo:d,road:g,roadN:m,snow:M,frost:E,hand:S,handN:$s(Ur(A,null),A.w,A.h,!1)}}const y0=r=>r<=.04045?r/12.92:Math.pow((r+.055)/1.055,2.4),Bt=(r,t=1)=>[y0((r>>16&255)/255)*t,y0((r>>8&255)/255)*t,y0((r&255)/255)*t],Da=(r,t)=>[r[0]-t[0],r[1]-t[1],r[2]-t[2]],Po=(r,t)=>[r[1]*t[2]-r[2]*t[1],r[2]*t[0]-r[0]*t[2],r[0]*t[1]-r[1]*t[0]],Na=r=>{const t=Math.sqrt(r[0]*r[0]+r[1]*r[1]+r[2]*r[2])||1;return[r[0]/t,r[1]/t,r[2]/t]};class be{constructor(t=[.5,.5]){this.white=t}white;p=[];n=[];c=[];t=[];e=[];s=[];i=[];m=new He;k=[.6,0,0,1];nm=new ue;v=new tt;w=new tt;eu=new Es(0,0,0,"YXZ");at(t,e,a,o=0,c=0,u=0){return this.eu.set(c,o,u),this.m.makeRotationFromEuler(this.eu).setPosition(t,e,a),this.nm.setFromMatrix4(this.m),this}home(){return this.at(0,0,0)}mat(t,e=0,a=0,o=1){return this.k=[t,e,a,o],this}vert(t,e,a,o,c,u){return this.v.set(t[0],t[1],t[2]).applyMatrix4(this.m),this.w.set(e[0],e[1],e[2]).applyMatrix3(this.nm).normalize(),this.p.push(this.v.x,this.v.y,this.v.z),this.n.push(this.w.x,this.w.y,this.w.z),this.c.push(a[0],a[1],a[2]),this.t.push(o,c),this.e.push(u),this.s.push(this.k[0],this.k[1],this.k[2],this.k[3]),this.p.length/3-1}quad(t,e,a,o,c,u={}){const d=Na(Po(Da(e,t),Da(o,t))),f=u.emit??0,h=u.uv??{u0:this.white[0],v0:this.white[1],u1:this.white[0],v1:this.white[1]},g=u.top??c,m=this.vert(t,d,c,h.u0,h.v0,f);return this.vert(e,d,c,h.u1,h.v0,f),this.vert(a,d,g,h.u1,h.v1,f),this.vert(o,d,g,h.u0,h.v1,f),this.i.push(m,m+1,m+2,m,m+2,m+3),this}tri(t,e,a,o,c=0){const u=Na(Po(Da(e,t),Da(a,t))),d=this.vert(t,u,o,this.white[0],this.white[1],c);return this.vert(e,u,o,this.white[0],this.white[1],c),this.vert(a,u,o,this.white[0],this.white[1],c),this.i.push(d,d+1,d+2),this}box(t,e,a,o,c,u,d,f={}){const h=o/2,g=c/2,m=u/2,[x,M]=f.taper??[1,1],y=f.shift??0,E=[t-h,e-g,a+m],_=[t+h,e-g,a+m],S=[t+h,e-g,a-m],A=[t-h,e-g,a-m],N=[t-h*x,e+g,a+m*M+y],C=[t+h*x,e+g,a+m*M+y],D=[t+h*x,e+g,a-m*M+y],w=[t-h*x,e+g,a-m*M+y],b={emit:f.emit,uv:f.uv};return this.quad(E,_,C,N,d,b),this.quad(_,S,D,C,d,b),this.quad(S,A,w,D,d,b),this.quad(A,E,N,w,d,b),this.quad(N,C,D,w,f.top??d,{emit:f.emit}),this.quad(A,S,_,E,d,{emit:f.emit}),this}rbox(t,e,a,o,c,u,d,f,h={}){const g=[o/2,c/2,u/2],m=Math.max(1e-5,Math.min(d,g[0]*.999,g[1]*.999,g[2]*.999)),x=h.seg??2,M=g.map(E=>{const _=[];for(let S=x;S>=0;S--)_.push(-(E-m)-m*Math.tan(Math.PI/4*S/x));for(let S=0;S<=x;S++)_.push(E-m+m*Math.tan(Math.PI/4*S/x));return _}),y=h.uv??{u0:this.white[0],v0:this.white[1],u1:this.white[0],v1:this.white[1]};for(const[E,_,S,A]of[[0,1,2,1],[0,1,2,-1],[1,2,0,1],[1,2,0,-1],[2,0,1,1],[2,0,1,-1]]){const N=this.p.length/3,C=M[E].length,D=M[_].length;for(let w=0;w<D;w++)for(let b=0;b<C;b++){const R=[0,0,0];R[E]=M[E][b],R[_]=M[_][w],R[S]=A*g[S];const P=R.map((F,X)=>Math.min(g[X]-m,Math.max(m-g[X],F))),z=Na(Da(R,P));this.vert([t+P[0]+z[0]*m,e+P[1]+z[1]*m,a+P[2]+z[2]*m],z,f,y.u0+(y.u1-y.u0)*(M[E][b]/(2*g[E])+.5),y.v0+(y.v1-y.v0)*(M[_][w]/(2*g[_])+.5),h.emit??0)}for(let w=0;w<D-1;w++)for(let b=0;b<C-1;b++){const R=N+w*C+b;A>0?this.i.push(R,R+1,R+C+1,R,R+C+1,R+C):this.i.push(R,R+C+1,R+1,R,R+C,R+C+1)}}return this}lathe(t,e,a,o=0){const c=t.slice(1).map((d,f)=>{const h=d[0]-t[f][0],g=d[1]-t[f][1],m=Math.hypot(h,g)||1;return[g/m,-h/m]}),u=(d,f)=>{if(!f||d[0]*f[0]+d[1]*f[1]<.6)return d;const h=Math.hypot(d[0]+f[0],d[1]+f[1]);return[(d[0]+f[0])/h,(d[1]+f[1])/h]};for(let d=0;d<c.length;d++){const f=this.p.length/3,h=[[t[d],u(c[d],c[d-1])],[t[d+1],u(c[d],c[d+1])]];for(const[g,m]of h)for(let x=0;x<=e;x++){const M=x/e*Math.PI*2,y=Math.cos(M),E=Math.sin(M);this.vert([g[0]*y,g[0]*E,g[1]],[m[0]*y,m[0]*E,m[1]],a,this.white[0],this.white[1],o)}for(let g=0;g<e;g++){const m=f+g,x=m+e+1;this.i.push(m,m+1,x,m+1,x+1,x)}}return this}frame(t,e,a,o,c,u,d,f,h,g=0){const m=o/2-u/2,x=c/2-u/2,M=[];for(const[C,D,w]of[[m-f,x-f,0],[f-m,x-f,90],[f-m,f-x,180],[m-f,f-x,270]])for(let b=0;b<=4;b++){const R=(w+90*b/4)*Math.PI/180;M.push([C+Math.cos(R)*f,D+Math.sin(R)*f,Math.cos(R),Math.sin(R)])}const y=Math.min(u,d)*.3,[E,_]=[u/2,d/2],S=[[E,y-_,.924,-.383],[E,_-y,.924,.383],[E-y,_,.383,.924],[y-E,_,-.383,.924],[-E,_-y,-.924,.383],[-E,y-_,-.924,-.383],[y-E,-_,-.383,-.924],[E-y,-_,.383,-.924]],A=this.p.length/3;for(const[C,D,w,b]of M)for(const[R,P,z,F]of S)this.vert([t+C+w*R,e+D+b*R,a+P],[w*z,b*z,F],h,this.white[0],this.white[1],g);const N=S.length;for(let C=0;C<M.length;C++)for(let D=0;D<N;D++){const w=A+C*N+D,b=A+(C+1)%M.length*N+D,R=A+C*N+(D+1)%N,P=A+(C+1)%M.length*N+(D+1)%N;this.i.push(w,b,P,w,P,R)}return this}beam(t,e,a,o,c,u=[0,1,0],d=0){const f=Na(Da(e,t)),h=Na(Po(f,u)),g=Na(Po(h,f)),m=(M,y,E)=>[M[0]+h[0]*y*a/2+g[0]*E*o/2,M[1]+h[1]*y*a/2+g[1]*E*o/2,M[2]+h[2]*y*a/2+g[2]*E*o/2],x={emit:d};return this.quad(m(t,1,-1),m(e,1,-1),m(e,1,1),m(t,1,1),c,x),this.quad(m(e,-1,-1),m(t,-1,-1),m(t,-1,1),m(e,-1,1),c,x),this.quad(m(t,-1,1),m(t,1,1),m(e,1,1),m(e,-1,1),c,x),this.quad(m(t,1,-1),m(t,-1,-1),m(e,-1,-1),m(e,1,-1),c,x),this.quad(m(t,-1,-1),m(t,1,-1),m(t,1,1),m(t,-1,1),c,x),this.quad(m(e,1,-1),m(e,-1,-1),m(e,-1,1),m(e,1,1),c,x),this}loft(t,e,a,o,c={}){const u=c.emit??0,d=this.p.length/3,f=t.length-1,h=[0];for(let m=1;m<=f;m++){const x=Da(t[m].p,t[m-1].p);h.push(h[m-1]+Math.hypot(x[0],x[1],x[2]))}for(let m=0;m<=f;m++){const x=t[m],M=Na(Da(t[Math.min(f,m+1)].p,t[Math.max(0,m-1)].p)),y=Na(Po(M,e)),E=Na(Po(y,M)),_=x.c??o;for(let S=0;S<=a;S++){const A=S/a*Math.PI*2,N=Math.cos(A),C=Math.sin(A),D=[x.p[0]+E[0]*N*x.rx+y[0]*C*x.ry,x.p[1]+E[1]*N*x.rx+y[1]*C*x.ry,x.p[2]+E[2]*N*x.rx+y[2]*C*x.ry],w=N*x.ry,b=C*x.rx,R=[E[0]*w+y[0]*b,E[1]*w+y[1]*b,E[2]*w+y[2]*b];this.vert(D,R,_,c.uvs?S/a:this.white[0],c.uvs?h[m]/h[f]:this.white[1],u)}}const g=a+1;for(let m=0;m<f;m++)for(let x=0;x<a;x++){const M=d+m*g+x;this.i.push(M,M+g,M+1,M+1,M+g,M+g+1)}if(!c.open)for(const m of[0,f]){const x=t[m],M=t[m===0?1:f-1],y=Na(Da(x.p,M.p)),E=x.c??o,_=this.vert(x.p,y,E,c.uvs?.5:this.white[0],c.uvs?h[m]/h[f]:this.white[1],u);for(let S=0;S<a;S++)this.i.push(_,d+m*g+S,d+m*g+S+1)}return this}cyl(t,e,a,o,c,u,d={}){const f=Da(e,t),h=Math.abs(f[0])>Math.abs(f[1])+Math.abs(f[2])?[0,1,0]:[1,0,0];return this.loft([{p:t,rx:a,ry:a},{p:e,rx:o,ry:o}],h,c,u,d)}ball(t,e,a,o,c,u,d,f,h=0){const g=this.p.length/3,m=Math.max(3,Math.round(d*.6));for(let M=0;M<=m;M++){const y=M/m*Math.PI,E=Math.cos(y),_=Math.sin(y);for(let S=0;S<=d;S++){const A=S/d*Math.PI*2,N=Math.cos(A)*_,C=Math.sin(A)*_;this.vert([t+N*o,e+E*c,a+C*u],[N/o,E/c,C/u],f,this.white[0],this.white[1],h)}}const x=d+1;for(let M=0;M<m;M++)for(let y=0;y<d;y++){const E=g+M*x+y;this.i.push(E,E+1,E+x,E+1,E+x+1,E+x)}return this}build(t=!1){const e=new Yn;return e.setAttribute("position",new Ne(this.p,3)),e.setAttribute("normal",new Ne(this.n,3)),e.setAttribute("color",new Ne(this.c,3)),e.setAttribute("uv",new Ne(this.t,2)),e.setAttribute("emit",new Ne(this.e,1)),t&&e.setAttribute("surf",new Ne(this.s,4)),e.setIndex(this.i),e}}const Xx=Math.PI*2,Mn=Math.PI/180,$t=(r,t,e)=>r<t?t:r>e?e:r,Zt=(r,t,e)=>r+(t-r)*e,he=(r,t,e)=>{const a=$t((e-r)/(t-r),0,1);return a*a*(3-2*a)},on=(r,t,e,a)=>t+(r-t)*Math.exp(-e*a),nc=r=>{let t=(r+Math.PI)%Xx;return t<0&&(t+=Xx),t-Math.PI};function ws(r){let t=r>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function En(r,t,e){let a=Math.imul(r|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,1442695041);return a=Math.imul(a^a>>>13,1274126177),a=Math.imul(a^a>>>15,2246822519),((a^a>>>16)>>>0)/4294967296}function gn(r,t,e){const a=Math.floor(r),o=Math.floor(t);let c=r-a,u=t-o;c=c*c*(3-2*c),u=u*u*(3-2*u);const d=En(a,o,e),f=En(a+1,o,e),h=En(a,o+1,e),g=En(a+1,o+1,e);return Zt(Zt(d,f,c),Zt(h,g,c),u)}const za=(r,t)=>{const e=Math.floor(r);let a=r-e;return a=a*a*(3-2*a),Zt(En(e,7,t),En(e+1,7,t),a)},Qu={x0:-.0709,x1:.0818,y0:-.0961,y1:.0489},Yx=23.8*Mn,jx=new ve(-.0146,-.0598),QT=Math.atan2(-.673,-.739);function JT(){const t=[],e=[],a=[];for(let d=0;d<=10;d++)for(let f=0;f<=10;f++){const h=Zt(Qu.x0,Qu.x1,f/10),g=Zt(Qu.y0,Qu.y1,d/10);t.push(h,g,.016*Math.max(0,1-(h*h+g*g)/.0075)),e.push(f/10,d/10)}for(let d=0;d<10;d++)for(let f=0;f<10;f++){const h=d*11+f;a.push(h,h+1,h+10+2,h,h+10+2,h+10+1)}const o=t.length/3,c=new Yn,u=d=>Float32Array.from({length:o*d.length},(f,h)=>d[h%d.length]);return c.setAttribute("position",new Ne(t,3)),c.setAttribute("uv",new Ne(e,2)),c.setAttribute("normal",new ln(u([0,0,1]),3)),c.setAttribute("color",new ln(u([1.3,1.22,1.16]),3)),c.setAttribute("emit",new ln(u([0]),1)),c.setAttribute("surf",new ln(u([.46,0,0,.92]),4)),c.setIndex(a),c}function $T(r){const o=(y,E)=>{const _=y*.52;if(_<.03)return .0345+Math.sin(E*34)*9e-4;const S=Zt(.0425,.066,Math.pow(y,.75)),A=_<.044?Math.sqrt($t((_-.03)/.014,0,1)):1,N=gn(y*5,Math.cos(E)*1.2+4,r)*5,C=Math.sin(y*62+Math.sin(E+.6)*2.4+N)*.5+Math.sin(y*33-Math.cos(E)*1.7+N*.6)*.5,D=gn(y*13,Math.cos(E)*2+7,r+1)+gn(y*13,Math.sin(E)*2+9,r+2)-1,w=_>.046&&_<.0495?-.0012:0;return Zt(.036,S+(C*.0032+D*.0055)*(.45+y*.8)+w,A)},c=[],u=[],d=[],f=[],h=[],g=[],m=Bt(3878179),x=Bt(2236966);for(let y=0;y<=84;y++){const E=Math.pow(y/84,1.25);for(let _=0;_<=40;_++){const S=_/40*Math.PI*2,A=o(E,S),N=(o(E+.004,S)-o(E-.004,S))/(.008*.52),C=(o(E,S+.03)-o(E,S-.03))/.06/A,D=Math.cos(S),w=Math.sin(S);c.push(D*A,w*A,E),u.push(D+w*C,w-D*C,-N*.52);const b=E*.52<.031,R=b?1:.75+gn(E*9,S*1.3,r+5)*.55+$t((A-Zt(.0425,.066,Math.pow(E,.75)))*90,-.25,.3),P=b?x:m;d.push(P[0]*R,P[1]*R,P[2]*R),f.push(b?.95:.44,0,b?.5:.3,.95),h.push(.5,.5)}}for(let y=0;y<84;y++)for(let E=0;E<40;E++){const _=y*41+E;g.push(_,_+1,_+40+1,_+1,_+40+2,_+40+1)}const M=new Yn;return M.setAttribute("position",new Ne(c,3)),M.setAttribute("normal",new Ne(u,3)),M.setAttribute("color",new Ne(d,3)),M.setAttribute("surf",new Ne(f,4)),M.setAttribute("uv",new Ne(h,2)),M.setAttribute("emit",new Ne(new Float32Array(c.length/3),1)),M.setIndex(g),M}class tA{constructor(t,e,a,o,c,u,d){this.centre=a,this.R=o,this.cx.set(1,0,0),this.cy.set(0,Math.cos(c),-Math.sin(c)),this.cz.set(0,Math.sin(c),Math.cos(c));const f=JT();for(const h of[-1,1]){const g=new te(f,t);g.scale.x=-h,g.renderOrder=3;const m=new te($T(h+20),e);this.group.add(g,m);const x=h<0?156*Mn:24*Mn;this.hands.push({side:h,card:g,arm:m,elbow:h<0?new tt(-.6,.6,.1):new tt(-.07,.59,.12),lo:h<0?102*Mn:-16*Mn,hi:h<0?196*Mn:78*Mn,rest:x,grip:x,phi:x,move:0,from:x,to:x,idle:0,away:0})}this.target={radio:u.clone().add(new tt(-.055,.03,.045)),gear:d.clone().add(new tt(-.015,.03,.03)),brake:new tt(.05,.58,-.05)}}centre;R;group=new bn;hands=[];cx=new tt;cy=new tt;cz=new tt;mat=new He;target;update(t,e,a){const[o,c]=this.hands;for(const u of this.hands){const d=u===o?c:o,f=u.side>0&&a!=="none";if(u.away=on(u.away,f?1:0,f?11:9,t),u.move>0){u.move+=t/.21;const m=$t(u.move,0,1);u.phi=Zt(u.from,u.to,m*m*(3-2*m)),u.move>=1&&(u.move=0,u.grip=u.phi-e,u.idle=0);continue}u.phi=u.grip+e;const h=d.move===0,g=u.phi>u.hi?u.phi-u.hi:u.phi<u.lo?u.phi-u.lo:0;g!==0&&(h||Math.abs(g)>.65||d.away>.4)?(u.from=$t(u.phi,u.lo-.5,u.hi+.5),u.to=u.rest-Math.sign(g)*.5,u.move=.001):Math.abs(e)<.35&&Math.abs(u.phi-u.rest)>.4?(u.idle+=t,u.idle>.5&&h&&(u.from=u.phi,u.to=u.rest,u.move=.001)):u.idle=0,u.away>.5&&(u.grip=u.rest-e,u.phi=u.rest)}for(const u of this.hands)this.pose(u,a)}p=new tt;t=new tt;o=new tt;n=new tt;x=new tt;y=new tt;w=new tt;z=new tt;lastReach="radio";pose(t,e){const{p:a,t:o,o:c,n:u,x:d,y:f,w:h,z:g}=this,m=Math.cos(t.phi),x=Math.sin(t.phi),M=t.move>0?Math.sin($t(t.move,0,1)*Math.PI):0,y=-t.side;u.copy(this.cz),o.copy(this.cx).multiplyScalar(x*y).addScaledVector(this.cy,-m*y),c.copy(this.cx).multiplyScalar(m).addScaledVector(this.cy,x),a.copy(this.centre).addScaledVector(c,this.R+M*.03).addScaledVector(u,.012+M*.05);let E=0;t.side>0&&t.away>.002&&(e!=="none"&&(this.lastReach=e),E=t.away*t.away*(3-2*t.away),a.lerp(this.target[this.lastReach],E),a.addScaledVector(u,Math.sin(E*Math.PI)*.05)),g.copy(t.elbow).sub(a);const _=Math.atan2(g.dot(c),g.dot(o)),S=$t(nc(_-(QT-Yx))*Zt(.5,.95,Math.max(E,M*.5)),-.75,.75)-Yx;d.copy(o).multiplyScalar(Math.cos(S)).addScaledVector(c,Math.sin(S)),f.copy(o).multiplyScalar(-Math.sin(S)).addScaledVector(c,Math.cos(S)),h.copy(a).addScaledVector(d,jx.x).addScaledVector(f,jx.y).addScaledVector(u,.004),this.mat.makeBasis(o.copy(d).multiplyScalar(y),f,u),t.card.quaternion.setFromRotationMatrix(this.mat),t.card.position.copy(a),g.copy(t.elbow).sub(h);const A=g.length();g.divideScalar(A),d.set(1,0,0).addScaledVector(g,-g.x).normalize(),f.crossVectors(g,d),this.mat.makeBasis(d,f,g),t.arm.position.copy(h).addScaledVector(g,.002),t.arm.quaternion.setFromRotationMatrix(this.mat),t.arm.scale.set(1,1,A)}reset(){for(const t of this.hands)t.grip=t.phi=t.rest,t.move=t.away=t.idle=0}}const Ui=(r,t,e)=>{const a=Math.max(e-Math.abs(r-t),0)/e;return(r<t?r:t)-a*a*e*.25},Pa=(r,t,e)=>-Ui(-r,-t,e);function Gn(r,t,e,a,o,c,u){const d=Math.abs(r)-a+u,f=Math.abs(t)-o+u,h=Math.abs(e)-c+u,g=d>0?d:0,m=f>0?f:0,x=h>0?h:0,M=d>f?d>h?d:h:f>h?f:h;return Math.sqrt(g*g+m*m+x*x)+(M<0?M:0)-u}function Zx(r,t,e,a,o,c,u,d,f,h,g,m,x){const M=u-a,y=d-o,E=M*M+y*y;let _=((r-a)*M+(t-o)*y)/E;const S=_<0?-_:_>1?_-1:0;_=_<0?0:_>1?1:_;const A=Math.sqrt(E),N=Math.abs(((r-a)*y-(t-o)*M)/A)-(h+(g-h)*_)+x,C=Math.abs(e-(c+(f-c)*_))-m+x,D=S*A,w=N>0?N:0,b=C>0?C:0,R=N>C?N:C;return Math.sqrt(w*w+b*b+D*D)+(R<0?R:0)-x}function Kx(r,t,e){let a=1e9,o=1;for(let c=0,u=e.length-1;c<e.length;u=c++){const[d,f]=e[c],[h,g]=e[u],m=h-d,x=g-f,M=r-d,y=t-f,E=Math.min(1,Math.max(0,(M*m+y*x)/(m*m+x*x))),_=M-m*E,S=y-x*E;a=Math.min(a,_*_+S*S);const A=t>=f,N=t<g,C=m*y>x*M;(A&&N&&C||!A&&!N&&!C)&&(o=-o)}return o*Math.sqrt(a)}function vf(r,t,e,a,o,c=1){const u=Math.ceil((e[0]-t[0])/a)+1,d=Math.ceil((e[1]-t[1])/a)+1,f=Math.ceil((e[2]-t[2])/a)+1,h=new Float32Array(u*d*f);for(let b=0;b<f;b++)for(let R=0;R<d;R++){const P=(b*d+R)*u,z=t[1]+R*a,F=t[2]+b*a;let X=0;for(;X<u;){const V=r(t[0]+X*a,z,F);h[P+X++]=V;let it=Math.floor(Math.abs(V)*.8/a)-1;const $=V>0?a*1.6:-a*1.6;for(;it-- >0&&X<u;)h[P+X++]=$}}const g=new Int32Array(u*d*f).fill(-1),m=[],x=[1,u,u*d],M=[0,1,u,u+1,u*d,u*d+1,u*d+u,u*d+u+1],y=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let b=0;b<f-1;b++)for(let R=0;R<d-1;R++)for(let P=0;P<u-1;P++){const z=(b*d+R)*u+P;let F=0;for(const G of M)h[z+G]<0&&F++;if(F===0||F===8)continue;let X=0,V=0,it=0,$=0;for(const[G,k]of y){const Q=h[z+M[G]],et=h[z+M[k]];if(Q<0==et<0)continue;const st=Q/(Q-et);X+=(G&1)+((k&1)-(G&1))*st,V+=(G>>1&1)+((k>>1&1)-(G>>1&1))*st,it+=(G>>2)+((k>>2)-(G>>2))*st,$++}g[z]=m.length/3,m.push(t[0]+(P+X/$)*a,t[1]+(R+V/$)*a,t[2]+(b+it/$)*a)}const E=[];for(let b=0;b<f-1;b++)for(let R=0;R<d-1;R++)for(let P=0;P<u-1;P++){const z=(b*d+R)*u+P,F=h[z]<0,X=[P,R,b];for(let V=0;V<3;V++){if(h[z+x[V]]<0===F)continue;const it=(V+1)%3,$=(V+2)%3;if(X[it]===0||X[$]===0)continue;const G=g[z],k=g[z-x[it]],Q=g[z-x[it]-x[$]],et=g[z-x[$]];G<0||k<0||Q<0||et<0||(F?E.push(G,k,Q,G,Q,et):E.push(G,Q,k,G,et,Q))}}const _=m.length/3,S=new Float32Array(_*3),A=new Float32Array(_*3),N=new Float32Array(_*4),C=a*.35,D=[0,0,0,0,0,0];for(let b=0;b<_;b++){let R=m[b*3],P=m[b*3+1],z=m[b*3+2],F=0,X=1,V=0;for(let $=0;$<2;$++){const G=r(R+C,P-C,z-C),k=r(R-C,P-C,z+C),Q=r(R-C,P+C,z-C),et=r(R+C,P+C,z+C);F=G-k-Q+et,X=-G-k+Q+et,V=-G+k-Q+et;const st=Math.sqrt(F*F+X*X+V*V)||1;if(F/=st,X/=st,V/=st,$===0){const I=Math.max(-a,Math.min(a,r(R,P,z)));R-=F*I,P-=X*I,z-=V*I}}m[b*3]=R,m[b*3+1]=P,m[b*3+2]=z,S[b*3]=F,S[b*3+1]=X,S[b*3+2]=V;let it=0;if(c>0)for(const $ of[.012,.03,.065,.12])it+=Math.max(0,$-r(R+F*$,P+X*$,z+V*$))/$;o(R,P,z,F,X,V,D),A[b*3]=D[0],A[b*3+1]=D[1],A[b*3+2]=D[2],N[b*4]=D[3],N[b*4+1]=D[4],N[b*4+2]=D[5],N[b*4+3]=Math.max(.04,1-it*.3*c)}const w=new Yn;return w.setAttribute("position",new Ne(m,3)),w.setAttribute("normal",new ln(S,3)),w.setAttribute("color",new ln(A,3)),w.setAttribute("surf",new ln(N,4)),w.setAttribute("uv",new ln(new Float32Array(_*2).fill(.5),2)),w.setAttribute("emit",new ln(new Float32Array(_),1)),w.setIndex(E),w}const ic=10,vn=()=>new tt,l2=()=>new rn(0,0,0,1);function eA(){return{uTime:{value:0},uFog:{value:260},uHead:{value:0},uBlow:{value:0},uAurora:{value:0},uDusk:{value:1},uPass:{value:0},uCover:{value:1},uTop:{value:vn()},uMid:{value:vn()},uHor:{value:vn()},uGlow:{value:vn()},uGlowDir:{value:new tt(-.42,0,-.907)},uUp:{value:vn()},uDn:{value:vn()},uHP:{value:vn()},uHF:{value:vn()},uHR:{value:vn()},uHU:{value:vn()},uLP:{value:Array.from({length:ic},vn)},uLC:{value:Array.from({length:ic},l2)},uLD:{value:Array.from({length:ic},()=>new rn(0,-1,0,-3))},uShadowOn:{value:0},uShadowM:{value:new He},uShadow:{value:null},uRes:{value:new ve(640,360)},uRel:{value:vn()},uDrift:{value:vn()}}}const Si=`
precision highp sampler2DShadow;
#define NL ${ic}
uniform float uTime, uFog, uHead, uBlow, uAurora, uDusk, uShadowOn;
uniform float uWild;
uniform vec3 uTop, uMid, uHor, uGlow, uGlowDir, uUp, uDn;
uniform vec3 uHP, uHF, uHR, uHU;
uniform vec3 uLP[NL];
uniform vec4 uLC[NL];
uniform vec4 uLD[NL];
uniform mat4 uShadowM;
uniform sampler2DShadow uShadow;

const vec3 HALOGEN = vec3(1., .82, .57);

float sq(float x) { return x * x; }
float h21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x),
             mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), f.x), f.y);
}

vec3 skyAt(vec3 d) {
  float y = max(d.y, 0.);
  vec2 f = d.xz / max(length(d.xz), 1e-4);
  float az = max(dot(f, uGlowDir.xz), 0.);
  vec3 c = mix(uHor, uMid, 1. - exp(-y * 8.));
  c = mix(c, uTop, 1. - exp(-y * 2.1));
  float wide = .15 + .85 * az * az;
  c += uGlow * (pow(az, 5.) * exp(-y * 19.) + .16 * wide * exp(-y * 9.));
  c += uGlow.r * vec3(.09, .11, .13) * wide * exp(-y * 4.);
  return c;
}

/** Two H4 lamps: a hot spot just under the horizon, the kerb side lifted, some main beam on top. */
float headlight(vec3 p) {
  vec3 d = p - uHP;
  float f = dot(d, uHF);
  if (uHead <= 0. || f < .4) return 0.;
  float s = dot(d, uHR), ay = dot(d, uHU) / f;
  float a = (s + .55) / f, b = (s - .55) / f;
  float lift = clamp(max(a, b) * .26, 0., .075);
  float cut = smoothstep(.014 + lift, -.018 + lift, ay);
  float hot = exp(-sq((ay + .03) / .045)), body = exp(-sq((ay + .13) / .13)) * .2;
  float low = (exp(-a * a * 6.) + exp(-b * b * 6.)) * (hot + body) * cut;
  float wide = (exp(-a * a * 1.05) + exp(-b * b * 1.05)) * exp(-sq((ay + .2) / .2)) * .075 * cut;
  float high = (exp(-a * a * 18.) + exp(-b * b * 18.)) * exp(-sq((ay - .015) / .1)) * .55;
  return (low + wide + high) * uHead / (dot(d, d) + 9.);
}

float headShadow(vec3 P, float bias) {
  if (uShadowOn < .5) return 1.;
  vec4 s = uShadowM * vec4(P + normalize(uHP - P) * bias, 1.);
  if (s.w < .6) return 1.;
  s.xyz /= s.w;
  if (abs(s.x) > .985 || abs(s.y) > .97 || s.z > 1.) return 1.;
  s.xyz = s.xyz * .5 + .5;
  vec2 px = vec2(1. / 1536., 1. / 512.);
  float r = textureLod(uShadow, s.xyz, 0.) * 2.;
  r += textureLod(uShadow, vec3(s.xy + px * vec2(-1.1, -.4), s.z), 0.);
  r += textureLod(uShadow, vec3(s.xy + px * vec2(1.1, .4), s.z), 0.);
  r += textureLod(uShadow, vec3(s.xy + px * vec2(-.4, 1.1), s.z), 0.);
  r += textureLod(uShadow, vec3(s.xy + px * vec2(.4, -1.1), s.z), 0.);
  return r / 6.;
}
/** One tap is plenty inside haze. */
float beamShadow(vec3 P) {
  if (uShadowOn < .5) return 1.;
  vec4 s = uShadowM * vec4(P, 1.);
  if (s.w < .6) return 1.;
  s.xyz /= s.w;
  if (abs(s.x) > .985 || abs(s.y) > .97 || s.z > 1.) return 1.;
  return textureLod(uShadow, s.xyz * .5 + .5, 0.);
}

vec3 lamps(vec3 P, vec3 N, float wrap) {
  vec3 s = vec3(0.);
  for (int i = 0; i < NL; i++) {
    vec3 d = uLP[i] - P;
    float q2 = dot(d, d), rad = uLC[i].w;
    if (q2 > rad * rad) continue;
    d *= inversesqrt(q2);
    float win = 1. - q2 / (rad * rad);
    float cone = smoothstep(uLD[i].w, uLD[i].w + .35, dot(-d, uLD[i].xyz));
    s += uLC[i].rgb * (win * win * cone / (q2 + .5)) * mix(max(dot(N, d), 0.), 1., wrap);
  }
  return s;
}

/** Highlights of the same lamps on ice, water and lacquer. */
vec3 gleam(vec3 P, vec3 N, vec3 vd, vec2 n, vec2 k) {
  vec3 s = vec3(0.);
  for (int i = 0; i < NL; i++) {
    vec3 L = uLP[i] - P;
    float q2 = dot(L, L);
    if (q2 > uLC[i].w * uLC[i].w * 5.) continue;
    L *= inversesqrt(q2);
    float cone = smoothstep(uLD[i].w - .4, uLD[i].w + .2, dot(-L, uLD[i].xyz));
    vec3 H = normalize(L - vd);
    float fr = .04 + .9 * pow(1. - max(dot(L, H), 0.), 5.);
    s += uLC[i].rgb * cone * fr * dot(pow(vec2(max(dot(N, H), 1e-4)), n) * (n + 8.), k) * .04 / (q2 * .6 + 5.);
  }
  return s;
}

vec3 fogged(vec3 c, vec3 vd, float dist) {
  float q = dist / uFog;
  vec3 fc = skyAt(vec3(vd.x, max(vd.y, 0.) * .4 + .015, vd.z)) * .72;
  return mix(c, fc, 1. - exp(-q * q * 2.2 - q * .35));
}

vec3 light(vec3 alb, vec3 N, vec3 P, float wrap, float bias) {
  vec3 L = mix(uDn, uUp, N.y * .5 + .5);
  L += uGlow * sq(max(dot(N, normalize(uGlowDir + vec3(0., .12, 0.))), 0.)) * .1;
  float h = headlight(P);
  if (h > .002) L += HALOGEN * h * headShadow(P, bias) * mix(max(dot(N, normalize(uHP - P)), 0.), 1., wrap);
  return alb * (L + lamps(P, N, wrap));
}

/** Single snow crystals that happen to mirror the headlamps back at us. */
float sparkle(vec3 P, vec3 vd, float d) {
  if (d > 24.) return 0.;
  vec2 c = floor(P.xz * 60.);
  vec3 n = normalize(vec3(h21(c + 3.1) - .5, .5, h21(c + 8.7) - .5));
  return pow(max(dot(reflect(vd, n), normalize(uHP - P)), 0.), 160.) * step(.55, h21(c)) * smoothstep(24., 5., d);
}
`,ra=(r,t,e,a,o={})=>new yi({uniforms:{...r,...t},vertexShader:e,fragmentShader:a,...o});function nA(r){return ra(r,{},`
    varying vec3 vD;
    void main() {
      vD = position;
      vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.);
      gl_Position = p.xyww;
    }`,`
    ${Si}
    varying vec3 vD;
    float fbm(vec2 p) {
      float s = 0., a = .5;
      for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3; a *= .5; }
      return s;
    }
    void main() {
      vec3 d = normalize(vD);
      vec3 c = skyAt(d);
      if (d.y > 0.) {
        vec2 q = d.xz / (d.y + .12);
        vec2 w = vec2(fbm(q * .55 + uTime * .003), fbm(q * .55 + 11.));
        float n = fbm(q * .8 + w * 1.4 + uTime * .006);
        float cl = smoothstep(.40, .66, n) * smoothstep(.0, .10, d.y);
        float thin = smoothstep(.30, .52, n) * smoothstep(.0, .12, d.y);

        vec2 g = d.xz / (d.y + .5) * 150.;
        vec2 cell = floor(g);
        float st = h21(cell);
        vec2 at = fract(g) - .5 - (vec2(h21(cell + 4.), h21(cell + 9.)) - .5) * .7;
        float star = smoothstep(.16, .0, length(at)) * step(.965, st) * (.35 + 2.6 * sq(sq(fract(st * 91.7))));
        c += vec3(.80, .88, 1.) * star * .055 * (1. - thin) * smoothstep(.06, .4, d.y) * (1. - uDusk * .8);

        vec3 moon = normalize(vec3(.44, .36, -.82));
        float m = max(dot(d, moon), 0.);
        float disc = smoothstep(.99985, .99993, m);
        float veil = 1. - cl * .93;
        c += vec3(.86, .91, 1.) * (disc * .8 * (.7 + .3 * vnoise(d.xy * 260.)) + pow(m, 900.) * .06 + pow(m, 60.) * .010) * veil * (1. - uDusk * .4);

        // Clouds are darker than the clear gap behind them, only their edges towards the sunset still glow.
        vec2 f2 = d.xz / max(length(d.xz), 1e-4);
        float west = sq(max(dot(f2, uGlowDir.xz), 0.));
        vec3 body = mix(uMid, uHor, .35 + .3 * n) * .62;
        vec3 rim = uGlow * west * exp(-d.y * 6.) * .55 * (1. - smoothstep(.45, .8, n)) + vec3(.02, .025, .035) * pow(m, 14.) * (1. - uDusk * .5);
        c = mix(c, body + rim, cl * .86);

        if (uAurora > 0.) {
          float a = atan(d.x, -d.z);
          for (int i = 0; i < 3; i++) {
            float k = float(i);
            float base = .14 + k * .08 + sin(a * 2.6 + uTime * .05 + k * 2.1) * .055 + sin(a * 7. - uTime * .08 + k) * .02;
            float h = d.y - base;
            float band = smoothstep(-.012, .03, h) * exp(-max(h, 0.) * 7.);
            float rays = .35 + .65 * vnoise(vec2(a * 34. + k * 9. + uTime * .25, k * 3.)) * (.6 + .4 * vnoise(vec2(a * 90., uTime * .4)));
            c += mix(vec3(.012, .115, .05), vec3(.05, .018, .085), smoothstep(0., .24, h)) * band * rays * uAurora * (1. - cl * .8);
          }
        }
      }
      gl_FragColor = vec4(c, 1.);
    }`,{side:Mi,depthWrite:!1,depthTest:!1})}const c2=`
  float blown(vec3 p) {
    if (uBlow <= .01) return 0.;
    float a = vnoise(vec2(p.x * .11 - uTime * 2.1, p.z * .8 + sin(p.x * .12) * 1.4));
    float b = vnoise(vec2(p.x * .4 - uTime * 5.5, p.z * 2.3));
    return smoothstep(.5, .85, a * .64 + b * .36) * uBlow;
  }`;function iA(r,t){return ra(r,{uSnow:{value:t}},`
    varying vec3 vP, vN;
    void main() {
      vec4 w = modelMatrix * vec4(position, 1.);
      vP = w.xyz;
      vN = normal;
      gl_Position = projectionMatrix * viewMatrix * w;
    }`,`
    ${Si}
    ${c2}
    uniform sampler2D uSnow;
    varying vec3 vP, vN;
    void main() {
      vec3 V = vP - cameraPosition;
      float d = length(V);
      vec3 vd = V / d;
      vec2 p = vP.xz;
      vec4 a = texture2D(uSnow, p * .71), b = texture2D(uSnow, p * .163 + .37);
      float e = vnoise(p * .8), e1 = vnoise(p * .8 + vec2(.14, 0.)), e2 = vnoise(p * .8 + vec2(0., .14));
      vec2 g = (a.xy - .5) * 1.9 + (b.xy - .5) * 2.4 + vec2(e - e1, e - e2) * 2.2;
      vec3 N = normalize(normalize(vN) + vec3(g.x, 0., g.y) * .8);
      vec3 alb = vec3(.76, .80, .86) * (.74 + .26 * a.z + .22 * b.z) * (.86 + .2 * vnoise(p * .045));
      float grass = smoothstep(.70, .78, vnoise(p * .09 + 40.)) * smoothstep(.72, .86, vnoise(p * vec2(5.1, 4.3)));
      alb = mix(alb, vec3(.085, .062, .040), grass * .85);
      alb = mix(alb, vec3(.86), blown(vP) * .5);
      vec3 c = light(alb, N, vP, .13, .12);
      c += HALOGEN * sparkle(vP, vd, d) * min(headlight(vP), 2.) * 2.2;
      gl_FragColor = vec4(fogged(c, vd, d), 1.);
    }`)}function aA(r,t,e,a){return ra(r,{uSnow:{value:a},uRoad:{value:t},uRoadN:{value:e}},`
    attribute vec2 across;
    varying vec3 vP, vN;
    varying vec2 vR, vT;
    void main() {
      vec4 w = modelMatrix * vec4(position, 1.);
      vP = w.xyz;
      vN = normal;
      vR = uv;
      vT = across;
      gl_Position = projectionMatrix * viewMatrix * w;
    }`,`
    ${Si}
    ${c2}
    uniform sampler2D uSnow, uRoad, uRoadN;
    varying vec3 vP, vN;
    varying vec2 vR, vT;
    void main() {
      vec3 V = vP - cameraPosition;
      float d = length(V);
      vec3 vd = V / d;
      float t = vR.x, s = vR.y;
      vec2 uv = vec2(t * .47 + .5, s / 9.4);
      // Two offsets of the same photograph hide its repeat.
      float alt = smoothstep(.38, .62, vnoise(vec2(s * .043, 3.)));
      vec3 alb = mix(texture2D(uRoad, uv).rgb, texture2D(uRoad, uv + vec2(0., .47)).rgb, alt);
      vec4 nh = mix(texture2D(uRoadN, uv), texture2D(uRoadN, uv + vec2(0., .47)), alt);
      vec4 sn = texture2D(uSnow, vP.xz * .71), sb = texture2D(uSnow, vP.xz * .19 + .2);
      vec3 fresh = vec3(.76, .80, .86) * (.74 + .30 * sn.z + .18 * sb.z);

      float edge = smoothstep(.93, 1.05, abs(t) + (sn.z - .5) * .16 + (vnoise(vP.xz * 1.7) - .5) * .12);
      float cover = smoothstep(.55, .88, vnoise(vec2(t * 2.3 + 9., s * .055)) * .72 + vnoise(vec2(t * 8., s * .7)) * .28);
      // Off-road: the whole strip is untouched snow, only a pressed single track.
      float wild = uWild;
      float track = wild * (1. - smoothstep(.10, .20, abs(t + (vnoise(vec2(s * .06, 5.)) - .5) * .07)));
      cover = max(cover, max(wild * .9, track));
      float k = max(edge * (1. - wild), mix(cover * .72, cover * .99, wild) * smoothstep(.02, .5, nh.b + .25));
      k = max(k, blown(vP) * .75);
      alb = mix(alb * 1.08, fresh, k);
      // Trodden snow beside the track is a little dirtier than the virgin field.
      alb = mix(alb, fresh * vec3(.95, .97, 1.02), wild * smoothstep(.12, .3, abs(t)) * .35);
      float bare = nh.a * (1. - k) * (1. - wild * .85);

      vec2 g = mix((nh.xy - .5) * 2.5, (sn.xy - .5) * 1.9 + (sb.xy - .5) * 2.2, k);
      g += (vec2(vnoise(vec2(t * 9., s * .8)), vnoise(vec2(t * 9. + 7., s * .8))) - .5) * .22;
      vec3 N = normalize(normalize(vN) + vec3(vT.x, 0., vT.y) * g.x + vec3(vT.y, 0., -vT.x) * g.y);
      vec3 c = light(alb, N, vP, .13, .12);

      if (bare > .02) {
        vec3 rn = normalize(mix(vec3(0., 1., 0.), N, .22));
        float fr = .03 + .75 * pow(1. - max(dot(-vd, rn), 0.), 5.);
        c += skyAt(reflect(vd, rn)) * fr * bare;
        c += gleam(vP, rn, vd, vec2(70., 14.), vec2(.8, .4)) * bare;
      }
      c += HALOGEN * sparkle(vP, vd, d) * min(headlight(vP), 2.) * 2. * k;
      gl_FragColor = vec4(fogged(c, vd, d), 1.);
    }`)}function sA(r){return ra(r,{},`
    varying vec3 vP;
    varying vec2 vR;
    void main() {
      vec4 w = modelMatrix * vec4(position, 1.);
      vP = w.xyz;
      vR = uv;
      gl_Position = projectionMatrix * viewMatrix * w;
      gl_Position.z -= .0006 * gl_Position.w;
    }`,`
    ${Si}
    varying vec3 vP;
    varying vec2 vR;
    void main() {
      vec2 e = abs(vR);
      vec2 p = vP.xz;
      float n = vnoise(p * 1.6) * .6 + vnoise(p * 5.) * .28 + vnoise(p * 17.) * .12;
      float edge = max(e.x, e.y) + (n - .5) * .55;
      float a = smoothstep(.92, .80, edge);
      if (a < .01) discard;
      vec3 V = vP - cameraPosition;
      float d = length(V);
      vec3 vd = V / d;
      vec3 N = normalize(vec3(vnoise(p * 2.2) + vnoise(p * 7.) * .8 - .9, 11., vnoise(p * 2.2 + 9.) + vnoise(p * 7. + 4.) * .8 - .9));
      vec3 R = reflect(vd, N);
      float fr = .04 + .9 * pow(1. - max(dot(-vd, N), 0.), 4.);
      float crack = smoothstep(.030, .0, abs(vnoise(p * 1.1 + vnoise(p * 3.) * .7) - .5)) * .5;
      float dust = smoothstep(.5, .85, vnoise(p * vec2(7., 6.)));
      vec3 c = light(mix(vec3(.030, .042, .058), vec3(.55, .60, .66), dust * .45 + crack * .3), vec3(0., 1., 0.), vP, .13, .12);
      c += skyAt(R) * fr * (1. - dust * .6);
      c += gleam(vP, N, vd, vec2(130., 22.), vec2(.7, .5)) * (1. - dust * .6);
      gl_FragColor = vec4(fogged(c, vd, d), a);
    }`,{transparent:!0,depthWrite:!1})}const rA=`
  attribute vec3 color;
  attribute float emit;
  varying vec3 vP, vN, vC;
  varying vec2 vUv;
  varying float vE;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.);
    vP = w.xyz;
    vN = mat3(modelMatrix) * normal;
    vC = color;
    vUv = uv;
    vE = emit;
    gl_Position = projectionMatrix * viewMatrix * w;
  }`;function Nf(r,t,e=!1){return ra(r,{uMap:{value:t}},rA,`
    ${e?"#define GLOSS":""}
    ${Si}
    uniform float uPass;
    uniform sampler2D uMap;
    varying vec3 vP, vN, vC;
    varying vec2 vUv;
    varying float vE;
    void main() {
      vec4 t = texture2D(uMap, vUv);
      if (t.a < .5) discard;
      if (uPass > .5) { gl_FragColor = vec4(1.); return; }
      vec3 V = vP - cameraPosition;
      float d = length(V);
      vec3 vd = V / d;
      vec3 N = normalize(vN);
      if (dot(N, vd) > 0.) N = -N;
      vec3 alb = t.rgb * vC;
      vec3 c = light(alb, N, vP, .1, .1);
      if (vE < 0.) c += alb * HALOGEN * headlight(vP) * headShadow(vP, .25) * -vE;
      #ifdef GLOSS
        float fr = .04 + .8 * pow(1. - max(dot(-vd, N), 0.), 5.);
        c += skyAt(reflect(vd, N)) * fr;
        c += gleam(vP, N, vd, vec2(220., 30.), vec2(1., .15)) + HALOGEN * headlight(vP) * pow(max(dot(N, normalize(uHP - vP - vd)), 0.), 60.) * .5;
      #endif
      float g = clamp(vE, 0., 1.);
      vec3 own = alb;
      if (vE > 1.) own *= .12 + 1.2 * step(.45, fract(uTime * .8 + floor(vE) * .27));
      vec3 lit = fogged(mix(c, own, g), vd, d);
      gl_FragColor = vec4(mix(lit, own, g * exp(-d / uFog * 1.2)), 1.);
    }`,{side:oi})}function oA(r){return ra(r,{},`
    varying vec3 vP;
    void main() {
      vec4 w = modelMatrix * vec4(position, 1.);
      vP = w.xyz;
      gl_Position = projectionMatrix * viewMatrix * w;
    }`,`
    ${Si}
    varying vec3 vP;
    void main() {
      vec3 V = vP - cameraPosition;
      float d = length(V);
      gl_FragColor = vec4(fogged(uDn * .5, V / d, d * 1.1), 1.);
    }`)}function lA(r,t){return ra(r,{uMap:{value:t}},`
    attribute vec3 iPos;
    attribute vec2 iSize;
    attribute vec4 iUv;
    attribute float iTint;
    uniform float uTime;
    varying vec3 vP, vX, vF;
    varying vec3 vUv;
    varying float vT;
    void main() {
      vec2 d = cameraPosition.xz - iPos.xz;
      d /= max(length(d), .01);
      vX = vec3(d.y, 0., -d.x);
      vF = vec3(d.x, 0., d.y);
      vec3 p = iPos + vX * position.x * iSize.x + vec3(0., position.y * iSize.y, 0.);
      p += vX * sin(uTime * 1.1 + iPos.x) * .012 * position.y * position.y * iSize.y;
      vP = p;
      vUv = vec3(mix(iUv.xy, iUv.zw, vec2(position.x + .5, position.y)), position.x);
      vT = iTint;
      gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
    }`,`
    ${Si}
    uniform float uPass, uCover;
    uniform sampler2D uMap;
    varying vec3 vP, vX, vF;
    varying vec3 vUv;
    varying float vT;
    void main() {
      vec4 t = texture2D(uMap, vUv.xy);
      if (uPass > .5) { if (t.a < .5) discard; gl_FragColor = vec4(1.); return; }
      // Up close the outline is cut sharp; further away thin twigs stay what they are, a veil.
      vec2 px = vUv.xy * 2048.;
      float lod = max(0., .5 * log2(max(dot(dFdx(px), dFdx(px)), dot(dFdy(px), dFdy(px)))));
      float cut = clamp((t.a - .42) / max(fwidth(t.a), .25) + .5, 0., 1.);
      float a = mix(cut, min(1., t.a * mix(.72, 1.25, t.a)), smoothstep(.1, 1.5, lod));
      if (a < mix(.38, .05, uCover)) discard;
      vec3 V = vP - cameraPosition;
      float d = length(V);
      vec3 N = normalize(vF * .75 + vX * vUv.z * 1.7 + vec3(0., .28, 0.));
      vec3 c = light(t.rgb * vT * 1.45, N, vP, .25, 1.3) + t.rgb * vT * uUp * .95;
      gl_FragColor = vec4(fogged(c, V / d, d), a);
    }`,{side:oi,alphaToCoverage:!0})}function cA(r){return ra(r,{},`
    ${Si}
    attribute vec2 corner;
    attribute vec4 seed;
    uniform vec3 uDrift, uRel;
    uniform vec2 uRes;
    varying float vA;
    varying vec3 vC;
    varying vec3 vQ;
    void main() {
      vec3 fwd = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
      vec3 box = vec3(40., 15., 40.);
      vec3 ctr = cameraPosition + fwd * 14.;
      vec3 p = seed.xyz * box + uDrift * (.75 + seed.w * .5);
      p.x += sin(uTime * 1.7 + seed.w * 50.) * .26;
      p.z += cos(uTime * 1.3 + seed.w * 80.) * .26;
      p = ctr + mod(p - ctr + box * .5, box) - box * .5;
      vec3 q = p - uRel * .0145;
      vec4 a = projectionMatrix * viewMatrix * vec4(p, 1.);
      vec4 b = projectionMatrix * viewMatrix * vec4(q, 1.);
      if (a.w < .7 || b.w < .7) { gl_Position = vec4(3., 3., 3., 1.); return; }
      vec2 half2 = uRes * .5;
      vec2 sa = a.xy / a.w * half2, sb = b.xy / b.w * half2;
      vec2 dv = sa - sb;
      float len = length(dv);
      vec2 n = len > .01 ? dv / len : vec2(0., 1.);
      float f = half2.y * projectionMatrix[1][1];
      float dist = length(p - cameraPosition);
      float size = (.0035 + .0065 * seed.w * seed.w) * f / a.w;
      float soft = max(0., 2.6 - dist) * .0042 * f;
      float r = max(size, .7) + soft;
      vec2 s = mix(sb, sa, corner.y) + n * (corner.y * 2. - 1.) * r + vec2(-n.y, n.x) * corner.x * r;
      gl_Position = vec4(s / half2 * a.w, a.z, a.w);
      vQ = vec3(corner.x, corner.y * (len + 2. * r) / r - 1., len / r);
      vC = uUp * .9 + HALOGEN * headlight(p) * 1.25 + lamps(p, vec3(0., 1., 0.), 1.) * .9;
      float cover = clamp(size * size / (r * r), 0., 1.);
      vA = smoothstep(.9, 1.8, dist) * (1. - smoothstep(17., 27., dist)) * mix(.16, .95, cover) / (1. + len / r * .10);
    }`,`
    varying float vA;
    varying vec3 vC;
    varying vec3 vQ;
    void main() {
      // Capsule: a disc dragged along its motion.
      float y = vQ.y - clamp(vQ.y, 0., vQ.z);
      float e = 1. - smoothstep(.35, 1., length(vec2(vQ.x, y)));
      float a = vA * e;
      if (a < .01) discard;
      gl_FragColor = vec4(vC, a);
    }`,{transparent:!0,depthWrite:!1,side:oi})}function uA(r){return ra(r,{},`
    ${Si}
    attribute vec2 corner;
    attribute vec3 iPos;
    attribute vec2 iDat;
    varying float vA;
    varying vec3 vC;
    varying vec3 vQ;
    void main() {
      vec4 m = viewMatrix * vec4(iPos, 1.);
      m.xy += vec2(corner.x, corner.y * 2. - 1.) * iDat.x * 1.5;
      gl_Position = projectionMatrix * m;
      vA = iDat.y;
      vQ = vec3(corner.x, corner.y * 2. - 1., float(gl_InstanceID));
      vC = uUp * .8 + HALOGEN * headlight(iPos) * .7 + lamps(iPos, vec3(0., 1., 0.), 1.) * .8;
    }`,`
    ${Si}
    varying float vA;
    varying vec3 vC;
    varying vec3 vQ;
    void main() {
      float n = vnoise(vQ.xy * 2.3 + vQ.z * 7.) * .6 + vnoise(vQ.xy * 6. + vQ.z * 3.) * .4;
      float a = smoothstep(1., .15, length(vQ.xy) + (n - .5) * .9);
      if (a < .01) discard;
      gl_FragColor = vec4(vC, vA * a * .8);
    }`,{transparent:!0,depthWrite:!1,side:oi})}function fA(r){return ra(r,{},`
    ${Si}
    attribute vec2 corner;
    attribute vec3 iPos;
    attribute vec2 iSeed;
    varying float vA;
    varying vec3 vC;
    varying vec3 vQ;
    void main() {
      float life = fract(uTime * .05 + iSeed.x);
      vec3 base = (modelMatrix * vec4(iPos, 1.)).xyz;
      vec2 wind = vec2(1., .35) * (.55 + uBlow * 5.);
      vec3 p = base + vec3(0., life * 8. * (1. - life * .4), 0.) + vec3(wind.x, 0., wind.y) * life * life * 10.;
      p.xz += vec2(sin(iSeed.y * 40. + uTime * .4), cos(iSeed.y * 31. + uTime * .3)) * life * 1.2;
      float size = .22 + life * 2.9;
      vec4 m = viewMatrix * vec4(p, 1.);
      vQ = vec3(corner.x, corner.y * 2. - 1., iSeed.y * 100.);
      m.xy += vQ.xy * size;
      gl_Position = projectionMatrix * m;
      float d = length(p - cameraPosition) / uFog;
      vA = smoothstep(0., .05, life) * (1. - life) * (1. - life) * .8 * exp(-d * d * 2.);
      // Lit from below by the windows and the street, and by whatever is left of the sunset.
      vC = (uUp * 2.1 + uGlow * .22 + lamps(p - vec3(0., 3., 0.), vec3(0., 1., 0.), 1.) * 1.1 + HALOGEN * headlight(p) * .35) * vec3(.62, .63, .66);
    }`,`
    ${Si}
    varying float vA;
    varying vec3 vC;
    varying vec3 vQ;
    void main() {
      float n = vnoise(vQ.xy * 1.8 + vQ.z) * .6 + vnoise(vQ.xy * 5. + vQ.z * 3.) * .4;
      float a = smoothstep(1., .1, length(vQ.xy) + (n - .5) * 1.1);
      if (a * vA < .004) discard;
      gl_FragColor = vec4(vC, vA * a);
    }`,{transparent:!0,depthWrite:!1,side:oi})}function hA(r){return ra(r,{},`
    attribute vec2 corner;
    attribute vec4 iPos;
    attribute vec3 iCol;
    uniform float uFog;
    uniform vec2 uRes;
    varying vec3 vC;
    varying vec2 vQ;
    void main() {
      vec3 toCam = cameraPosition - iPos.xyz;
      float d = length(toCam);
      vec4 m = viewMatrix * vec4(iPos.xyz + toCam / d * min(.5, d * .2), 1.);
      float r = max(iPos.w, 1.6 * d / (uRes.y * .5 * projectionMatrix[1][1]));
      vQ = vec2(corner.x, corner.y * 2. - 1.);
      m.xy += vQ * r;
      gl_Position = projectionMatrix * m;
      float q = d / uFog;
      vC = iCol * min(1., iPos.w * iPos.w / (r * r) * 6.) * exp(-q * q * 1.6);
    }`,`
    varying vec3 vC;
    varying vec2 vQ;
    void main() {
      float a = max(0., 1. - length(vQ));
      gl_FragColor = vec4(vC * a * a, 1.);
    }`,{transparent:!0,depthWrite:!1,blending:_f,side:oi})}const u2=`
  const vec3 GB = vec3(0., .93, -.8);
  const vec3 GU = vec3(0., .7493, .6622);
  const vec3 GN = vec3(0., .6622, -.7493);
`;function dA(){return{uSkyF:{value:vn()},uRoadF:{value:vn()},uSkyS:{value:vn()},uRoadS:{value:vn()},uDark:{value:vn()},uOutU:{value:vn()},uOutD:{value:vn()},uXP:{value:Array.from({length:4},vn)},uXC:{value:Array.from({length:4},vn)},uGP:{value:Array.from({length:3},vn)},uGC:{value:Array.from({length:3},l2)},uWC:{value:vn()},uWN:{value:new tt(0,0,1)},uGrain:{value:null}}}function La(r,t,e={}){const{skin:a,cut:o,...c}=e;return new yi({uniforms:{...r,uMap:{value:t},uNorm:{value:a??null},uLit:{value:1}},vertexShader:`
      attribute vec3 color;
      attribute float emit;
      attribute vec4 surf;
      varying vec3 vP, vO, vNo, vC;
      varying vec4 vS;
      varying vec2 vUv;
      varying float vE;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.);
        vP = w.xyz;
        vO = position;
        vNo = normal;
        vC = color;
        vUv = uv;
        vE = emit;
        vS = surf;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:`
      ${a?"#define SKIN":""}
      ${o?"#define CUT":""}
      ${u2}
      uniform mat4 modelMatrix;
      uniform sampler2D uMap, uGrain, uNorm;
      uniform float uLit;
      uniform vec3 uSkyF, uRoadF, uSkyS, uRoadS, uDark, uOutU, uOutD, uWC, uWN;
      uniform vec3 uXP[4];
      uniform vec3 uXC[4];
      uniform vec3 uGP[3];
      uniform vec4 uGC[3];
      varying vec3 vP, vO, vNo, vC;
      varying vec4 vS;
      varying vec2 vUv;
      varying float vE;

      float rim(float s, float v) { return smoothstep(-s, s, v); }

      /** Which window a ray leaves through: x windscreen, y left side, z right side. */
      vec3 windows(vec3 P, vec3 d, float far, float soft) {
        vec3 w = vec3(0.);
        float den = dot(d, GN), num = dot(GB - P, GN);
        if (den > 1e-4 && num > 0.) {
          float t = num / den;
          if (t < far) {
            vec3 q = P + d * t;
            float y = dot(q - GB, GU), s = .004 + soft * t;
            w.x = rim(s, mix(.62, .54, clamp(y / .574, 0., 1.)) - abs(q.x)) * rim(s, y - .012) * rim(s, .555 - y);
          }
        }
        if (abs(d.x) > 1e-4) {
          float sg = sign(d.x), t = (.69 * sg - P.x) / d.x;
          if (t > 0. && t < far) {
            vec3 q = P + d * t;
            float s = .004 + soft * t;
            float m = rim(s, q.y - .945) * rim(s, 1.35 - q.y) * rim(s, q.z + .72 - (q.y - .93) * .873) * rim(s, .3 - q.z);
            if (sg < 0.) w.y = m; else w.z = m;
          }
        }
        return w;
      }

      /** Light of a whole window falling on a point. */
      vec3 pane(vec3 c, vec3 n, float area, vec3 up, vec3 dn, vec3 P, vec3 N) {
        vec3 d = c - P;
        float q2 = dot(d, d);
        d *= inversesqrt(q2);
        float f = max(dot(N, d) * .82 + .18, 0.) * max(dot(d, n), 0.) * area / (q2 * 3.14 + area);
        return mix(dn, up, smoothstep(-.6, .7, d.y + N.y * .5)) * f;
      }

      vec3 ggx(vec3 I, vec3 N, vec3 V, vec3 L, float rough, vec3 F0) {
        float nl = dot(N, L);
        if (nl <= 0.) return vec3(0.);
        vec3 H = normalize(L - V);
        float a2 = rough * rough;
        a2 *= a2;
        float nh = max(dot(N, H), 0.), nv = max(dot(N, -V), .03), lh = max(dot(L, H), 0.);
        float q = nh * nh * (a2 - 1.) + 1.;
        float vis = .5 / (nl * sqrt(nv * nv * (1. - a2) + a2) + nv * sqrt(nl * nl * (1. - a2) + a2));
        return I * (F0 + (1. - F0) * pow(1. - lh, 5.)) * (a2 / (q * q) * vis * nl);
      }

      void main() {
        vec4 t = texture2D(uMap, vUv);
        #ifdef CUT
          if (t.a < .5) discard;
        #endif
        #ifdef SKIN
          if (t.a < .02) discard;
        #endif
        vec3 alb = t.rgb * vC;
        float rough = vS.x, ao = min(vS.w, 1.);
        bool open_air = vS.w > 1.5;
        vec3 P = vP;
        vec3 V = normalize(P - cameraPosition);
        vec3 no = normalize(vNo);
        #ifdef SKIN
          no = normalize(texture2D(uNorm, vUv).xyz * 2. - 1.);
        #else
        if (vS.z > 0.) {
          // Pebble grain, laid on along whichever axis the surface faces.
          vec3 an = abs(no);
          vec2 g = an.y > an.x && an.y > an.z ? vO.xz : an.x > an.z ? vO.zy : vO.xy;
          vec2 r = (texture2D(uGrain, g * 24.).xy * 2. - 1.) * vS.z;
          no += an.y > an.x && an.y > an.z ? vec3(r.x, 0., r.y) : an.x > an.z ? vec3(0., r.y, r.x) : vec3(r.x, r.y, 0.);
        }
        #endif
        vec3 N = normalize(mat3(modelMatrix) * no);
        if (dot(N, V) > 0.) N = normalize(N - V * dot(N, V) * 1.02);

        vec3 F0 = mix(vec3(.04), alb, vS.y);
        vec3 dif = uDark * (.75 + .25 * N.y);
        dif += pane(vec3(clamp(P.x, -.5, .5) * .5, 1.16, -.60), GN, .72, uSkyF, uRoadF, P, N) * 3.;
        dif += pane(vec3(-.69, 1.15, -.14), vec3(-1., 0., 0.), .42, uSkyS, uRoadS, P, N) * 3.;
        dif += pane(vec3(.69, 1.15, -.14), vec3(1., 0., 0.), .42, uSkyS, uRoadS, P, N) * 3.;
        dif *= ao;
        if (open_air) dif = mix(uOutD, uOutU, N.y * .5 + .5);

        // Windows mirrored in the plastic, blurred by its roughness.
        float nv = max(dot(N, -V), 0.);
        vec3 F = F0 + (max(vec3(1. - rough), F0) - F0) * pow(1. - nv, 5.);
        vec3 R = reflect(V, N);
        vec3 w = windows(P, R, 9., rough * rough * 1.1 + .004);
        vec3 spec = uDark * .6;
        spec += w.x * mix(uRoadF, uSkyF, smoothstep(-.14, .12, R.y)) + (w.y + w.z) * mix(uRoadS, uSkyS, smoothstep(-.14, .12, R.y));
        if (open_air) spec = mix(uRoadS, uSkyF, smoothstep(-.2, .2, R.y));
        spec *= F * mix(ao, 1., .25);

        for (int i = 0; i < 4; i++) {
          if (uXC[i].r + uXC[i].b <= 0.) continue;
          vec3 L = uXP[i] - P;
          float q = length(L);
          L /= q;
          vec3 o = windows(P, L, q, .018);
          float open = open_air ? 1. : min(1., o.x + o.y + o.z);
          if (open <= 0.) continue;
          // The rim and its shadow travel across the dash as lamps go by.
          float wn = dot(L, uWN);
          if (abs(wn) > .02) {
            float tw = dot(uWC - P, uWN) / wn;
            if (tw > .03) {
              float rr = length(P + L * tw - uWC);
              open *= 1. - .85 * smoothstep(.026, .010, abs(rr - .184));
            }
          }
          vec3 I = uXC[i] / (q * q) * open;
          #ifdef SKIN
            float nl = dot(N, L);
            dif += I * (max((nl + .3) / 1.3, 0.) + vec3(.22, .05, .02) * max(1. - abs(nl) * 2.2, 0.));
          #else
            dif += I * max(dot(N, L), 0.);
          #endif
          spec += ggx(I, N, V, L, rough, F0);
        }
        for (int i = 0; i < 3; i++) {
          vec3 L = uGP[i] - P;
          float q = length(L), k = max(0., 1. - q / uGC[i].w);
          if (k <= 0.) continue;
          L /= q;
          vec3 I = uGC[i].rgb * k * k;
          dif += I * max(dot(N, L) * .8 + .2, 0.);
          spec += ggx(I, N, V, L, max(rough, .35), F0) * .6;
        }

        vec3 c = alb * (1. - vS.y) * dif + spec;
        c = c * (1. - vE * .85) + alb * uLit * vE;
        #ifdef SKIN
          gl_FragColor = vec4(c, t.a);
        #else
          gl_FragColor = vec4(c, 1.);
        #endif
      }`,side:oi,...c})}function Qx(r,t,e){return new yi({uniforms:{uMap:{value:t},uDark:r.uDark,uOutU:r.uOutU,uShake:{value:new ve},uFlip:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
      ${e?"#define WING":""}
      uniform sampler2D uMap;
      uniform vec3 uDark, uOutU;
      uniform vec2 uShake;
      uniform float uFlip;
      varying vec2 vUv;
      float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float vnoise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3. - 2. * f);
        return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), f.x), f.y);
      }
      float box(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
      void main() {
        vec2 uv = vUv;
        #ifdef WING
          if (uFlip > .5) uv.x = 1. - uv.x;
          vec2 t = vec2(mix(.95, .58, uv.x), mix(.04, .96, uv.y));
          if (uFlip > .5) t.x = 1. - t.x;
          t = clamp(t + uShake, .003, .997);
          vec3 c = texture2D(uMap, t).rgb * .86;
          // Our own flank fills the inner edge: paint, the bright strip under the windows, dark glass above.
          float line = uv.y + (uv.x - .8) * .25;
          float belt = smoothstep(.60, .63, line);
          vec3 body = mix(vec3(.2, .012, .013) * (uOutU * 1.4 + uDark * .5), uDark * .25 + uOutU * .12, belt);
          body += uOutU * .7 * smoothstep(.014, 0., abs(line - .615));
          c = mix(c, body, smoothstep(-.012, .012, uv.x - (.80 + (uv.y - .5) * .12)));
          float rim = min(min(uv.x, 1. - uv.x), min(uv.y, 1. - uv.y));
          // Frost keeps to the corners and the lower edge, where the wind does not reach.
          float fr = smoothstep(.13, 0., min(rim * 1.7, uv.y * .66 + .03) + (vnoise(uv * vec2(34., 22.)) - .5) * .13);
          c = mix(c, uOutU * .8 + c * .3, fr * .5);
        #else
          vec2 t = clamp(vec2(.5) + (vec2(1. - uv.x, uv.y) - .5) * vec2(.94, .88) + uShake, .003, .997);
          // Silver sits behind the glass, so every bright thing has a faint twin.
          vec3 c = texture2D(uMap, t).rgb * .86 + texture2D(uMap, t + vec2(0., .018)).rgb * .04;
          // The headrest between us and the rear glass eats the middle of the picture.
          float hr = box((uv - vec2(.5, .46)) * vec2(3.7, 1.), vec2(.56, .54), .34);
          c = mix(c, uDark * .6, smoothstep(-.05, .05, hr) * .8);
          // The rear window from the driver's seat: heater wires, frost creeping in from the rubber.
          vec2 p = (uv - vec2(.5, .54)) * vec2(4., 1.);
          float win = box(p, vec2(1.8, .42), .16);
          float wire = smoothstep(.07, 0., abs(fract(uv.y * 12. + .3) - .5)) * step(win, -.035) * step(abs(p.x), 1.6);
          c *= 1. - wire * .3;
          float fr = smoothstep(-.09, 0., win + (vnoise(uv * vec2(70., 18.)) - .5) * .1);
          c = mix(c, uOutU * .7 + c * .3, fr * .7);
          // Around it the dark of the cabin: roof lining, pillars, parcel shelf, the top of the back seat.
          vec3 cab = uDark * (.35 + .5 * uv.y);
          c = mix(c, cab, smoothstep(-.012, .012, win));
          c = mix(cab * .6, c, smoothstep(-.012, .012, uv.y - (.075 + .025 * cos((uv.x - .5) * 10.))));
        #endif
        vec2 e = uv - .5;
        c *= 1. - dot(e, e) * .55;
        gl_FragColor = vec4(c, 1.);
      }`})}function pA(r,t,e,a){return ra(r,{uSnow:{value:t},uCar:e,uEye:a},`
    varying vec3 vP, vN;
    void main() {
      vP = position;
      vN = normal;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    }`,`
    ${Si}
    uniform sampler2D uSnow;
    uniform mat4 uCar;
    uniform vec3 uEye;
    varying vec3 vP, vN;
    void main() {
      vec3 W = (uCar * vec4(vP, 1.)).xyz;
      vec3 V = normalize(W - uEye);
      vec2 p = vP.xz;
      float n = vnoise(p * vec2(4.6, 3.) + 3.) * .52 + vnoise(p * vec2(12., 8.)) * .3 + vnoise(p * 34.) * .18;
      float lee = smoothstep(-1.08, -.92, vP.z) * .46 + smoothstep(.46, .70, abs(vP.x)) * .30 + smoothstep(-1.90, -2.06, vP.z) * .16;
      float sn = smoothstep(.62, .70, n + lee);
      vec4 st = texture2D(uSnow, p * 1.9);
      float dirt = .25 + .55 * vnoise(p * vec2(3., 9.)) + .3 * smoothstep(-1.4, -2.05, vP.z);
      vec3 N = normalize(mat3(uCar) * normalize(vN));
      float nv = max(dot(N, -V), 0.);

      vec3 amb = mix(uDn, uUp, N.y * .5 + .5);
      vec3 lac = mix(vec3(.235, .011, .012), vec3(.13, .115, .105), dirt * .24) * (amb + lamps(W, N, .0));
      float fr = .04 + .96 * pow(1. - nv, 5.);
      lac += skyAt(reflect(V, N)) * fr * (.72 - dirt * .42);
      lac += min(gleam(W, N, V, vec2(240., 26.), vec2((1. - dirt * .5) * .8, dirt * .5)), 3.);

      vec3 M = normalize(mat3(uCar) * normalize(normalize(vN) + vec3(st.x - .5, 0., st.y - .5) * 1.6));
      vec3 wh = vec3(.76, .80, .86) * (.7 + .4 * st.z) * (mix(uDn, uUp, M.y * .5 + .5) + lamps(W, M, .15));
      vec3 c = mix(lac, wh, sn);
      gl_FragColor = vec4(c, 1.);
    }`,{side:oi})}function mA(){const e=document.createElement("canvas");e.width=1024,e.height=640;const a=e.getContext("2d");a.clearRect(0,0,1024,640);const o=1024/2,c=640/2+6,u=a.createRadialGradient(o-170,c-190,30,o,c,520);u.addColorStop(0,"#5a616c"),u.addColorStop(.45,"#343941"),u.addColorStop(1,"#15171b"),a.fillStyle=u,a.beginPath(),a.ellipse(o,c,400,252,0,0,Math.PI*2),a.fill();for(const M of[.9,.82])a.strokeStyle="rgba(255,255,255,.045)",a.lineWidth=2,a.beginPath(),a.ellipse(o,c,400*M,252*M,0,0,Math.PI*2),a.stroke();const d=a.createLinearGradient(0,c-252,0,c+252);d.addColorStop(0,"#ffffff"),d.addColorStop(.22,"#dfe5ee"),d.addColorStop(.5,"#7f8792"),d.addColorStop(.78,"#f3f6fb"),d.addColorStop(1,"#8b929c"),a.strokeStyle=d,a.lineWidth=26,a.beginPath(),a.ellipse(o,c,386,238,0,0,Math.PI*2),a.stroke(),a.strokeStyle="rgba(0,0,0,.55)",a.lineWidth=8,a.beginPath(),a.ellipse(o,c,366,218,0,0,Math.PI*2),a.stroke();const f=M=>o+(M-500),h=M=>c+(M-320),g=a.createLinearGradient(0,h(150),0,h(500));g.addColorStop(0,"#ffffff"),g.addColorStop(.35,"#eef2f8"),g.addColorStop(.7,"#c3cad6"),g.addColorStop(1,"#9ea7b5"),a.fillStyle=g,a.strokeStyle=g,a.lineCap="round",a.lineJoin="round",a.save(),a.translate(o,c),a.scale(-1,1),a.translate(-o,-c),a.beginPath(),a.moveTo(f(548),h(150)),a.bezierCurveTo(f(632),h(162),f(702),h(240),f(716),h(340)),a.bezierCurveTo(f(722),h(392),f(706),h(440),f(676),h(470)),a.lineTo(f(560),h(470)),a.bezierCurveTo(f(586),h(402),f(584),h(300),f(560),h(230)),a.bezierCurveTo(f(552),h(200),f(544),h(172),f(548),h(150)),a.closePath(),a.fill();const m=a.createLinearGradient(f(560),0,f(716),0);m.addColorStop(0,"rgba(20,24,30,0)"),m.addColorStop(.55,"rgba(20,24,30,.06)"),m.addColorStop(1,"rgba(20,24,30,.34)"),a.fillStyle=m,a.fill(),a.strokeStyle=g,a.lineWidth=54,a.beginPath(),a.moveTo(f(420),h(468)),a.bezierCurveTo(f(322),h(452),f(272),h(384),f(286),h(306)),a.bezierCurveTo(f(298),h(238),f(352),h(196),f(420),h(204)),a.stroke(),a.lineWidth=58,a.beginPath(),a.moveTo(f(404),h(474)),a.bezierCurveTo(f(480),h(498),f(600),h(500),f(690),h(476)),a.stroke(),a.fillStyle=g,a.beginPath(),a.arc(f(512),h(466),24,0,Math.PI*2),a.fill(),a.strokeStyle="rgba(255,255,255,.55)",a.lineWidth=6,a.beginPath(),a.ellipse(o,c,372,226,0,Math.PI*1.08,Math.PI*1.46),a.stroke(),a.strokeStyle="rgba(255,255,255,.7)",a.lineWidth=9,a.beginPath(),a.moveTo(f(566),h(190)),a.bezierCurveTo(f(552),h(240),f(556),h(320),f(546),h(400)),a.stroke(),a.restore();const x=new q_(e);return x.colorSpace=_i,x.anisotropy=8,x}function ya(r,t){const e=document.createElement("canvas");return e.width=r,e.height=t,[e,e.getContext("2d")]}function Ga(r,t=!0){const e=new q_(r);return e.colorSpace=_i,e.magFilter=Un,e.minFilter=t?Ss:Un,e.generateMipmaps=t,e.anisotropy=t?8:1,e}function vA(){const r=new hc(new Uint8Array([255,255,255,255]),1,1);return r.needsUpdate=!0,r}function gA(){const e=ws(307),a=Array.from({length:576},()=>[e(),e()]),o=new Float32Array(256*256);for(let d=0;d<256;d++)for(let f=0;f<256;f++){const h=f/256*24,g=d/256*24,m=Math.floor(h),x=Math.floor(g);let M=9,y=9;for(let _=-1;_<=1;_++)for(let S=-1;S<=1;S++){const A=a[(x+_+24)%24*24+(m+S+24)%24],N=Math.hypot(m+S+A[0]-h,x+_+A[1]-g);N<M?(y=M,M=N):N<y&&(y=N)}const E=Math.min(1,(y-M)*2.4);o[d*256+f]=E*(2-E)}const c=new Uint8Array(256*256*4);for(let d=0;d<256;d++)for(let f=0;f<256;f++){const h=d*256+f,g=o[d*256+(f+256-1)%256]-o[d*256+(f+1)%256],m=o[(d+256-1)%256*256+f]-o[(d+1)%256*256+f];c[h*4]=Math.max(0,Math.min(255,128+g*210)),c[h*4+1]=Math.max(0,Math.min(255,128+m*210)),c[h*4+2]=o[h]*255,c[h*4+3]=255}const u=new hc(c,256,256,sa,pi);return u.wrapS=u.wrapT=rc,u.magFilter=Un,u.minFilter=Ss,u.generateMipmaps=!0,u.anisotropy=4,u.needsUpdate=!0,u}function xA(){const[e,a]=ya(1024,1024);a.scale(4,4);const o=ws(31),c={},u=(M,y,E,_,S,A)=>{c[M]={u0:(y+.4)/256,v0:1-(E+S-.4)/256,u1:(y+_-.4)/256,v1:1-(E+.4)/256},a.save(),a.beginPath(),a.rect(y,E,_,S),a.clip(),a.translate(y,E),A(),a.restore()},d=(M,y,E,_,S)=>{a.fillStyle=S,a.fillRect(M,y,E,_)},f=(M,y=1,E=1)=>`rgb(${M|0},${M*y|0},${M*E|0})`,h=(M,y="#17171a")=>{a.fillStyle=y,a.fill(new Path2D(M))};u("white",0,0,12,12,()=>d(0,0,12,12,"#fff")),u("mosaic",0,16,64,32,()=>{d(0,0,64,32,"#4a4b4d");for(let M=0;M<64;M++)for(let y=0;y<32;y++){const E=Math.hypot(M-32,y-31),_=Math.sin(Math.atan2(y-31,M-32)*11)>0,S=E<11?[226,170,58]:E<29&&_?[186,82,48]:[62,108,142],A=.78+o()*.34;d(M+.08,y+.08,.84,.84,`rgb(${S[0]*A|0},${S[1]*A|0},${S[2]*A|0})`)}}),u("concrete",68,16,32,32,()=>{for(let M=0;M<128;M++)for(let y=0;y<128;y++)d(M/4,y/4,.26,.26,f(116+gn(M/9,y/14,5)*40+(o()-.5)*22,1,.97))}),u("brick",104,16,32,32,()=>{d(0,0,32,32,"#8b867e");for(let M=0;M<8;M++)for(let y=-1;y<5;y++){const E=.7+o()*.45;d(y*8+M%2*4+.3,M*4+.3,7.4,3.4,`rgb(${132*E|0},${66*E|0},${50*E|0})`)}});const g=M=>{a.lineJoin="round",a.fillStyle="#c4261c",a.strokeStyle="#c4261c",a.lineWidth=4,a.beginPath(),a.moveTo(24,4),a.lineTo(45,43),a.lineTo(3,43),a.closePath(),a.fill(),a.stroke(),a.fillStyle="#eeece2",a.beginPath(),a.moveTo(24,11),a.lineTo(39,40),a.lineTo(9,40),a.closePath(),a.fill(),a.strokeStyle=a.fillStyle="#17171a",M()},m=M=>{a.lineWidth=3.4,a.beginPath(),a.moveTo(24-M*4,38.5),a.lineTo(24-M*4,31),a.quadraticCurveTo(24-M*4,24.5,24+M*3,22.5),a.stroke(),a.beginPath(),a.moveTo(24+M*1.6,18),a.lineTo(24+M*8.5,21),a.lineTo(24+M*3.6,26.8),a.fill()};u("curveL",0,56,48,48,()=>g(()=>m(-1))),u("curveR",50,56,48,48,()=>g(()=>m(1))),u("moose",100,56,48,48,()=>g(()=>{h("M14.5 25.5l2.2-2.6 3 .6 2.4-2.2 7.4-.4 3.6 1.4 1.5 3-.3 4.2.6 3.6.5 5.6h-1.5l-.9-5.4-1.7-3.6-3.4.6-4.6-.2-.6 3.2.4 5.4h-1.5l-.8-5.2-.9-4.2-2-2.6-2.2.4z"),h("M17.6 23.2l-3.6-4 1.9.3-.9-3.1 2.5 2.4.4-3.3 1.6 3.4 2.1-2.8-.1 3.6-1.7 3.6z")})),u("slip",150,56,48,48,()=>g(()=>{h("M18.5 25.5l2-4.4q.4-.9 1.4-.9h5.4q1 0 1.4.9l1.8 4.4q1 .3 1 1.5v3.2h-1.4v1.6h-2.4v-1.6h-6.6v1.6h-2.4v-1.6h-1.4v-3.2q0-1.2 1.2-1.5zm2 0h8l-1.3-3.3h-5.4z"),a.lineWidth=1.5;for(const M of[0,8.6])a.beginPath(),a.moveTo(17.4+M,39),a.quadraticCurveTo(22+M,37.2,18.8+M,35.6),a.quadraticCurveTo(16+M,34.2,20+M,32.8),a.stroke()})),u("wind",200,56,48,48,()=>g(()=>{d(16.4,20,1.5,19,"#17171a"),h("M18.4 20.6l16.4 2.7v3.2l-16.4 3.4z"),h("M22 21.2l3.4.6v6.7l-3.4.7zM28.6 22.3l3 .5v4.4l-3 .6z","#eeece2")}));const x=M=>{d(0,0,48,48,"#c4261c"),a.fillStyle="#f0ede4";for(const y of[0,22]){const E=_=>M>0?_:48-_;a.beginPath(),a.moveTo(E(3+y),3),a.lineTo(E(13+y),3),a.lineTo(E(24+y),24),a.lineTo(E(13+y),45),a.lineTo(E(3+y),45),a.lineTo(E(14+y),24),a.fill()}};return u("chevL",0,108,48,48,()=>x(-1)),u("chevR",50,108,48,48,()=>x(1)),u("bus",100,108,32,48,()=>{d(0,0,32,48,"#1f4f9c"),d(3,8,26,30,"#f0ede4"),h("M7 16q0-2 2-2h14q2 0 2 2v13h-2v2.5h-3.4V29h-7.2v2.5H9V29H7z"),h("M9 16.4h14v6H9z","#f0ede4")}),["СОСНОВКА","ОЗЁРКИ","БЕРЁЗОВО","ЛОСИНОЕ"].forEach((M,y)=>{u(`town${y}`,140,108+y*30,96,28,()=>{d(0,0,96,28,"#f0ede4"),a.strokeStyle="#17171a",a.lineWidth=1.6,a.strokeRect(2,2,92,24),a.fillStyle="#17171a",a.font='700 17px "PT Sans Narrow", "Arial Narrow", sans-serif',a.textAlign="center",a.textBaseline="middle",a.fillText(M,48,15,84)})}),{tex:Ga(e),uv:c,white:[6/256,1-6/256]}}function _A(r){const[t,e]=ya(1024,128);e.fillStyle="#8e2420",e.fillRect(0,0,1024,128);for(let a=0;a<1024;a+=3)e.fillStyle=`rgba(0,0,0,${.1*gn(a/60,3,7)+.04*gn(a/4,9,7)})`,e.fillRect(a,0,3,128);return e.fillStyle="#efe3cc",e.fillRect(8,9,1008,3),e.fillRect(8,116,1008,3),e.font='700 92px "PT Sans Narrow", "Arial Narrow", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(r,512,68,960),Ga(t)}const Or={w:1.28,h:.574,base:new tt(0,.93,-.8),up:new tt(0,.7493,.6622),inner:new tt(0,-.6622,.7493)},Ge=512,Nn=230,Ho=[[-.43,-.014],[.09,-.014]],ri=[.12,.51],Oo=.045,Ju=1.94,MA={Ж:{w:1.06,s:[[[0,1],[.5,.52],[.02,0]],[[1.04,.98],[.54,.52],[1.06,0]],[[.53,1.04],[.52,-.03]]]},И:{w:.7,s:[[[0,1],[.02,0],[.68,.98],[.7,0]]]},Г:{w:.6,s:[[[.02,0],[0,1],[.6,.97]]]},У:{w:.72,s:[[[0,1],[.38,.44]],[[.72,1],[.32,.12],[.16,0],[.02,.06]]]},Л:{w:.76,s:[[[0,.02],[.13,.12],[.38,1],[.76,0]]]}};class yA{tex;mode=0;angle=Oo;motion=0;onTurn=null;data=new Uint8Array(Ge*Nn);wet=new Uint8Array(Ge*Nn);buf=new Uint8Array(Ge*Nn*2);rad=[];ang=[];smear=new Float32Array(64);r=ws(8);phase=0;wait=0;due=0;thaw=0;damp=0;pushed=0;constructor(){this.tex=new hc(this.buf,Ge,Nn,or,pi),this.tex.magFilter=this.tex.minFilter=Un,this.send();for(const[t,e]of Ho){const a=new Float32Array(Ge*Nn),o=new Float32Array(Ge*Nn);for(let c=0;c<Nn;c++)for(let u=0;u<Ge;u++){const d=((u+.5)/Ge-.5)*Or.w-t,f=(c+.5)/Nn*Or.h-e;a[c*Ge+u]=Math.hypot(d,f),o[c*Ge+u]=Math.atan2(f,d)}this.rad.push(a),this.ang.push(o)}for(let t=0;t<64;t++)this.smear[t]=this.r()<.12?.3+this.r()*.3:.03}send(){const{data:t,wet:e,buf:a}=this;for(let o=0,c=0;o<t.length;o++)a[c++]=t[o],a[c++]=e[o];this.tex.needsUpdate=!0}frost(t,e,a,o,c){const u=$t((a-e)*Ge/42,2.8,4.1);for(let y=0;y<Nn;y++)for(let E=0;E<Ge;E++){const _=gn(E/52,y/40,40)*.5+gn(E/14,y/14,41)*.3+gn(E/4,y/4,42)*.2;this.data[y*Ge+E]=$t(196+_*62+(this.r()-.5)*16,0,252)}const d=.36,f=[...t].map(y=>MA[y]),h=f.reduce((y,E)=>y+E.w,0)+d*(f.length-1),g=(a-e)*Ge/h,m=(c-o)*Nn;let x=e*Ge;f.forEach((y,E)=>{const _=Math.sin(E*1.9)*2.5;for(const S of y.s){const A=S.map(([C,D])=>[x+C*g+(this.r()-.5)*1.8,o*Nn+D*m+_+(this.r()-.5)*1.8]);this.stroke(A,u);const N=A.reduce((C,D)=>D[1]<C[1]?D:C);this.r()<.72&&this.drip(N[0],N[1],12+this.r()*34)}x+=(y.w+d)*g});const M=o*Nn-17;this.stroke([[e*Ge+10,M],[(e+(a-e)*.4)*Ge,M-4],[a*Ge-20,M+2.5]],2.4),this.wet.fill(0),this.send()}stroke(t,e){for(let a=0;a<t.length-1;a++){const[o,c]=t[a],[u,d]=t[a+1],f=Math.ceil(Math.hypot(u-o,d-c)*1.5);for(let h=0;h<=f;h++){const g=h/f,m=o+(u-o)*g+Math.sin(g*5+o)*.35,x=c+(d-c)*g+Math.cos(g*4+c)*.35,M=e+(this.r()-.5)*.35;for(let y=Math.floor(x-M-1);y<=x+M+1;y++)for(let E=Math.floor(m-M-1);E<=m+M+1;E++){if(E<0||y<0||E>=Ge||y>=Nn)continue;const _=Math.hypot(E+.5-m,y+.5-x),S=y*Ge+E;_<M?this.data[S]=Math.min(this.data[S],_>M-.7?70:0):_<M+1&&this.data[S]>90&&(this.data[S]=Math.min(255,this.data[S]+10))}}}}drip(t,e,a){for(let o=0;o<a;o++){const c=Math.floor(e-o),u=Math.floor(t+Math.sin(o*.4)*.5);u<0||c<0||u>=Ge||c>=Nn||(this.data[c*Ge+u]=Math.min(this.data[c*Ge+u],40+o/a*60))}}clear(){this.data.fill(0),this.wet.fill(70),this.phase=0,this.wait=0,this.angle=Oo,this.send()}flake(t,e,a,o){const c=(d,f,h)=>{if(d<0||f<0||d>=Ge||f>=Nn)return;const g=f*Ge+d;this.data[g]=Math.min(250,Math.max(this.data[g],h)+14)};c(t,e,a);const u=Math.floor(.6+o*o*o*8);for(let d=0;d<u;d++){const f=this.r()*Math.PI*2,h=.5+this.r()*(.5+o*o*1.3);c(Math.round(t+Math.cos(f)*h),Math.round(e+Math.sin(f)*h),a*(.5+this.r()*.45))}}splash(t,e){const a=Math.round(90*t);for(let o=0;o<a;o++){const c=$t(.4+e*.24+(this.r()-.5)*.9,0,1)*Ge,u=Math.pow(this.r(),1.4)*Nn,d=1.5+this.r()*5;for(let f=-Math.ceil(d);f<=d;f++)for(let h=-Math.ceil(d);h<=d;h++){if(h*h+f*f>d*d*(.5+this.r()*.6))continue;const g=Math.floor(c+h),m=Math.floor(u+f);g<0||m<0||g>=Ge||m>=Nn||(this.data[m*Ge+g]=Math.min(250,this.data[m*Ge+g]+120+this.r()*110))}}}wipe(t,e){const a=Math.min(t,e)-.022,o=Math.max(t,e)+.022,{data:c,smear:u,wet:d}=this;let f=0;for(let h=0;h<2;h++){const g=this.rad[h],m=this.ang[h];for(let x=0;x<c.length;x++){const M=m[x];if(M<a||M>o)continue;const y=g[x];if(y<ri[0]||y>ri[1]||(d[x]=8,c[x]===0))continue;const E=u[Math.floor((y-ri[0])/(ri[1]-ri[0])*63)];f+=c[x],c[x]=c[x]*E}}this.pushed+=f}ridge(t,e){const a=Math.min(1,this.pushed/2e5)*.16;if(this.pushed=0,a<.02)return;const o=.01+.02*a;for(let c=0;c<2;c++)for(let u=0;u<this.data.length;u++){const d=(this.ang[c][u]-t)*e,f=this.rad[c][u];d<0||d>o||f<ri[0]||f>ri[1]||(this.data[u]=Math.max(this.data[u],Math.min(52,this.data[u]*.8+(18+this.r()*40)*a)))}}update(t,e,a){const o=this.angle;if(this.mode>0||this.phase>0)if(this.wait>0&&this.mode!==2)this.wait-=t;else{const c=this.phase;this.phase+=t/(this.mode===2?.8:1.3),c<.5&&this.phase>=.5&&(this.wipe(o,Ju),this.ridge(Ju,1),this.angle=Ju,this.onTurn?.()),this.phase>=1&&(this.wipe(this.angle,Oo),this.pushed=0,this.phase=this.mode===2?this.phase-1:0,this.wait=this.mode===1?1.15:0,this.angle=Oo,this.onTurn?.());const u=Oo+(Ju-Oo)*(.5-.5*Math.cos(this.phase*Math.PI*2));this.wipe(this.angle,u),this.angle=u}for(this.motion=Math.min(1,Math.abs(this.angle-o)/Math.max(t,.001)/7),this.due+=e*(70+a*9)*t;this.due>1;){this.due-=1;const c=this.r(),u=Math.floor((1-c*c)*Nn);this.flake(Math.floor(this.r()*Ge),u,135+this.r()*110,this.r())}if(this.thaw+=t*(15+a*1.4),this.thaw>=1){const c=Math.floor(this.thaw);this.thaw-=c;for(let u=0;u<Nn;u++){const d=u<Nn*.3?2.2:u>Nn*.88?2.6:1,f=c*d;for(let h=0;h<Ge;h++){const g=u*Ge+h;this.data[g]>0&&(this.data[g]=Math.max(0,this.data[g]-f))}}}if(this.damp+=t*e*(24+a*2.6),this.damp>=4){const c=Math.floor(this.damp);this.damp-=c;for(let u=0;u<this.wet.length;u++)this.wet[u]=Math.min(235,this.wet[u]+c)}this.send()}blocked(){let t=0,e=0;for(let a=88;a<192;a+=6)for(let o=60;o<260;o+=8)t+=this.data[a*Ge+o],e++;return t/e/255}}const Jx=r=>{const t=Math.max(0,Math.floor(r));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},S0=new tt(-.33,1.2,.19),$n=new tt(-.33,.874,-.355),Lf=.184,$u=24*Mn,b0=-.25,$x=new tt(.058,.7,-.5266),t_=new tt(.055,.52,-.335),tf=new tt(.045,.7,-.235),Pr=new tt(.387,.8195,-.5608),jl=Bt(1842207),na=Bt(1315862),Ln=Bt(1118482),Ua=Bt(1447447),ia=Bt(12830410),e_=Bt(9078138),E0=[.76,.8,.86],sn={x0:-.542,x1:-.118,y0:.826,y1:.96,px:1600},nr=(sn.y0+sn.y1)/2,ir=3,ar={z:-.606,lean:-.0615},Zl=r=>Zt(ar.z+.008,ar.z,(r-sn.y0)/(sn.y1-sn.y0)),Xn={tacho:{x:-.409,y:nr,r:.053},speed:{x:-.251,y:nr,r:.053},econ:{x:-.501,y:nr+.019,r:.023},heat:{x:-.501,y:nr-.041,r:.023},fuel:{x:-.159,y:nr+.019,r:.023},volt:{x:-.159,y:nr-.041,r:.023}};function SA(){const r=sn.px,t=Math.round((sn.x1-sn.x0)*r),e=Math.round((sn.y1-sn.y0)*r),[a,o]=ya(t*ir,e*ir);o.scale(ir,ir),o.lineJoin="round";const c=E=>(E-sn.x0)*r,u=E=>(sn.y1-E)*r;o.fillStyle="#141516",o.fillRect(0,0,t,e);const d=(E,_,S)=>{const A=o.createRadialGradient(E,_-S*.9,S*.15,E,_,S*1.15);A.addColorStop(0,"#3a2410"),A.addColorStop(.55,"#1d1208"),A.addColorStop(1,"#0b0705"),o.fillStyle=A,o.beginPath(),o.arc(E,_,S+2,0,Math.PI*2),o.fill();const N=o.createRadialGradient(E-S*.3,_-S*.4,S*.1,E,_,S*1.1);N.addColorStop(0,"rgba(255,255,255,.035)"),N.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=N,o.fill()},f="#ffb648",h=E=>(-129.6+259.2*E)*Mn,g=(E,_,S,A,N)=>{o.beginPath(),o.moveTo(E+Math.sin(S)*A,_-Math.cos(S)*A),o.lineTo(E+Math.sin(S)*N,_-Math.cos(S)*N),o.stroke()},m=(E,_,S,A,N,C)=>{const D=c(E.x),w=u(E.y),b=E.r*r;d(D,w,b),o.lineCap="butt";for(const[P,z,F]of A)o.strokeStyle=F,o.lineWidth=4.6,o.beginPath(),o.arc(D,w,b-6.2,h(P)-Math.PI/2,h(z)-Math.PI/2),o.stroke();const R=(_.length-1)*S;for(let P=0;P<=R;P++){const z=P%S===0,F=P%(S/2)===0,X=P/R;o.strokeStyle=X>=.75?"#cf3a28":X>=.688?"#d9a63a":f,o.lineWidth=z?2.5:F?1.5:1,g(D,w,h(X),b-3.6,b-(z?14:F?10.5:8.5))}o.fillStyle=f,o.font=`700 ${C}px "PT Sans Narrow", sans-serif`,o.textAlign="center",o.textBaseline="middle",_.forEach((P,z)=>{const F=h(z/(_.length-1));o.fillText(P,D+Math.sin(F)*(b-24.5),w-Math.cos(F)*(b-24.5)+.5)}),o.fillStyle="#c98f3e",o.font='400 10px "PT Sans Narrow", sans-serif',N.forEach((P,z)=>o.fillText(P,D,w+b*(.62+z*.16)))};m(Xn.tacho,["0","10","20","30","40","50","60","70","80"],4,[[.6875,.75,"#d9a63a"],[.75,1,"#cf3a28"]],["×100","мин⁻¹"],15),m(Xn.speed,["0","20","40","60","80","100","120","140","160","180"],4,[],["км/ч"],14);const x=(E,_,S)=>{const A=c(E.x),N=u(E.y+.008),C=E.r*r;d(A,N,C);const D=N+C*.42,w=C*.92;o.lineWidth=3.4;for(const[b,R,P]of _)o.strokeStyle=P,o.beginPath(),o.arc(A,D,w,(-140+100*b)*Mn,(-140+100*R)*Mn),o.stroke();o.strokeStyle=f,o.lineWidth=1.7;for(const b of[0,.5,1])g(A,D,(-50+100*b)*Mn,w+2,w-5);o.fillStyle=o.strokeStyle=f,S(A,N)};o.textAlign="center",x(Xn.econ,[[0,.42,"#4fa862"],[.42,.66,"#7fae3f"],[.66,.85,"#d9a63a"],[.85,1,"#cf3a28"]],(E,_)=>{o.strokeStyle="#e9eee6",o.lineWidth=1.2,o.beginPath(),o.moveTo(E-4,_+8),o.lineTo(E-1,_+1),o.lineTo(E+2,_+6),o.lineTo(E+5,_-4),o.stroke(),o.font='700 8.5px "PT Sans Narrow", sans-serif',o.fillText("ECON",E,_+3)}),x(Xn.heat,[[0,.22,"#c9d2cb"],[.22,.78,"#4fa862"],[.78,1,"#cf3a28"]],(E,_)=>{o.lineWidth=1.4,o.beginPath(),o.moveTo(E,_-4),o.lineTo(E,_+4),o.moveTo(E,_-2.5),o.lineTo(E+3,_-2.5),o.moveTo(E,_+.5),o.lineTo(E+3,_+.5),o.stroke(),o.beginPath(),o.arc(E,_+5,2,0,7),o.fill()}),x(Xn.fuel,[[0,.22,"#cf3a28"],[.22,.6,"#5fae5f"],[.6,1,"#2f86d8"]],(E,_)=>{o.font='700 8px "PT Sans Narrow", sans-serif',o.fillText("БЕНЗ",E,_+10),o.fillRect(E-4,_-3,6,9),o.fillStyle="#0b0c0d",o.fillRect(E-2.8,_-1.8,3.6,2.6),o.lineWidth=1,o.beginPath(),o.moveTo(E+2,_),o.lineTo(E+4.6,_+1.5),o.lineTo(E+4.6,_+5.5),o.stroke()}),x(Xn.volt,[[0,.28,"#cf3a28"],[.28,.76,"#4fa862"],[.76,1,"#cf3a28"]],(E,_)=>{o.lineWidth=1.1,o.strokeRect(E-5.5,_-1,11,6.5),o.fillRect(E-3.8,_-2.8,2.2,1.8),o.fillRect(E+1.6,_-2.8,2.2,1.8)}),o.globalCompositeOperation="multiply";for(const E of Object.values(Xn)){const _=c(E.x),S=u(E.y),A=E.r*r,N=o.createRadialGradient(_,S-A*1.2,A*.3,_,S-A*.6,A*2.2);N.addColorStop(0,"#ffe6c4"),N.addColorStop(.5,"#c79a6a"),N.addColorStop(1,"#6b4c30"),o.fillStyle=N,o.beginPath(),o.arc(_,S,A+6,0,Math.PI*2),o.fill()}o.globalCompositeOperation="source-over";const[M,y]=ya(t*ir,e*ir);return y.drawImage(a,0,0),{base:a,ctx:y,tex:Ga(M)}}function bA(){const[r,t]=ya(768,288);t.scale(3,3),t.fillStyle="#241811",t.fillRect(0,0,256,96),t.fillStyle="#08080a",t.fillRect(10,14,34,68);const e=(a,o)=>{t.fillStyle=o,t.beginPath(),t.moveTo(54,a+3),t.lineTo(86,a-4),t.lineTo(86,a+4),t.fill()};e(24,"#c03c2a"),e(50,"#2f6fb8"),t.strokeStyle="#e0a462",t.lineWidth=1.5,t.strokeRect(62,69,17,10);for(const a of[24,50,74])t.fillStyle="#050506",t.fillRect(96,a-4,144,8),t.strokeStyle="#c08b4c",t.lineWidth=1,t.strokeRect(96,a-4,144,8);return Ga(r)}function EA(){const[r,t]=ya(376,200);t.fillStyle="#29292b",t.fillRect(0,0,376,200);for(let e=0;e<12;e++)for(let a=0;a<23;a++){const o=12+a*16+e%2*8,c=12+e*16;t.fillStyle="#030303",t.beginPath(),t.arc(o,c,4.6,0,7),t.fill(),t.fillStyle="rgba(255,255,255,.07)",t.beginPath(),t.arc(o,c+5.2,3.6,Math.PI*1.1,Math.PI*1.9),t.fill()}return Ga(r)}function wA(){const[r,t]=ya(384,384);t.scale(3,3);const e=64;t.fillStyle="#0c0d0f",t.fillRect(0,0,128,128),t.strokeStyle=t.fillStyle="#e8ece4";for(let a=0;a<60;a++){const o=a/60*Math.PI*2,c=a%5===0;t.lineWidth=c?2.6:1,t.beginPath(),t.moveTo(e+Math.sin(o)*58,e-Math.cos(o)*58),t.lineTo(e+Math.sin(o)*(c?48:54),e-Math.cos(o)*(c?48:54)),t.stroke()}t.font='700 17px "PT Sans Narrow", sans-serif',t.textAlign="center",t.textBaseline="middle";for(const[a,o,c]of[["12",0,-37],["3",38,1],["6",0,38],["9",-38,1]])t.fillText(a,e+o,e+c);return t.font='400 8px "PT Sans Narrow", sans-serif',t.fillStyle="#98a098",t.fillText("КВАРЦ",e,e+19),Ga(r)}function TA(){const[r,t]=ya(1024,512);t.scale(4,4);const e=t.createLinearGradient(0,0,0,40);e.addColorStop(0,"#e3e5e8"),e.addColorStop(.5,"#a9adb3"),e.addColorStop(1,"#7c8087"),t.fillStyle=e,t.fillRect(0,0,160,40),t.fillStyle="#131416",t.fillRect(3,3,154,34),t.fillStyle=e,t.font='700 25px "PT Sans Narrow", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("L A D A",80,21),t.fillStyle="#0c0d0e";for(const a of[10,60,105,150])t.beginPath(),t.arc(a,19.5,1.5,0,7),t.fill();t.fillStyle="#121315",t.fillRect(0,48,128,72),t.fillStyle="#c9ccd2",t.fill(new Path2D("M57 63q19 7 28 26l-28 4z")),t.fill(new Path2D("M36 91q7-3 9-21l5 2q-1 14-3 19h44q-3 8-12 10H44q-6-3-8-10z")),t.fillStyle="#c9b98f",t.fillRect(164,4,88,52),t.strokeStyle="#6e5a34",t.lineWidth=1.6,t.strokeRect(166,6,84,48);for(let a=0;a<3;a++){const o=171+a*27,c=t.createLinearGradient(o,11,o,49);c.addColorStop(0,"#c79a45"),c.addColorStop(1,"#8a5f28"),t.fillStyle=c,t.fillRect(o,10,22,40),t.fillStyle="#ecca7c",t.beginPath(),t.arc(o+11,22,7.4,0,7),t.fill(),t.fillStyle=["#5c2a22","#2c3a58","#4e3324"][a],t.fill(new Path2D(`M${o+2} 50q0-21 9-22q9 1 9 22z`)),t.fillStyle="#7c5135",t.beginPath(),t.ellipse(o+11,23,3.4,4.6,0,0,7),t.fill()}return Ga(r)}function AA(){const[r,t]=ya(256,256);t.fillStyle="#3c4046",t.fillRect(0,0,256,256);for(let e=0;e<256;e++)for(let a=0;a<256;a++){const o=Math.sin(a*1.15)*Math.sin(e*1.15)*.5+.5,c=(Math.sin((a+e)*.11)*.5+.5)*.22,u=(gn(a/2.4,e/2.4,91)-.5)*.14,f=62*(.72+o*.2+c+u);t.fillStyle=`rgb(${f|0},${f*1.04|0},${f*1.12|0})`,t.fillRect(a,e,1,1)}return Ga(r)}function RA(){const[r,t]=ya(256,384);t.scale(2,2),t.strokeStyle="#d8d4c8",t.lineWidth=1.4,t.beginPath(),t.moveTo(64,0),t.quadraticCurveTo(62,30,64,62),t.stroke();const e=t.createLinearGradient(0,60,0,190);return e.addColorStop(0,"#3f9a5c"),e.addColorStop(1,"#1f6238"),t.fillStyle=e,t.fill(new Path2D("M64 60q8 16 22 26q-6 2-9 1q9 16 25 28q-8 3-13 2q10 17 27 30q-17 7-42 7v20H54v-20q-25 0-42-7q17-13 27-30q-5 1-13-2q16-12 25-28q-3 1-9-1q14-10 22-26z")),t.fillStyle="rgba(255,255,255,.82)",t.font='700 17px "PT Sans Narrow", sans-serif',t.textAlign="center",t.fillText("ТАЙГА",64,140),Ga(r)}const f2=[[-.044,.938,.114,.052,-.5545],[.084,.938,.114,.052,-.5545],[-.628,.904,.094,.048,-.5605],[.641,.9,.094,.048,-.5605]],CA=(r,t,e)=>{let a=Gn(r,t-.862,e+.715,.735,.083,.135,.03);a=Ui(a,Gn(r+.2,t-.9,e+.655,.372,.096,.115,.028),.03),a=Ui(a,Gn(r-.45,t-.874,e+.66,.27,.067,.098,.02),.016),a=Ui(a,Gn(r+.65,t-.874,e+.66,.085,.067,.098,.02),.016),a=Ui(a,Gn(r-.45,t-.939,e+.585,.262,.008,.02,.008),.012),a=Pa(a,-Gn(r-.44,t-.75,e+.59,.262,.052,.15,.02),.012),a=Ui(a,Gn(r-.44,t-.71,e+.64,.27,.011,.1,.008),.01),a=Pa(a,-Gn(r-.387,t-.8755,e+.6,.189,.0565,.05,.004),.003);const o=t-.655,c=e+.575,u=o*.9689-c*.2474,d=o*.2474+c*.9689;a=Ui(a,Gn(r-.058,u,d,.106,.17,.058,.014),.014),a=Pa(a,-Gn(r-.058,u-.0316,d-.052,.0945,.0302,.03,.003),.003),a=Pa(a,-Gn(r-.058,u+.052,d-.052,.09,.022,.034,.006),.005);const f=t-.815,h=e+.478;a=Ui(a,Gn(r+.33,f*.9135-h*.4067,f*.4067+h*.9135,.05,.043,.115,.028),.02);const g=$t((-.54-e)/.066,0,1),m=Math.abs(r+.33)-(.2135-.01*g)+.014,x=Math.abs(t-.893)-(.071-.008*g)+.014,M=Math.sqrt(Math.max(m,0)**2+Math.max(x,0)**2)+Math.min(Math.max(m,x),0)-.014;a=Pa(a,-Math.max(M,-.612-e),.009),a=Pa(a,-Gn(r-.022,t-.888,e+.53,.129,.072,.026,.01),.006);for(const[y,E,_,S,A]of f2)a=Pa(a,-Gn(r-y,t-E,e-A+.03,_/2-.001,S/2-.001,.034,.003),.002);return a},DA=(r,t,e)=>{const a=Math.sqrt(r*r+t*t),o=a-Lf;let c=Math.sqrt(o*o+e*e*1.06)-.0138;if(c>.03&&a>Lf)return c;if(c<.02){const h=Math.atan2(t,Math.abs(r)),g=e<0?Math.min(1,-e/.007):0;c-=.001*Math.cos(h*38)*g+.0022*Math.exp(-(((h-.13)/.24)**2))}const u=Math.abs(r);let d=Ui(Zx(u,t,e,.03,.006,-.014,.176,-.012,-.001,.0245,.0185,.0105,.008),Zx(u,t,e,.026,-.022,-.014,.106,-.145,-.001,.0235,.018,.0105,.008),.034);d=Ui(d,Gn(r,t+.006,e+.012,.068,.039,.0165,.015),.022),d=Ui(d,c,.016);const f=(Math.sqrt((r/.0345)**2+(t/.02)**2)-1)*.02;return Pa(d,-Math.max(f,Math.abs(e-.0045)-.0035),.0018)},NA=(r,t,e)=>{let a=Gn(r+.79,t-.6,e+.15,.084,.335,.86,.012);a=Ui(a,Gn(r+.713,t-.922,e+.15,.031,.023,.85,.02),.02);const o=he(.842,.86,t)*he(.905,.89,t)*he(-.54,-.5,e)*he(.32,.28,e);return a-=(.0022+.0022*Math.cos(t*282.7))*o,a+=.0016*Math.exp(-(((t-.838)/.003)**2)),a=Ui(a,Gn(r+.659,t-.744,e-.04,.047,.031,.24,.026),.024),a=Pa(a,-Gn(r+.655,t-.838,e+.37,.026,.026,.057,.016),.008),a=Ui(a,Gn(r+.703,t-.44,e+.14,.014,.058,.42,.013),.013),a};class LA{scene=new Np;cam=new Pi(58,16/9,.04,8);u=dA();glass=new yA;radioFace;wheelSpin=new bn;hands;needles;clockHour;clockMin;wiperStalk;gearLever=new bn;handbrakeLever=new bn;wipers=[];litMats=[];radioMat;volKnob;charm=new bn;rosary;swing={x:0,z:0,vx:0,vz:0};lidGroup=new bn;tape=new bn;mirror=new bn;looking=[];lid={a:.0025,v:0};hop={a:0,v:0};nod={a:0,v:0};stick={x:0,z:0};cluster;clusterKey="";radioCtx;radioTex;radioTick=0;radioDue=0;constructor(t,e,a,o,c){const{scene:u,u:d}=this,f=vA();d.uGrain.value=gA(),d.uWC.value.copy($n),d.uWN.value.set(0,Math.sin($u),Math.cos($u));const h=La(d,f),g=La(d,TA());u.add(new te(vf(CA,[-.745,.47,-.87],[.745,1.012,-.36],.0078,(ht,dt,Tt,Qt,Gt,le,ce)=>{const jt=Tt<-.55&&ht>-.546&&ht<-.114&&dt>.818&&dt<.967,Le=Tt<-.566&&ht>.196&&ht<.578&&dt>.817&&dt<.934,Ue=jt?.0095:Le?.004:.0225,cn=Math.max(0,Gt)**3*.012*(.5+gn(ht*14,Tt*14,3)),ye=dt>.93?.004*gn(ht*5,Tt*9,8):0;ce[0]=Ue*.7+cn+ye,ce[1]=Ue*.7+cn*.97+ye,ce[2]=Ue*.74+cn*.9+ye,ce[3]=jt?.74:.54+cn*12,ce[4]=0,ce[5]=jt||Le?.16:.46}),h));const m=new be;this.trim(m,g,h),this.shell(m,h,e),this.tunnel(m,h),u.add(new te(m.build(!0),h)),this.bonnet(pA(a,t.snow,o,c)),this.cluster=SA();const x=ar.z,M=new be().mat(.5);M.quad([sn.x0,sn.y0,x+.008],[sn.x1,sn.y0,x+.008],[sn.x1,sn.y1,x],[sn.x0,sn.y1,x],[1,.8,.52],{uv:{u0:0,v0:0,u1:1,v1:1},emit:1}),u.add(new te(M.build(!0),this.lit(this.cluster.tex,.66)));const y=new be;for(const ht of Object.values(Xn)){const dt=ht.r<.03,Tt=ht.y+(dt?.008:0),Qt=ht.r+(dt?2e-4:6e-4);y.at(ht.x,Tt,Zl(Tt)+3e-4,0,ar.lean).mat(.3,0,.05,.9),y.lathe([[Qt+.0064,0],[Qt+.0064,.0068],[Qt+.0056,.0078],[Qt+.0044,.0074],[Qt,2e-4]],dt?40:64,Bt(1644827))}const E=new be().mat(.78);for(const ht of Object.values(Xn)){const dt=ht.y+(ht.r<.03?.008:0),Tt=ht.r+.0018;E.at(ht.x,dt,Zl(dt)+5e-4,0,ar.lean).lathe([[Tt+4e-4,0],[Tt+4e-4,.0036],[Tt-.0012,.0032],[Tt-.0012,0]],ht.r<.03?40:64,Ua)}E.home(),this.scene.add(new te(E.build(!0),h)),y.at(-.33,nr+.0022,Zl(nr)+.003,0,ar.lean).mat(.34,0,.05).frame(0,0,0,.0225,.102,.0022,.006,.002,Bt(1644827)),u.add(new te(y.build(!0),h));const _=(ht,dt)=>{const Tt=ht.r*.83,Qt=dt?.001:.0014,Gt=new be().mat(.4);Gt.quad([-Qt,0,0],[Qt,0,0],[Qt*.3,Tt,0],[-Qt*.3,Tt,0],[1,.86,.62],{emit:1}),dt||Gt.quad([-Qt*2.1,-ht.r*.24,0],[Qt*2.1,-ht.r*.24,0],[Qt*1.2,0,0],[-Qt*1.2,0,0],[.08,.08,.08],{emit:.6});const le=new be().mat(.3,0,0,.9),ce=dt?.0042:.0076;le.lathe([[ce,-.001],[ce,.0022],[ce*.82,.0038],[ce*.4,.0044],[0,.0045]],24,Ln);const jt=new bn;jt.add(new te(Gt.build(!0),this.lit(f,.9)),new te(le.build(!0),h));const Le=ht.y-(dt?ht.r*.42-.008:0);return jt.position.set(ht.x,Le,Zl(Le)+.0032),jt.rotation.x=ar.lean,u.add(jt),jt};this.needles={tacho:_(Xn.tacho,!1),speed:_(Xn.speed,!1),econ:_(Xn.econ,!0),heat:_(Xn.heat,!0),fuel:_(Xn.fuel,!0),volt:_(Xn.volt,!0)};const S=new be().mat(.07);S.quad([-.54,.824,-.572],[-.12,.824,-.572],[-.12,.96,-.59],[-.54,.96,-.59],[0,0,0]);const A=new te(S.build(!0),La(d,f,{transparent:!0,depthWrite:!1,blending:_f}));A.renderOrder=1,u.add(A);const N=new bn;N.position.set(.058,.766,-.5425),N.rotation.x=b0;const C=.0245,D=new be().mat(.2,.95);D.lathe([[C+.0045,-.004],[C+.0045,.004],[C+.003,.0062],[C+8e-4,.0056],[C,.002]],40,ia),N.add(new te(D.build(!0),h));const w=new be().mat(.5);w.quad([-C,-C,.0015],[C,-C,.0015],[C,C,.0015],[-C,C,.0015],[1,.84,.6],{uv:{u0:0,v0:0,u1:1,v1:1},emit:1}),N.add(new te(w.build(!0),this.lit(wA(),.5)));const b=(ht,dt)=>{const Tt=new be().mat(.4).quad([-dt,-.003,0],[dt,-.003,0],[dt*.5,ht,0],[-dt*.5,ht,0],[1,.97,.86],{emit:1}),Qt=new te(Tt.build(!0),this.lit(f,.6));return Qt.position.z=.003,N.add(Qt),Qt};this.clockHour=b(C*.52,.0012),this.clockMin=b(C*.78,8e-4),u.add(N);const[R,P]=ya(960,288);this.radioCtx=P,P.scale(4,4),this.radioTex=Ga(R);const z=new bn;z.position.copy($x),z.rotation.x=b0;const F=new be;F.mat(.45,0,.1).rbox(0,0,-.014,.1885,.0595,.024,.004,na),F.mat(.3,.9).frame(0,0,-5e-4,.1885,.0595,.0022,.004,.003,Bt(7172213));for(let ht=0;ht<5;ht++)F.mat(.42).rbox(-.0495+ht*.0292,-.0213,.001,.0265,.0092,.0062,.0014,Bt(2303015));z.add(new te(F.build(!0),h));const X=new be().mat(.12);X.quad([-.0915,-.0275,5e-4],[.0915,-.0275,5e-4],[.0915,.0275,5e-4],[-.0915,.0275,5e-4],[1,1,1],{uv:{u0:0,v0:0,u1:1,v1:1},emit:1}),this.radioMat=La(d,this.radioTex),this.radioFace=new te(X.build(!0),this.radioMat),z.add(this.radioFace);const V=new be;V.mat(.4).lathe([[.0128,0],[.0128,.011],[.0118,.0132],[.0098,.0136]],28,Bt(1776671)),V.mat(.25,.9).lathe([[.0098,.0136],[.0092,.0142],[0,.0142]],28,Bt(10132898)),V.mat(.4).rbox(0,.0065,.0145,.0014,.005,.001,4e-4,[.5,1,.8],{emit:.7}),this.volKnob=new te(V.build(!0),h),this.volKnob.position.set(-.0755,.0055,.001),z.add(this.volKnob),u.add(z);const it=new bn;it.position.copy($n),it.rotation.x=-$u,it.add(this.wheelSpin),this.wheelSpin.add(new te(vf(DA,[-.206,-.206,-.052],[.206,.206,.024],.0032,(ht,dt,Tt,Qt,Gt,le,ce)=>{const jt=Math.hypot(ht,dt),Le=jt>.165,Ue=Le&&Math.abs(Tt)<.0012&&jt>Lf+.011,cn=Math.abs(jt-.1595)<.002,ye=cn?.004:Ue?.012:.0205+.004*gn(ht*60,dt*60,5);ce[0]=ye,ce[1]=ye*1.01,ce[2]=ye*1.05;const wn=Math.exp(-(((Math.atan2(dt,Math.abs(ht))-.42)/.5)**2));ce[3]=cn?.9:Le?.52-(.1+.1*wn)*Math.max(0,le):.6,ce[4]=0,ce[5]=Le?.3-.16*wn:.4},.55),h));const $=new be().mat(.5,0,.1).lathe([[.0196,6e-4],[.0196,.0044],[.0188,.005],[0,.005]],40,na);$.mat(.22,.95).lathe([[.02,.004],[.02,.0052],[.0192,.0058],[.0184,.0052],[.0184,.0046]],40,ia);const G=new te($.build(!0),h);G.scale.x=1.72,this.wheelSpin.add(G);const k=La(d,mA(),{cut:!0});k.fragmentShader=k.fragmentShader.replace("float rough = vS.x, ao = min(vS.w, 1.);","float rough = 0.3, ao = 1.;");const Q=new te(new Hr(.069,.0431),k);Q.position.set(0,0,.0062),this.wheelSpin.add(Q),u.add(it);const et=(ht,dt,Tt,Qt)=>ht.mat(.42,0,.08).loft([{p:[0,0,0],rx:.0045,ry:.0045},{p:[dt*.55,Tt*.5,Qt*.5],rx:.0048,ry:.0045},{p:[dt*.72,Tt*.7,Qt*.7],rx:.0085,ry:.0062},{p:[dt*.96,Tt,Qt],rx:.0088,ry:.0062},{p:[dt,Tt,Qt],rx:.0055,ry:.004}],[0,1,0],14,Ln),st=new be;st.at($n.x-.04,$n.y-.012,$n.z-.075),et(st,-.142,.026,.018),st.at($n.x-.04,$n.y-.026,$n.z-.09),et(st,-.13,.012,.016),u.add(new te(st.build(!0),h));const I=new be;et(I,.142,.026,.02),this.wiperStalk=new te(I.build(!0),h),this.wiperStalk.position.set($n.x+.04,$n.y-.012,$n.z-.075),u.add(this.wiperStalk);const W=La(d,t.hand,{skin:t.handN,transparent:!0,depthWrite:!1});W.fragmentShader=W.fragmentShader.replace("if (t.a < .02) discard;",`t.a *= 1. - smoothstep(.014, .030, dot(vO.xy - vec2(-.0146, -.0598), vec2(-.739, -.673)));
          if (t.a < .02) discard;`),this.hands=new tA(W,h,$n,Lf,$u,$x,tf),u.add(this.hands.group);const lt=new bn;lt.position.set(-.06,1.296,-.408),lt.rotation.y=-.24;const j=new be;for(let ht=0;ht<10;ht++){const dt=ht/9,Tt=Math.sin(dt*Math.PI)*.028,Qt=-.012-Math.sin(dt*Math.PI*.5)*.086+dt*dt*.028,Gt=(dt-.5)*.002;j.mat(.32,0,.1).ball(Tt-.026,Qt,Gt,.0034,.0034,.0034,10,Bt(9067572)),j.ball(-Tt+.026,Qt,Gt,.0034,.0034,.0034,10,Bt(9067572))}j.mat(.3,0,.05).rbox(0,-.123,0,.0032,.019,.002,8e-4,Bt(13214285)),j.rbox(0,-.123,0,.011,.0032,.002,8e-4,Bt(13214285)),lt.add(new te(j.build(!0),h)),this.rosary=lt,this.scene.add(lt),this.charm.position.set(-.04,1.3,-.412),this.charm.rotation.order="YXZ";const ft=new be().mat(.8);ft.quad([-.0215,-.13,0],[.0215,-.13,0],[.0215,0,0],[-.0215,0,0],[1,1,1],{uv:{u0:0,v0:0,u1:1,v1:1}}),this.charm.add(new te(ft.build(!0),La(d,RA(),{cut:!0}))),u.add(this.charm);const yt=new He().makeBasis(new tt(1,0,0),Or.up,Or.inner);for(const[ht,dt]of Ho){const Tt=new bn;Tt.quaternion.setFromRotationMatrix(yt),Tt.position.copy(Or.base).addScaledVector(Or.up,dt).addScaledVector(Or.inner,-.016),Tt.position.x+=ht;const Qt=new bn,Gt=new be,le=(ri[0]+ri[1])/2;Gt.mat(.45,.2,0,2).lathe([[.011,-.012],[.011,.004],[.007,.008],[0,.009]],18,na),Gt.loft([{p:[0,0,0],rx:.0052,ry:.0045},{p:[le*.45,.004,-.004],rx:.0048,ry:.003},{p:[le,.0055,-.0045],rx:.003,ry:.0018}],[0,1,0],10,na),Gt.mat(.5,.3,0,2).rbox(le,.0025,-.0015,(ri[1]-ri[0])*.62,.0042,.0055,.0016,na),Gt.rbox(le,.0012,.001,ri[1]-ri[0],.0036,.003,.0012,Bt(2303015)),Gt.mat(.8,0,0,2).rbox(le,0,.005,ri[1]-ri[0],.0032,.0062,.0012,Ln),Qt.add(new te(Gt.build(!0),h)),Tt.add(Qt),u.add(Tt),this.wipers.push(Qt)}}lit(t,e){const a=La(this.u,t);return a.uniforms.uLit.value=0,this.litMats.push({m:a,k:e}),a}trim(t,e,a){for(const[g,m,x,M,y]of f2){t.home().mat(.24,.92).frame(g,m,y+.001,x,M,.0036,.007,.0042,Bt(11843773)),t.mat(.5,0,0,.5);for(let E=0;E<5;E++)t.at(g,m+((E+.5)/5-.5)*(M-.007),y-.011,0,-.4).rbox(0,0,0,x-.0075,.0021,.016,9e-4,na);t.mat(.6,0,0,.22);for(let E=-3;E<=3;E++)t.at(g+E*(x-.01)/7,m,y-.028,.1).rbox(0,0,0,.0015,M-.006,.015,6e-4,na);t.home().mat(.45,0,.1,.9).rbox(g,m,y-.0015,.0095,.012,.012,.0028,jl)}const o=new be().mat(.5);o.quad([-.103,.8205,-.5552],[.147,.8205,-.5552],[.147,.905,-.5552],[-.103,.905,-.5552],[1,.78,.5],{uv:{u0:0,v0:0,u1:1,v1:1},emit:.4}),this.scene.add(new te(o.build(!0),this.lit(bA(),.35))),t.mat(.4,0,.1).rbox(-.0765,.862,-.552,.02,.036,.012,.004,na);for(const[g,m]of[[.8838,.093],[.861,.047],[.8398,.069]])t.mat(.5,0,0).rbox(m,g,-.553,.004,.0035,.01,.001,Ln),t.mat(.36,0,.06).rbox(m,g,-.5455,.0145,.0105,.009,.0032,jl);const c=new be().mat(.6);for(const g of[-.628,.641])c.quad([g-.047,.817,-.5612],[g+.047,.817,-.5612],[g+.047,.867,-.5612],[g-.047,.867,-.5612],[1,1,1],{uv:{u0:0,v0:0,u1:1,v1:1}});this.scene.add(new te(c.build(!0),La(this.u,EA())));const u=new be;u.mat(.52,0,.42,.9).rbox(0,.056,0,.381,.111,.009,.0036,jl,{seg:3});const d=new be().mat(.28,.6);d.quad([.068,.0685,.0056],[.165,.0685,.0056],[.165,.087,.0056],[.068,.087,.0056],[1,1,1],{uv:{u0:.4/256,v0:88.4/128,u1:159.6/256,v1:127.6/128}}),d.mat(.5).quad([-.165,.055,.0056],[-.055,.055,.0056],[-.055,.099,.0056],[-.165,.099,.0056],[1,1,1],{uv:{u0:164/256,v0:72/128,u1:252/256,v1:124/128}}),this.lidGroup.position.copy(Pr),this.lidGroup.add(new te(u.build(!0),a),new te(d.build(!0),e)),t.home().mat(.9,0,0,.35).rbox(.34,.835,-.6,.2,.012,.06,.004,Bt(9077876)),t.mat(.5,.4,0,.4).cyl([.44,.842,-.6],[.52,.842,-.59],.014,.014,12,Bt(6957602)),t.at(Pr.x-.005,.8975,-.5549).mat(.22,.9).lathe([[.0135,0],[.0135,.003],[.0115,.0046],[0,.0054]],30,ia).home();for(const g of[sn.x0+.003,sn.x1-.003])t.at(g,sn.y1-.005,Zl(sn.y1)+.0035,0,ar.lean,0).mat(.25,.9).lathe([[.0032,0],[.0032,.0012],[0,.0018]],16,ia).home();t.at($n.x+.052,$n.y-.054,$n.z-.104,0,-Math.PI/2+.28).mat(.25,.9).lathe([[.012,0],[.0135,.004],[.0085,.011]],24,ia),t.mat(.4,.2).rbox(.001,-.028,-.001,.0075,.0145,.0016,.002,Bt(9377810)),t.rbox(.001,-.0275,-.0035,.0068,.0036,.0012,.0016,Bt(2829876)),t.mat(.45,0,.1).rbox(.001,-.051,-.005,.017,.0245,.005,.004,Bt(1977926)).home(),t.at($n.x+.104,$n.y-.076,$n.z-.055,0,-Math.PI/2).mat(.3,0,.05).lathe([[.013,0],[.013,.006],[.01,.009]],24,Bt(2303016)),t.lathe([[.009,.006],[.0095,.01],[0,.011]],24,Bt(12724766),.8).home(),t.at(0,0,0).mat(.75,0,0,.4).rbox(-.33,.9625,-.5733,.432,.0024,.0022,.001,Ua).rbox(-.33,.8235,-.5867,.432,.0024,.0022,.001,Ua);const f=new be;f.mat(.35,0,0,.7).rbox(0,.0085,0,.108,.017,.07,.003,Bt(2896701)),f.mat(.6).rbox(0,.0172,0,.08,6e-4,.026,2e-4,Bt(7301724)),this.tape.position.set(.36,.7225,-.6),this.tape.rotation.y=.35,this.tape.add(new te(f.build(!0),a)),this.scene.add(this.tape);const h=(g,m,x)=>{t.at(g,.766,-.542,0,b0).mat(.42,0,.1).lathe([[m+.003,-.002],[m+.003,.002],[m,.003],[m,.013],[m-.0015,.015],[0,.0152]],26,Ln),x&&t.mat(.25,.9).lathe([[m-.003,.0153],[m-.004,.0162],[0,.0162]],26,ia),t.home()};h(.004,.0095,!1),h(.114,.0112,!0);for(const g of[-.3,.28])t.mat(.9,0,0,.2).rbox(g,.9445,-.772,.4,.0025,.017,.001,Ln);t.mat(.95,0,0,.1).quad([-.75,.3,-.72],[.75,.3,-.72],[.75,.86,-.72],[-.75,.86,-.72],[.004,.004,.004])}shell(t,e,a){const o=vf(NA,[-.775,.33,-.92],[-.615,.955,.62],.008,(_,S,A,N,C,D,w)=>{const b=S>.838&&S<.901&&A>-.5&&A<.28,R=S<.498,P=gn(A*9,S*9,41),z=(R?.02:b?.0265:.0205)*(.8+P*.4);w[0]=z,w[1]=z*(R?.98:1),w[2]=z*(R?.94:1.04),w[3]=R?.96:b?.38+P*.08:S>.88?.46:.56,w[4]=0,w[5]=R?.75:b?.2:.45},.6),c=new te(o,e),u=new te(o,e);u.scale.x=-1,this.scene.add(c,u);for(const _ of[-1,1]){t.home().mat(.24,.92).rbox(_*.7055,.8365,-.06,.0045,.0065,1.2,.002,ia),t.mat(.95,0,0,.7).cyl([_*.6905,.94,-.84],[_*.6885,.939,.6],.0058,.0058,10,Ua),t.at(_*.698,0,.38).mat(.25,.9).lathe([[.0095,.0452],[.0095,.0482],[0,.049]],20,ia),t.mat(.3,.7).lathe([[.0056,.0454],[.0056,.0525],[0,.0535]],16,Ln),t.home(),t.mat(.55,0,.1).rbox(_*.654,.838,-.363,.015,.032,.03,.003,jl),t.mat(.3,.9).cyl([_*.684,.838,-.405],[_*.668,.838,-.405],.007,.007,12,Ln),t.at(_*.6995,.652,-.19,-_*Math.PI*.5).mat(.28,.9).lathe([[.0207,0],[.0207,.0038],[.0168,.011],[0,.0122]],24,ia).home(),t.mat(.26,.9).loft([{p:[_*.688,.652,-.19],rx:.0062,ry:.004},{p:[_*.683,.694,-.132],rx:.0055,ry:.004}],[0,1,0],10,ia),t.mat(.4,0,.1).cyl([_*.686,.694,-.132],[_*.652,.694,-.132],.0092,.0108,16,Ln),t.mat(.62,0,.36,.95).loft([{p:[_*.672,.86,-.87],rx:.036,ry:.03},{p:[_*.618,1.15,-.628],rx:.032,ry:.026},{p:[_*.572,1.4,-.398],rx:.034,ry:.028}],[1,0,0],20,na),t.mat(.75).loft([{p:[_*.64,.92,-.815],rx:.0085,ry:.0085},{p:[_*.545,1.378,-.412],rx:.0085,ry:.0085}],[1,0,0],12,Ua),t.mat(.62,0,.36).loft([{p:[_*.578,1.395,-.42],rx:.036,ry:.024},{p:[_*.594,1.405,.8],rx:.036,ry:.024}],[1,0,0],16,na),t.loft([{p:[_*.725,.9,.4],rx:.03,ry:.055},{p:[_*.605,1.41,.33],rx:.03,ry:.05}],[1,0,0],16,na),t.mat(.5,0,.3).loft([{p:[_*.598,1.372,-.2],rx:.009,ry:.007},{p:[_*.578,1.352,-.17],rx:.009,ry:.007},{p:[_*.578,1.352,-.05],rx:.009,ry:.007},{p:[_*.598,1.372,-.02],rx:.009,ry:.007}],[0,0,1],10,jl);const S=new bn;S.position.set(_*.83,.992,-.615),S.rotation.y=_<0?.14:-.36;const A=new be;A.mat(.42,0,.25,2).rbox(0,0,-.014,.152,.094,.046,.021,Ln,{seg:4}),A.mat(.7,0,0,2).frame(0,0,.0108,.138,.08,.0055,.005,.014,Ua);const N=Math.floor(_)+7;for(let w=0;w<22;w++){const b=En(w,N,61),R=En(w,N,62),P=Zt(-.062,.062,w/21)+(R-.5)*.012,z=.0405+b*.013,F=.0075+R*.0105;A.mat(.86,0,.5,2).ball(P,z,-.012+(b-.5)*.006,F*(.8+b),F*.62,F*(.9+R*.4),9,E0),R>.72&&A.ball(P*.86,.0405-b*.008,-.0065,F*.4,F*.3,F*.42,7,E0)}for(let w=0;w<26;w++){const b=En(w,N,63),R=En(w,N,64),P=En(w,N,65);A.mat(.7,0,0,2).ball(Zt(-.056,.056,b),Zt(-.026,.032,R),.0088,9e-4+P*.0022,9e-4+b*.0022,8e-4,7,P>.55?E0:Bt(7173248))}S.add(new te(A.build(!0),e));const C=new be().mat(.06);C.quad([-.0645,-.0355,.0098],[.0645,-.0355,.0098],[.0645,.0355,.0098],[-.0645,.0355,.0098],[1,1,1],{uv:{u0:0,v0:0,u1:1,v1:1}});const D=Qx(this.u,a,!0);D.uniforms.uFlip.value=_>0?1:0,this.looking.push(D),S.add(new te(C.build(!0),D)),this.scene.add(S),t.mat(.42,0,.22,2).loft([{p:[_*.7,.935,-.66],rx:.024,ry:.02},{p:[_*.745,.958,-.642],rx:.016,ry:.014},{p:[_*.79,.985,-.63],rx:.013,ry:.011}],[0,0,1],14,Ln)}t.mat(.62,0,.36,.95).loft([{p:[-.6,1.376,-.412],rx:.013,ry:.011},{p:[.6,1.376,-.412],rx:.013,ry:.011}],[0,1,0],14,Ua);const d=new be().mat(.96,0,.55,.9),f=9,h=14,g=(_,S)=>{const A=Zt(-.412,.9,S/f),N=Zt(-.63,.63,_/h);return[N,1.4+.085*Math.sin(S/f*Math.PI*.92)-.028*(N/.63)**2,A]},m=d.p.length/3;for(let _=0;_<=f;_++)for(let S=0;S<=h;S++){const A=g(S,_),N=g(Math.min(h,S+1),_),C=g(S,Math.min(f,_+1)),D=[(N[2]-A[2])*(C[1]-A[1])-(N[1]-A[1])*(C[2]-A[2]),(N[0]-A[0])*(C[2]-A[2])-(N[2]-A[2])*(C[0]-A[0]),(N[1]-A[1])*(C[0]-A[0])-(N[0]-A[0])*(C[1]-A[1])];d.vert(A,[-D[0],-D[1],-D[2]],e_,S/h,_/f,0)}for(let _=0;_<f;_++)for(let S=0;S<h;S++){const A=m+_*(h+1)+S;d.i.push(A,A+h+1,A+1,A+1,A+h+1,A+h+2)}d.mat(.95,0,.4,.95).quad([-.63,1.372,-.412],[.63,1.372,-.412],[.63,1.402,-.412],[-.63,1.402,-.412],Bt(2763569)),this.scene.add(new te(d.build(!0),e));for(const[_,S]of[[-.33,.1],[.34,-.08]])t.at(_,1.4,-.34,S).mat(.68,0,.4,.95).rbox(0,0,0,.4,.008,.165,.003,Bt(2500396)),t.mat(.5,.6).cyl([.2,-.002,.05],[.2,.006,.05],.0045,.0045,10,ia),t.home();t.mat(.75).cyl([-.56,1.36,-.421],[.56,1.36,-.421],.0085,.0085,12,Ua),t.cyl([-.65,.928,-.804],[.65,.928,-.804],.0095,.0095,12,Ua),t.mat(.95,0,.5,.8).quad([.64,1.412,-.42],[-.64,1.412,-.42],[-.64,1.425,.9],[.64,1.425,.9],e_);for(const _ of[-.3,.3])t.mat(.7,0,.35).rbox(_,1.382,-.305,.4,.02,.15,.0095,Bt(6117970),{seg:3});const x=this.mirror;x.position.set(-.045,1.324,-.415),x.rotation.set(.08,-.24,0,"YXZ");const M=new be;M.mat(.42,0,.16).rbox(0,0,-.0145,.228,.068,.027,.0132,Ln,{seg:4}),M.mat(.36,0,.05).frame(0,0,4e-4,.2145,.0575,.0048,.0042,.0088,Ln),M.mat(.4,0,.1).rbox(0,-.0365,-.012,.024,.012,.012,.004,Ln),M.loft([{p:[0,.012,-.022],rx:.0075,ry:.0075},{p:[.003,.046,-.025],rx:.0062,ry:.0062},{p:[.008,.08,-.03],rx:.012,ry:.0095}],[1,0,0],14,Ln),M.ball(0,.012,-.022,.0105,.0105,.0105,14,Ln),x.add(new te(M.build(!0),e));const y=new be().mat(.06);y.quad([-.1026,-.0242,0],[.1026,-.0242,0],[.1026,.0242,0],[-.1026,.0242,0],[1,1,1],{uv:{u0:0,v0:0,u1:1,v1:1}});const E=Qx(this.u,a,!1);this.looking.push(E),x.add(new te(y.build(!0),E)),this.scene.add(x)}tunnel(t,e){t.home().mat(.6,0,.42,.8).rbox(.058,.468,-.24,.22,.09,.5,.022,na,{seg:3});const{x:a,y:o,z:c}=t_,u=[[.056,-.012]];for(let E=0;E<6;E++){const _=.052-E*.0068;u.push([_,E*.0095],[_+.0018,E*.0095+.0045],[_-.004,E*.0095+.0085])}t.at(a,o,c,0,-Math.PI/2).mat(.66,0,.1).lathe(u,34,Ua).home();for(let E=0;E<4;E++)t.mat(.42,0,.1).rbox(-.005+E*.042,.516,-.19,.034,.016,.044,.004,Ln),t.rbox(-.005+E*.042,.5245,-.19,.0105,.003,.006,.001,[1.5,.72,.22],{emit:1});t.mat(.8,0,.5,.35).rbox(0,.27,-.2,1.56,.05,1.5,.01,Ln),t.mat(.95,0,0,.2).rbox(0,.5,-.8,1.56,.6,.06,.01,Ln);const d=Bt(3489871);for(const E of[-1,1]){const _=-.33+E*.125;t.mat(.92,0,.8,.85).loft([{p:[_-E*.02,.56,.5],rx:.098,ry:.088},{p:[_,.575,.28],rx:.09,ry:.082},{p:[_+E*.012,.585,.08],rx:.077,ry:.073},{p:[_+E*.02,.58,-.05],rx:.07,ry:.068},{p:[_+E*.022,.545,-.14],rx:.066,ry:.066},{p:[_+E*.02,.46,-.22],rx:.062,ry:.06},{p:[_+E*.012,.34,-.34],rx:.06,ry:.054},{p:[_,.26,-.43],rx:.058,ry:.05}],[1,0,0],26,d)}const f=La(this.u,AA()),h=new be;for(const E of[-.33,.43])h.at(E,.42,-.02).mat(.9,0,.75,.8).rbox(0,.03,0,.455,.085,.5,.05,[1,1,1],{seg:4}),h.at(E,.42,.28).mat(.9,0,.75,.8).rbox(0,.34,0,.455,.32,.1,.05,[1,1,1],{seg:4}),h.mat(.62,0,.4,.9).rbox(E,.82,.34,.14,.1,.055,.03,Bt(2763824)),h.mat(.45,.1,.2,.9).rbox(E,.42,-.22,.46,.11,.06,.03,Bt(2303274));this.scene.add(new te(h.build(!0),f)),this.gearLever.position.copy(t_);const g=new be,m=tf.x-a,x=tf.y-o,M=tf.z-c;g.mat(.3,.6).cyl([0,.03,0],[m,x-.016,M],.0064,.0054,14,Bt(5527130)),g.mat(.34,0,.06).ball(m,x,M,.0215,.0245,.0215,26,Ln),this.gearLever.add(new te(g.build(!0),e)),this.scene.add(this.gearLever),this.handbrakeLever.position.set(.058,.485,.04);const y=new be;y.mat(.5,0,.3).loft([{p:[0,0,0],rx:.01,ry:.01},{p:[0,.024,-.07],rx:.0125,ry:.013},{p:[0,.045,-.15],rx:.0135,ry:.014}],[1,0,0],16,Ln),y.mat(.25,.9).cyl([0,.045,-.15],[0,.048,-.166],.0058,.0055,12,ia),this.handbrakeLever.add(new te(y.build(!0),e)),this.scene.add(this.handbrakeLever)}bonnet(t){const o=(h,g)=>{const m=$t((-g-.9)/1.18,0,1),x=Math.abs(h),M=he(.33,.27,x)*.015,y=-he(.004,0,Math.abs(x-.665))*.006,E=x>.68?-.085*((x-.68)/.15)**2:0,_=m>.94?((m-.94)/.06)**2*.03:0,S=g>-.9?(g+.9)*.12:0,A=g>-.95?gn(h*9,g*12,6)*.022*he(-.95,-.88,g):0;return .884-.068*Math.pow(m,1.35)-.03*(h/.68)**2+M+y+E-_+S+A},c=[],u=[],d=[];for(let h=0;h<=48;h++)for(let g=0;g<=80;g++){const m=-.83+1.66*g/80,x=-.835-1.245*h/48;c.push(m,o(m,x),x);const M=.007;u.push((o(m-M,x)-o(m+M,x))/(2*M),1,(o(m,x-M)-o(m,x+M))/(2*M))}for(let h=0;h<48;h++)for(let g=0;g<80;g++){const m=h*81+g;d.push(m,m+1,m+80+1,m+1,m+80+2,m+80+1)}const f=new Yn;f.setAttribute("position",new Ne(c,3)),f.setAttribute("normal",new Ne(u,3)),f.setIndex(d),this.scene.add(new te(f,t))}updateCluster(t){const e=Math.floor(t.odo/100),a=t.lit>.5,o=t.lit>.3&&t.rpm<500,c=[[a,"#35d163","M-6 -3h5M-6 0h5M-6 3h5M1 -5q7 5 0 10z"],[a&&!t.starting,"#2f86ff","M-7 -3h6M-7 0h6M-7 3h6M1 -5q8 5 0 10z"],[t.starting,"#ffa21f","M0 -5v10M-5 -5q3 5 0 10M5 -5q-3 5 0 10"],[o,"#ff2f1f","M-7 1h3l2 -3h5l4 -2M-4 1v3h7l3 -5"],[t.hand||o,"#ff2619","M0 -3v4M0 3v1M-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"]],u=a&&t.fuel<.18,d=`${e}|${c.map(A=>+A[0]).join("")}|${u}`;if(d===this.clusterKey)return;this.clusterKey=d;const{base:f,ctx:h,tex:g}=this.cluster,m=sn.px,x=A=>(A-sn.x0)*m,M=A=>(sn.y1-A)*m;h.setTransform(1,0,0,1,0,0),h.drawImage(f,0,0),h.setTransform(ir,0,0,ir,0,0);const y=x(-.33);c.forEach(([A,N,C],D)=>{const w=24+D*33;h.fillStyle=A?N:"#0b0b0c",h.beginPath(),h.roundRect(y-14,w,28,21,2),h.fill(),h.save(),h.translate(y,w+10.5),h.strokeStyle=A?"rgba(0,0,0,.75)":"#1f2123",h.lineWidth=1.5,h.stroke(new Path2D(C)),h.restore()});const E=x(Xn.speed.x),_=M(Xn.speed.y),S=(A,N,C)=>{const w=A.length*8.6;h.fillStyle="#030303",h.fillRect(E-w/2-1.5,_+N-7,w+3,14),h.font='700 11.5px "PT Sans Narrow", monospace',h.textAlign="center",h.textBaseline="middle",[...A].forEach((b,R)=>{const P=E-w/2+(R+.5)*8.6,z=C&&R===A.length-1,F=h.createLinearGradient(0,_+N-6.2,0,_+N+6.2);F.addColorStop(0,z?"#5d605a":"#060606"),F.addColorStop(.45,z?"#c3c8be":"#1b1c1d"),F.addColorStop(1,z?"#4d504a":"#040404"),h.fillStyle=F,h.fillRect(P-8.6/2+.5,_+N-6.2,8.6-1,12.4),h.fillStyle=z?"#111":"#c6ccc0",h.fillText(b,P,_+N+.6)})};S(String(e%1e4).padStart(4,"0"),-21,!0),S(String(86599+Math.floor(e/10)).padStart(6,"0"),23,!1),u&&(h.fillStyle="#ff9a26",h.beginPath(),h.arc(x(Xn.fuel.x)+12,M(Xn.fuel.y+.008)+12,3.6,0,Math.PI*2),h.fill()),g.needsUpdate=!0}setRadio(t,e,a=.016){if(this.volKnob.rotation.z=2.2-t.volume*4.4,this.radioTick+=a,this.radioMat.uniforms.uLit.value=t.on?.75:.02,this.radioDue-=a,this.radioDue>0)return;this.radioDue=.06;const o=this.radioCtx;if(o.fillStyle="#0d0e10",o.fillRect(0,0,240,72),o.fillStyle="#120a03",o.beginPath(),o.roundRect(44,6,190,40,3),o.fill(),t.on&&t.loaded){o.fillStyle="#ffb444",o.font='700 13px "PT Sans Narrow", sans-serif',o.textAlign="left",o.textBaseline="middle",o.fillText(t.label,50,15);const c=this.trackDuration||1,u=Math.min(1,e/c);o.fillStyle="#3a2208",o.fillRect(50,21.5,112,1.6),o.fillStyle="#ffb444",o.fillRect(50,21.5,112*u,1.6),o.fillStyle="#e09a3c",o.font='400 9.5px "PT Sans Narrow", sans-serif',o.textAlign="right",o.fillText(`${Jx(e)} / ${Jx(c)}`,162,15.5),o.textAlign="left",o.save(),o.beginPath(),o.rect(50,27,112,18),o.clip(),o.fillStyle="#ffd7a0",o.font='400 13px "PT Sans Narrow", sans-serif';const d=o.measureText(t.sub).width;if(d>108){const f=d+30,h=this.radioTick*26%f;o.fillText(t.sub,50-h,36),o.fillText(t.sub,50-h+f,36)}else o.fillText(t.sub,50,36);o.restore()}else o.fillStyle=t.loaded?"#c98a3a":"#8a6a3a",o.font='700 14px "PT Sans Narrow", sans-serif',o.textAlign="center",o.textBaseline="middle",o.fillText(t.loaded?"ПАУЗА":"НЕТ ТРЕКОВ",139,26);for(let c=0;c<8;c++){const u=t.on&&t.loaded?Math.max(1,Math.round(t.bins[c]/255*8)):0;for(let d=0;d<8;d++)o.fillStyle=d<u?d>5?"#ffe0a0":"#ff8c1f":"#1a0f04",o.fillRect(168+c*7.6,44-d*2.2,6,1.5)}o.font='700 8.5px "PT Sans Narrow", sans-serif',o.textAlign="center",o.textBaseline="middle",["ВКЛ","◀◀","▶▶","ПЕРЕМ","ТРЕКИ"].forEach((c,u)=>{o.fillStyle=t.on?u===3&&this.shuffled?"#ffbe5c":"#ffab4d":"#3a2c1c",o.fillText(c,55+u*38.3,64)}),this.radioTex.needsUpdate=!0}trackDuration=0;shuffled=!1;rattle(t,e){const{lid:a,hop:o,nod:c}=this,u=Math.max(1,Math.ceil(t/.004)),d=t/u;for(let x=0;x<u;x++)a.v+=(-1800*a.a-9*a.v+e.bump*5.2)*d,a.a+=a.v*d,a.a<-.004?(a.a=-.004,a.v=Math.abs(a.v)*.45):a.a>.017&&(a.a=.017,a.v=-Math.abs(a.v)*.3),o.v+=(e.bump*1.5-9.8)*d,o.a+=o.v*d,o.a<0&&(o.a=0,o.v=o.v<-.25?-o.v*.3:0),c.v+=(-2600*c.a-14*c.v+e.bump*1.1)*d,c.a+=c.v*d;this.lidGroup.rotation.x=a.a,this.lidGroup.position.y=Pr.y+.111+a.v*4e-4,this.tape.position.y=.7225+Math.min(o.a,.03),this.tape.rotation.set(o.a*4,.35+o.a*9,o.a*3);const f=e.rpm>0?.3+.7*he(1700,750,e.rpm):0,h=e.time,g=Math.sin(h*71)*.0011*f+c.a*.25,m=Math.sin(h*53+1)*.0034*f+c.a*1.4;for(const x of this.looking)x.uniforms.uShake.value.set(g,m);return this.mirror.rotation.set(.08+c.a*.6,-.24,Math.sin(h*53)*.0012*f,"YXZ"),f}update(t,e){this.wheelSpin.rotation.z=e.wheel,this.hands.update(t,e.wheel,e.reach);const a=this.rattle(t,e),o=this.needles,c=Math.min(1,t*10),u=(M,y)=>M.rotation.z+=(y-M.rotation.z)*c;u(o.tacho,(135-$t(e.rpm,0,8e3)/8e3*270)*Mn+Math.sin(e.time*44)*.006*a);const d=(Math.sin(e.time*17)+Math.sin(e.time*26.3))*.007*he(12,70,e.kmh)+this.lid.a*.4;u(o.speed,(135-$t(e.kmh,0,180)/180*270)*Mn+d);const f=e.lit*$t(e.gas*.82+(e.rpm-900)/8500,.08,1),h=e.lit>.3?e.rpm>600?.62:.38:0;u(o.econ,(50-100*f)*Mn),u(o.heat,(50-100*(e.lit*$t(e.heat,.12,.92)))*Mn),u(o.fuel,(50-100*$t(e.fuel,0,1)*e.lit)*Mn+this.swing.x*.06),u(o.volt,(50-100*h)*Mn),this.clockMin.rotation.z=-(e.clockM%60/60)*Math.PI*2,this.clockHour.rotation.z=-((e.clockH%12+e.clockM%60/60)/12)*Math.PI*2,u(this.wiperStalk,-e.wipers*.11);const g=e.gear<=2?-.05:.04,m=e.gear%2===1?-.065:.055;this.stick.x+=(m-this.stick.x)*c,this.stick.z+=(-g-this.stick.z)*c,this.gearLever.rotation.set(this.stick.x+Math.sin(e.time*47)*.007*a,0,this.stick.z+Math.sin(e.time*61+2)*.009*a+this.lid.a*.2),this.handbrakeLever.rotation.x+=((e.hand?.36:0)-this.handbrakeLever.rotation.x)*Math.min(1,t*14),this.updateCluster(e);for(const M of this.litMats)M.m.uniforms.uLit.value=e.lit*M.k;for(const M of this.wipers)M.rotation.z=this.glass.angle;const x=this.swing;x.vx+=(-62*x.x+e.ax*3.2+e.bump*.5-1.6*x.vx)*t,x.vz+=(-62*x.z+e.ay*3.2-1.6*x.vz)*t,x.x+=x.vx*t,x.z+=x.vz*t,this.lidGroup.rotation.x=this.lid.a,this.lidGroup.position.y=Pr.y+.111+this.lid.v*4e-4,this.charm.rotation.set($t(-x.x,-.9,.9),-.25+Math.sin(e.time*.7)*.22,$t(x.z,-1,1)),this.rosary.rotation.set($t(-x.x*.6,-.5,.5),-.24+Math.sin(e.time*.83+.6)*.12,$t(x.z*.55,-.6,.6))}jolt(t){this.swing.vx+=t*1.5,this.swing.vz+=(Math.random()-.5)*t*3.8,this.lid.v+=t*1.6}reset(){this.lidGroup.position.set(Pr.x,Pr.y+.111,Pr.z),this.hands.reset(),this.lid.a=.0025,this.lid.v=this.hop.a=this.hop.v=this.nod.a=this.nod.v=0}}const qi=1050,w0=9.81,ef=1380,$l=1.14,tc=1.28,nf=$l+tc,UA=.52,PA=.8,n_=[0,11,19,28.5,42],i_=r=>Math.sin(1.38*Math.atan(7.4*r));class OA{x=0;z=0;h=0;vx=0;vz=0;r=0;steer=0;u=0;v=0;speed=0;slip=0;ax=0;ay=0;s=0;t=0;gear=1;manual=null;rpm=850;spin=0;onIce=!1;bank=0;hit=0;hitSide=0;place(t,e){const a=t.at(e);this.x=a.x+Math.cos(a.h)*1.6,this.z=a.z-Math.sin(a.h)*1.6,this.h=a.h,this.vx=this.vz=this.r=this.steer=this.u=this.v=this.speed=this.slip=this.ax=this.ay=0,this.s=e,this.t=1.6,this.gear=1,this.manual=null,this.rpm=850,this.bank=this.hit=this.spin=0}step(t,e,a,o,c){const u=Math.sin(this.h),d=Math.cos(this.h),f=-u,h=-d,g=-d,m=u;let x=this.vx*f+this.vz*h,M=this.vx*g+this.vz*m;const y=Math.hypot(x,M),E=a.at(this.s),_=Math.atan2(M+$l*this.r,Math.max(2.5,Math.abs(x))),S=Zt(.52,.235,he(3,24,y)),A=x>0?he(4,10,y)*.92*$t(_,-.62,.62):0,N=$t(-e.steer*S+A,-.7,.7),C=2.9*t;this.steer+=$t(N-this.steer,-C,C),this.onIce=a.iceAt(this.s,this.t);const D=this.onIce?.34:.7,w=$t(qi*this.ax*UA/nf,-1500,1500),b=qi*w0*tc/nf-w,R=qi*w0*$l/nf+w,P=Math.cos(this.steer),z=Math.sin(this.steer),F=M+$l*this.r,X=F*P-x*z,V=x*P+F*z,it=D*1.04*b,$=Math.abs(x)>.3?Math.sign(x):0,G=e.brake>0&&e.gas===0&&x<.8,k=G?0:e.brake,Q=-$*k*it*.62,et=-it*i_(Math.atan2(X,Math.max(1.2,Math.abs(V))))*Math.sqrt(1-(k*.62)**2),st=D*.96*R;let I=0;if(G)I=x>-5?-.55:0;else if(e.gas>0){const Xe=Math.min(5600,56e3/Math.max(3,x))*e.gas*c;I=$t(Xe/st,0,1)}let W=I*st*1.2,lt=Math.sqrt(1-(I*.76)**2);k>0&&(W=-$*k*st*.6,lt=.74),e.hand&&(W=-$*st*.5,lt=.3);const j=Math.atan2(M-tc*this.r,Math.max(1.2,Math.abs(x))),ft=-st*lt*i_(j);this.spin=I*he(.55,1,I)*(.4+Math.min(1,Math.abs(j)*2));let yt=Q*P-et*z+W,ht=Q*z+et*P+ft,dt=$l*(Q*z+et*P)-tc*ft;const Tt=Math.abs(x)>.05?Math.sign(x):0;yt-=Tt*qi*(.32+.016*Math.abs(x)+9e-4*x*x);const Qt=(a.at(this.s+2).y-a.at(this.s-2).y)/4;yt-=qi*w0*Qt*Math.cos(this.h-E.h)*he(.2,2,y+e.gas*3),ht+=-qi*o;let Gt=f*yt+g*ht,le=h*yt+m*ht;if(y>3&&x>0){const Xe=this.vx/y,Tn=this.vz/y,kn=(Gt*Tn-le*Xe)/qi/y,Z=Math.atan2(M,x),An=e.hand?.86:Zt(.24,.7,e.gas),Pe=e.steer*An,Te=he(.2,.62,Math.abs(Z))*he(3,8,y),Ct=kn-2.5*(Pe-Z);dt+=ef*(Te*4.6*(Ct-this.r)+(1-Te)*1.7*(kn-this.r))}else dt-=this.r*ef*.8;this.bank=0;for(const Xe of[1.55,-1.5]){const Tn=this.x+f*Xe,kn=this.z+h*Xe,Z=a.project(Tn,kn,this.s+Xe),An=a.at(Z.s),Pe=Math.abs(Z.t)-(An.w-PA);if(Pe<=0)continue;const Te=-Math.sign(Z.t)*Math.cos(An.h),Ct=Math.sign(Z.t)*Math.sin(An.h),dn=this.vx+this.r*Xe*g,ie=this.vz+this.r*Xe*m,ee=dn*Te+ie*Ct,H=dn-ee*Te,L=ie-ee*Ct,nt=Math.min(Pe,1.4),wt=qi*.5*(26*nt+34*nt*nt-(ee<0?7.5:1.5)*ee),gt=qi*.5*(.16+.42*nt),Lt=Te*wt-H*gt,Pt=Ct*wt-L*gt;Gt+=Lt,le+=Pt,dt+=(h*Lt-f*Pt)*Xe,this.bank=Math.max(this.bank,nt);const Mt=nc(An.h-this.h);if(dt+=ef*$t(Mt,-1,1)*(1.6+2.2*nt)*he(.3,2,y+e.gas*2),-ee>this.hit&&Pe<.8&&(this.hit=-ee,this.hitSide=Math.sign(Z.t)),Pe>1.5){const _t=Pe-1.5;this.x+=Te*_t,this.z+=Ct*_t,ee<0&&(this.vx-=Te*ee,this.vz-=Ct*ee)}}this.vx+=Gt/qi*t,this.vz+=le/qi*t,this.r+=dt/ef*t;const ce=1-he(1.2,4.2,y);if(ce>0){x=this.vx*f+this.vz*h,M=this.vx*g+this.vz*m;const Xe=Math.min(1,9*t)*ce,Tn=x*Math.tan(this.steer)/nf;this.r+=(Tn-this.r)*Xe,M+=(Tn*tc-M)*Xe,this.vx=f*x+g*M,this.vz=h*x+m*M,e.gas===0&&e.brake===0&&y<.25&&(this.vx*=1-Math.min(1,6*t),this.vz*=1-Math.min(1,6*t))}this.h+=this.r*t,this.x+=this.vx*t,this.z+=this.vz*t;const jt=-Math.sin(this.h)*this.vx-Math.cos(this.h)*this.vz,Le=-Math.cos(this.h)*this.vx+Math.sin(this.h)*this.vz,Ue=Math.min(1,9*t);this.ax+=(yt/qi-this.ax)*Ue,this.ay+=(ht/qi-this.ay)*Ue,this.u=jt,this.v=Le,this.speed=Math.hypot(jt,Le),this.slip=this.speed>1.5?Math.atan2(Le,Math.max(.5,jt)):0;const cn=a.project(this.x,this.z,this.s+this.speed*t);this.s=cn.s,this.t=cn.t;const ye=Math.abs(jt),wn=ye/n_[this.gear]*5600;this.manual!==null?this.gear=this.manual:wn>4350&&this.gear<4&&jt>0?this.gear++:wn<1750&&this.gear>1&&this.gear--;const xn=Math.max(850+e.gas*1300*(1-he(0,5,ye)),ye/n_[this.gear]*5600)+this.spin*1100;this.rpm+=(Math.min(5900,xn)-this.rpm)*Math.min(1,7*t)}}const Kl=[{name:"Дачи",hint:"Дёрни ручник в повороте, и машина пойдёт боком",clock:[21,5],length:900,time:88,halfWidth:5.4,minR:34,maxR:78,straight:[14,34],bend:[.7,1.25],snow:.3,fog:235,dusk:.46,ice:0,traffic:0,moose:0,wind:0,forest:.38,trees:[.35,.1,.55],village:.55,aurora:0},{name:"Берёзовая роща",hint:"Повороты идут связками, перекладывай руль",clock:[21,28],length:1e3,time:92,halfWidth:5.2,minR:26,maxR:60,straight:[5,22],bend:[.85,1.5],snow:.4,fog:225,dusk:.34,ice:0,traffic:0,moose:0,wind:0,forest:.78,trees:[.08,.04,.88],village:.04,aurora:0},{name:"Встречные",hint:"На дороге машины, держись правой стороны",clock:[21,55],length:1100,time:96,halfWidth:5.2,minR:30,maxR:68,straight:[12,32],bend:[.7,1.35],snow:.46,fog:215,dusk:.24,ice:0,traffic:5,moose:0,wind:0,forest:.32,trees:[.45,.3,.25],village:.22,aurora:0},{name:"Гололёд",hint:"Тёмные пятна на дороге: лёд. Руль и газ плавно",clock:[22,24],length:1100,time:98,halfWidth:5,minR:27,maxR:58,straight:[8,26],bend:[.8,1.45],snow:.36,fog:205,dusk:.17,ice:.6,traffic:2,moose:0,wind:0,forest:.46,trees:[.4,.3,.3],village:.1,aurora:0},{name:"Позёмка",hint:"Боковой ветер сносит к обочине",clock:[22,58],length:1200,time:100,halfWidth:4.9,minR:26,maxR:54,straight:[8,26],bend:[.8,1.5],snow:.66,fog:175,dusk:.1,ice:.15,traffic:3,moose:0,wind:1,forest:.14,trees:[.2,.2,.6],village:.12,aurora:0},{name:"Лосиный бор",hint:"Лоси выходят на дорогу. Посигналь, и уйдут",clock:[23,34],length:1200,time:112,halfWidth:4.8,minR:22,maxR:44,straight:[4,18],bend:[.95,1.65],snow:.54,fog:165,dusk:.05,ice:.1,traffic:1.5,moose:6,wind:0,forest:.95,trees:[.68,.3,.02],village:0,aurora:0},{name:"Метель",hint:"Дальше ста метров не видно. Дворники на быстрый",clock:[0,12],length:1300,time:120,halfWidth:4.8,minR:24,maxR:48,straight:[5,20],bend:[.9,1.6],snow:1,fog:100,dusk:.08,ice:.25,traffic:3,moose:0,wind:.8,forest:.5,trees:[.5,.2,.3],village:.08,aurora:0},{name:"Полярная ночь",hint:"Лёд, лоси, встречные и темнота. Всё сразу",clock:[0,54],length:1500,time:142,halfWidth:4.6,minR:20,maxR:40,straight:[3,15],bend:[1,1.7],snow:.62,fog:150,dusk:0,ice:.4,traffic:3.5,moose:4,wind:.4,forest:.72,trees:[.7,.28,.02],village:.02,aurora:1}];function ti(r){if(r<Kl.length)return Kl[Math.max(0,r)];const t=r-Kl.length+1,e=Kl[Kl.length-1];return{...e,name:"Дальше на север",hint:"Дорога сужается, времени всё меньше",clock:[(1+t)%24,44],time:Math.round(e.time*Math.max(.72,1-t*.05)),halfWidth:Math.max(4.1,e.halfWidth-t*.1),minR:Math.max(17,e.minR-t),maxR:Math.max(32,e.maxR-t*2),ice:Math.min(.85,e.ice+t*.08),traffic:Math.min(7,e.traffic+t*.6),moose:Math.min(7,e.moose+t*.5),snow:Math.min(1,e.snow+t*.08),fog:Math.max(100,e.fog-t*10)}}const af=[{at:0,p:{top:[45e-5,8e-4,.0022],mid:[.0011,.0019,.0044],hor:[.0026,.0036,.0062],glow:[.0045,.004,.0045],up:[.0024,.0035,.0072],dn:[7e-4,.001,.0019]}},{at:.5,p:{top:[.0017,.0032,.0082],mid:[.0046,.008,.017],hor:[.012,.015,.022],glow:[.07,.024,.0085],up:[.0066,.0098,.0188],dn:[.0022,.0029,.0052]}},{at:1,p:{top:[.0046,.009,.023],mid:[.0132,.022,.044],hor:[.036,.042,.058],glow:[.2,.074,.024],up:[.0168,.0248,.0456],dn:[.0052,.007,.0122]}}];function zA(r){const t=r<.5?af[0]:af[1],e=r<.5?af[1]:af[2],a=Math.min(1,Math.max(0,(r-t.at)/(e.at-t.at))),o=(c,u)=>[c[0]+(u[0]-c[0])*a,c[1]+(u[1]-c[1])*a,c[2]+(u[2]-c[2])*a];return{top:o(t.p.top,e.p.top),mid:o(t.p.mid,e.p.mid),hor:o(t.p.hor,e.p.hor),glow:o(t.p.glow,e.p.glow),up:o(t.p.up,e.p.up),dn:o(t.p.dn,e.p.dn)}}const IA={KeyV:"wipers",KeyE:"gearUp",KeyQ:"gearDown",KeyL:"high",KeyR:"restart",KeyN:"restart",KeyT:"power",KeyM:"musicMode",KeyC:"shuffle",KeyY:"radio",KeyG:"radioBack",Equal:"louder",NumpadAdd:"louder",Minus:"quieter",NumpadSubtract:"quieter",Escape:"pause",KeyP:"pause",Enter:"start"};class FA{controls={steer:0,gas:0,brake:0,hand:!1};horn=!1;onAction=()=>{};touch={steer:0,steering:!1,gas:!1,brake:!1,hand:!1,horn:!1};down=new Set;pad=[];constructor(){addEventListener("keydown",this.key),addEventListener("keyup",this.key),addEventListener("blur",this.drop)}dispose(){removeEventListener("keydown",this.key),removeEventListener("keyup",this.key),removeEventListener("blur",this.drop)}drop=()=>{this.down.clear(),Object.assign(this.touch,{steer:0,steering:!1,gas:!1,brake:!1,hand:!1,horn:!1})};key=t=>{if(t.ctrlKey||t.metaKey||t.altKey)return;const e=t.target,a=e&&(e.tagName==="INPUT"||e.tagName==="SELECT"||e.tagName==="TEXTAREA");if(t.type==="keyup"){this.down.delete(t.code);return}const o=e?.tagName==="BUTTON";if(a||o&&(t.code==="Enter"||t.code==="Space")||(/^(Arrow|Space)/.test(t.code)&&t.preventDefault(),t.repeat))return;this.down.add(t.code);const c=IA[t.code];c&&this.onAction(c)};any=(...t)=>t.some(e=>this.down.has(e));poll(t){const e=this.controls,a=this.touch;let o=this.any("ArrowUp","KeyW")||a.gas?1:0,c=this.any("ArrowDown","KeyS")||a.brake?1:0,u=this.any("Space")||a.hand,d=this.any("KeyH","KeyF")||a.horn;const f=(this.any("ArrowRight","KeyD")?1:0)-(this.any("ArrowLeft","KeyA")?1:0);let h=a.steering?a.steer:null;const g=typeof navigator.getGamepads=="function"?navigator.getGamepads():[],m=Array.from(g).find(E=>E&&E.connected&&E.buttons.length>7);if(m){const E=m.axes[0]??0;Math.abs(E)>.12&&(h=Math.sign(E)*Math.pow((Math.abs(E)-.12)/.88,1.3)),o=Math.max(o,m.buttons[7].value),c=Math.max(c,m.buttons[6].value),u||=m.buttons[0].pressed,d||=m.buttons[1].pressed;const _=[[3,"wipers"],[5,"radio"],[4,"radioBack"],[9,"pause"]];for(const[S,A]of _){const N=!!m.buttons[S]?.pressed;N&&!this.pad[S]&&this.onAction(A),this.pad[S]=N}}const x=h??f,M=x===0||Math.sign(x)!==Math.sign(e.steer||x),y=(h!==null?9:M?7.5:4.6)*t;e.steer+=$t(x-e.steer,-y,y),e.gas=o,e.brake=c,e.hand=u,this.horn=d}}function zp(){const r=new vp;return r.setAttribute("corner",new Ne([-1,0,1,0,1,1,-1,1],2)),r.setIndex([0,1,2,0,2,3]),r.setAttribute("position",new Ne(new Float32Array(12),3)),r}const a_=5200;class BA{mesh;geo=zp();constructor(t){const e=ws(5),a=new Float32Array(a_*4);for(let o=0;o<a.length;o++)a[o]=e();this.geo.setAttribute("seed",new Br(a,4)),this.mesh=new te(this.geo,cA(t)),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}set density(t){this.geo.instanceCount=Math.round(a_*Math.min(1,.1+t*.9))}}const ms=260;class HA{mesh;geo=zp();pos=new Float32Array(ms*3);dat=new Float32Array(ms*2);vel=new Float32Array(ms*3);life=new Float32Array(ms);span=new Float32Array(ms);size=new Float32Array(ms);next=0;aPos;aDat;constructor(t){this.aPos=new Br(this.pos,3).setUsage(cc),this.aDat=new Br(this.dat,2).setUsage(cc),this.geo.setAttribute("iPos",this.aPos),this.geo.setAttribute("iDat",this.aDat),this.geo.instanceCount=ms,this.mesh=new te(this.geo,uA(t)),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}emit(t,e,a,o,c,u,d,f){const h=this.next;this.next=(h+1)%ms,this.pos[h*3]=t,this.pos[h*3+1]=e,this.pos[h*3+2]=a,this.vel[h*3]=o,this.vel[h*3+1]=c,this.vel[h*3+2]=u,this.life[h]=this.span[h]=f,this.size[h]=d}clear(){this.life.fill(0)}update(t){const e=Math.exp(-2.4*t);for(let a=0;a<ms;a++){if(this.life[a]<=0){this.dat[a*2+1]=0,this.dat[a*2]=0;continue}this.life[a]-=t;const o=a*3;this.vel[o]*=e,this.vel[o+1]=this.vel[o+1]*e-3.2*t,this.vel[o+2]*=e,this.pos[o]+=this.vel[o]*t,this.pos[o+1]+=this.vel[o+1]*t,this.pos[o+2]+=this.vel[o+2]*t;const c=Math.max(0,this.life[a]/this.span[a]);this.dat[a*2]=this.size[a]*(1.9-c),this.dat[a*2+1]=c*c*.5}this.aPos.needsUpdate=!0,this.aDat.needsUpdate=!0}}const T0=240;class GA{mesh;geo=zp();pos=new Float32Array(T0*4);col=new Float32Array(T0*3);aPos;aCol;n=0;constructor(t){this.aPos=new Br(this.pos,4).setUsage(cc),this.aCol=new Br(this.col,3).setUsage(cc),this.geo.setAttribute("iPos",this.aPos),this.geo.setAttribute("iCol",this.aCol),this.mesh=new te(this.geo,hA(t)),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7}begin(){this.n=0}add(t,e,a,o,c,u,d){if(this.n>=T0)return;const f=this.n++;this.pos.set([t,e,a,o],f*4),this.col.set([c,u,d],f*3)}end(){this.geo.instanceCount=this.n,this.aPos.needsUpdate=!0,this.aCol.needsUpdate=!0}}const Fo=[{scale:1,samples:4,shadows:!0,haze:3,blur:!0},{scale:.82,samples:4,shadows:!0,haze:4,blur:!0},{scale:.7,samples:2,shadows:!0,haze:4,blur:!0},{scale:.58,samples:2,shadows:!0,haze:5,blur:!1},{scale:.46,samples:0,shadows:!1,haze:6,blur:!1}],ac="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }";function kA(r,t,e){return new yi({uniforms:{...r,tDepth:{value:t},uInv:e},vertexShader:ac,fragmentShader:`
      ${Si}
      uniform sampler2D tDepth;
      uniform mat4 uInv;
      varying vec2 vUv;
      void main() {
        float z = texture2D(tDepth, vUv).r;
        vec4 q = uInv * vec4(vUv * 2. - 1., z * 2. - 1., 1.);
        vec4 o = uInv * vec4(vUv * 2. - 1., -1., 1.);
        vec3 eye = o.xyz / o.w;
        vec3 d = q.xyz / q.w - eye;
        float far = min(length(d), 170.);
        d = normalize(d);
        float mist = 2.1 / uFog;
        float dither = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
        vec3 sum = vec3(0.);

        if (uHead > 0.) {
          // The beams, with the shadows of trees and posts standing in them.
          const int N = 14;
          float end = min(far, 75.), ratio = end / 2.2, prev = 2.2, acc = 0.;
          for (int i = 0; i < N; i++) {
            float t = 2.2 * pow(max(ratio, 1.), (float(i) + dither) / float(N));
            vec3 p = eye + d * t;
            acc += headlight(p) * beamShadow(p) * (t - prev + .02) * exp(-t * mist * .5);
            prev = t;
          }
          sum += HALOGEN * acc * mist * .16;
        }

        for (int i = 0; i < NL; i++) {
          if (uLC[i].r <= 0.) continue;
          vec3 L = uLP[i] - eye;
          float b = dot(L, d), h = sqrt(max(dot(L, L) - b * b, 0.) + .03);
          float I = (atan((far - b) / h) + atan(b / h)) / h;
          float tc = clamp(b, 0., far);
          vec3 dl = L - d * tc;
          float cone = smoothstep(uLD[i].w - .1, uLD[i].w + .5, dot(-normalize(dl), uLD[i].xyz));
          sum += uLC[i].rgb * I * (cone * .9 + .10) * exp(-tc * mist * .7) * mist * .055;
        }
        gl_FragColor = vec4(sum, 1.);
      }`,depthTest:!1,depthWrite:!1})}function VA(r,t){return new yi({uniforms:{...r,...t},vertexShader:ac,fragmentShader:`
      ${Si}
      ${u2}
      uniform sampler2D tWorld, tHaze, tDepth, tMask, tFrost;
      uniform mat4 uInv, uPrev;
      uniform mat3 uCabR, uCamR;
      uniform vec3 uCabP, uEyeW, uGlass, uWarm;
      uniform vec2 uTan;
      uniform vec4 uPiv;
      uniform vec2 uBlade;
      uniform float uBlur, uFrostK;
      varying vec2 vUv;

      vec3 outside(vec2 uv) {
        uv = clamp(uv, .001, .999);
        vec3 c;
        if (uBlur > 0.) {
          float z = texture2D(tDepth, uv).r;
          vec4 w = uInv * vec4(uv * 2. - 1., z * 2. - 1., 1.);
          vec4 q = uPrev * (w / w.w);
          vec2 v = (uv - (q.xy / q.w * .5 + .5)) * uBlur;
          float l = length(v);
          v *= min(1., .035 / max(l, 1e-5));
          float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
          c = vec3(0.);
          for (int i = 0; i < 7; i++) c += min(textureLod(tWorld, uv - v * ((float(i) + j) / 7. - .5), 0.).rgb, 30.);
          c /= 7.;
        } else c = texture2D(tWorld, uv).rgb;
        return c + texture2D(tHaze, uv).rgb;
      }

      /** Beads of meltwater: slope in xy, coverage in z. They return as the film gets wet again. */
      vec3 beads(vec2 p, float wet) {
        vec3 s = vec3(0.);
        for (int k = 0; k < 2; k++) {
          vec2 q = p * (k == 0 ? 95. : 210.) + float(k) * 17.3;
          vec2 c = floor(q);
          float h = h21(c), g = h21(c + 7.7);
          vec2 v = fract(q) - .5 - (vec2(h21(c + 1.3), h21(c + 2.9)) - .5) * .55;
          v.y *= .86;
          float r = (.09 + .30 * g * g) * smoothstep(h, h + .3, wet * 1.05);
          float d = length(v), a = smoothstep(r, r * .7, d) * step(.02, r);
          s.xy += v / max(r, .02) * a;
          s.z = max(s.z, a);
        }
        return s;
      }

      /** Lamps seen through a dirty pane. */
      vec3 veil(vec3 dW) {
        vec3 s = vec3(0.);
        for (int i = 0; i < NL; i++) {
          vec3 L = uLP[i] - uEyeW;
          float q2 = dot(L, L);
          if (q2 > uLC[i].w * uLC[i].w * 9.) continue;
          L *= inversesqrt(q2);
          float cone = smoothstep(uLD[i].w - .5, uLD[i].w + .3, dot(-L, uLD[i].xyz));
          float a = max(dot(L, dW), 0.);
          s += uLC[i].rgb * cone * (pow(a, 26.) * 1.5 + pow(a, 5.) * .16) / (q2 + 12.);
        }
        return s;
      }

      void main() {
        vec3 d = normalize(uCabR * vec3((vUv * 2. - 1.) * uTan, -1.));
        vec3 dW = normalize(uCamR * vec3((vUv * 2. - 1.) * uTan, -1.));
        float t = dot(GB - uCabP, GN) / dot(d, GN);
        vec3 q = uCabP + d * t;
        vec2 g = vec2(q.x, dot(q - GB, GU));
        vec2 uv = vec2(g.x / 1.28 + .5, g.y / .574);
        float half2 = mix(.655, .575, clamp(uv.y, 0., 1.));
        vec3 c;
        if (t > 0. && abs(g.x) < half2 && uv.y > -.08 && uv.y < 1.06) {
          vec2 px = vec2(1. / 512., 1. / 230.);
          // A little noise breaks the grid of the simulated snow into natural clumps.
          vec2 wob = (vec2(vnoise(g * 420.), vnoise(g * 420. + 31.)) - .5) * px * 1.5;
          vec2 m = texture2D(tMask, uv + wob).rg;
          float mx = texture2D(tMask, uv + wob + vec2(px.x, 0.)).r - texture2D(tMask, uv + wob - vec2(px.x, 0.)).r;
          float my = texture2D(tMask, uv + wob + vec2(0., px.y)).r - texture2D(tMask, uv + wob - vec2(0., px.y)).r;
          float grit = vnoise(g * 900.) * .6 + vnoise(g * 260.) * .4;
          float snow = smoothstep(.20, .62, m.r + (grit - .5) * .28);
          float slush = smoothstep(.02, .30, m.r) * (1. - snow);

          vec3 b = beads(g, m.g);
          vec2 bend = -b.xy * b.z * .020 - vec2(mx, my) * slush * .055;

          // Swept arcs stay clear, the rest of the pane carries salt and frost.
          float film = 1., arc = 0.;
          for (int k = 0; k < 2; k++) {
            vec2 e = g - (k == 0 ? uPiv.xy : uPiv.zw);
            float r = length(e), a = atan(e.y, e.x);
            float in1 = smoothstep(uBlade.x - .006, uBlade.x + .006, r) * smoothstep(uBlade.y + .004, uBlade.y - .004, r) * smoothstep(.02, .05, a) * smoothstep(1.96, 1.93, a);
            film = min(film, 1. - in1);
            arc = max(arc, in1 * smoothstep(.80, .98, vnoise(vec2(r * 520., a * 1.4 + float(k) * 9.))));
          }
          float salt = .35 + .65 * vnoise(g * vec2(16., 11.)) * vnoise(g * 90. + 5.);
          float dirt = film * .30 * salt + arc * .018 + .012;

          // Only the corners and the lowest centimetres of the glass carry frost.
          vec2 corner = vec2(min(uv.x, 1. - uv.x) * 1.9, uv.y * 1.6);
          float rim = smoothstep(.04, .14, min(corner.x, corner.y));
          float fr = texture2D(tFrost, clamp(uv, 0., 1.)).r * (1. - rim * .88);
          float ice = smoothstep(.16, .8, fr) * uFrostK * mix(.35, 1., film) * .85;

          c = outside(vUv + bend);
          c = mix(c, outside(vUv + bend * 1.6) * 1.12 + uGlass * .02, b.z * .5);
          c *= vec3(.93, .965, .955);
          vec3 glare = veil(dW);
          c = c * (1. - dirt * .55) + (glare * 6. + uGlass * .55) * dirt;
          c += glare * (ice * 1.6 + slush * .5 + b.z * .10);
          c = mix(c, uGlass * (.55 + .6 * fr) + uWarm * .25, ice * .62);

          float relief = clamp(my * .9 + mx * .45, -.6, .6);
          vec3 flake = uGlass * (.62 + .5 * grit + relief) + uWarm * (.35 + .65 * (1. - uv.y)) + glare * .8;
          // Thin snow lets through some of the light behind it.
          vec3 through = c * .34;
          c = mix(c, flake + through, slush * .42);
          c = mix(c, flake * (.72 + .28 * snow) + through * (1. - m.r * .8), snow * .97);
          // The lit dash hangs faintly in the lower part of the pane.
          c += uWarm * .10 * smoothstep(.45, 0., uv.y);
        } else {
          c = outside(vUv) * vec3(.92, .955, .945);
          // Only a ray that really leaves through the side glass gets frost;
          // over the roof and the pillars the pane stays clean.
          float sx = d.x > 0. ? 1. : -1.;
          float ts = (.70 * sx - uCabP.x) / d.x;
          vec3 s = uCabP + d * ts;
          vec2 k = vec2((s.z + .86) / 1.52, (s.y - .93) / .48);
          float inWin = ts > 0. ? step(-.02, k.x) * step(k.x, 1.02) * step(-.02, k.y) * step(k.y, 1.02) : 0.;
          float fr = texture2D(tFrost, clamp(vec2(sx < 0. ? k.x : 1. - k.x, k.y), 0., 1.)).r;
          float ice = smoothstep(.12, .8, fr) * min(1., uFrostK * 1.15) * inWin;
          vec3 glare = veil(dW);
          c += (glare * 4. + uGlass * .5) * .035 * inWin;
          c = mix(c, uGlass * (.5 + .6 * fr) + glare, ice * .6);
        }
        gl_FragColor = vec4(c, 1.);
      }`,depthTest:!1,depthWrite:!1})}const qA=`
  uniform sampler2D tMap;
  uniform vec2 uPx;
  uniform float uFirst;
  varying vec2 vUv;
  vec3 tap(float x, float y) { return min(texture2D(tMap, vUv + vec2(x, y) * uPx).rgb, 60.); }
  vec3 calm(vec3 c) { return uFirst > .5 ? c / (1. + max(c.r, max(c.g, c.b)) * .35) : c; }
  void main() {
    vec3 a = tap(-1., -1.) + tap(1., -1.) + tap(-1., 1.) + tap(1., 1.);
    vec3 b = tap(-2., -2.) + tap(2., -2.) + tap(-2., 2.) + tap(2., 2.);
    vec3 e = tap(-2., 0.) + tap(2., 0.) + tap(0., -2.) + tap(0., 2.);
    gl_FragColor = vec4(calm(a * .125 + b * .03125 + e * .0625 + tap(0., 0.) * .125), 1.);
  }`,WA=`
  uniform sampler2D tMap;
  uniform vec2 uPx;
  varying vec2 vUv;
  vec3 tap(float x, float y) { return texture2D(tMap, vUv + vec2(x, y) * uPx).rgb; }
  void main() {
    vec3 c = tap(0., 0.) * 4. + (tap(-1., 0.) + tap(1., 0.) + tap(0., -1.) + tap(0., 1.)) * 2. + tap(-1., -1.) + tap(1., -1.) + tap(-1., 1.) + tap(1., 1.);
    gl_FragColor = vec4(c / 16., 1.);
  }`,XA=`
  uniform sampler2D tMap, tBloom;
  uniform vec2 uSize;
  uniform float uFade, uRetro, uLines, uTime, uExposure, uBloomK;
  varying vec2 vUv;
  float bayer2(vec2 a) { a = floor(a); return fract(a.x / 2. + a.y * a.y * .75); }
  float bayer4(vec2 a) { return bayer2(.5 * a) * .25 + bayer2(a); }
  float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  /** ACES as fitted by S. Hill: bright lamps go white instead of turning into flat colour. */
  vec3 aces(vec3 c) {
    c = mat3(.59719, .076, .0284, .35458, .90834, .13383, .04823, .01566, .83777) * c;
    vec3 a = c * (c + .0245786) - .000090537, b = c * (.983729 * c + .4329510) + .238081;
    return clamp(mat3(1.60475, -.10208, -.00327, -.53108, 1.10813, -.07276, -.07367, -.00605, 1.07602) * (a / b), 0., 1.);
  }
  void main() {
    vec2 px = floor(vUv * uSize);
    vec2 uv = uRetro > .5 ? (px + .5) / uSize : vUv;
    vec2 o = 1. / uSize;
    vec3 c = texture2D(tMap, uv).rgb;
    if (uRetro < .5) {
      vec3 n = (texture2D(tMap, uv + vec2(o.x, 0.)).rgb + texture2D(tMap, uv - vec2(o.x, 0.)).rgb + texture2D(tMap, uv + vec2(0., o.y)).rgb + texture2D(tMap, uv - vec2(0., o.y)).rgb) * .25;
      c = max(c + clamp((c - n) * .35, -.06 * (c + .02) * 4., .06 * (c + .02) * 4.), 0.);
    }
    c = mix(c, texture2D(tBloom, uv).rgb, uBloomK);
    vec2 q = vUv - .5;
    c *= uExposure * (1. - dot(q, q) * .62) * uFade;
    c = aces(c * 1.75);
    c = mix(12.92 * c, 1.055 * pow(max(c, 1e-5), vec3(1. / 2.4)) - .055, step(.0031308, c));
    float l = dot(c, vec3(.3, .59, .11));
    c = mix(vec3(l), c, .94);
    if (uRetro > .5) {
      c = floor(clamp(c, 0., 1.) * 31. + bayer4(px)) / 31.;
      float row = abs(fract(vUv.y * uSize.y) - .5) * 2.;
      c *= 1. - uLines * .12 * smoothstep(.45, 1., row);
    } else {
      // Sensor noise of a camera that struggles with the dark.
      vec2 f = gl_FragCoord.xy + fract(uTime * 7.13) * 311.;
      float g = hash(f) + hash(f + 71.7) - 1.;
      c += g * mix(.017, .006, smoothstep(.0, .45, l));
    }
    gl_FragColor = vec4(c, 1.);
  }`;class YA{constructor(t,e){this.r=t,this.u=e;const a=t.getContext();this.type=a.getExtension("EXT_color_buffer_float")||a.getExtension("EXT_color_buffer_half_float")?Ma:pi,this.mirror=new di(640,176,{type:this.type});const o=new lr(1536,480);o.compareFunction=Rp,o.minFilter=o.magFilter=Un,this.shadow=new di(1536,480,{depthTexture:o,minFilter:hn,magFilter:hn}),this.sun.layers.set(1),this.pane=new te(new Hr(2,2),VA(e,this.glass)),this.pane.frustumCulled=!1,this.pane.renderOrder=-100;const c={depthTest:!1,depthWrite:!1};this.down=new yi({uniforms:{tMap:{value:null},uPx:{value:new ve},uFirst:{value:0}},vertexShader:ac,fragmentShader:qA,...c}),this.up=new yi({uniforms:{tMap:{value:null},uPx:{value:new ve}},vertexShader:ac,fragmentShader:WA,...c,transparent:!0,blending:p_,blendSrc:C0,blendDst:C0}),this.final=new yi({uniforms:{tMap:{value:null},tBloom:{value:null},uSize:{value:new ve(640,360)},uFade:{value:1},uRetro:{value:0},uLines:{value:0},uTime:{value:0},uExposure:{value:1},uBloomK:{value:.09}},vertexShader:ac,fragmentShader:XA,...c}),this.quad.frustumCulled=!1,this.stage.add(this.quad)}r;u;mirror;pane;glass={tWorld:{value:null},tHaze:{value:null},tDepth:{value:null},tMask:{value:null},tFrost:{value:null},uInv:{value:new He},uPrev:{value:new He},uCabR:{value:new ue},uCamR:{value:new ue},uCabP:{value:new tt},uEyeW:{value:new tt},uTan:{value:new ve(1,1)},uPiv:{value:new rn},uBlade:{value:new ve},uGlass:{value:new tt},uWarm:{value:new tt},uBlur:{value:0},uFrostK:{value:.5}};final;quality=Fo[0];type;world=null;main=null;haze=null;chain=[];shadow;sun=new Pi(38,3.2,.5,120);quad=new te(new Hr(2,2));stage=new Np;flat=new Z_(-1,1,1,-1,0,1);hazeMat=null;down;up;vp=new He;started=!1;drop(){this.world?.depthTexture?.dispose();for(const t of[this.world,this.main,this.haze,...this.chain])t?.dispose();this.hazeMat?.dispose(),this.chain=[]}resize(t,e,a){this.drop();const o=this.quality,c=a?hn:Un,u=new lr(t,e);this.world=new di(t,e,{type:this.type,samples:o.samples,depthTexture:u}),this.main=new di(t,e,{type:this.type,samples:o.samples,minFilter:c,magFilter:c}),this.haze=new di(Math.ceil(t/o.haze),Math.ceil(e/o.haze),{type:this.type,depthBuffer:!1}),this.hazeMat=kA(this.u,u,this.glass.uInv);for(let d=1,f=t,h=e;d<=6&&f>8&&h>8;d++)f=Math.ceil(f/2),h=Math.ceil(h/2),this.chain.push(new di(f,h,{type:this.type,depthBuffer:!1}));this.glass.tWorld.value=this.world.texture,this.glass.tHaze.value=this.haze.texture,this.glass.tDepth.value=u,this.final.uniforms.tMap.value=this.main.texture,this.final.uniforms.tBloom.value=this.chain[0].texture,this.final.uniforms.uSize.value.set(t,e),this.final.uniforms.uRetro.value=a?1:0,this.started=!1}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.stage,this.flat)}render(t){const{r:e,u:a,glass:o,quality:c}=this,{world:u,main:d,haze:f}=this;if(!u||!d||!f)return;if(c.shadows&&a.uHead.value>1){const m=this.sun;m.position.copy(a.uHP.value),m.up.copy(a.uHU.value),m.lookAt(this.v.copy(a.uHP.value).add(a.uHF.value)),m.updateMatrixWorld(),a.uShadow.value=null,a.uPass.value=1,e.setRenderTarget(this.shadow),e.clear(),e.render(t.world,m),a.uPass.value=0,a.uShadowM.value.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),a.uShadow.value=this.shadow.depthTexture,a.uShadowOn.value=1}else a.uShadowOn.value=0;t.rear&&(a.uCover.value=0,a.uRes.value.set(this.mirror.width,this.mirror.height),e.setRenderTarget(this.mirror),e.clear(),e.render(t.world,t.rear)),a.uCover.value=c.samples>0?1:0,a.uRes.value.set(u.width,u.height),e.setRenderTarget(u),e.clear(),e.render(t.world,t.cam),this.vp.multiplyMatrices(t.cam.projectionMatrix,t.cam.matrixWorldInverse),o.uInv.value.copy(this.vp).invert(),this.started||o.uPrev.value.copy(this.vp),o.uBlur.value=c.blur&&t.dt>0&&this.started?Math.min(1,.0115/t.dt):0,o.uCamR.value.setFromMatrix4(t.cam.matrixWorld),o.uCabR.value.setFromMatrix4(t.cabinCam.matrixWorld),o.uCabP.value.setFromMatrixPosition(t.cabinCam.matrixWorld),o.uEyeW.value.setFromMatrixPosition(t.cam.matrixWorld);const h=Math.tan(t.cam.fov*Math.PI/360);o.uTan.value.set(h*t.cam.aspect,h),this.pass(this.hazeMat,f),e.setRenderTarget(d),e.clear(),e.render(t.cabin,t.cabinCam),o.uPrev.value.copy(this.vp),this.started=!0;let g=d;this.chain.forEach((m,x)=>{this.down.uniforms.tMap.value=g.texture,this.down.uniforms.uPx.value.set(1/g.width,1/g.height),this.down.uniforms.uFirst.value=x===0?1:0,this.pass(this.down,m),g=m});for(let m=this.chain.length-1;m>0;m--){const x=this.chain[m];this.up.uniforms.tMap.value=x.texture,this.up.uniforms.uPx.value.set(1/x.width,1/x.height),this.pass(this.up,this.chain[m-1])}this.final.uniforms.uBloomK.value=.1/this.chain.length,this.pass(this.final,null)}v=new tt;dispose(){this.drop(),this.mirror.dispose(),this.shadow.dispose()}}const aa=3,A0=-120;class jA{samples=[];ices=[];bends=[];spans=[];seed;wild=!1;rng;k=0;kt=0;left=0;wasBend=!0;lastDir=1;x=0;z=-A0;h=0;s=A0;w;lvl;end;iceNext=70;constructor(t,e){this.seed=t,this.rng=ws(t),this.lvl=e;const a=ti(e);this.w=a.halfWidth,this.end=a.length,this.spans.push({lvl:e,s0:0,s1:a.length}),this.left=-A0+40,this.push(),this.ensure(700)}get firstS(){return this.samples[0].s}get lastS(){return this.samples[this.samples.length-1].s}elevation(t){const e=he(0,80,t+40);return((za(t/210,this.seed)-.5)*8+(za(t/66,this.seed+9)-.5)*1.8)*e}push(){const{s:t}=this;this.samples.push({s:t,x:this.x,y:this.elevation(t),z:this.z,h:this.h,k:this.k,w:this.w,lvl:this.lvl,bl:.42+.42*za(t/7,this.seed+3),br:.42+.42*za(t/7,this.seed+4)})}plan(t){const e=this.end-this.s;if(e<58){this.kt=0,this.left=e+34,this.wasBend=!1;return}if(this.wasBend){this.wasBend=!1,this.kt=0,this.left=Math.min(Zt(t.straight[0],t.straight[1],this.rng()),e-30);return}this.wasBend=!0;const a=Zt(t.minR,t.maxR,Math.pow(this.rng(),1.25))*(this.wild?.78:1);let o=Zt(t.bend[0],t.bend[1],this.rng())*(this.wild?1.18:1),c=this.rng()<.74?-this.lastDir:this.lastDir;Math.abs(this.h)>.5&&(c=-Math.sign(this.h)),1.12-c*this.h<.3&&(c=-c),o=Math.min(o,1.12-c*this.h),this.lastDir=c,this.kt=c/a,this.left=Math.min(o*a,e-48),this.bends.push({s0:this.s,s1:this.s+this.left,k:this.kt})}step(){const t=ti(this.lvl);this.left<=0&&this.plan(t),this.left-=aa;const e=aa*Math.max(Math.abs(this.kt),Math.abs(this.k),1/110)/17;this.k+=$t(this.kt-this.k,-e,e);const a=this.h+this.k*aa*.5;if(this.x-=Math.sin(a)*aa,this.z-=Math.cos(a)*aa,this.h+=this.k*aa,this.s+=aa,this.w+=$t(t.halfWidth*(this.wild?.8:1)-this.w,-.05,.05),t.ice>0&&this.s>this.iceNext&&this.end-this.s>60){const o=Zt(9,24,this.rng()),c=this.rng(),u=this.w;c<.4?this.ices.push({s0:this.s,s1:this.s+o,t0:-u*.96,t1:u*.96}):c<.7?this.ices.push({s0:this.s,s1:this.s+o,t0:-u*.94,t1:u*.12}):this.ices.push({s0:this.s,s1:this.s+o,t0:-u*.12,t1:u*.94}),this.iceNext=this.s+o+Zt(110,26,t.ice)*(.6+this.rng()*.8)}else t.ice===0&&(this.iceNext=this.s+60);if(this.push(),this.s>=this.end){this.lvl++;const o=ti(this.lvl);this.spans.push({lvl:this.lvl,s0:this.end,s1:this.end+o.length}),this.end+=o.length}}ensure(t){for(;this.s<t;)this.step()}prune(t){let e=0;for(;e<this.samples.length&&this.samples[e].s<t;)e++;for(e>24&&this.samples.splice(0,e);this.ices.length&&this.ices[0].s1<t;)this.ices.shift();for(;this.bends.length&&this.bends[0].s1<t-60;)this.bends.shift();for(;this.spans.length>1&&this.spans[0].s1<t-60;)this.spans.shift()}index(t){return $t(Math.floor((t-this.samples[0].s)/aa),0,this.samples.length-2)}at(t){const e=this.index(t),a=this.samples[e],o=this.samples[e+1],c=$t((t-a.s)/aa,0,1);return{s:t,x:Zt(a.x,o.x,c),y:Zt(a.y,o.y,c),z:Zt(a.z,o.z,c),h:Zt(a.h,o.h,c),k:Zt(a.k,o.k,c),w:Zt(a.w,o.w,c),lvl:a.lvl,bl:Zt(a.bl,o.bl,c),br:Zt(a.br,o.br,c)}}point(t,e){const a=this.at(t);return{x:a.x+Math.cos(a.h)*e,y:a.y,z:a.z-Math.sin(a.h)*e,h:a.h,w:a.w}}project(t,e,a){const o=this.index(a),c=Math.max(0,o-9),u=Math.min(this.samples.length-2,o+9);let d=1/0,f=o;for(let _=c;_<=u+1;_++){const S=this.samples[_],A=(S.x-t)**2+(S.z-e)**2;A<d&&(d=A,f=_)}const h=this.samples[f],g=t-h.x,m=e-h.z,x=-Math.sin(h.h)*g-Math.cos(h.h)*m,M=Math.cos(h.h)*g-Math.sin(h.h)*m,y=1/Math.max(.35,1+h.k*M),E=$t(x*y,-aa,aa);return{s:h.s+E,t:M+.5*h.k*E*E}}iceAt(t,e){for(const a of this.ices){if(a.s0>t)break;if(t<=a.s1&&e>=a.t0&&e<=a.t1)return!0}return!1}nearby(t,e,a){const o=a*a;return this.samples.filter(c=>(c.x-t)**2+(c.z-e)**2<o)}ground(t,e,a){let o=1e-5,c=0,u=1e9,d=null;for(const M of a){const y=(M.x-t)**2+(M.z-e)**2;if(y<u&&(u=y,d=M),y<1e4){const E=1-y/1e4,_=E*E*E/(y*y*.01+4);o+=_,c+=_*M.y}}const f=Math.sqrt(u),h=d?d.w:5,g=(gn(t/95,e/95,this.seed+21)*15+gn(t/34,e/34,this.seed+22)*3.5-6)*he(16,95,f),m=(gn(t/9,e/9,this.seed+23)-.5)*.7*he(9,20,f),x=.55*(1-he(h+2,h+5.6,f));return{y:c/o+g+m-x,d:f,lvl:d?d.lvl:0}}}const ZA=1500;function KA(r){const t=Math.round(r*.08),e=11,a=t*e,o=new Float32Array(a),c=[1,.84,.95,.78];for(let d=0;d<e*4;d++){const f=Math.round(d*(t/4)+(Math.random()-.5)*r*7e-4),h=c[d%4]*(.88+Math.random()*.2);for(let g=0;g<r*.05;g++){const m=g/r,x=Math.sin(m*2*Math.PI*92)*Math.exp(-m*62)+Math.sin(m*2*Math.PI*196+.4)*Math.exp(-m*95)*.7+Math.sin(m*2*Math.PI*415)*Math.exp(-m*190)*.42+(Math.random()-.5)*Math.exp(-m*340)*.7+Math.sin(m*2*Math.PI*2350)*Math.exp(-m*900)*.16;o[((f+g)%a+a)%a]+=x*h}}let u=0;for(const d of o)u=Math.max(u,Math.abs(d));for(let d=0;d<a;d++)o[d]=Math.tanh(o[d]/u*1.5)*.8;return o}function QA(r){return r.replace(/\.[^/.]+$/,"").replace(/[_]+/g," ").trim()||"Аудиозапись"}class JA{on;tracks=[];trackIndex=0;shuffle=!1;parkedListen=!1;ctx=null;vol;hushed=!1;powered=!1;master;car;radioOut;userBus;analyser=null;fftBuf=new Uint8Array(64);specBins=new Uint8Array(8);mediaEl=null;mediaWired=!1;order=[];engine;whine;roll;skid;wind;wiper;horn;noise;onChange=null;muted=!1;constructor(t){this.vol={radio:t.radio,engine:t.engine},this.on=t.radioOn??!0,document.addEventListener("visibilitychange",this.vis)}setChangeListener(t){this.onChange=t}vis=()=>{this.ctx&&(document.hidden?this.ctx.suspend():this.ctx.resume())};ensureMedia(){if(!this.mediaEl){const t=new Audio;t.preload="auto",t.crossOrigin="anonymous",t.addEventListener("ended",()=>this.next(!0)),t.addEventListener("error",()=>{if(this.tracks.length===0)return;const e=this.trackIndex;this.next(!0),this.tracks.length>1&&e<this.tracks.length&&(this.tracks.splice(e,1),this.trackIndex>e&&this.trackIndex--),this.rebuildOrder(),this.onChange?.()}),t.addEventListener("loadedmetadata",()=>{const e=this.tracks[this.trackIndex];e&&(e.duration=t.duration||0),this.onChange?.()}),this.mediaEl=t}if(this.ctx&&!this.mediaWired)try{this.ctx.createMediaElementSource(this.mediaEl).connect(this.userBus),this.mediaWired=!0}catch{}return this.mediaEl}wake(){if(this.ctx){this.ctx.resume(),this.ensureMedia();return}const t=window.AudioContext??window.webkitAudioContext;if(t)try{this.ctx=new t({latencyHint:"interactive"}),this.wire(this.ctx),this.ensureMedia(),this.ctx.resume()}catch{this.ctx=null;return}}wire(t){const e=(b,R)=>{const P=t.createGain();return P.gain.value=b,P.connect(R),P},a=(b,R,P,z,F=0)=>{const X=t.createBiquadFilter();return X.type=b,X.frequency.value=R,X.Q.value=P,X.gain.value=F,X.connect(z),X},o=t.createDynamicsCompressor();o.threshold.value=-12,o.ratio.value=4,o.connect(t.destination),this.master=e(.95,o),this.car=e(this.vol.engine**1.5,this.master),this.radioOut=e(0,this.master),this.analyser=t.createAnalyser(),this.analyser.fftSize=128,this.analyser.smoothingTimeConstant=.72,this.radioOut.connect(this.analyser);const c=a("peaking",3600,.8,this.radioOut,1.6),u=a("lowshelf",95,.7,c,2.8);this.userBus=e(.95,u);const d=t.sampleRate*2;this.noise=t.createBuffer(1,d,t.sampleRate);const f=this.noise.getChannelData(0);let h=0;for(let b=0;b<d;b++){const R=Math.random()*2-1;h=h*.96+R*.04,f[b]=R*.5+h*3.2}const g=(b,R=1)=>{const P=t.createBufferSource();P.buffer=this.noise,P.loop=!0,P.playbackRate.value=R,P.connect(b),P.start(0,Math.random()*1.5)},m=KA(t.sampleRate),x=t.createBuffer(1,m.length,t.sampleRate);x.getChannelData(0).set(m);const M=e(0,this.car),y=a("lowpass",500,.8,M),E=t.createBufferSource();E.buffer=x,E.loop=!0,E.connect(y),E.start(),this.engine={src:E,lp:y,g:M};const _=e(0,this.car),S=t.createOscillator();S.type="triangle",S.connect(_),S.start(),this.whine={o:S,g:_};const A=(b,R,P,z=1)=>{const F=e(0,this.car),X=a(b,R,P,F);return g(X,z),{f:X,g:F}};this.roll=A("lowpass",240,.4,.7),this.skid=A("bandpass",950,.7),this.wind=A("bandpass",340,1.1,.8);const N=e(0,this.car),C=t.createOscillator();C.type="sawtooth",C.frequency.value=78,C.connect(a("lowpass",340,1,N)),C.start();const D=e(0,this.car);g(a("bandpass",1750,4,D)),this.wiper={m:N,r:D},this.horn=e(0,this.car);const w=a("lowpass",2600,.8,a("peaking",1200,1,this.horn,6));for(const b of[408,512]){const R=t.createOscillator();R.type="sawtooth",R.frequency.value=b,R.connect(w),R.start()}}rebuildOrder(){if(this.order=this.tracks.map((t,e)=>e),this.shuffle){const t=this.trackIndex;for(let a=this.order.length-1;a>0;a--){const o=Math.floor(Math.random()*(a+1));[this.order[a],this.order[o]]=[this.order[o],this.order[a]]}const e=this.order.indexOf(t);e>0&&([this.order[0],this.order[e]]=[this.order[e],this.order[0]])}}playCurrent(){const t=this.tracks[this.trackIndex];if(!t)return;const e=this.ensureMedia();e.src!==t.url&&(e.src=t.url),e.loop=!1,this.on&&e.play().catch(()=>{})}next(t=!1){if(this.tracks.length===0)return;if(t&&this.tracks.length===1){this.mediaEl&&(this.mediaEl.currentTime=0),this.playCurrent();return}t||this.rebuildOrder();const e=this.order.indexOf(this.trackIndex);this.trackIndex=this.order[(e+1)%this.order.length],this.playCurrent(),this.onChange?.()}prev(){if(this.tracks.length===0)return;const t=this.mediaEl;if(t&&t.currentTime>3){t.currentTime=0;return}this.rebuildOrder();const e=this.order.indexOf(this.trackIndex);this.trackIndex=this.order[(e-1+this.order.length)%this.order.length],this.playCurrent(),this.onChange?.()}syncMediaPlayback(t){if(!this.mediaEl)return;const e=t&&this.on&&this.tracks.length>0;e&&this.mediaEl.paused&&this.mediaEl.src?this.mediaEl.play().catch(()=>{}):!e&&!this.mediaEl.paused&&this.mediaEl.pause()}loadFiles(t){const e=[];for(const a of Array.from(t))!a.type.startsWith("audio/")&&!/\.(mp3|wav|ogg|oga|flac|m4a|aac|opus|webm)$/i.test(a.name)||e.push({name:QA(a.name),url:URL.createObjectURL(a),duration:0});return e.length?(this.wake(),this.parkedListen=!0,this.trackIndex=this.tracks.length,this.tracks.push(...e),this.on=!0,this.rebuildOrder(),this.cassetteClick(),this.playCurrent(),this.onChange?.(),e.length):0}setShuffle(t){this.shuffle=t,this.rebuildOrder(),this.onChange?.()}setMode(t){this.wake(),this.parkedListen=!0,this.click(),t==="off"?(this.on=!1,this.mediaEl?.pause()):this.tracks.length>0&&(this.on=!0,this.playCurrent()),this.onChange?.()}toggle(){this.wake(),this.parkedListen=!0,this.on=!this.on,this.click(),this.on?this.tracks.length>0&&this.playCurrent():this.mediaEl?.pause(),this.onChange?.()}position(){return this.mediaEl?this.mediaEl.currentTime:0}seek(t){if(!this.mediaEl||!Number.isFinite(t))return;const e=this.tracks[this.trackIndex];this.mediaEl.currentTime=$t(t,0,e?.duration||t)}face(){if(this.analyser&&this.on&&this.powered){this.analyser.getByteFrequencyData(this.fftBuf);for(let e=0;e<8;e++){const a=Math.floor(e*28/8)+1,o=Math.max(a+1,Math.floor((e+1)*28/8)+1);let c=0;for(let u=a;u<o;u++)c+=this.fftBuf[u];this.specBins[e]=Math.min(255,Math.round(c/(o-a)*1.25))}}else this.specBins.fill(0);const t=this.tracks[this.trackIndex];return{on:this.on&&this.powered,loaded:this.tracks.length>0,volume:this.vol.radio,label:t?`ТРЕК ${this.trackIndex+1}/${this.tracks.length}`:"НЕТ ДИСКА",sub:t?.name??"добавьте музыку",bins:this.specBins}}info(){const t=this.tracks[this.trackIndex];return{on:this.on,name:"Моя музыка",freq:this.tracks.length>0?`${this.trackIndex+1}/${this.tracks.length}`:"—",song:t?.name??"Добавьте свои файлы",trackCount:this.tracks.length,muted:this.muted}}setMuted(t){this.muted=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?0:.95,this.ctx.currentTime,.03)}setVolume(t,e){this.vol[t]=e,t==="engine"&&this.ctx&&!this.hushed&&this.car.gain.setTargetAtTime(e**1.5,this.ctx.currentTime,.05)}hush(t){this.hushed=t,this.ctx&&this.car.gain.setTargetAtTime(t?0:this.vol.engine**1.5,this.ctx.currentTime,.06)}rpm=850;update(t,e){const{ctx:a}=this;if(this.powered=e.play||this.parkedListen,this.syncMediaPlayback(this.powered),!a)return;const o=a.currentTime,c=(h,g,m=.06)=>h.setTargetAtTime(g,o,m);this.rpm=on(this.rpm,e.running?e.rpm:500,12,t);const u=this.rpm/ZA;c(this.engine.src.playbackRate,$t(u,.3,4),.03),c(this.engine.lp.frequency,330+e.gas*1250+this.rpm*.2),c(this.engine.g.gain,e.running?.34+e.gas*.24+this.rpm/6e3*.16:0,e.running?.05:.12),c(this.whine.o.frequency,90+e.speed*27),c(this.whine.g.gain,.02*he(9,20,e.speed)*(.5+e.gas*.5)),c(this.roll.g.gain,he(1,24,e.speed)*.5+Math.min(.5,e.bank*.8)*he(2,10,e.speed));const d=Math.min(1,Math.abs(Math.sin(e.slip))*1.7)*he(3,14,e.speed);c(this.skid.g.gain,d*(e.ice?.1:.42)+he(2,26,e.speed)*.035),c(this.skid.f.frequency,620+e.speed*26+d*420),c(this.wind.g.gain,(.05+e.wind*.22)*(.7+.3*Math.sin(o*.9))+he(10,28,e.speed)*.09),c(this.wind.f.frequency,300+130*Math.sin(o*.37)+e.speed*9),c(this.wiper.m.gain,e.wiper*.045,.03),c(this.wiper.r.gain,e.wiper*.055,.03),c(this.horn.gain,e.horn?.24:0,.012);const f=this.on&&this.powered&&this.tracks.length>0;c(this.radioOut.gain,f?this.vol.radio**1.5*(this.hushed?.65:1):0,.04)}burst(t,e,a,o,c,u=.8,d=0,f){const{ctx:h}=this;if(!h)return;const g=h.currentTime+d,m=h.createBufferSource();m.buffer=this.noise;const x=h.createBiquadFilter();x.type=a,x.Q.value=u,x.frequency.setValueAtTime(o,g),x.frequency.exponentialRampToValueAtTime(Math.max(30,c),g+t);const M=h.createGain();M.gain.setValueAtTime(1e-4,g),M.gain.exponentialRampToValueAtTime(e,g+.006),M.gain.exponentialRampToValueAtTime(1e-4,g+t),m.connect(x).connect(M).connect(f??this.car),m.start(g,Math.random()),m.stop(g+t+.05)}tone(t,e,a,o,c,u=0,d){const{ctx:f}=this;if(!f)return;const h=f.currentTime+u,g=f.createOscillator();g.type=t,g.frequency.setValueAtTime(e,h),g.frequency.exponentialRampToValueAtTime(Math.max(20,a),h+o);const m=f.createGain();m.gain.setValueAtTime(1e-4,h),m.gain.exponentialRampToValueAtTime(c,h+.005),m.gain.exponentialRampToValueAtTime(1e-4,h+o),g.connect(m).connect(d??this.car),g.start(h),g.stop(h+o+.05)}starter(){const{ctx:t}=this;if(!t)return;this.hush(!1);const e=t.currentTime+.22;this.tone("square",900,300,.03,.12,.05);const a=t.createGain(),o=t.createBiquadFilter();o.type="lowpass",o.frequency.value=1250,o.connect(a).connect(this.car),a.gain.setValueAtTime(1e-4,e);for(let c=0;c<9;c++){const u=e+c*.104;a.gain.linearRampToValueAtTime(.3,u+.035),a.gain.linearRampToValueAtTime(.09,u+.1)}a.gain.linearRampToValueAtTime(1e-4,e+1.02);for(const[c,u]of[[62,"sawtooth"],[187,"square"],[560,"sawtooth"]]){const d=t.createOscillator();d.type=u,d.frequency.setValueAtTime(c*.82,e);for(let h=0;h<9;h++)d.frequency.linearRampToValueAtTime(c*1.1,e+h*.104+.05),d.frequency.linearRampToValueAtTime(c*.92,e+h*.104+.104);const f=t.createGain();f.gain.value=c>500?.12:.5,d.connect(f).connect(o),d.start(e),d.stop(e+1.1)}}engineOn(){this.burst(.35,.4,"lowpass",900,120),this.tone("sine",95,48,.3,.5)}engineOff(){this.ctx&&this.engine.g.gain.setTargetAtTime(0,this.ctx.currentTime,.05)}stall(){for(let t=0;t<4;t++)this.tone("sine",78-t*8,40,.16,.4,.1+t*(.12+t*.03));this.burst(.5,.18,"bandpass",700,200,1,.55)}wiperTurn(){this.tone("sine",128,62,.075,.16),this.burst(.03,.05,"highpass",1800,1500)}click(){this.burst(.018,.22,"highpass",2600,2200,.8,0,this.master),this.tone("square",1500,500,.014,.05,0,this.master)}cassetteClick(){this.burst(.045,.24,"bandpass",1400,900,1.2,0,this.master),this.tone("triangle",420,190,.04,.12,.03,this.master)}rattle(t){for(let e=0;e<3;e++)this.burst(.028,.13*t,"bandpass",1300+Math.random()*1500,800,2.5,e*(.03+Math.random()*.035));this.tone("sine",66,36,.13,.34*t),this.burst(.09,.1*t,"lowpass",420,120,.8)}bank(t){this.burst(.42+t*.25,.75*t,"lowpass",1500,180),this.tone("sine",98,40,.22,.6*t)}crash(t,e){if(this.tone("sine",120,34,.32,.95*t),this.burst(.3,.75*t,"lowpass",e?900:3200,160),!e){for(const a of[431,677,1093])this.tone("triangle",a,a*.94,.22+Math.random()*.18,.13*t,.01);this.burst(.5,.2*t,"highpass",3600,5200,.7,.05)}}swish(){this.burst(.5,.4,"bandpass",1400,280,.9)}ding(t){const e=660*Math.pow(2,t/6);this.tone("sine",e,e,.24,.16,0,this.master),this.tone("sine",e*1.5,e*1.5,.42,.14,.09,this.master)}checkpoint(){[523,659,784,1047].forEach((t,e)=>{this.tone("triangle",t,t,.5,.17,e*.11,this.master),this.tone("sine",t*2,t*2,.32,.05,e*.11,this.master)})}dispose(){document.removeEventListener("visibilitychange",this.vis),this.mediaEl&&(this.mediaEl.pause(),this.mediaEl.src="");for(const t of this.tracks)URL.revokeObjectURL(t.url);this.ctx?.close()}}const Wn=48,vs=8,zo=Wn/vs,sf=60,$A=1.2,t5=7e3,R0=10,gf=1,hi=[.76,.8,.86],s_=[Bt(16726562),Bt(16758058),Bt(3133552),Bt(3838719),Bt(16736936)],r_=.0049,e5=768,n5=1452;class i5{constructor(t,e){this.u=t,this.props=xA(),this.terrainMat=iA(t,e.snow),this.roadMat=aA(t,e.road,e.roadN,e.snow),this.iceMat=sA(t),this.lineMat=oA(t),this.smokeMat=fA(t),this.propMat=Nf(t,this.props.tex),this.photoMat=Nf(t,e.photo);const a=new te(new Wo(2,2,2),nA(t));a.frustumCulled=!1,a.renderOrder=-10,this.scene.add(a);const o=[];for(let u=0;u<vs;u++)for(let d=0;d<vs;d++){const f=u*(vs+1)+d;o.push(f,f+vs+1,f+1,f+1,f+vs+1,f+vs+2)}this.gridIndex=new ln(new Uint16Array(o),1),this.treeGeo.setAttribute("position",new Ne([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),this.treeGeo.setIndex([0,1,2,0,2,3]),this.treeIb=new XS(this.treeBuf,R0,1),this.treeIb.setUsage(cc),this.treeGeo.setAttribute("iPos",new Bo(this.treeIb,3,0)),this.treeGeo.setAttribute("iSize",new Bo(this.treeIb,2,3)),this.treeGeo.setAttribute("iUv",new Bo(this.treeIb,4,5)),this.treeGeo.setAttribute("iTint",new Bo(this.treeIb,1,9)),this.treeGeo.instanceCount=0;const c=new te(this.treeGeo,lA(t,e.trees));c.frustumCulled=!1,c.renderOrder=2,c.layers.enable(gf),this.scene.add(c)}u;scene=new Np;props;propMat;photoMat;road;terrainMat;roadMat;iceMat;lineMat;smokeMat;parked=null;chunks=new Map;strips=new Map;treeGeo=new vp;treeBuf=new Float32Array(t5*R0);treeIb;gridIndex;dirty=!1;setParked(t,e){this.parked={geo:t,mat:e}}reset(t){for(const e of this.chunks.values())this.scene.remove(e.mesh),e.mesh.geometry.dispose();this.chunks.clear();for(const e of this.strips.values())this.drop(e);this.strips.clear(),this.road=t,this.dirty=!0}drop(t){this.scene.remove(t.group);for(const e of t.own)e.dispose()}update(t,e,a,o){const c=Math.min(330,this.u.uFog.value+24);this.road.ensure(a+c*2+90),this.road.prune(a-230);const u=Math.floor((a-130)/sf),d=Math.floor((a+c)/sf);for(let E=u;E<=d;E++)this.strips.has(E)||this.strips.set(E,this.buildStrip(E));for(const[E,_]of this.strips)(E<u-1||E>d+3)&&(this.drop(_),this.strips.delete(E));const f=this.road.at(a).h,h=-Math.sin(f),g=-Math.cos(f),m=Math.ceil(c/Wn),x=Math.floor(t/Wn),M=Math.floor(e/Wn),y=[];for(let E=M-m;E<=M+m;E++)for(let _=x-m;_<=x+m;_++){const S=(_+.5)*Wn-t,A=(E+.5)*Wn-e,N=Math.hypot(S,A);N>c+Wn*.7||S*h+A*g<-110||this.chunks.has(`${_},${E}`)||y.push({i:_,j:E,d:N})}y.sort((E,_)=>E.d-_.d);for(const E of y.slice(0,o))this.chunks.set(`${E.i},${E.j}`,this.buildChunk(E.i,E.j)),this.dirty=!0;for(const[E,_]of this.chunks){const S=_.mesh.position.x+Wn/2-t,A=_.mesh.position.z+Wn/2-e;(Math.hypot(S,A)>c+Wn*2||S*h+A*g<-200)&&(this.scene.remove(_.mesh),_.mesh.geometry.dispose(),this.chunks.delete(E),this.dirty=!0)}if(this.dirty){this.dirty=!1;let E=0;for(const _ of this.chunks.values()){const S=Math.min(_.trees.length,this.treeBuf.length-E);for(let A=0;A<S;A++)this.treeBuf[E+A]=_.trees[A];E+=S}this.treeGeo.instanceCount=E/R0,this.treeIb.needsUpdate=!0}}*visible(){for(const t of this.strips.values())yield t}buildChunk(t,e){const{road:a}=this,o=t*Wn,c=e*Wn,u=a.nearby(o+Wn/2,c+Wn/2,100+Wn*.75),d=vs+3,f=new Float32Array(d*d);for(let y=0;y<d;y++)for(let E=0;E<d;E++)f[y*d+E]=a.ground(o+(E-1)*zo,c+(y-1)*zo,u).y;const h=vs+1,g=new Float32Array(h*h*3),m=new Float32Array(h*h*3);for(let y=0;y<h;y++)for(let E=0;E<h;E++){const _=y*h+E,S=(y+1)*d+E+1;g[_*3]=E*zo,g[_*3+1]=f[S],g[_*3+2]=y*zo;const A=(f[S-1]-f[S+1])/(2*zo),N=(f[S-d]-f[S+d])/(2*zo),C=Math.hypot(A,1,N);m[_*3]=A/C,m[_*3+1]=1/C,m[_*3+2]=N/C}const x=new Yn;x.setAttribute("position",new ln(g,3)),x.setAttribute("normal",new ln(m,3)),x.setIndex(this.gridIndex),x.computeBoundingSphere();const M=new te(x,this.terrainMat);return M.position.set(o,0,c),this.scene.add(M),{mesh:M,trees:this.plant(t,e,o,c,u)}}plant(t,e,a,o,c){const u=[],{road:d}=this,f=ws(En(t,e,d.seed)*4294967296>>>0),h=(m,x,M,y,E,_)=>{const S=E[Math.floor(f()*E.length)],A=f()<.5,N=y*S.aspect*(.92+f()*.16);u.push(m,x,M,N,y,A?S.u1:S.u0,S.v0,A?S.u0:S.u1,S.v1,_)},g=8;for(let m=0;m<g;m++)for(let x=0;x<g;x++){const M=a+(x+f())/g*Wn,y=o+(m+f())/g*Wn,E=f(),_=d.ground(M,y,c),S=ti(_.lvl);if(_.d<(d.wild?S.halfWidth*.8+3.4:S.halfWidth+5.2))continue;const A=gn(M/62,y/62,d.seed+50),N=1.02-S.forest;let C=(he(N-.1,N+.2,A)*.9+.015)*(this.road.wild?1.85:1);if(_.d>190&&(C*=.4),E>C){E>.965&&_.d<60&&h(M,_.y-.12,y,1.5+f()*1.3,Lr.bush,.8+f()*.3);continue}const D=f(),[w,b]=S.trees,R=.72+f()*.36;D<w?h(M,_.y-.35,y,6.5+f()*f()*11,Lr.fir,R):D<w+b?h(M,_.y-.3,y,12+f()*7,Lr.pine,R):h(M,_.y-.25,y,8+f()*6.5,Lr.birch,R),f()<.22&&h(M+(f()-.5)*4,_.y-.2,y+(f()-.5)*4,1.8+f()*2.4,f()<.6?Lr.fir:Lr.bush,R)}for(let m=0;m<2;m++){const x=a+f()*Wn,M=o+f()*Wn,y=d.ground(x,M,c),E=ti(y.lvl).forest;y.d>105&&gn(x/120,M/120,d.seed+60)>.6-E*.35&&h(x,y.y-.8,M,11+f()*5,Lr.line,.8)}return u}buildStrip(t){const{road:e}=this,a=Math.max(t*sf,e.firstS+aa),o=(t+1)*sf,c=e.at(a),u=new bn;u.position.set(c.x,0,c.z),this.scene.add(u);const d={group:u,lamps:[],glows:[],own:[],smoke:[]},f=(_,S,A=!1)=>{const N=new te(_,S);return A&&N.layers.enable(gf),u.add(N),d.own.push(_),N},h=e.nearby(c.x,c.z,185);this.surface(e,a,o,c,h,f);const g=[],m=[],x=[];for(const _ of e.ices){if(_.s0<a||_.s0>=o)continue;const S=Math.ceil((_.s1-_.s0)/2),A=g.length/3;for(let N=0;N<=S;N++){const C=Zt(_.s0,_.s1,N/S),D=e.at(C);for(let w=0;w<=3;w++){const b=Zt(_.t0,_.t1,w/3);g.push(D.x+Math.cos(D.h)*b-c.x,D.y+.085,D.z-Math.sin(D.h)*b-c.z),m.push(w/3*2-1,N/S*2-1)}}for(let N=0;N<S;N++)for(let C=0;C<3;C++){const D=A+N*4+C;x.push(D,D+1,D+4,D+1,D+5,D+4)}}if(x.length){const _=new Yn;_.setAttribute("position",new Ne(g,3)),_.setAttribute("uv",new Ne(m,2)),_.setIndex(x),f(_,this.iceMat).renderOrder=1}const M=new be(this.props.white),y=new be(_a.white),E=[];if(this.furnish(d,M,y,E,t,a,o,c,h,f),M.i.length&&f(M.build(),this.propMat,!0),y.i.length&&f(y.build(),this.photoMat,!0),d.smoke.length){const S=d.smoke.length/3,A=new vp;A.setAttribute("position",new Ne(new Float32Array(12),3)),A.setAttribute("corner",new Ne([-1,0,1,0,1,1,-1,1],2)),A.setIndex([0,1,2,0,2,3]);const N=new Float32Array(S*12*3),C=new Float32Array(S*12*2);for(let w=0;w<S;w++)for(let b=0;b<12;b++){const R=w*12+b;for(let P=0;P<3;P++)N[R*3+P]=d.smoke[w*3+P];C[R*2]=(b+En(w,b,t))/12,C[R*2+1]=En(b,w,t+7)}A.setAttribute("iPos",new Br(N,3)),A.setAttribute("iSeed",new Br(C,2)),A.instanceCount=S*12;const D=new te(A,this.smokeMat);D.frustumCulled=!1,D.renderOrder=4,u.add(D),d.own.push(A)}if(E.length){const _=new Yn;_.setAttribute("position",new Ne(E,3)),u.add(new FS(_,this.lineMat)),d.own.push(_)}return d}surface(t,e,a,o,c,u){const d=Math.max(1,Math.round((a-e)/$A)),f=(a-e)/d,h=t.wild?[4.4,3.5,2.9,2.4,1.95,1.55,1.2,.9,.55,.22]:[6,4.4,3.4,2.7,2.1,1.65,1.25,.9,.55,.22],g=[.94,.7,.46,.22],m=(h.length+g.length)*2+1,x=(P,z,F,X,V,it)=>{const $=Zt(it,X,.6)+V*.5;let G;P<.95?G=X+.05+(.86*V-.05)*he(.08,.95,P):P<1.9?G=X+V*(.86+.14*he(.95,1.9,P)):P<3.4?G=Zt(X+V,$,he(1.9,3.4,P)):G=Zt($,it,(P-3.4)/2.6);const k=(gn(F*.85+z*40,P*1.5,71)-.5)*.42+(gn(F*2.3+z*9,P*3.4,72)-.5)*.2;return G+k*he(.12,.8,P)*(1-he(3.8,5.8,P))*(V+.12)},M=new Float32Array((d+3)*m*3),y=new Float32Array((d+3)*m),E=new Float32Array((d+3)*2),_=new Float32Array(d+3);for(let P=-1;P<=d+1;P++){const z=e+P*f,F=t.at(z),X=Math.cos(F.h),V=-Math.sin(F.h),it=t.ground(F.x-X*(F.w+6),F.z-V*(F.w+6),c).y-.4,$=t.ground(F.x+X*(F.w+6),F.z+V*(F.w+6),c).y-.4;E[(P+1)*2]=X,E[(P+1)*2+1]=V,_[P+1]=z;let G=0;const k=(Q,et)=>{const st=((P+1)*m+G)*3;M[st]=F.x+X*Q-o.x,M[st+1]=et,M[st+2]=F.z+V*Q-o.z,y[(P+1)*m+G++]=Q/F.w};for(const Q of h)k(-(F.w+Q),x(Q,0,z,F.y,F.bl,it));for(const Q of g)k(-Q*F.w,F.y+.06-.03*Q);k(0,F.y+.06);for(const Q of[...g].reverse())k(Q*F.w,F.y+.06-.03*Q);for(const Q of[...h].reverse())k(F.w+Q,x(Q,1,z,F.y,F.br,$))}const S=(d+1)*m,A=new Float32Array(S*3),N=new Float32Array(S*3),C=new Float32Array(S*2),D=new Float32Array(S*2),w=(P,z,F)=>M[(P*m+z)*3+F];for(let P=0;P<=d;P++)for(let z=0;z<m;z++){const F=P*m+z,X=P+1,V=Math.max(0,z-1),it=Math.min(m-1,z+1),$=w(X,it,0)-w(X,V,0),G=w(X,it,1)-w(X,V,1),k=w(X,it,2)-w(X,V,2),Q=w(X+1,z,0)-w(X-1,z,0),et=w(X+1,z,1)-w(X-1,z,1),st=w(X+1,z,2)-w(X-1,z,2),I=G*st-k*et,W=k*Q-$*st,lt=$*et-G*Q,j=Math.sign(W)/(Math.hypot(I,W,lt)||1);for(let ft=0;ft<3;ft++)A[F*3+ft]=w(X,z,ft);N[F*3]=I*j,N[F*3+1]=W*j,N[F*3+2]=lt*j,C[F*2]=y[X*m+z],C[F*2+1]=_[X],D[F*2]=E[X*2],D[F*2+1]=E[X*2+1]}const b=[];for(let P=0;P<d;P++)for(let z=0;z<m-1;z++){const F=P*m+z;b.push(F,F+1,F+m,F+1,F+m+1,F+m)}const R=new Yn;R.setAttribute("position",new ln(A,3)),R.setAttribute("normal",new ln(N,3)),R.setAttribute("uv",new ln(C,2)),R.setAttribute("across",new ln(D,2)),R.setIndex(b),u(R,this.roadMat)}furnish(t,e,a,o,c,u,d,f,h,g){const{road:m,props:x}=this,M=ws(En(c,5,m.seed)*4294967296>>>0),y=x.uv,E=(C,D,w=0,b=0)=>{const R=m.point(C,D);return e.at(R.x-f.x,R.y+w,R.z-f.z,R.h+b),a.at(R.x-f.x,R.y+w,R.z-f.z,R.h+b),R},_=(C,D)=>{for(let w=Math.ceil(u/C);w*C<d;w++)D(w*C,w)},S=(C,D)=>{const w=m.point(C,D);return m.ground(w.x,w.z,h).y-w.y};for(let C=0;C<2;C++){const D=En(c,20+C,m.seed);if(D>.42)continue;const w=m.point(u+D*130,(C?1:-1)*(150+D*420)),b=m.ground(w.x,w.z,h).y;t.glows.push({x:w.x,y:b+2.5+D*7,z:w.z,size:.3,col:D<.12?[3.2,3.6,4.4]:[7.5,3.8,1.25]})}_(m.wild?60:24,(C,D)=>{for(const w of[-1,1]){const b=m.at(C),R=w<0?b.bl:b.br;E(C,w*(b.w+1.5),R*.7);const P=(En(D,w,4)-.5)*.12;e.m.multiply(new He().makeRotationZ(P)),e.cyl([0,-.4,0],[0,.8,0],.056,.05,10,Bt(14278116)),e.cyl([0,.52,0],[0,.7,0],.057,.055,10,Bt(1184535)),e.ball(0,.81,0,.064,.035,.064,8,hi),e.quad([-.032,.55,.059],[.032,.55,.059],[.032,.67,.059],[-.032,.67,.059],w>0?Bt(16730658):Bt(16118502),{emit:-9})}});const A=7.1;_(42,(C,D)=>{const w=m.at(C).w+7.4,b=S(C,w);E(C,w,b);const R=(En(D,3,8)-.5)*.3;e.cyl([0,-.6,0],[R,7.7,0],.15,.105,10,Bt(5918533)),e.cyl([.85,-.6,.1],[.75,1.9,.02],.13,.12,8,Bt(9276294)),e.box(R,A,0,2,.12,.11,Bt(4866104),{top:hi});for(const V of[-.85,0,.85])e.cyl([V+R,A+.05,0],[V+R,A+.25,0],.045,.03,8,Bt(12174031));const P=m.at(C+42).w+7.4,z=m.point(C,w),F=m.point(C+42,P),X=S(C+42,P);for(const V of[-.85,0,.85]){const it=[z.x+Math.cos(z.h)*V-f.x,z.y+b+A+.26,z.z-Math.sin(z.h)*V-f.z],$=[F.x+Math.cos(F.h)*V-f.x,F.y+X+A+.26,F.z-Math.sin(F.h)*V-f.z];for(let G=0;G<12;G++)for(const k of[G/12,(G+1)/12])o.push(Zt(it[0],$[0],k),Zt(it[1],$[1],k)-Math.sin(k*Math.PI)*.9,Zt(it[2],$[2],k))}});const N=(C,D,w,b=.92,R=1.55)=>{E(C,D,S(C,D)*.5),e.cyl([0,-.3,-.05],[0,R+b*.92,-.05],.034,.034,8,Bt(9278104)),e.quad([-b/2,R,0],[b/2,R,0],[b/2,R+b,0],[-b/2,R+b,0],[1,1,1],{uv:w,emit:-5}),e.ball(0,R+b+.01,-.02,b*.2,.05,.05,8,hi)};for(const C of m.bends){const D=1/Math.abs(C.k);if(D>78)continue;const w=C.s0-26;if(w>=u&&w<d&&w>14&&N(w,m.at(w).w+2.6,C.k>0?y.curveL:y.curveR),D<60){const b=C.k>0?1:-1;for(let R=C.s0+12;R<C.s1+5;R+=11)R<u||R>=d||N(R,b*(m.at(R).w+2.1),C.k>0?y.chevL:y.chevR,.82,.85)}}for(const C of m.spans){const D=ti(C.lvl),w=C.s0+46;if(w>=u&&w<d){const P=m.at(w).w+2.6;D.moose>0?N(w,P,y.moose,1.1):D.wind>.5?N(w,P,y.wind,1.1):D.ice>0&&N(w,P,y.slip,1.1)}for(const P of C.s0===0?[C.s1-112,30]:[C.s1-112])if(P>=u&&P<d){const z=m.at(P).w+2.9;E(P,z,S(P,z)*.5);for(const F of[-1,1])e.cyl([F*.62,-.3,-.04],[F*.62,2.25,-.04],.032,.032,8,Bt(9278104));e.quad([-.8,1.72,0],[.8,1.72,0],[.8,2.2,0],[-.8,2.2,0],[1,1,1],{uv:y[`town${(C.lvl+(P===30?3:0))%4}`],emit:-5}),e.rbox(0,2.225,-.01,1.5,.055,.05,.022,hi)}C.s0+D.length*.42;const b=[];for(const P of[-88,-62,-36,-10,16,42])b.push(C.s1+P);C.s0===0&&b.push(14,40,66);const R=[];for(const P of[-96,-72,-48,-24,24,48])R.push(C.s1+P);C.s0===0&&R.push(22,50);for(const P of[])if(!(P<u||P>=d))for(const z of[-1,1])M()<.8&&this.house(t,e,a,E,P+M()*5,z*(m.at(P).w+15+M()*7),z,S,M);C.s1>=u&&C.s1<d&&this.gate(e,o,E,C.s1,C.lvl+1,f,t,g)}_(34,(C,D)=>{ti(m.at(C).lvl);const w=m.spans.find(b=>C>=b.s0&&C<b.s1);!w||C<90||w.s1-C<125||C-w.s0<70})}house(t,e,a,o,c,u,d,f,h){const g=f(c,u),m=o(c,u,g,d>0?-Math.PI/2:Math.PI/2),x=6.4+h()*2.4,M=x/2,y=I=>(I-e5)*r_,E=I=>(n5-I)*r_,_=.72+h()*.4,S=[[_,_,_],[_*.74,_*.86,_],[_,_*.9,_*.72],[_*.8,_*.92,_*.8]][Math.floor(h()*4)];a.quad([y(20),0,M],[y(1518),0,M],[y(1518),E(81),M],[y(20),E(81),M],S,{uv:_a.izba});const A=y(1338),N=E(792),C=_a.logs,D=Math.round(x/1.6),w=[S[0]*.8,S[1]*.8,S[2]*.8];for(const I of[-1,1])for(let W=0;W<4;W++)for(let lt=0;lt<D;lt++){const j=Zt(-M,M,lt/D),ft=Zt(-M,M,(lt+1)/D),yt=Zt(-.7,N,W/4),ht=Zt(-.7,N,(W+1)/4),dt=(lt+W)%2===0,Tt={uv:{u0:dt?C.u0:C.u1,v0:C.v0,u1:dt?C.u1:C.u0,v1:C.v1}};I>0?a.quad([A,yt,ft],[A,yt,j],[A,ht,j],[A,ht,ft],w,Tt):a.quad([-A,yt,j],[-A,yt,ft],[-A,ht,ft],[-A,ht,j],w,Tt)}a.quad([A,-.7,-M],[-A,-.7,-M],[-A,N,-M],[A,N,-M],[w[0]*.3,w[1]*.3,w[2]*.3]),e.quad([y(20),-.7,M-.01],[y(1518),-.7,M-.01],[y(1518),.02,M-.01],[y(20),.02,M-.01],hi),e.tri([-A,N,-M],[0,E(130),-M],[A,N,-M],Bt(2760987));const b=y(1500),R=E(742),P=E(104),z=[[-b+.12,R-.02],[-b,R+.05],[-b+.04,R+.2],[-b+.3,R+.4],[-b*.5,Zt(R,P,.5)+.22],[-.35,P-.06],[0,P+.06],[.35,P-.06],[b*.5,Zt(R,P,.5)+.22],[b-.3,R+.4],[b-.04,R+.2],[b,R+.05],[b-.12,R-.02]],F=7,X=e.p.length/3,V=Math.floor(h()*1e3);for(let I=0;I<=F;I++){const W=Zt(-M-.45,M-.03,I/F);z.forEach(([lt,j],ft)=>{const yt=z[Math.max(0,ft-1)],ht=z[Math.min(z.length-1,ft+1)],dt=I===F?0:(gn(lt*1.3,W*.9,V)-.5)*.16;e.vert([lt,j+dt,W],[-(ht[1]-yt[1]),ht[0]-yt[0],0],hi,this.props.white[0],this.props.white[1],0)})}for(let I=0;I<F;I++)for(let W=0;W<z.length-1;W++){const lt=X+I*z.length+W;e.i.push(lt,lt+z.length,lt+1,lt+1,lt+z.length,lt+z.length+1)}const it=Bt(3813160);e.quad([-b+.1,R-.03,M-.05],[-b+.1,R-.03,-M-.4],[0,P-.2,-M-.4],[0,P-.2,M-.05],it),e.quad([b-.1,R-.03,-M-.4],[b-.1,R-.03,M-.05],[0,P-.2,M-.05],[0,P-.2,-M-.4],it);const $=A*.4,G=Zt(P,R,.35);e.box($,G+.5,-M*.25,.62,1.9,.62,[1,1,1],{uv:this.props.uv.brick}),e.rbox($,G+1.52,-M*.25,.74,.2,.74,.09,hi);const k=h()<.88;let Q=0;if(_a.panes.forEach((I,W)=>{const[lt,j,ft,yt]=I.px,ht=k&&h()<(W===3?.3:.8);ht&&Q++;const dt=1.5+h()*1.3,Tt=ht?[2.3*dt,1.45*dt,.72*dt]:[.05,.06,.08];a.quad([y(lt),E(yt),M+.02],[y(ft),E(yt),M+.02],[y(ft),E(j),M+.02],[y(lt),E(j),M+.02],Tt,{uv:I.uv,emit:ht?1:0})}),Q){const I=d>0?-1:1,W=Math.cos(m.h)*I,lt=-Math.sin(m.h)*I,j=1.7*Q;t.lamps.push({x:m.x+W*(M+.2),y:m.y+g+1.6,z:m.z+lt*(M+.2),s:c,col:[j,j*.52,j*.19],rad:15,dir:[W,-.15,lt],cone:-.15})}if(k){const I=new tt($,G+1.75,-M*.25).applyMatrix4(e.m);t.smoke.push(I.x,I.y,I.z)}const et=Math.floor(h()*1e3);if(h()<.6){const I=Bt(4010024),W=Bt(11109720);for(let lt=0;lt<4;lt++)for(let j=0;j<7;j++){const ft=En(j,lt,et),yt=-A-.3-j*.2-lt%2*.1,ht=.082+ft*.018,dt=.65+ft*.6;e.loft([{p:[yt,.02+lt*.172,M-.3+ft*.05],rx:ht,ry:ht,c:[W[0]*dt,W[1]*dt,W[2]*dt]},{p:[yt,.02+lt*.172,M-.33],rx:ht,ry:ht,c:I},{p:[yt,.02+lt*.172,M-.85],rx:ht,ry:ht,c:I}],[1,0,0],8,I)}e.rbox(-A-.95,.72,M-.58,1.62,.17,.66,.075,hi)}if(h()<.5){const I=A*.42;for(const W of[-1,1])e.cyl([I+W*.6,-.3,M+.42],[I+W*.6,.4,M+.42],.09,.09,8,Bt(4010024));e.rbox(I,.43,M+.42,1.5,.05,.3,.015,Bt(4864556)),e.rbox(I,.495,M+.42,1.46,.09,.28,.04,hi)}if(h()<.32){const I=(h()-.5)*5,W=M+1.7+h()*.8;e.ball(I,.3,W,.42,.4,.42,14,hi),e.ball(I,.88,W,.3,.29,.3,12,hi),e.ball(I,1.31,W,.2,.2,.2,12,hi),e.cyl([I,1.32,W+.18],[I,1.3,W+.37],.03,.004,6,Bt(13656092)),e.cyl([I,1.47,W],[I,1.7,W],.15,.12,10,Bt(6119526));for(const lt of[-1,1])e.cyl([I+lt*.26,.96,W],[I+lt*.64,1.2,W+.06],.012,.008,5,Bt(2826522))}if(this.parked&&h()<.36){const I=new tt(A+2.5+h()*.8,.02,M-2+h()*1.5).applyMatrix4(e.m),W=new te(this.parked.geo,this.parked.mat);W.position.copy(I),W.rotation.y=m.h+(d>0?-Math.PI/2:Math.PI/2)+(h()-.5)*.3,W.layers.enable(gf),t.group.add(W)}const st=Math.abs(u)-this.road.at(c).w-6.4;if(st>M+1){const I=-g*.4,W=[.16*S[0],.15*S[1],.135*S[2]];for(const lt of[-1,1]){const j=lt*5.3;for(const ft of[.32,.78])e.box(j,I+ft,st-.04,7.4,.08,.05,W,{top:hi});for(let ft=0;ft<40;ft++){const yt=En(ft,Math.round(c)+lt,12);if(yt<.04)continue;const ht=j-3.6+ft*.185,dt=1.02+yt*.1,Tt=.75+yt*.5;e.box(ht,I+dt/2-.2,st+.01,.105,dt+.4,.024,[W[0]*Tt,W[1]*Tt,W[2]*Tt],{top:hi})}for(const ft of[-3.75,0,3.75])e.cyl([j+ft,I-.4,st-.09],[j+ft,I+1.12,st-.09],.07,.065,8,W)}}}busStop(t,e,a,o){const c=this.props.uv,u=this.road.at(a).w+4.6;e(a,u,o(a,u)*.5,-Math.PI/2);const d={uv:c.concrete};t.quad([-2.2,0,-.9],[2.2,0,-.9],[2.2,2.4,-.9],[-2.2,2.4,-.9],[1,1,1],{uv:c.mosaic});for(const f of[-1,1])t.box(f*2.2,1.2,-.2,.16,2.4,1.6,[1,1,1],d);t.box(0,2.5,-.1,5,.18,2.2,[.9,.9,.9],d),t.rbox(0,2.7,-.1,4.9,.26,2.1,.12,hi),t.rbox(0,.5,-.55,3.4,.07,.4,.02,Bt(5914672)),t.rbox(0,.565,-.55,3.3,.08,.36,.035,hi),t.cyl([3.2,-.3,.8],[3.2,2.9,.8],.035,.035,8,Bt(9146521)),t.quad([2.9,2,.86],[3.5,2,.86],[3.5,2.9,.86],[2.9,2.9,.86],[1,1,1],{uv:c.bus,emit:-5})}gate(t,e,a,o,c,u,d,f){const h=this.road.at(o).w+2.2,g=6,m=a(o,0);for(const A of[-1,1])t.cyl([A*h,-.4,0],[A*h,g+.3,0],.12,.09,10,Bt(5063225));const x=34,M=A=>g-Math.sin(A*Math.PI)*.75;for(let A=0;A<=x;A++){const N=A/x,C=Zt(-h,h,N);if(A<x)for(const w of[N,(A+1)/x]){const b=Zt(-h,h,w);e.push(m.x+Math.cos(m.h)*b-u.x,m.y+M(w),m.z-Math.sin(m.h)*b-u.z)}if(A===0||A===x)continue;const D=s_[A%s_.length];t.ball(C,M(N)-.09,.03,.05,.075,.05,8,[D[0]*9,D[1]*9,D[2]*9],1.01+A%4),A%3===0&&d.glows.push({x:m.x+Math.cos(m.h)*C,y:m.y+M(N)-.1,z:m.z-Math.sin(m.h)*C,size:.22,col:[D[0]*1.6,D[1]*1.6,D[2]*1.6]})}const y=_A(`УРОВЕНЬ ${c+1}  ${ti(c).name.toUpperCase()}`),E=this.propMat.clone();E.uniforms={...this.u,uMap:{value:y}};const _=new be([.02,.5]);_.at(m.x-u.x,m.y,m.z-u.z,m.h);const S=3.5;_.quad([-S,4.12,.02],[S,4.12,.02],[S,5.02,.02],[-S,5.02,.02],[1,1,1],{uv:{u0:0,v0:0,u1:1,v1:1},emit:-1.6}),f(_.build(),E),d.own.push(y,E);for(const A of[-1,1])for(const N of[4.12,5.02]){const C=A*S,D=A*h;e.push(m.x+Math.cos(m.h)*C-u.x,m.y+N,m.z-Math.sin(m.h)*C-u.z),e.push(m.x+Math.cos(m.h)*D-u.x,m.y+N+.35,m.z-Math.sin(m.h)*D-u.z)}}}const zr=Bt(14870768),h2=Bt(1513242),a5=Bt(10133672),xf=Bt(1712168),Ip=[26,21,13],Fp=[2.6,.12,.05],_p=r=>2.06-(r-1066)/846*4.12,s5=r=>(726-r)/292*1.42,r5=[[1070,640],[1070,612],[1080,606],[1077,565],[1084,550],[1102,541],[1222,525],[1262,482],[1290,453],[1312,443],[1370,438],[1470,436],[1550,439],[1588,447],[1625,480],[1672,519],[1700,529],[1800,537],[1868,549],[1890,558],[1897,572],[1897,612],[1910,622],[1910,645],[1893,652],[1880,664],[1700,678],[1360,678],[1150,664],[1100,655]].map(([r,t])=>[_p(r),s5(t)]),o5=(()=>{const r=[[.38,1.42],[.47,1.39],[.535,1.3],[.63,.98],[.7,.9],[.775,.8],[.805,.66],[.81,.5],[.8,.4],[.74,.32],[.6,.28]];return[...r,...[...r].reverse().map(([t,e])=>[-t,e])]})();function o_(r,t=!0){const e=[_p(1265),_p(1789)],a=vf((y,E,_)=>{let S=Pa(Kx(_,E,r5),Kx(y,E,o5),.09);for(const A of e){const N=Math.hypot(_-A,E-.29)-.29,C=Math.abs(Math.abs(y)-.67)-.1;S=Math.min(S,Math.max(N,C))}return S},[-.95,-.08,-2.2],[.95,1.52,2.2],.055,()=>{},0).toNonIndexed(),o=a.getAttribute("position"),c=a.getAttribute("normal"),u=a.getAttribute("uv"),d=a.getAttribute("color"),{side:f,front:h,rear:g}=_a.car;for(let y=0;y<o.count;y+=3){const E=(c.getZ(y)+c.getZ(y+1)+c.getZ(y+2))/3,_=(c.getY(y)+c.getY(y+1)+c.getY(y+2))/3,S=(o.getY(y)+o.getY(y+1)+o.getY(y+2))/3,A=Math.abs(c.getX(y)+c.getX(y+1)+c.getX(y+2))/3,N=_>.72&&S>.7,C=!N&&Math.abs(E)>A*1.15+Math.max(0,-_),D=C?E<0?h:g:f;for(let w=y;w<y+3;w++){const b=o.getX(w),R=$t(o.getY(w)/1.42,.004,.996);if(N){u.setXY(w,_a.white[0],_a.white[1]);const F=t?_>.93?1:.25:_>.8?1:.7;d.setXYZ(w,Zt(.42*r[0],zr[0],F),Zt(.37*r[1],zr[1],F),Zt(.27*r[2],zr[2],F));continue}const P=C?E<0?.5-b/1.69:.5+b/1.625:(2.06-o.getZ(w))/4.12,z=$t(P,.004,.996);u.setXY(w,Zt(D.u0,D.u1,z),Zt(D.v0,D.v1,R)),d.setXYZ(w,r[0],r[1],r[2])}}a.deleteAttribute("surf");const m=new be(_a.white);for(const y of[-1,1]){for(const[E,_]of[[.665,.074],[.482,.074]])m.at(y*E,.63,-2,Math.PI),m.lathe([[_,-.02],[_,.02],[0,.034]],14,t?Ip:[.2,.2,.2],t?1:0);m.home().rbox(y*.7,.67,2.03,.1,.27,.05,.015,t?Fp:[.12,.01,.01],{emit:t?1:0})}const x=m.build().toNonIndexed(),M=new Yn;for(const y of["position","normal","color","uv","emit"]){const E=a.getAttribute(y),_=x.getAttribute(y),S=new Float32Array(E.array.length+_.array.length);S.set(E.array),S.set(_.array,E.array.length),M.setAttribute(y,new ln(S,E.itemSize))}return M}function l5(r){const t=Bt(7043680);r.rbox(0,1.02,.05,1.86,1.05,4.2,.16,t,{seg:3}),r.rbox(0,1.55,.1,1.72,.85,4,.2,t,{seg:3}),r.rbox(0,1.98,.1,1.52,.12,3.7,.055,zr);for(const e of[-1,1]){r.rbox(e*.41,1.53,-1.91,.7,.44,.02,.008,xf),r.rbox(e*.41,1.53,2.1,.6,.4,.02,.008,xf);for(const a of[-1.2,-.2,.8])r.rbox(e*.862,1.52,a,.02,.4,.72,.008,xf);r.at(e*.62,.92,-2.05,Math.PI).lathe([[.115,-.03],[.115,.012],[.095,.02]],14,a5),r.lathe([[.094,.004],[.094,.014],[0,.03]],14,Ip,1),r.home().rbox(e*.8,.92,2.15,.1,.24,.04,.012,Fp,{emit:1});for(const a of[-1.3,1.25])r.cyl([e*.7,.36,a],[e*.94,.36,a],.37,.36,18,h2)}r.rbox(0,.52,-2.12,1.75,.14,.1,.03,Bt(2369323)),r.rbox(0,.52,2.16,1.7,.12,.08,.03,Bt(2369323))}function c5(r){const t=Bt(4156566);r.rbox(0,1.12,-2.45,1.5,.78,1.55,.13,t,{seg:3}),r.rbox(0,1.52,-2.4,1.34,.07,1.3,.03,zr),r.rbox(0,1.02,-3.22,1.2,.56,.05,.02,Bt(1382170));for(let e=-5;e<=5;e++)r.rbox(e*.1,1.02,-3.25,.028,.5,.03,.01,Bt(12172740));r.rbox(0,.6,-3.28,2.25,.2,.14,.04,Bt(12172740)),r.rbox(0,1.62,-1.1,2.08,1.5,1.32,.13,t,{seg:3}),r.rbox(0,2.4,-1.1,1.85,.12,1.15,.05,zr),r.rbox(0,1.96,-1.765,1.76,.54,.02,.008,xf),r.box(0,1.3,1.6,2.35,.82,3.9,Bt(6180668));for(let e=0;e<7;e++)for(const a of[-1,1])r.box(a*1.185,1.3,-.2+e*.6,.03,.82,.07,Bt(3945514));r.rbox(0,1.8,1.6,2.24,.36,3.8,.16,zr,{seg:3});for(const e of[-1,1]){r.at(e*.9,.98,-3.22,Math.PI).lathe([[.14,-.1],[.14,.02],[.112,.03]],14,t),r.lathe([[.11,.01],[.11,.022],[0,.04]],14,Ip,1),r.home().rbox(e*.95,.82,3.57,.2,.15,.04,.012,Fp,{emit:1}),r.rbox(e*1,.72,-2.3,.36,.09,1.3,.03,t);for(const a of[-2.3,1.4,2.5])r.cyl([e*.82,.5,a],[e*1.14,.5,a],.5,.49,20,h2)}}function u5(){const r=new be(_a.white),t=2.42,e=t*_a.moose.aspect;r.quad([-e/2,-.04,0],[e/2,-.04,0],[e/2,t,0],[-e/2,t,0],[.85,.85,.85],{uv:_a.moose});const a=(.1216-.5)*e,o=.7115*t;return r.quad([a-.016,o-.013,.01],[a+.016,o-.013,.01],[a+.016,o+.013,.01],[a-.016,o+.013,.01],[1,.72,.3],{emit:-30}),r.build()}const f5={sedan:{r:.86,at:[-1.15,0,1.15]},van:{r:.98,at:[-1.15,0,1.15]},truck:{r:1.18,at:[-2.2,0,2.2]},moose:{r:.62,at:[-.6,.3]}};class h5{group=new bn;pool=[];parked=o_([.55,.57,.62],!1);rng=ws(1);nextCar=0;nextMoose=0;constructor(t,e,a,o){const c=(h,g,m)=>{const x=new te(g,m);x.visible=!1,x.layers.enable(gf),this.group.add(x),this.pool.push({kind:h,mesh:x,live:!1,s:0,t:0,v:0,vt:0,yaw:0,spin:0,hit:!1,age:0,passed:!1,scared:!1,x:0,y:0,z:0})},u=h=>{const g=new be(o);return h(g),g.build()};for(const h of[[1,1,1],[.42,.13,.11],[.3,.42,.55],[.86,.95,1.05]])c("sedan",o_(h),e);const d=u(l5);c("van",d,a),c("van",d,a),c("truck",u(c5),a);const f=u5();for(let h=0;h<3;h++)c("moose",f,t)}reset(t,e){this.rng=ws(t+99);for(const a of this.pool)a.live=!1,a.mesh.visible=!1;this.nextCar=e+160,this.nextMoose=e+190}ahead(t,e,a){return this.pool.some(o=>o.live&&o.kind===e&&!o.scared&&!o.hit&&o.s>t.s&&o.s-t.s<a)}free(t){const e=this.pool.filter(a=>!a.live&&t(a.kind));return e.length?e[Math.floor(this.rng()*e.length)]:null}update(t,e,a,o,c,u){const d=e.s+Math.min(300,c+10);for(;this.nextCar<d;){const f=ti(a.at(this.nextCar).lvl);if(f.traffic<=0){this.nextCar+=60;continue}const h=this.free(g=>g!=="moose");if(h){const g=a.at(this.nextCar),m=this.rng()<.22;h.live=!0,h.s=this.nextCar,h.t=m?g.w*.46:-g.w*.48,h.v=m?6.5+this.rng()*2:-(9.5+this.rng()*4.5),h.vt=h.yaw=h.spin=0,h.hit=h.passed=h.scared=!1}this.nextCar+=1e3/f.traffic*Zt(.55,1.35,this.rng())}for(;this.nextMoose<d;){const f=ti(a.at(this.nextMoose).lvl);if(f.moose<=0){this.nextMoose+=60;continue}const h=this.free(g=>g==="moose");if(h){const g=a.at(this.nextMoose),m=this.rng()<.5?-1:1;h.live=!0,h.s=this.nextMoose,h.t=m*g.w*(.2+this.rng()*.75),h.v=0,h.vt=-m*.55,h.yaw=h.spin=0,h.hit=h.passed=h.scared=!1}this.nextMoose+=1e3/f.moose*Zt(.6,1.3,this.rng())}for(const f of this.pool){if(!f.live)continue;if(f.s<e.s-55||f.s>e.s+420||f.s<a.firstS+4||f.s>a.lastS-6){f.live=!1,f.mesh.visible=!1;continue}const h=a.at(f.s).w;if(f.kind==="moose")o&&!f.scared&&!f.hit&&f.s-e.s<75&&f.s>e.s-4&&(f.scared=!0,f.vt=(f.t>=0?1:-1)*5.5,u({type:"scared"})),!f.scared&&!f.hit&&Math.abs(f.t)>h*.8&&(f.vt=-Math.sign(f.t)*.55);else if(!f.hit){const E=f.s-e.s,_=f.v<0?-h*.5:h*.47,S=E>0&&E<45&&Math.abs(e.t-f.t)<2?Math.sign(_)*.5:0;f.t=on(f.t,_+S,1.2,t)}f.s+=f.v*t,f.t+=f.vt*t,f.yaw+=f.spin*t,f.hit&&(f.age+=t,f.v=on(f.v,0,1.6,t),f.vt=on(f.vt,Math.sign(f.t||1)*(Math.abs(f.t)<h+1.4?3.2:0),2,t),f.spin=on(f.spin,0,1.8,t));const g=a.point(f.s,f.t),m=Math.abs(f.t)-h,x=f.kind==="moose"&&f.scared?Math.abs(Math.sin(f.t*2.2))*.35:0;f.x=g.x,f.z=g.z,f.y=g.y+$t(m*.45,0,.6)+x;let M=g.h+f.yaw;f.kind==="moose"?M+=f.vt>0?-Math.PI/2:Math.PI/2:(f.v<0||f.hit)&&(M+=Math.PI);const y=(a.at(f.s+1.5).y-a.at(f.s-1.5).y)/3;if(f.mesh.position.set(f.x,f.y,f.z),f.kind==="moose"){const E=Math.atan2(e.x-f.x,e.z-f.z),_=f.t*(f.scared?2.2:3.1);f.mesh.rotation.set(0,E,Math.sin(_)*(f.scared?.07:.022)+(f.hit?Math.min(1.3,f.age*2.6):0),"YXZ"),f.mesh.scale.x=f.vt>0?-1:1}else f.mesh.rotation.set(Math.atan(y)*(f.v<0?-1:1),M,0,"YXZ");f.mesh.visible=!0,this.collide(f,M,e,a,u),!f.passed&&f.s<e.s-1.5&&(f.passed=!0,!f.hit&&f.kind!=="moose"&&f.v<0&&Math.abs(f.t-e.t)<2.7&&e.speed>9&&u({type:"near"}))}}clear(t){for(const e of this.pool)e.live&&Math.abs(e.s-t)<16&&(e.live=!1,e.mesh.visible=!1)}collide(t,e,a,o,c){if(Math.abs(t.s-a.s)>8||t.hit&&t.age>1)return;const u=f5[t.kind],d=-Math.sin(e),f=-Math.cos(e),h=-Math.sin(a.h),g=-Math.cos(a.h);for(const m of u.at)for(const x of[1.2,0,-1.2]){const M=a.x+h*x-(t.x-d*m),y=a.z+g*x-(t.z-f*m),E=Math.hypot(M,y)||.01,_=u.r+.84;if(E>=_)continue;const S=M/E,A=y/E;a.x+=S*(_-E),a.z+=A*(_-E);const N=o.at(t.s),C=-Math.sin(N.h)*t.v,D=-Math.cos(N.h)*t.v,w=(a.vx-C)*S+(a.vz-D)*A;if(w>=0)continue;if(t.hit||w>-.4){a.vx-=S*w,a.vz-=A*w;continue}const b=t.kind==="truck"?.95:t.kind==="moose"?.42:.6;a.vx-=S*w*b*1.15,a.vz-=A*w*b*1.15;const R=g*S-h*A;a.r+=$t(R*x*-w*.16,-2.2,2.2),t.hit=!0,t.age=0,t.v*=t.kind==="truck"?.6:.2;const P=Math.cos(N.h)*-S-Math.sin(N.h)*-A;t.vt=$t(P*-w*.45,-6,6),t.spin=$t(P*-w*.12*(x>=0?1:-1),-2.5,2.5)*(t.kind==="truck"?.3:1),c({type:"crash",power:-w,kind:t.kind})}}lights(t,e,a,o){const c=this.pool.filter(u=>u.live&&u.kind!=="moose").sort((u,d)=>Math.abs(u.s-t.s)-Math.abs(d.s-t.s));for(const u of c){const d=u.mesh.rotation.y,f=-Math.sin(d),h=-Math.cos(d),g=u.kind==="truck"?3.3:2.1,m=u.kind==="truck"?.9:.62,x=u.kind==="truck"?.98:u.kind==="van"?.92:.63,M=u.v<0||u.hit,y=M?g:-g;for(const E of[-1,1]){const _=u.x+f*y+h*E*m,S=u.z+h*y-f*E*m;M?e.add(_,u.y+x,S,.14,14,11.5,7.6):e.add(_,u.y+x,S,.1,1.6,.07,.03)}a-- >0&&o([u.x+f*g,u.y+x,u.z+h*g],[105,88,60],75,[f,-.035,h],.86)}}}const d2="zhiguli.v2",d5="zhiguli.v1",rf=1/120;function p5(){const r={best:0,open:0,radio:.75,engine:.7,radioOn:!0,fine:!0,quality:-1};try{const t=JSON.parse(localStorage.getItem(d5)??"{}"),e=JSON.parse(localStorage.getItem(d2)??"{}");return{...r,best:t.best??0,open:t.open??0,...e}}catch{return r}}const m5=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;class v5{constructor(t,e){this.canvas=t,Ce.enabled=!1,this.renderer=new XT({canvas:t,antialias:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=lc,this.renderer.autoClear=!1,this.renderer.setPixelRatio(1),this.pipe=new YA(this.renderer,this.u),this.world=new i5(this.u,e),this.sound=new JA(this.saved),this.sound.setChangeListener(()=>{this.publish({radio:{...this.sound.info(),stamp:this.clock||.01}})}),this.cabin=new LA(e,this.pipe.mirror.texture,this.u,{value:this.mCar},{value:this.cam.position}),this.cabin.glass.onTurn=()=>this.sound.wiperTurn(),this.cabin.scene.add(this.pipe.pane);const a=this.pipe.glass;a.tMask.value=this.cabin.glass.tex,a.tFrost.value=e.frost,a.uPiv.value.set(Ho[0][0],Ho[0][1],Ho[1][0],Ho[1][1]),a.uBlade.value.set(ri[0],ri[1]);const o=Nf(this.u,e.photo,!0);this.traffic=new h5(this.world.photoMat,o,Nf(this.u,this.world.props.tex,!0),this.world.props.white),this.world.setParked(this.traffic.parked,o),this.world.scene.add(this.snow.mesh,this.spray.mesh,this.glows.mesh,this.traffic.group),this.hud={phase:"menu",mode:"timed",score:0,time:0,level:0,levelName:ti(0).name,progress:0,left:0,kmh:0,drift:null,wipers:0,blocked:!1,metres:0,elapsed:0,rpm:0,gear:1,manual:!1,high:!1,muted:!1,turn:null,radio:{...this.sound.info(),stamp:0},note:null,toast:null,tip:null,result:null,px:2},this.input.onAction=this.act,document.addEventListener("visibilitychange",this.away),this.saved.quality>=0&&this.saved.quality<Fo.length&&(this.level3d=this.saved.quality,this.manualQ=!0),this.canvas.addEventListener("pointermove",this.pointerLook),this.menu(0),this.resize()}canvas;input=new FA;sound;saved=p5();hud;onPickMusic=null;renderer;u=eA();world;pipe;cabin;cam=new Pi(58,16/9,.4,700);rear=new Pi(15,3.7,.4,500);snow=new BA(this.u);spray=new HA(this.u);glows=new GA(this.u);traffic;road;car=new OA;raf=0;slow=0;frames=0;settle=1;level3d=0;before=0;tried=0;fixed=!1;manualQ=!1;mouse={x:0,y:0,tx:0,ty:0};high=!1;size="";dt=0;last=0;acc=0;clock=0;frameNo=0;hudAt=0;subs=new Set;notes=0;phase="menu";mode="timed";offroad=!1;first=0;level=0;score=0;time=0;given=1;rolling=!1;t0=0;odo=0;lit=0;running=!1;power=0;heatVal=.15;bestDrift=0;bestAngle=0;stuck=0;reachT=0;reach="none";lastGear=1;overAt=0;fade=0;tips=new Set;drift={on:!1,pts:0,time:0,mult:1,dir:0,links:0,grace:0,angle:0};env={snow:.25,fog:330,dusk:1,wind:0,aurora:0};look=0;wheel=0;shake=0;susp={y:0,v:0,a:0,peak:0};rattled=0;body={y:0,pitch:0,roll:0};head={x:0,z:0,roll:0};mCar=new He;mTmp=new He;mInv=new He;eu=new Es(0,0,0,"YXZ");q=new Vr;v=new tt;one=new tt(1,1,1);baseYaw=0;titled=-1;onAir="";hudPx=2;pointerLook=t=>{if(t.pointerType!=="mouse"||this.phase!=="drive")return;const e=this.canvas.getBoundingClientRect();this.mouse.tx=$t((t.clientX-e.left)/e.width*2-1,-1,1),this.mouse.ty=$t((t.clientY-e.top)/e.height*2-1,-1,1)};away=()=>{document.hidden&&this.pause()};subscribe=t=>(this.subs.add(t),()=>this.subs.delete(t));snapshot=()=>this.hud;publish(t={}){const e=this.road.spans.find(c=>c.lvl===this.level),a=this.drift;let o=null;for(const c of this.road.bends){const u=c.s0-this.car.s;if(!(u<=0)){if(u>460)break;o={dir:c.k>0?1:-1,dist:Math.round(u),rec:Math.round(Math.sqrt(.62*9.81/Math.abs(c.k))*3.6)};break}}this.hud={...this.hud,turn:o,metres:Math.round(this.odo),elapsed:this.phase==="menu"?0:Math.max(0,this.clock-this.t0),rpm:this.running?this.car.rpm:0,gear:this.car.gear,manual:this.car.manual!==null,high:this.high,muted:this.sound.muted,phase:this.phase,mode:this.mode,score:Math.round(this.score),time:Math.max(0,this.time),level:this.level,levelName:ti(this.level).name,progress:e?$t((this.car.s-e.s0)/(e.s1-e.s0),0,1):0,left:e?Math.max(0,e.s1-this.car.s):0,kmh:this.car.speed*3.6,drift:a.on?{pts:Math.round(a.pts),mult:a.mult,angle:Math.round(a.angle/Mn),keep:$t(a.grace/.8,0,1)}:null,wipers:this.cabin.glass.mode,radio:t.radio??{...this.sound.info(),stamp:this.hud.radio.stamp},note:this.hud.note&&this.hud.note.until>this.clock?this.hud.note:null,toast:this.hud.toast&&this.hud.toast.until>this.clock?this.hud.toast:null,px:this.hudPx,...t};for(const c of this.subs)c()}save(t){this.saved={...this.saved,...t};try{localStorage.setItem(d2,JSON.stringify(this.saved))}catch{}}note(t,e,a,o){const c={id:++this.notes,kind:t,title:e,sub:a,until:this.clock+o};t==="level"?this.hud.note=c:this.hud.toast=c}menu(t=this.first,e=!1){this.offroad=e,this.phase="menu",this.build(t),this.running=!1,this.power=0,this.heatVal=.15,this.cabin.glass.mode=0,this.cabin.glass.clear(),this.title(),this.sound.engineOff(),this.publish({result:null,note:null,toast:null,tip:null})}title(){const t=he(.75,1.45,this.cam.aspect);this.titled=t,this.cabin.glass.frost("ЖИГУЛИ",Zt(.145,.105,t),Zt(.4,.44,t),Zt(.56,.52,t),.81)}build(t){const e=Math.random()*1e9|0;this.first=this.level=t,this.road=new jA(e,t),this.road.wild=this.offroad,this.world.reset(this.road),this.car.place(this.road,0),this.traffic.reset(e,0),this.spray.clear(),this.cabin.reset();const a=ti(t);this.env={snow:a.snow,fog:a.fog,dusk:a.dusk,wind:a.wind,aurora:a.aurora},this.weather(),this.world.update(this.car.x,this.car.z,0,400),this.score=this.odo=this.bestDrift=this.bestAngle=this.stuck=0,this.time=this.given=a.time,this.rolling=!1,this.look=this.wheel=this.shake=0,this.susp.y=this.susp.v=this.susp.a=this.susp.peak=0,this.lastGear=1,this.resetDrift(),this.body.y=this.road.at(0).y,this.fade=0}start(t,e){this.mode=e,this.offroad=e==="timed",document.activeElement?.blur?.(),(this.phase!=="menu"||t!==this.first||this.road.wild!==this.offroad)&&this.menu(t,this.offroad),this.phase="starting",this.t0=this.clock,this.sound.wake(),this.sound.starter(),this.publish({result:null})}restart(){this.start(this.first,this.mode)}pause(){this.phase==="drive"&&(this.phase="paused",this.input.drop(),this.sound.hush(!0),this.publish())}resume(){this.phase==="paused"&&(this.phase="drive",document.activeElement?.blur?.(),this.sound.hush(!1),this.publish())}finish(){this.phase="over",this.overAt=this.clock,this.running=!1,this.bankDrift(),this.sound.stall();const t=this.score>this.saved.best;t&&this.save({best:Math.round(this.score)}),this.publish({note:null,toast:null,tip:null,result:{score:Math.round(this.score),best:t,metres:Math.round(this.odo),drift:Math.round(this.bestDrift),angle:Math.round(this.bestAngle/Mn),level:this.level,levelName:ti(this.level).name}})}loadMusic(t){if(!this.sound.loadFiles(t))return;this.save({radioOn:!0}),this.phase==="drive"&&this.grab("radio",.65),this.tips.add("radio");const a=this.sound.info();this.phase==="drive"&&this.note("bonus","Своя музыка включена",a.song,2.5),this.publish({radio:{...a,stamp:this.clock||.01}})}get shuffle(){return this.sound.shuffle}setRadioMode(t){if(t==="user"&&this.sound.tracks.length===0){this.onPickMusic?.();return}this.phase==="drive"&&this.grab("radio",.55),this.sound.setMode(t),this.save({radioOn:this.sound.on}),this.tips.add("radio"),this.publish({radio:{...this.sound.info(),stamp:this.clock||.01}})}act=t=>{switch(t){case"pause":this.phase==="paused"?this.resume():this.pause();break;case"start":this.phase==="menu"?this.start(this.first,this.mode):this.phase==="over"&&this.clock-this.overAt>1?this.restart():this.phase==="paused"&&this.resume();break;case"wipers":if(this.phase!=="drive")break;this.cabin.glass.mode=(this.cabin.glass.mode+1)%3,this.sound.click(),this.tips.add("wipers");break;case"radio":case"radioBack":if(this.sound.tracks.length===0){this.onPickMusic?.();break}this.phase==="drive"&&this.grab("radio",.58),t==="radio"?this.sound.next():this.sound.prev(),this.save({radioOn:this.sound.on}),this.tips.add("radio"),this.publish({radio:{...this.sound.info(),stamp:this.clock||.01}});break;case"gearUp":case"gearDown":{if(this.phase!=="drive")break;const e=this.car.manual??this.car.gear,a=$t(e+(t==="gearUp"?1:-1),1,5);this.car.manual=a,this.sound.click(),this.note("bonus",`Передача ${a}`,"ручная КПП · Q / E",1.3),this.tips.add("gear");break}case"high":this.high=!this.high,this.sound.click(),this.tips.add("high");break;case"restart":this.phase!=="menu"&&this.start(this.first,this.mode);break;case"power":this.phase==="drive"&&this.grab("radio",.55),this.sound.toggle(),this.save({radioOn:this.sound.on}),this.tips.add("radio"),this.publish({radio:{...this.sound.info(),stamp:this.clock||.01}});break;case"musicMode":this.setRadioMode(this.sound.on?"off":"user");break;case"shuffle":this.sound.setShuffle(!this.sound.shuffle),this.publish({radio:{...this.sound.info(),stamp:this.clock||.01}});break;case"louder":case"quieter":this.volume("radio",$t(this.saved.radio+(t==="louder"?.1:-.1),0,1)),this.publish({radio:{...this.sound.info(),stamp:this.clock||.01}});break}this.publish()};setQuality(t){this.manualQ=t>=0,this.level3d=$t(t,0,Fo.length-1),this.save({quality:this.manualQ?t:-1}),this.size="",this.resize(),this.publish()}setGearMode(t){this.car.manual=t?null:this.car.gear,this.publish()}toggleSound(){this.sound.setMuted(!this.sound.muted),this.publish()}grabFrame(){return this.render(),this.canvas.toDataURL("image/png")}volume(t,e){this.save({[t]:e}),this.sound.setVolume(t,e),this.publish()}setFine(t){this.save({fine:t}),this.resize(),this.publish()}grab(t,e){this.reach=t,this.reachT=e}tap(t,e,a=!1){if(this.phase!=="drive"&&this.phase!=="menu")return!1;const o=this.canvas.getBoundingClientRect(),c=new ve((t-o.left)/o.width*2-1,-((e-o.top)/o.height)*2+1),u=new jS;u.setFromCamera(c,this.cabin.cam);const d=u.intersectObject(this.cabin.radioFace)[0];if(!d)return!1;if(!a){const f=d.uv?.x??.5;f<.24?this.act("power"):f<.44?this.act("radioBack"):f<.62?this.act("radio"):f<.8?this.act("shuffle"):this.setRadioMode("user")}return!0}resetDrift(){this.drift={on:!1,pts:0,time:0,mult:1,dir:0,links:0,grace:0,angle:0}}bankDrift(){const t=this.drift,e=Math.round(t.pts*t.mult);if(this.resetDrift(),e<80)return;this.score+=e,this.bestDrift=Math.max(this.bestDrift,e);const a=this.mode==="timed"?Math.min(5,Math.floor(e/1e3)):0;this.time+=a;const o=e>12e3?"Легенда":e>6e3?"Ямщик!":e>2800?"Мастер":e>1e3?"Красиво":"Есть боком";this.note("drift",`${o} +${e.toLocaleString("ru-RU")}`,a?`+${a} с`:void 0,2),this.sound.ding(Math.min(4,Math.floor(e/1200)))}loseDrift(t){const e=Math.round(this.drift.pts*this.drift.mult);this.resetDrift(),this.note("bad",t,e>80?`занос сгорел: ${e.toLocaleString("ru-RU")}`:void 0,1.8)}rules(t,e){const{car:a}=this,o=this.road.spans.find(h=>h.lvl===this.level);!this.rolling&&(e.gas>0||this.clock-this.t0>7)&&(this.rolling=!0),this.rolling&&this.mode==="timed"&&(this.time-=t);const c=Math.max(0,a.u)*t;this.odo+=c,this.score+=c;const u=this.drift,d=Math.abs(a.slip);if(d>(u.on?.2:.27)&&a.speed>6.5&&a.u>1&&a.bank<.35){const h=Math.sign(a.slip);u.on||(u.on=!0,u.dir=h),h!==u.dir&&d>.27&&(u.dir=h,u.links++),u.time+=t,u.grace=.8,u.angle=d,u.pts+=a.speed*(d/Mn)*t*.62,u.mult=Math.min(8,1+u.links+Math.floor(u.time/4)),a.speed>8&&(this.bestAngle=Math.max(this.bestAngle,Math.min(d,1.4)))}else u.on&&(u.grace-=t,u.angle=d,u.grace<=0&&this.bankDrift());if(a.hit>2.2){const h=$t(a.hit/8,.25,1.3);this.cabin.glass.splash(h,a.hitSide),this.shake=Math.max(this.shake,h),this.cabin.jolt(h),this.sound.bank(h),this.throwSnow(h,a.hitSide),a.hit>3.4&&this.drift.on&&this.loseDrift("В сугроб")}if(a.hit=0,o&&a.s>=o.s1){this.level++;const h=ti(this.level);this.score+=1e3*this.level,this.mode==="timed"&&(this.time=Math.min(this.time,25)+h.time,this.given=this.time),this.level>this.saved.open&&this.level<8&&this.save({open:this.level}),this.note("level",`Уровень ${this.level+1}. ${h.name}`,h.hint,5),this.sound.checkpoint()}const f=Math.abs(nc(a.h-this.road.at(a.s).h));if(a.speed<1.6&&e.gas>0&&(a.bank>.15||f>1.3)||f>2.3?this.stuck+=t:this.stuck=0,this.stuck>1.6){this.stuck=0;const h=a.s,g=this.road.at(h);a.place(this.road,h),this.body.y=g.y,this.fade=.15,this.resetDrift(),this.note("bonus","Вытолкали на дорогу",void 0,1.6)}this.mode==="timed"&&this.time<=0&&this.finish()}suspend(t){const{car:e,susp:a}=this,o=this.road.seed,c=m=>{const x=Math.floor(m/9),M=En(x,3,o);let y=(za(m*1.9,31)-.5)*.02+(za(m*.5,32)-.5)*.03;if(M<.32){const E=(m-(x+.25+En(x,5,o)*.5)*9)/.5;y+=Math.exp(-E*E)*(M<.1?-.085:.03+M*.13)}return y},u=e.bank>.05?(za(e.s*3.1,33)-.5)*.13*Math.min(1,e.bank*3):0,d=this.offroad?2.15:1,f=this.offroad?Math.sin(e.s*2.35)*.012*he(2,14,e.speed):0,g=150*(((c(e.s+1.25)*.6+c(e.s-1.2)*.4)*d+u+f)*he(.5,5,e.speed)-a.y)-7*a.v;a.v+=g*t,a.y+=a.v*t,a.a=g,a.peak=Math.max(a.peak,Math.abs(g))}onTraffic=t=>{if(this.phase==="drive")if(t.type==="crash"){const e=$t(t.power/14,.35,1.5);this.shake=Math.max(this.shake,e*1.3),this.cabin.jolt(e*1.6),this.cabin.glass.splash(e*.7,0),this.sound.crash(e,t.kind==="moose"),this.loseDrift(t.kind==="moose"?"Лось!":"Приехали"),this.mode==="timed"&&(this.time-=3)}else t.type==="near"?(this.score+=300,this.note("bonus","Впритирку +300",void 0,1.5),this.sound.swish()):(this.score+=200,this.tips.add("horn"),this.note("bonus","Лось ушёл +200",void 0,1.6))};tip(){const t=matchMedia("(pointer: coarse)").matches;if(this.phase!=="drive")return null;const e=this.clock-this.t0;return this.rolling?this.cabin.glass.mode===0&&this.cabin.glass.blocked()>.3?t?"Включи дворники":"Дворники: E":!this.tips.has("horn")&&this.traffic.ahead(this.car,"moose",70)?t?"Посигналь лосю":"Лось! Сигнал: H":this.first===0&&this.level===0&&e>7&&e<13&&this.bestDrift===0?t?"В повороте нажми «Ручник» и держи руль":"В повороте: пробел и руль, потом газ":this.car.manual!==null&&!this.tips.has("gear")&&e>14&&e<20?t?"Ручная КПП: ▲▼ справа":"Ручная КПП: Q — вниз, E — вверх":!this.tips.has("radio")&&e>20&&e<26?t?"Магнитола сверху: своя музыка, выкл, треки":"Магнитола: Y/U треки, T выкл, M плеер":null:t?"Газ справа, руль слева":"Газ: ↑ или W. Руль: ← → или A D"}run(){this.last=performance.now();const t=e=>{this.raf=requestAnimationFrame(t);const a=(e-this.last)/1e3,o=Math.min(.1,Math.max(0,a));this.last=e,this.frame(o),this.pace(a)};this.raf=requestAnimationFrame(t)}pace(t){if(t>.25||document.hidden){this.slow=0,this.frames=0;return}if(this.slow+=t,++this.frames<50)return;const e=this.slow/this.frames;if(this.slow=this.frames=0,this.settle>0){this.settle--;return}const a=o=>{this.level3d=o,this.settle=1,this.resize()};if(!this.manualQ){if(this.tried>0){const o=e<this.tried*.9;if(this.tried=0,!o){this.fixed=!0,a(this.before);return}}!this.fixed&&e>1/42&&this.level3d<Fo.length-1&&(this.tried=e,this.before=this.level3d,a(Math.min(Fo.length-1,this.level3d+(e>1/24?2:1))))}}frame(t){const e=this.phase!=="paused",a=e?t:0;this.clock+=a,this.input.poll(t),this.phase==="starting"&&this.ignition();const c=this.phase!=="drive"?{steer:this.phase==="over"?this.input.controls.steer:0,gas:0,brake:this.phase==="over"?.25:0,hand:!1}:this.input.controls;this.power=on(this.power,this.running?1:0,6,a);const u=this.phase==="menu"&&this.sound.parkedListen&&this.sound.on?.35:0;if(this.lit=on(this.lit,this.phase==="menu"?u:this.phase==="starting"&&this.clock-this.t0<.25?0:this.phase==="starting"&&!this.running?.48:1,9,a),this.heatVal=on(this.heatVal,this.running?.52:.16,.25,a),this.phase!=="menu"&&e){const x=this.env.wind*(1.1+1.5*(za(this.clock*.35,5)-.5)+1.6*he(.6,.85,za(this.clock*.7,6))),M=Math.cos(this.car.h-.5)*x*1.15*he(4,14,this.car.speed);for(this.acc+=a;this.acc>=rf;)this.car.step(rf,c,this.road,M,this.power),this.suspend(rf),this.acc-=rf;const y=this.susp.peak;if(this.susp.peak=0,y>5&&this.clock-this.rattled>.16){this.rattled=this.clock;const E=$t((y-5)/9,.15,1);this.phase==="drive"&&this.sound.rattle(E),this.cabin.jolt(E*.4),this.shake=Math.max(this.shake,E*.1)}}this.phase==="drive"&&this.rules(t,c),e&&this.traffic.update(this.phase==="menu"?0:a,this.car,this.road,this.input.horn&&this.phase==="drive",this.u.uFog.value,this.onTraffic),this.climate(a),this.rig(a,c),this.world.update(this.car.x,this.car.z,this.car.s,2),this.wheelSpray(a),this.spray.update(a);const d=this.phase==="menu"?0:this.env.snow;e&&this.cabin.glass.update(a,d,this.car.speed),this.lights(),this.reachT>0?this.reachT-=a:this.reach="none",this.car.gear!==this.lastGear&&(this.phase==="drive"&&this.reach==="none"&&Math.abs(this.car.slip)<.16&&Math.abs(c.steer)<.3&&this.grab("gear",.32),this.lastGear=this.car.gear);const f=ti(this.level),h=this.road.spans.find(x=>x.lvl===this.level),g=f.clock[1]+(h?$t((this.car.s-h.s0)/(h.s1-h.s0),0,1)*20:0),m=(f.clock[0]+Math.floor(g/60))%24;if(this.cabin.trackDuration=this.sound.tracks[this.sound.trackIndex]?.duration??0,this.cabin.shuffled=this.sound.shuffle,this.cabin.setRadio(this.sound.face(),this.sound.position(),t),this.cabin.update(a,{wheel:this.wheel,kmh:this.car.speed*3.6,rpm:this.running?this.car.rpm:0,gas:c.gas,gear:this.car.gear,odo:this.odo,hand:c.hand,wipers:this.cabin.glass.mode,starting:this.phase==="starting",fuel:this.mode==="free"?.8:$t(this.time/Math.max(1,this.given),0,1),heat:this.heatVal,ax:this.car.ax,ay:this.car.ay,lit:this.lit,clockH:m,clockM:g%60,reach:c.hand?"brake":this.reach,bump:e?this.susp.a:0,time:this.clock}),this.sound.update(t,{running:this.running&&e,rpm:this.car.rpm,gas:c.gas,speed:e?this.car.speed:0,slip:this.car.slip,bank:this.car.bank,ice:this.car.onIce,wiper:e?this.cabin.glass.motion:0,horn:this.input.horn&&this.phase==="drive",wind:this.env.wind*.6+this.env.snow*.4,play:this.phase!=="menu"&&this.lit>.55}),this.fade=Math.min(1,this.fade+t*(this.phase==="menu"?.9:2.2)),this.pipe.final.uniforms.uTime.value=this.clock,this.dt=a,this.render(),(this.clock-this.hudAt>.08||!e)&&(this.hudAt=this.clock,e)){const x=this.sound.info().song,M=x!==this.onAir&&this.phase==="drive"&&this.sound.on;this.onAir=x,this.publish({tip:this.tip(),blocked:this.cabin.glass.blocked()>.3,...M?{radio:{...this.sound.info(),stamp:this.clock}}:{}})}this.frameNo++}ignition(){const t=this.clock-this.t0,e=this.cabin.glass;if(!this.running&&t>1.15&&(this.running=!0,this.shake=.35,this.car.rpm=2100,this.sound.engineOn(),e.mode=2),t>2.7){e.mode=1,this.phase="drive",this.t0=this.clock;const a=ti(this.level);this.note("level",`Уровень ${this.level+1}. ${a.name}`,a.hint,4.5),this.sound.on&&(this.hud.radio={...this.sound.info(),stamp:this.clock}),this.publish()}}climate(t){const e=ti(this.level),a=this.env;a.snow=on(a.snow,e.snow,.35,t),a.fog=on(a.fog,e.fog,.35,t),a.dusk=on(a.dusk,e.dusk,.3,t),a.wind=on(a.wind,e.wind,.4,t),a.aurora=on(a.aurora,e.aurora,.25,t),this.weather()}weather(){const{u:t,env:e}=this,a=zA(e.dusk),o=(d,f)=>d.value.set(f[0],f[1],f[2]);o(t.uTop,a.top),o(t.uMid,a.mid),o(t.uHor,a.hor),o(t.uGlow,a.glow),o(t.uUp,a.up),o(t.uDn,a.dn),t.uFog.value=e.fog,t.uAurora.value=e.aurora,t.uDusk.value=e.dusk,t.uBlow.value=$t(e.wind*.9,0,1),this.snow.density=e.snow;const c=this.cabin.u,u=this.u.uHead.value/150;c.uSkyF.value.set(a.mid[0]*.62+a.hor[0]*.5+.0016,a.mid[1]*.62+a.hor[1]*.5+.0018,a.mid[2]*.6+a.hor[2]*.48+.0026),c.uSkyS.value.copy(c.uSkyF.value).multiplyScalar(.8),c.uRoadF.value.set(a.up[0]*.34+.062*u,a.up[1]*.34+.05*u,a.up[2]*.34+.035*u),c.uRoadS.value.set(a.up[0]*.3+.008*u,a.up[1]*.3+.007*u,a.up[2]*.3+.005*u),c.uOutU.value.copy(t.uUp.value),c.uOutD.value.copy(t.uDn.value),c.uDark.value.set(a.up[0]*.26+.0042+.014*u,a.up[1]*.25+.0044+.013*u,a.up[2]*.22+.0052+.011*u),this.pipe.final.uniforms.uExposure.value=Zt(1.36,1.14,e.dusk)}rig(t,e){const{car:a,road:o,body:c,head:u}=this,d=o.at(a.s),f=m5()?.25:1,h=Math.abs(a.t)-d.w,g=h>-.3?he(-.3,1.3,h)*(a.t<0?d.bl:d.br)*.75:0,m=this.susp.y*f;c.y=on(c.y,d.y+g,16,t),Math.abs(c.y-d.y)>2&&(c.y=d.y+g);const x=Math.atan((o.at(a.s+1.5).y-o.at(a.s-1.5).y)/3),M=nc(a.h-d.h),y=g>0?g*Math.sign(a.t)*.22:0;c.pitch=on(c.pitch,x*Math.cos(M)+a.ax*.0075-this.susp.v*.012,7,t),c.roll=on(c.roll,x*Math.sin(M)+y-a.ay*.011,6,t),this.shake=on(this.shake,0,4.2,t);const E=this.running?5e-4:this.phase==="starting"&&this.clock-this.t0>.2?.003:0,_=P=>(za(this.clock*31+P*17,P)-.5)*2,S=_(1)*(E+this.shake*.032)*f,A=_(2)*(E*1.4+this.shake*.04)*f;this.eu.set(c.pitch,a.h,c.roll),this.q.setFromEuler(this.eu),this.mCar.compose(this.v.set(a.x,c.y+m,a.z),this.q,this.one);let N=0;if(a.speed>3&&a.u>0){const P=o.point(a.s+7+a.speed*.85,0),z=nc(Math.atan2(-(P.x-a.x),-(P.z-a.z))-a.h);N=$t(z*.36+a.slip*.24,-.62,.62)}this.look=on(this.look,N,4.2,t),u.x=on(u.x,$t(a.ay*.007,-.045,.045)*f,6,t),u.z=on(u.z,$t(a.ax*.0055,-.03,.025)*f,6,t),u.roll=on(u.roll,(-c.roll*.35+this.look*.042)*f,6,t);const C=this.phase==="menu"?Math.sin(this.clock*.9)*.002*f:0,D=this.phase==="menu"?Math.sin(this.clock*.23)*.012*f:0;this.mouse.x=on(this.mouse.x,this.mouse.tx,4.5,t),this.mouse.y=on(this.mouse.y,this.mouse.ty,4.5,t);const w=this.cabin.cam;w.position.set(S0.x+u.x+S-this.look*.045,S0.y+A+C+$t(-this.susp.a*6e-4,-.02,.02)*f,S0.z+u.z),w.rotation.set($t(-.172+A*.32-Math.abs(this.look)*.02-this.mouse.y*.24*f,-.42,.14),$t(this.look+this.baseYaw+D+this.mouse.x*.52*f,-.7,.7),u.roll+S*.3,"YXZ"),w.updateMatrix(),w.updateMatrixWorld(),this.mTmp.multiplyMatrices(this.mCar,w.matrix),this.mTmp.decompose(this.cam.position,this.cam.quaternion,this.v),this.cam.updateMatrixWorld(),this.eu.set(-.045,Math.PI,0),this.q.setFromEuler(this.eu),this.mTmp.compose(this.v.set(0,1.16,1),this.q,this.one).premultiply(this.mCar),this.mTmp.decompose(this.rear.position,this.rear.quaternion,this.v),this.rear.updateMatrixWorld(),this.wheel=on(this.wheel,a.steer*5.4,15,t),this.phase==="menu"&&(this.wheel=0);const b=1.2+this.env.wind*6.5,R=this.u;R.uTime.value=this.clock,R.uDrift.value.x+=b*t,R.uDrift.value.y-=(1.5+this.env.snow*.9)*t,R.uDrift.value.z+=.5*t,R.uRel.value.set(b-a.vx,-1.9,.5-a.vz)}lights(){const{u:t,car:e,cabin:a,glows:o}=this,c=this.mCar.elements,u=this.phase==="menu"?0:this.lit*(this.running?1:.35);t.uHead.value=u*Zt(165,140,this.env.dusk)*(this.high?1.9:1),t.uHR.value.set(c[0],c[1],c[2]),t.uHU.value.set(c[4],c[5],c[6]),t.uHF.value.set(-c[8],-c[9],-c[10]),t.uHP.value.set(e.x,this.body.y,e.z).addScaledVector(t.uHF.value,2.1).addScaledVector(t.uHU.value,.64);let d=0;const f=(D,w,b,R,P,z)=>{t.uLP.value[d].set(D[0],D[1],D[2]),t.uLC.value[d].set(w[0]*b,w[1]*b,w[2]*b,R),t.uLD.value[d].set(P[0],P[1],P[2],z),d++};o.begin();const h=[],g=(D,w)=>(D-e.x)*t.uHF.value.x+(w-e.z)*t.uHF.value.z>-12;for(const D of this.world.visible()){for(const w of D.lamps){const b=Math.hypot(w.x-e.x,w.z-e.z);h.push({l:w,d:b,w:(g(w.x,w.z)?1:.3)*w.col[0]/(b*b+60)})}for(const w of D.glows)o.add(w.x,w.y,w.z,w.size,w.col[0],w.col[1],w.col[2])}h.sort((D,w)=>w.w-D.w);for(const D of h.slice(0,6))f([D.l.x,D.l.y,D.l.z],D.l.col,1-he(120,170,D.d),D.l.rad,D.l.dir,D.l.cone);this.traffic.lights(e,o,3,(D,w,b,R,P)=>f(D,w,1,b,R,P));const m=d,x=this.input.controls.brake>0&&this.phase==="drive"?3.2:1,M=this.v.set(0,.75,2.4).applyMatrix4(this.mCar);for(f([M.x,M.y,M.z],[1,.06,.025],x*u,9,[c[8],-.2,c[10]],-.1);d<ic;d++)t.uLC.value[d].set(0,0,0,1);o.end(),this.mInv.copy(this.mCar).invert();const y=[];for(let D=0;D<m;D++){const w=this.v.copy(t.uLP.value[D]).sub(this.cam.position),b=w.length(),R=t.uLD.value[D],P=he(R.w-.1,R.w+.35,-(w.x*R.x+w.y*R.y+w.z*R.z)/b),z=t.uLC.value[D],F=Math.max(0,1-(b/(z.w*1.5))**2);y.push({i:D,w:z.x*P*F/(b*b+1)})}y.sort((D,w)=>w.w-D.w);const E=[0,0,0];for(let D=0;D<4;D++){const w=y[D],b=a.u.uXC.value[D];if(!w||w.w<1e-4){b.set(0,0,0);continue}const R=t.uLC.value[w.i],P=t.uLP.value[w.i].distanceToSquared(this.cam.position)+1,z=w.w*P/Math.max(R.x,.001);a.u.uXP.value[D].copy(t.uLP.value[w.i]).applyMatrix4(this.mInv),b.set(R.x*z,R.y*z,R.z*z).multiplyScalar(.9),E[0]+=w.w,E[1]+=w.w*R.y/Math.max(R.x,.001),E[2]+=w.w*R.z/Math.max(R.x,.001)}const _=this.lit,S=a.u;S.uGP.value[0].set(-.33,.9,-.5),S.uGC.value[0].set(.075*_,.036*_,.011*_,.56),S.uGP.value[1].set(.07,.705,-.47);const A=this.sound.on?_:0;S.uGC.value[1].set(.03*A,.014*A,.004*A,.4),S.uGP.value[2].set(.058,.766,-.51),S.uGC.value[2].set(.03*_,.013*_,.004*_,.24);const N=this.pipe.glass,C=t.uHead.value/150;N.uGlass.value.copy(t.uUp.value).multiplyScalar(.95),N.uGlass.value.x+=Math.min(.3,E[0]*.34)+.018*C,N.uGlass.value.y+=Math.min(.28,E[1]*.34)+.0155*C,N.uGlass.value.z+=Math.min(.25,E[2]*.34)+.0115*C,N.uWarm.value.set(.035*_,.017*_,.006*_),N.uFrostK.value=on(N.uFrostK.value,this.phase==="menu"?1:.16+this.env.snow*.16-this.heatVal*.1,.5,this.dt)}wheelSpray(t){const{car:e}=this;if(t<=0||e.speed<4)return;const a=Math.min(1,Math.abs(e.v)/7),o=(a*1.7+e.spin*.8+e.speed*.012+(e.bank>0?1.4:0))*t*60,c=-Math.sin(e.h),u=-Math.cos(e.h),d=this.body.y+.12;for(let f=0;f<o&&!(Math.random()>o-f&&f>0);f++){const h=Math.random()<.38?1.3:-1.3,g=Math.random()<.5?-.75:.75,m=e.x+c*h-u*g,x=e.z+u*h+c*g,M=Math.sign(e.v)*a*(2+Math.random()*3);this.spray.emit(m,d,x,e.vx*.55+u*-M*.5+(Math.random()-.5)*2,.8+Math.random()*2.1*(.4+a),e.vz*.55+c*M*.5+(Math.random()-.5)*2,.16+Math.random()*.3,.5+Math.random()*.7)}}throwSnow(t,e){const{car:a}=this,o=-Math.sin(a.h),c=-Math.cos(a.h);for(let u=0;u<46*t;u++){const d=1.4+Math.random()*1.6,f=e*(.2+Math.random()*.9);this.spray.emit(a.x+o*d-c*f,this.body.y+.3+Math.random()*.5,a.z+c*d+o*f,a.vx*.8+(Math.random()-.5)*5,2+Math.random()*4.5*t,a.vz*.8+(Math.random()-.5)*5,.18+Math.random()*.42,.6+Math.random()*.8)}}resize=()=>{const t=this.canvas.parentElement.getBoundingClientRect();if(t.width<2||t.height<2)return;const e=this.saved.fine,a=Math.min(2,window.devicePixelRatio||1),o=Math.round(t.width*a),c=Math.round(t.height*a),u=Fo[this.level3d],d=e?Math.min(c,1080)*u.scale:310,f=e?c/d:Math.max(1,Math.round(c/d)),h=Math.ceil(o/f),g=Math.ceil(c/f);this.canvas.style.width=`${t.width}px`,this.canvas.style.height=`${t.height}px`,this.hudPx=t.height/300;const m=`${o}x${c}:${h}x${g}:${e}:${this.level3d}`;m!==this.size&&(this.size=m,this.pipe.quality=u,this.renderer.setSize(o,c,!1),this.pipe.resize(h,g,!e),this.pipe.final.uniforms.uLines.value=!e&&f>=2?.85:0);const x=h/g,M=Zt(68,88,he(.7,1.5,x))*Mn,y=Math.min(84,Math.max(56,2*Math.atan(Math.tan(M/2)/x)/Mn));for(const E of[this.cam,this.cabin.cam])E.fov=y,E.aspect=x,E.updateProjectionMatrix();this.baseYaw=-Zt(.08,.04,he(.7,1.6,x)),this.phase==="menu"&&Math.abs(he(.75,1.45,x)-this.titled)>.05&&this.title(),this.publish()};render(){this.pipe.final.uniforms.uFade.value=he(0,1,this.fade),this.pipe.render({world:this.world.scene,cabin:this.cabin.scene,cam:this.cam,cabinCam:this.cabin.cam,rear:this.frameNo%2===0?this.rear:null,dt:this.dt})}dispose(){cancelAnimationFrame(this.raf),document.removeEventListener("visibilitychange",this.away),this.canvas.removeEventListener("pointermove",this.pointerLook),this.input.dispose(),this.sound.dispose(),this.pipe.dispose(),this.renderer.dispose()}}const Ia=(r,t)=>({fontSize:`max(${t}px, calc(var(--px) * ${r}))`}),g5=r=>`${Math.floor(r/60)}:${(r%60).toFixed(2).padStart(5,"0")}`;function x5({turn:r}){const t=r.dir>0;return B.jsxs("div",{className:"pointer-events-none absolute top-2 left-1/2 flex -translate-x-1/2 items-center gap-2.5 text-white drop-shadow-[0_1px_3px_rgba(0,0,0,.9)]",children:[B.jsx("svg",{viewBox:"0 0 40 40",className:"h-9 w-9 sm:h-11 sm:w-11",fill:"none",stroke:"currentColor",strokeWidth:"3.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t?B.jsxs(B.Fragment,{children:[B.jsx("path",{d:"M11 34V22a7 7 0 0 1 7-7h8"}),B.jsx("path",{d:"M20 8l7 7-7 7"})]}):B.jsxs(B.Fragment,{children:[B.jsx("path",{d:"M29 34V22a7 7 0 0 0-7-7h-8"}),B.jsx("path",{d:"M20 8l-7 7 7 7"})]})}),B.jsxs("div",{className:"leading-tight",children:[B.jsxs("div",{style:Ia(13,17),className:"font-bold",children:[t?"Вправо":"Влево"," · ",r.dist," М"]}),B.jsxs("div",{style:Ia(8,12),className:"text-white/75",children:["~ ",r.rec," км/ч"]})]})]})}function _5({s:r}){const e=2*Math.PI*27,a=Math.min(1,r.rpm/6e3),o=4500/6e3;return B.jsxs("div",{className:"pointer-events-none absolute bottom-0 left-0 flex items-end gap-3 p-4 text-white drop-shadow-[0_1px_3px_rgba(0,0,0,.9)] sm:p-5",children:[B.jsxs("div",{className:"relative h-[64px] w-[64px] shrink-0",children:[B.jsxs("svg",{viewBox:"0 0 64 64",className:"h-full w-full -rotate-90","aria-hidden":"true",children:[B.jsx("circle",{cx:"32",cy:"32",r:27,fill:"none",stroke:"rgba(255,255,255,.28)",strokeWidth:"3"}),B.jsx("circle",{cx:"32",cy:"32",r:27,fill:"none",stroke:"#ff5a3c",strokeWidth:"3",strokeDasharray:`${e*(1-o)} ${e}`,strokeDashoffset:-e*o,opacity:".9"}),B.jsx("circle",{cx:"32",cy:"32",r:27,fill:"none",stroke:"#fff",strokeWidth:"3",strokeLinecap:"round",strokeDasharray:`${e*a} ${e}`})]}),B.jsx("span",{className:"absolute inset-0 flex items-center justify-center font-text text-[22px] font-bold leading-none",children:r.gear})]}),B.jsxs("div",{className:"flex items-baseline gap-1.5",children:[B.jsx("span",{style:Ia(34,54),className:"font-text font-bold leading-none tabular-nums",children:Math.round(r.kmh)}),B.jsx("span",{style:Ia(9,13),className:"font-text font-bold tracking-[0.12em] text-white/85",children:"км/ч"})]})]})}function of({label:r,on:t,onClick:e,children:a}){return B.jsx("button",{type:"button",title:r,"aria-label":r,"aria-pressed":t,onMouseDown:o=>o.preventDefault(),onClick:e,className:`pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full transition hover:bg-white/10 focus-visible:outline focus-visible:outline-white/70 ${t?"text-white":"text-white/85"}`,children:a})}function M5({s:r,game:t,touch:e}){const[a,o]=We.useState(!1);We.useEffect(()=>{const h=()=>o(!!document.fullscreenElement);return document.addEventListener("fullscreenchange",h),()=>document.removeEventListener("fullscreenchange",h)},[]);const c=()=>{const h=t.grabFrame(),g=document.createElement("a");g.href=h,g.download="zhiguli.png",g.click()},u=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}},d=r.phase==="drive"||r.phase==="starting",f=r.drift&&r.drift.pts>60?r.drift:null;return B.jsxs(B.Fragment,{children:[d&&B.jsxs(B.Fragment,{children:[B.jsxs("div",{className:"pointer-events-none absolute top-0 left-0 px-4 pt-2.5 text-white drop-shadow-[0_1px_3px_rgba(0,0,0,.9)] sm:px-5 sm:pt-3",children:[B.jsxs("div",{className:"flex items-center gap-3",children:[B.jsxs("span",{className:"flex items-center gap-2",children:[B.jsxs("svg",{viewBox:"0 0 34 18",className:"h-[18px] w-[34px]",fill:"none",stroke:"currentColor",strokeWidth:"1.7","aria-hidden":"true",children:[B.jsx("ellipse",{cx:"9.5",cy:"9",rx:"7.5",ry:"6.5"}),B.jsx("ellipse",{cx:"24.5",cy:"9",rx:"7.5",ry:"6.5"})]}),B.jsxs("span",{style:Ia(14,19),className:"font-bold tabular-nums",children:[Math.round(r.metres)," М"]})]}),B.jsx("span",{style:Ia(11,16),className:"tabular-nums text-white/90",children:g5(r.elapsed)})]}),B.jsx("div",{className:"mt-1.5 h-px w-[min(36vw,300px)] bg-white/30",children:B.jsx("div",{className:"h-full bg-white transition-[width] duration-300",style:{width:`${Math.round(r.progress*100)}%`}})}),B.jsxs("div",{style:Ia(7,12),className:"mt-1 tracking-[0.2em] text-white/75",children:["РЕКОРД ",(t.saved.best/1e3).toFixed(2).replace(".",",")," КМ"]})]}),r.turn&&B.jsx(x5,{turn:r.turn}),B.jsxs("div",{className:"pointer-events-auto absolute top-0 right-0 flex items-center gap-0.5 px-2 pt-1.5",children:[B.jsx(of,{label:"Снять кадр",onClick:c,children:B.jsxs("svg",{viewBox:"0 0 24 24",className:"h-[22px] w-[22px]",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[B.jsx("circle",{cx:"12",cy:"12",r:"8.5"}),B.jsx("circle",{cx:"12",cy:"12",r:"4",fill:"#e2452f",stroke:"none"})]})}),B.jsx(of,{label:r.muted?"Включить звук":"Выключить звук",on:!r.muted,onClick:()=>t.toggleSound(),children:r.muted?B.jsxs("svg",{viewBox:"0 0 24 24",className:"h-[22px] w-[22px]",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",children:[B.jsx("path",{d:"M4 9v6h3.5L12 19V5L7.5 9H4z"}),B.jsx("path",{d:"m16 9 5 6M21 9l-5 6"})]}):B.jsxs("svg",{viewBox:"0 0 24 24",className:"h-[22px] w-[22px]",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",children:[B.jsx("path",{d:"M4 9v6h3.5L12 19V5L7.5 9H4z"}),B.jsx("path",{d:"M15.5 9.5a4 4 0 0 1 0 5M18 7a7.5 7.5 0 0 1 0 10"})]})}),B.jsx(of,{label:a?"Выйти из полноэкранного":"На весь экран",on:a,onClick:u,children:a?B.jsx("svg",{viewBox:"0 0 24 24",className:"h-[22px] w-[22px]",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",children:B.jsx("path",{d:"M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"})}):B.jsx("svg",{viewBox:"0 0 24 24",className:"h-[22px] w-[22px]",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",children:B.jsx("path",{d:"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"})})}),B.jsx(of,{label:"Пауза",onClick:()=>t.pause(),children:B.jsxs("svg",{viewBox:"0 0 24 24",className:"h-[22px] w-[22px]",fill:"currentColor",children:[B.jsx("rect",{x:"6.5",y:"5",width:"3.6",height:"14",rx:"1"}),B.jsx("rect",{x:"14",y:"5",width:"3.6",height:"14",rx:"1"})]})})]}),B.jsx(_5,{s:r}),!e&&B.jsx("div",{className:"pointer-events-none absolute right-0 bottom-0 px-5 pb-5 text-right font-text text-[15px] tracking-[0.08em] text-white/85 drop-shadow-[0_1px_3px_rgba(0,0,0,.9)]",children:"W · газ"})]}),r.note&&B.jsxs("div",{className:"pointer-events-none absolute inset-x-0 top-[17%] text-center text-white drop-shadow-[0_2px_6px_rgba(0,0,0,.85)]",children:[B.jsx("div",{className:"pop font-text text-[30px] font-bold sm:text-[36px]",children:r.note.title}),r.note.sub&&B.jsx("div",{className:"mt-1.5 font-text text-[16px] text-white/85",children:r.note.sub})]},r.note.id),!r.note&&f&&B.jsxs("div",{className:"pointer-events-none absolute inset-x-0 top-[17%] text-center text-white drop-shadow-[0_2px_6px_rgba(0,0,0,.85)]",children:[B.jsxs("div",{className:"flex items-baseline justify-center gap-3",children:[B.jsx("span",{style:Ia(18,26),className:"font-bold tabular-nums",children:f.pts.toLocaleString("ru-RU")}),f.mult>1&&B.jsxs("span",{style:Ia(15,22),className:"pop",children:["×",f.mult]},f.mult),B.jsxs("span",{style:Ia(10,15),children:[f.angle,"°"]})]}),B.jsx("div",{className:"mx-auto mt-2 h-[3px] w-[min(40vw,260px)] bg-white/25",children:B.jsx("div",{className:"h-full bg-white",style:{width:`${f.keep*100}%`}})})]}),!r.note&&!f&&r.toast&&B.jsxs("div",{className:"pointer-events-none absolute inset-x-0 top-[17%] text-center text-white drop-shadow-[0_2px_6px_rgba(0,0,0,.85)]",children:[B.jsx("div",{className:"pop font-text text-[26px] font-bold",children:r.toast.title}),r.toast.sub&&B.jsx("div",{className:"mt-1 font-text text-[15px] text-white/85",children:r.toast.sub})]},r.toast.id),r.tip&&B.jsx("div",{className:"pointer-events-none absolute inset-x-0 top-[30%] text-center font-text text-[16px] text-white/90 drop-shadow-[0_1px_4px_rgba(0,0,0,.95)]","aria-live":"polite",children:r.tip})]})}const jo=({children:r})=>B.jsx("svg",{viewBox:"0 0 24 24",className:"block h-full w-full",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinejoin:"round","aria-hidden":"true",children:r}),y5=()=>B.jsxs(jo,{children:[B.jsx("path",{d:"M2.5 9.5Q12 2.5 21.5 9.5L17.5 18Q12 15 6.5 18Z"}),B.jsx("path",{d:"M12 19.5L7.2 9.2",strokeWidth:"2.4"})]}),S5=()=>B.jsxs(jo,{children:[B.jsx("path",{d:"M2.5 8.5h19v11h-19z"}),B.jsx("path",{d:"M6 8.5L16 3.5"}),B.jsx("circle",{cx:"8",cy:"14",r:"2.6"}),B.jsx("path",{d:"M13.5 12.5h5M13.5 15.8h5"})]}),b5=()=>B.jsxs(jo,{children:[B.jsx("path",{d:"M3 9.5h3.5L14 5v14l-7.5-4.5H3z"}),B.jsx("path",{d:"M17 9.2q1.6 2.8 0 5.6M20 7q3 5 0 10"})]}),E5=()=>B.jsx(jo,{children:B.jsx("path",{d:"M8 5v14M16 5v14",strokeWidth:"4"})}),l_=({left:r=!1})=>B.jsx("svg",{viewBox:"0 0 24 24",className:"block h-full w-full",fill:"currentColor","aria-hidden":"true",children:B.jsx("path",{d:r?"M16.5 4v16L6 12z":"M7.5 4v16L18 12z"})}),p2=()=>B.jsxs(jo,{children:[B.jsx("path",{d:"M12 3v8",strokeWidth:"2.4",strokeLinecap:"round"}),B.jsx("path",{d:"M7.2 6.2a7.5 7.5 0 1 0 9.6 0",strokeLinecap:"round"})]}),Bp=()=>B.jsxs(jo,{children:[B.jsx("path",{d:"M9 17.5V6l10-2v11.5"}),B.jsx("circle",{cx:"6.5",cy:"17.5",r:"2.5"}),B.jsx("circle",{cx:"16.5",cy:"15.5",r:"2.5"})]}),w5=[["← →","руль"],["W","газ"],["S","тормоз / назад"],["Пробел","ручник"],["Q / E","КПП вниз / вверх"],["L","дальний свет"],["V","дворники"],["H","сигнал"],["M","плеер вкл/выкл"],["Y / G","след. / пред. трек"],["R","заново"],["Esc","пауза"]];function m2({className:r=""}){return B.jsx("ul",{className:`flex flex-wrap justify-center gap-x-3.5 gap-y-1.5 text-[13px] leading-none text-white/85 ${r}`,children:w5.map(([t,e])=>B.jsxs("li",{className:"flex items-center gap-1.5 whitespace-nowrap",children:[B.jsx("kbd",{className:"key min-w-6 rounded-[3px] px-1.5 py-1 text-center font-text text-[12.5px] font-bold",children:t}),e]},t))})}function T5({game:r,radio:t,onPickMusic:e}){const a=t.on&&t.trackCount>0;return B.jsxs("div",{className:"pointer-events-auto flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-white/20 bg-black/25 px-3 py-2 backdrop-blur-md",children:[B.jsx("button",{type:"button",title:t.muted?"Включить звук":"Выключить звук","aria-label":"Звук",onClick:()=>r.toggleSound(),className:"flex h-9 w-9 items-center justify-center rounded-full text-white/90 transition hover:bg-white/15",children:t.muted?B.jsxs("svg",{viewBox:"0 0 24 24",className:"h-5 w-5",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",children:[B.jsx("path",{d:"M4 9v6h3.5L12 19V5L7.5 9H4z"}),B.jsx("path",{d:"m16 9 5 6M21 9l-5 6"})]}):B.jsx("span",{className:"h-4 w-4",children:B.jsx(p2,{})})}),B.jsx("button",{type:"button",disabled:!a,onClick:()=>r.act("radioBack"),"aria-label":"Предыдущий трек",className:"flex h-9 w-9 items-center justify-center rounded-full text-white/85 transition hover:bg-white/15 disabled:opacity-35",children:B.jsx("svg",{viewBox:"0 0 24 24",className:"h-5 w-5",fill:"currentColor",children:B.jsx("path",{d:"M6 5h2.6v14H6zM19 5v14L9.5 12z"})})}),B.jsx("button",{type:"button",disabled:!a,onClick:()=>r.act("radio"),"aria-label":"Следующий трек",className:"flex h-9 w-9 items-center justify-center rounded-full text-white/85 transition hover:bg-white/15 disabled:opacity-35",children:B.jsx("svg",{viewBox:"0 0 24 24",className:"h-5 w-5",fill:"currentColor",children:B.jsx("path",{d:"M15.4 5H18v14h-2.6zM5 5l9.5 7L5 19z"})})}),B.jsxs("button",{type:"button",onClick:()=>t.trackCount===0?e():r.setRadioMode(t.on?"off":"user"),className:`flex h-9 items-center gap-1.5 rounded-full px-3.5 font-text text-[14px] font-bold transition ${a?"bg-white text-black":"text-white/85 hover:bg-white/15"}`,children:[B.jsx("span",{className:"h-4 w-4",children:B.jsx(Bp,{})}),t.trackCount>0?`Моя музыка · ${t.trackCount}`:"Добавить музыку"]}),B.jsx("button",{type:"button",onClick:()=>r.act("shuffle"),title:"Случайный порядок","aria-label":"Случайный порядок",className:`flex h-9 w-9 items-center justify-center rounded-full transition ${r.shuffle?"bg-white text-black":"text-white/85 hover:bg-white/15"}`,children:B.jsxs("svg",{viewBox:"0 0 24 24",className:"h-4.5 w-4.5",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round",children:[B.jsx("path",{d:"M3 7h3.5l4 5.5M3 17h3.5l4-5.5M14 7h3v0M17 7l4 0M17 17l4 0M14 17h3"}),B.jsx("path",{d:"m18 4 3 3-3 3M18 14l3 3-3 3"})]})}),B.jsx("span",{className:"hidden max-w-[240px] truncate pl-1 font-text text-[13px] text-white/65 sm:inline",children:t.trackCount>0?a?`♪ ${t.song}`:"на паузе":"MP3, WAV, OGG, FLAC — файлы не покидают браузер"})]})}function c_({title:r,tag:t,desc:e,meta:a,onClick:o,children:c}){return B.jsxs("button",{type:"button",onClick:o,className:"group pointer-events-auto relative overflow-hidden rounded-3xl border border-white/25 bg-white/[.12] p-5 text-left shadow-[0_18px_60px_rgba(0,0,0,.45)] backdrop-blur-2xl transition duration-200 hover:-translate-y-0.5 hover:border-white/45 hover:bg-white/[.2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white/80 active:translate-y-0",children:[B.jsx("div",{className:"pointer-events-none absolute -top-16 -right-10 h-44 w-44 rounded-full bg-white/15 blur-2xl transition group-hover:bg-white/25"}),B.jsxs("div",{className:"relative flex items-start justify-between gap-3",children:[B.jsx("span",{className:"flex h-12 w-12 items-center justify-center rounded-2xl border border-white/30 bg-white/15 text-white",children:c}),B.jsx("span",{className:"rounded-full border border-white/30 bg-black/25 px-2.5 py-1 font-text text-[11px] font-bold tracking-[0.18em] text-white/85",children:t})]}),B.jsx("div",{className:"relative mt-4 font-dot text-[34px] leading-[0.95] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,.5)] sm:text-[40px]",children:r}),B.jsx("p",{className:"relative mt-2 min-h-[42px] font-text text-[14.5px] leading-snug text-white/82",children:e}),B.jsxs("div",{className:"relative mt-3 flex items-center justify-between border-t border-white/15 pt-3",children:[B.jsx("span",{className:"font-text text-[12.5px] font-bold uppercase tracking-[0.16em] text-white/70",children:a}),B.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-lg transition group-hover:scale-110",children:B.jsx("svg",{viewBox:"0 0 24 24",className:"h-5 w-5",fill:"currentColor","aria-hidden":"true",children:B.jsx("path",{d:"M8 5v14l11-7z"})})})]})]})}function v2({game:r,saved:t,radio:e,touch:a,deck:o,onStart:c,onPickMusic:u}){const d=t.best>0?(t.best/1e3).toFixed(2).replace(".",","):"0,00",f=B.jsxs(B.Fragment,{children:[B.jsxs("div",{className:"flex flex-col items-center text-center",children:[B.jsx("div",{className:"font-text text-[11px] font-bold tracking-[0.55em] text-white/75",children:"ВАЗ · 2107 · ЗИМНЯЯ НОЧЬ"}),B.jsx("h1",{className:"mt-2 font-dot text-[58px] leading-[0.9] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,.6)] sm:text-[76px]",children:"ЖИГУЛИ"}),B.jsx("p",{className:"mt-2 max-w-[520px] font-text text-[15px] leading-snug text-white/82",children:"Один снежный лес, колея и янтарная приборка. Дрифт от первого лица — без городов и лишнего."}),B.jsxs("div",{className:"mt-2.5 font-text text-[12px] font-bold uppercase tracking-[0.24em] text-white/60",children:["Рекорд ",d," км"]})]}),B.jsxs("div",{className:"grid w-full grid-cols-1 gap-3 sm:grid-cols-2",children:[B.jsx(c_,{title:"Бесконечная дорога",tag:"БЕЗ ВРЕМЕНИ",desc:"Одна ночная трасса через заснеженный лес: колея, следы, фары и тишина. Едь сколько хочешь, очки за дистанцию и занос.",meta:"WASD · руль · дрифт",onClick:()=>c(0,"free"),children:B.jsxs("svg",{viewBox:"0 0 24 24",className:"h-6 w-6",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[B.jsx("path",{d:"M4 19 9 5l3 7 3-4 5 11"}),B.jsx("path",{d:"M4 19h16"})]})}),B.jsx(c_,{title:"Ралли-оффроуд",tag:"ЛЕС · КОЧКИ",desc:"Узкая лесная колея по глубокому снегу: лёд, кочки, встречные и лоси. Этапы по километру, ручная КПП и жёсткая подвеска.",meta:"Q / E · ручная КПП",onClick:()=>c(0,"timed"),children:B.jsxs("svg",{viewBox:"0 0 24 24",className:"h-6 w-6",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[B.jsx("path",{d:"M12 3v3M12 18v3M3 12h3M18 12h3"}),B.jsx("circle",{cx:"12",cy:"12",r:"4.2"}),B.jsx("path",{d:"m9.5 9.5 5 5M14.5 9.5l-5 5"})]})})]}),B.jsx(T5,{game:r,radio:e,onPickMusic:u}),!a&&B.jsx(m2,{}),a&&o&&B.jsxs("div",{className:"flex items-center gap-2 font-text text-[12px] uppercase tracking-[0.2em] text-white/55",children:[B.jsx("span",{className:"h-2 w-2 rounded-full bg-white/60"})," Сенсорный руль и педали на экране"]})]});return o?B.jsxs("div",{className:"relative flex h-full flex-col overflow-y-auto bg-[#0a0d12]",children:[B.jsx("div",{className:"pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,rgba(60,80,120,.35),transparent_60%),linear-gradient(180deg,#141a24,#0a0d12)]"}),B.jsx("div",{className:"relative m-auto flex w-full max-w-[560px] flex-col items-center gap-4 px-4 py-5",children:f})]}):B.jsxs("div",{className:"pointer-events-none absolute inset-0 z-10 overflow-y-auto",children:[B.jsx("div",{className:"pointer-events-none fixed inset-0 bg-[linear-gradient(180deg,rgba(4,7,12,.62)_0%,rgba(4,7,12,.18)_38%,rgba(4,7,12,.78)_100%)]"}),B.jsx("div",{className:"relative flex min-h-full items-center justify-center px-4 py-8",children:B.jsx("div",{className:"pointer-events-auto flex w-full max-w-[880px] flex-col items-center gap-5",children:f})})]})}const A5={a:"2.4,.7 7.6,.7 6.3,2.7 3.7,2.7",b:"8.9,1.5 8.9,7.8 7.9,8.7 6.9,7.7 6.9,3.4",c:"8.9,16.5 8.9,10.2 7.9,9.3 6.9,10.3 6.9,14.6",d:"3.7,15.3 6.3,15.3 7.6,17.3 2.4,17.3",e:"1.1,16.5 1.1,10.2 2.1,9.3 3.1,10.3 3.1,14.6",f:"1.1,1.5 1.1,7.8 2.1,8.7 3.1,7.7 3.1,3.4",g:"2.9,9 3.9,8 6.1,8 7.1,9 6.1,10 3.9,10"},R5={0:"abcdef",1:"bc",2:"abged",3:"abgcd",4:"fgbc",5:"afgcd",6:"afgedc",7:"abc",8:"abcdefg",9:"abcdfg","-":"g"," ":""};function C5({value:r,h:t,className:e=""}){let a=0;const o=[...r].map((c,u)=>{const d=a;if(c===":")return a+=5,B.jsxs("g",{transform:`translate(${d} 0)`,children:[B.jsx("rect",{x:"1.4",y:"5",width:"2.1",height:"2.1"}),B.jsx("rect",{x:"1.4",y:"11",width:"2.1",height:"2.1"})]},u);a+=11;const f=R5[c]??"";return B.jsx("g",{transform:`translate(${d} 0)`,children:Object.entries(A5).map(([h,g])=>B.jsx("polygon",{points:g,opacity:f.includes(h)?1:.09},h))},u)});return B.jsx("svg",{className:`block ${e}`,style:{height:t,width:`calc(${t} * ${(a+1)/18})`},viewBox:`-1.4 0 ${a+2.4} 18`,preserveAspectRatio:"xMidYMid meet",fill:"currentColor","aria-hidden":"true",children:B.jsx("g",{transform:"skewX(-5) translate(.9 0)",children:o})})}function g2({title:r,children:t}){return B.jsx("div",{className:"absolute inset-0 z-20 flex items-center justify-center overflow-y-auto bg-[#04060a]/55 p-3 backdrop-blur-[3px]",role:"dialog","aria-modal":"true","aria-label":r,children:B.jsxs("div",{className:"m-auto w-full max-w-[600px] overflow-hidden rounded-3xl border border-white/25 bg-white/[.11] px-5 py-5 shadow-[0_24px_80px_rgba(0,0,0,.55)] backdrop-blur-2xl sm:px-7",children:[B.jsx("h2",{className:"font-dot text-[40px] leading-[0.9] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,.55)]",children:r}),B.jsx("div",{className:"mt-4 flex flex-col gap-3.5",children:t})]})})}function u_({label:r,value:t,onChange:e}){return B.jsxs("label",{className:"grid grid-cols-[92px_1fr] items-center gap-3 text-[15px]",children:[r,B.jsx("input",{type:"range",min:0,max:1,step:.05,value:t,style:{"--fill":`${t*100}%`},onChange:a=>e(Number(a.target.value))})]})}function D5({s:r,game:t,touch:e,onPickMusic:a}){const[o,c]=We.useState(t.saved),[u,d]=We.useState(!r.manual),f=We.useRef(null);We.useEffect(()=>f.current?.focus({preventScroll:!0}),[]);const h=x=>M=>{t.volume(x,M),c(t.saved)},g=r.radio,m=g.on&&g.trackCount>0;return B.jsxs(g2,{title:"Пауза",children:[B.jsxs("div",{className:"flex flex-wrap gap-2.5",children:[B.jsx("button",{ref:f,type:"button",className:"flex min-h-13 flex-1 items-center justify-center rounded-full bg-white font-dot text-[30px] leading-none text-black shadow-[0_10px_30px_rgba(0,0,0,.45)] transition hover:bg-white/90",onClick:()=>t.resume(),children:"Продолжить"}),B.jsx("button",{type:"button",className:"key min-h-13 rounded-full px-5 font-text text-[17px] font-bold",onClick:()=>t.restart(),children:"Заново"}),B.jsx("button",{type:"button",className:"key min-h-13 rounded-full px-5 font-text text-[17px] font-bold",onClick:()=>t.menu(),children:"В меню"})]}),B.jsxs("div",{className:"rounded-2xl border border-white/20 bg-black/25 px-4 py-3",children:[B.jsxs("div",{className:"flex items-center justify-between gap-2",children:[B.jsx("span",{className:"font-bold text-white/85",children:"Магнитола"}),B.jsx("span",{className:"max-w-[300px] truncate text-white/70",children:m?`♪ ${g.song}`:g.trackCount>0?"на паузе":"треков нет"})]}),B.jsxs("div",{className:"mt-2.5 flex flex-wrap gap-1.5",children:[B.jsxs("button",{type:"button",onClick:a,className:"key flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-full px-3 text-[15px] font-bold text-white",children:[B.jsx("span",{className:"h-4 w-4",children:B.jsx(Bp,{})}),g.trackCount>0?"+ Добавить треки":"Загрузить свою музыку"]}),B.jsx("button",{type:"button",disabled:!m,onClick:()=>t.act("radioBack"),"aria-label":"Предыдущий трек",className:"key flex min-h-10 items-center justify-center rounded-full px-3 text-[15px] font-bold disabled:opacity-35",children:"◀◀"}),B.jsx("button",{type:"button",disabled:!m,onClick:()=>t.act("radio"),"aria-label":"Следующий трек",className:"key flex min-h-10 items-center justify-center rounded-full px-3 text-[15px] font-bold disabled:opacity-35",children:"▶▶"}),B.jsx("button",{type:"button","aria-pressed":t.shuffle,"data-on":t.shuffle,onClick:()=>t.act("shuffle"),className:"key min-h-10 rounded-full px-3.5 text-[15px] font-bold",children:"Случайно"}),B.jsx("button",{type:"button",onClick:()=>t.setRadioMode(g.on?"off":"user"),className:`key min-h-10 rounded-full px-3.5 text-[15px] font-bold ${m?"text-white":""}`,children:g.on?"Выключить":"Включить"})]})]}),B.jsxs("div",{className:"space-y-2 text-white/80",children:[B.jsx(u_,{label:B.jsx("span",{className:"text-white/70",children:"Магнитола"}),value:o.radio,onChange:h("radio")}),B.jsx(u_,{label:B.jsx("span",{className:"text-white/70",children:"Мотор"}),value:o.engine,onChange:h("engine")})]}),B.jsxs("div",{className:"grid grid-cols-[88px_1fr] items-center gap-3 text-[14.5px] text-white/70",children:[B.jsx("span",{className:"text-white/70",children:"Качество"}),B.jsx("div",{className:"flex",children:[["Низ",4],["Сред",2],["Выс",0],["Авто",-1]].map(([x,M])=>B.jsx("button",{type:"button","aria-pressed":o.quality===M,"data-on":o.quality===M,className:`key min-h-10 flex-1 px-2 text-[15px] first:rounded-l-full last:rounded-r-full font-bold first:rounded-l-[3px] last:rounded-r-[3px] ${o.quality===M?"bg-white/90 text-black":""}`,onClick:()=>{t.setQuality(M),c(t.saved)},children:x},x))})]}),B.jsxs("div",{className:"grid grid-cols-[88px_1fr] items-center gap-3 text-[14.5px] text-white/70",children:[B.jsx("span",{className:"text-white/70",children:"КПП"}),B.jsx("div",{className:"flex",children:[["Авто",!0],["Ручная",!1]].map(([x,M])=>B.jsx("button",{type:"button","aria-pressed":u===M,"data-on":u===M,className:`key min-h-10 flex-1 text-[15px] font-bold first:rounded-l-[3px] last:rounded-r-[3px] ${u===M?"bg-white/90 text-black":""}`,onClick:()=>{t.setGearMode(M),d(M)},children:x},x))})]}),B.jsxs("div",{className:"grid grid-cols-[88px_1fr] items-center gap-3 text-[14.5px] text-white/70",children:[B.jsx("span",{className:"text-white/70",children:"Картинка"}),B.jsx("div",{className:"flex",children:[[!0,"Чёткая"],[!1,"Ретро-пиксель"]].map(([x,M])=>B.jsx("button",{type:"button","aria-pressed":o.fine===x,"data-on":o.fine===x,className:`key min-h-10 flex-1 text-[15px] font-bold first:rounded-l-[3px] last:rounded-r-[3px] ${o.fine===x?"bg-white/90 text-black":""}`,onClick:()=>{t.setFine(x),c(t.saved)},children:M},M))})]}),!e&&B.jsx(m2,{className:"mt-4 border-t border-vfd/15 pt-3"})]})}function N5({s:r,game:t}){const e=r.result,a=We.useRef(null),[o,c]=We.useState(!1);if(We.useEffect(()=>{const d=setTimeout(()=>c(!0),1500);return()=>clearTimeout(d)},[]),We.useEffect(()=>{o&&a.current?.focus({preventScroll:!0})},[o]),!o)return null;const u=[["Проехал",`${(e.metres/1e3).toFixed(1).replace(".",",")} км`],["Лучший занос",e.drift.toLocaleString("ru-RU")],["Самый большой угол",`${e.angle}°`]];return B.jsxs(g2,{title:"Время вышло",children:[B.jsxs("p",{className:"font-text text-[17px] leading-snug text-white/85",children:["Мотор заглох на уровне ",e.level+1,", «",e.levelName,"»."]}),B.jsxs("div",{className:"flex flex-wrap items-end justify-between gap-3 text-white",children:[B.jsx(C5,{value:String(e.score).padStart(6," "),h:"46px"}),B.jsxs("span",{className:"sr-only",children:["Очки: ",e.score]}),B.jsx("span",{className:`font-dot text-[22px] leading-none ${e.best?"text-white":"text-white/70"}`,children:e.best?"Новый рекорд":`Рекорд ${t.saved.best.toLocaleString("ru-RU")}`})]}),B.jsx("dl",{className:"divide-y divide-white/15 border-y border-white/15 text-[17px]",children:u.map(([d,f])=>B.jsxs("div",{className:"flex justify-between py-1.5",children:[B.jsx("dt",{className:"text-white/75",children:d}),B.jsx("dd",{className:"font-bold",children:f})]},d))}),B.jsxs("div",{className:"mt-5 flex gap-2.5",children:[B.jsx("button",{ref:a,type:"button",className:"flex min-h-13 flex-1 items-center justify-center rounded-full bg-white font-dot text-[28px] leading-none text-black shadow-[0_10px_30px_rgba(0,0,0,.45)] transition hover:bg-white/90",onClick:()=>t.restart(),children:"Ещё раз"}),B.jsx("button",{type:"button",className:"key min-h-13 rounded-full px-5 font-text text-[17px] font-bold",onClick:()=>t.menu(Math.min(e.level,7,t.saved.open)),children:"В меню"})]})]})}function f_({game:r,tall:t=!1}){const e=We.useRef(null),a=We.useRef(null),[o,c]=We.useState(0),u=f=>{if(f.pointerId!==a.current)return;const h=e.current.getBoundingClientRect(),g=Math.max(-1,Math.min(1,((f.clientX-h.left)/h.width-.5)*2.5));r.input.touch.steer=Math.abs(g)<.06?0:g,c(g)},d=f=>{f.pointerId===a.current&&(a.current=null,r.input.touch.steering=!1,r.input.touch.steer=0,c(0))};return B.jsxs("div",{ref:e,className:`panel relative w-full touch-none ${t?"h-[112px]":"h-[84px]"}`,role:"slider","aria-label":"Руль","aria-valuemin":-1,"aria-valuemax":1,"aria-valuenow":Number(o.toFixed(2)),onPointerDown:f=>{a.current=f.pointerId,f.currentTarget.setPointerCapture(f.pointerId),r.input.touch.steering=!0,u(f)},onPointerMove:u,onPointerUp:d,onPointerCancel:d,children:[B.jsx("span",{className:`absolute top-1/2 left-2 h-9 w-9 -translate-y-1/2 ${o<-.06?"text-amber":"text-paper/70"}`,children:B.jsx(l_,{left:!0})}),B.jsx("span",{className:`absolute top-1/2 right-2 h-9 w-9 -translate-y-1/2 ${o>.06?"text-amber":"text-paper/70"}`,children:B.jsx(l_,{})}),B.jsx("span",{className:"absolute top-3 bottom-3 left-1/2 w-px bg-vfd/30"}),B.jsx("span",{className:"key absolute top-2.5 bottom-2.5 w-11 rounded-[3px]",style:{left:`calc(50% + ${o*34}% - 22px)`},children:B.jsx("i",{className:"absolute inset-y-3 left-1/2 w-[2px] -translate-x-1/2 bg-paper/60"})})]})}function h_({game:r}){const t=We.useRef(null),e=We.useRef(new Map),[a,o]=We.useState({gas:!1,brake:!1,hand:!1}),c=()=>{const m={gas:!1,brake:!1,hand:!1};for(const x of e.current.values())x&&(m[x]=!0);Object.assign(r.input.touch,m),o(m)},u=m=>{for(const x of t.current.querySelectorAll("[data-pedal]")){const M=x.getBoundingClientRect();if(m.clientX>=M.left-6&&m.clientX<=M.right+6&&m.clientY>=M.top-6&&m.clientY<=M.bottom+6)return x.dataset.pedal}return null},d=m=>{m.currentTarget.setPointerCapture(m.pointerId),e.current.set(m.pointerId,u(m)),c()},f=m=>{if(!e.current.has(m.pointerId))return;const x=u(m);x&&x!==e.current.get(m.pointerId)&&(e.current.set(m.pointerId,x),c())},h=m=>{e.current.delete(m.pointerId),c()},g="pedal flex items-end justify-center rounded-[6px] pb-2 font-dot text-[19px] leading-none";return B.jsxs("div",{ref:t,className:"grid h-full w-full touch-none grid-cols-[1fr_1.05fr] grid-rows-2 gap-2.5",onPointerDown:d,onPointerMove:f,onPointerUp:h,onPointerCancel:h,children:[B.jsx("div",{"data-pedal":"hand","data-on":a.hand,className:g,children:B.jsx("span",{className:"bg-[#15151a]/85 px-1.5 py-1",children:"Ручник"})}),B.jsx("div",{"data-pedal":"gas","data-on":a.gas,className:`${g} row-span-2`,children:B.jsx("span",{className:"bg-[#15151a]/85 px-1.5 py-1",children:"Газ"})}),B.jsx("div",{"data-pedal":"brake","data-on":a.brake,className:g,children:B.jsx("span",{className:"bg-[#15151a]/85 px-1.5 py-1",children:"Тормоз"})})]})}function d_({game:r,s:t,onPickMusic:e,className:a=""}){const o="key relative h-11 w-11 rounded-[3px] p-2.5",c=(d,f="bg-vfd")=>B.jsx("i",{className:`absolute top-1 right-1 h-1.5 w-1.5 ${d?f:"bg-black"}`}),u=d=>()=>{r.input.touch.horn=d};return B.jsxs("div",{className:`flex gap-2 ${a}`,children:[B.jsxs("button",{type:"button",className:o,"data-on":t.wipers>0,"aria-label":`Дворники: ${["выключены","медленно","быстро"][t.wipers]}`,onMouseDown:d=>d.preventDefault(),onClick:()=>r.act("wipers"),children:[B.jsx(y5,{}),c(t.wipers>0,t.wipers===2?"bg-amber":"bg-vfd")]}),B.jsxs("button",{type:"button",className:o,"data-on":t.radio.on,"aria-label":"Включить или выключить плеер",onMouseDown:d=>d.preventDefault(),onClick:()=>r.act("power"),children:[B.jsx(p2,{}),c(t.radio.on,"bg-vfd")]}),B.jsxs("button",{type:"button",className:o,disabled:t.radio.trackCount===0,"aria-label":"Следующий трек",onMouseDown:d=>d.preventDefault(),onClick:()=>r.act("radio"),children:[B.jsx(S5,{}),c(t.radio.on&&t.radio.trackCount>0,"bg-amber")]}),B.jsxs("button",{type:"button",className:o,"data-on":t.radio.on&&t.radio.trackCount>0,"aria-label":"Моя музыка",onMouseDown:d=>d.preventDefault(),onClick:e,children:[B.jsx(Bp,{}),c(t.radio.on&&t.radio.trackCount>0,"bg-amber")]}),B.jsx("button",{type:"button",className:`${o} touch-none`,"aria-label":"Сигнал",onMouseDown:d=>d.preventDefault(),onPointerDown:u(!0),onPointerUp:u(!1),onPointerCancel:u(!1),onPointerLeave:u(!1),children:B.jsx(b5,{})})]})}function x2({game:r,s:t,portrait:e,onPickMusic:a}){return We.useEffect(()=>()=>r.input.drop(),[r]),e?B.jsxs("div",{className:"stage flex h-full flex-col gap-3 bg-[#101013] px-3 pt-3",style:{paddingBottom:"max(12px, env(safe-area-inset-bottom))"},children:[B.jsx(d_,{game:r,s:t,onPickMusic:a,className:"justify-center"}),B.jsxs("div",{className:"grid min-h-0 flex-1 grid-cols-[1.15fr_1fr] items-stretch gap-3",children:[B.jsx("div",{className:"flex items-center",children:B.jsx(f_,{game:r,tall:!0})}),B.jsx(h_,{game:r})]})]}):B.jsxs(B.Fragment,{children:[B.jsx("div",{className:"absolute left-0 flex flex-col gap-2",style:{top:"16%",marginLeft:"max(10px, env(safe-area-inset-left))"},children:B.jsx(d_,{game:r,s:t,onPickMusic:a,className:"flex-col"})}),B.jsx("div",{className:"absolute bottom-0 left-0 w-[31%] max-w-[300px] min-w-[210px] opacity-85",style:{marginLeft:"max(10px, env(safe-area-inset-left))",marginBottom:"max(10px, env(safe-area-inset-bottom))"},children:B.jsx(f_,{game:r})}),B.jsx("div",{className:"absolute right-0 bottom-0 h-[44%] max-h-[230px] min-h-[150px] w-[25%] max-w-[230px] min-w-[180px] opacity-85",style:{marginRight:"max(10px, env(safe-area-inset-right))",marginBottom:"max(10px, env(safe-area-inset-bottom))"},children:B.jsx(h_,{game:r})})]})}function Uf(r){return We.useSyncExternalStore(t=>{const e=matchMedia(r);return e.addEventListener("change",t),()=>e.removeEventListener("change",t)},()=>matchMedia(r).matches)}async function L5(){const r=Promise.all(['700 20px "PT Sans Narrow"','400 20px "PT Sans Narrow"','700 20px "Handjet"'].map(t=>document.fonts.load(t,"Жигули 0123")));await Promise.race([r,new Promise(t=>setTimeout(t,1500))]).catch(()=>{})}function U5({game:r,onPickMusic:t}){const e=We.useSyncExternalStore(r.subscribe,r.snapshot),a=Uf("(pointer: coarse)"),o=Uf("(orientation: portrait)"),c=a&&o,u=e.phase==="drive"||e.phase==="paused"||e.phase==="starting",d=e.phase==="drive"||e.phase==="paused"||e.phase==="over";return We.useEffect(()=>{r.resize()},[r,c]),B.jsxs("div",{className:"contents",style:{"--px":`${e.px}px`},children:[d&&B.jsx(M5,{s:e,game:r,touch:a}),e.phase==="drive"&&B.jsx("button",{type:"button","aria-label":"Пауза",className:"key absolute top-0 right-0 z-10 h-11 w-11 rounded-[3px] p-2.5",style:{margin:"max(10px, env(safe-area-inset-top)) max(10px, env(safe-area-inset-right))"},onMouseDown:f=>f.preventDefault(),onClick:()=>r.pause(),children:B.jsx(E5,{})}),a&&u&&!o&&e.phase!=="paused"&&B.jsx(x2,{game:r,s:e,portrait:!1,onPickMusic:t}),e.phase==="menu"&&!c&&B.jsx(v2,{game:r,saved:r.saved,radio:e.radio,touch:a,deck:!1,initial:e.level,onStart:(f,h)=>r.start(f,h),onLevel:f=>r.menu(f),onPickMusic:t}),e.phase==="paused"&&B.jsx(D5,{s:e,game:r,touch:a,onPickMusic:t}),e.phase==="over"&&e.result&&B.jsx(N5,{s:e,game:r})]})}function P5({game:r,onPickMusic:t}){const e=We.useSyncExternalStore(r.subscribe,r.snapshot),a=e.phase==="paused"||e.phase==="over";return B.jsx("div",{className:`h-[44%] shrink-0 ${a?"pointer-events-none opacity-40":""}`,children:e.phase==="menu"?B.jsx(v2,{game:r,saved:r.saved,radio:e.radio,touch:!0,deck:!0,initial:e.level,onStart:(o,c)=>r.start(o,c),onLevel:o=>r.menu(o),onPickMusic:t}):B.jsx(x2,{game:r,s:e,portrait:!0,onPickMusic:t})})}function O5(){const r=We.useRef(null),t=We.useRef(null),e=We.useRef(!1),[a,o]=We.useState(null),[c,u]=We.useState(!1),[d,f]=We.useState(0),[h,g]=We.useState(!1),m=Uf("(pointer: coarse)"),x=Uf("(orientation: portrait)"),M=We.useCallback(()=>{a&&(e.current=a.hud.phase==="drive",e.current&&a.pause(),t.current&&(t.current.value="",t.current.click()))},[a]);return We.useEffect(()=>{a&&(a.onPickMusic=M)},[a,M]),We.useEffect(()=>{let y=null,E=!1;const _=r.current,S=new ResizeObserver(()=>y?.resize());return(async()=>{const[N]=await Promise.all([KT(C=>!E&&f(C)),L5()]);await new Promise(C=>setTimeout(C,60)),!E&&(y=new v5(_,N),y.run(),S.observe(_.parentElement),o(y))})().catch(N=>{console.error(N),E||u(!0)}),()=>{E=!0,S.disconnect(),y?.dispose(),o(null)}},[]),B.jsxs("main",{className:"fixed inset-0 flex flex-col",onDragOver:y=>{y.preventDefault(),g(!0)},onDragLeave:y=>{y.currentTarget===y.target&&g(!1)},onDrop:y=>{y.preventDefault(),g(!1),y.dataTransfer.files?.length&&a?.loadMusic(y.dataTransfer.files)},children:[B.jsx("input",{ref:t,type:"file",accept:"audio/*,.mp3,.wav,.ogg,.flac,.m4a,.aac,.opus,.webm",multiple:!0,className:"hidden",onChange:y=>{y.target.files?.length&&a&&(a.loadMusic(y.target.files),e.current&&a.hud.phase==="paused"&&a.resume()),e.current=!1}}),B.jsxs("div",{className:"stage relative min-h-0 flex-1 overflow-hidden",onPointerDown:y=>{y.target===r.current&&a?.tap(y.clientX,y.clientY)},onPointerMove:y=>{y.pointerType==="mouse"&&r.current&&(r.current.style.cursor=y.target===r.current&&a?.tap(y.clientX,y.clientY,!0)?"pointer":"default")},onContextMenu:y=>y.preventDefault(),children:[B.jsx("canvas",{ref:r,className:"absolute top-0 left-0 block","aria-label":"Вид из салона ВАЗ-2107 на заснеженную дорогу",role:"img"}),a&&B.jsx(U5,{game:a,onPickMusic:M}),h&&B.jsx("div",{className:"pointer-events-none absolute inset-0 z-30 flex items-center justify-center bg-[#060c0d]/80",children:B.jsx("div",{className:"panel px-6 py-4 font-dot text-[28px] text-amber",children:"Отпусти файл, чтобы включить в магнитоле"})}),!a&&!c&&B.jsxs("div",{className:"absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#060709]",role:"status",children:[B.jsx("span",{className:"font-dot text-[30px] leading-none text-paper/90",children:"Прогреваем мотор"}),B.jsx("span",{className:"h-1.5 w-56 bg-[#1b2325]",children:B.jsx("i",{className:"block h-full bg-amber",style:{width:`${Math.round(d*100)}%`}})})]}),c&&B.jsx("p",{className:"absolute inset-0 m-auto h-fit max-w-md p-6 text-center text-xl",children:"Игра рисует через WebGL, а браузер его не включил. Попробуй обновить браузер или включить аппаратное ускорение."})]}),a&&m&&x&&B.jsx(P5,{game:a,onPickMusic:M})]})}Dy.createRoot(document.getElementById("root")).render(B.jsx(We.StrictMode,{children:B.jsx(O5,{})}));
