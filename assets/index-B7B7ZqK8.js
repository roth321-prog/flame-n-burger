var AM=Object.defineProperty;var wM=(o,e,i)=>e in o?AM(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var Z=(o,e,i)=>wM(o,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const h of u.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var Ld={exports:{}},Ml={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var L_;function RM(){if(L_)return Ml;L_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,u){var h=null;if(u!==void 0&&(h=""+u),l.key!==void 0&&(h=""+l.key),"key"in l){u={};for(var d in l)d!=="key"&&(u[d]=l[d])}else u=l;return l=u.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:u}}return Ml.Fragment=e,Ml.jsx=i,Ml.jsxs=i,Ml}var O_;function CM(){return O_||(O_=1,Ld.exports=RM()),Ld.exports}var et=CM(),Od={exports:{}},he={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var z_;function DM(){if(z_)return he;z_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),S=Symbol.iterator;function E(V){return V===null||typeof V!="object"?null:(V=S&&V[S]||V["@@iterator"],typeof V=="function"?V:null)}var b={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,_={};function U(V,dt,tt){this.props=V,this.context=dt,this.refs=_,this.updater=tt||b}U.prototype.isReactComponent={},U.prototype.setState=function(V,dt){if(typeof V!="object"&&typeof V!="function"&&V!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,V,dt,"setState")},U.prototype.forceUpdate=function(V){this.updater.enqueueForceUpdate(this,V,"forceUpdate")};function N(){}N.prototype=U.prototype;function C(V,dt,tt){this.props=V,this.context=dt,this.refs=_,this.updater=tt||b}var B=C.prototype=new N;B.constructor=C,M(B,U.prototype),B.isPureReactComponent=!0;var z=Array.isArray;function L(){}var I={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function w(V,dt,tt){var rt=tt.ref;return{$$typeof:o,type:V,key:dt,ref:rt!==void 0?rt:null,props:tt}}function F(V,dt){return w(V.type,dt,V.props)}function W(V){return typeof V=="object"&&V!==null&&V.$$typeof===o}function $(V){var dt={"=":"=0",":":"=2"};return"$"+V.replace(/[=:]/g,function(tt){return dt[tt]})}var ut=/\/+/g;function ct(V,dt){return typeof V=="object"&&V!==null&&V.key!=null?$(""+V.key):dt.toString(36)}function q(V){switch(V.status){case"fulfilled":return V.value;case"rejected":throw V.reason;default:switch(typeof V.status=="string"?V.then(L,L):(V.status="pending",V.then(function(dt){V.status==="pending"&&(V.status="fulfilled",V.value=dt)},function(dt){V.status==="pending"&&(V.status="rejected",V.reason=dt)})),V.status){case"fulfilled":return V.value;case"rejected":throw V.reason}}throw V}function st(V,dt,tt,rt,Mt){var Ut=typeof V;(Ut==="undefined"||Ut==="boolean")&&(V=null);var Rt=!1;if(V===null)Rt=!0;else switch(Ut){case"bigint":case"string":case"number":Rt=!0;break;case"object":switch(V.$$typeof){case o:case e:Rt=!0;break;case g:return Rt=V._init,st(Rt(V._payload),dt,tt,rt,Mt)}}if(Rt)return Mt=Mt(V),Rt=rt===""?"."+ct(V,0):rt,z(Mt)?(tt="",Rt!=null&&(tt=Rt.replace(ut,"$&/")+"/"),st(Mt,dt,tt,"",function(H){return H})):Mt!=null&&(W(Mt)&&(Mt=F(Mt,tt+(Mt.key==null||V&&V.key===Mt.key?"":(""+Mt.key).replace(ut,"$&/")+"/")+Rt)),dt.push(Mt)),1;Rt=0;var Et=rt===""?".":rt+":";if(z(V))for(var qt=0;qt<V.length;qt++)rt=V[qt],Ut=Et+ct(rt,qt),Rt+=st(rt,dt,tt,Ut,Mt);else if(qt=E(V),typeof qt=="function")for(V=qt.call(V),qt=0;!(rt=V.next()).done;)rt=rt.value,Ut=Et+ct(rt,qt++),Rt+=st(rt,dt,tt,Ut,Mt);else if(Ut==="object"){if(typeof V.then=="function")return st(q(V),dt,tt,rt,Mt);throw dt=String(V),Error("Objects are not valid as a React child (found: "+(dt==="[object Object]"?"object with keys {"+Object.keys(V).join(", ")+"}":dt)+"). If you meant to render a collection of children, use an array instead.")}return Rt}function k(V,dt,tt){if(V==null)return V;var rt=[],Mt=0;return st(V,rt,"","",function(Ut){return dt.call(tt,Ut,Mt++)}),rt}function vt(V){if(V._status===-1){var dt=V._result,tt=dt();tt.then(function(rt){(V._status===0||V._status===-1)&&(V._status=1,V._result=rt,tt.status===void 0&&(tt.status="fulfilled",tt.value=rt))},function(rt){(V._status===0||V._status===-1)&&(V._status=2,V._result=rt,tt.status===void 0&&(tt.status="rejected",tt.reason=rt))}),V._status===-1&&(V._status=0,V._result=tt)}if(V._status===1)return V._result.default;throw V._result}var yt=typeof reportError=="function"?reportError:function(V){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var dt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof V=="object"&&V!==null&&typeof V.message=="string"?String(V.message):String(V),error:V});if(!window.dispatchEvent(dt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",V);return}console.error(V)};function Ht(V){var dt=I.T,tt={};tt.types=dt!==null?dt.types:null,I.T=tt;try{var rt=V(),Mt=I.S;Mt!==null&&Mt(tt,rt),typeof rt=="object"&&rt!==null&&typeof rt.then=="function"&&rt.then(L,yt)}catch(Ut){yt(Ut)}finally{dt!==null&&tt.types!==null&&(dt.types=tt.types),I.T=dt}}function ae(V){var dt=I.T;if(dt!==null){var tt=dt.types;tt===null?dt.types=[V]:tt.indexOf(V)===-1&&tt.push(V)}else Ht(ae.bind(null,V))}var oe={map:k,forEach:function(V,dt,tt){k(V,function(){dt.apply(this,arguments)},tt)},count:function(V){var dt=0;return k(V,function(){dt++}),dt},toArray:function(V){return k(V,function(dt){return dt})||[]},only:function(V){if(!W(V))throw Error("React.Children.only expected to receive a single React element child.");return V}};return he.Activity=v,he.Children=oe,he.Component=U,he.Fragment=i,he.Profiler=l,he.PureComponent=C,he.StrictMode=s,he.Suspense=p,he.ViewTransition=y,he.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=I,he.__COMPILER_RUNTIME={__proto__:null,c:function(V){return I.H.useMemoCache(V)}},he.addTransitionType=ae,he.cache=function(V){return function(){return V.apply(null,arguments)}},he.cacheSignal=function(){return null},he.cloneElement=function(V,dt,tt){if(V==null)throw Error("The argument must be a React element, but you passed "+V+".");var rt=M({},V.props),Mt=V.key;if(dt!=null)for(Ut in dt.key!==void 0&&(Mt=""+dt.key),dt)!D.call(dt,Ut)||Ut==="key"||Ut==="__self"||Ut==="__source"||Ut==="ref"&&dt.ref===void 0||(rt[Ut]=dt[Ut]);var Ut=arguments.length-2;if(Ut===1)rt.children=tt;else if(1<Ut){for(var Rt=Array(Ut),Et=0;Et<Ut;Et++)Rt[Et]=arguments[Et+2];rt.children=Rt}return w(V.type,Mt,rt)},he.createContext=function(V){return V={$$typeof:h,_currentValue:V,_currentValue2:V,_threadCount:0,Provider:null,Consumer:null},V.Provider=V,V.Consumer={$$typeof:u,_context:V},V},he.createElement=function(V,dt,tt){var rt,Mt={},Ut=null;if(dt!=null)for(rt in dt.key!==void 0&&(Ut=""+dt.key),dt)D.call(dt,rt)&&rt!=="key"&&rt!=="__self"&&rt!=="__source"&&(Mt[rt]=dt[rt]);var Rt=arguments.length-2;if(Rt===1)Mt.children=tt;else if(1<Rt){for(var Et=Array(Rt),qt=0;qt<Rt;qt++)Et[qt]=arguments[qt+2];Mt.children=Et}if(V&&V.defaultProps)for(rt in Rt=V.defaultProps,Rt)Mt[rt]===void 0&&(Mt[rt]=Rt[rt]);return w(V,Ut,Mt)},he.createRef=function(){return{current:null}},he.forwardRef=function(V){return{$$typeof:d,render:V}},he.isValidElement=W,he.lazy=function(V){return{$$typeof:g,_payload:{_status:-1,_result:V},_init:vt}},he.memo=function(V,dt){return{$$typeof:m,type:V,compare:dt===void 0?null:dt}},he.startTransition=Ht,he.unstable_useCacheRefresh=function(){return I.H.useCacheRefresh()},he.use=function(V){return I.H.use(V)},he.useActionState=function(V,dt,tt){return I.H.useActionState(V,dt,tt)},he.useCallback=function(V,dt){return I.H.useCallback(V,dt)},he.useContext=function(V){return I.H.useContext(V)},he.useDebugValue=function(){},he.useDeferredValue=function(V,dt){return I.H.useDeferredValue(V,dt)},he.useEffect=function(V,dt){return I.H.useEffect(V,dt)},he.useEffectEvent=function(V){return I.H.useEffectEvent(V)},he.useId=function(){return I.H.useId()},he.useImperativeHandle=function(V,dt,tt){return I.H.useImperativeHandle(V,dt,tt)},he.useInsertionEffect=function(V,dt){return I.H.useInsertionEffect(V,dt)},he.useLayoutEffect=function(V,dt){return I.H.useLayoutEffect(V,dt)},he.useMemo=function(V,dt){return I.H.useMemo(V,dt)},he.useOptimistic=function(V,dt){return I.H.useOptimistic(V,dt)},he.useReducer=function(V,dt,tt){return I.H.useReducer(V,dt,tt)},he.useRef=function(V){return I.H.useRef(V)},he.useState=function(V){return I.H.useState(V)},he.useSyncExternalStore=function(V,dt,tt){return I.H.useSyncExternalStore(V,dt,tt)},he.useTransition=function(){return I.H.useTransition()},he.version="19.3.1",he}var P_;function dm(){return P_||(P_=1,Od.exports=DM()),Od.exports}var Fe=dm(),zd={exports:{}},El={},Pd={exports:{}},Bd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var B_;function NM(){return B_||(B_=1,(function(o){function e(q,st){var k=q.length;q.push(st);t:for(;0<k;){var vt=k-1>>>1,yt=q[vt];if(0<l(yt,st))q[vt]=st,q[k]=yt,k=vt;else break t}}function i(q){return q.length===0?null:q[0]}function s(q){if(q.length===0)return null;var st=q[0],k=q.pop();if(k!==st){q[0]=k;t:for(var vt=0,yt=q.length,Ht=yt>>>1;vt<Ht;){var ae=2*(vt+1)-1,oe=q[ae],V=ae+1,dt=q[V];if(0>l(oe,k))V<yt&&0>l(dt,oe)?(q[vt]=dt,q[V]=k,vt=V):(q[vt]=oe,q[ae]=k,vt=ae);else if(V<yt&&0>l(dt,k))q[vt]=dt,q[V]=k,vt=V;else break t}}return st}function l(q,st){var k=q.sortIndex-st.sortIndex;return k!==0?k:q.id-st.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],m=[],g=1,v=null,y=3,S=!1,E=!1,b=!1,M=!1,_=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function C(q){for(var st=i(m);st!==null;){if(st.callback===null)s(m);else if(st.startTime<=q)s(m),st.sortIndex=st.expirationTime,e(p,st);else break;st=i(m)}}function B(q){if(b=!1,C(q),!E)if(i(p)!==null)E=!0,z||(z=!0,W());else{var st=i(m);st!==null&&ct(B,st.startTime-q)}}var z=!1,L=-1,I=5,D=-1;function w(){return M?!0:!(o.unstable_now()-D<I)}function F(){if(M=!1,z){var q=o.unstable_now();D=q;var st=!0;try{t:{E=!1,b&&(b=!1,U(L),L=-1),S=!0;var k=y;try{e:{for(C(q),v=i(p);v!==null&&!(v.expirationTime>q&&w());){var vt=v.callback;if(typeof vt=="function"){v.callback=null,y=v.priorityLevel;var yt=vt(v.expirationTime<=q);if(q=o.unstable_now(),typeof yt=="function"){v.callback=yt,C(q),st=!0;break e}v===i(p)&&s(p),C(q)}else s(p);v=i(p)}if(v!==null)st=!0;else{var Ht=i(m);Ht!==null&&ct(B,Ht.startTime-q),st=!1}}break t}finally{v=null,y=k,S=!1}st=void 0}}finally{st?W():z=!1}}}var W;if(typeof N=="function")W=function(){N(F)};else if(typeof MessageChannel<"u"){var $=new MessageChannel,ut=$.port2;$.port1.onmessage=F,W=function(){ut.postMessage(null)}}else W=function(){_(F,0)};function ct(q,st){L=_(function(){q(o.unstable_now())},st)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(q){switch(y){case 1:case 2:case 3:var st=3;break;default:st=y}var k=y;y=st;try{return q()}finally{y=k}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(q,st){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var k=y;y=q;try{return st()}finally{y=k}},o.unstable_scheduleCallback=function(q,st,k){var vt=o.unstable_now();switch(typeof k=="object"&&k!==null?(k=k.delay,k=typeof k=="number"&&0<k?vt+k:vt):k=vt,q){case 1:var yt=-1;break;case 2:yt=250;break;case 5:yt=1073741823;break;case 4:yt=1e4;break;default:yt=5e3}return yt=k+yt,q={id:g++,callback:st,priorityLevel:q,startTime:k,expirationTime:yt,sortIndex:-1},k>vt?(q.sortIndex=k,e(m,q),i(p)===null&&q===i(m)&&(b?(U(L),L=-1):b=!0,ct(B,k-vt))):(q.sortIndex=yt,e(p,q),E||S||(E=!0,z||(z=!0,W()))),q},o.unstable_shouldYield=w,o.unstable_wrapCallback=function(q){var st=y;return function(){var k=y;y=st;try{return q.apply(this,arguments)}finally{y=k}}}})(Bd)),Bd}var I_;function UM(){return I_||(I_=1,Pd.exports=NM()),Pd.exports}var Id={exports:{}},In={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var F_;function LM(){if(F_)return In;F_=1;var o=dm();function e(g){var v="https://react.dev/errors/"+g;if(1<arguments.length){v+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)v+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+g+"; visit "+v+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(g,v,y){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===h?h:""+S,children:g,containerInfo:v,implementation:y}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(g,v){if(g==="font")return"";if(typeof v=="string")return v==="use-credentials"?v:""}return In.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,In.browser=function(g){return{$$typeof:u,_reason:g}},In.createPortal=function(g,v){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!v||v.nodeType!==1&&v.nodeType!==9&&v.nodeType!==11)throw Error(e(299));return d(g,v,null,y)},In.flushSync=function(g){var v=p.T,y=s.p;try{if(p.T=null,s.p=2,g)return g()}finally{p.T=v,s.p=y,s.d.f()}},In.preconnect=function(g,v){typeof g=="string"&&(v?(v=v.crossOrigin,v=typeof v=="string"?v==="use-credentials"?v:"":void 0):v=null,s.d.C(g,v))},In.prefetchDNS=function(g){typeof g=="string"&&s.d.D(g)},In.preinit=function(g,v){if(typeof g=="string"&&v&&typeof v.as=="string"){var y=v.as,S=m(y,v.crossOrigin),E=typeof v.integrity=="string"?v.integrity:void 0,b=typeof v.fetchPriority=="string"?v.fetchPriority:void 0;y==="style"?s.d.S(g,typeof v.precedence=="string"?v.precedence:void 0,{crossOrigin:S,integrity:E,fetchPriority:b}):y==="script"&&s.d.X(g,{crossOrigin:S,integrity:E,fetchPriority:b,nonce:typeof v.nonce=="string"?v.nonce:void 0})}},In.preinitModule=function(g,v){if(typeof g=="string")if(typeof v=="object"&&v!==null){if(v.as==null||v.as==="script"){var y=m(v.as,v.crossOrigin);s.d.M(g,{crossOrigin:y,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}}else v==null&&s.d.M(g)},In.preload=function(g,v){if(typeof g=="string"&&typeof v=="object"&&v!==null&&typeof v.as=="string"){var y=v.as,S=m(y,v.crossOrigin);s.d.L(g,y,{crossOrigin:S,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,type:typeof v.type=="string"?v.type:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0,referrerPolicy:typeof v.referrerPolicy=="string"?v.referrerPolicy:void 0,imageSrcSet:typeof v.imageSrcSet=="string"?v.imageSrcSet:void 0,imageSizes:typeof v.imageSizes=="string"?v.imageSizes:void 0,media:typeof v.media=="string"?v.media:void 0})}},In.preloadModule=function(g,v){if(typeof g=="string")if(v){var y=m(v.as,v.crossOrigin);s.d.m(g,{as:typeof v.as=="string"&&v.as!=="script"?v.as:void 0,crossOrigin:y,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}else s.d.m(g)},In.requestFormReset=function(g){s.d.r(g)},In.unstable_batchedUpdates=function(g,v){return g(v)},In.useFormState=function(g,v,y){return p.H.useFormState(g,v,y)},In.useFormStatus=function(){return p.H.useHostTransitionStatus()},In.version="19.3.1",In}var H_;function OM(){if(H_)return Id.exports;H_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Id.exports=LM(),Id.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var V_;function zM(){if(V_)return El;V_=1;var o=UM(),e=dm(),i=OM();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(u(t)!==t)throw Error(s(188))}function m(t){var n=t.alternate;if(!n){if(n=u(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return p(c),t;if(f===r)return p(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=f;else{for(var x=!1,T=c.child;T;){if(T===a){x=!0,a=c,r=f;break}if(T===r){x=!0,r=c,a=f;break}T=T.sibling}if(!x){for(T=f.child;T;){if(T===a){x=!0,a=f,r=c;break}if(T===r){x=!0,r=f,a=c;break}T=T.sibling}if(!x)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function g(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=g(t),n!==null)return n;t=t.sibling}return null}function v(t,n,a,r,c,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,c,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&v(t.child,n,a,r,c,f))return!0;t=t.sibling}return!1}function y(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function S(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=y(t);return a===null||b(n,t,a.child,{foundSelf:!1}),n}function b(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&b(t,n,a.child,r))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var _=null,U=null;function N(t,n,a){return t===a?!0:t===n?(_=t,!0):!1}function C(t,n,a){return t===a?(U=t,!1):t===n?(U!==null&&(_=t),!0):!1}function B(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function z(t,n,a){for(var r=0,c=t;c;c=a(c))r++;c=0;for(var f=n;f;f=a(f))c++;for(;0<r-c;)t=a(t),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var L=Object.assign,I=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),w=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),W=Symbol.for("react.strict_mode"),$=Symbol.for("react.profiler"),ut=Symbol.for("react.consumer"),ct=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),st=Symbol.for("react.suspense"),k=Symbol.for("react.suspense_list"),vt=Symbol.for("react.memo"),yt=Symbol.for("react.lazy"),Ht=Symbol.for("react.activity"),ae=Symbol.for("react.legacy_hidden"),oe=Symbol.for("react.memo_cache_sentinel"),V=Symbol.for("react.view_transition"),dt=Symbol.for("react.recoverable"),tt=Symbol.iterator;function rt(t){return t===null||typeof t!="object"?null:(t=tt&&t[tt]||t["@@iterator"],typeof t=="function"?t:null)}var Mt=Symbol.for("react.client.reference");function Ut(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Mt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case F:return"Fragment";case $:return"Profiler";case W:return"StrictMode";case st:return"Suspense";case k:return"SuspenseList";case Ht:return"Activity";case V:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case w:return"Portal";case ct:return t.displayName||"Context";case ut:return(t._context.displayName||"Context")+".Consumer";case q:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case vt:return n=t.displayName||null,n!==null?n:Ut(t.type)||"Memo";case yt:n=t._payload,t=t._init;try{return Ut(t(n))}catch{}}return null}var Rt=Array.isArray,Et=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,qt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,H={pending:!1,data:null,method:null,action:null},qe=[],ue=-1;function $t(t){return{current:t}}function Ot(t){0>ue||(t.current=qe[ue],qe[ue]=null,ue--)}function le(t,n){ue++,qe[ue]=t.current,t.current=n}var Gt=$t(null),fe=$t(null),Ke=$t(null),Je=$t(null);function O(t,n){switch(le(Ke,n),le(fe,t),le(Gt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Gg(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Gg(n),t=kg(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Ot(Gt),le(Gt,t)}function A(){Ot(Gt),Ot(fe),Ot(Ke)}function at(t){var n=t.memoizedState;n!==null&&(to._currentValue=n.memoizedState,le(Je,t)),n=Gt.current;var a=kg(n,t.type);n!==a&&(le(fe,t),le(Gt,a))}function gt(t){fe.current===t&&(Ot(Gt),Ot(fe)),Je.current===t&&(Ot(Je),to._currentValue=H)}var St,pt;function Yt(t){if(St===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);St=n&&n[1]||"",pt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+St+t+pt}var Ct=!1;function Kt(t,n){if(!t||Ct)return"";Ct=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var _t=function(){throw Error()};if(Object.defineProperty(_t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_t,[])}catch(Lt){var Y=Lt}Reflect.construct(t,[],_t)}else{try{_t.call()}catch(Lt){Y=Lt}_t=!1;try{var it=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),_t=!0,new t}finally{_t&&(it!==void 0?Object.defineProperty(t.prototype,"props",it):delete t.prototype.props)}}}else{try{throw Error()}catch(Lt){Y=Lt}(_t=t())&&typeof _t.catch=="function"&&_t.catch(function(){})}}catch(Lt){if(Lt&&Y&&typeof Lt.stack=="string")return[Lt.stack,Y.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),x=f[0],T=f[1];if(x&&T){var P=x.split(`
`),K=T.split(`
`);for(c=r=0;r<P.length&&!P[r].includes("DetermineComponentFrameRoot");)r++;for(;c<K.length&&!K[c].includes("DetermineComponentFrameRoot");)c++;if(r===P.length||c===K.length)for(r=P.length-1,c=K.length-1;1<=r&&0<=c&&P[r]!==K[c];)c--;for(;1<=r&&0<=c;r--,c--)if(P[r]!==K[c]){if(r!==1||c!==1)do if(r--,c--,0>c||P[r]!==K[c]){var ot=`
`+P[r].replace(" at new "," at ");return t.displayName&&ot.includes("<anonymous>")&&(ot=ot.replace("<anonymous>",t.displayName)),ot}while(1<=r&&0<=c);break}}}finally{Ct=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Yt(a):""}function Jt(t,n){switch(t.tag){case 26:case 27:case 5:return Yt(t.type);case 16:return Yt("Lazy");case 13:return t.child!==n&&n!==null?Yt("Suspense Fallback"):Yt("Suspense");case 19:return Yt("SuspenseList");case 0:case 15:return Kt(t.type,!1);case 11:return Kt(t.type.render,!1);case 1:return Kt(t.type,!0);case 31:return Yt("Activity");case 30:return Yt("ViewTransition");default:return""}}function At(t){try{var n="",a=null;do n+=Jt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var zt=Object.prototype.hasOwnProperty,re=o.unstable_scheduleCallback,Qt=o.unstable_cancelCallback,Pt=o.unstable_shouldYield,pe=o.unstable_requestPaint,X=o.unstable_now,wt=o.unstable_getCurrentPriorityLevel,Nt=o.unstable_ImmediatePriority,Xt=o.unstable_UserBlockingPriority,Tt=o.unstable_NormalPriority,xt=o.unstable_LowPriority,Zt=o.unstable_IdlePriority,de=o.log,Ye=o.unstable_setDisableYieldValue,Ae=null,ln=null;function En(t){if(typeof de=="function"&&Ye(t),ln&&typeof ln.setStrictMode=="function")try{ln.setStrictMode(Ae,t)}catch{}}var Hn=Math.clz32?Math.clz32:Wl,ma=Math.log,Uo=Math.LN2;function Wl(t){return t>>>=0,t===0?32:31-(ma(t)/Uo|0)|0}var Cs=256,va=262144,Ds=4194304;function Mi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Ns(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var c=0,f=t.suspendedLanes,x=t.pingedLanes;t=t.warmLanes;var T=r&134217727;return T!==0?(r=T&~f,r!==0?c=Mi(r):(x&=T,x!==0?c=Mi(x):a||(a=T&~t,a!==0&&(c=Mi(a))))):(T=r&~f,T!==0?c=Mi(T):x!==0?c=Mi(x):a||(a=r&~t,a!==0&&(c=Mi(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function Ga(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function jl(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Hn(a),c=1<<r;n|=t[r],a&=~c}return n}function of(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Zl(){var t=Ds;return Ds<<=1,(Ds&62914560)===0&&(Ds=4194304),t}function Lo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Us(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function lf(t,n,a,r,c,f){var x=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var T=t.entanglements,P=t.expirationTimes,K=t.hiddenUpdates;for(a=x&~a;0<a;){var ot=31-Hn(a),_t=1<<ot;T[ot]=0,P[ot]=-1;var Y=K[ot];if(Y!==null)for(K[ot]=null,ot=0;ot<Y.length;ot++){var it=Y[ot];it!==null&&(it.lane&=-536870913)}a&=~_t}r!==0&&R(t,r,0),f!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=f&~(x&~n))}function R(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Hn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function Q(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Hn(a),c=1<<r;c&n|t[r]&n&&(t[r]|=n),a&=~c}}function ft(t,n){var a=n&-n;return a=(a&42)!==0?1:ht(a),(a&(t.suspendedLanes|n))!==0?0:a}function ht(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function J(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function bt(){var t=qt.p;return t!==0?t:(t=window.event,t===void 0?32:A_(t.type))}function Bt(t,n){var a=qt.p;try{return qt.p=t,n()}finally{qt.p=a}}var Vt=Math.random().toString(36).slice(2),Dt="__reactFiber$"+Vt,Wt="__reactProps$"+Vt,se="__reactContainer$"+Vt,ee="__reactEvents$"+Vt,Me="__reactListeners$"+Vt,He="__reactHandles$"+Vt,an="__reactResources$"+Vt,Pe="__reactMarker$"+Vt,Ue="__reactLoad$"+Vt;function ne(t){delete t[Dt],delete t[Wt],delete t[Me],delete t[He]}function Be(t){var n;if(n=t[Dt])return n;for(var a=t.parentNode;a;){if(n=a[se]||a[Dt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=r_(t);t!==null;){if(a=t[Dt])return a;t=r_(t)}return n}t=a,a=t.parentNode}return null}function ye(t){if(t=t[Dt]||t[se]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Tn(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function oi(t){var n=t[an];return n||(n=t[an]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Le(t){t[Pe]=!0}function ka(t){t[Ue]=void 0}var $e=new Set,qn={};function vn(t,n){un(t,n),un(t+"Capture",n)}function un(t,n){for(qn[t]=n,t=0;t<n.length;t++)$e.add(n[t])}var Vn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),gr={},Qi={};function qy(t){return zt.call(Qi,t)?!0:zt.call(gr,t)?!1:Vn.test(t)?Qi[t]=!0:(gr[t]=!0,!1)}var Oe=!1;function Rm(){var t=Oe;return Oe=!1,t}function Kl(t,n,a){if(qy(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Ql(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ga(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function li(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Cm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Yy(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(x){a=""+x,f.call(this,x)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function cf(t){if(!t._valueTracker){var n=Cm(t)?"checked":"value";t._valueTracker=Yy(t,n,""+t[n])}}function Dm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=Cm(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Wy=/[\n"\\]/g;function Ei(t){return t.replace(Wy,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function uf(t,n,a,r,c,f,x,T){t.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?t.type=x:t.removeAttribute("type"),n!=null?x==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+li(n)):t.value!==""+li(n)&&(t.value=""+li(n)):x!=="submit"&&x!=="reset"||t.removeAttribute("value"),n!=null?x==="number"&&t.value==n?ff(t,li(t.value)):ff(t,li(n)):a!=null?ff(t,li(a)):r!=null&&t.removeAttribute("value"),c==null&&f!=null&&(t.defaultChecked=!!f),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?t.name=""+li(T):t.removeAttribute("name")}function Nm(t,n,a,r,c,f,x,T){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){cf(t);return}a=a!=null?""+li(a):"",n=n!=null?""+li(n):a,T||n===t.value||(t.value=n),t.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=T?t.checked:!!r,t.defaultChecked=!!r,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(t.name=x),cf(t)}function ff(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function _r(t,n,a,r){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&r&&(t[a].defaultSelected=!0)}else{for(a=""+li(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,r&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function Um(t,n,a){if(n!=null&&(n=""+li(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+li(a):""}function Lm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Rt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=li(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),cf(t)}function xr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var jy=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Om(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||jy.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function zm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Oe=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(Om(t,c,r),Oe=!0)}else for(var f in n)n.hasOwnProperty(f)&&Om(t,f,n[f])}function hf(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Zy=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ky=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Jl(t){return Ky.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ji(){}var df=null;function pf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var yr=null,Sr=null;function Pm(t){var n=ye(t);if(n&&(t=n.stateNode)){var a=t[Wt]||null;t:switch(t=n.stateNode,n.type){case"input":if(uf(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ei(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var c=r[Wt]||null;if(!c)throw Error(s(90));uf(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Dm(r)}break t;case"textarea":Um(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&_r(t,!!a.multiple,n,!1)}}}var mf=!1;function Bm(t,n,a){if(mf)return t(n,a);mf=!0;try{var r=t(n);return r}finally{if(mf=!1,(yr!==null||Sr!==null)&&(Jc(),yr&&(n=yr,t=Sr,Sr=yr=null,Pm(n),t)))for(n=0;n<t.length;n++)Pm(t[n])}}function Oo(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Wt]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var _a=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),vf=!1;if(_a)try{var zo={};Object.defineProperty(zo,"passive",{get:function(){vf=!0}}),window.addEventListener("test",zo,zo),window.removeEventListener("test",zo,zo)}catch{vf=!1}var Xa=null,gf=null,$l=null;function Im(){if($l)return $l;var t,n=gf,a=n.length,r,c="value"in Xa?Xa.value:Xa.textContent,f=c.length;for(t=0;t<a&&n[t]===c[t];t++);var x=a-t;for(r=1;r<=x&&n[a-r]===c[f-r];r++);return $l=c.slice(t,1<r?1-r:void 0)}function tc(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function ec(){return!0}function Fm(){return!1}function Yn(t){function n(a,r,c,f,x){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=f,this.target=x,this.currentTarget=null;for(var T in t)t.hasOwnProperty(T)&&(a=t[T],this[T]=a?a(f):f[T]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?ec:Fm,this.isPropagationStopped=Fm,this}return L(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=ec)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=ec)},persist:function(){},isPersistent:ec}),n}var qa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},nc=Yn(qa),Po=L({},qa,{view:0,detail:0}),Qy=Yn(Po),_f,xf,Bo,ic=L({},Po,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Sf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Bo&&(Bo&&t.type==="mousemove"?(_f=t.screenX-Bo.screenX,xf=t.screenY-Bo.screenY):xf=_f=0,Bo=t),_f)},movementY:function(t){return"movementY"in t?t.movementY:xf}}),Hm=Yn(ic),Jy=L({},ic,{dataTransfer:0}),$y=Yn(Jy),tS=L({},Po,{relatedTarget:0}),yf=Yn(tS),eS=L({},qa,{animationName:0,elapsedTime:0,pseudoElement:0}),nS=Yn(eS),iS=L({},qa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),aS=Yn(iS),sS=L({},qa,{data:0}),Vm=Yn(sS),rS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},oS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},lS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function cS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=lS[t])?!!n[t]:!1}function Sf(){return cS}var uS=L({},Po,{key:function(t){if(t.key){var n=rS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=tc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?oS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Sf,charCode:function(t){return t.type==="keypress"?tc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?tc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),fS=Yn(uS),hS=L({},ic,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Gm=Yn(hS),dS=L({},qa,{submitter:0}),pS=Yn(dS),mS=L({},Po,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Sf}),vS=Yn(mS),gS=L({},qa,{propertyName:0,elapsedTime:0,pseudoElement:0}),_S=Yn(gS),xS=L({},ic,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),yS=Yn(xS),SS=L({},qa,{newState:0,oldState:0,source:0}),MS=Yn(SS),ES=[9,13,27,32],Mf=_a&&"CompositionEvent"in window,Io=null;_a&&"documentMode"in document&&(Io=document.documentMode);var TS=_a&&"TextEvent"in window&&!Io,km=_a&&(!Mf||Io&&8<Io&&11>=Io),Xm=" ",qm=!1;function Ym(t,n){switch(t){case"keyup":return ES.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Wm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Mr=!1;function bS(t,n){switch(t){case"compositionend":return Wm(n);case"keypress":return n.which!==32?null:(qm=!0,Xm);case"textInput":return t=n.data,t===Xm&&qm?null:t;default:return null}}function AS(t,n){if(Mr)return t==="compositionend"||!Mf&&Ym(t,n)?(t=Im(),$l=gf=Xa=null,Mr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return km&&n.locale!=="ko"?null:n.data;default:return null}}var wS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function jm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!wS[t.type]:n==="textarea"}function Zm(t,n,a,r){yr?Sr?Sr.push(r):Sr=[r]:yr=r,n=au(n,"onChange"),0<n.length&&(a=new nc("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Fo=null,Ho=null;function RS(t){Pg(t,0)}function ac(t){var n=Tn(t);if(Dm(n))return t}function Km(t,n){if(t==="change")return n}var Qm=!1;if(_a){var Ef;if(_a){var Tf="oninput"in document;if(!Tf){var Jm=document.createElement("div");Jm.setAttribute("oninput","return;"),Tf=typeof Jm.oninput=="function"}Ef=Tf}else Ef=!1;Qm=Ef&&(!document.documentMode||9<document.documentMode)}function $m(){Fo&&(Fo.detachEvent("onpropertychange",t0),Ho=Fo=null)}function t0(t){if(t.propertyName==="value"&&ac(Ho)){var n=[];Zm(n,Ho,t,pf(t)),Bm(RS,n)}}function CS(t,n,a){t==="focusin"?($m(),Fo=n,Ho=a,Fo.attachEvent("onpropertychange",t0)):t==="focusout"&&$m()}function DS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ac(Ho)}function NS(t,n){if(t==="click")return ac(n)}function US(t,n){if(t==="input"||t==="change")return ac(n)}function LS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ci=typeof Object.is=="function"?Object.is:LS;function Vo(t,n){if(ci(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!zt.call(n,c)||!ci(t[c],n[c]))return!1}return!0}function bf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function e0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function n0(t,n){var a=e0(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=e0(a)}}function i0(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?i0(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function a0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=bf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=bf(t.document)}return n}function Af(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var OS=_a&&"documentMode"in document&&11>=document.documentMode,Er=null,wf=null,Go=null,Rf=!1;function s0(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Rf||Er==null||Er!==bf(r)||(r=Er,"selectionStart"in r&&Af(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Go&&Vo(Go,r)||(Go=r,r=au(wf,"onSelect"),0<r.length&&(n=new nc("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=Er)))}function Ls(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Tr={animationend:Ls("Animation","AnimationEnd"),animationiteration:Ls("Animation","AnimationIteration"),animationstart:Ls("Animation","AnimationStart"),transitionrun:Ls("Transition","TransitionRun"),transitionstart:Ls("Transition","TransitionStart"),transitioncancel:Ls("Transition","TransitionCancel"),transitionend:Ls("Transition","TransitionEnd")},Cf={},r0={};_a&&(r0=document.createElement("div").style,"AnimationEvent"in window||(delete Tr.animationend.animation,delete Tr.animationiteration.animation,delete Tr.animationstart.animation),"TransitionEvent"in window||delete Tr.transitionend.transition);function Os(t){if(Cf[t])return Cf[t];if(!Tr[t])return t;var n=Tr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in r0)return Cf[t]=n[a];return t}var o0=Os("animationend"),l0=Os("animationiteration"),c0=Os("animationstart"),zS=Os("transitionrun"),PS=Os("transitionstart"),BS=Os("transitioncancel"),u0=Os("transitionend"),f0=new Map,Df="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Df.push("scrollEnd");function Ii(t,n){f0.set(t,n),vn(n,[t])}var IS=0;function xa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Gi.identifierPrefix;var a=IS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function h0(t){if(t==null||typeof t=="string")return t;var n=null,a=Xr;if(a!==null)for(var r=0;r<a.length;r++){var c=t[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function ya(t,n){return t=h0(t),n=h0(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var sc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ti=[],br=0,Nf=0;function rc(){for(var t=br,n=Nf=br=0;n<t;){var a=Ti[n];Ti[n++]=null;var r=Ti[n];Ti[n++]=null;var c=Ti[n];Ti[n++]=null;var f=Ti[n];if(Ti[n++]=null,r!==null&&c!==null){var x=r.pending;x===null?c.next=c:(c.next=x.next,x.next=c),r.pending=c}f!==0&&d0(a,c,f)}}function oc(t,n,a,r){Ti[br++]=t,Ti[br++]=n,Ti[br++]=a,Ti[br++]=r,Nf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Uf(t,n,a,r){return oc(t,n,a,r),lc(t)}function zs(t,n){return oc(t,null,null,n),lc(t)}function d0(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var c=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(c=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,c&&n!==null&&(c=31-Hn(a),t=f.hiddenUpdates,r=t[c],r===null?t[c]=[n]:r.push(n),n.lane=a|536870912),f):null}function lc(t){if(50<ul)throw ul=0,Qc=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Ar={};function FS(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ti(t,n,a,r){return new FS(t,n,a,r)}function Lf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Sa(t,n){var a=t.alternate;return a===null?(a=ti(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function p0(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function cc(t,n,a,r,c,f){var x=0;if(r=t,typeof r=="function")Lf(r)&&(x=1);else if(typeof r=="string")x=dM(t,a,Gt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Ht:return t=ti(31,a,n,c),t.elementType=Ht,t.lanes=f,t;case F:return Ps(a.children,c,f,n);case W:x=8,c|=24;break;case $:return t=ti(12,a,n,c|2),t.elementType=$,t.lanes=f,t;case st:return t=ti(13,a,n,c),t.elementType=st,t.lanes=f,t;case k:return t=ti(19,a,n,c),t.elementType=k,t.lanes=f,t;case ae:case V:return t=c|32,t=ti(30,a,n,t),t.elementType=V,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ct:x=10;break t;case ut:x=9;break t;case q:x=11;break t;case vt:x=14;break t;case yt:x=16,r=null;break t}x=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=ti(x,a,n,c),n.elementType=t,n.type=r,n.lanes=f,n}function Ps(t,n,a,r){return t=ti(7,t,r,n),t.lanes=a,t}function Of(t,n,a){return t=ti(6,t,null,n),t.lanes=a,t}function m0(t){var n=ti(18,null,null,0);return n.stateNode=t,n}function zf(t,n,a){return n=ti(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var v0=new WeakMap;function bi(t,n){if(typeof t=="object"&&t!==null){var a=v0.get(t);return a!==void 0?a:(n={value:t,source:n,stack:At(n)},v0.set(t,n),n)}return{value:t,source:n,stack:At(n)}}var wr=[],Rr=0,uc=null,ko=0,Ai=[],wi=0,Ya=null,$i=1,ta="";function Ma(t,n){wr[Rr++]=ko,wr[Rr++]=uc,uc=t,ko=n}function g0(t,n,a){Ai[wi++]=$i,Ai[wi++]=ta,Ai[wi++]=Ya,Ya=t;var r=$i;t=ta;var c=32-Hn(r)-1;r&=~(1<<c),a+=1;var f=32-Hn(n)+c;if(30<f){var x=c-c%5;f=(r&(1<<x)-1).toString(32),r>>=x,c-=x,$i=1<<32-Hn(n)+c|a<<c|r,ta=f+t}else $i=1<<f|a<<c|r,ta=t}function fc(t){t.return!==null&&(Ma(t,1),g0(t,1,0))}function Pf(t){for(;t===uc;)uc=wr[--Rr],wr[Rr]=null,ko=wr[--Rr],wr[Rr]=null;for(;t===Ya;)Ya=Ai[--wi],Ai[wi]=null,ta=Ai[--wi],Ai[wi]=null,$i=Ai[--wi],Ai[wi]=null}function _0(t,n){Ai[wi++]=$i,Ai[wi++]=ta,Ai[wi++]=Ya,$i=n.id,ta=n.overflow,Ya=t}var Cn=null,tn=null,Se=!1,Wa=null,Ri=!1,Bf=Error(s(519));function ja(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Xo(bi(n,t)),Bf}function x0(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Dt]=t,n[Wt]=r,a){case"dialog":Te("cancel",n),Te("close",n);break;case"iframe":case"object":case"embed":Te("load",n);break;case"video":case"audio":for(a=0;a<hl.length;a++)Te(hl[a],n);break;case"source":Te("error",n);break;case"img":case"image":case"link":Te("error",n),Te("load",n);break;case"details":Te("toggle",n);break;case"input":Te("invalid",n),Nm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Te("invalid",n);break;case"textarea":Te("invalid",n),Lm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||Hg(n.textContent,a)?(r.popover!=null&&(Te("beforetoggle",n),Te("toggle",n)),r.onScroll!=null&&Te("scroll",n),r.onScrollEnd!=null&&Te("scrollend",n),r.onClick!=null&&(n.onclick=Ji),n=!0):n=!1,n||ja(t,!0)}function hc(t){for(Cn=t.return;Cn;)switch(Cn.tag){case 5:case 31:case 13:Ri=!1;return;case 27:case 3:Ri=!0;return;default:Cn=Cn.return}}function Cr(t){if(t!==Cn)return!1;if(!Se)return hc(t),Se=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||dd(t.type,t.memoizedProps)),a=!a),a&&tn&&ja(t),hc(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));tn=s_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));tn=s_(t)}else n===27?(n=tn,us(t.type)?(t=Md,Md=null,tn=t):tn=n):tn=Cn?Di(t.stateNode.nextSibling):null;return!0}function Bs(){tn=Cn=null,Se=!1}function If(){var t=Wa;return t!==null&&(ii===null?ii=t:ii.push.apply(ii,t),Wa=null),t}function Xo(t){Wa===null?Wa=[t]:Wa.push(t)}var Ff=$t(null),Is=null,Ea=null;function Za(t,n,a){le(Ff,n._currentValue),n._currentValue=a}function Ta(t){t._currentValue=Ff.current,Ot(Ff)}function dc(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Hf(t,n,a,r){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var f=c.dependencies;if(f!==null){var x=c.child;f=f.firstContext;t:for(;f!==null;){var T=f;f=c;for(var P=0;P<n.length;P++)if(T.context===n[P]){f.lanes|=a,T=f.alternate,T!==null&&(T.lanes|=a),dc(f.return,a,t),r||(x=null);break t}f=T.next}}else if(c.tag===18){if(x=c.return,x===null)throw Error(s(341));x.lanes|=a,f=x.alternate,f!==null&&(f.lanes|=a),dc(x,a,t),x=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,x=c.alternate,x!==null&&(x.lanes|=a),dc(c.return,a,t),x=c.child,x=x!==null?x.sibling:null):x=c.child;if(x!==null)x.return=c;else for(x=c;x!==null;){if(x===t){x=null;break}if(c=x.sibling,c!==null){c.return=x.return,x=c;break}x=x.return}c=x}}function Fs(t,n,a,r){t=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var x=c.alternate;if(x===null)throw Error(s(387));if(x=x.memoizedProps,x!==null){var T=c.type;ci(c.pendingProps.value,x.value)||(t!==null?t.push(T):t=[T])}}else if(c===Je.current){if(x=c.alternate,x===null)throw Error(s(387));x.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(to):t=[to])}c=c.return}return t!==null&&Hf(n,t,a,r),n.flags|=262144,t!==null}function pc(t){for(t=t.firstContext;t!==null;){if(!ci(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Hs(t){Is=t,Ea=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Ln(t){return y0(Is,t)}function mc(t,n){return Is===null&&Hs(t),y0(t,n)}function y0(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Ea===null){if(t===null)throw Error(s(308));Ea=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Ea=Ea.next=n;return a}var HS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},VS=o.unstable_scheduleCallback,GS=o.unstable_NormalPriority,gn={$$typeof:ct,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Vf(){return{controller:new HS,data:new Map,refCount:0}}function qo(t){t.refCount--,t.refCount===0&&VS(GS,function(){t.controller.abort()})}function S0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Yo=null;function kS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Wo=null,Gf=0,Vs=0,Dr=null;function XS(t,n){if(Wo===null){var a=Wo=[];Gf=0,Vs=ad(),Dr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Gf++,n.then(M0,M0),n}function M0(){if(--Gf===0&&(Yo=null,Wo!==null)){Dr!==null&&(Dr.status="fulfilled");var t=Wo;Wo=null,Vs=0,Dr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function qS(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var E0=Et.S;Et.S=function(t,n){if(mg=X(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&XS(t,n),Yo!==null)for(var a=jr;a!==null;)S0(a,Yo),a=a.next;if(a=t.types,a!==null){for(var r=jr;r!==null;)S0(r,a),r=r.next;if(Vs!==0){r=Yo,r===null&&(r=Yo=[]);for(var c=0;c<a.length;c++){var f=a[c];r.indexOf(f)===-1&&r.push(f)}}}E0!==null&&E0(t,n)};var Gs=$t(null);function kf(){var t=Gs.current;return t!==null?t:Qe.pooledCache}function vc(t,n){n===null?le(Gs,Gs.current):le(Gs,n.pool)}function T0(){var t=kf();return t===null?null:{parent:gn._currentValue,pool:t}}var Nr=Error(s(460)),Xf=Error(s(474)),gc=Error(s(542)),_c={then:function(){}};function b0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function A0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Ji,Ji),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,R0(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Ji,Ji);else{if(t=Qe,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,R0(t),t}throw Xs=n,Nr}}function ks(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Xs=a,Nr):a}}var Xs=null;function w0(){if(Xs===null)throw Error(s(459));var t=Xs;return Xs=null,t}function R0(t){if(t===Nr||t===gc)throw Error(s(483))}var Ur=null,jo=0;function xc(t){var n=jo;return jo+=1,Ur===null&&(Ur=[]),A0(Ur,t,n)}function Ka(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function yc(t,n){throw n.$$typeof===I?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function C0(t){function n(j,G){if(t){var nt=j.deletions;nt===null?(j.deletions=[G],j.flags|=16):nt.push(G)}}function a(j,G){if(!t)return null;for(;G!==null;)n(j,G),G=G.sibling;return null}function r(j){for(var G=new Map;j!==null;)j.key===null?G.set(j.index,j):G.set(j.key,j),j=j.sibling;return G}function c(j,G){return j=Sa(j,G),j.index=0,j.sibling=null,j}function f(j,G,nt){return j.index=nt,t?(nt=j.alternate,nt!==null?(nt=nt.index,nt<G?(j.flags|=2,G):nt):(j.flags|=134217730,G)):(j.flags|=1048576,G)}function x(j){return t&&j.alternate===null&&(j.flags|=134217730),j}function T(j,G,nt,mt){return G===null||G.tag!==6?(G=Of(nt,j.mode,mt),G.return=j,G):(G=c(G,nt),G.return=j,G)}function P(j,G,nt,mt){var kt=nt.type;return kt===F?(j=ot(j,G,nt.props.children,mt,nt.key),Ka(j,nt),j):G!==null&&(G.elementType===kt||typeof kt=="object"&&kt!==null&&kt.$$typeof===yt&&ks(kt)===G.type)?(G=c(G,nt.props),Ka(G,nt),G.return=j,G):(G=cc(nt.type,nt.key,nt.props,null,j.mode,mt),Ka(G,nt),G.return=j,G)}function K(j,G,nt,mt){return G===null||G.tag!==4||G.stateNode.containerInfo!==nt.containerInfo||G.stateNode.implementation!==nt.implementation?(G=zf(nt,j.mode,mt),G.return=j,G):(G=c(G,nt.children||[]),G.return=j,G)}function ot(j,G,nt,mt,kt){return G===null||G.tag!==7?(G=Ps(nt,j.mode,mt,kt),G.return=j,G):(G=c(G,nt),G.return=j,G)}function _t(j,G,nt){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=Of(""+G,j.mode,nt),G.return=j,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case D:return nt=cc(G.type,G.key,G.props,null,j.mode,nt),Ka(nt,G),nt.return=j,nt;case w:return G=zf(G,j.mode,nt),G.return=j,G;case yt:return G=ks(G),_t(j,G,nt)}if(Rt(G)||rt(G))return G=Ps(G,j.mode,nt,null),G.return=j,G;if(typeof G.then=="function")return _t(j,xc(G),nt);if(G.$$typeof===ct)return _t(j,mc(j,G),nt);yc(j,G)}return null}function Y(j,G,nt,mt){var kt=G!==null?G.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return kt!==null?null:T(j,G,""+nt,mt);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case D:return nt.key===kt?P(j,G,nt,mt):null;case w:return nt.key===kt?K(j,G,nt,mt):null;case yt:return nt=ks(nt),Y(j,G,nt,mt)}if(Rt(nt)||rt(nt))return kt!==null?null:ot(j,G,nt,mt,null);if(typeof nt.then=="function")return Y(j,G,xc(nt),mt);if(nt.$$typeof===ct)return Y(j,G,mc(j,nt),mt);yc(j,nt)}return null}function it(j,G,nt,mt,kt){if(typeof mt=="string"&&mt!==""||typeof mt=="number"||typeof mt=="bigint")return j=j.get(nt)||null,T(G,j,""+mt,kt);if(typeof mt=="object"&&mt!==null){switch(mt.$$typeof){case D:return j=j.get(mt.key===null?nt:mt.key)||null,P(G,j,mt,kt);case w:return j=j.get(mt.key===null?nt:mt.key)||null,K(G,j,mt,kt);case yt:return mt=ks(mt),it(j,G,nt,mt,kt)}if(Rt(mt)||rt(mt))return j=j.get(nt)||null,ot(G,j,mt,kt,null);if(typeof mt.then=="function")return it(j,G,nt,xc(mt),kt);if(mt.$$typeof===ct)return it(j,G,nt,mc(G,mt),kt);yc(G,mt)}return null}function Lt(j,G,nt,mt){for(var kt=null,Re=null,te=G,ce=G=0,yn=null;te!==null&&ce<nt.length;ce++){te.index>ce?(yn=te,te=null):yn=te.sibling;var De=Y(j,te,nt[ce],mt);if(De===null){te===null&&(te=yn);break}t&&te&&De.alternate===null&&n(j,te),G=f(De,G,ce),Re===null?kt=De:Re.sibling=De,Re=De,te=yn}if(ce===nt.length)return a(j,te),Se&&Ma(j,ce),kt;if(te===null){for(;ce<nt.length;ce++)te=_t(j,nt[ce],mt),te!==null&&(G=f(te,G,ce),Re===null?kt=te:Re.sibling=te,Re=te);return Se&&Ma(j,ce),kt}for(te=r(te);ce<nt.length;ce++)yn=it(te,j,ce,nt[ce],mt),yn!==null&&(t&&(De=yn.alternate,De!==null&&te.delete(De.key===null?ce:De.key)),G=f(yn,G,ce),Re===null?kt=yn:Re.sibling=yn,Re=yn);return t&&te.forEach(function(ms){return n(j,ms)}),Se&&Ma(j,ce),kt}function jt(j,G,nt,mt){if(nt==null)throw Error(s(151));for(var kt=null,Re=null,te=G,ce=G=0,yn=null,De=nt.next();te!==null&&!De.done;ce++,De=nt.next()){te.index>ce?(yn=te,te=null):yn=te.sibling;var ms=Y(j,te,De.value,mt);if(ms===null){te===null&&(te=yn);break}t&&te&&ms.alternate===null&&n(j,te),G=f(ms,G,ce),Re===null?kt=ms:Re.sibling=ms,Re=ms,te=yn}if(De.done)return a(j,te),Se&&Ma(j,ce),kt;if(te===null){for(;!De.done;ce++,De=nt.next())De=_t(j,De.value,mt),De!==null&&(G=f(De,G,ce),Re===null?kt=De:Re.sibling=De,Re=De);return Se&&Ma(j,ce),kt}for(te=r(te);!De.done;ce++,De=nt.next())De=it(te,j,ce,De.value,mt),De!==null&&(t&&(yn=De.alternate,yn!==null&&te.delete(yn.key===null?ce:yn.key)),G=f(De,G,ce),Re===null?kt=De:Re.sibling=De,Re=De);return t&&te.forEach(function(bM){return n(j,bM)}),Se&&Ma(j,ce),kt}function ve(j,G,nt,mt){if(typeof nt=="object"&&nt!==null&&nt.type===F&&nt.key===null&&nt.props.ref===void 0&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case D:t:{for(var kt=nt.key;G!==null;){if(G.key===kt){if(kt=nt.type,kt===F){if(G.tag===7){a(j,G.sibling),mt=c(G,nt.props.children),Ka(mt,nt),mt.return=j,j=mt;break t}}else if(G.elementType===kt||typeof kt=="object"&&kt!==null&&kt.$$typeof===yt&&ks(kt)===G.type){a(j,G.sibling),mt=c(G,nt.props),Ka(mt,nt),mt.return=j,j=mt;break t}a(j,G);break}else n(j,G);G=G.sibling}nt.type===F?(mt=Ps(nt.props.children,j.mode,mt,nt.key),Ka(mt,nt),mt.return=j,j=mt):(mt=cc(nt.type,nt.key,nt.props,null,j.mode,mt),Ka(mt,nt),mt.return=j,j=mt)}return x(j);case w:t:{for(kt=nt.key;G!==null;){if(G.key===kt)if(G.tag===4&&G.stateNode.containerInfo===nt.containerInfo&&G.stateNode.implementation===nt.implementation){a(j,G.sibling),mt=c(G,nt.children||[]),mt.return=j,j=mt;break t}else{a(j,G);break}else n(j,G);G=G.sibling}mt=zf(nt,j.mode,mt),mt.return=j,j=mt}return x(j);case yt:return nt=ks(nt),ve(j,G,nt,mt)}if(Rt(nt))return Lt(j,G,nt,mt);if(rt(nt)){if(kt=rt(nt),typeof kt!="function")throw Error(s(150));return nt=kt.call(nt),jt(j,G,nt,mt)}if(typeof nt.then=="function")return ve(j,G,xc(nt),mt);if(nt.$$typeof===ct)return ve(j,G,mc(j,nt),mt);yc(j,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,G!==null&&G.tag===6?(a(j,G.sibling),mt=c(G,nt),mt.return=j,j=mt):(a(j,G),mt=Of(nt,j.mode,mt),mt.return=j,j=mt),x(j)):a(j,G)}return function(j,G,nt,mt){try{jo=0;var kt=ve(j,G,nt,mt);return Ur=null,kt}catch(te){if(te===Nr||te===gc)throw te;var Re=ti(29,te,null,j.mode);return Re.lanes=mt,Re.return=j,Re}finally{}}}var qs=C0(!0),D0=C0(!1),Qa=!1;function qf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Yf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ja(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function $a(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ie&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=lc(t),d0(t,null,a),n}return oc(t,r,n,a),lc(t)}function Zo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,Q(t,a)}}function Wf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=x:f=f.next=x,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var jf=!1;function Ko(){if(jf){var t=Dr;if(t!==null)throw t}}function Qo(t,n,a,r){jf=!1;var c=t.updateQueue;Qa=!1;var f=c.firstBaseUpdate,x=c.lastBaseUpdate,T=c.shared.pending;if(T!==null){c.shared.pending=null;var P=T,K=P.next;P.next=null,x===null?f=K:x.next=K,x=P;var ot=t.alternate;ot!==null&&(ot=ot.updateQueue,T=ot.lastBaseUpdate,T!==x&&(T===null?ot.firstBaseUpdate=K:T.next=K,ot.lastBaseUpdate=P))}if(f!==null){var _t=c.baseState;x=0,ot=K=P=null,T=f;do{var Y=T.lane&-536870913,it=Y!==T.lane;if(it?(we&Y)===Y:(r&Y)===Y){Y!==0&&Y===Vs&&(jf=!0),ot!==null&&(ot=ot.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});t:{var Lt=t,jt=T;Y=n;var ve=a;switch(jt.tag){case 1:if(Lt=jt.payload,typeof Lt=="function"){_t=Lt.call(ve,_t,Y);break t}_t=Lt;break t;case 3:Lt.flags=Lt.flags&-65537|128;case 0:if(Lt=jt.payload,Y=typeof Lt=="function"?Lt.call(ve,_t,Y):Lt,Y==null)break t;_t=L({},_t,Y);break t;case 2:Qa=!0}}Y=T.callback,Y!==null&&(t.flags|=64,it&&(t.flags|=8192),it=c.callbacks,it===null?c.callbacks=[Y]:it.push(Y))}else it={lane:Y,tag:T.tag,payload:T.payload,callback:T.callback,next:null},ot===null?(K=ot=it,P=_t):ot=ot.next=it,x|=Y;if(T=T.next,T===null){if(T=c.shared.pending,T===null)break;it=T,T=it.next,it.next=null,c.lastBaseUpdate=it,c.shared.pending=null}}while(!0);ot===null&&(P=_t),c.baseState=P,c.firstBaseUpdate=K,c.lastBaseUpdate=ot,f===null&&(c.shared.lanes=0),rs|=x,t.lanes=x,t.memoizedState=_t}}function N0(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function U0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)N0(a[t],n)}var ts=$t(null),Sc=$t(0);function L0(t,n){t=Ca,le(Sc,t),le(ts,n),Ca=t|n.baseLanes}function Zf(){le(Sc,Ca),le(ts,ts.current)}function Kf(){Ca=Sc.current,Ot(ts),Ot(Sc)}var On=$t(null),Gn=null;function es(t){var n=t.alternate;le(zn,zn.current&1),le(On,t),Gn===null&&(n===null||ts.current!==null||n.memoizedState!==null)&&(Gn=t)}function Qf(t){le(zn,zn.current),le(On,t),Gn===null&&(Gn=t)}function O0(t){t.tag===22?(le(zn,zn.current),le(On,t),Gn===null&&(Gn=t)):ns()}function ns(){le(zn,zn.current),le(On,On.current)}function ui(t){Ot(On),Gn===t&&(Gn=null),Ot(zn)}var zn=$t(0);function Jo(t,n){le(On,On.current),le(zn,n)}function Jf(t){Ot(zn),Ot(On),Gn===t&&(Gn=null)}function Mc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||yd(a)||Sd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ba=0,me=null,We=null,_n=null,Ec=!1,Lr=!1,Ys=!1,Tc=0,$o=0,Or=null,YS=0;function fn(){throw Error(s(321))}function $f(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ci(t[a],n[a]))return!1;return!0}function th(t,n,a,r,c,f){return ba=f,me=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Et.H=t===null||t.memoizedState===null?gv:_v,Ys=!1,f=a(r,c),Ys=!1,Lr&&(f=P0(n,a,r,c)),z0(t),f}function z0(t){Et.H=Nc;var n=We!==null&&We.next!==null;if(ba=0,_n=We=me=null,Ec=!1,$o=0,Or=null,n)throw Error(s(300));t===null||xn||(t=t.dependencies,t!==null&&pc(t)&&(xn=!0))}function P0(t,n,a,r){me=t;var c=0;do{if(Lr&&(Or=null),$o=0,Lr=!1,25<=c)throw Error(s(301));if(c+=1,_n=We=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}Et.H=t1,f=n(a,r)}while(Lr);return f}function WS(){var t=Et.H,n=t.useState()[0];return n=typeof n.then=="function"?tl(n):n,t=t.useState()[0],(We!==null?We.memoizedState:null)!==t&&(me.flags|=1024),n}function eh(){var t=Tc!==0;return Tc=0,t}function nh(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function ih(t){if(Ec){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Ec=!1}ba=0,_n=We=me=null,Lr=!1,$o=Tc=0,Or=null}function Wn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return _n===null?me.memoizedState=_n=t:_n=_n.next=t,_n}function pn(){if(We===null){var t=me.alternate;t=t!==null?t.memoizedState:null}else t=We.next;var n=_n===null?me.memoizedState:_n.next;if(n!==null)_n=n,We=t;else{if(t===null)throw me.alternate===null?Error(s(467)):Error(s(310));We=t,t={memoizedState:We.memoizedState,baseState:We.baseState,baseQueue:We.baseQueue,queue:We.queue,next:null},_n===null?me.memoizedState=_n=t:_n=_n.next=t}return _n}function bc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function tl(t){var n=$o;return $o+=1,Or===null&&(Or=[]),t=A0(Or,t,n),n=me,(_n===null?n.memoizedState:_n.next)===null&&(n=n.alternate,Et.H=n===null||n.memoizedState===null?gv:_v),t}function Ac(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return tl(t);if(t.$$typeof===dt)return;if(t.$$typeof===ct)return Ln(t)}throw Error(s(438,String(t)))}function ah(t){var n=null,a=me.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=me.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=bc(),me.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=oe;return n.index++,a}function Aa(t,n){return typeof n=="function"?n(t):n}function wc(t){var n=pn();return sh(n,We,t)}function sh(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=t.baseQueue,f=r.pending;if(f!==null){if(c!==null){var x=c.next;c.next=f.next,f.next=x}n.baseQueue=c=f,r.pending=null}if(f=t.baseState,c===null)t.memoizedState=f;else{n=c.next;var T=x=null,P=null,K=n,ot=!1;do{var _t=K.lane&-536870913;if(_t!==K.lane?(we&_t)===_t:(ba&_t)===_t){var Y=K.revertLane;if(Y===0)P!==null&&(P=P.next={lane:0,revertLane:0,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null}),_t===Vs&&(ot=!0);else if((ba&Y)===Y){K=K.next,Y===Vs&&(ot=!0);continue}else _t={lane:0,revertLane:K.revertLane,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},P===null?(T=P=_t,x=f):P=P.next=_t,me.lanes|=Y,rs|=Y;_t=K.action,Ys&&a(f,_t),f=K.hasEagerState?K.eagerState:a(f,_t)}else Y={lane:_t,revertLane:K.revertLane,gesture:K.gesture,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},P===null?(T=P=Y,x=f):P=P.next=Y,me.lanes|=_t,rs|=_t;K=K.next}while(K!==null&&K!==n);if(P===null?x=f:P.next=T,!ci(f,t.memoizedState)&&(xn=!0,ot&&(a=Dr,a!==null)))throw a;t.memoizedState=f,t.baseState=x,t.baseQueue=P,r.lastRenderedState=f}return c===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function rh(t){var n=pn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var x=c=c.next;do f=t(f,x.action),x=x.next;while(x!==c);ci(f,n.memoizedState)||(xn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function B0(t,n,a){var r=me,c=pn(),f=Se;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var x=!ci((We||c).memoizedState,a);if(x&&(c.memoizedState=a,xn=!0),c=c.queue,ch(H0.bind(null,r,c,t),[t]),t=c.getSnapshot!==n||x||_n!==null&&(_n.memoizedState.tag&1)!==0,zr(t?9:8,{destroy:void 0},F0.bind(null,r,c,a,n),null),t){if(r.flags|=2048,Qe===null)throw Error(s(349));f||(ba&127)!==0||I0(r,n,a)}return a}function I0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=me.updateQueue,n===null?(n=bc(),me.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function F0(t,n,a,r){n.value=a,n.getSnapshot=r,V0(n)&&G0(t)}function H0(t,n,a){return a(function(){V0(n)&&G0(t)})}function V0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ci(t,a)}catch{return!0}}function G0(t){var n=zs(t,2);n!==null&&ai(n,t,2)}function oh(t){var n=Wn();if(typeof t=="function"){var a=t;if(t=a(),Ys){En(!0);try{a()}finally{En(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:t},n}function k0(t,n,a,r){return t.baseState=a,sh(t,We,typeof r=="function"?r:Aa)}function jS(t,n,a,r,c){if(Dc(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){f.listeners.push(x)}};Et.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,X0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function X0(t,n){var a=n.action,r=n.payload,c=t.state;if(n.isTransition){var f=Et.T,x={};x.types=f!==null?f.types:null,Et.T=x;try{var T=a(c,r),P=Et.S;P!==null&&P(x,T),q0(t,n,T)}catch(K){lh(t,n,K)}finally{f!==null&&x.types!==null&&(f.types=x.types),Et.T=f}}else try{f=a(c,r),q0(t,n,f)}catch(K){lh(t,n,K)}}function q0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){Y0(t,n,r)},function(r){return lh(t,n,r)}):Y0(t,n,a)}function Y0(t,n,a){n.status="fulfilled",n.value=a,W0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,X0(t,a)))}function lh(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,W0(n),n=n.next;while(n!==r)}t.action=null}function W0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function j0(t,n){return n}function Z0(t,n){if(Se){var a=Qe.formState;if(a!==null){t:{var r=me;if(Se){if(tn){e:{for(var c=tn,f=Ri;c.nodeType!==8;){if(!f){c=null;break e}if(c=Di(c.nextSibling),c===null){c=null;break e}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){tn=Di(c.nextSibling),r=c.data==="F!";break t}}ja(r)}r=!1}r&&(n=a[0])}}return a=Wn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:j0,lastRenderedState:n},a.queue=r,a=pv.bind(null,me,r),r.dispatch=a,r=oh(!1),f=ph.bind(null,me,!1,r.queue),r=Wn(),c={state:n,dispatch:null,action:t,pending:null},r.queue=c,a=jS.bind(null,me,c,f,a),c.dispatch=a,r.memoizedState=t,[n,a,!1]}function K0(t){var n=pn();return Q0(n,We,t)}function Q0(t,n,a){if(n=sh(t,n,j0)[0],t=wc(Aa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=tl(n)}catch(x){throw x===Nr?gc:x}else r=n;n=pn();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(me.flags|=2048,zr(9,{destroy:void 0},ZS.bind(null,c,a),null)),[r,f,t]}function ZS(t,n){t.action=n}function J0(t){var n=pn(),a=We;if(a!==null)return Q0(n,a,t);pn(),n=n.memoizedState,a=pn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function zr(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=me.updateQueue,n===null&&(n=bc(),me.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function $0(){return pn().memoizedState}function Rc(t,n,a,r){var c=Wn();me.flags|=t,c.memoizedState=zr(1|n,{destroy:void 0},a,r===void 0?null:r)}function Cc(t,n,a,r){var c=pn();r=r===void 0?null:r;var f=c.memoizedState.inst;We!==null&&r!==null&&$f(r,We.memoizedState.deps)?c.memoizedState=zr(n,f,a,r):(me.flags|=t,c.memoizedState=zr(1|n,f,a,r))}function tv(t,n){Rc(8390656,8,t,n)}function ch(t,n){Cc(2048,8,t,n)}function KS(t){me.flags|=4;var n=me.updateQueue;if(n===null)n=bc(),me.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function ev(t){var n=pn().memoizedState;return KS({ref:n,nextImpl:t}),function(){if((Ie&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function nv(t,n){return Cc(4,2,t,n)}function iv(t,n){return Cc(4,4,t,n)}function av(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function sv(t,n,a){a=a!=null?a.concat([t]):null,Cc(4,4,av.bind(null,n,t),a)}function uh(){}function rv(t,n){var a=pn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&$f(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function ov(t,n){var a=pn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&$f(n,r[1]))return r[0];if(r=t(),Ys){En(!0);try{t()}finally{En(!1)}}return a.memoizedState=[r,n],r}function fh(t,n,a){return a===void 0||(ba&1073741824)!==0&&(we&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=gg(),me.lanes|=t,rs|=t,a)}function lv(t,n,a,r){return ci(a,n)?a:ts.current!==null?(t=fh(t,a,r),ci(t,n)||(xn=!0),t):(ba&106)===0||(ba&1073741824)!==0&&(we&261930)===0?(xn=!0,t.memoizedState=a):(t=gg(),me.lanes|=t,rs|=t,n)}function cv(t,n,a,r,c){var f=qt.p;qt.p=f!==0&&8>f?f:8;var x=Et.T,T={};T.types=x!==null?x.types:null,Et.T=T,ph(t,!1,n,a);try{var P=c(),K=Et.S;if(K!==null&&K(T,P),P!==null&&typeof P=="object"&&typeof P.then=="function"){var ot=qS(P,r);el(t,n,ot,pi(t))}else el(t,n,r,pi(t))}catch(_t){el(t,n,{then:function(){},status:"rejected",reason:_t},pi())}finally{qt.p=f,x!==null&&T.types!==null&&(x.types=T.types),Et.T=x}}function QS(){}function hh(t,n,a,r){if(t.tag!==5)throw Error(s(476));var c=uv(t).queue;cv(t,c,n,H,a===null?QS:function(){return fv(t),a(r)})}function uv(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:H,baseState:H,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:H},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function fv(t){var n=uv(t);n.next===null&&(n=t.alternate.memoizedState),el(t,n.next.queue,{},pi())}function dh(){return Ln(to)}function hv(){return pn().memoizedState}function dv(){return pn().memoizedState}function JS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=pi();t=Ja(a);var r=$a(n,t,a);r!==null&&(ai(r,n,a),Zo(r,n,a)),n={cache:Vf()},t.payload=n;return}n=n.return}}function $S(t,n,a){var r=pi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Dc(t)?mv(n,a):(a=Uf(t,n,a,r),a!==null&&(ai(a,t,r),vv(a,n,r)))}function pv(t,n,a){var r=pi();el(t,n,a,r)}function el(t,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Dc(t))mv(n,c);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var x=n.lastRenderedState,T=f(x,a);if(c.hasEagerState=!0,c.eagerState=T,ci(T,x))return oc(t,n,c,0),Qe===null&&rc(),!1}catch{}finally{}if(a=Uf(t,n,c,r),a!==null)return ai(a,t,r),vv(a,n,r),!0}return!1}function ph(t,n,a,r){if(r={lane:2,revertLane:ad(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Dc(t)){if(n)throw Error(s(479))}else n=Uf(t,a,r,2),n!==null&&ai(n,t,2)}function Dc(t){var n=t.alternate;return t===me||n!==null&&n===me}function mv(t,n){Lr=Ec=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function vv(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,Q(t,a)}}var Nc={readContext:Ln,use:Ac,useCallback:fn,useContext:fn,useEffect:fn,useImperativeHandle:fn,useLayoutEffect:fn,useInsertionEffect:fn,useMemo:fn,useReducer:fn,useRef:fn,useState:fn,useDebugValue:fn,useDeferredValue:fn,useTransition:fn,useSyncExternalStore:fn,useId:fn,useHostTransitionStatus:fn,useFormState:fn,useActionState:fn,useOptimistic:fn,useMemoCache:fn,useCacheRefresh:fn,useEffectEvent:fn},gv={readContext:Ln,use:Ac,useCallback:function(t,n){return Wn().memoizedState=[t,n===void 0?null:n],t},useContext:Ln,useEffect:tv,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Rc(4194308,4,av.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Rc(4194308,4,t,n)},useInsertionEffect:function(t,n){Rc(4,2,t,n)},useMemo:function(t,n){var a=Wn();n=n===void 0?null:n;var r=t();if(Ys){En(!0);try{t()}finally{En(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Wn();if(a!==void 0){var c=a(n);if(Ys){En(!0);try{a(n)}finally{En(!1)}}}else c=n;return r.memoizedState=r.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},r.queue=t,t=t.dispatch=$S.bind(null,me,t),[r.memoizedState,t]},useRef:function(t){var n=Wn();return t={current:t},n.memoizedState=t},useState:function(t){t=oh(t);var n=t.queue,a=pv.bind(null,me,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:uh,useDeferredValue:function(t,n){var a=Wn();return fh(a,t,n)},useTransition:function(){var t=oh(!1);return t=cv.bind(null,me,t.queue,!0,!1),Wn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=me,c=Wn();if(Se){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Qe===null)throw Error(s(349));(we&127)!==0||I0(r,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,tv(H0.bind(null,r,f,t),[t]),r.flags|=2048,zr(9,{destroy:void 0},F0.bind(null,r,f,a,n),null),a},useId:function(){var t=Wn(),n=Qe.identifierPrefix;if(Se){var a=ta,r=$i;a=(r&~(1<<32-Hn(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Tc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=YS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:dh,useFormState:Z0,useActionState:Z0,useOptimistic:function(t){var n=Wn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=ph.bind(null,me,!0,a),a.dispatch=n,[t,n]},useMemoCache:ah,useCacheRefresh:function(){return Wn().memoizedState=JS.bind(null,me)},useEffectEvent:function(t){var n=Wn(),a={impl:t};return n.memoizedState=a,function(){if((Ie&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},_v={readContext:Ln,use:Ac,useCallback:rv,useContext:Ln,useEffect:ch,useImperativeHandle:sv,useInsertionEffect:nv,useLayoutEffect:iv,useMemo:ov,useReducer:wc,useRef:$0,useState:function(){return wc(Aa)},useDebugValue:uh,useDeferredValue:function(t,n){var a=pn();return lv(a,We.memoizedState,t,n)},useTransition:function(){var t=wc(Aa)[0],n=pn().memoizedState;return[typeof t=="boolean"?t:tl(t),n]},useSyncExternalStore:B0,useId:hv,useHostTransitionStatus:dh,useFormState:K0,useActionState:K0,useOptimistic:function(t,n){var a=pn();return k0(a,We,t,n)},useMemoCache:ah,useCacheRefresh:dv,useEffectEvent:ev},t1={readContext:Ln,use:Ac,useCallback:rv,useContext:Ln,useEffect:ch,useImperativeHandle:sv,useInsertionEffect:nv,useLayoutEffect:iv,useMemo:ov,useReducer:rh,useRef:$0,useState:function(){return rh(Aa)},useDebugValue:uh,useDeferredValue:function(t,n){var a=pn();return We===null?fh(a,t,n):lv(a,We.memoizedState,t,n)},useTransition:function(){var t=rh(Aa)[0],n=pn().memoizedState;return[typeof t=="boolean"?t:tl(t),n]},useSyncExternalStore:B0,useId:hv,useHostTransitionStatus:dh,useFormState:J0,useActionState:J0,useOptimistic:function(t,n){var a=pn();return We!==null?k0(a,We,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:ah,useCacheRefresh:dv,useEffectEvent:ev};function mh(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:L({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var vh={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=pi(),c=Ja(r);c.payload=n,a!=null&&(c.callback=a),n=$a(t,c,r),n!==null&&(ai(n,t,r),Zo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=pi(),c=Ja(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=$a(t,c,r),n!==null&&(ai(n,t,r),Zo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=pi(),r=Ja(a);r.tag=2,n!=null&&(r.callback=n),n=$a(t,r,a),n!==null&&(ai(n,t,a),Zo(n,t,a))}};function xv(t,n,a,r,c,f,x){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,x):n.prototype&&n.prototype.isPureReactComponent?!Vo(a,r)||!Vo(c,f):!0}function yv(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&vh.enqueueReplaceState(n,n.state,null)}function Ws(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=L({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function Sv(t){sc(t)}function Mv(t){console.error(t)}function Ev(t){sc(t)}function Uc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Tv(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function gh(t,n,a){return a=Ja(a),a.tag=3,a.payload={element:null},a.callback=function(){Uc(t,n)},a}function bv(t){return t=Ja(t),t.tag=3,t}function Av(t,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=r.value;t.payload=function(){return c(f)},t.callback=function(){Tv(n,a,r)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(t.callback=function(){Tv(n,a,r),typeof c!="function"&&(os===null?os=new Set([this]):os.add(this));var T=r.stack;this.componentDidCatch(r.value,{componentStack:T!==null?T:""})})}function e1(t,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Fs(n,a,c,!0),a=On.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Gn===null?$c():a.alternate===null&&hn===0&&(hn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===_c?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),ed(t,r,c)),!1;case 22:return a.flags|=65536,r===_c?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),ed(t,r,c)),!1}throw Error(s(435,a.tag))}return ed(t,r,c),$c(),!1}if(Se)return n=On.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==Bf&&(t=Error(s(422),{cause:r}),Xo(bi(t,a)))):(r!==Bf&&(n=Error(s(423),{cause:r}),Xo(bi(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,r=bi(r,a),c=gh(t.stateNode,r,c),Wf(t,c),hn!==4&&(hn=2)),!1;var f=Error(s(520),{cause:r});if(f=bi(f,a),cl===null?cl=[f]:cl.push(f),hn!==4&&(hn=2),n===null)return!0;r=bi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=gh(a.stateNode,r,t),Wf(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(os===null||!os.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=bv(c),Av(c,t,a,r),Wf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var _h=Error(s(461)),xn=!1;function bn(t,n,a,r){n.child=t===null?D0(n,null,a,r):qs(n,t.child,a,r)}function wv(t,n,a,r,c){a=a.render;var f=n.ref;if("ref"in r){var x={};for(var T in r)T!=="ref"&&(x[T]=r[T])}else x=r;return Hs(n),r=th(t,n,a,x,f,c),T=eh(),t!==null&&!xn?(nh(t,n,c),wa(t,n,c)):(Se&&T&&fc(n),n.flags|=1,bn(t,n,r,c),n.child)}function Rv(t,n,a,r,c){if(t===null){var f=a.type;return typeof f=="function"&&!Lf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Cv(t,n,f,r,c)):(t=cc(a.type,null,r,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!Ah(t,c)){var x=f.memoizedProps;if(a=a.compare,a=a!==null?a:Vo,a(x,r)&&t.ref===n.ref)return wa(t,n,c)}return n.flags|=1,t=Sa(f,r),t.ref=n.ref,t.return=n,n.child=t}function Cv(t,n,a,r,c){if(t!==null){var f=t.memoizedProps;if(Vo(f,r)&&t.ref===n.ref)if(xn=!1,n.pendingProps=r=f,Ah(t,c))(t.flags&131072)!==0&&(xn=!0);else return n.lanes=t.lanes,wa(t,n,c)}return xh(t,n,a,r,c)}function Dv(t,n,a,r){var c=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~f}else r=0,n.child=null;return Nv(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&vc(n,f!==null?f.cachePool:null),f!==null?L0(n,f):Zf(),O0(n);else return r=n.lanes=536870912,Nv(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(vc(n,f.cachePool),L0(n,f),ns(),n.memoizedState=null):(t!==null&&vc(n,null),Zf(),ns());return bn(t,n,c,a),n.child}function nl(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Nv(t,n,a,r,c){var f=kf();return f=f===null?null:{parent:gn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&vc(n,null),Zf(),O0(n),t!==null&&Fs(t,n,r,!0),n.childLanes=c,null}function Lc(t,n){return n=Oc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Uv(t,n,a){return qs(n,t.child,null,a),t=Lc(n,n.pendingProps),t.flags|=2,ui(n),n.memoizedState=null,t}function n1(t,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Se){if(r.mode==="hidden")return t=Lc(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},nl(null,t);if(Qf(n),(t=tn)?(t=a_(t,Ri),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ya!==null?{id:$i,overflow:ta}:null,retryLane:536870912,hydrationErrors:null},a=m0(t),a.return=n,n.child=a,Cn=n,tn=null)):t=null,t===null)throw ja(n);return n.lanes=536870912,null}return Lc(n,r)}var f=t.memoizedState;if(f!==null){var x=f.dehydrated;if(Qf(n),c)if(n.flags&256)n.flags&=-257,n=Uv(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(xn||Fs(t,n,a,!1),c=(a&t.childLanes)!==0,xn||c){if(ts.current===null){if(r=Qe,r!==null&&(x=ft(r,a),x!==0&&x!==f.retryLane))throw f.retryLane=x,zs(t,x),ai(r,t,x),_h;$c()}n=Uv(t,n,a)}else t=f.treeContext,tn=Di(x.nextSibling),Cn=n,Se=!0,Wa=null,Ri=!1,t!==null&&_0(n,t),n=Lc(n,r),n.flags|=134221824;return n}return t=Sa(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Pr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function xh(t,n,a,r,c){return Hs(n),a=th(t,n,a,r,void 0,c),r=eh(),t!==null&&!xn?(nh(t,n,c),wa(t,n,c)):(Se&&r&&fc(n),n.flags|=1,bn(t,n,a,c),n.child)}function Lv(t,n,a,r,c,f){return Hs(n),n.updateQueue=null,a=P0(n,r,a,c),z0(t),r=eh(),t!==null&&!xn?(nh(t,n,f),wa(t,n,f)):(Se&&r&&fc(n),n.flags|=1,bn(t,n,a,f),n.child)}function Ov(t,n,a,r,c){if(Hs(n),n.stateNode===null){var f=Ar,x=a.contextType;typeof x=="object"&&x!==null&&(f=Ln(x)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=vh,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},qf(n),x=a.contextType,f.context=typeof x=="object"&&x!==null?Ln(x):Ar,f.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(mh(n,a,x,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(x=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),x!==f.state&&vh.enqueueReplaceState(f,f.state,null),Qo(n,r,f,c),Ko(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var T=n.memoizedProps,P=Ws(a,T);f.props=P;var K=f.context,ot=a.contextType;x=Ar,typeof ot=="object"&&ot!==null&&(x=Ln(ot));var _t=a.getDerivedStateFromProps;ot=typeof _t=="function"||typeof f.getSnapshotBeforeUpdate=="function",T=n.pendingProps!==T,ot||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(T||K!==x)&&yv(n,f,r,x),Qa=!1;var Y=n.memoizedState;f.state=Y,Qo(n,r,f,c),Ko(),K=n.memoizedState,T||Y!==K||Qa?(typeof _t=="function"&&(mh(n,a,_t,r),K=n.memoizedState),(P=Qa||xv(n,a,P,r,Y,K,x))?(ot||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=K),f.props=r,f.state=K,f.context=x,r=P):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,Yf(t,n),x=n.memoizedProps,ot=Ws(a,x),f.props=ot,_t=n.pendingProps,Y=f.context,K=a.contextType,P=Ar,typeof K=="object"&&K!==null&&(P=Ln(K)),T=a.getDerivedStateFromProps,(K=typeof T=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(x!==_t||Y!==P)&&yv(n,f,r,P),Qa=!1,Y=n.memoizedState,f.state=Y,Qo(n,r,f,c),Ko();var it=n.memoizedState;x!==_t||Y!==it||Qa||t!==null&&t.dependencies!==null&&pc(t.dependencies)?(typeof T=="function"&&(mh(n,a,T,r),it=n.memoizedState),(ot=Qa||xv(n,a,ot,r,Y,it,P)||t!==null&&t.dependencies!==null&&pc(t.dependencies))?(K||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,it,P),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,it,P)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=it),f.props=r,f.state=it,f.context=P,r=ot):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,Pr(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=qs(n,t.child,null,c),n.child=qs(n,null,a,c)):bn(t,n,a,c),n.memoizedState=f.state,t=n.child):t=wa(t,n,c),t}function zv(t,n,a,r){return Bs(),n.flags|=256,bn(t,n,a,r),n.child}var yh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Sh(t){return{baseLanes:t,cachePool:T0()}}function Mh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=di),t}function Pv(t,n,a){var r=n.pendingProps,c=!1,f=(n.flags&128)!==0,x;if((x=f)||(x=t!==null&&t.memoizedState===null?!1:(zn.current&2)!==0),x&&(c=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,t===null){if(Se){if(c?es(n):ns(),(t=tn)?(t=a_(t,Ri),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ya!==null?{id:$i,overflow:ta}:null,retryLane:536870912,hydrationErrors:null},a=m0(t),a.return=n,n.child=a,Cn=n,tn=null)):t=null,t===null)throw ja(n);return Sd(t)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,c?(ns(),c=n.mode,f=Oc({mode:"hidden",children:f},c),r=Ps(r,c,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=Sh(a),r.childLanes=Mh(t,x,a),n.memoizedState=yh,nl(null,r)):(es(n),Eh(n,f))}var T=t.memoizedState;if(T!==null){var P=T.dehydrated;if(P!==null)return i1(t,n,f,x,r,P,T,a)}return c?(ns(),c=r.fallback,f=n.mode,T=t.child,P=T.sibling,r=Sa(T,{mode:"hidden",children:r.children}),r.subtreeFlags=T.subtreeFlags&1206910976,P!==null?c=Sa(P,c):(c=Ps(c,f,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,nl(null,r),r=n.child,c=t.child.memoizedState,c===null?c=Sh(a):(f=c.cachePool,f!==null?(T=gn._currentValue,f=f.parent!==T?{parent:T,pool:T}:f):f=T0(),c={baseLanes:c.baseLanes|a,cachePool:f}),r.memoizedState=c,r.childLanes=Mh(t,x,a),n.memoizedState=yh,nl(t.child,r)):(es(n),a=t.child,t=a.sibling,a=Sa(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(x=n.deletions,x===null?(n.deletions=[t],n.flags|=16):x.push(t)),n.child=a,n.memoizedState=null,a)}function Eh(t,n){return n=Oc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Oc(t,n){return t=ti(22,t,null,n),t.lanes=0,t}function zc(t,n,a){return qs(n,t.child,null,a),t=Eh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function i1(t,n,a,r,c,f,x,T){if(a)return n.flags&256?(es(n),n.flags&=-257,zc(t,n,T)):n.memoizedState!==null?(ns(),n.child=t.child,n.flags|=128,null):(ns(),f=c.fallback,x=n.mode,c=Oc({mode:"visible",children:c.children},x),f=Ps(f,x,T,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,qs(n,t.child,null,T),c=n.child,c.memoizedState=Sh(T),c.childLanes=Mh(t,r,T),n.memoizedState=yh,nl(null,c));if(es(n),Sd(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var P=r.dgst;return r=P,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,Xo({value:c,source:null,stack:null})),zc(t,n,T)}if(xn||Fs(t,n,T,!1),r=(T&t.childLanes)!==0,xn||r){if(ts.current!==null)return zc(t,n,T);if(r=Qe,r!==null&&(c=ft(r,T),c!==0&&c!==x.retryLane))throw x.retryLane=c,zs(t,c),ai(r,t,c),_h;return yd(f)||$c(),zc(t,n,T)}return yd(f)?(n.flags|=192,n.child=t.child,null):(t=x.treeContext,tn=Di(f.nextSibling),Cn=n,Se=!0,Wa=null,Ri=!1,t!==null&&_0(n,t),n=Eh(n,c.children),n.flags|=134221824,n)}function Bv(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),dc(t.return,n,a)}function Iv(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&Mc(a)===null&&(n=t),t=t.sibling}return n}function Pc(t,n,a,r,c,f){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:f}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=r,x.tail=a,x.tailMode=c,x.treeForkCount=f)}function Th(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function bh(t,n,a){var r=n.pendingProps,c=r.revealOrder,f=r.tail;r=r.children;var x=zn.current;if(n.flags&128)return Jo(n,x),null;var T=(x&2)!==0;if(T?(x=x&1|2,n.flags|=128):x&=1,Jo(n,x),c==="backwards"&&t!==null?(Th(t),bn(t,n,r,a),Th(t)):bn(t,n,r,a),r=Se?ko:0,!T&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Bv(t,a,n);else if(t.tag===19)Bv(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=Iv(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,Th(n)),Pc(n,!0,c,null,f,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&Mc(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}Pc(n,!0,a,null,f,r);break;case"together":Pc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=Iv(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Pc(n,!1,c,a,f,r)}return n.child}function Fv(t,n,a){var r=n.pendingProps;return Za(n,n.type,r.value),bn(t,n,r.children,a),n.child}function wa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),rs|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Fs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=Sa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=Sa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Ah(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&pc(t)))}function a1(t,n,a){switch(n.tag){case 3:O(n,n.stateNode.containerInfo),Za(n,gn,t.memoizedState.cache),Bs();break;case 27:case 5:at(n);break;case 4:O(n,n.stateNode.containerInfo);break;case 10:Za(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Qf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return es(n),n.flags|=128,null;r=Fs(t,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?Pv(t,n,a):(es(n),t=wa(t,n,a),t!==null?t.sibling:null)}es(n);break;case 19:if(n.flags&128)return bh(t,n,a);if(c=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Fs(t,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return bh(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Jo(n,zn.current),r)break;return null;case 22:return n.lanes=0,Dv(t,n,a,n.pendingProps);case 24:Za(n,gn,t.memoizedState.cache)}return wa(t,n,a)}function Hv(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)xn=!0;else{if(!Ah(t,a)&&(n.flags&128)===0)return xn=!1,a1(t,n,a);xn=(t.flags&131072)!==0}else xn=!1,Se&&(n.flags&1048576)!==0&&g0(n,ko,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=ks(n.elementType),n.type=t,typeof t=="function")Lf(t)?(r=Ws(t,r),n.tag=1,n=Ov(null,n,t,r,a)):(n.tag=0,n=xh(null,n,t,r,a));else{if(t!=null){var c=t.$$typeof;if(c===q){n.tag=11,n=wv(null,n,t,r,a);break t}else if(c===vt){n.tag=14,n=Rv(null,n,t,r,a);break t}else if(c===ct){n.tag=10,n.type=t,n=Fv(null,n,a);break t}}throw n=Ut(t)||t,Error(s(306,n,""))}}return n;case 0:return xh(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=Ws(r,n.pendingProps),Ov(t,n,r,c,a);case 3:t:{if(O(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;c=f.element,Yf(t,n),Qo(n,r,null,a);var x=n.memoizedState;if(r=x.cache,Za(n,gn,r),r!==f.cache&&Hf(n,[gn],a,!0),Ko(),r=x.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=zv(t,n,r,a);break t}else if(r!==c){c=bi(Error(s(424)),n),Xo(c),n=zv(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(tn=Di(t.firstChild),Cn=n,Se=!0,Wa=null,Ri=!0,a=D0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Bs(),r===c){n=wa(t,n,a);break t}bn(t,n,r,a)}n=n.child}return n;case 26:return Pr(t,n),t===null?(a=f_(n.type,null,n.pendingProps,null))?n.memoizedState=a:Se||(n.stateNode=Xg(n.type,n.pendingProps,Ke.current,n)):n.memoizedState=f_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return at(n),t===null&&Se&&(r=n.stateNode=o_(n.type,n.pendingProps,Ke.current),Cn=n,Ri=!0,c=tn,us(n.type)?(Md=c,tn=Di(r.firstChild)):tn=c),bn(t,n,n.pendingProps.children,a),Pr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Se&&((c=r=tn)&&(r=J1(r,n.type,n.pendingProps,Ri),r!==null?(n.stateNode=r,Cn=n,tn=Di(r.firstChild),Ri=!1,c=!0):c=!1),c||ja(n)),at(n),c=n.type,f=n.pendingProps,x=t!==null?t.memoizedProps:null,r=f.children,dd(c,f)?r=null:x!==null&&dd(c,x)&&(n.flags|=32),n.memoizedState!==null&&(c=th(t,n,WS,null,null,a),to._currentValue=c),Pr(t,n),bn(t,n,r,a),n.child;case 6:return t===null&&Se&&((t=a=tn)&&(a=$1(a,n.pendingProps,Ri),a!==null?(n.stateNode=a,Cn=n,tn=null,t=!0):t=!1),t||ja(n)),null;case 13:return Pv(t,n,a);case 4:return O(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=qs(n,null,r,a):bn(t,n,r,a),n.child;case 11:return wv(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Pr(t,n),bn(t,n,r,a),n.child;case 8:return bn(t,n,n.pendingProps.children,a),n.child;case 12:return bn(t,n,n.pendingProps.children,a),n.child;case 10:return Fv(t,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,Hs(n),c=Ln(c),r=r(c),n.flags|=1,bn(t,n,r,a),n.child;case 14:return Rv(t,n,n.type,n.pendingProps,a);case 15:return Cv(t,n,n.type,n.pendingProps,a);case 19:return bh(t,n,a);case 31:return n1(t,n,a);case 22:return Dv(t,n,a,n.pendingProps);case 24:return Hs(n),r=Ln(gn),t===null?(c=kf(),c===null&&(c=Qe,f=Vf(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:r,cache:c},qf(n),Za(n,gn,c)):((t.lanes&a)!==0&&(Yf(t,n),Qo(n,null,null,a),Ko()),c=t.memoizedState,f=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Za(n,gn,r)):(r=f.cache,Za(n,gn,r),r!==c.cache&&Hf(n,[gn],a,!0))),bn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:Se&&fc(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Pr(t,n),bn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Ra(t){t.flags|=4}function wh(t,n,a,r,c){var f;if((f=(t.mode&32)!==0)&&(f=a===null?m_(n,r):m_(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(Sg())t.flags|=8192;else throw Xs=_c,Xf}else t.flags&=-16777217}function Vv(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!v_(n))if(Sg())t.flags|=8192;else throw Xs=_c,Xf}function Bc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Zl():536870912,t.lanes|=n,Vr|=n)}function il(t,n){if(!Se)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function en(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function s1(t,n,a){var r=n.pendingProps;switch(Pf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return en(n),null;case 1:return en(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Ta(gn),A(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Cr(n)?Ra(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,If())),en(n),null;case 26:var c=n.type,f=n.memoizedState;return t===null?(Ra(n),f!==null?(en(n),Vv(n,f)):(en(n),wh(n,c,null,r,a))):f?f!==t.memoizedState?(Ra(n),en(n),Vv(n,f)):(en(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&Ra(n),en(n),wh(n,c,t,r,a)),null;case 27:if(gt(n),a=Ke.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Ra(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return en(n),n.subtreeFlags&=-33554433,null}t=Gt.current,Cr(n)?x0(n):(t=o_(c,r,a),n.stateNode=t,Ra(n))}return en(n),n.subtreeFlags&=-33554433,null;case 5:if(gt(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Ra(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return en(n),n.subtreeFlags&=-33554433,null}if(f=Gt.current,Cr(n))x0(n);else{var x=pl(Ke.current);switch(f){case 1:f=x.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=x.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=x.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?x.createElement("select",{is:r.is}):x.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?x.createElement(c,{is:r.is}):x.createElement(c)}}f[Dt]=n,f[Wt]=r;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)f.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=f;t:switch(Bn(f,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Ra(n)}}return en(n),n.subtreeFlags&=-33554433,wh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&Ra(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=Ke.current,Cr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,c=Cn,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}t[Dt]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||Hg(t.nodeValue,a)),t||ja(n,!0)}else t=pl(t).createTextNode(r),t[Dt]=n,n.stateNode=t}return en(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=Cr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Dt]=n}else Bs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;en(n),t=!1}else a=If(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ui(n),n):(ui(n),null);if((n.flags&128)!==0)throw Error(s(558))}return en(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=Cr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[Dt]=n}else Bs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;en(n),c=!1}else c=If(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(ui(n),n):(ui(n),null)}return ui(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==c&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Bc(n,n.updateQueue),en(n),null);case 4:return A(),t===null&&ld(n.stateNode.containerInfo),n.flags|=67108864,en(n),null;case 10:return Ta(n.type),en(n),null;case 19:if(Jf(n),r=n.memoizedState,r===null)return en(n),null;if(c=(n.flags&128)!==0,f=r.rendering,f===null)if(c)il(r,!1);else{if(hn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=Mc(t),f!==null){for(n.flags|=128,il(r,!1),t=f.updateQueue,n.updateQueue=t,Bc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)p0(a,t),a=a.sibling;return Jo(n,zn.current&1|2),Se&&Ma(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&X()>Zc&&(n.flags|=128,c=!0,il(r,!1),n.lanes=4194304)}else{if(!c)if(t=Mc(f),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,Bc(n,t),il(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!Se)return en(n),null}else 2*X()-r.renderingStartTime>Zc&&a!==536870912&&(n.flags|=128,c=!0,il(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=X(),t.sibling=null,f=zn.current,f=c?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Se?Jo(n,f):(a=f,le(On,n),le(zn,a),Gn===null&&(Gn=n)),Se&&Ma(n,r.treeForkCount),t}return en(n),null;case 22:case 23:return ui(n),Kf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(en(n),n.subtreeFlags&6&&(n.flags|=8192)):en(n),a=n.updateQueue,a!==null&&Bc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Ot(Gs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ta(gn),en(n),null;case 25:return null;case 30:return n.flags|=33554432,en(n),null}throw Error(s(156,n.tag))}function r1(t,n){switch(Pf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Ta(gn),A(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return gt(n),null;case 31:if(n.memoizedState!==null){if(ui(n),n.alternate===null)throw Error(s(340));Bs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ui(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Bs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Jf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return A(),null;case 10:return Ta(n.type),null;case 22:case 23:return ui(n),Kf(),t!==null&&Ot(Gs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Ta(gn),null;case 25:return null;default:return null}}function Gv(t,n){switch(Pf(n),n.tag){case 3:Ta(gn),A();break;case 26:case 27:case 5:gt(n);break;case 4:A();break;case 31:n.memoizedState!==null&&ui(n);break;case 13:ui(n);break;case 19:Jf(n);break;case 10:Ta(n.type);break;case 22:case 23:ui(n),Kf(),t!==null&&Ot(Gs);break;case 24:Ta(gn)}}function al(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&t)===t){r=void 0;var f=a.create,x=a.inst;r=f(),x.destroy=r}a=a.next}while(a!==c)}}catch(T){ke(n,n.return,T)}}function is(t,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var f=c.next;r=f;do{if((r.tag&t)===t){var x=r.inst,T=x.destroy;if(T!==void 0){x.destroy=void 0,c=n;var P=a,K=T;try{K()}catch(ot){ke(c,P,ot)}}}r=r.next}while(r!==f)}}catch(ot){ke(n,n.return,ot)}}function kv(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{U0(n,a)}catch(r){ke(t,t.return,r)}}}function Xv(t,n,a){a.props=Ws(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){ke(t,n,r)}}function ea(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var c=t.stateNode,f=xa(t.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=Qg(f)),r=c.ref;break;case 7:if(t.stateNode===null){var x=new mi(t);v(t.child,!1,K1,x,void 0,void 0),t.stateNode=x}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(T){ke(t,n,T)}}function Pn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){ke(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){ke(t,n,c)}else a.current=null}function Ic(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)i_(t.stateNode,n[a])}function qv(t){for(var n=t.return;n!==null&&(Ch(n)&&i_(t.stateNode,n.stateNode),!Rh(n));)n=n.return}function sl(t){for(var n=t.return;n!==null&&(Ch(n)&&Q1(t.stateNode,n.stateNode),!Rh(n));)n=n.return}function Rh(t){return t.tag===5||t.tag===3||t.tag===27}function Ch(t){return t&&t.tag===7&&t.stateNode!==null}function Dh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){ke(t,t.return,c)}}function Nh(t,n,a){try{var r=t.stateNode;U1(r,t.type,a,n),r[Wt]=n}catch(c){ke(t,t.return,c)}}function Yv(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&us(t.type)||t.tag===4}function Uh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Yv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&us(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Lh(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Ji)),Ic(t,r),Oe=!0;else if(c!==4&&(c===27&&(Ic(t,r),r=null,us(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Lh(t,n,a,r),t=t.sibling;t!==null;)Lh(t,n,a,r),t=t.sibling}function Fc(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Ic(t,r),Oe=!0;else if(c!==4&&(c===27&&(Ic(t,r),r=null,us(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Fc(t,n,a,r),t=t.sibling;t!==null;)Fc(t,n,a,r),t=t.sibling}function Wv(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Bn(n,r,a),n[Dt]=t,n[Wt]=a}catch(f){ke(t,t.return,f)}}var Hc=!1,fi=null;function jv(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Hc=!0)}var na=null;function Zv(){var t=na;return na=null,t}var ei=0;function Br(t,n,a,r,c){return ei=0,Kv(t.child,n,a,r,c)}function Kv(t,n,a,r,c){for(var f=!1;t!==null;){if(t.tag===5){var x=t.stateNode;if(r!==null){var T=vd(x);r.push(T),T.view&&(f=!0)}else f||vd(x).view&&(f=!0);Hc=!0,Zg(x,ei===0?n:n+"_"+ei,a),ei++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||Kv(t.child,n,a,r,c)&&(f=!0));t=t.sibling}return f}function ia(t,n){for(;t!==null;)t.tag===5?Kg(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ia(t.child,n)),t=t.sibling}function Vc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Vc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ya(n.default,n.share),n!=="none"&&(Br(t,a,n,null,!1)||ia(t.child,!1))}t=t.sibling}}function Oh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,c=xa(r,a),f=ya(r.default,a.paired?r.share:r.enter);f!=="none"?Br(t,c,f,null,!1)?(Vc(t),a.paired||n||qr(t,r.onEnter)):ia(t.child,!1):Vc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Oh(t,n),t=t.sibling;else Vc(t)}function zh(t){if(fi!==null&&fi.size!==0){var n=fi;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var f=ya(a.default,a.share);if(f!=="none"&&(Br(t,r,f,null,!1)?(f=t.stateNode,c.paired=f,f.paired=c,qr(t,a.onShare)):ia(t.child,!1)),n.delete(r),n.size===0)break}}}zh(t)}t=t.sibling}}}function Ph(t){if(t.tag===30){var n=t.memoizedProps,a=xa(n,t.stateNode),r=fi!==null?fi.get(a):void 0,c=ya(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(Br(t,a,c,null,!1)?r!==void 0?(c=t.stateNode,r.paired=c,c.paired=r,fi.delete(a),qr(t,n.onShare)):qr(t,n.onExit):ia(t.child,!1)),fi!==null&&zh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ph(t),t=t.sibling;else fi!==null&&zh(t)}function Qv(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=xa(n,t.stateNode);n=ya(n.default,n.update),t.flags&=-5,n!=="none"&&Br(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Qv(t);t=t.sibling}}function Bh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ia(t.child,!1))}Bh(t)}t=t.sibling}}function Gc(t){if(t.tag===30)t.stateNode.paired=null,ia(t.child,!1),Bh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Gc(t),t=t.sibling;else Bh(t)}function Jv(t){for(t=t.child;t!==null;)t.tag===30?ia(t.child,!1):(t.subtreeFlags&33554432)!==0&&Jv(t),t=t.sibling}function Ih(t,n,a,r,c,f,x){for(var T=!1;n!==null;){if(n.tag===5){var P=n.stateNode;if(f!==null&&ei<f.length){var K=f[ei],ot=vd(P);(K.view||ot.view)&&(T=!0);var _t;if(_t=(t.flags&4)===0)if(ot.clip)_t=!0;else{_t=K.rect;var Y=ot.rect;_t=_t.y!==Y.y||_t.x!==Y.x||_t.height!==Y.height||_t.width!==Y.width}_t&&(t.flags|=4),ot.abs?ot=!K.abs:(K=K.rect,ot=ot.rect,ot=K.height!==ot.height||K.width!==ot.width),ot&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Zg(P,ei===0?a:a+"_"+ei,c),T&&(t.flags&4)!==0||(na===null&&(na=[]),na.push(P,ei===0?r:r+"_"+ei,n.memoizedProps)),ei++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?t.flags|=n.flags&32:Ih(t,n.child,a,r,c,f,x)&&(T=!0));n=n.sibling}return T}function $v(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,c=xa(a,r),f=ya(a.default,a.update),x;x=t.memoizedState,t.memoizedState=null,r=t;var T=t.child;ei=0,c=Ih(r,T,c,c,f,x,!1),(t.flags&4)!==0&&c&&qr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&$v(t);t=t.sibling}}var Dn=!1,Ve=!1,aa=!1,Fh=!1,tg=typeof WeakSet=="function"?WeakSet:Set,Nn=null,sa=!1,rl=!1,kc=!1,Hh=!1;function o1(t,n,a){if(t=t.containerInfo,fd=eo,t=a0(t),Af(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var f=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{r.nodeType,x.nodeType}catch{r=null;break t}var T=0,P=-1,K=-1,ot=0,_t=0,Y=t,it=null;e:for(;;){for(var Lt;Y!==r||f!==0&&Y.nodeType!==3||(P=T+f),Y!==x||c!==0&&Y.nodeType!==3||(K=T+c),Y.nodeType===3&&(T+=Y.nodeValue.length),(Lt=Y.firstChild)!==null;)it=Y,Y=Lt;for(;;){if(Y===t)break e;if(it===r&&++ot===f&&(P=T),it===x&&++_t===c&&(K=T),(Lt=Y.nextSibling)!==null)break;Y=it,it=Y.parentNode}Y=Lt}r=P===-1||K===-1?null:{start:P,end:K}}else r=null}r=r||{start:0,end:0}}else r=null;for(hd={focusedElem:t,selectionRange:r},eo=!1,a=(a&335544064)===a,Nn=n,n=a?9270:1024;Nn!==null;){if(t=Nn,a&&(r=t.deletions,r!==null))for(f=0;f<r.length;f++)a&&Ph(r[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&jv(t),Xc(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&Ph(r),Xc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&jv(t),Xc(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Nn=r):(a&&Qv(t),Xc(a))}}fi=null}function Xc(t){for(;Nn!==null;){var n=Nn,a=t,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var x=Ws(n.type,c);a=f.getSnapshotBeforeUpdate(x,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(T){ke(n,n.return,T)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)xd(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":xd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=xa(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=ya(c.default,c.update),c!=="none"&&Br(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Nn=r;break}Nn=n.return}}function eg(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:ra(t,a),r&4&&al(5,a);break;case 1:if(ra(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(x){ke(a,a.return,x)}else{var c=Ws(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(x){ke(a,a.return,x)}}r&64&&kv(a),r&512&&ea(a,a.return);break;case 3:if(ra(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{U0(t,n)}catch(x){ke(a,a.return,x)}}break;case 27:n===null&&r&4&&Wv(a);case 26:case 5:ra(t,a),n===null&&r&4&&Dh(a),r&512&&ea(a,a.return);break;case 12:ra(t,a);break;case 31:ra(t,a),r&4&&sg(t,a);break;case 13:ra(t,a),r&4&&rg(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=x1.bind(null,a),tM(t,a))));break;case 22:if(r=a.memoizedState!==null||Dn,!r){var f=n!==null&&n.memoizedState!==null||Ve;n=Dn,c=Ve,Dn=r,(Ve=f)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Vi(t,a,r)):ra(t,a),Dn=n,Ve=c}break;case 30:ra(t,a),r&512&&ea(a,a.return);break;case 7:r&512&&ea(a,a.return);default:ra(t,a)}}function Vh(t,n){for(t=t.child;t!==null;)ng(t,n),t=t.sibling}function ng(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=t.stateNode,f=t.memoizedProps.style,x=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(P){ke(t,t.return,P)}Gh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Oe=!0}catch(P){ke(t,t.return,P)}break;case 18:try{var T=t.stateNode;n?jg(T,!0):jg(t.stateNode,!1)}catch(P){ke(t,t.return,P)}break;case 22:case 23:t.memoizedState===null&&Vh(t,n);break;default:Vh(t,n)}}function Gh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:ng(a,r);break t;case 22:a.memoizedState===null&&Gh(a,r);break t;default:Gh(a,r)}}t=t.sibling}}function ig(t){var n=t.alternate;n!==null&&(t.alternate=null,ig(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ne(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var on=null,ni=!1;function Fi(t,n,a){for(a=a.child;a!==null;)ag(t,n,a),a=a.sibling}function ag(t,n,a){if(ln&&typeof ln.onCommitFiberUnmount=="function")try{ln.onCommitFiberUnmount(Ae,a)}catch{}switch(a.tag){case 26:Ve||Pn(a,n),Fi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ve&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ve||Pn(a,n),sl(a);var r=on,c=ni;us(a.type)&&(on=a.stateNode,ni=!1),Fi(t,n,a),l_(a.stateNode,a.type,a.memoizedProps),on=r,ni=c;break;case 5:Ve||Pn(a,n),sl(a);case 6:if(a.tag===6&&sl(a),r=on,c=ni,on=null,Fi(t,n,a),on=r,ni=c,on!==null)if(ni)try{(on.nodeType===9?on.body:on.nodeName==="HTML"?on.ownerDocument.body:on).removeChild(a.stateNode),Oe=!0}catch(f){ke(a,n,f)}else try{on.removeChild(a.stateNode),Oe=!0}catch(f){ke(a,n,f)}break;case 18:on!==null&&(ni?(t=on,Wg(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),no(t)):Wg(on,a.stateNode));break;case 4:r=on,c=ni,on=a.stateNode.containerInfo,ni=!0,Fi(t,n,a),on=r,ni=c;break;case 0:case 11:case 14:case 15:is(2,a,n),Ve||is(4,a,n),Fi(t,n,a);break;case 1:Ve||(Pn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Xv(a,n,r)),Fi(t,n,a);break;case 21:Fi(t,n,a);break;case 22:Ve=(r=Ve)||a.memoizedState!==null,Fi(t,n,a),Ve=r;break;case 30:Pn(a,n),Fi(t,n,a);break;case 7:Ve||Pn(a,n),Fi(t,n,a);break;default:Fi(t,n,a)}}function sg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{no(t)}catch(a){ke(n,n.return,a)}}}function rg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{no(t)}catch(a){ke(n,n.return,a)}}function l1(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new tg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new tg),n;default:throw Error(s(435,t.tag))}}function qc(t,n){var a=l1(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=y1.bind(null,t,r);r.then(c,c)}})}function jn(t,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var f=r[c],x=t,T=n,P=T;t:for(;P!==null;){switch(P.tag){case 27:if(us(P.type)){on=P.stateNode,ni=!1;break t}break;case 5:on=P.stateNode,ni=!1;break t;case 3:case 4:on=P.stateNode.containerInfo,ni=!0;break t}P=P.return}if(on===null)throw Error(s(160));ag(x,T,f),on=null,ni=!1,x=f.alternate,x!==null&&(x.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)og(n,t,a),n=n.sibling}var Hi=null;function og(t,n,a){var r=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var x=r[f];x.ref.impl=x.nextImpl}jn(n,t,a),Zn(t),c&4&&(is(3,t,t.return),al(3,t),is(5,t,t.return));break;case 1:jn(n,t,a),Zn(t),c&512&&(Ve||r===null||Pn(r,r.return)),c&64&&Dn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Hi,jn(n,t,a),Zn(t),c&512&&(Ve||r===null||Pn(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Dn)t.stateNode=Xg(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=f.ownerDocument||f;e:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[Pe]||r[Dt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Bn(r,n,a),r[Dt]=t,Le(r),n=r;break t;case"link":if(f=p_("link","href",c).get(n+(a.href||""))){for(x=0;x<f.length;x++)if(r=f[x],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(x,1);break e}}r=c.createElement(n),Bn(r,n,a),c.head.appendChild(r);break;case"meta":if(f=p_("meta","content",c).get(n+(a.content||""))){for(x=0;x<f.length;x++)if(r=f[x],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(x,1);break e}}r=c.createElement(n),Bn(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[Dt]=t,Le(r),n=r}t.stateNode=n}else Dn||Ad(f,t.type,t.stateNode);else t.stateNode=d_(f,a,t.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||Ve||n.parentNode.removeChild(n)):c.count--,a===null?Dn||Ad(f,t.type,t.stateNode):d_(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Nh(t,t.memoizedProps,r.memoizedProps);break;case 27:jn(n,t,a),Zn(t),c&512&&(Ve||r===null||Pn(r,r.return)),r!==null&&c&4&&Nh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(f=aa,aa=!1,jn(n,t,a),aa=f,Zn(t),c&512&&(Ve||r===null||Pn(r,r.return)),t.flags&32){n=t.stateNode;try{xr(n,""),Oe=!0}catch(ot){ke(t,t.return,ot)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,Nh(t,n,r!==null?r.memoizedProps:n)),c&1024&&(Fh=!0);break;case 6:if(jn(n,t,a),Zn(t),c&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Oe=!0}catch(ot){ke(t,t.return,ot)}}break;case 3:if(Oe=!1,ru=null,f=Hi,Hi=ml(n.containerInfo),jn(n,t,a),Hi=f,Zn(t),c&4&&r!==null&&r.memoizedState.isDehydrated)try{no(n.containerInfo)}catch(ot){ke(t,t.return,ot)}Fh&&(Fh=!1,lg(t)),Oe=!1;break;case 4:c=aa,aa=Dn,r=Rm(),f=Hi,Hi=ml(t.stateNode.containerInfo),jn(n,t,a),Zn(t),Hi=f,Oe&&rl&&(kc=!0),Oe=r,aa=c;break;case 12:jn(n,t,a),Zn(t);break;case 31:jn(n,t,a),Zn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,qc(t,n)));break;case 13:jn(n,t,a),Zn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(jc=X()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,qc(t,n)));break;case 22:f=t.memoizedState!==null,x=r!==null&&r.memoizedState!==null;var T=Dn,P=Ve,K=aa;Dn=T||f,aa=K||f,Ve=P||x,jn(n,t,a),Ve=P,aa=K,Dn=T,Zn(t),c&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||x||Dn||Ve||(n=x||Ve,a=Dn,r=Ve,Dn=f||Dn,Ve=n,as(t,2),Dn=a,Ve=r),!f&&aa||Vh(t,f)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,qc(t,a))));break;case 19:jn(n,t,a),Zn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,qc(t,n)));break;case 30:c&512&&(Ve||r===null||Pn(r,r.return)),c=Rm(),f=rl,x=(a&335544064)===a,T=t.memoizedProps,rl=x&&ya(T.default,T.update)!=="none",jn(n,t,a),Zn(t),x&&r!==null&&Oe&&(t.flags|=4),rl=f,Oe=c;break;case 21:break;case 7:c&512&&(Ve||r===null||Pn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:jn(n,t,a),Zn(t)}}function Zn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(Yv(r)){a=r;break}r=r.return}r=null;for(var c=t.return;c!==null;){if(Ch(c)){var f=c.stateNode;r===null?r=[f]:r.push(f)}if(Rh(c))break;c=c.return}var x=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var T=a.stateNode,P=Uh(t);Fc(t,P,T,x);break;case 5:var K=a.stateNode;a.flags&32&&(xr(K,""),a.flags&=-33);var ot=Uh(t);Fc(t,ot,K,x);break;case 3:case 4:var _t=a.stateNode.containerInfo,Y=Uh(t);Lh(t,Y,_t,x);break;default:throw Error(s(161))}}catch(it){ke(t,t.return,it)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function lg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;lg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,eo=!0,n.reset(),eo=!1),t=t.sibling}}function Ir(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)cg(n,t),n=n.sibling;else $v(n)}function cg(t,n){var a=t.alternate;if(a===null)Oh(t,!1);else switch(t.tag){case 3:if(Hh=sa=!1,Zv(),Ir(n,t),!sa&&!kc){if(t=na,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var c=t[r+1];Kg(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Hh=!0}na=null;break;case 5:Ir(n,t);break;case 4:r=sa,sa=!1,Ir(n,t),sa&&(kc=!0),sa=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Oh(t,!1):Ir(n,t));break;case 30:r=sa,c=Zv(),sa=!1,Ir(n,t),sa&&(t.flags|=4);var f=t.memoizedProps,x=t.stateNode;n=xa(f,x),x=xa(a.memoizedProps,x);var T=ya(f.default,f.update);T==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,ei=0,n=Ih(t,a,n,x,T,f,!0),ei!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(qr(t,t.memoizedProps.onUpdate),na=c):c!==null&&(c.push.apply(c,na),na=c),sa=(t.flags&32)!==0?!0:r;break;default:Ir(n,t)}}function ra(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)eg(t,n.alternate,n),n=n.sibling}function as(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:is(4,a,a.return),as(a,r);break;case 1:Pn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&Xv(a,a.return,c),as(a,r);break;case 27:(r&2)!==0&&l_(a.stateNode,a.type,a.memoizedProps);case 5:Pn(a,a.return),a.tag!==5&&a.tag!==27||sl(a),as(a,r);break;case 6:sl(a);break;case 26:Pn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Ve||c.parentNode.removeChild(c),as(a,r);break;case 22:a.memoizedState===null&&as(a,r);break;case 30:Pn(a,a.return),as(a,r);break;case 7:Pn(a,a.return);default:as(a,r)}t=t.sibling}}function Vi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=t,f=n,x=f.flags,T=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Vi(c,f,a),al(4,f);break;case 1:if(Vi(c,f,a),r=f,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(ot){ke(r,r.return,ot)}if(r=f,c=r.updateQueue,c!==null){var P=r.stateNode;try{var K=c.shared.hiddenCallbacks;if(K!==null)for(c.shared.hiddenCallbacks=null,c=0;c<K.length;c++)N0(K[c],P)}catch(ot){ke(r,r.return,ot)}}T&&x&64&&kv(f),ea(f,f.return);break;case 27:(a&2)!==0&&Wv(f);case 5:f.tag!==5&&f.tag!==27||qv(f),Vi(c,f,a),T&&r===null&&x&4&&Dh(f),ea(f,f.return);break;case 6:qv(f);break;case 26:P=f.stateNode,f.memoizedState!==null||P===null||Dn||Ad(ml(P.ownerDocument),f.type,P),Vi(c,f,a),T&&r===null&&x&4&&Dh(f),ea(f,f.return);break;case 12:Vi(c,f,a);break;case 31:Vi(c,f,a),T&&x&4&&sg(c,f);break;case 13:Vi(c,f,a),T&&x&4&&rg(c,f);break;case 22:f.memoizedState===null&&Vi(c,f,a),ea(f,f.return);break;case 30:Vi(c,f,a),ea(f,f.return);break;case 7:ea(f,f.return);default:Vi(c,f,a)}n=n.sibling}}function kh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&qo(a))}function Xh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&qo(t))}function Ci(t,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)ug(t,n,a,r),n=n.sibling;else c&&Jv(n)}function ug(t,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Gc(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Ci(t,n,a,r),f&2048&&al(9,n);break;case 1:Ci(t,n,a,r);break;case 3:Ci(t,n,a,r),c&&Hh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&qo(f)));break;case 12:if(f&2048){Ci(t,n,a,r),f=n.stateNode;try{var x=n.memoizedProps,T=x.id,P=x.onPostCommit;typeof P=="function"&&P(T,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(K){ke(n,n.return,K)}}else Ci(t,n,a,r);break;case 31:Ci(t,n,a,r);break;case 13:Ci(t,n,a,r);break;case 23:break;case 22:x=n.stateNode,T=n.alternate,n.memoizedState!==null?(c&&T!==null&&T.memoizedState===null&&Gc(T),x._visibility&2?Ci(t,n,a,r):ol(t,n)):(c&&T!==null&&T.memoizedState!==null&&Gc(n),x._visibility&2?Ci(t,n,a,r):(x._visibility|=2,Fr(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&kh(T,n);break;case 24:Ci(t,n,a,r),f&2048&&Xh(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&(ia(f.child,!0),ia(n.child,!0))),Ci(t,n,a,r);break;default:Ci(t,n,a,r)}}function Fr(t,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,x=n,T=a,P=r,K=x.flags;switch(x.tag){case 0:case 11:case 15:Fr(f,x,T,P,c),al(8,x);break;case 23:break;case 22:var ot=x.stateNode;x.memoizedState!==null?ot._visibility&2?Fr(f,x,T,P,c):ol(f,x):(ot._visibility|=2,Fr(f,x,T,P,c)),c&&K&2048&&kh(x.alternate,x);break;case 24:Fr(f,x,T,P,c),c&&K&2048&&Xh(x.alternate,x);break;default:Fr(f,x,T,P,c)}n=n.sibling}}function ol(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,c=r.flags;switch(r.tag){case 22:ol(a,r),c&2048&&kh(r.alternate,r);break;case 24:ol(a,r),c&2048&&Xh(r.alternate,r);break;default:ol(a,r)}n=n.sibling}}var js=8192;function Zs(t,n,a){if(t.subtreeFlags&js)for(t=t.child;t!==null;)fg(t,n,a),t=t.sibling}function fg(t,n,a){switch(t.tag){case 26:Zs(t,n,a),t.flags&js&&(t.memoizedState!==null?pM(a,Hi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&__(a,t)));break;case 5:Zs(t,n,a),t.flags&js&&(t=t.stateNode,(n&335544128)===n&&__(a,t));break;case 3:case 4:var r=Hi;Hi=ml(t.stateNode.containerInfo),Zs(t,n,a),Hi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=js,js=16777216,Zs(t,n,a),js=r):Zs(t,n,a));break;case 30:if((t.flags&js)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var c=t.stateNode;c.paired=null,fi===null&&(fi=new Map),fi.set(r,c)}Zs(t,n,a);break;default:Zs(t,n,a)}}function hg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function ll(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Nn=r,pg(r,t)}hg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)dg(t),t=t.sibling}function dg(t){switch(t.tag){case 0:case 11:case 15:ll(t),t.flags&2048&&is(9,t,t.return);break;case 3:ll(t);break;case 12:ll(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Yc(t)):ll(t);break;default:ll(t)}}function Yc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Nn=r,pg(r,t)}hg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:is(8,n,n.return),Yc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Yc(n));break;default:Yc(n)}t=t.sibling}}function pg(t,n){for(;Nn!==null;){var a=Nn;switch(a.tag){case 0:case 11:case 15:is(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:qo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Nn=r;else t:for(a=t;Nn!==null;){r=Nn;var c=r.sibling,f=r.return;if(ig(r),r===a){Nn=null;break t}if(c!==null){c.return=f,Nn=c;break t}Nn=f}}}var c1={getCacheForType:function(t){var n=Ln(gn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Ln(gn).controller.signal}},u1=typeof WeakMap=="function"?WeakMap:Map,Ie=0,Qe=null,Ee=null,we=0,Ge=0,hi=null,ss=!1,Hr=!1,qh=!1,Ca=0,hn=0,rs=0,Ks=0,Wc=0,di=0,Vr=0,cl=null,ii=null,Yh=!1,jc=0,mg=0,Zc=1/0,Kc=null,os=null,cn=0,Gi=null,Qs=null,oa=0,Wh=0,jh=null,vg=null,Gr=null,kr=null,Xr=null,ul=0,Qc=null;function pi(){return(Ie&2)!==0&&we!==0?we&-we:Et.T!==null?ad():bt()}function gg(){if(di===0)if((we&536870912)===0||Se){var t=va;va<<=1,(va&3932160)===0&&(va=262144),di=t}else di=536870912;return t=On.current,t!==null&&(t.flags|=32),di}function qr(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=Qg(xa(t.memoizedProps,a))),kr===null&&(kr=[]),kr.push(n.bind(null,r))}}function ai(t,n,a){(t===Qe&&(Ge===2||Ge===9)||t.cancelPendingCommit!==null)&&(Yr(t,0),ls(t,we,di,!1)),Us(t,a),((Ie&2)===0||t!==Qe)&&(t===Qe&&((Ie&2)===0&&(Ks|=a),hn===4&&ls(t,we,di,!1)),la(t))}function _g(t,n,a){if((Ie&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ga(t,n),c=r?d1(t,n):Kh(t,n,!0),f=r;do{if(c===0){Hr&&!r&&ls(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!f1(a)){c=Kh(t,n,!1),f=!1;continue}if(c===2){if(f=n,t.errorRecoveryDisabledLanes&f)var x=0;else x=t.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var T=t;c=cl;var P=T.current.memoizedState.isDehydrated;if(P&&(Yr(T,x).flags|=256),x=Kh(T,x,!1),x!==2&&x!==6){if(qh&&!P){T.errorRecoveryDisabledLanes|=f,Ks|=f,c=4;break t}f=ii,ii=c,f!==null&&(ii===null?ii=f:ii.push.apply(ii,f))}c=x}if(f=!1,c!==2)continue}}if(c===1){Yr(t,0),ls(t,n,0,!0);break}t:{switch(r=t,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ls(r,n,di,!ss);break t;case 2:ii=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=jc+300-X(),10<c)){if(ls(r,n,di,!ss),Ns(r,0,!0)!==0)break t;oa=n,r.timeoutHandle=md(xg.bind(null,r,a,ii,Kc,Yh,n,di,Ks,Vr,ss,f,"Throttled",-0,0),c);break t}xg(r,a,ii,Kc,Yh,n,di,Ks,Vr,ss,f,null,-0,0)}}break}while(!0);la(t)}function xg(t,n,a,r,c,f,x,T,P,K,ot,_t,Y,it){t.timeoutHandle=-1;var Lt=n.subtreeFlags,jt=(f&335544064)===f;if(_t=null,(jt||Lt&8192||(Lt&16785408)===16785408)&&(_t={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ji},fi=null,fg(n,f,_t),jt&&(Lt=_t,jt=t.containerInfo,jt=(jt.nodeType===9?jt:jt.ownerDocument).__reactViewTransition,jt!=null&&(Lt.count++,Lt.waitingForViewTransition=!0,Lt=_l.bind(Lt),jt.finished.then(Lt,Lt))),Lt=(f&62914560)===f?jc-X():(f&4194048)===f?mg-X():0,Lt=mM(_t,Lt),Lt!==null)){oa=f,t.cancelPendingCommit=Lt(wg.bind(null,t,n,f,a,r,c,x,T,P,K,ot,_t,null,Y,it)),ls(t,f,x,!K);return}wg(t,n,f,a,r,c,x,T,P,K,ot,_t)}function f1(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],f=c.getSnapshot;c=c.value;try{if(!ci(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ls(t,n,a,r){n=jl(t,n),n&=~Wc,n&=~Ks,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var c=n;0<c;){var f=31-Hn(c),x=1<<f;r[f]=-1,c&=~x}a!==0&&R(t,a,n)}function Jc(){return(Ie&6)===0?(fl(0),!1):!0}function Zh(){if(Ee!==null){if(Ge===0)var t=Ee.return;else t=Ee,Ea=Is=null,ih(t),Ur=null,jo=0,t=Ee;for(;t!==null;)Gv(t.alternate,t),t=t.return;Ee=null}}function Yr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,z1(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),oa=0,Zh(),Qe=t,Ee=a=Sa(t.current,null),we=n,Ge=0,hi=null,ss=!1,Hr=Ga(t,n),qh=!1,Vr=di=Wc=Ks=rs=hn=0,ii=cl=null,Yh=!1,Ca=jl(t,n),rc(),a}function yg(t,n){me=null,Et.H=Nc,n===Nr||n===gc?(n=w0(),Ge=3):n===Xf?(n=w0(),Ge=4):Ge=n===_h?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,hi=n,Ee===null&&(hn=1,Uc(t,bi(n,t.current)))}function Sg(){var t=On.current;return t===null?!0:(we&4194048)===we?Gn===null:(we&62914560)===we||(we&536870912)!==0?t===Gn:!1}function Mg(){var t=Et.H;return Et.H=Nc,t===null?Nc:t}function Eg(){var t=Et.A;return Et.A=c1,t}function $c(){hn=4,ss||(we&4194048)!==we&&On.current!==null||(Hr=!0),(rs&134217727)===0&&(Ks&134217727)===0||Qe===null||ls(Qe,we,di,!1)}function Kh(t,n,a){var r=Ie;Ie|=2;var c=Mg(),f=Eg();(Qe!==t||we!==n)&&(Kc=null,Yr(t,n)),n=!1;var x=hn;t:do try{if(Ge!==0&&Ee!==null){var T=Ee,P=hi;switch(Ge){case 8:Zh(),x=6;break t;case 3:case 2:case 9:case 6:On.current===null&&(n=!0);var K=Ge;if(Ge=0,hi=null,Wr(t,T,P,K),a&&Hr){x=0;break t}break;default:K=Ge,Ge=0,hi=null,Wr(t,T,P,K)}}h1(),x=hn;break}catch(ot){yg(t,ot)}while(!0);return n&&t.shellSuspendCounter++,Ea=Is=null,Ie=r,Et.H=c,Et.A=f,Ee===null&&(Qe=null,we=0,rc()),x}function h1(){for(;Ee!==null;)Tg(Ee)}function d1(t,n){var a=Ie;Ie|=2;var r=Mg(),c=Eg();Qe!==t||we!==n?(Kc=null,Zc=X()+500,Yr(t,n)):Hr=Ga(t,n);t:do try{if(Ge!==0&&Ee!==null){n=Ee;var f=hi;e:switch(Ge){case 1:Ge=0,hi=null,Wr(t,n,f,1);break;case 2:case 9:if(b0(f)){Ge=0,hi=null,bg(n);break}n=function(){Ge!==2&&Ge!==9||Qe!==t||(Ge=7),la(t)},f.then(n,n);break t;case 3:Ge=7;break t;case 4:Ge=5;break t;case 7:b0(f)?(Ge=0,hi=null,bg(n)):(Ge=0,hi=null,Wr(t,n,f,7));break;case 5:var x=null;switch(Ee.tag){case 26:x=Ee.memoizedState;case 5:case 27:var T=Ee;if(x?v_(x):T.stateNode.complete){Ge=0,hi=null;var P=T.sibling;if(P!==null)Ee=P;else{var K=T.return;K!==null?(Ee=K,tu(K)):Ee=null}break e}}Ge=0,hi=null,Wr(t,n,f,5);break;case 6:Ge=0,hi=null,Wr(t,n,f,6);break;case 8:Zh(),hn=6;break t;default:throw Error(s(462))}}p1();break}catch(ot){yg(t,ot)}while(!0);return Ea=Is=null,Et.H=r,Et.A=c,Ie=a,Ee!==null?0:(Qe=null,we=0,rc(),hn)}function p1(){for(;Ee!==null&&!Pt();)Tg(Ee)}function Tg(t){var n=Hv(t.alternate,t,Ca);t.memoizedProps=t.pendingProps,n===null?tu(t):Ee=n}function bg(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Lv(a,n,n.pendingProps,n.type,void 0,we);break;case 11:n=Lv(a,n,n.pendingProps,n.type.render,n.ref,we);break;case 5:ih(n);var r=n;r===Cn&&(Se?(hc(r),r.tag===5&&r.stateNode!=null&&(tn=r.stateNode)):(hc(r),Se=!0));default:Gv(a,n),n=Ee=p0(n,Ca),n=Hv(a,n,Ca)}t.memoizedProps=t.pendingProps,n===null?tu(t):Ee=n}function Wr(t,n,a,r){Ea=Is=null,ih(n),Ur=null,jo=0;var c=n.return;try{if(e1(t,c,n,a,we)){hn=1,Uc(t,bi(a,t.current)),Ee=null;return}}catch(f){if(c!==null)throw Ee=c,f;hn=1,Uc(t,bi(a,t.current)),Ee=null;return}n.flags&32768?(Se||r===1?t=!0:Hr||(we&536870912)!==0?t=!1:(ss=t=!0,(r===2||r===9||r===3||r===6)&&(r=On.current,r!==null&&r.tag===13&&(r.flags|=16384))),Ag(n,t)):tu(n)}function tu(t){var n=t;do{if((n.flags&32768)!==0){Ag(n,ss);return}t=n.return;var a=s1(n.alternate,n,Ca);if(a!==null){Ee=a;return}if(n=n.sibling,n!==null){Ee=n;return}Ee=n=t}while(n!==null);hn===0&&(hn=5)}function Ag(t,n){do{var a=r1(t.alternate,t);if(a!==null){a.flags&=32767,Ee=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Ee=t;return}Ee=t=a}while(t!==null);hn=6,Ee=null}function wg(t,n,a,r,c,f,x,T,P,K,ot,_t){t.cancelPendingCommit=null;do eu();while(cn!==0);if((Ie&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===Qe&&(Ee=Qe=null,we=0),Qs=n,Gi=t,oa=a,jh=c,vg=r,m1(t,n,a,x,T,P,_t)}}function m1(t,n,a,r,c,f,x){var T=n.lanes|n.childLanes;if(Wh=T,T|=Nf,lf(t,a,T,r,c,f),kr=null,(a&335544064)===a?(Xr=kS(t),r=10262):(Xr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,S1(Tt,function(){return td(),null})):(t.callbackNode=null,t.callbackPriority=0),Hc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Et.T,Et.T=null,c=qt.p,qt.p=2,f=Ie,Ie|=4;try{o1(t,n,a)}finally{Ie=f,qt.p=c,Et.T=r}}cn=1,Hc?Gr=V1(x,t.containerInfo,Xr,Qh,Jh,g1,$h,td,v1):(Qh(),Jh(),$h())}function v1(t){if(cn!==0){var n=Gi.onRecoverableError;n(t,{componentStack:null})}}function g1(){cn===3&&(cn=0,cg(Qs,Gi),cn=4)}function Qh(){if(cn===1){cn=0;var t=Gi,n=Qs,a=oa,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Et.T,Et.T=null;var c=qt.p;qt.p=2;var f=Ie;Ie|=4;try{rl=kc=!1,og(n,t,a),a=hd;var x=a0(t.containerInfo),T=a.focusedElem,P=a.selectionRange;if(x!==T&&T&&T.ownerDocument&&i0(T.ownerDocument.documentElement,T)){if(P!==null&&Af(T)){var K=P.start,ot=P.end;if(ot===void 0&&(ot=K),"selectionStart"in T)T.selectionStart=K,T.selectionEnd=Math.min(ot,T.value.length);else{var _t=T.ownerDocument||document,Y=_t&&_t.defaultView||window;if(Y.getSelection){var it=Y.getSelection(),Lt=T.textContent.length,jt=Math.min(P.start,Lt),ve=P.end===void 0?jt:Math.min(P.end,Lt);!it.extend&&jt>ve&&(x=ve,ve=jt,jt=x);var j=n0(T,jt),G=n0(T,ve);if(j&&G&&(it.rangeCount!==1||it.anchorNode!==j.node||it.anchorOffset!==j.offset||it.focusNode!==G.node||it.focusOffset!==G.offset)){var nt=_t.createRange();nt.setStart(j.node,j.offset),it.removeAllRanges(),jt>ve?(it.addRange(nt),it.extend(G.node,G.offset)):(nt.setEnd(G.node,G.offset),it.addRange(nt))}}}}for(_t=[],it=T;it=it.parentNode;)it.nodeType===1&&_t.push({element:it,left:it.scrollLeft,top:it.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<_t.length;T++){var mt=_t[T];mt.element.scrollLeft=mt.left,mt.element.scrollTop=mt.top}}eo=!!fd,hd=fd=null}finally{Ie=f,qt.p=c,Et.T=r}}t.current=n,cn=2}}function Jh(){if(cn===2){cn=0;var t=Gi,n=Qs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Et.T,Et.T=null;var r=qt.p;qt.p=2;var c=Ie;Ie|=4;try{eg(t,n.alternate,n)}finally{Ie=c,qt.p=r,Et.T=a}}cn=3}}function $h(){if(cn===4||cn===3){cn=0;var t=Gr;Gr=null,pe();var n=Gi,a=Qs,r=oa,c=vg,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?cn=5:(cn=0,Qs=Gi=null,Rg(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(os=null),J(r),a=a.stateNode,ln&&typeof ln.onCommitFiberRoot=="function")try{ln.onCommitFiberRoot(Ae,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=Et.T,f=qt.p,qt.p=2,Et.T=null;try{for(var x=n.onRecoverableError,T=0;T<c.length;T++){var P=c[T];x(P.value,{componentStack:P.stack})}}finally{Et.T=a,qt.p=f}}if(c=kr,x=Xr,Xr=null,c!==null&&(kr=null,x===null&&(x=[]),t!==null))for(P=0;P<c.length;P++)a=(0,c[P])(x),a!==void 0&&t.finished.finally(a);(oa&3)!==0&&eu(),la(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===Qc?ul++:(ul=0,Qc=n):(ul=0,Qc=null),fl(0)}}function Rg(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,qo(n)))}function eu(){return Gr!==null&&(Gr.skipTransition(),Gr=null),Qh(),Jh(),$h(),td()}function td(){if(cn!==5)return!1;var t=Gi,n=Wh;Wh=0;var a=J(oa),r=Et.T,c=qt.p;try{qt.p=32>a?32:a,Et.T=null,a=jh,jh=null;var f=Gi,x=oa;if(cn=0,Qs=Gi=null,oa=0,(Ie&6)!==0)throw Error(s(331));var T=Ie;if(Ie|=4,dg(f.current),ug(f,f.current,x,a),Ie=T,fl(0,!1),ln&&typeof ln.onPostCommitFiberRoot=="function")try{ln.onPostCommitFiberRoot(Ae,f)}catch{}return!0}finally{qt.p=c,Et.T=r,Rg(t,n)}}function Cg(t,n,a){n=bi(a,n),n=gh(t.stateNode,n,2),t=$a(t,n,2),t!==null&&(Us(t,2),la(t))}function ke(t,n,a){if(t.tag===3)Cg(t,t,a);else for(;n!==null;){if(n.tag===3){Cg(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(os===null||!os.has(r))){t=bi(a,t),a=bv(2),r=$a(n,a,2),r!==null&&(Av(a,r,n,t),Us(r,2),la(r));break}}n=n.return}}function ed(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new u1;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(qh=!0,c.add(a),t=_1.bind(null,t,n,a),n.then(t,t))}function _1(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Qe===t&&(we&a)===a&&((hn===4||hn===3&&(we&62914560)===we&&300>X()-jc)&&(Ie&2)===0?Yr(t,0):Wc|=a,Vr===we&&(Vr=0)),la(t)}function Dg(t,n){n===0&&(n=Zl()),t=zs(t,n),t!==null&&(Us(t,n),la(t))}function x1(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),Dg(t,a)}function y1(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),Dg(t,a)}function S1(t,n){return re(t,n)}var jr=null,Zr=null,nd=!1,nu=!1,id=!1,cs=0;function la(t){t!==Zr&&t.next===null&&(Zr===null?jr=Zr=t:Zr=Zr.next=t),nu=!0,nd||(nd=!0,E1())}function fl(t,n){if(!id&&nu){id=!0;do for(var a=!1,r=jr;r!==null;){if(t!==0){var c=r.pendingLanes;if(c===0)var f=0;else{var x=r.suspendedLanes,T=r.pingedLanes;f=(1<<31-Hn(42|t)+1)-1,f&=c&~(x&~T),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Og(r,f))}else f=we,f=Ns(r,r===Qe?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||Ga(r,f)||(a=!0,Og(r,f));r=r.next}while(a);id=!1}}function M1(){Ng()}function Ng(){nu=nd=!1;var t=0;cs!==0&&O1()&&(t=cs);for(var n=X(),a=null,r=jr;r!==null;){var c=r.next,f=Ug(r,n);f===0?(r.next=null,a===null?jr=c:a.next=c,c===null&&(Zr=a)):(a=r,(t!==0||(f&3)!==0)&&(nu=!0)),r=c}cn!==0&&cn!==5||fl(t),cs!==0&&(cs=0)}function Ug(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,c=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var x=31-Hn(f),T=1<<x,P=c[x];P===-1?((T&a)===0||(T&r)!==0)&&(c[x]=of(T,n)):P<=n&&(t.expiredLanes|=T),f&=~T}if(n=Qe,a=we,a=Ns(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Ge===2||Ge===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Qt(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ga(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&Qt(r),J(a)){case 2:case 8:a=Xt;break;case 32:a=Tt;break;case 268435456:a=Zt;break;default:a=Tt}return r=Lg.bind(null,t),a=re(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&Qt(r),t.callbackPriority=2,t.callbackNode=null,2}function Lg(t,n){if(cn!==0&&cn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(eu()&&t.callbackNode!==a)return null;var r=we;return r=Ns(t,t===Qe?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(_g(t,r,n),Ug(t,X()),t.callbackNode!=null&&t.callbackNode===a?Lg.bind(null,t):null)}function Og(t,n){if(eu())return null;_g(t,n,!0)}function E1(){P1(function(){(Ie&6)!==0?re(Nt,M1):Ng()})}function ad(){if(cs===0){var t=Vs;t===0&&(t=Cs,Cs<<=1,(Cs&261888)===0&&(Cs=256)),cs=t}return cs}function zg(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Jl(t)}function T1(t,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var f=zg((c[Wt]||null).action),x=r.submitter;x&&(n=(n=x[Wt]||null)?zg(n.formAction):x.getAttribute("formAction"),n!==null&&(f=n,x=null));var T=new nc("action","action",null,r,c);t.push({event:T,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(cs!==0){var P=new FormData(c,x);hh(a,{pending:!0,data:P,method:c.method,action:f},null,P)}}else typeof f=="function"&&(T.preventDefault(),P=new FormData(c,x),hh(a,{pending:!0,data:P,method:c.method,action:f},f,P))},currentTarget:c}]})}}for(var sd=0;sd<Df.length;sd++){var rd=Df[sd],b1=rd.toLowerCase(),A1=rd[0].toUpperCase()+rd.slice(1);Ii(b1,"on"+A1)}Ii(o0,"onAnimationEnd"),Ii(l0,"onAnimationIteration"),Ii(c0,"onAnimationStart"),Ii("dblclick","onDoubleClick"),Ii("focusin","onFocus"),Ii("focusout","onBlur"),Ii(zS,"onTransitionRun"),Ii(PS,"onTransitionStart"),Ii(BS,"onTransitionCancel"),Ii(u0,"onTransitionEnd"),un("onMouseEnter",["mouseout","mouseover"]),un("onMouseLeave",["mouseout","mouseover"]),un("onPointerEnter",["pointerout","pointerover"]),un("onPointerLeave",["pointerout","pointerover"]),vn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),vn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),vn("onBeforeInput",["compositionend","keypress","textInput","paste"]),vn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),vn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),vn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var hl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),w1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(hl));function Pg(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],c=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var x=r.length-1;0<=x;x--){var T=r[x],P=T.instance,K=T.currentTarget;if(T=T.listener,P!==f&&c.isPropagationStopped())break t;f=T,c.currentTarget=K;try{f(c)}catch(ot){sc(ot)}c.currentTarget=null,f=P}else for(x=0;x<r.length;x++){if(T=r[x],P=T.instance,K=T.currentTarget,T=T.listener,P!==f&&c.isPropagationStopped())break t;f=T,c.currentTarget=K;try{f(c)}catch(ot){sc(ot)}c.currentTarget=null,f=P}}}}function Te(t,n){var a=n[ee];a===void 0&&(a=n[ee]=new Set);var r=t+"__bubble";a.has(r)||(Bg(n,t,2,!1),a.add(r))}function od(t,n,a){var r=0;n&&(r|=4),Bg(a,t,r,n)}var iu="_reactListening"+Math.random().toString(36).slice(2);function ld(t){if(!t[iu]){t[iu]=!0,$e.forEach(function(a){a!=="selectionchange"&&(w1.has(a)||od(a,!1,t),od(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[iu]||(n[iu]=!0,od("selectionchange",!1,n))}}function Bg(t,n,a,r){switch(A_(n)){case 2:var c=xM;break;case 8:c=yM;break;default:c=Rd}a=c.bind(null,n,a,t),c=void 0,!vf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function cd(t,n,a,r,c){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var x=r.tag;if(x===3||x===4){var T=r.stateNode.containerInfo;if(T===c)break;if(x===4)for(x=r.return;x!==null;){var P=x.tag;if((P===3||P===4)&&x.stateNode.containerInfo===c)return;x=x.return}for(;T!==null;){if(x=Be(T),x===null)return;if(P=x.tag,P===5||P===6||P===26||P===27){r=f=x;continue t}T=T.parentNode}}r=r.return}Bm(function(){var K=f,ot=pf(a),_t=[];t:{var Y=f0.get(t);if(Y!==void 0){var it=nc,Lt=t;switch(t){case"keypress":if(tc(a)===0)break t;case"keydown":case"keyup":it=fS;break;case"focusin":Lt="focus",it=yf;break;case"focusout":Lt="blur",it=yf;break;case"beforeblur":case"afterblur":it=yf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":it=Hm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":it=$y;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":it=vS;break;case o0:case l0:case c0:it=nS;break;case u0:it=_S;break;case"scroll":case"scrollend":it=Qy;break;case"wheel":it=yS;break;case"copy":case"cut":case"paste":it=aS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":it=Gm;break;case"submit":it=pS;break;case"toggle":case"beforetoggle":it=MS}var jt=(n&4)!==0,ve=!jt&&(t==="scroll"||t==="scrollend"),j=jt?Y!==null?Y+"Capture":null:Y;jt=[];for(var G=K,nt;G!==null;){var mt=G;if(nt=mt.stateNode,mt=mt.tag,mt!==5&&mt!==26&&mt!==27||nt===null||j===null||(mt=Oo(G,j),mt!=null&&jt.push(dl(G,mt,nt))),ve)break;G=G.return}0<jt.length&&(Y=new it(Y,Lt,null,a,ot),_t.push({event:Y,listeners:jt}))}}if((n&7)===0){t:{if(it=t==="mouseover"||t==="pointerover",Y=t==="mouseout"||t==="pointerout",it&&a!==df&&(Lt=a.relatedTarget||a.fromElement)&&(Be(Lt)||Lt[se]))break t;(Y||it)&&(Lt=ot.window===ot?ot:(it=ot.ownerDocument)?it.defaultView||it.parentWindow:window,Y?(it=a.relatedTarget||a.toElement,Y=K,it=it?Be(it):null,it!==null&&(ve=u(it),jt=it.tag,it!==ve||jt!==5&&jt!==27&&jt!==6)&&(it=null)):(Y=null,it=K),Y!==it&&(jt=Hm,mt="onMouseLeave",j="onMouseEnter",G="mouse",(t==="pointerout"||t==="pointerover")&&(jt=Gm,mt="onPointerLeave",j="onPointerEnter",G="pointer"),ve=Y==null?Lt:Tn(Y),nt=it==null?Lt:Tn(it),Lt=new jt(mt,G+"leave",Y,a,ot),Lt.target=ve,Lt.relatedTarget=nt,mt=null,Be(ot)===K&&(jt=new jt(j,G+"enter",it,a,ot),jt.target=nt,jt.relatedTarget=ve,mt=jt),ve=mt,jt=Y&&it?z(Y,it,R1):null,Y!==null&&Ig(_t,Lt,Y,jt,!1),it!==null&&ve!==null&&Ig(_t,ve,it,jt,!0)))}t:{if(Y=K?Tn(K):window,it=Y.nodeName&&Y.nodeName.toLowerCase(),it==="select"||it==="input"&&Y.type==="file")var kt=Km;else if(jm(Y))if(Qm)kt=US;else{kt=DS;var Re=CS}else it=Y.nodeName,!it||it.toLowerCase()!=="input"||Y.type!=="checkbox"&&Y.type!=="radio"?K&&hf(K.elementType)&&(kt=Km):kt=NS;if(kt&&(kt=kt(t,K))){Zm(_t,kt,a,ot);break t}Re&&Re(t,Y,K)}switch(Re=K?Tn(K):window,t){case"focusin":(jm(Re)||Re.contentEditable==="true")&&(Er=Re,wf=K,Go=null);break;case"focusout":Go=wf=Er=null;break;case"mousedown":Rf=!0;break;case"contextmenu":case"mouseup":case"dragend":Rf=!1,s0(_t,a,ot);break;case"selectionchange":if(OS)break;case"keydown":case"keyup":s0(_t,a,ot)}var te;if(Mf)t:{switch(t){case"compositionstart":var ce="onCompositionStart";break t;case"compositionend":ce="onCompositionEnd";break t;case"compositionupdate":ce="onCompositionUpdate";break t}ce=void 0}else Mr?Ym(t,a)&&(ce="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ce="onCompositionStart");ce&&(km&&a.locale!=="ko"&&(Mr||ce!=="onCompositionStart"?ce==="onCompositionEnd"&&Mr&&(te=Im()):(Xa=ot,gf="value"in Xa?Xa.value:Xa.textContent,Mr=!0)),Re=au(K,ce),0<Re.length&&(ce=new Vm(ce,t,null,a,ot),_t.push({event:ce,listeners:Re}),te?ce.data=te:(te=Wm(a),te!==null&&(ce.data=te)))),(te=TS?bS(t,a):AS(t,a))&&(ce=au(K,"onBeforeInput"),0<ce.length&&(Re=new Vm("onBeforeInput","beforeinput",null,a,ot),_t.push({event:Re,listeners:ce}),Re.data=te)),T1(_t,t,K,a,ot)}Pg(_t,n)})}function dl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function au(t,n){for(var a=n+"Capture",r=[];t!==null;){var c=t,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=Oo(t,a),c!=null&&r.unshift(dl(t,c,f)),c=Oo(t,n),c!=null&&r.push(dl(t,c,f))),t.tag===3)return r;t=t.return}return[]}function R1(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Ig(t,n,a,r,c){for(var f=n._reactName,x=[];a!==null&&a!==r;){var T=a,P=T.alternate,K=T.stateNode;if(T=T.tag,P!==null&&P===r)break;T!==5&&T!==26&&T!==27||K===null||(P=K,c?(K=Oo(a,f),K!=null&&x.unshift(dl(a,K,P))):c||(K=Oo(a,f),K!=null&&x.push(dl(a,K,P)))),a=a.return}x.length!==0&&t.push({event:n,listeners:x})}var C1=/\r\n?/g,D1=/\u0000|\uFFFD/g;function Fg(t){return(typeof t=="string"?t:""+t).replace(C1,`
`).replace(D1,"")}function Hg(t,n){return n=Fg(n),Fg(t)===n}function Xe(t,n,a,r,c,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||xr(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&xr(t,""+r);else return;break;case"className":Ql(t,"class",r);break;case"tabIndex":Ql(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Ql(t,a,r);break;case"style":zm(t,r,f);return;case"data":if(n!=="object"){Ql(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Jl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Xe(t,n,"name",c.name,c,null),Xe(t,n,"formEncType",c.formEncType,c,null),Xe(t,n,"formMethod",c.formMethod,c,null),Xe(t,n,"formTarget",c.formTarget,c,null)):(Xe(t,n,"encType",c.encType,c,null),Xe(t,n,"method",c.method,c,null),Xe(t,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Jl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Ji);return;case"onScroll":r!=null&&Te("scroll",t);return;case"onScrollEnd":r!=null&&Te("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Jl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Te("beforetoggle",t),Te("toggle",t),Kl(t,"popover",r);break;case"xlinkActuate":ga(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ga(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ga(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ga(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ga(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ga(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ga(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ga(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ga(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Kl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Zy.get(a)||a,Kl(t,a,r);else return}Oe=!0}function ud(t,n,a,r,c,f){switch(a){case"style":zm(t,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")xr(t,r);else if(typeof r=="number"||typeof r=="bigint")xr(t,""+r);else return;break;case"onScroll":r!=null&&Te("scroll",t);return;case"onScrollEnd":r!=null&&Te("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Ji);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!qn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=t[Wt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,r,c);break t}Oe=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Kl(t,a,r)}return}Oe=!0}function Bn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Te("error",t),Te("load",t);var r=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var x=a[f];if(x!=null)switch(f){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Xe(t,n,f,x,a,null)}}c&&Xe(t,n,"srcSet",a.srcSet,a,null),r&&Xe(t,n,"src",a.src,a,null);return;case"input":Te("invalid",t);var T=f=x=c=null,P=null,K=null;for(r in a)if(a.hasOwnProperty(r)){var ot=a[r];if(ot!=null)switch(r){case"name":c=ot;break;case"type":x=ot;break;case"checked":P=ot;break;case"defaultChecked":K=ot;break;case"value":f=ot;break;case"defaultValue":T=ot;break;case"children":case"dangerouslySetInnerHTML":if(ot!=null)throw Error(s(137,n));break;default:Xe(t,n,r,ot,a,null)}}Nm(t,f,T,P,K,x,c,!1);return;case"select":Te("invalid",t),r=x=f=null;for(c in a)if(a.hasOwnProperty(c)&&(T=a[c],T!=null))switch(c){case"value":f=T;break;case"defaultValue":x=T;break;case"multiple":r=T;default:Xe(t,n,c,T,a,null)}n=f,a=x,t.multiple=!!r,n!=null?_r(t,!!r,n,!1):a!=null&&_r(t,!!r,a,!0);return;case"textarea":Te("invalid",t),f=c=r=null;for(x in a)if(a.hasOwnProperty(x)&&(T=a[x],T!=null))switch(x){case"value":r=T;break;case"defaultValue":c=T;break;case"children":f=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(s(91));break;default:Xe(t,n,x,T,a,null)}Lm(t,r,c,f);return;case"option":for(P in a)if(a.hasOwnProperty(P)&&(r=a[P],r!=null))switch(P){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Xe(t,n,P,r,a,null)}return;case"dialog":Te("beforetoggle",t),Te("toggle",t),Te("cancel",t),Te("close",t);break;case"iframe":case"object":Te("load",t);break;case"video":case"audio":for(r=0;r<hl.length;r++)Te(hl[r],t);break;case"image":Te("error",t),Te("load",t);break;case"details":Te("toggle",t);break;case"embed":case"source":case"link":Te("error",t),Te("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(K in a)if(a.hasOwnProperty(K)&&(r=a[K],r!=null))switch(K){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Xe(t,n,K,r,a,null)}return;default:if(hf(n)){for(ot in a)a.hasOwnProperty(ot)&&(r=a[ot],r!==void 0&&ud(t,n,ot,r,a,void 0));return}}for(T in a)a.hasOwnProperty(T)&&(r=a[T],r!=null&&Xe(t,n,T,r,a,null))}var N1={};function U1(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,x=null,T=null,P=null,K=null,ot=null;for(it in a){var _t=a[it];if(a.hasOwnProperty(it)&&_t!=null)switch(it){case"checked":break;case"value":break;case"defaultValue":P=_t;default:r.hasOwnProperty(it)||Xe(t,n,it,null,r,_t)}}for(var Y in r){var it=r[Y];if(_t=a[Y],r.hasOwnProperty(Y)&&(it!=null||_t!=null))switch(Y){case"type":it!==_t&&(Oe=!0),f=it;break;case"name":it!==_t&&(Oe=!0),c=it;break;case"checked":it!==_t&&(Oe=!0),K=it;break;case"defaultChecked":it!==_t&&(Oe=!0),ot=it;break;case"value":it!==_t&&(Oe=!0),x=it;break;case"defaultValue":it!==_t&&(Oe=!0),T=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(s(137,n));break;default:it!==_t&&Xe(t,n,Y,it,r,_t)}}uf(t,x,T,P,K,ot,f,c);return;case"select":it=x=T=Y=null;for(f in a)if(P=a[f],a.hasOwnProperty(f)&&P!=null)switch(f){case"value":break;case"multiple":it=P;default:r.hasOwnProperty(f)||Xe(t,n,f,null,r,P)}for(c in r)if(f=r[c],P=a[c],r.hasOwnProperty(c)&&(f!=null||P!=null))switch(c){case"value":f!==P&&(Oe=!0),Y=f;break;case"defaultValue":f!==P&&(Oe=!0),T=f;break;case"multiple":f!==P&&(Oe=!0),x=f;default:f!==P&&Xe(t,n,c,f,r,P)}n=T,a=x,r=it,Y!=null?_r(t,!!a,Y,!1):!!r!=!!a&&(n!=null?_r(t,!!a,n,!0):_r(t,!!a,a?[]:"",!1));return;case"textarea":it=Y=null;for(T in a)if(c=a[T],a.hasOwnProperty(T)&&c!=null&&!r.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:Xe(t,n,T,null,r,c)}for(x in r)if(c=r[x],f=a[x],r.hasOwnProperty(x)&&(c!=null||f!=null))switch(x){case"value":c!==f&&(Oe=!0),Y=c;break;case"defaultValue":c!==f&&(Oe=!0),it=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&Xe(t,n,x,c,r,f)}Um(t,Y,it);return;case"option":for(var Lt in a)if(Y=a[Lt],a.hasOwnProperty(Lt)&&Y!=null&&!r.hasOwnProperty(Lt))switch(Lt){case"selected":t.selected=!1;break;default:Xe(t,n,Lt,null,r,Y)}for(P in r)if(Y=r[P],it=a[P],r.hasOwnProperty(P)&&Y!==it&&(Y!=null||it!=null))switch(P){case"selected":Y!==it&&(Oe=!0),t.selected=Y&&typeof Y!="function"&&typeof Y!="symbol";break;default:Xe(t,n,P,Y,r,it)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var jt in a)Y=a[jt],a.hasOwnProperty(jt)&&Y!=null&&!r.hasOwnProperty(jt)&&Xe(t,n,jt,null,r,Y);for(K in r)if(Y=r[K],it=a[K],r.hasOwnProperty(K)&&Y!==it&&(Y!=null||it!=null))switch(K){case"children":case"dangerouslySetInnerHTML":if(Y!=null)throw Error(s(137,n));break;default:Xe(t,n,K,Y,r,it)}return;default:if(hf(n)){for(var ve in a)Y=a[ve],a.hasOwnProperty(ve)&&Y!==void 0&&!r.hasOwnProperty(ve)&&ud(t,n,ve,void 0,r,Y);for(ot in r)Y=r[ot],it=a[ot],!r.hasOwnProperty(ot)||Y===it||Y===void 0&&it===void 0||ud(t,n,ot,Y,r,it);return}}for(var j in a)Y=a[j],a.hasOwnProperty(j)&&Y!=null&&!r.hasOwnProperty(j)&&Xe(t,n,j,null,r,Y);for(_t in r)Y=r[_t],it=a[_t],!r.hasOwnProperty(_t)||Y===it||Y==null&&it==null||Xe(t,n,_t,Y,r,it)}function Vg(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function L1(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],f=c.transferSize,x=c.initiatorType,T=c.duration;if(f&&T&&Vg(x)){for(x=0,T=c.responseEnd,r+=1;r<a.length;r++){var P=a[r],K=P.startTime;if(K>T)break;var ot=P.transferSize,_t=P.initiatorType;ot&&Vg(_t)&&(P=P.responseEnd,x+=ot*(P<T?1:(T-K)/(P-K)))}if(--r,n+=8*(f+x)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var fd=null,hd=null;function pl(t){return t.nodeType===9?t:t.ownerDocument}function Gg(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function kg(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Xg(t,n,a,r){return a=pl(a).createElement(t),a[Dt]=r,a[Wt]=n,Bn(a,t,n),Le(a),a}function dd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var pd=null;function O1(){var t=window.event;return t&&t.type==="popstate"?t===pd?!1:(pd=t,!0):(pd=null,!1)}var md=typeof setTimeout=="function"?setTimeout:void 0,z1=typeof clearTimeout=="function"?clearTimeout:void 0,qg=typeof Promise=="function"?Promise:void 0,Yg=typeof requestAnimationFrame=="function"?requestAnimationFrame:md,P1=typeof queueMicrotask=="function"?queueMicrotask:typeof qg<"u"?function(t){return qg.resolve(null).then(t).catch(B1)}:md;function B1(t){setTimeout(function(){throw t})}function us(t){return t==="head"}function Wg(t,n){var a=n,r=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(c),no(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")Ed(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Ed(a);for(var f=a.firstChild;f;){var x=f.nextSibling,T=f.nodeName;f[Pe]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=x}}else a==="body"&&Ed(t.ownerDocument.body);a=c}while(a);no(n)}function jg(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function Zg(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Kg(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function I1(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function vd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return I1(n,a,t)}function F1(t){return t.documentElement.clientHeight}function H1(t){this.addEventListener("load",t),this.addEventListener("error",t)}function V1(t,n,a,r,c,f,x,T,P){var K=n.nodeType===9?n:n.ownerDocument;try{var ot=K.startViewTransition({update:function(){var Y=K.defaultView,it=Y.navigation&&Y.navigation.transition,Lt=K.fonts.status;r();var jt=[];if(Lt==="loaded"&&(F1(K),K.fonts.status==="loading"&&jt.push(K.fonts.ready)),Lt=jt.length,t!==null)for(var ve=t.suspenseyImages,j=0,G=0;G<ve.length;G++){var nt=ve[G];if(!nt.complete){var mt=nt.getBoundingClientRect();if(0<mt.bottom&&0<mt.right&&mt.top<Y.innerHeight&&mt.left<Y.innerWidth){if(j+=g_(nt),j>ou){jt.length=Lt;break}nt=new Promise(H1.bind(nt)),jt.push(nt)}}}if(0<jt.length)return Y=Promise.race([Promise.all(jt),new Promise(function(kt){return setTimeout(kt,500)})]).then(c,c),(it?Promise.allSettled([it.finished,Y]):Y).then(f,f);if(c(),it)return it.finished.then(f,f);f()},types:a});K.__reactViewTransition=ot;var _t=[];return ot.ready.then(function(){for(var Y=K.documentElement.getAnimations({subtree:!0}),it=0;it<Y.length;it++){var Lt=Y[it],jt=Lt.effect,ve=jt.pseudoElement;if(ve!=null&&ve.startsWith("::view-transition")){_t.push(Lt),Lt=jt.getKeyframes();for(var j=ve=void 0,G=!0,nt=0;nt<Lt.length;nt++){var mt=Lt[nt],kt=mt.width;if(ve===void 0)ve=kt;else if(ve!==kt){G=!1;break}if(kt=mt.height,j===void 0)j=kt;else if(j!==kt){G=!1;break}delete mt.width,delete mt.height,mt.transform==="none"&&delete mt.transform}G&&ve!==void 0&&j!==void 0&&(jt.setKeyframes(Lt),G=getComputedStyle(jt.target,jt.pseudoElement),G.width!==ve||G.height!==j)&&(G=Lt[0],G.width=ve,G.height=j,G=Lt[Lt.length-1],G.width=ve,G.height=j,jt.setKeyframes(Lt))}}x()},function(Y){K.__reactViewTransition===ot&&(K.__reactViewTransition=null);try{if(typeof Y=="object"&&Y!==null)switch(Y.name){case"InvalidStateError":(Y.message==="View transition was skipped because document visibility state is hidden."||Y.message==="Skipping view transition because document visibility state has become hidden."||Y.message==="Skipping view transition because viewport size changed."||Y.message==="Transition was aborted because of invalid state")&&(Y=null)}Y!==null&&P(Y)}finally{r(),c(),x()}}),ot.finished.finally(function(){for(var Y=0;Y<_t.length;Y++)_t[Y].cancel();K.__reactViewTransition===ot&&(K.__reactViewTransition=null),T()}),ot}catch{return r(),c(),x(),null}}function Js(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Js.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:L({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Js.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===t&&f.pseudoElement===n&&r.push(a[c])}return r},Js.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Qg(t){return{name:t,group:new Js("group",t),imagePair:new Js("image-pair",t),old:new Js("old",t),new:new Js("new",t)}}function mi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}mi.prototype.addEventListener=function(t,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if($g(f,t,n,a)===-1){var x=this,T=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(T=function(P){x.removeEventListener(t,n,a),typeof n=="function"?n.call(this,P):n.handleEvent(P)}),r!==null&&(c=x.removeEventListener.bind(x,t,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=Kr(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:T,cleanup:c}),v(this._fragmentFiber.child,!1,G1,t,T,r)}this._eventListeners=f}};function G1(t,n,a,r){return M(t).addEventListener(n,a,r),!1}mi.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=$g(r,t,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var f=c.cleanup;c=Kr(c.optionsOrUseCapture),v(this._fragmentFiber.child,!1,k1,t,a,c),r.splice(n,1),f!==null&&f()}};function k1(t,n,a,r){return M(t).removeEventListener(n,a,r),!1}function Kr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Jg(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function $g(t,n,a,r){if(t.length===0)return-1;r=Jg(r);for(var c=0;c<t.length;c++){var f=t[c];if(f.type===n&&f.listener===a&&Jg(f.optionsOrUseCapture)===r)return c}return-1}mi.prototype.dispatchEvent=function(t){var n=y(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];r.addEventListener(f.type,f.attachedListener,Kr(f.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(c=0;c<a.length;c++)f=a[c],r.removeEventListener(f.type,f.attachedListener,Kr(f.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},mi.prototype.focus=function(t){v(this._fragmentFiber.child,!0,t_,t,void 0,void 0)};function t_(t,n){return t.tag===6?!1:(t=M(t),eM(t,n))}mi.prototype.focusLast=function(t){var n=[];v(this._fragmentFiber.child,!0,gd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!t_(n[a],t);a--);};function gd(t,n){return n.push(t),!1}mi.prototype.blur=function(){var t=y(this._fragmentFiber);t!==null&&(t=M(t),t=pl(t).activeElement,t!==null&&v(this._fragmentFiber.child,!1,X1,t,void 0,void 0))};function X1(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}mi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),v(this._fragmentFiber.child,!1,q1,t,void 0,void 0)};function q1(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}mi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),v(this._fragmentFiber.child,!1,Y1,t,void 0,void 0);for(var a=n=0;a<ki.length;a++){var r=ki[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):ki[n++]=r}ki.length=n}};function Y1(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var ki=[],_d=!1;function W1(t,n,a){ki.push({fragmentInstance:t,observer:n,instance:a}),_d||(_d=!0,nM(function(){_d=!1;var r=ki;ki=[];for(var c=0;c<r.length;c++){var f=r[c];f.observer.unobserve(f.instance)}}))}mi.prototype.getClientRects=function(){var t=[];return v(this._fragmentFiber.child,!1,j1,t,void 0,void 0),t};function j1(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}mi.prototype.getRootNode=function(t){var n=y(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},mi.prototype.compareDocumentPosition=function(t){var n=y(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];v(this._fragmentFiber.child,!1,gd,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,S(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),c=M(a[a.length-1]);var f=S(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(t),T=c.compareDocumentPosition(t),P=x&Node.DOCUMENT_POSITION_CONTAINED_BY||T&Node.DOCUMENT_POSITION_CONTAINED_BY;return T=r&&f&&x&Node.DOCUMENT_POSITION_FOLLOWING&&T&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||f&&c===t||P||T?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!f&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Z1(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Z1(t,n,a,r,c){var f=Be(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;t:{for(f=n,n=y(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=z(a,f,B),n===null?n=!1:(v(n,!0,N,f,a),f=_,_=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=z(r,f,B),n===null?n=!1:(v(n,!0,C,f,r),f=_,U=_=null,n=f!==null)),n):!1}function e_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}mi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];v(this._fragmentFiber.child,!1,gd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=a?r[1]||r[0]||y(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=M(r),e_(t,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=M(c),e_(c,a)):M(c).scrollIntoView(t),r+=a?-1:1}};function K1(t,n){return t=M(t),n_(t,n),!1}function n_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function i_(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.addEventListener(c.type,c.attachedListener,Kr(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var x=0,T=0;T<ki.length;T++){var P=ki[T];(P.fragmentInstance!==n||P.observer!==f||P.instance!==t)&&(ki[x++]=P)}ki.length=x,f.observe(t)}),n_(t,n))}function Q1(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.removeEventListener(c.type,c.attachedListener,Kr(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?W1(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function xd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":xd(a),ne(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function J1(t,n,a,r){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Pe])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Di(t.nextSibling),t===null)break}return null}function $1(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Di(t.nextSibling),t===null))return null;return t}function a_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Di(t.nextSibling),t===null))return null;return t}function yd(t){return t.data==="$?"||t.data==="$~"}function Sd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function tM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Di(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Md=null;function s_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Di(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function r_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function eM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function nM(t){Yg(function(){Yg(function(n){return t(n)})})}function o_(t,n,a){switch(n=pl(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function l_(t,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&Xe(t,n,r,null,N1,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Ji&&(t.onclick=null),ne(t)}function Ed(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ne(t)}var Ni=new Map,c_=new Set;function ml(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Da=qt.d;qt.d={f:iM,r:aM,D:sM,C:rM,L:oM,m:lM,X:uM,S:cM,M:fM};function iM(){var t=Da.f(),n=Jc();return t||n}function aM(t){var n=ye(t);n!==null&&n.tag===5&&n.type==="form"?fv(n):Da.r(t)}var Qr=typeof document>"u"?null:document;function u_(t,n,a){var r=Qr;if(r&&typeof n=="string"&&n){var c=Ei(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),c_.has(c)||(c_.add(c),t={rel:t,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Bn(n,"link",t),Le(n),r.head.appendChild(n)))}}function sM(t){Da.D(t),u_("dns-prefetch",t,null)}function rM(t,n){Da.C(t,n),u_("preconnect",t,n)}function oM(t,n,a){Da.L(t,n,a);var r=Qr;if(r&&t&&n){var c='link[rel="preload"][as="'+Ei(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+Ei(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+Ei(a.imageSizes)+'"]')):c+='[href="'+Ei(t)+'"]';var f=c;switch(n){case"style":f=Jr(t);break;case"script":f=$r(t)}if(!(Ni.has(f)||(t=L({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ni.set(f,t),r.querySelector(c)!==null||n==="style"&&r.querySelector(vl(f))||n==="script"&&r.querySelector(gl(f))))){var x=r.createElement("link");Bn(x,"link",t),n==="style"&&(x[Ue]=!0,x.onload=x.onerror=function(){ka(x)}),Le(x),r.head.appendChild(x)}}}function lM(t,n){Da.m(t,n);var a=Qr;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+Ei(r)+'"][href="'+Ei(t)+'"]',f=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=$r(t)}if(!Ni.has(f)&&(t=L({rel:"modulepreload",href:t},n),Ni.set(f,t),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(gl(f)))return}r=a.createElement("link"),Bn(r,"link",t),Le(r),a.head.appendChild(r)}}}function cM(t,n,a){Da.S(t,n,a);var r=Qr;if(r&&t){var c=oi(r).hoistableStyles,f=Jr(t);n=n||"default";var x=c.get(f);if(!x){var T={loading:0,preload:null};if(x=r.querySelector(vl(f)))T.loading=5;else{t=L({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ni.get(f))&&Td(t,a);var P=x=r.createElement("link");Le(P),Bn(P,"link",t),P._p=new Promise(function(K,ot){P.onload=K,P.onerror=ot}),P.addEventListener("load",function(){T.loading|=1}),P.addEventListener("error",function(){T.loading|=2}),T.loading|=4,su(x,n,r)}x={type:"stylesheet",instance:x,count:1,state:T},c.set(f,x)}}}function uM(t,n){Da.X(t,n);var a=Qr;if(a&&t){var r=oi(a).hoistableScripts,c=$r(t),f=r.get(c);f||(f=a.querySelector(gl(c)),f||(t=L({src:t,async:!0},n),(n=Ni.get(c))&&bd(t,n),f=a.createElement("script"),Le(f),Bn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function fM(t,n){Da.M(t,n);var a=Qr;if(a&&t){var r=oi(a).hoistableScripts,c=$r(t),f=r.get(c);f||(f=a.querySelector(gl(c)),f||(t=L({src:t,async:!0,type:"module"},n),(n=Ni.get(c))&&bd(t,n),f=a.createElement("script"),Le(f),Bn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function f_(t,n,a,r){var c=(c=Ke.current)?ml(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Jr(a.href),n=oi(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Jr(a.href);var f=oi(c).hoistableStyles,x=f.get(t);if(x||(c=c.ownerDocument||c,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,x),(f=c.querySelector(vl(t)))?f._p||(x.instance=f,x.state.loading=5):(f=Ni.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ni.set(t,f)),hM(c,t,f,x.state))),n&&r===null)throw Error(s(528,""));return x}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=$r(a),n=oi(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Jr(t){return'href="'+Ei(t)+'"'}function vl(t){return'link[rel="stylesheet"]['+t+"]"}function h_(t){return L({},t,{"data-precedence":t.precedence,precedence:null})}function hM(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ue]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Ue]=!0,n.onload=n.onerror=ka.bind(null,n),Bn(n,"link",a),Le(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function $r(t){return'[src="'+Ei(t)+'"]'}function gl(t){return"script[async]"+t}function d_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+Ei(a.href)+'"]');if(r)return n.instance=r,Le(r),r;var c=L({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Le(r),Bn(r,"style",c),su(r,a.precedence,t),n.instance=r;case"stylesheet":c=Jr(a.href);var f=t.querySelector(vl(c));if(f)return n.state.loading|=4,n.instance=f,Le(f),f;r=h_(a),(c=Ni.get(c))&&Td(r,c),f=(t.ownerDocument||t).createElement("link"),Le(f);var x=f;return x._p=new Promise(function(T,P){x.onload=T,x.onerror=P}),Bn(f,"link",r),n.state.loading|=4,su(f,a.precedence,t),n.instance=f;case"script":return f=$r(a.src),(c=t.querySelector(gl(f)))?(n.instance=c,Le(c),c):(r=a,(c=Ni.get(f))&&(r=L({},a),bd(r,c)),t=t.ownerDocument||t,c=t.createElement("script"),Le(c),Bn(c,"link",r),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,su(r,a.precedence,t));return n.instance}function su(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,f=c,x=0;x<r.length;x++){var T=r[x];if(T.dataset.precedence===n)f=T;else if(f!==c)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Td(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function bd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var ru=null;function p_(t,n,a){if(ru===null){var r=new Map,c=ru=new Map;c.set(a,r)}else c=ru,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var f=a[c];if(!(f[Pe]||f[Dt]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var x=f.getAttribute(n)||"";x=t+x;var T=r.get(x);T?T.push(f):r.set(x,[f])}}return r}function Ad(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function dM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function m_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function v_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function g_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function __(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=g_(n),t.suspenseyImages.push(n)),t=vM.bind(t),n.decode().then(t,t))}function pM(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Jr(r.href),f=n.querySelector(vl(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=_l.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Le(f);return}f=n.ownerDocument||n,r=h_(r),(c=Ni.get(c))&&Td(r,c),f=f.createElement("link"),Le(f);var x=f;x._p=new Promise(function(T,P){x.onload=T,x.onerror=P}),Bn(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=_l.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var ou=0;function mM(t,n){return t.stylesheets&&t.count===0&&cu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&cu(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&ou===0&&(ou=62500*L1());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&cu(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>ou?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function x_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)cu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function _l(){this.count--,x_(this)}function vM(){this.imgCount--,x_(this)}var lu=null;function cu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,lu=new Map,n.forEach(gM,t),lu=null,_l.call(t))}function gM(t,n){if(!(n.state.loading&4)){var a=lu.get(t);if(a)var r=a.get(null);else{a=new Map,lu.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var x=c[f];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),r=x)}r&&a.set(null,r)}c=n.instance,x=c.getAttribute("data-precedence"),f=a.get(x)||r,f===r&&a.set(null,c),a.set(x,c),this.count++,r=_l.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),f?f.parentNode.insertBefore(c,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var to={$$typeof:ct,Provider:null,Consumer:null,_currentValue:H,_currentValue2:H,_threadCount:0};function _M(t,n,a,r,c,f,x,T,P){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Lo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Lo(0),this.hiddenUpdates=Lo(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=P,this.transitionTypes=null,this.incompleteTransitions=new Map}function y_(t,n,a,r,c,f,x,T,P,K,ot,_t){return t=new _M(t,n,a,x,P,K,ot,_t,T),n=1,f===!0&&(n|=24),f=ti(3,null,null,n),t.current=f,f.stateNode=t,n=Vf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},qf(f),t}function S_(t){return t?(t=Ar,t):Ar}function M_(t,n,a,r,c,f){c=S_(c),r.context===null?r.context=c:r.pendingContext=c,r=Ja(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=$a(t,r,n),a!==null&&(ai(a,t,n),Zo(a,t,n))}function E_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function wd(t,n){E_(t,n),(t=t.alternate)&&E_(t,n)}function T_(t){if(t.tag===13||t.tag===31){var n=zs(t,67108864);n!==null&&ai(n,t,67108864),wd(t,67108864)}}function b_(t){if(t.tag===13||t.tag===31){var n=pi();n=ht(n);var a=zs(t,n);a!==null&&ai(a,t,n),wd(t,n)}}var eo=!0;function xM(t,n,a,r){var c=Et.T;Et.T=null;var f=qt.p;try{qt.p=2,Rd(t,n,a,r)}finally{qt.p=f,Et.T=c}}function yM(t,n,a,r){var c=Et.T;Et.T=null;var f=qt.p;try{qt.p=8,Rd(t,n,a,r)}finally{qt.p=f,Et.T=c}}function Rd(t,n,a,r){if(eo){var c=Cd(r);if(c===null)cd(t,n,r,uu,a),w_(t,r);else if(MM(c,t,n,a,r))r.stopPropagation();else if(w_(t,r),n&4&&-1<SM.indexOf(t)){for(;c!==null;){var f=ye(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var x=Mi(f.pendingLanes);if(x!==0){var T=f;for(T.pendingLanes|=2,T.entangledLanes|=2;x;){var P=1<<31-Hn(x);T.entanglements[1]|=P,x&=~P}la(f),(Ie&6)===0&&(Zc=X()+500,fl(0))}}break;case 31:case 13:T=zs(f,2),T!==null&&ai(T,f,2),Jc(),wd(f,2)}if(f=Cd(r),f===null&&cd(t,n,r,uu,a),f===c)break;c=f}c!==null&&r.stopPropagation()}else cd(t,n,r,null,a)}}function Cd(t){return t=pf(t),Dd(t)}var uu=null;function Dd(t){if(uu=null,t=Be(t),t!==null){var n=u(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return uu=t,null}function A_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(wt()){case Nt:return 2;case Xt:return 8;case Tt:case xt:return 32;case Zt:return 268435456;default:return 32}default:return 32}}var Nd=!1,fs=null,hs=null,ds=null,xl=new Map,yl=new Map,ps=[],SM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function w_(t,n){switch(t){case"focusin":case"focusout":fs=null;break;case"dragenter":case"dragleave":hs=null;break;case"mouseover":case"mouseout":ds=null;break;case"pointerover":case"pointerout":xl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":yl.delete(n.pointerId)}}function Sl(t,n,a,r,c,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[c]},n!==null&&(n=ye(n),n!==null&&T_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function MM(t,n,a,r,c){switch(n){case"focusin":return fs=Sl(fs,t,n,a,r,c),!0;case"dragenter":return hs=Sl(hs,t,n,a,r,c),!0;case"mouseover":return ds=Sl(ds,t,n,a,r,c),!0;case"pointerover":var f=c.pointerId;return xl.set(f,Sl(xl.get(f)||null,t,n,a,r,c)),!0;case"gotpointercapture":return f=c.pointerId,yl.set(f,Sl(yl.get(f)||null,t,n,a,r,c)),!0}return!1}function R_(t){var n=Be(t.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Bt(t.priority,function(){b_(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Bt(t.priority,function(){b_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function fu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Cd(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);df=r,a.target.dispatchEvent(r),df=null}else return n=ye(a),n!==null&&T_(n),t.blockedOn=a,!1;n.shift()}return!0}function C_(t,n,a){fu(t)&&a.delete(n)}function EM(){Nd=!1,fs!==null&&fu(fs)&&(fs=null),hs!==null&&fu(hs)&&(hs=null),ds!==null&&fu(ds)&&(ds=null),xl.forEach(C_),yl.forEach(C_)}function hu(t,n){t.blockedOn===n&&(t.blockedOn=null,Nd||(Nd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,EM)))}var du=null;function D_(t){du!==t&&(du=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){du===t&&(du=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],c=t[n+2];if(typeof r!="function"){if(Dd(r||a)===null)continue;break}var f=ye(a);f!==null&&(t.splice(n,3),n-=3,hh(f,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function no(t){function n(P){return hu(P,t)}fs!==null&&hu(fs,t),hs!==null&&hu(hs,t),ds!==null&&hu(ds,t),xl.forEach(n),yl.forEach(n);for(var a=0;a<ps.length;a++){var r=ps[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<ps.length&&(a=ps[0],a.blockedOn===null);)R_(a),a.blockedOn===null&&ps.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],f=a[r+1],x=c[Wt]||null;if(typeof f=="function")x||D_(a);else if(x){var T=null;if(f&&f.hasAttribute("formAction")){if(c=f,x=f[Wt]||null)T=x.formAction;else if(Dd(c)!==null)continue}else T=x.action;typeof T=="function"?a[r+1]=T:(a.splice(r,3),r-=3),D_(a)}}}function N_(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(x){return c=x})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Ud(t){this._internalRoot=t}pu.prototype.render=Ud.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=pi();M_(a,r,t,n,null,null)},pu.prototype.unmount=Ud.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;M_(t.current,2,null,t,null,null),Jc(),n[se]=null}};function pu(t){this._internalRoot=t}pu.prototype.unstable_scheduleHydration=function(t){if(t){var n=bt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<ps.length&&n!==0&&n<ps[a].priority;a++);ps.splice(a,0,t),a===0&&R_(t)}};var U_=e.version;if(U_!=="19.3.1")throw Error(s(527,U_,"19.3.1"));qt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(n),t=t!==null?g(t):null,t=t===null?null:t.stateNode,t};var TM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Et,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var mu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!mu.isDisabled&&mu.supportsFiber)try{Ae=mu.inject(TM),ln=mu}catch{}}return El.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",c=Sv,f=Mv,x=Ev;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=y_(t,1,!1,null,null,a,r,null,c,f,x,N_),t[se]=n.current,ld(t),new Ud(n)},El.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,c="",f=Sv,x=Mv,T=Ev,P=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(T=a.onRecoverableError),a.formState!==void 0&&(P=a.formState)),n=y_(t,1,!0,n,a??null,r,c,P,f,x,T,N_),n.context=S_(null),a=n.current,r=pi(),r=ht(r),c=Ja(r),c.callback=null,$a(a,c,r),a=r,n.current.lanes=a,Us(n,a),la(n),t[se]=n.current,ld(t),new pu(n)},El.version="19.3.1",El}var G_;function PM(){if(G_)return zd.exports;G_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),zd.exports=zM(),zd.exports}var BM=PM(),k_="1.3.32";function ty(o,e,i){return Math.max(o,Math.min(e,i))}function IM(o,e,i){return(1-i)*o+i*e}function FM(o,e,i,s){return IM(o,e,1-Math.exp(-i*s))}function X_(o,e){return(o%e+e)%e}const HM=.05;var VM=class{constructor(){Z(this,"isRunning",!1);Z(this,"value",0);Z(this,"from",0);Z(this,"to",0);Z(this,"currentTime",0);Z(this,"lerp");Z(this,"duration");Z(this,"easing");Z(this,"onUpdate")}advance(o){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=o;const i=ty(0,this.currentTime/this.duration,1);e=i>=1;const s=e?1:this.easing(i);this.value=this.from+(this.to-this.from)*s}else this.lerp?(this.value=FM(this.value,this.to,this.lerp*60,o),Math.abs(this.to-this.value)<HM&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(o,e,{lerp:i,duration:s,easing:l,onStart:u,onUpdate:h}){this.from=this.value=o,this.to=e,this.lerp=i,this.duration=s,this.easing=l,this.currentTime=0,this.isRunning=!0,u?.(),this.onUpdate=h}};function GM(o,e){let i;return function(...s){clearTimeout(i),i=setTimeout(()=>{i=void 0,o.apply(this,s)},e)}}var kM=class{constructor(o,e,{autoResize:i=!0,debounce:s=250}={}){Z(this,"wrapper");Z(this,"content");Z(this,"width",0);Z(this,"height",0);Z(this,"scrollHeight",0);Z(this,"scrollWidth",0);Z(this,"debouncedResize");Z(this,"wrapperResizeObserver");Z(this,"contentResizeObserver");Z(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Z(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Z(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=o,this.content=e,i&&(this.debouncedResize=GM(this.resize,s),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},ey=class{constructor(){Z(this,"events",{})}emit(o,...e){const i=this.events[o]||[];for(let s=0,l=i.length;s<l;s++)i[s]?.(...e)}on(o,e){return this.events[o]?this.events[o].push(e):this.events[o]=[e],()=>{this.events[o]=this.events[o]?.filter(i=>e!==i)}}off(o,e){this.events[o]=this.events[o]?.filter(i=>e!==i)}destroy(){this.events={}}};const q_=40,XM=.875,qM=new Set(["button","checkbox","image","reset","submit"]);function YM(o,e){return o instanceof HTMLElement?o.matches("button, summary")||o instanceof HTMLInputElement&&qM.has(o.type)?e===" ":o.isContentEditable||o.matches("input, textarea, select, video, audio, embed, object")||o.localName.includes("-")&&!o.shadowRoot:!1}function WM({key:o,shiftKey:e},i,s,l){if(e&&o!==" ")return;const u=i*XM;if(o==="ArrowUp")return{deltaX:0,deltaY:-40};if(o==="ArrowDown")return{deltaX:0,deltaY:q_};if(o==="ArrowLeft")return{deltaX:-40,deltaY:0};if(o==="ArrowRight")return{deltaX:q_,deltaY:0};if(o==="PageUp")return{deltaX:0,deltaY:-u};if(o==="PageDown")return{deltaX:0,deltaY:u};if(o===" ")return{deltaX:0,deltaY:e?-u:u};if(o==="Home")return{deltaX:0,deltaY:-s};if(o==="End")return{deltaX:0,deltaY:l-s}}const jM=100/6,vs={passive:!1};function Y_(o,e){return o===1?jM:o===2?e:1}var ZM=class{constructor(o,e={wheelMultiplier:1,touchMultiplier:1}){Z(this,"element");Z(this,"options");Z(this,"touchStart",{x:0,y:0});Z(this,"lastDelta",{x:0,y:0});Z(this,"window",{width:0,height:0});Z(this,"emitter",new ey);Z(this,"onTouchStart",o=>{const{clientX:e,clientY:i}=o.targetTouches?o.targetTouches[0]:o;this.touchStart.x=e,this.touchStart.y=i,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:o})});Z(this,"onTouchMove",o=>{const{clientX:e,clientY:i}=o.targetTouches?o.targetTouches[0]:o,s=-(e-this.touchStart.x)*this.options.touchMultiplier,l=-(i-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=i,this.lastDelta={x:s,y:l},this.emitter.emit("scroll",{deltaX:s,deltaY:l,event:o})});Z(this,"onTouchEnd",o=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:o})});Z(this,"onWheel",o=>{const{deltaMode:e}=o;let{deltaX:i,deltaY:s}=o;const l=Y_(e,this.window.width),u=Y_(e,this.window.height);i*=l,s*=u,i*=this.options.wheelMultiplier,s*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:i,deltaY:s,event:o})});Z(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=o,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,vs),this.element.addEventListener("touchstart",this.onTouchStart,vs),this.element.addEventListener("touchmove",this.onTouchMove,vs),this.element.addEventListener("touchend",this.onTouchEnd,vs)}on(o,e){return this.emitter.on(o,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,vs),this.element.removeEventListener("touchstart",this.onTouchStart,vs),this.element.removeEventListener("touchmove",this.onTouchMove,vs),this.element.removeEventListener("touchend",this.onTouchEnd,vs)}};const W_=o=>Math.min(1,1.001-2**(-10*o)),Tl=new WeakMap;var KM=class ny{constructor({wrapper:e=window,content:i=document.documentElement,eventsTarget:s=e,smoothWheel:l=!0,syncTouch:u=!1,syncTouchLerp:h=.075,touchInertiaExponent:d=1.7,duration:p,easing:m,lerp:g=.1,infinite:v=!1,orientation:y="vertical",gestureOrientation:S=y==="horizontal"?"both":"vertical",touchMultiplier:E=1,wheelMultiplier:b=1,autoResize:M=!0,prevent:_,virtualScroll:U,overscroll:N=!0,autoRaf:C=!1,anchors:B=!1,autoToggle:z=!1,allowNestedScroll:L=!1,__experimental__naiveDimensions:I=!1,naiveDimensions:D=I,stopInertiaOnNavigate:w=!1,respectReducedMotion:F=!0,smoothKeyboard:W=!1}={}){Z(this,"_isScrolling",!1);Z(this,"_isStopped",!1);Z(this,"_isLocked",!1);Z(this,"_isManuallyLocked",!1);Z(this,"_preventNextNativeScrollEvent",!1);Z(this,"_resetVelocityTimeout",null);Z(this,"_rafId",null);Z(this,"_isDraggingSelection",!1);Z(this,"_pressedNode",null);Z(this,"nestedInstances",new Set);Z(this,"_nestedSweepFrame",0);Z(this,"_adopter",null);Z(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Z(this,"isTouching");Z(this,"isIos");Z(this,"time",0);Z(this,"userData",{});Z(this,"lastVelocity",0);Z(this,"velocity",0);Z(this,"direction",0);Z(this,"options");Z(this,"targetScroll");Z(this,"animatedScroll");Z(this,"animate",new VM);Z(this,"emitter",new ey);Z(this,"dimensions");Z(this,"virtualScroll");Z(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});Z(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Z(this,"onTransitionEnd",e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});Z(this,"onClick",e=>{const i=e.composedPath().flatMap(l=>{if(!(l instanceof HTMLAnchorElement&&l.href))return[];try{return[new URL(l.href)]}catch{return[]}}),s=new URL(window.location.href);if(this.options.anchors){const l=i.find(u=>s.host===u.host&&s.pathname===u.pathname&&u.hash);if(l){const u=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:h}=l,d=document.getElementById(h.slice(1))?h:h.replace(/(?:%[\da-f]{2})+/gi,p=>{try{return decodeURIComponent(p)}catch{return p}});this.scrollTo(d,u);return}}if(this.options.stopInertiaOnNavigate&&i.some(l=>s.host===l.host&&s.pathname!==l.pathname)){this.internalReset();return}});Z(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});Z(this,"onPress",e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))});Z(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});Z(this,"onKeyDown",e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let i=e.composedPath();if(YM(i[0],e.key))return;const s=this._pressedNode?.deref();if(i[0]===document.body&&s?.isConnected){i=[];for(let u=s;u;u=u.parentNode??u.host??null)i.push(u)}if(!i.includes(this.rootElement)||this.prefersReducedMotion)return;const l=WM(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?X_(this.targetScroll,this.limit):this.targetScroll,this.limit);l&&this.onVirtualScroll({...l,event:e},i)});Z(this,"onVirtualScroll",(e,i=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;const{deltaX:s,deltaY:l,event:u}=e;if(this.emitter.emit("virtual-scroll",{deltaX:s,deltaY:l,event:u}),u.ctrlKey||u.lenisStopPropagation)return;const h=u.type.includes("touch"),d=u.type.includes("wheel"),p=u.type==="keydown";if(h&&this.isIos&&(u.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(u)),this._isDraggingSelection)){u.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=u.type==="touchstart"||u.type==="touchmove";const m=s===0&&l===0;if(this.options.syncTouch&&h&&u.type==="touchstart"&&m&&!this.isStopped&&!this.isLocked){this.internalReset();return}const g=this.options.gestureOrientation==="vertical"&&l===0||this.options.gestureOrientation==="horizontal"&&s===0,v=this.options.allowNestedScroll==="smooth";if(m||g&&!v)return;const y=Math.abs(s)>=Math.abs(l)?"horizontal":"vertical";if(this._adopter&&y!==(this.isHorizontal?"horizontal":"vertical"))return;const S=i.slice(0,i.indexOf(this.rootElement)),E=this.options.prevent,b=z=>typeof E=="function"&&E?.(z)||z.hasAttribute?.("data-lenis-prevent")||y==="vertical"&&z.hasAttribute?.("data-lenis-prevent-vertical")||y==="horizontal"&&z.hasAttribute?.("data-lenis-prevent-horizontal")||h&&z.hasAttribute?.("data-lenis-prevent-touch")||d&&z.hasAttribute?.("data-lenis-prevent-wheel")||p&&z.hasAttribute?.("data-lenis-prevent-keyboard"),M=S.find(z=>z instanceof HTMLElement&&(b(z)||(this.options.allowNestedScroll||p)&&this.hasNestedScroll(z,{deltaX:s,deltaY:l})));if(M){v&&(d&&this.options.smoothWheel||h&&this.options.syncTouch)&&!S.slice(S.indexOf(M)).some(z=>z instanceof HTMLElement&&b(z))&&this.isNestedAdoptable(M)&&this.adoptNestedScroller(M,e);return}if(g)return;const _=this.options.syncTouch&&h||this.options.smoothWheel&&d||p,U=!_&&u.type==="touchmove"&&!u.cancelable;if(this.isStopped||this.isLocked&&!U){u.cancelable&&u.preventDefault();return}if(!_){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),u.lenisStopPropagation=!0;return}let N=l;this.options.gestureOrientation==="both"?N=Math.abs(l)>Math.abs(s)?l:s:this.options.gestureOrientation==="horizontal"&&(N=s),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?N:l)>0||this.animatedScroll===this.limit&&(this._adopter?N:l)<0))&&(u.lenisStopPropagation=!0),u.cancelable&&u.preventDefault();const C=h&&this.options.syncTouch,B=h&&u.type==="touchend";B&&(N=Math.sign(N)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+N,{programmatic:!1,...C?{lerp:B?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Z(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Z(this,"raf",e=>{const i=this.time||e;if(this.time=e,this.animate.advance((e-i)*.001),this.nestedInstances.size>0){for(const s of this.nestedInstances)s.time=i,s.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=k_,window.lenis||(window.lenis={}),window.lenis.version=k_,y==="horizontal"&&(window.lenis.horizontal=!0),u===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof p=="number"&&typeof m!="function"?m=W_:typeof m=="function"&&typeof p!="number"&&(p=1),this.options={wrapper:e,content:i,eventsTarget:s,smoothWheel:l,syncTouch:u,syncTouchLerp:h,touchInertiaExponent:d,duration:p,easing:m,lerp:g,infinite:v,gestureOrientation:S,orientation:y,touchMultiplier:E,wheelMultiplier:b,autoResize:M,prevent:_,virtualScroll:U,overscroll:N,autoRaf:C,anchors:B,autoToggle:z,allowNestedScroll:L,naiveDimensions:D,stopInertiaOnNavigate:w,respectReducedMotion:F,smoothKeyboard:W},this.dimensions=new kM(e,i,{autoResize:M}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new ZM(s,{touchMultiplier:E,wheelMultiplier:b}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Tl.set(this.rootElement,this)}static get(e){return Tl.get(e)}destroy(){for(const e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),Tl.get(this.rootElement)===this&&Tl.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,i){return this.emitter.on(e,i)}off(e,i){return this.emitter.off(e,i)}get overflow(){const e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){const i=window.getSelection();if(!i||i.isCollapsed||i.rangeCount===0)return!1;const s=e.targetTouches[0]??e.changedTouches[0];if(!s)return!1;const l=i.getRangeAt(0).getClientRects();if(l.length===0)return!1;const u=l[0],h=l[l.length-1],d=40,p=Math.hypot(s.clientX-u.left,s.clientY-u.top)<=d,m=Math.hypot(s.clientX-h.right,s.clientY-h.bottom)<=d;return p||m}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(const e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:i=0,immediate:s=!1,lock:l=!1,programmatic:u=!0,lerp:h=u?this.options.lerp:void 0,duration:d=u?this.options.duration:void 0,easing:p=u?this.options.easing:void 0,onStart:m,onComplete:g,force:v=!1,userData:y}={}){if(this.prefersReducedMotion&&(u?s=!0:(h=1,d=void 0,p=void 0)),(this.isStopped||this._isLocked)&&!v)return;let S=e,E=i;if(typeof S=="string"&&["top","left","start","#"].includes(S))S=0;else if(typeof S=="string"&&["bottom","right","end"].includes(S))S=this.limit;else{let b=null;if(typeof S=="string"?(b=S.startsWith("#")?document.getElementById(S.slice(1)):document.querySelector(S),b||(S==="#top"?S=0:console.warn("Lenis: Target not found",S))):S instanceof Element&&(b=S),b){if(this.options.wrapper!==window){const B=this.rootElement.getBoundingClientRect();E-=this.isHorizontal?B.left:B.top}const M=b.getBoundingClientRect(),_=getComputedStyle(b),U=this.isHorizontal?Number.parseFloat(_.scrollMarginLeft):Number.parseFloat(_.scrollMarginTop),N=getComputedStyle(this.rootElement),C=this.isHorizontal?Number.parseFloat(N.scrollPaddingLeft):Number.parseFloat(N.scrollPaddingTop);S=(this.isHorizontal?M.left:M.top)+this.animatedScroll-(Number.isNaN(U)?0:U)-(Number.isNaN(C)?0:C)}}if(typeof S=="number"){if(S+=E,this.options.infinite){if(u){this.targetScroll=this.animatedScroll=this.scroll;const b=S-this.animatedScroll;b>this.limit/2?S-=this.limit:b<-this.limit/2&&(S+=this.limit)}}else S=ty(0,S,this.limit);if(S===this.targetScroll){m?.(this),g?.(this);return}if(this.userData=y??{},s){this.animatedScroll=this.targetScroll=S,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),g?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}u||(this.targetScroll=S),typeof d=="number"&&typeof p!="function"?p=W_:typeof p=="function"&&typeof d!="number"&&(d=1),this.animate.fromTo(this.animatedScroll,S,{duration:d,easing:p,lerp:h,onStart:()=>{l&&(this.isLocked=!0),this.isScrolling="smooth",m?.(this)},onUpdate:(b,M)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=b-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=b,this.setScroll(this.scroll),u&&(this.targetScroll=b),M||this.emit(),M&&(this.internalReset(),this.emit(),g?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(Tl.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,i){const s=getComputedStyle(e),l=["auto","overlay","scroll"].includes(s.overflowX)&&e.scrollWidth>e.clientWidth,u=["auto","overlay","scroll"].includes(s.overflowY)&&e.scrollHeight>e.clientHeight,h=l&&!u?"horizontal":"vertical",d=window.lenis?.horizontal,p=new ny({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:h,gestureOrientation:h,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});p._adopter=this,window.lenis&&(window.lenis.horizontal=d),this.nestedInstances.add(p),i.event.type.includes("touch")&&(p.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,p.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,p.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,p.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),p.onVirtualScroll(i)}hasNestedScroll(e,{deltaX:i,deltaY:s}){const l=Date.now();e._lenis||(e._lenis={});const u=e._lenis;let h,d,p,m,g,v,y,S,E,b;if(l-(u.time??0)>2e3){u.time=Date.now();const L=window.getComputedStyle(e);if(u.computedStyle=L,h=["auto","overlay","scroll"].includes(L.overflowX),d=["auto","overlay","scroll"].includes(L.overflowY),g=["auto"].includes(L.overscrollBehaviorX),v=["auto"].includes(L.overscrollBehaviorY),u.hasOverflowX=h,u.hasOverflowY=d,!(h||d))return!1;y=e.scrollWidth,S=e.scrollHeight,E=e.clientWidth,b=e.clientHeight,p=y>E,m=S>b,u.isScrollableX=p,u.isScrollableY=m,u.scrollWidth=y,u.scrollHeight=S,u.clientWidth=E,u.clientHeight=b,u.hasOverscrollBehaviorX=g,u.hasOverscrollBehaviorY=v}else p=u.isScrollableX,m=u.isScrollableY,h=u.hasOverflowX,d=u.hasOverflowY,y=u.scrollWidth,S=u.scrollHeight,E=u.clientWidth,b=u.clientHeight,g=u.hasOverscrollBehaviorX,v=u.hasOverscrollBehaviorY;if(!(h&&p||d&&m))return!1;const M=Math.abs(i)>=Math.abs(s)?"horizontal":"vertical";let _,U,N,C,B,z;if(M==="horizontal")_=Math.round(e.scrollLeft),U=y-E,N=i,C=h,B=p,z=g;else if(M==="vertical")_=Math.round(e.scrollTop),U=S-b,N=s,C=d,B=m,z=v;else return!1;return!z&&(_>=U||_<=0)?!0:(N>0?_<U:_>0)&&C&&B}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?X_(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(const e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};const Ul=[];let ji=null,iy=!1;function QM(o){o||(ji=new KM({lerp:.09,smoothWheel:!0,wheelMultiplier:.8,touchMultiplier:1.3}),iy&&ji.stop());let e=0;const i=s=>{ji?.raf(s);for(const l of Ul)l.fn(s);e=requestAnimationFrame(i)};return e=requestAnimationFrame(i),()=>{cancelAnimationFrame(e),ji?.destroy(),ji=null}}function mr(o,e=5){const i={fn:o,order:e};return Ul.push(i),Ul.sort((s,l)=>s.order-l.order),()=>{const s=Ul.indexOf(i);s>=0&&Ul.splice(s,1)}}function ay(){const o=document.querySelector("main");return(o?o.offsetHeight:document.documentElement.scrollHeight)-window.innerHeight}const sy=()=>ji?ji.scroll:window.scrollY;function Fd(o){iy=o,o?ji?.stop():ji?.start(),document.documentElement.style.overflow=o?"hidden":""}function ry(o,e=2.2){ji?ji.scrollTo(o,{duration:e,easing:i=>1-Math.pow(1-i,3.4)}):window.scrollTo({top:o,behavior:"smooth"})}const j_="(prefers-reduced-motion: reduce)";function JM(){const[o,e]=Fe.useState(()=>typeof window<"u"&&window.matchMedia(j_).matches);return Fe.useEffect(()=>{const i=window.matchMedia(j_),s=()=>e(i.matches);return i.addEventListener("change",s),()=>i.removeEventListener("change",s)},[]),o}function $M(o){const e=document.createElement("canvas");return e.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block;",e.setAttribute("aria-hidden","true"),o.appendChild(e),e}const mn=(o,e=0,i=1)=>o<e?e:o>i?i:o,Ne=(o,e,i)=>o+(e-o)*i,Ft=(o,e,i)=>mn((o-e)/(i-e)),sn=o=>o*o*(3-2*o),Z_=o=>o*o,io=o=>1-Math.pow(1-o,3),K_=o=>1-Math.pow(1-o,4),Q_=o=>o<.5?4*o*o*o:1-Math.pow(-2*o+2,3)/2,ao=(o,e=1.6)=>1+(e+1)*Math.pow(o-1,3)+e*Math.pow(o-1,2),vu=(o,e,i,s)=>Ne(o,e,1-Math.exp(-i*s)),Mn=5.75,Jn=6.95,oy=7.7,ly=2.5,tE=1.2,Gl=Mn+(oy-Jn),rn={open:[0,.95],fall:[1.25,2.45],tortilla:[2.35,3.15],land:[2.95,4.15],fold:[4.2,5.05],swap:[5,5.14],pour:[5.2,5.75]},eE=[0,1.05,3.1,Gl],nE=o=>o<Mn?Math.max(0,o):Jn+Math.min(o-Mn,oy-Jn);function iE(o,e,i){const s=nE(e),l=o>Mn+1e-4&&o<Jn-1e-4,u=o<=Mn+1e-4&&s>=Jn||o>=Jn-1e-4&&s<=Mn;if(l||u){const h=s>=Jn;if(!l){const p=h?Mn:Jn,m=p-o;if(Math.abs(m)>.012)return o+m*(1-Math.exp(-i*16));o=p}const d=(Jn-Mn)/(h?ly:tE);return mn(o+(h?d:-d)*i,Mn,Jn)}return o+(s-o)*(1-Math.exp(-i*18))}const ie={ready:!1,failed:!1,progress:0,s:0,slide:0,swap:0,seal:{x:0,y:0,k:0,rot:0},rise1:0,rise2:0,h2:0,bandTop:-.64,bandBottom:-1.6,fill:0,w:1,h:1,aspect:1.6},Hd={drip:new Set,impact:new Set,slide:new Set},zl={on(o,e){return Hd[o].add(e),()=>void Hd[o].delete(e)},emit(o,e){Hd[o].forEach(i=>i(e))}};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const pm="180",aE=0,J_=1,sE=2,cy=1,rE=2,Pa=3,ws=0,ri=1,zi=2,bs=0,To=1,$_=2,tx=3,ex=4,uy=5,Es=100,oE=101,lE=102,cE=103,uE=104,fE=200,qu=201,hE=202,dE=203,bp=204,Pl=205,pE=206,mE=207,vE=208,gE=209,_E=210,xE=211,yE=212,SE=213,ME=214,Ap=0,wp=1,Rp=2,Ao=3,Cp=4,Dp=5,Np=6,Up=7,fy=0,EE=1,TE=2,As=0,bE=1,AE=2,wE=3,RE=4,CE=5,DE=6,NE=7,hy=300,wo=301,Ro=302,Lp=303,Op=304,Qu=306,Yu=1e3,cr=1001,Wu=1002,yi=1003,UE=1004,gu=1005,xi=1006,Vd=1007,fa=1008,Ha=1009,dy=1010,py=1011,Bl=1012,mm=1013,fr=1014,Ba=1015,kl=1016,vm=1017,gm=1018,Il=1020,my=35902,vy=35899,gy=1021,_y=1022,Pi=1023,Fl=1026,Hl=1027,xy=1028,_m=1029,yy=1030,xm=1031,ym=1033,Fu=33776,Hu=33777,Vu=33778,Gu=33779,zp=35840,Pp=35841,Bp=35842,Ip=35843,Fp=36196,Hp=37492,Vp=37496,Gp=37808,kp=37809,Xp=37810,qp=37811,Yp=37812,Wp=37813,jp=37814,Zp=37815,Kp=37816,Qp=37817,Jp=37818,$p=37819,tm=37820,em=37821,nm=36492,im=36494,am=36495,sm=36283,rm=36284,om=36285,lm=36286,LE=3200,OE=3201,zE=0,PE=1,ua="",Li="srgb",hr="srgb-linear",ju="linear",je="srgb",so=7680,nx=519,BE=512,IE=513,FE=514,Sy=515,HE=516,VE=517,GE=518,kE=519,ix=35044,ax="300 es",ha=2e3,Zu=2001;class Do{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let u=0,h=l.length;u<h;u++)l[u].call(this,e);e.target=null}}}const kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gd=Math.PI/180,cm=180/Math.PI;function Xl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(kn[o&255]+kn[o>>8&255]+kn[o>>16&255]+kn[o>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[i&63|128]+kn[i>>8&255]+"-"+kn[i>>16&255]+kn[i>>24&255]+kn[s&255]+kn[s>>8&255]+kn[s>>16&255]+kn[s>>24&255]).toLowerCase()}function Ce(o,e,i){return Math.max(e,Math.min(i,o))}function XE(o,e){return(o%e+e)%e}function kd(o,e,i){return(1-i)*o+i*e}function bl(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function si(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class ge{constructor(e=0,i=0){ge.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ce(this.x,e.x,i.x),this.y=Ce(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ce(this.x,e,i),this.y=Ce(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ce(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ce(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-e.x,h=this.y-e.y;return this.x=u*s-h*l+e.x,this.y=u*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class dr{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,u,h,d){let p=s[l+0],m=s[l+1],g=s[l+2],v=s[l+3];const y=u[h+0],S=u[h+1],E=u[h+2],b=u[h+3];if(d===0){e[i+0]=p,e[i+1]=m,e[i+2]=g,e[i+3]=v;return}if(d===1){e[i+0]=y,e[i+1]=S,e[i+2]=E,e[i+3]=b;return}if(v!==b||p!==y||m!==S||g!==E){let M=1-d;const _=p*y+m*S+g*E+v*b,U=_>=0?1:-1,N=1-_*_;if(N>Number.EPSILON){const B=Math.sqrt(N),z=Math.atan2(B,_*U);M=Math.sin(M*z)/B,d=Math.sin(d*z)/B}const C=d*U;if(p=p*M+y*C,m=m*M+S*C,g=g*M+E*C,v=v*M+b*C,M===1-d){const B=1/Math.sqrt(p*p+m*m+g*g+v*v);p*=B,m*=B,g*=B,v*=B}}e[i]=p,e[i+1]=m,e[i+2]=g,e[i+3]=v}static multiplyQuaternionsFlat(e,i,s,l,u,h){const d=s[l],p=s[l+1],m=s[l+2],g=s[l+3],v=u[h],y=u[h+1],S=u[h+2],E=u[h+3];return e[i]=d*E+g*v+p*S-m*y,e[i+1]=p*E+g*y+m*v-d*S,e[i+2]=m*E+g*S+d*y-p*v,e[i+3]=g*E-d*v-p*y-m*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,u=e._z,h=e._order,d=Math.cos,p=Math.sin,m=d(s/2),g=d(l/2),v=d(u/2),y=p(s/2),S=p(l/2),E=p(u/2);switch(h){case"XYZ":this._x=y*g*v+m*S*E,this._y=m*S*v-y*g*E,this._z=m*g*E+y*S*v,this._w=m*g*v-y*S*E;break;case"YXZ":this._x=y*g*v+m*S*E,this._y=m*S*v-y*g*E,this._z=m*g*E-y*S*v,this._w=m*g*v+y*S*E;break;case"ZXY":this._x=y*g*v-m*S*E,this._y=m*S*v+y*g*E,this._z=m*g*E+y*S*v,this._w=m*g*v-y*S*E;break;case"ZYX":this._x=y*g*v-m*S*E,this._y=m*S*v+y*g*E,this._z=m*g*E-y*S*v,this._w=m*g*v+y*S*E;break;case"YZX":this._x=y*g*v+m*S*E,this._y=m*S*v+y*g*E,this._z=m*g*E-y*S*v,this._w=m*g*v-y*S*E;break;case"XZY":this._x=y*g*v-m*S*E,this._y=m*S*v-y*g*E,this._z=m*g*E+y*S*v,this._w=m*g*v+y*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],u=i[8],h=i[1],d=i[5],p=i[9],m=i[2],g=i[6],v=i[10],y=s+d+v;if(y>0){const S=.5/Math.sqrt(y+1);this._w=.25/S,this._x=(g-p)*S,this._y=(u-m)*S,this._z=(h-l)*S}else if(s>d&&s>v){const S=2*Math.sqrt(1+s-d-v);this._w=(g-p)/S,this._x=.25*S,this._y=(l+h)/S,this._z=(u+m)/S}else if(d>v){const S=2*Math.sqrt(1+d-s-v);this._w=(u-m)/S,this._x=(l+h)/S,this._y=.25*S,this._z=(p+g)/S}else{const S=2*Math.sqrt(1+v-s-d);this._w=(h-l)/S,this._x=(u+m)/S,this._y=(p+g)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ce(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,u=e._z,h=e._w,d=i._x,p=i._y,m=i._z,g=i._w;return this._x=s*g+h*d+l*m-u*p,this._y=l*g+h*p+u*d-s*m,this._z=u*g+h*m+s*p-l*d,this._w=h*g-s*d-l*p-u*m,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,u=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+u*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=u,this;const p=1-d*d;if(p<=Number.EPSILON){const S=1-i;return this._w=S*h+i*this._w,this._x=S*s+i*this._x,this._y=S*l+i*this._y,this._z=S*u+i*this._z,this.normalize(),this}const m=Math.sqrt(p),g=Math.atan2(m,d),v=Math.sin((1-i)*g)/m,y=Math.sin(i*g)/m;return this._w=h*v+this._w*y,this._x=s*v+this._x*y,this._y=l*v+this._y*y,this._z=u*v+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(i),u*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class lt{constructor(e=0,i=0,s=0){lt.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(sx.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(sx.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=e.elements,h=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*h,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*h,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,u=e.x,h=e.y,d=e.z,p=e.w,m=2*(h*l-d*s),g=2*(d*i-u*l),v=2*(u*s-h*i);return this.x=i+p*m+h*v-d*g,this.y=s+p*g+d*m-u*v,this.z=l+p*v+u*g-h*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ce(this.x,e.x,i.x),this.y=Ce(this.y,e.y,i.y),this.z=Ce(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ce(this.x,e,i),this.y=Ce(this.y,e,i),this.z=Ce(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ce(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,u=e.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-u*d,this.y=u*h-s*p,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Xd.copy(this).projectOnVector(e),this.sub(Xd)}reflect(e){return this.sub(Xd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ce(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xd=new lt,sx=new dr;class _e{constructor(e,i,s,l,u,h,d,p,m){_e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,h,d,p,m)}set(e,i,s,l,u,h,d,p,m){const g=this.elements;return g[0]=e,g[1]=l,g[2]=d,g[3]=i,g[4]=u,g[5]=p,g[6]=s,g[7]=h,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,h=s[0],d=s[3],p=s[6],m=s[1],g=s[4],v=s[7],y=s[2],S=s[5],E=s[8],b=l[0],M=l[3],_=l[6],U=l[1],N=l[4],C=l[7],B=l[2],z=l[5],L=l[8];return u[0]=h*b+d*U+p*B,u[3]=h*M+d*N+p*z,u[6]=h*_+d*C+p*L,u[1]=m*b+g*U+v*B,u[4]=m*M+g*N+v*z,u[7]=m*_+g*C+v*L,u[2]=y*b+S*U+E*B,u[5]=y*M+S*N+E*z,u[8]=y*_+S*C+E*L,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],p=e[6],m=e[7],g=e[8];return i*h*g-i*d*m-s*u*g+s*d*p+l*u*m-l*h*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],p=e[6],m=e[7],g=e[8],v=g*h-d*m,y=d*p-g*u,S=m*u-h*p,E=i*v+s*y+l*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/E;return e[0]=v*b,e[1]=(l*m-g*s)*b,e[2]=(d*s-l*h)*b,e[3]=y*b,e[4]=(g*i-l*p)*b,e[5]=(l*u-d*i)*b,e[6]=S*b,e[7]=(s*p-m*i)*b,e[8]=(h*i-s*u)*b,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,u,h,d){const p=Math.cos(u),m=Math.sin(u);return this.set(s*p,s*m,-s*(p*h+m*d)+h+e,-l*m,l*p,-l*(-m*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(qd.makeScale(e,i)),this}rotate(e){return this.premultiply(qd.makeRotation(-e)),this}translate(e,i){return this.premultiply(qd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const qd=new _e;function My(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Ku(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function qE(){const o=Ku("canvas");return o.style.display="block",o}const rx={};function Vl(o){o in rx||(rx[o]=!0,console.warn(o))}function YE(o,e,i){return new Promise(function(s,l){function u(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}const ox=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lx=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function WE(){const o={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(l,u,h){return this.enabled===!1||u===h||!u||!h||(this.spaces[u].transfer===je&&(l.r=Fa(l.r),l.g=Fa(l.g),l.b=Fa(l.b)),this.spaces[u].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===je&&(l.r=bo(l.r),l.g=bo(l.g),l.b=bo(l.b))),l},workingToColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},colorSpaceToWorking:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===ua?ju:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,h){return l.copy(this.spaces[u].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,u){return Vl("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,u)},toWorkingColorSpace:function(l,u){return Vl("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,u)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[hr]:{primaries:e,whitePoint:s,transfer:ju,toXYZ:ox,fromXYZ:lx,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Li},outputColorSpaceConfig:{drawingBufferColorSpace:Li}},[Li]:{primaries:e,whitePoint:s,transfer:je,toXYZ:ox,fromXYZ:lx,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Li}}}),o}const ze=WE();function Fa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function bo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let ro;class jE{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{ro===void 0&&(ro=Ku("canvas")),ro.width=e.width,ro.height=e.height;const l=ro.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=ro}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Ku("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),u=l.data;for(let h=0;h<u.length;h++)u[h]=Fa(u[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Fa(i[s]/255)*255):i[s]=Fa(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ZE=0;class Sm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ZE++}),this.uuid=Xl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?u.push(Yd(l[h].image)):u.push(Yd(l[h]))}else u=Yd(l);s.url=u}return i||(e.images[this.uuid]=s),s}}function Yd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?jE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let KE=0;const Wd=new lt;class Fn extends Do{constructor(e=Fn.DEFAULT_IMAGE,i=Fn.DEFAULT_MAPPING,s=cr,l=cr,u=xi,h=fa,d=Pi,p=Ha,m=Fn.DEFAULT_ANISOTROPY,g=ua){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:KE++}),this.uuid=Xl(),this.name="",this.source=new Sm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wd).x}get height(){return this.source.getSize(Wd).y}get depth(){return this.source.getSize(Wd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hy)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yu:e.x=e.x-Math.floor(e.x);break;case cr:e.x=e.x<0?0:1;break;case Wu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yu:e.y=e.y-Math.floor(e.y);break;case cr:e.y=e.y<0?0:1;break;case Wu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=hy;Fn.DEFAULT_ANISOTROPY=1;class be{constructor(e=0,i=0,s=0,l=1){be.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*u,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*u,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*u,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,u;const p=e.elements,m=p[0],g=p[4],v=p[8],y=p[1],S=p[5],E=p[9],b=p[2],M=p[6],_=p[10];if(Math.abs(g-y)<.01&&Math.abs(v-b)<.01&&Math.abs(E-M)<.01){if(Math.abs(g+y)<.1&&Math.abs(v+b)<.1&&Math.abs(E+M)<.1&&Math.abs(m+S+_-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const N=(m+1)/2,C=(S+1)/2,B=(_+1)/2,z=(g+y)/4,L=(v+b)/4,I=(E+M)/4;return N>C&&N>B?N<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(N),l=z/s,u=L/s):C>B?C<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(C),s=z/l,u=I/l):B<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(B),s=L/u,l=I/u),this.set(s,l,u,i),this}let U=Math.sqrt((M-E)*(M-E)+(v-b)*(v-b)+(y-g)*(y-g));return Math.abs(U)<.001&&(U=1),this.x=(M-E)/U,this.y=(v-b)/U,this.z=(y-g)/U,this.w=Math.acos((m+S+_-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ce(this.x,e.x,i.x),this.y=Ce(this.y,e.y,i.y),this.z=Ce(this.z,e.z,i.z),this.w=Ce(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ce(this.x,e,i),this.y=Ce(this.y,e,i),this.z=Ce(this.z,e,i),this.w=Ce(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ce(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class QE extends Do{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new be(0,0,e,i),this.scissorTest=!1,this.viewport=new be(0,0,e,i);const l={width:e,height:i,depth:s.depth},u=new Fn(l);this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=u.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(e={}){const i={minFilter:xi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isArrayTexture=this.textures[l].image.depth>1;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Sm(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pr extends QE{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class Ey extends Fn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=yi,this.minFilter=yi,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class JE extends Fn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=yi,this.minFilter=yi,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ql{constructor(e=new lt(1/0,1/0,1/0),i=new lt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Xi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Xi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Xi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=u.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Xi):Xi.fromBufferAttribute(u,h),Xi.applyMatrix4(e.matrixWorld),this.expandByPoint(Xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_u.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),_u.copy(s.boundingBox)),_u.applyMatrix4(e.matrixWorld),this.union(_u)}const l=e.children;for(let u=0,h=l.length;u<h;u++)this.expandByObject(l[u],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xi),Xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Al),xu.subVectors(this.max,Al),oo.subVectors(e.a,Al),lo.subVectors(e.b,Al),co.subVectors(e.c,Al),gs.subVectors(lo,oo),_s.subVectors(co,lo),$s.subVectors(oo,co);let i=[0,-gs.z,gs.y,0,-_s.z,_s.y,0,-$s.z,$s.y,gs.z,0,-gs.x,_s.z,0,-_s.x,$s.z,0,-$s.x,-gs.y,gs.x,0,-_s.y,_s.x,0,-$s.y,$s.x,0];return!jd(i,oo,lo,co,xu)||(i=[1,0,0,0,1,0,0,0,1],!jd(i,oo,lo,co,xu))?!1:(yu.crossVectors(gs,_s),i=[yu.x,yu.y,yu.z],jd(i,oo,lo,co,xu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Na[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Na[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Na[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Na[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Na[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Na[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Na[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Na[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Na),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Na=[new lt,new lt,new lt,new lt,new lt,new lt,new lt,new lt],Xi=new lt,_u=new ql,oo=new lt,lo=new lt,co=new lt,gs=new lt,_s=new lt,$s=new lt,Al=new lt,xu=new lt,yu=new lt,tr=new lt;function jd(o,e,i,s,l){for(let u=0,h=o.length-3;u<=h;u+=3){tr.fromArray(o,u);const d=l.x*Math.abs(tr.x)+l.y*Math.abs(tr.y)+l.z*Math.abs(tr.z),p=e.dot(tr),m=i.dot(tr),g=s.dot(tr);if(Math.max(-Math.max(p,m,g),Math.min(p,m,g))>d)return!1}return!0}const $E=new ql,wl=new lt,Zd=new lt;class Mm{constructor(e=new lt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):$E.setFromPoints(e).getCenter(s);let l=0;for(let u=0,h=e.length;u<h;u++)l=Math.max(l,s.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wl.subVectors(e,this.center);const i=wl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(wl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wl.copy(e.center).add(Zd)),this.expandByPoint(wl.copy(e.center).sub(Zd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Ua=new lt,Kd=new lt,Su=new lt,xs=new lt,Qd=new lt,Mu=new lt,Jd=new lt;class tT{constructor(e=new lt,i=new lt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ua)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Ua.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Ua.copy(this.origin).addScaledVector(this.direction,i),Ua.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Kd.copy(e).add(i).multiplyScalar(.5),Su.copy(i).sub(e).normalize(),xs.copy(this.origin).sub(Kd);const u=e.distanceTo(i)*.5,h=-this.direction.dot(Su),d=xs.dot(this.direction),p=-xs.dot(Su),m=xs.lengthSq(),g=Math.abs(1-h*h);let v,y,S,E;if(g>0)if(v=h*p-d,y=h*d-p,E=u*g,v>=0)if(y>=-E)if(y<=E){const b=1/g;v*=b,y*=b,S=v*(v+h*y+2*d)+y*(h*v+y+2*p)+m}else y=u,v=Math.max(0,-(h*y+d)),S=-v*v+y*(y+2*p)+m;else y=-u,v=Math.max(0,-(h*y+d)),S=-v*v+y*(y+2*p)+m;else y<=-E?(v=Math.max(0,-(-h*u+d)),y=v>0?-u:Math.min(Math.max(-u,-p),u),S=-v*v+y*(y+2*p)+m):y<=E?(v=0,y=Math.min(Math.max(-u,-p),u),S=y*(y+2*p)+m):(v=Math.max(0,-(h*u+d)),y=v>0?u:Math.min(Math.max(-u,-p),u),S=-v*v+y*(y+2*p)+m);else y=h>0?-u:u,v=Math.max(0,-(h*y+d)),S=-v*v+y*(y+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,v),l&&l.copy(Kd).addScaledVector(Su,y),S}intersectSphere(e,i){Ua.subVectors(e.center,this.origin);const s=Ua.dot(this.direction),l=Ua.dot(Ua)-s*s,u=e.radius*e.radius;if(l>u)return null;const h=Math.sqrt(u-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,u,h,d,p;const m=1/this.direction.x,g=1/this.direction.y,v=1/this.direction.z,y=this.origin;return m>=0?(s=(e.min.x-y.x)*m,l=(e.max.x-y.x)*m):(s=(e.max.x-y.x)*m,l=(e.min.x-y.x)*m),g>=0?(u=(e.min.y-y.y)*g,h=(e.max.y-y.y)*g):(u=(e.max.y-y.y)*g,h=(e.min.y-y.y)*g),s>h||u>l||((u>s||isNaN(s))&&(s=u),(h<l||isNaN(l))&&(l=h),v>=0?(d=(e.min.z-y.z)*v,p=(e.max.z-y.z)*v):(d=(e.max.z-y.z)*v,p=(e.min.z-y.z)*v),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,Ua)!==null}intersectTriangle(e,i,s,l,u){Qd.subVectors(i,e),Mu.subVectors(s,e),Jd.crossVectors(Qd,Mu);let h=this.direction.dot(Jd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;xs.subVectors(this.origin,e);const p=d*this.direction.dot(Mu.crossVectors(xs,Mu));if(p<0)return null;const m=d*this.direction.dot(Qd.cross(xs));if(m<0||p+m>h)return null;const g=-d*xs.dot(Jd);return g<0?null:this.at(g/h,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class An{constructor(e,i,s,l,u,h,d,p,m,g,v,y,S,E,b,M){An.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,h,d,p,m,g,v,y,S,E,b,M)}set(e,i,s,l,u,h,d,p,m,g,v,y,S,E,b,M){const _=this.elements;return _[0]=e,_[4]=i,_[8]=s,_[12]=l,_[1]=u,_[5]=h,_[9]=d,_[13]=p,_[2]=m,_[6]=g,_[10]=v,_[14]=y,_[3]=S,_[7]=E,_[11]=b,_[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new An().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/uo.setFromMatrixColumn(e,0).length(),u=1/uo.setFromMatrixColumn(e,1).length(),h=1/uo.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,u=e.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),m=Math.sin(l),g=Math.cos(u),v=Math.sin(u);if(e.order==="XYZ"){const y=h*g,S=h*v,E=d*g,b=d*v;i[0]=p*g,i[4]=-p*v,i[8]=m,i[1]=S+E*m,i[5]=y-b*m,i[9]=-d*p,i[2]=b-y*m,i[6]=E+S*m,i[10]=h*p}else if(e.order==="YXZ"){const y=p*g,S=p*v,E=m*g,b=m*v;i[0]=y+b*d,i[4]=E*d-S,i[8]=h*m,i[1]=h*v,i[5]=h*g,i[9]=-d,i[2]=S*d-E,i[6]=b+y*d,i[10]=h*p}else if(e.order==="ZXY"){const y=p*g,S=p*v,E=m*g,b=m*v;i[0]=y-b*d,i[4]=-h*v,i[8]=E+S*d,i[1]=S+E*d,i[5]=h*g,i[9]=b-y*d,i[2]=-h*m,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const y=h*g,S=h*v,E=d*g,b=d*v;i[0]=p*g,i[4]=E*m-S,i[8]=y*m+b,i[1]=p*v,i[5]=b*m+y,i[9]=S*m-E,i[2]=-m,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const y=h*p,S=h*m,E=d*p,b=d*m;i[0]=p*g,i[4]=b-y*v,i[8]=E*v+S,i[1]=v,i[5]=h*g,i[9]=-d*g,i[2]=-m*g,i[6]=S*v+E,i[10]=y-b*v}else if(e.order==="XZY"){const y=h*p,S=h*m,E=d*p,b=d*m;i[0]=p*g,i[4]=-v,i[8]=m*g,i[1]=y*v+b,i[5]=h*g,i[9]=S*v-E,i[2]=E*v-S,i[6]=d*g,i[10]=b*v+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(eT,e,nT)}lookAt(e,i,s){const l=this.elements;return vi.subVectors(e,i),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),ys.crossVectors(s,vi),ys.lengthSq()===0&&(Math.abs(s.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),ys.crossVectors(s,vi)),ys.normalize(),Eu.crossVectors(vi,ys),l[0]=ys.x,l[4]=Eu.x,l[8]=vi.x,l[1]=ys.y,l[5]=Eu.y,l[9]=vi.y,l[2]=ys.z,l[6]=Eu.z,l[10]=vi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,h=s[0],d=s[4],p=s[8],m=s[12],g=s[1],v=s[5],y=s[9],S=s[13],E=s[2],b=s[6],M=s[10],_=s[14],U=s[3],N=s[7],C=s[11],B=s[15],z=l[0],L=l[4],I=l[8],D=l[12],w=l[1],F=l[5],W=l[9],$=l[13],ut=l[2],ct=l[6],q=l[10],st=l[14],k=l[3],vt=l[7],yt=l[11],Ht=l[15];return u[0]=h*z+d*w+p*ut+m*k,u[4]=h*L+d*F+p*ct+m*vt,u[8]=h*I+d*W+p*q+m*yt,u[12]=h*D+d*$+p*st+m*Ht,u[1]=g*z+v*w+y*ut+S*k,u[5]=g*L+v*F+y*ct+S*vt,u[9]=g*I+v*W+y*q+S*yt,u[13]=g*D+v*$+y*st+S*Ht,u[2]=E*z+b*w+M*ut+_*k,u[6]=E*L+b*F+M*ct+_*vt,u[10]=E*I+b*W+M*q+_*yt,u[14]=E*D+b*$+M*st+_*Ht,u[3]=U*z+N*w+C*ut+B*k,u[7]=U*L+N*F+C*ct+B*vt,u[11]=U*I+N*W+C*q+B*yt,u[15]=U*D+N*$+C*st+B*Ht,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[12],h=e[1],d=e[5],p=e[9],m=e[13],g=e[2],v=e[6],y=e[10],S=e[14],E=e[3],b=e[7],M=e[11],_=e[15];return E*(+u*p*v-l*m*v-u*d*y+s*m*y+l*d*S-s*p*S)+b*(+i*p*S-i*m*y+u*h*y-l*h*S+l*m*g-u*p*g)+M*(+i*m*v-i*d*S-u*h*v+s*h*S+u*d*g-s*m*g)+_*(-l*d*g-i*p*v+i*d*y+l*h*v-s*h*y+s*p*g)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],p=e[6],m=e[7],g=e[8],v=e[9],y=e[10],S=e[11],E=e[12],b=e[13],M=e[14],_=e[15],U=v*M*m-b*y*m+b*p*S-d*M*S-v*p*_+d*y*_,N=E*y*m-g*M*m-E*p*S+h*M*S+g*p*_-h*y*_,C=g*b*m-E*v*m+E*d*S-h*b*S-g*d*_+h*v*_,B=E*v*p-g*b*p-E*d*y+h*b*y+g*d*M-h*v*M,z=i*U+s*N+l*C+u*B;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/z;return e[0]=U*L,e[1]=(b*y*u-v*M*u-b*l*S+s*M*S+v*l*_-s*y*_)*L,e[2]=(d*M*u-b*p*u+b*l*m-s*M*m-d*l*_+s*p*_)*L,e[3]=(v*p*u-d*y*u-v*l*m+s*y*m+d*l*S-s*p*S)*L,e[4]=N*L,e[5]=(g*M*u-E*y*u+E*l*S-i*M*S-g*l*_+i*y*_)*L,e[6]=(E*p*u-h*M*u-E*l*m+i*M*m+h*l*_-i*p*_)*L,e[7]=(h*y*u-g*p*u+g*l*m-i*y*m-h*l*S+i*p*S)*L,e[8]=C*L,e[9]=(E*v*u-g*b*u-E*s*S+i*b*S+g*s*_-i*v*_)*L,e[10]=(h*b*u-E*d*u+E*s*m-i*b*m-h*s*_+i*d*_)*L,e[11]=(g*d*u-h*v*u-g*s*m+i*v*m+h*s*S-i*d*S)*L,e[12]=B*L,e[13]=(g*b*l-E*v*l+E*s*y-i*b*y-g*s*M+i*v*M)*L,e[14]=(E*d*l-h*b*l-E*s*p+i*b*p+h*s*M-i*d*M)*L,e[15]=(h*v*l-g*d*l+g*s*p-i*v*p-h*s*y+i*d*y)*L,this}scale(e){const i=this.elements,s=e.x,l=e.y,u=e.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,h=e.x,d=e.y,p=e.z,m=u*h,g=u*d;return this.set(m*h+s,m*d-l*p,m*p+l*d,0,m*d+l*p,g*d+s,g*p-l*h,0,m*p-l*d,g*p+l*h,u*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,u,h){return this.set(1,s,u,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,u=i._x,h=i._y,d=i._z,p=i._w,m=u+u,g=h+h,v=d+d,y=u*m,S=u*g,E=u*v,b=h*g,M=h*v,_=d*v,U=p*m,N=p*g,C=p*v,B=s.x,z=s.y,L=s.z;return l[0]=(1-(b+_))*B,l[1]=(S+C)*B,l[2]=(E-N)*B,l[3]=0,l[4]=(S-C)*z,l[5]=(1-(y+_))*z,l[6]=(M+U)*z,l[7]=0,l[8]=(E+N)*L,l[9]=(M-U)*L,l[10]=(1-(y+b))*L,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let u=uo.set(l[0],l[1],l[2]).length();const h=uo.set(l[4],l[5],l[6]).length(),d=uo.set(l[8],l[9],l[10]).length();this.determinant()<0&&(u=-u),e.x=l[12],e.y=l[13],e.z=l[14],qi.copy(this);const m=1/u,g=1/h,v=1/d;return qi.elements[0]*=m,qi.elements[1]*=m,qi.elements[2]*=m,qi.elements[4]*=g,qi.elements[5]*=g,qi.elements[6]*=g,qi.elements[8]*=v,qi.elements[9]*=v,qi.elements[10]*=v,i.setFromRotationMatrix(qi),s.x=u,s.y=h,s.z=d,this}makePerspective(e,i,s,l,u,h,d=ha,p=!1){const m=this.elements,g=2*u/(i-e),v=2*u/(s-l),y=(i+e)/(i-e),S=(s+l)/(s-l);let E,b;if(p)E=u/(h-u),b=h*u/(h-u);else if(d===ha)E=-(h+u)/(h-u),b=-2*h*u/(h-u);else if(d===Zu)E=-h/(h-u),b=-h*u/(h-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=g,m[4]=0,m[8]=y,m[12]=0,m[1]=0,m[5]=v,m[9]=S,m[13]=0,m[2]=0,m[6]=0,m[10]=E,m[14]=b,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,s,l,u,h,d=ha,p=!1){const m=this.elements,g=2/(i-e),v=2/(s-l),y=-(i+e)/(i-e),S=-(s+l)/(s-l);let E,b;if(p)E=1/(h-u),b=h/(h-u);else if(d===ha)E=-2/(h-u),b=-(h+u)/(h-u);else if(d===Zu)E=-1/(h-u),b=-u/(h-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=g,m[4]=0,m[8]=0,m[12]=y,m[1]=0,m[5]=v,m[9]=0,m[13]=S,m[2]=0,m[6]=0,m[10]=E,m[14]=b,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const uo=new lt,qi=new An,eT=new lt(0,0,0),nT=new lt(1,1,1),ys=new lt,Eu=new lt,vi=new lt,cx=new An,ux=new dr;class Va{constructor(e=0,i=0,s=0,l=Va.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,u=l[0],h=l[4],d=l[8],p=l[1],m=l[5],g=l[9],v=l[2],y=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(Ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,S),this._z=Math.atan2(-h,u)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-v,u),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-v,S),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-Ce(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(y,S),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(Ce(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-v,u)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(d,u)):(this._x=Math.atan2(-g,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return cx.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cx,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return ux.setFromEuler(this),this.setFromQuaternion(ux,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Va.DEFAULT_ORDER="XYZ";class Ty{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let iT=0;const fx=new lt,fo=new dr,La=new An,Tu=new lt,Rl=new lt,aT=new lt,sT=new dr,hx=new lt(1,0,0),dx=new lt(0,1,0),px=new lt(0,0,1),mx={type:"added"},rT={type:"removed"},ho={type:"childadded",child:null},$d={type:"childremoved",child:null};class Si extends Do{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:iT++}),this.uuid=Xl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Si.DEFAULT_UP.clone();const e=new lt,i=new Va,s=new dr,l=new lt(1,1,1);function u(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new An},normalMatrix:{value:new _e}}),this.matrix=new An,this.matrixWorld=new An,this.matrixAutoUpdate=Si.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ty,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return fo.setFromAxisAngle(e,i),this.quaternion.multiply(fo),this}rotateOnWorldAxis(e,i){return fo.setFromAxisAngle(e,i),this.quaternion.premultiply(fo),this}rotateX(e){return this.rotateOnAxis(hx,e)}rotateY(e){return this.rotateOnAxis(dx,e)}rotateZ(e){return this.rotateOnAxis(px,e)}translateOnAxis(e,i){return fx.copy(e).applyQuaternion(this.quaternion),this.position.add(fx.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(hx,e)}translateY(e){return this.translateOnAxis(dx,e)}translateZ(e){return this.translateOnAxis(px,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(La.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?Tu.copy(e):Tu.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Rl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?La.lookAt(Rl,Tu,this.up):La.lookAt(Tu,Rl,this.up),this.quaternion.setFromRotationMatrix(La),l&&(La.extractRotation(l.matrixWorld),fo.setFromRotationMatrix(La),this.quaternion.premultiply(fo.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mx),ho.child=e,this.dispatchEvent(ho),ho.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(rT),$d.child=e,this.dispatchEvent($d),$d.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),La.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),La.multiply(e.parent.matrixWorld)),e.applyMatrix4(La),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mx),ho.child=e,this.dispatchEvent(ho),ho.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rl,e,aT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rl,sT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function u(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,g=p.length;m<g;m++){const v=p[m];u(e.shapes,v)}else u(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(u(e.materials,this.material[p]));l.material=d}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(u(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),m=h(e.textures),g=h(e.images),v=h(e.shapes),y=h(e.skeletons),S=h(e.animations),E=h(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),g.length>0&&(s.images=g),v.length>0&&(s.shapes=v),y.length>0&&(s.skeletons=y),S.length>0&&(s.animations=S),E.length>0&&(s.nodes=E)}return s.object=l,s;function h(d){const p=[];for(const m in d){const g=d[m];delete g.metadata,p.push(g)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}Si.DEFAULT_UP=new lt(0,1,0);Si.DEFAULT_MATRIX_AUTO_UPDATE=!0;Si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Yi=new lt,Oa=new lt,tp=new lt,za=new lt,po=new lt,mo=new lt,vx=new lt,ep=new lt,np=new lt,ip=new lt,ap=new be,sp=new be,rp=new be;class Zi{constructor(e=new lt,i=new lt,s=new lt){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Yi.subVectors(e,i),l.cross(Yi);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,i,s,l,u){Yi.subVectors(l,i),Oa.subVectors(s,i),tp.subVectors(e,i);const h=Yi.dot(Yi),d=Yi.dot(Oa),p=Yi.dot(tp),m=Oa.dot(Oa),g=Oa.dot(tp),v=h*m-d*d;if(v===0)return u.set(0,0,0),null;const y=1/v,S=(m*p-d*g)*y,E=(h*g-d*p)*y;return u.set(1-S-E,E,S)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,za)===null?!1:za.x>=0&&za.y>=0&&za.x+za.y<=1}static getInterpolation(e,i,s,l,u,h,d,p){return this.getBarycoord(e,i,s,l,za)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,za.x),p.addScaledVector(h,za.y),p.addScaledVector(d,za.z),p)}static getInterpolatedAttribute(e,i,s,l,u,h){return ap.setScalar(0),sp.setScalar(0),rp.setScalar(0),ap.fromBufferAttribute(e,i),sp.fromBufferAttribute(e,s),rp.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(ap,u.x),h.addScaledVector(sp,u.y),h.addScaledVector(rp,u.z),h}static isFrontFacing(e,i,s,l){return Yi.subVectors(s,i),Oa.subVectors(e,i),Yi.cross(Oa).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yi.subVectors(this.c,this.b),Oa.subVectors(this.a,this.b),Yi.cross(Oa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Zi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Zi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,u){return Zi.getInterpolation(e,this.a,this.b,this.c,i,s,l,u)}containsPoint(e){return Zi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Zi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,u=this.c;let h,d;po.subVectors(l,s),mo.subVectors(u,s),ep.subVectors(e,s);const p=po.dot(ep),m=mo.dot(ep);if(p<=0&&m<=0)return i.copy(s);np.subVectors(e,l);const g=po.dot(np),v=mo.dot(np);if(g>=0&&v<=g)return i.copy(l);const y=p*v-g*m;if(y<=0&&p>=0&&g<=0)return h=p/(p-g),i.copy(s).addScaledVector(po,h);ip.subVectors(e,u);const S=po.dot(ip),E=mo.dot(ip);if(E>=0&&S<=E)return i.copy(u);const b=S*m-p*E;if(b<=0&&m>=0&&E<=0)return d=m/(m-E),i.copy(s).addScaledVector(mo,d);const M=g*E-S*v;if(M<=0&&v-g>=0&&S-E>=0)return vx.subVectors(u,l),d=(v-g)/(v-g+(S-E)),i.copy(l).addScaledVector(vx,d);const _=1/(M+b+y);return h=b*_,d=y*_,i.copy(s).addScaledVector(po,h).addScaledVector(mo,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const by={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},bu={h:0,s:0,l:0};function op(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Ze{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Li){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ze.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=ze.workingColorSpace){return this.r=e,this.g=i,this.b=s,ze.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=ze.workingColorSpace){if(e=XE(e,1),i=Ce(i,0,1),s=Ce(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,h=2*s-u;this.r=op(h,u,e+1/3),this.g=op(h,u,e),this.b=op(h,u,e-1/3)}return ze.colorSpaceToWorking(this,l),this}setStyle(e,i=Li){function s(u){u!==void 0&&parseFloat(u)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,i);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],h=u.length;if(h===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(u,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Li){const s=by[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fa(e.r),this.g=Fa(e.g),this.b=Fa(e.b),this}copyLinearToSRGB(e){return this.r=bo(e.r),this.g=bo(e.g),this.b=bo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Li){return ze.workingToColorSpace(Xn.copy(this),e),Math.round(Ce(Xn.r*255,0,255))*65536+Math.round(Ce(Xn.g*255,0,255))*256+Math.round(Ce(Xn.b*255,0,255))}getHexString(e=Li){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=ze.workingColorSpace){ze.workingToColorSpace(Xn.copy(this),i);const s=Xn.r,l=Xn.g,u=Xn.b,h=Math.max(s,l,u),d=Math.min(s,l,u);let p,m;const g=(d+h)/2;if(d===h)p=0,m=0;else{const v=h-d;switch(m=g<=.5?v/(h+d):v/(2-h-d),h){case s:p=(l-u)/v+(l<u?6:0);break;case l:p=(u-s)/v+2;break;case u:p=(s-l)/v+4;break}p/=6}return e.h=p,e.s=m,e.l=g,e}getRGB(e,i=ze.workingColorSpace){return ze.workingToColorSpace(Xn.copy(this),i),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=Li){ze.workingToColorSpace(Xn.copy(this),e);const i=Xn.r,s=Xn.g,l=Xn.b;return e!==Li?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(Ss),this.setHSL(Ss.h+e,Ss.s+i,Ss.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(Ss),e.getHSL(bu);const s=kd(Ss.h,bu.h,i),l=kd(Ss.s,bu.s,i),u=kd(Ss.l,bu.l,i);return this.setHSL(s,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,u=e.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xn=new Ze;Ze.NAMES=by;let oT=0;class Ju extends Do{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:oT++}),this.uuid=Xl(),this.name="",this.type="Material",this.blending=To,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bp,this.blendDst=Pl,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=so,this.stencilZFail=so,this.stencilZPass=so,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==To&&(s.blending=this.blending),this.side!==ws&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==bp&&(s.blendSrc=this.blendSrc),this.blendDst!==Pl&&(s.blendDst=this.blendDst),this.blendEquation!==Es&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Ao&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nx&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==so&&(s.stencilFail=this.stencilFail),this.stencilZFail!==so&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==so&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const h=[];for(const d in u){const p=u[d];delete p.metadata,h.push(p)}return h}if(i){const u=l(e.textures),h=l(e.images);u.length>0&&(s.textures=u),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ay extends Ju{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Va,this.combine=fy,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Sn=new lt,Au=new ge;let lT=0;class Ki{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=ix,this.updateRanges=[],this.gpuType=Ba,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Au.fromBufferAttribute(this,i),Au.applyMatrix3(e),this.setXY(i,Au.x,Au.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)Sn.fromBufferAttribute(this,i),Sn.applyMatrix3(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)Sn.fromBufferAttribute(this,i),Sn.applyMatrix4(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)Sn.fromBufferAttribute(this,i),Sn.applyNormalMatrix(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)Sn.fromBufferAttribute(this,i),Sn.transformDirection(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=bl(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=si(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=bl(i,this.array)),i}setX(e,i){return this.normalized&&(i=si(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=bl(i,this.array)),i}setY(e,i){return this.normalized&&(i=si(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=bl(i,this.array)),i}setZ(e,i){return this.normalized&&(i=si(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=bl(i,this.array)),i}setW(e,i){return this.normalized&&(i=si(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=si(i,this.array),s=si(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=si(i,this.array),s=si(s,this.array),l=si(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,u){return e*=this.itemSize,this.normalized&&(i=si(i,this.array),s=si(s,this.array),l=si(l,this.array),u=si(u,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ix&&(e.usage=this.usage),e}}class wy extends Ki{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class Ry extends Ki{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class Bi extends Ki{constructor(e,i,s){super(new Float32Array(e),i,s)}}let cT=0;const Ui=new An,lp=new Si,vo=new lt,gi=new ql,Cl=new ql,Un=new lt;class da extends Do{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cT++}),this.uuid=Xl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(My(e)?Ry:wy)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new _e().getNormalMatrix(e);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ui.makeRotationFromQuaternion(e),this.applyMatrix4(Ui),this}rotateX(e){return Ui.makeRotationX(e),this.applyMatrix4(Ui),this}rotateY(e){return Ui.makeRotationY(e),this.applyMatrix4(Ui),this}rotateZ(e){return Ui.makeRotationZ(e),this.applyMatrix4(Ui),this}translate(e,i,s){return Ui.makeTranslation(e,i,s),this.applyMatrix4(Ui),this}scale(e,i,s){return Ui.makeScale(e,i,s),this.applyMatrix4(Ui),this}lookAt(e){return lp.lookAt(e),lp.updateMatrix(),this.applyMatrix4(lp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vo).negate(),this.translate(vo.x,vo.y,vo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Bi(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const u=e[l];i.setXYZ(l,u.x,u.y,u.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ql);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new lt(-1/0,-1/0,-1/0),new lt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];gi.setFromBufferAttribute(u),this.morphTargetsRelative?(Un.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(Un),Un.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(Un)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mm);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new lt,1/0);return}if(e){const s=this.boundingSphere.center;if(gi.setFromBufferAttribute(e),i)for(let u=0,h=i.length;u<h;u++){const d=i[u];Cl.setFromBufferAttribute(d),this.morphTargetsRelative?(Un.addVectors(gi.min,Cl.min),gi.expandByPoint(Un),Un.addVectors(gi.max,Cl.max),gi.expandByPoint(Un)):(gi.expandByPoint(Cl.min),gi.expandByPoint(Cl.max))}gi.getCenter(s);let l=0;for(let u=0,h=e.count;u<h;u++)Un.fromBufferAttribute(e,u),l=Math.max(l,s.distanceToSquared(Un));if(i)for(let u=0,h=i.length;u<h;u++){const d=i[u],p=this.morphTargetsRelative;for(let m=0,g=d.count;m<g;m++)Un.fromBufferAttribute(d,m),p&&(vo.fromBufferAttribute(e,m),Un.add(vo)),l=Math.max(l,s.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ki(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let I=0;I<s.count;I++)d[I]=new lt,p[I]=new lt;const m=new lt,g=new lt,v=new lt,y=new ge,S=new ge,E=new ge,b=new lt,M=new lt;function _(I,D,w){m.fromBufferAttribute(s,I),g.fromBufferAttribute(s,D),v.fromBufferAttribute(s,w),y.fromBufferAttribute(u,I),S.fromBufferAttribute(u,D),E.fromBufferAttribute(u,w),g.sub(m),v.sub(m),S.sub(y),E.sub(y);const F=1/(S.x*E.y-E.x*S.y);isFinite(F)&&(b.copy(g).multiplyScalar(E.y).addScaledVector(v,-S.y).multiplyScalar(F),M.copy(v).multiplyScalar(S.x).addScaledVector(g,-E.x).multiplyScalar(F),d[I].add(b),d[D].add(b),d[w].add(b),p[I].add(M),p[D].add(M),p[w].add(M))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let I=0,D=U.length;I<D;++I){const w=U[I],F=w.start,W=w.count;for(let $=F,ut=F+W;$<ut;$+=3)_(e.getX($+0),e.getX($+1),e.getX($+2))}const N=new lt,C=new lt,B=new lt,z=new lt;function L(I){B.fromBufferAttribute(l,I),z.copy(B);const D=d[I];N.copy(D),N.sub(B.multiplyScalar(B.dot(D))).normalize(),C.crossVectors(z,D);const F=C.dot(p[I])<0?-1:1;h.setXYZW(I,N.x,N.y,N.z,F)}for(let I=0,D=U.length;I<D;++I){const w=U[I],F=w.start,W=w.count;for(let $=F,ut=F+W;$<ut;$+=3)L(e.getX($+0)),L(e.getX($+1)),L(e.getX($+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Ki(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let y=0,S=s.count;y<S;y++)s.setXYZ(y,0,0,0);const l=new lt,u=new lt,h=new lt,d=new lt,p=new lt,m=new lt,g=new lt,v=new lt;if(e)for(let y=0,S=e.count;y<S;y+=3){const E=e.getX(y+0),b=e.getX(y+1),M=e.getX(y+2);l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,b),h.fromBufferAttribute(i,M),g.subVectors(h,u),v.subVectors(l,u),g.cross(v),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,b),m.fromBufferAttribute(s,M),d.add(g),p.add(g),m.add(g),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(b,p.x,p.y,p.z),s.setXYZ(M,m.x,m.y,m.z)}else for(let y=0,S=i.count;y<S;y+=3)l.fromBufferAttribute(i,y+0),u.fromBufferAttribute(i,y+1),h.fromBufferAttribute(i,y+2),g.subVectors(h,u),v.subVectors(l,u),g.cross(v),s.setXYZ(y+0,g.x,g.y,g.z),s.setXYZ(y+1,g.x,g.y,g.z),s.setXYZ(y+2,g.x,g.y,g.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Un.fromBufferAttribute(e,i),Un.normalize(),e.setXYZ(i,Un.x,Un.y,Un.z)}toNonIndexed(){function e(d,p){const m=d.array,g=d.itemSize,v=d.normalized,y=new m.constructor(p.length*g);let S=0,E=0;for(let b=0,M=p.length;b<M;b++){d.isInterleavedBufferAttribute?S=p[b]*d.data.stride+d.offset:S=p[b]*g;for(let _=0;_<g;_++)y[E++]=m[S++]}return new Ki(y,g,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new da,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],m=e(p,s);i.setAttribute(d,m)}const u=this.morphAttributes;for(const d in u){const p=[],m=u[d];for(let g=0,v=m.length;g<v;g++){const y=m[g],S=e(y,s);p.push(S)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];e.data.attributes[p]=m.toJSON(e.data)}const l={};let u=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],g=[];for(let v=0,y=m.length;v<y;v++){const S=m[v];g.push(S.toJSON(e.data))}g.length>0&&(l[p]=g,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const m in l){const g=l[m];this.setAttribute(m,g.clone(i))}const u=e.morphAttributes;for(const m in u){const g=[],v=u[m];for(let y=0,S=v.length;y<S;y++)g.push(v[y].clone(i));this.morphAttributes[m]=g}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let m=0,g=h.length;m<g;m++){const v=h[m];this.addGroup(v.start,v.count,v.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gx=new An,er=new tT,wu=new Mm,_x=new lt,Ru=new lt,Cu=new lt,Du=new lt,cp=new lt,Nu=new lt,xx=new lt,Uu=new lt;class nn extends Si{constructor(e=new da,i=new Ay){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,u=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(u&&d){Nu.set(0,0,0);for(let p=0,m=u.length;p<m;p++){const g=d[p],v=u[p];g!==0&&(cp.fromBufferAttribute(v,e),h?Nu.addScaledVector(cp,g):Nu.addScaledVector(cp.sub(i),g))}i.add(Nu)}return i}raycast(e,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),wu.copy(s.boundingSphere),wu.applyMatrix4(u),er.copy(e.ray).recast(e.near),!(wu.containsPoint(er.origin)===!1&&(er.intersectSphere(wu,_x)===null||er.origin.distanceToSquared(_x)>(e.far-e.near)**2))&&(gx.copy(u).invert(),er.copy(e.ray).applyMatrix4(gx),!(s.boundingBox!==null&&er.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,er)))}_computeIntersections(e,i,s){let l;const u=this.geometry,h=this.material,d=u.index,p=u.attributes.position,m=u.attributes.uv,g=u.attributes.uv1,v=u.attributes.normal,y=u.groups,S=u.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,b=y.length;E<b;E++){const M=y[E],_=h[M.materialIndex],U=Math.max(M.start,S.start),N=Math.min(d.count,Math.min(M.start+M.count,S.start+S.count));for(let C=U,B=N;C<B;C+=3){const z=d.getX(C),L=d.getX(C+1),I=d.getX(C+2);l=Lu(this,_,e,s,m,g,v,z,L,I),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),b=Math.min(d.count,S.start+S.count);for(let M=E,_=b;M<_;M+=3){const U=d.getX(M),N=d.getX(M+1),C=d.getX(M+2);l=Lu(this,h,e,s,m,g,v,U,N,C),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let E=0,b=y.length;E<b;E++){const M=y[E],_=h[M.materialIndex],U=Math.max(M.start,S.start),N=Math.min(p.count,Math.min(M.start+M.count,S.start+S.count));for(let C=U,B=N;C<B;C+=3){const z=C,L=C+1,I=C+2;l=Lu(this,_,e,s,m,g,v,z,L,I),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),b=Math.min(p.count,S.start+S.count);for(let M=E,_=b;M<_;M+=3){const U=M,N=M+1,C=M+2;l=Lu(this,h,e,s,m,g,v,U,N,C),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function uT(o,e,i,s,l,u,h,d){let p;if(e.side===ri?p=s.intersectTriangle(h,u,l,!0,d):p=s.intersectTriangle(l,u,h,e.side===ws,d),p===null)return null;Uu.copy(d),Uu.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(Uu);return m<i.near||m>i.far?null:{distance:m,point:Uu.clone(),object:o}}function Lu(o,e,i,s,l,u,h,d,p,m){o.getVertexPosition(d,Ru),o.getVertexPosition(p,Cu),o.getVertexPosition(m,Du);const g=uT(o,e,i,s,Ru,Cu,Du,xx);if(g){const v=new lt;Zi.getBarycoord(xx,Ru,Cu,Du,v),l&&(g.uv=Zi.getInterpolatedAttribute(l,d,p,m,v,new ge)),u&&(g.uv1=Zi.getInterpolatedAttribute(u,d,p,m,v,new ge)),h&&(g.normal=Zi.getInterpolatedAttribute(h,d,p,m,v,new lt),g.normal.dot(s.direction)>0&&g.normal.multiplyScalar(-1));const y={a:d,b:p,c:m,normal:new lt,materialIndex:0};Zi.getNormal(Ru,Cu,Du,y.normal),g.face=y,g.barycoord=v}return g}class Yl extends da{constructor(e=1,i=1,s=1,l=1,u=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:h};const d=this;l=Math.floor(l),u=Math.floor(u),h=Math.floor(h);const p=[],m=[],g=[],v=[];let y=0,S=0;E("z","y","x",-1,-1,s,i,e,h,u,0),E("z","y","x",1,-1,s,i,-e,h,u,1),E("x","z","y",1,1,e,s,i,l,h,2),E("x","z","y",1,-1,e,s,-i,l,h,3),E("x","y","z",1,-1,e,i,s,l,u,4),E("x","y","z",-1,-1,e,i,-s,l,u,5),this.setIndex(p),this.setAttribute("position",new Bi(m,3)),this.setAttribute("normal",new Bi(g,3)),this.setAttribute("uv",new Bi(v,2));function E(b,M,_,U,N,C,B,z,L,I,D){const w=C/L,F=B/I,W=C/2,$=B/2,ut=z/2,ct=L+1,q=I+1;let st=0,k=0;const vt=new lt;for(let yt=0;yt<q;yt++){const Ht=yt*F-$;for(let ae=0;ae<ct;ae++){const oe=ae*w-W;vt[b]=oe*U,vt[M]=Ht*N,vt[_]=ut,m.push(vt.x,vt.y,vt.z),vt[b]=0,vt[M]=0,vt[_]=z>0?1:-1,g.push(vt.x,vt.y,vt.z),v.push(ae/L),v.push(1-yt/I),st+=1}}for(let yt=0;yt<I;yt++)for(let Ht=0;Ht<L;Ht++){const ae=y+Ht+ct*yt,oe=y+Ht+ct*(yt+1),V=y+(Ht+1)+ct*(yt+1),dt=y+(Ht+1)+ct*yt;p.push(ae,oe,dt),p.push(oe,V,dt),k+=6}d.addGroup(S,k,D),S+=k,y+=st}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Co(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function Kn(o){const e={};for(let i=0;i<o.length;i++){const s=Co(o[i]);for(const l in s)e[l]=s[l]}return e}function fT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Cy(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ze.workingColorSpace}const hT={clone:Co,merge:Kn};var dT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class dn extends Ju{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dT,this.fragmentShader=pT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Co(e.uniforms),this.uniformsGroups=fT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class Dy extends Si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new An,this.projectionMatrix=new An,this.projectionMatrixInverse=new An,this.coordinateSystem=ha,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ms=new lt,yx=new ge,Sx=new ge;class Oi extends Dy{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=cm*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Gd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cm*2*Math.atan(Math.tan(Gd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z)}getViewSize(e,i){return this.getViewBounds(e,yx,Sx),i.subVectors(Sx,yx)}setViewOffset(e,i,s,l,u,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Gd*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,m=h.fullHeight;u+=h.offsetX*l/p,i-=h.offsetY*s/m,l*=h.width/p,s*=h.height/m}const d=this.filmOffset;d!==0&&(u+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const go=-90,_o=1;class mT extends Si{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Oi(go,_o,e,i);l.layers=this.layers,this.add(l);const u=new Oi(go,_o,e,i);u.layers=this.layers,this.add(u);const h=new Oi(go,_o,e,i);h.layers=this.layers,this.add(h);const d=new Oi(go,_o,e,i);d.layers=this.layers,this.add(d);const p=new Oi(go,_o,e,i);p.layers=this.layers,this.add(p);const m=new Oi(go,_o,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,u,h,d,p]=i;for(const m of i)this.remove(m);if(e===ha)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Zu)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,h,d,p,m,g]=this.children,v=e.getRenderTarget(),y=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const b=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,u),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,p),e.setRenderTarget(s,4,l),e.render(i,m),s.texture.generateMipmaps=b,e.setRenderTarget(s,5,l),e.render(i,g),e.setRenderTarget(v,y,S),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class Ny extends Fn{constructor(e=[],i=wo,s,l,u,h,d,p,m,g){super(e,i,s,l,u,h,d,p,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class vT extends pr{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new Ny(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Yl(5,5,5),u=new dn({name:"CubemapFromEquirect",uniforms:Co(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ri,blending:bs});u.uniforms.tEquirect.value=i;const h=new nn(l,u),d=i.minFilter;return i.minFilter===fa&&(i.minFilter=xi),new mT(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const u=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(u)}}class Ll extends Si{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gT={type:"move"};class up{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ll,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ll,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new lt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new lt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ll,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new lt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new lt),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,u=null,h=null;const d=this._targetRay,p=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){h=!0;for(const b of e.hand.values()){const M=i.getJointPose(b,s),_=this._getHandJoint(m,b);M!==null&&(_.matrix.fromArray(M.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=M.radius),_.visible=M!==null}const g=m.joints["index-finger-tip"],v=m.joints["thumb-tip"],y=g.position.distanceTo(v.position),S=.02,E=.005;m.inputState.pinching&&y>S+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&y<=S-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(u=i.getPose(e.gripSpace,s),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(gT)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=u!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new Ll;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class _T extends Si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Va,this.environmentIntensity=1,this.environmentRotation=new Va,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class xT extends Fn{constructor(e=null,i=1,s=1,l,u,h,d,p,m=yi,g=yi,v,y){super(null,h,d,p,m,g,l,u,v,y),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ku extends Ki{constructor(e,i,s,l=1){super(e,i,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const fp=new lt,yT=new lt,ST=new _e;class sr{constructor(e=new lt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=fp.subVectors(s,i).cross(yT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(fp),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return u<0||u>1?null:i.copy(e.start).addScaledVector(s,u)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||ST.getNormalMatrix(e),l=this.coplanarPoint(fp).applyMatrix4(e),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const nr=new Mm,MT=new ge(.5,.5),Ou=new lt;class Uy{constructor(e=new sr,i=new sr,s=new sr,l=new sr,u=new sr,h=new sr){this.planes=[e,i,s,l,u,h]}set(e,i,s,l,u,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(u),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=ha,s=!1){const l=this.planes,u=e.elements,h=u[0],d=u[1],p=u[2],m=u[3],g=u[4],v=u[5],y=u[6],S=u[7],E=u[8],b=u[9],M=u[10],_=u[11],U=u[12],N=u[13],C=u[14],B=u[15];if(l[0].setComponents(m-h,S-g,_-E,B-U).normalize(),l[1].setComponents(m+h,S+g,_+E,B+U).normalize(),l[2].setComponents(m+d,S+v,_+b,B+N).normalize(),l[3].setComponents(m-d,S-v,_-b,B-N).normalize(),s)l[4].setComponents(p,y,M,C).normalize(),l[5].setComponents(m-p,S-y,_-M,B-C).normalize();else if(l[4].setComponents(m-p,S-y,_-M,B-C).normalize(),i===ha)l[5].setComponents(m+p,S+y,_+M,B+C).normalize();else if(i===Zu)l[5].setComponents(p,y,M,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),nr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(e){nr.center.set(0,0,0);const i=MT.distanceTo(e.center);return nr.radius=.7071067811865476+i,nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Ou.x=l.normal.x>0?e.max.x:e.min.x,Ou.y=l.normal.y>0?e.max.y:e.min.y,Ou.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Ou)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ET extends Fn{constructor(e,i,s,l,u,h,d,p,m){super(e,i,s,l,u,h,d,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ly extends Fn{constructor(e,i,s=fr,l,u,h,d=yi,p=yi,m,g=Fl,v=1){if(g!==Fl&&g!==Hl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const y={width:e,height:i,depth:v};super(y,l,u,h,d,p,g,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Oy extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class $n extends da{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const u=e/2,h=i/2,d=Math.floor(s),p=Math.floor(l),m=d+1,g=p+1,v=e/d,y=i/p,S=[],E=[],b=[],M=[];for(let _=0;_<g;_++){const U=_*y-h;for(let N=0;N<m;N++){const C=N*v-u;E.push(C,-U,0),b.push(0,0,1),M.push(N/d),M.push(1-_/p)}}for(let _=0;_<p;_++)for(let U=0;U<d;U++){const N=U+m*_,C=U+m*(_+1),B=U+1+m*(_+1),z=U+1+m*_;S.push(N,C,z),S.push(C,B,z)}this.setIndex(S),this.setAttribute("position",new Bi(E,3)),this.setAttribute("normal",new Bi(b,3)),this.setAttribute("uv",new Bi(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $n(e.width,e.height,e.widthSegments,e.heightSegments)}}class TT extends Ju{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=LE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class bT extends Ju{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class AT extends Dy{constructor(e=-1,i=1,s=1,l=-1,u=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,u,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-e,h=s+e,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=m*this.view.offsetX,h=u+m*this.view.width,d-=g*this.view.offsetY,p=d-g*this.view.height}this.projectionMatrix.makeOrthographic(u,h,d,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class zy extends da{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class wT extends Oi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Mx(o,e,i,s){const l=RT(s);switch(i){case gy:return o*e;case xy:return o*e/l.components*l.byteLength;case _m:return o*e/l.components*l.byteLength;case yy:return o*e*2/l.components*l.byteLength;case xm:return o*e*2/l.components*l.byteLength;case _y:return o*e*3/l.components*l.byteLength;case Pi:return o*e*4/l.components*l.byteLength;case ym:return o*e*4/l.components*l.byteLength;case Fu:case Hu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Vu:case Gu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Pp:case Ip:return Math.max(o,16)*Math.max(e,8)/4;case zp:case Bp:return Math.max(o,8)*Math.max(e,8)/2;case Fp:case Hp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Vp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Gp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case kp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Xp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case qp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Yp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Wp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case jp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Zp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Kp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Qp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Jp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case $p:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case tm:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case em:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case nm:case im:case am:return Math.ceil(o/4)*Math.ceil(e/4)*16;case sm:case rm:return Math.ceil(o/4)*Math.ceil(e/4)*8;case om:case lm:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function RT(o){switch(o){case Ha:case dy:return{byteLength:1,components:1};case Bl:case py:case kl:return{byteLength:2,components:1};case vm:case gm:return{byteLength:2,components:4};case fr:case mm:case Ba:return{byteLength:4,components:1};case my:case vy:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pm}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pm);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Py(){let o=null,e=!1,i=null,s=null;function l(u,h){i(u,h),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(u){i=u},setContext:function(u){o=u}}}function CT(o){const e=new WeakMap;function i(d,p){const m=d.array,g=d.usage,v=m.byteLength,y=o.createBuffer();o.bindBuffer(p,y),o.bufferData(p,m,g),d.onUploadCallback();let S;if(m instanceof Float32Array)S=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)S=o.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?S=o.HALF_FLOAT:S=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=o.SHORT;else if(m instanceof Uint32Array)S=o.UNSIGNED_INT;else if(m instanceof Int32Array)S=o.INT;else if(m instanceof Int8Array)S=o.BYTE;else if(m instanceof Uint8Array)S=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:v}}function s(d,p,m){const g=p.array,v=p.updateRanges;if(o.bindBuffer(m,d),v.length===0)o.bufferSubData(m,0,g);else{v.sort((S,E)=>S.start-E.start);let y=0;for(let S=1;S<v.length;S++){const E=v[y],b=v[S];b.start<=E.start+E.count+1?E.count=Math.max(E.count,b.start+b.count-E.start):(++y,v[y]=b)}v.length=y+1;for(let S=0,E=v.length;S<E;S++){const b=v[S];o.bufferSubData(m,b.start*g.BYTES_PER_ELEMENT,g,b.start,b.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function u(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const g=e.get(d);(!g||g.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,i(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,p),m.version=d.version}}return{get:l,remove:u,update:h}}var DT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,NT=`#ifdef USE_ALPHAHASH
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
#endif`,UT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,LT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,OT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,PT=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,BT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,IT=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,FT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,HT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,VT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,GT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kT=`#ifdef USE_IRIDESCENCE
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
#endif`,XT=`#ifdef USE_BUMPMAP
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
#endif`,qT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,YT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,WT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ZT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,KT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,QT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,JT=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,$T=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,tb=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,eb=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,nb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ib=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ab=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rb="gl_FragColor = linearToOutputTexel( gl_FragColor );",ob=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,cb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ub=`#ifdef USE_ENVMAP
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
#endif`,fb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,db=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gb=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_b=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sb=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Mb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Eb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ab=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Rb=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Cb=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Db=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Nb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ub=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ob=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ib=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fb=`#if defined( USE_POINTS_UV )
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
#endif`,Hb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qb=`#ifdef USE_MORPHTARGETS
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
#endif`,Yb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Zb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jb=`#ifdef USE_NORMALMAP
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
#endif`,$b=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,s2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,h2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,d2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,p2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,m2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v2=`#ifdef USE_SKINNING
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
#endif`,g2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_2=`#ifdef USE_SKINNING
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
#endif`,x2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E2=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,T2=`#ifdef USE_TRANSMISSION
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
#endif`,b2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const C2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D2=`uniform sampler2D t2D;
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
}`,N2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U2=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z2=`#include <common>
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
}`,P2=`#if DEPTH_PACKING == 3200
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
}`,B2=`#define DISTANCE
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
}`,I2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,F2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V2=`uniform float scale;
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
}`,G2=`uniform vec3 diffuse;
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
}`,k2=`#include <common>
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
}`,X2=`uniform vec3 diffuse;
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
}`,q2=`#define LAMBERT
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
}`,Y2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,W2=`#define MATCAP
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
}`,j2=`#define MATCAP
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
}`,Z2=`#define NORMAL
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
}`,K2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Q2=`#define PHONG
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
}`,J2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,$2=`#define STANDARD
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
}`,tA=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,eA=`#define TOON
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
}`,nA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,iA=`uniform float size;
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
}`,aA=`uniform vec3 diffuse;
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
}`,sA=`#include <common>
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
}`,rA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,oA=`uniform float rotation;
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
}`,lA=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:DT,alphahash_pars_fragment:NT,alphamap_fragment:UT,alphamap_pars_fragment:LT,alphatest_fragment:OT,alphatest_pars_fragment:zT,aomap_fragment:PT,aomap_pars_fragment:BT,batching_pars_vertex:IT,batching_vertex:FT,begin_vertex:HT,beginnormal_vertex:VT,bsdfs:GT,iridescence_fragment:kT,bumpmap_pars_fragment:XT,clipping_planes_fragment:qT,clipping_planes_pars_fragment:YT,clipping_planes_pars_vertex:WT,clipping_planes_vertex:jT,color_fragment:ZT,color_pars_fragment:KT,color_pars_vertex:QT,color_vertex:JT,common:$T,cube_uv_reflection_fragment:tb,defaultnormal_vertex:eb,displacementmap_pars_vertex:nb,displacementmap_vertex:ib,emissivemap_fragment:ab,emissivemap_pars_fragment:sb,colorspace_fragment:rb,colorspace_pars_fragment:ob,envmap_fragment:lb,envmap_common_pars_fragment:cb,envmap_pars_fragment:ub,envmap_pars_vertex:fb,envmap_physical_pars_fragment:Mb,envmap_vertex:hb,fog_vertex:db,fog_pars_vertex:pb,fog_fragment:mb,fog_pars_fragment:vb,gradientmap_pars_fragment:gb,lightmap_pars_fragment:_b,lights_lambert_fragment:xb,lights_lambert_pars_fragment:yb,lights_pars_begin:Sb,lights_toon_fragment:Eb,lights_toon_pars_fragment:Tb,lights_phong_fragment:bb,lights_phong_pars_fragment:Ab,lights_physical_fragment:wb,lights_physical_pars_fragment:Rb,lights_fragment_begin:Cb,lights_fragment_maps:Db,lights_fragment_end:Nb,logdepthbuf_fragment:Ub,logdepthbuf_pars_fragment:Lb,logdepthbuf_pars_vertex:Ob,logdepthbuf_vertex:zb,map_fragment:Pb,map_pars_fragment:Bb,map_particle_fragment:Ib,map_particle_pars_fragment:Fb,metalnessmap_fragment:Hb,metalnessmap_pars_fragment:Vb,morphinstance_vertex:Gb,morphcolor_vertex:kb,morphnormal_vertex:Xb,morphtarget_pars_vertex:qb,morphtarget_vertex:Yb,normal_fragment_begin:Wb,normal_fragment_maps:jb,normal_pars_fragment:Zb,normal_pars_vertex:Kb,normal_vertex:Qb,normalmap_pars_fragment:Jb,clearcoat_normal_fragment_begin:$b,clearcoat_normal_fragment_maps:t2,clearcoat_pars_fragment:e2,iridescence_pars_fragment:n2,opaque_fragment:i2,packing:a2,premultiplied_alpha_fragment:s2,project_vertex:r2,dithering_fragment:o2,dithering_pars_fragment:l2,roughnessmap_fragment:c2,roughnessmap_pars_fragment:u2,shadowmap_pars_fragment:f2,shadowmap_pars_vertex:h2,shadowmap_vertex:d2,shadowmask_pars_fragment:p2,skinbase_vertex:m2,skinning_pars_vertex:v2,skinning_vertex:g2,skinnormal_vertex:_2,specularmap_fragment:x2,specularmap_pars_fragment:y2,tonemapping_fragment:S2,tonemapping_pars_fragment:M2,transmission_fragment:E2,transmission_pars_fragment:T2,uv_pars_fragment:b2,uv_pars_vertex:A2,uv_vertex:w2,worldpos_vertex:R2,background_vert:C2,background_frag:D2,backgroundCube_vert:N2,backgroundCube_frag:U2,cube_vert:L2,cube_frag:O2,depth_vert:z2,depth_frag:P2,distanceRGBA_vert:B2,distanceRGBA_frag:I2,equirect_vert:F2,equirect_frag:H2,linedashed_vert:V2,linedashed_frag:G2,meshbasic_vert:k2,meshbasic_frag:X2,meshlambert_vert:q2,meshlambert_frag:Y2,meshmatcap_vert:W2,meshmatcap_frag:j2,meshnormal_vert:Z2,meshnormal_frag:K2,meshphong_vert:Q2,meshphong_frag:J2,meshphysical_vert:$2,meshphysical_frag:tA,meshtoon_vert:eA,meshtoon_frag:nA,points_vert:iA,points_frag:aA,shadow_vert:sA,shadow_frag:rA,sprite_vert:oA,sprite_frag:lA},It={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},ca={basic:{uniforms:Kn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Kn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Ze(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Kn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Kn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Kn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Ze(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Kn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Kn([It.points,It.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Kn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Kn([It.common,It.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Kn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Kn([It.sprite,It.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:Kn([It.common,It.displacementmap,{referencePosition:{value:new lt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:Kn([It.lights,It.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};ca.physical={uniforms:Kn([ca.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};const zu={r:0,b:0,g:0},ir=new Va,cA=new An;function uA(o,e,i,s,l,u,h){const d=new Ze(0);let p=u===!0?0:1,m,g,v=null,y=0,S=null;function E(N){let C=N.isScene===!0?N.background:null;return C&&C.isTexture&&(C=(N.backgroundBlurriness>0?i:e).get(C)),C}function b(N){let C=!1;const B=E(N);B===null?_(d,p):B&&B.isColor&&(_(B,1),C=!0);const z=o.xr.getEnvironmentBlendMode();z==="additive"?s.buffers.color.setClear(0,0,0,1,h):z==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||C)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(N,C){const B=E(C);B&&(B.isCubeTexture||B.mapping===Qu)?(g===void 0&&(g=new nn(new Yl(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:Co(ca.backgroundCube.uniforms),vertexShader:ca.backgroundCube.vertexShader,fragmentShader:ca.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(z,L,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(g)),ir.copy(C.backgroundRotation),ir.x*=-1,ir.y*=-1,ir.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),g.material.uniforms.envMap.value=B,g.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(cA.makeRotationFromEuler(ir)),g.material.toneMapped=ze.getTransfer(B.colorSpace)!==je,(v!==B||y!==B.version||S!==o.toneMapping)&&(g.material.needsUpdate=!0,v=B,y=B.version,S=o.toneMapping),g.layers.enableAll(),N.unshift(g,g.geometry,g.material,0,0,null)):B&&B.isTexture&&(m===void 0&&(m=new nn(new $n(2,2),new dn({name:"BackgroundMaterial",uniforms:Co(ca.background.uniforms),vertexShader:ca.background.vertexShader,fragmentShader:ca.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=B,m.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,m.material.toneMapped=ze.getTransfer(B.colorSpace)!==je,B.matrixAutoUpdate===!0&&B.updateMatrix(),m.material.uniforms.uvTransform.value.copy(B.matrix),(v!==B||y!==B.version||S!==o.toneMapping)&&(m.material.needsUpdate=!0,v=B,y=B.version,S=o.toneMapping),m.layers.enableAll(),N.unshift(m,m.geometry,m.material,0,0,null))}function _(N,C){N.getRGB(zu,Cy(o)),s.buffers.color.setClear(zu.r,zu.g,zu.b,C,h)}function U(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(N,C=1){d.set(N),p=C,_(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(N){p=N,_(d,p)},render:b,addToRenderList:M,dispose:U}}function fA(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=y(null);let u=l,h=!1;function d(w,F,W,$,ut){let ct=!1;const q=v($,W,F);u!==q&&(u=q,m(u.object)),ct=S(w,$,W,ut),ct&&E(w,$,W,ut),ut!==null&&e.update(ut,o.ELEMENT_ARRAY_BUFFER),(ct||h)&&(h=!1,C(w,F,W,$),ut!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ut).buffer))}function p(){return o.createVertexArray()}function m(w){return o.bindVertexArray(w)}function g(w){return o.deleteVertexArray(w)}function v(w,F,W){const $=W.wireframe===!0;let ut=s[w.id];ut===void 0&&(ut={},s[w.id]=ut);let ct=ut[F.id];ct===void 0&&(ct={},ut[F.id]=ct);let q=ct[$];return q===void 0&&(q=y(p()),ct[$]=q),q}function y(w){const F=[],W=[],$=[];for(let ut=0;ut<i;ut++)F[ut]=0,W[ut]=0,$[ut]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:W,attributeDivisors:$,object:w,attributes:{},index:null}}function S(w,F,W,$){const ut=u.attributes,ct=F.attributes;let q=0;const st=W.getAttributes();for(const k in st)if(st[k].location>=0){const yt=ut[k];let Ht=ct[k];if(Ht===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(Ht=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(Ht=w.instanceColor)),yt===void 0||yt.attribute!==Ht||Ht&&yt.data!==Ht.data)return!0;q++}return u.attributesNum!==q||u.index!==$}function E(w,F,W,$){const ut={},ct=F.attributes;let q=0;const st=W.getAttributes();for(const k in st)if(st[k].location>=0){let yt=ct[k];yt===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(yt=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(yt=w.instanceColor));const Ht={};Ht.attribute=yt,yt&&yt.data&&(Ht.data=yt.data),ut[k]=Ht,q++}u.attributes=ut,u.attributesNum=q,u.index=$}function b(){const w=u.newAttributes;for(let F=0,W=w.length;F<W;F++)w[F]=0}function M(w){_(w,0)}function _(w,F){const W=u.newAttributes,$=u.enabledAttributes,ut=u.attributeDivisors;W[w]=1,$[w]===0&&(o.enableVertexAttribArray(w),$[w]=1),ut[w]!==F&&(o.vertexAttribDivisor(w,F),ut[w]=F)}function U(){const w=u.newAttributes,F=u.enabledAttributes;for(let W=0,$=F.length;W<$;W++)F[W]!==w[W]&&(o.disableVertexAttribArray(W),F[W]=0)}function N(w,F,W,$,ut,ct,q){q===!0?o.vertexAttribIPointer(w,F,W,ut,ct):o.vertexAttribPointer(w,F,W,$,ut,ct)}function C(w,F,W,$){b();const ut=$.attributes,ct=W.getAttributes(),q=F.defaultAttributeValues;for(const st in ct){const k=ct[st];if(k.location>=0){let vt=ut[st];if(vt===void 0&&(st==="instanceMatrix"&&w.instanceMatrix&&(vt=w.instanceMatrix),st==="instanceColor"&&w.instanceColor&&(vt=w.instanceColor)),vt!==void 0){const yt=vt.normalized,Ht=vt.itemSize,ae=e.get(vt);if(ae===void 0)continue;const oe=ae.buffer,V=ae.type,dt=ae.bytesPerElement,tt=V===o.INT||V===o.UNSIGNED_INT||vt.gpuType===mm;if(vt.isInterleavedBufferAttribute){const rt=vt.data,Mt=rt.stride,Ut=vt.offset;if(rt.isInstancedInterleavedBuffer){for(let Rt=0;Rt<k.locationSize;Rt++)_(k.location+Rt,rt.meshPerAttribute);w.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Rt=0;Rt<k.locationSize;Rt++)M(k.location+Rt);o.bindBuffer(o.ARRAY_BUFFER,oe);for(let Rt=0;Rt<k.locationSize;Rt++)N(k.location+Rt,Ht/k.locationSize,V,yt,Mt*dt,(Ut+Ht/k.locationSize*Rt)*dt,tt)}else{if(vt.isInstancedBufferAttribute){for(let rt=0;rt<k.locationSize;rt++)_(k.location+rt,vt.meshPerAttribute);w.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let rt=0;rt<k.locationSize;rt++)M(k.location+rt);o.bindBuffer(o.ARRAY_BUFFER,oe);for(let rt=0;rt<k.locationSize;rt++)N(k.location+rt,Ht/k.locationSize,V,yt,Ht*dt,Ht/k.locationSize*rt*dt,tt)}}else if(q!==void 0){const yt=q[st];if(yt!==void 0)switch(yt.length){case 2:o.vertexAttrib2fv(k.location,yt);break;case 3:o.vertexAttrib3fv(k.location,yt);break;case 4:o.vertexAttrib4fv(k.location,yt);break;default:o.vertexAttrib1fv(k.location,yt)}}}}U()}function B(){I();for(const w in s){const F=s[w];for(const W in F){const $=F[W];for(const ut in $)g($[ut].object),delete $[ut];delete F[W]}delete s[w]}}function z(w){if(s[w.id]===void 0)return;const F=s[w.id];for(const W in F){const $=F[W];for(const ut in $)g($[ut].object),delete $[ut];delete F[W]}delete s[w.id]}function L(w){for(const F in s){const W=s[F];if(W[w.id]===void 0)continue;const $=W[w.id];for(const ut in $)g($[ut].object),delete $[ut];delete W[w.id]}}function I(){D(),h=!0,u!==l&&(u=l,m(u.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:I,resetDefaultState:D,dispose:B,releaseStatesOfGeometry:z,releaseStatesOfProgram:L,initAttributes:b,enableAttribute:M,disableUnusedAttributes:U}}function hA(o,e,i){let s;function l(m){s=m}function u(m,g){o.drawArrays(s,m,g),i.update(g,s,1)}function h(m,g,v){v!==0&&(o.drawArraysInstanced(s,m,g,v),i.update(g,s,v))}function d(m,g,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,g,0,v);let S=0;for(let E=0;E<v;E++)S+=g[E];i.update(S,s,1)}function p(m,g,v,y){if(v===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<m.length;E++)h(m[E],g[E],y[E]);else{S.multiDrawArraysInstancedWEBGL(s,m,0,g,0,y,0,v);let E=0;for(let b=0;b<v;b++)E+=g[b]*y[b];i.update(E,s,1)}}this.setMode=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function dA(o,e,i,s){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(L){return!(L!==Pi&&s.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(L){const I=L===kl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Ha&&s.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Ba&&!I)}function p(L){if(L==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const g=p(m);g!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);const v=i.logarithmicDepthBuffer===!0,y=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),_=o.getParameter(o.MAX_VERTEX_ATTRIBS),U=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),N=o.getParameter(o.MAX_VARYING_VECTORS),C=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),B=E>0,z=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:v,reversedDepthBuffer:y,maxTextures:S,maxVertexTextures:E,maxTextureSize:b,maxCubemapSize:M,maxAttributes:_,maxVertexUniforms:U,maxVaryings:N,maxFragmentUniforms:C,vertexTextures:B,maxSamples:z}}function pA(o){const e=this;let i=null,s=0,l=!1,u=!1;const h=new sr,d=new _e,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(v,y){const S=v.length!==0||y||s!==0||l;return l=y,s=v.length,S},this.beginShadows=function(){u=!0,g(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(v,y){i=g(v,y,0)},this.setState=function(v,y,S){const E=v.clippingPlanes,b=v.clipIntersection,M=v.clipShadows,_=o.get(v);if(!l||E===null||E.length===0||u&&!M)u?g(null):m();else{const U=u?0:s,N=U*4;let C=_.clippingState||null;p.value=C,C=g(E,y,N,S);for(let B=0;B!==N;++B)C[B]=i[B];_.clippingState=C,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=U}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function g(v,y,S,E){const b=v!==null?v.length:0;let M=null;if(b!==0){if(M=p.value,E!==!0||M===null){const _=S+b*4,U=y.matrixWorldInverse;d.getNormalMatrix(U),(M===null||M.length<_)&&(M=new Float32Array(_));for(let N=0,C=S;N!==b;++N,C+=4)h.copy(v[N]).applyMatrix4(U,d),h.normal.toArray(M,C),M[C+3]=h.constant}p.value=M,p.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,M}}function mA(o){let e=new WeakMap;function i(h,d){return d===Lp?h.mapping=wo:d===Op&&(h.mapping=Ro),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===Lp||d===Op)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const m=new vT(p.height);return m.fromEquirectangularTexture(o,h),e.set(h,m),h.addEventListener("dispose",l),i(m.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){e=new WeakMap}return{get:s,dispose:u}}const Eo=4,Ex=[.125,.215,.35,.446,.526,.582],or=20,hp=new AT,Tx=new Ze;let dp=null,pp=0,mp=0,vp=!1;const rr=(1+Math.sqrt(5))/2,xo=1/rr,bx=[new lt(-rr,xo,0),new lt(rr,xo,0),new lt(-xo,0,rr),new lt(xo,0,rr),new lt(0,rr,-xo),new lt(0,rr,xo),new lt(-1,1,-1),new lt(1,1,-1),new lt(-1,1,1),new lt(1,1,1)],vA=new lt;class Ax{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100,u={}){const{size:h=256,position:d=vA}=u;dp=this._renderer.getRenderTarget(),pp=this._renderer.getActiveCubeFace(),mp=this._renderer.getActiveMipmapLevel(),vp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,s,l,p,d),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(dp,pp,mp),this._renderer.xr.enabled=vp,e.scissorTest=!1,Pu(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===wo||e.mapping===Ro?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),dp=this._renderer.getRenderTarget(),pp=this._renderer.getActiveCubeFace(),mp=this._renderer.getActiveMipmapLevel(),vp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:kl,format:Pi,colorSpace:hr,depthBuffer:!1},l=wx(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wx(e,i,s);const{_lodMax:u}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gA(u)),this._blurMaterial=_A(u,e,i)}return l}_compileMaterial(e){const i=new nn(this._lodPlanes[0],e);this._renderer.compile(i,hp)}_sceneToCubeUV(e,i,s,l,u){const p=new Oi(90,1,i,s),m=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],v=this._renderer,y=v.autoClear,S=v.toneMapping;v.getClearColor(Tx),v.toneMapping=As,v.autoClear=!1,v.state.buffers.depth.getReversed()&&(v.setRenderTarget(l),v.clearDepth(),v.setRenderTarget(null));const b=new Ay({name:"PMREM.Background",side:ri,depthWrite:!1,depthTest:!1}),M=new nn(new Yl,b);let _=!1;const U=e.background;U?U.isColor&&(b.color.copy(U),e.background=null,_=!0):(b.color.copy(Tx),_=!0);for(let N=0;N<6;N++){const C=N%3;C===0?(p.up.set(0,m[N],0),p.position.set(u.x,u.y,u.z),p.lookAt(u.x+g[N],u.y,u.z)):C===1?(p.up.set(0,0,m[N]),p.position.set(u.x,u.y,u.z),p.lookAt(u.x,u.y+g[N],u.z)):(p.up.set(0,m[N],0),p.position.set(u.x,u.y,u.z),p.lookAt(u.x,u.y,u.z+g[N]));const B=this._cubeSize;Pu(l,C*B,N>2?B:0,B,B),v.setRenderTarget(l),_&&v.render(M,p),v.render(e,p)}M.geometry.dispose(),M.material.dispose(),v.toneMapping=S,v.autoClear=y,e.background=U}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===wo||e.mapping===Ro;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rx());const u=l?this._cubemapMaterial:this._equirectMaterial,h=new nn(this._lodPlanes[0],u),d=u.uniforms;d.envMap.value=e;const p=this._cubeSize;Pu(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,hp)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let u=1;u<l;u++){const h=Math.sqrt(this._sigmas[u]*this._sigmas[u]-this._sigmas[u-1]*this._sigmas[u-1]),d=bx[(l-u-1)%bx.length];this._blur(e,u-1,u,h,d)}i.autoClear=s}_blur(e,i,s,l,u){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",u),this._halfBlur(h,e,s,s,l,"longitudinal",u)}_halfBlur(e,i,s,l,u,h,d){const p=this._renderer,m=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,v=new nn(this._lodPlanes[l],m),y=m.uniforms,S=this._sizeLods[s]-1,E=isFinite(u)?Math.PI/(2*S):2*Math.PI/(2*or-1),b=u/E,M=isFinite(u)?1+Math.floor(g*b):or;M>or&&console.warn(`sigmaRadians, ${u}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${or}`);const _=[];let U=0;for(let L=0;L<or;++L){const I=L/b,D=Math.exp(-I*I/2);_.push(D),L===0?U+=D:L<M&&(U+=2*D)}for(let L=0;L<_.length;L++)_[L]=_[L]/U;y.envMap.value=e.texture,y.samples.value=M,y.weights.value=_,y.latitudinal.value=h==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:N}=this;y.dTheta.value=E,y.mipInt.value=N-s;const C=this._sizeLods[l],B=3*C*(l>N-Eo?l-N+Eo:0),z=4*(this._cubeSize-C);Pu(i,B,z,3*C,2*C),p.setRenderTarget(i),p.render(v,hp)}}function gA(o){const e=[],i=[],s=[];let l=o;const u=o-Eo+1+Ex.length;for(let h=0;h<u;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>o-Eo?p=Ex[h-o+Eo-1]:h===0&&(p=0),s.push(p);const m=1/(d-2),g=-m,v=1+m,y=[g,g,v,g,v,v,g,g,v,v,g,v],S=6,E=6,b=3,M=2,_=1,U=new Float32Array(b*E*S),N=new Float32Array(M*E*S),C=new Float32Array(_*E*S);for(let z=0;z<S;z++){const L=z%3*2/3-1,I=z>2?0:-1,D=[L,I,0,L+2/3,I,0,L+2/3,I+1,0,L,I,0,L+2/3,I+1,0,L,I+1,0];U.set(D,b*E*z),N.set(y,M*E*z);const w=[z,z,z,z,z,z];C.set(w,_*E*z)}const B=new da;B.setAttribute("position",new Ki(U,b)),B.setAttribute("uv",new Ki(N,M)),B.setAttribute("faceIndex",new Ki(C,_)),e.push(B),l>Eo&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function wx(o,e,i){const s=new pr(o,e,i);return s.texture.mapping=Qu,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Pu(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function _A(o,e,i){const s=new Float32Array(or),l=new lt(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:or,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Em(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:bs,depthTest:!1,depthWrite:!1})}function Rx(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Em(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:bs,depthTest:!1,depthWrite:!1})}function Cx(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Em(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bs,depthTest:!1,depthWrite:!1})}function Em(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function xA(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,m=p===Lp||p===Op,g=p===wo||p===Ro;if(m||g){let v=e.get(d);const y=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return i===null&&(i=new Ax(o)),v=m?i.fromEquirectangular(d,v):i.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),v.texture;if(v!==void 0)return v.texture;{const S=d.image;return m&&S&&S.height>0||g&&S&&l(S)?(i===null&&(i=new Ax(o)),v=m?i.fromEquirectangular(d):i.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),d.addEventListener("dispose",u),v.texture):null}}}return d}function l(d){let p=0;const m=6;for(let g=0;g<m;g++)d[g]!==void 0&&p++;return p===m}function u(d){const p=d.target;p.removeEventListener("dispose",u);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function yA(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Vl("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function SA(o,e,i,s){const l={},u=new WeakMap;function h(v){const y=v.target;y.index!==null&&e.remove(y.index);for(const E in y.attributes)e.remove(y.attributes[E]);y.removeEventListener("dispose",h),delete l[y.id];const S=u.get(y);S&&(e.remove(S),u.delete(y)),s.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function d(v,y){return l[y.id]===!0||(y.addEventListener("dispose",h),l[y.id]=!0,i.memory.geometries++),y}function p(v){const y=v.attributes;for(const S in y)e.update(y[S],o.ARRAY_BUFFER)}function m(v){const y=[],S=v.index,E=v.attributes.position;let b=0;if(S!==null){const U=S.array;b=S.version;for(let N=0,C=U.length;N<C;N+=3){const B=U[N+0],z=U[N+1],L=U[N+2];y.push(B,z,z,L,L,B)}}else if(E!==void 0){const U=E.array;b=E.version;for(let N=0,C=U.length/3-1;N<C;N+=3){const B=N+0,z=N+1,L=N+2;y.push(B,z,z,L,L,B)}}else return;const M=new(My(y)?Ry:wy)(y,1);M.version=b;const _=u.get(v);_&&e.remove(_),u.set(v,M)}function g(v){const y=u.get(v);if(y){const S=v.index;S!==null&&y.version<S.version&&m(v)}else m(v);return u.get(v)}return{get:d,update:p,getWireframeAttribute:g}}function MA(o,e,i){let s;function l(y){s=y}let u,h;function d(y){u=y.type,h=y.bytesPerElement}function p(y,S){o.drawElements(s,S,u,y*h),i.update(S,s,1)}function m(y,S,E){E!==0&&(o.drawElementsInstanced(s,S,u,y*h,E),i.update(S,s,E))}function g(y,S,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,u,y,0,E);let M=0;for(let _=0;_<E;_++)M+=S[_];i.update(M,s,1)}function v(y,S,E,b){if(E===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let _=0;_<y.length;_++)m(y[_]/h,S[_],b[_]);else{M.multiDrawElementsInstancedWEBGL(s,S,0,u,y,0,b,0,E);let _=0;for(let U=0;U<E;U++)_+=S[U]*b[U];i.update(_,s,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=g,this.renderMultiDrawInstances=v}function EA(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(u/3);break;case o.LINES:i.lines+=d*(u/2);break;case o.LINE_STRIP:i.lines+=d*(u-1);break;case o.LINE_LOOP:i.lines+=d*u;break;case o.POINTS:i.points+=d*u;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function TA(o,e,i){const s=new WeakMap,l=new be;function u(h,d,p){const m=h.morphTargetInfluences,g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,v=g!==void 0?g.length:0;let y=s.get(d);if(y===void 0||y.count!==v){let w=function(){I.dispose(),s.delete(d),d.removeEventListener("dispose",w)};var S=w;y!==void 0&&y.texture.dispose();const E=d.morphAttributes.position!==void 0,b=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,_=d.morphAttributes.position||[],U=d.morphAttributes.normal||[],N=d.morphAttributes.color||[];let C=0;E===!0&&(C=1),b===!0&&(C=2),M===!0&&(C=3);let B=d.attributes.position.count*C,z=1;B>e.maxTextureSize&&(z=Math.ceil(B/e.maxTextureSize),B=e.maxTextureSize);const L=new Float32Array(B*z*4*v),I=new Ey(L,B,z,v);I.type=Ba,I.needsUpdate=!0;const D=C*4;for(let F=0;F<v;F++){const W=_[F],$=U[F],ut=N[F],ct=B*z*4*F;for(let q=0;q<W.count;q++){const st=q*D;E===!0&&(l.fromBufferAttribute(W,q),L[ct+st+0]=l.x,L[ct+st+1]=l.y,L[ct+st+2]=l.z,L[ct+st+3]=0),b===!0&&(l.fromBufferAttribute($,q),L[ct+st+4]=l.x,L[ct+st+5]=l.y,L[ct+st+6]=l.z,L[ct+st+7]=0),M===!0&&(l.fromBufferAttribute(ut,q),L[ct+st+8]=l.x,L[ct+st+9]=l.y,L[ct+st+10]=l.z,L[ct+st+11]=ut.itemSize===4?l.w:1)}}y={count:v,texture:I,size:new ge(B,z)},s.set(d,y),d.addEventListener("dispose",w)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let E=0;for(let M=0;M<m.length;M++)E+=m[M];const b=d.morphTargetsRelative?1:1-E;p.getUniforms().setValue(o,"morphTargetBaseInfluence",b),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",y.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:u}}function bA(o,e,i,s){let l=new WeakMap;function u(p){const m=s.render.frame,g=p.geometry,v=e.get(p,g);if(l.get(v)!==m&&(e.update(v),l.set(v,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==m&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const y=p.skeleton;l.get(y)!==m&&(y.update(),l.set(y,m))}return v}function h(){l=new WeakMap}function d(p){const m=p.target;m.removeEventListener("dispose",d),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:u,dispose:h}}const By=new Fn,Dx=new Ly(1,1),Iy=new Ey,Fy=new JE,Hy=new Ny,Nx=[],Ux=[],Lx=new Float32Array(16),Ox=new Float32Array(9),zx=new Float32Array(4);function No(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let u=Nx[l];if(u===void 0&&(u=new Float32Array(l),Nx[l]=u),e!==0){s.toArray(u,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(u,d)}return u}function wn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function Rn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function $u(o,e){let i=Ux[e];i===void 0&&(i=new Int32Array(e),Ux[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function AA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function wA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(wn(i,e))return;o.uniform2fv(this.addr,e),Rn(i,e)}}function RA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(wn(i,e))return;o.uniform3fv(this.addr,e),Rn(i,e)}}function CA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(wn(i,e))return;o.uniform4fv(this.addr,e),Rn(i,e)}}function DA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(wn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),Rn(i,e)}else{if(wn(i,s))return;zx.set(s),o.uniformMatrix2fv(this.addr,!1,zx),Rn(i,s)}}function NA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(wn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),Rn(i,e)}else{if(wn(i,s))return;Ox.set(s),o.uniformMatrix3fv(this.addr,!1,Ox),Rn(i,s)}}function UA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(wn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),Rn(i,e)}else{if(wn(i,s))return;Lx.set(s),o.uniformMatrix4fv(this.addr,!1,Lx),Rn(i,s)}}function LA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function OA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(wn(i,e))return;o.uniform2iv(this.addr,e),Rn(i,e)}}function zA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(wn(i,e))return;o.uniform3iv(this.addr,e),Rn(i,e)}}function PA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(wn(i,e))return;o.uniform4iv(this.addr,e),Rn(i,e)}}function BA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function IA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(wn(i,e))return;o.uniform2uiv(this.addr,e),Rn(i,e)}}function FA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(wn(i,e))return;o.uniform3uiv(this.addr,e),Rn(i,e)}}function HA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(wn(i,e))return;o.uniform4uiv(this.addr,e),Rn(i,e)}}function VA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_2D_SHADOW?(Dx.compareFunction=Sy,u=Dx):u=By,i.setTexture2D(e||u,l)}function GA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||Fy,l)}function kA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||Hy,l)}function XA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||Iy,l)}function qA(o){switch(o){case 5126:return AA;case 35664:return wA;case 35665:return RA;case 35666:return CA;case 35674:return DA;case 35675:return NA;case 35676:return UA;case 5124:case 35670:return LA;case 35667:case 35671:return OA;case 35668:case 35672:return zA;case 35669:case 35673:return PA;case 5125:return BA;case 36294:return IA;case 36295:return FA;case 36296:return HA;case 35678:case 36198:case 36298:case 36306:case 35682:return VA;case 35679:case 36299:case 36307:return GA;case 35680:case 36300:case 36308:case 36293:return kA;case 36289:case 36303:case 36311:case 36292:return XA}}function YA(o,e){o.uniform1fv(this.addr,e)}function WA(o,e){const i=No(e,this.size,2);o.uniform2fv(this.addr,i)}function jA(o,e){const i=No(e,this.size,3);o.uniform3fv(this.addr,i)}function ZA(o,e){const i=No(e,this.size,4);o.uniform4fv(this.addr,i)}function KA(o,e){const i=No(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function QA(o,e){const i=No(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function JA(o,e){const i=No(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function $A(o,e){o.uniform1iv(this.addr,e)}function tw(o,e){o.uniform2iv(this.addr,e)}function ew(o,e){o.uniform3iv(this.addr,e)}function nw(o,e){o.uniform4iv(this.addr,e)}function iw(o,e){o.uniform1uiv(this.addr,e)}function aw(o,e){o.uniform2uiv(this.addr,e)}function sw(o,e){o.uniform3uiv(this.addr,e)}function rw(o,e){o.uniform4uiv(this.addr,e)}function ow(o,e,i){const s=this.cache,l=e.length,u=$u(i,l);wn(s,u)||(o.uniform1iv(this.addr,u),Rn(s,u));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||By,u[h])}function lw(o,e,i){const s=this.cache,l=e.length,u=$u(i,l);wn(s,u)||(o.uniform1iv(this.addr,u),Rn(s,u));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||Fy,u[h])}function cw(o,e,i){const s=this.cache,l=e.length,u=$u(i,l);wn(s,u)||(o.uniform1iv(this.addr,u),Rn(s,u));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||Hy,u[h])}function uw(o,e,i){const s=this.cache,l=e.length,u=$u(i,l);wn(s,u)||(o.uniform1iv(this.addr,u),Rn(s,u));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||Iy,u[h])}function fw(o){switch(o){case 5126:return YA;case 35664:return WA;case 35665:return jA;case 35666:return ZA;case 35674:return KA;case 35675:return QA;case 35676:return JA;case 5124:case 35670:return $A;case 35667:case 35671:return tw;case 35668:case 35672:return ew;case 35669:case 35673:return nw;case 5125:return iw;case 36294:return aw;case 36295:return sw;case 36296:return rw;case 35678:case 36198:case 36298:case 36306:case 35682:return ow;case 35679:case 36299:case 36307:return lw;case 35680:case 36300:case 36308:case 36293:return cw;case 36289:case 36303:case 36311:case 36292:return uw}}class hw{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=qA(i.type)}}class dw{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=fw(i.type)}}class pw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let u=0,h=l.length;u!==h;++u){const d=l[u];d.setValue(e,i[d.id],s)}}}const gp=/(\w+)(\])?(\[|\.)?/g;function Px(o,e){o.seq.push(e),o.map[e.id]=e}function mw(o,e,i){const s=o.name,l=s.length;for(gp.lastIndex=0;;){const u=gp.exec(s),h=gp.lastIndex;let d=u[1];const p=u[2]==="]",m=u[3];if(p&&(d=d|0),m===void 0||m==="["&&h+2===l){Px(i,m===void 0?new hw(d,o,e):new dw(d,o,e));break}else{let v=i.map[d];v===void 0&&(v=new pw(d),Px(i,v)),i=v}}}class Xu{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const u=e.getActiveUniform(i,l),h=e.getUniformLocation(i,u.name);mw(u,h,this)}}setValue(e,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let u=0,h=i.length;u!==h;++u){const d=i[u],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,u=e.length;l!==u;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function Bx(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const vw=37297;let gw=0;function _w(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),u=Math.min(e+6,i.length);for(let h=l;h<u;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const Ix=new _e;function xw(o){ze._getMatrix(Ix,ze.workingColorSpace,o);const e=`mat3( ${Ix.elements.map(i=>i.toFixed(4))} )`;switch(ze.getTransfer(o)){case ju:return[e,"LinearTransferOETF"];case je:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Fx(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),u=(o.getShaderInfoLog(e)||"").trim();if(s&&u==="")return"";const h=/ERROR: 0:(\d+)/.exec(u);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+u+`

`+_w(o.getShaderSource(e),d)}else return u}function yw(o,e){const i=xw(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function Sw(o,e){let i;switch(e){case bE:i="Linear";break;case AE:i="Reinhard";break;case wE:i="Cineon";break;case RE:i="ACESFilmic";break;case DE:i="AgX";break;case NE:i="Neutral";break;case CE:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Bu=new lt;function Mw(){ze.getLuminanceCoefficients(Bu);const o=Bu.x.toFixed(4),e=Bu.y.toFixed(4),i=Bu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ew(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ol).join(`
`)}function Tw(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function bw(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=o.getActiveAttrib(e,l),h=u.name;let d=1;u.type===o.FLOAT_MAT2&&(d=2),u.type===o.FLOAT_MAT3&&(d=3),u.type===o.FLOAT_MAT4&&(d=4),i[h]={type:u.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function Ol(o){return o!==""}function Hx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Aw=/^[ \t]*#include +<([\w\d./]+)>/gm;function um(o){return o.replace(Aw,Rw)}const ww=new Map;function Rw(o,e){let i=xe[e];if(i===void 0){const s=ww.get(e);if(s!==void 0)i=xe[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return um(i)}const Cw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gx(o){return o.replace(Cw,Dw)}function Dw(o,e,i,s){let l="";for(let u=parseInt(e);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function kx(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Nw(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===cy?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===rE?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Pa&&(e="SHADOWMAP_TYPE_VSM"),e}function Uw(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case wo:case Ro:e="ENVMAP_TYPE_CUBE";break;case Qu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Lw(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Ro:e="ENVMAP_MODE_REFRACTION";break}return e}function Ow(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case fy:e="ENVMAP_BLENDING_MULTIPLY";break;case EE:e="ENVMAP_BLENDING_MIX";break;case TE:e="ENVMAP_BLENDING_ADD";break}return e}function zw(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function Pw(o,e,i,s){const l=o.getContext(),u=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=Nw(i),m=Uw(i),g=Lw(i),v=Ow(i),y=zw(i),S=Ew(i),E=Tw(u),b=l.createProgram();let M,_,U=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Ol).join(`
`),M.length>0&&(M+=`
`),_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Ol).join(`
`),_.length>0&&(_+=`
`)):(M=[kx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ol).join(`
`),_=[kx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==As?"#define TONE_MAPPING":"",i.toneMapping!==As?xe.tonemapping_pars_fragment:"",i.toneMapping!==As?Sw("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,yw("linearToOutputTexel",i.outputColorSpace),Mw(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ol).join(`
`)),h=um(h),h=Hx(h,i),h=Vx(h,i),d=um(d),d=Hx(d,i),d=Vx(d,i),h=Gx(h),d=Gx(d),i.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,_=["#define varying in",i.glslVersion===ax?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===ax?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const N=U+M+h,C=U+_+d,B=Bx(l,l.VERTEX_SHADER,N),z=Bx(l,l.FRAGMENT_SHADER,C);l.attachShader(b,B),l.attachShader(b,z),i.index0AttributeName!==void 0?l.bindAttribLocation(b,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(b,0,"position"),l.linkProgram(b);function L(F){if(o.debug.checkShaderErrors){const W=l.getProgramInfoLog(b)||"",$=l.getShaderInfoLog(B)||"",ut=l.getShaderInfoLog(z)||"",ct=W.trim(),q=$.trim(),st=ut.trim();let k=!0,vt=!0;if(l.getProgramParameter(b,l.LINK_STATUS)===!1)if(k=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,b,B,z);else{const yt=Fx(l,B,"vertex"),Ht=Fx(l,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(b,l.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+ct+`
`+yt+`
`+Ht)}else ct!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ct):(q===""||st==="")&&(vt=!1);vt&&(F.diagnostics={runnable:k,programLog:ct,vertexShader:{log:q,prefix:M},fragmentShader:{log:st,prefix:_}})}l.deleteShader(B),l.deleteShader(z),I=new Xu(l,b),D=bw(l,b)}let I;this.getUniforms=function(){return I===void 0&&L(this),I};let D;this.getAttributes=function(){return D===void 0&&L(this),D};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=l.getProgramParameter(b,vw)),w},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(b),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=gw++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=B,this.fragmentShader=z,this}let Bw=0;class Iw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),u=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(u)===!1&&(h.add(u),u.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new Fw(e),i.set(e,s)),s}}class Fw{constructor(e){this.id=Bw++,this.code=e,this.usedTimes=0}}function Hw(o,e,i,s,l,u,h){const d=new Ty,p=new Iw,m=new Set,g=[],v=l.logarithmicDepthBuffer,y=l.vertexTextures;let S=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(D){return m.add(D),D===0?"uv":`uv${D}`}function M(D,w,F,W,$){const ut=W.fog,ct=$.geometry,q=D.isMeshStandardMaterial?W.environment:null,st=(D.isMeshStandardMaterial?i:e).get(D.envMap||q),k=st&&st.mapping===Qu?st.image.height:null,vt=E[D.type];D.precision!==null&&(S=l.getMaxPrecision(D.precision),S!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",S,"instead."));const yt=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Ht=yt!==void 0?yt.length:0;let ae=0;ct.morphAttributes.position!==void 0&&(ae=1),ct.morphAttributes.normal!==void 0&&(ae=2),ct.morphAttributes.color!==void 0&&(ae=3);let oe,V,dt,tt;if(vt){const Ae=ca[vt];oe=Ae.vertexShader,V=Ae.fragmentShader}else oe=D.vertexShader,V=D.fragmentShader,p.update(D),dt=p.getVertexShaderID(D),tt=p.getFragmentShaderID(D);const rt=o.getRenderTarget(),Mt=o.state.buffers.depth.getReversed(),Ut=$.isInstancedMesh===!0,Rt=$.isBatchedMesh===!0,Et=!!D.map,qt=!!D.matcap,H=!!st,qe=!!D.aoMap,ue=!!D.lightMap,$t=!!D.bumpMap,Ot=!!D.normalMap,le=!!D.displacementMap,Gt=!!D.emissiveMap,fe=!!D.metalnessMap,Ke=!!D.roughnessMap,Je=D.anisotropy>0,O=D.clearcoat>0,A=D.dispersion>0,at=D.iridescence>0,gt=D.sheen>0,St=D.transmission>0,pt=Je&&!!D.anisotropyMap,Yt=O&&!!D.clearcoatMap,Ct=O&&!!D.clearcoatNormalMap,Kt=O&&!!D.clearcoatRoughnessMap,Jt=at&&!!D.iridescenceMap,At=at&&!!D.iridescenceThicknessMap,zt=gt&&!!D.sheenColorMap,re=gt&&!!D.sheenRoughnessMap,Qt=!!D.specularMap,Pt=!!D.specularColorMap,pe=!!D.specularIntensityMap,X=St&&!!D.transmissionMap,wt=St&&!!D.thicknessMap,Nt=!!D.gradientMap,Xt=!!D.alphaMap,Tt=D.alphaTest>0,xt=!!D.alphaHash,Zt=!!D.extensions;let de=As;D.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(de=o.toneMapping);const Ye={shaderID:vt,shaderType:D.type,shaderName:D.name,vertexShader:oe,fragmentShader:V,defines:D.defines,customVertexShaderID:dt,customFragmentShaderID:tt,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:S,batching:Rt,batchingColor:Rt&&$._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&$.instanceColor!==null,instancingMorph:Ut&&$.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:rt===null?o.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:hr,alphaToCoverage:!!D.alphaToCoverage,map:Et,matcap:qt,envMap:H,envMapMode:H&&st.mapping,envMapCubeUVHeight:k,aoMap:qe,lightMap:ue,bumpMap:$t,normalMap:Ot,displacementMap:y&&le,emissiveMap:Gt,normalMapObjectSpace:Ot&&D.normalMapType===PE,normalMapTangentSpace:Ot&&D.normalMapType===zE,metalnessMap:fe,roughnessMap:Ke,anisotropy:Je,anisotropyMap:pt,clearcoat:O,clearcoatMap:Yt,clearcoatNormalMap:Ct,clearcoatRoughnessMap:Kt,dispersion:A,iridescence:at,iridescenceMap:Jt,iridescenceThicknessMap:At,sheen:gt,sheenColorMap:zt,sheenRoughnessMap:re,specularMap:Qt,specularColorMap:Pt,specularIntensityMap:pe,transmission:St,transmissionMap:X,thicknessMap:wt,gradientMap:Nt,opaque:D.transparent===!1&&D.blending===To&&D.alphaToCoverage===!1,alphaMap:Xt,alphaTest:Tt,alphaHash:xt,combine:D.combine,mapUv:Et&&b(D.map.channel),aoMapUv:qe&&b(D.aoMap.channel),lightMapUv:ue&&b(D.lightMap.channel),bumpMapUv:$t&&b(D.bumpMap.channel),normalMapUv:Ot&&b(D.normalMap.channel),displacementMapUv:le&&b(D.displacementMap.channel),emissiveMapUv:Gt&&b(D.emissiveMap.channel),metalnessMapUv:fe&&b(D.metalnessMap.channel),roughnessMapUv:Ke&&b(D.roughnessMap.channel),anisotropyMapUv:pt&&b(D.anisotropyMap.channel),clearcoatMapUv:Yt&&b(D.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&b(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Kt&&b(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Jt&&b(D.iridescenceMap.channel),iridescenceThicknessMapUv:At&&b(D.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&b(D.sheenColorMap.channel),sheenRoughnessMapUv:re&&b(D.sheenRoughnessMap.channel),specularMapUv:Qt&&b(D.specularMap.channel),specularColorMapUv:Pt&&b(D.specularColorMap.channel),specularIntensityMapUv:pe&&b(D.specularIntensityMap.channel),transmissionMapUv:X&&b(D.transmissionMap.channel),thicknessMapUv:wt&&b(D.thicknessMap.channel),alphaMapUv:Xt&&b(D.alphaMap.channel),vertexTangents:!!ct.attributes.tangent&&(Ot||Je),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!ct.attributes.uv&&(Et||Xt),fog:!!ut,useFog:D.fog===!0,fogExp2:!!ut&&ut.isFogExp2,flatShading:D.flatShading===!0&&D.wireframe===!1,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:Mt,skinning:$.isSkinnedMesh===!0,morphTargets:ct.morphAttributes.position!==void 0,morphNormals:ct.morphAttributes.normal!==void 0,morphColors:ct.morphAttributes.color!==void 0,morphTargetsCount:Ht,morphTextureStride:ae,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&F.length>0,shadowMapType:o.shadowMap.type,toneMapping:de,decodeVideoTexture:Et&&D.map.isVideoTexture===!0&&ze.getTransfer(D.map.colorSpace)===je,decodeVideoTextureEmissive:Gt&&D.emissiveMap.isVideoTexture===!0&&ze.getTransfer(D.emissiveMap.colorSpace)===je,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===zi,flipSided:D.side===ri,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:Zt&&D.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&D.extensions.multiDraw===!0||Rt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return Ye.vertexUv1s=m.has(1),Ye.vertexUv2s=m.has(2),Ye.vertexUv3s=m.has(3),m.clear(),Ye}function _(D){const w=[];if(D.shaderID?w.push(D.shaderID):(w.push(D.customVertexShaderID),w.push(D.customFragmentShaderID)),D.defines!==void 0)for(const F in D.defines)w.push(F),w.push(D.defines[F]);return D.isRawShaderMaterial===!1&&(U(w,D),N(w,D),w.push(o.outputColorSpace)),w.push(D.customProgramCacheKey),w.join()}function U(D,w){D.push(w.precision),D.push(w.outputColorSpace),D.push(w.envMapMode),D.push(w.envMapCubeUVHeight),D.push(w.mapUv),D.push(w.alphaMapUv),D.push(w.lightMapUv),D.push(w.aoMapUv),D.push(w.bumpMapUv),D.push(w.normalMapUv),D.push(w.displacementMapUv),D.push(w.emissiveMapUv),D.push(w.metalnessMapUv),D.push(w.roughnessMapUv),D.push(w.anisotropyMapUv),D.push(w.clearcoatMapUv),D.push(w.clearcoatNormalMapUv),D.push(w.clearcoatRoughnessMapUv),D.push(w.iridescenceMapUv),D.push(w.iridescenceThicknessMapUv),D.push(w.sheenColorMapUv),D.push(w.sheenRoughnessMapUv),D.push(w.specularMapUv),D.push(w.specularColorMapUv),D.push(w.specularIntensityMapUv),D.push(w.transmissionMapUv),D.push(w.thicknessMapUv),D.push(w.combine),D.push(w.fogExp2),D.push(w.sizeAttenuation),D.push(w.morphTargetsCount),D.push(w.morphAttributeCount),D.push(w.numDirLights),D.push(w.numPointLights),D.push(w.numSpotLights),D.push(w.numSpotLightMaps),D.push(w.numHemiLights),D.push(w.numRectAreaLights),D.push(w.numDirLightShadows),D.push(w.numPointLightShadows),D.push(w.numSpotLightShadows),D.push(w.numSpotLightShadowsWithMaps),D.push(w.numLightProbes),D.push(w.shadowMapType),D.push(w.toneMapping),D.push(w.numClippingPlanes),D.push(w.numClipIntersection),D.push(w.depthPacking)}function N(D,w){d.disableAll(),w.supportsVertexTextures&&d.enable(0),w.instancing&&d.enable(1),w.instancingColor&&d.enable(2),w.instancingMorph&&d.enable(3),w.matcap&&d.enable(4),w.envMap&&d.enable(5),w.normalMapObjectSpace&&d.enable(6),w.normalMapTangentSpace&&d.enable(7),w.clearcoat&&d.enable(8),w.iridescence&&d.enable(9),w.alphaTest&&d.enable(10),w.vertexColors&&d.enable(11),w.vertexAlphas&&d.enable(12),w.vertexUv1s&&d.enable(13),w.vertexUv2s&&d.enable(14),w.vertexUv3s&&d.enable(15),w.vertexTangents&&d.enable(16),w.anisotropy&&d.enable(17),w.alphaHash&&d.enable(18),w.batching&&d.enable(19),w.dispersion&&d.enable(20),w.batchingColor&&d.enable(21),w.gradientMap&&d.enable(22),D.push(d.mask),d.disableAll(),w.fog&&d.enable(0),w.useFog&&d.enable(1),w.flatShading&&d.enable(2),w.logarithmicDepthBuffer&&d.enable(3),w.reversedDepthBuffer&&d.enable(4),w.skinning&&d.enable(5),w.morphTargets&&d.enable(6),w.morphNormals&&d.enable(7),w.morphColors&&d.enable(8),w.premultipliedAlpha&&d.enable(9),w.shadowMapEnabled&&d.enable(10),w.doubleSided&&d.enable(11),w.flipSided&&d.enable(12),w.useDepthPacking&&d.enable(13),w.dithering&&d.enable(14),w.transmission&&d.enable(15),w.sheen&&d.enable(16),w.opaque&&d.enable(17),w.pointsUvs&&d.enable(18),w.decodeVideoTexture&&d.enable(19),w.decodeVideoTextureEmissive&&d.enable(20),w.alphaToCoverage&&d.enable(21),D.push(d.mask)}function C(D){const w=E[D.type];let F;if(w){const W=ca[w];F=hT.clone(W.uniforms)}else F=D.uniforms;return F}function B(D,w){let F;for(let W=0,$=g.length;W<$;W++){const ut=g[W];if(ut.cacheKey===w){F=ut,++F.usedTimes;break}}return F===void 0&&(F=new Pw(o,w,D,u),g.push(F)),F}function z(D){if(--D.usedTimes===0){const w=g.indexOf(D);g[w]=g[g.length-1],g.pop(),D.destroy()}}function L(D){p.remove(D)}function I(){p.dispose()}return{getParameters:M,getProgramCacheKey:_,getUniforms:C,acquireProgram:B,releaseProgram:z,releaseShaderCache:L,programs:g,dispose:I}}function Vw(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function u(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:u}}function Gw(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Xx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function qx(){const o=[];let e=0;const i=[],s=[],l=[];function u(){e=0,i.length=0,s.length=0,l.length=0}function h(v,y,S,E,b,M){let _=o[e];return _===void 0?(_={id:v.id,object:v,geometry:y,material:S,groupOrder:E,renderOrder:v.renderOrder,z:b,group:M},o[e]=_):(_.id=v.id,_.object=v,_.geometry=y,_.material=S,_.groupOrder=E,_.renderOrder=v.renderOrder,_.z=b,_.group=M),e++,_}function d(v,y,S,E,b,M){const _=h(v,y,S,E,b,M);S.transmission>0?s.push(_):S.transparent===!0?l.push(_):i.push(_)}function p(v,y,S,E,b,M){const _=h(v,y,S,E,b,M);S.transmission>0?s.unshift(_):S.transparent===!0?l.unshift(_):i.unshift(_)}function m(v,y){i.length>1&&i.sort(v||Gw),s.length>1&&s.sort(y||Xx),l.length>1&&l.sort(y||Xx)}function g(){for(let v=e,y=o.length;v<y;v++){const S=o[v];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:d,unshift:p,finish:g,sort:m}}function kw(){let o=new WeakMap;function e(s,l){const u=o.get(s);let h;return u===void 0?(h=new qx,o.set(s,[h])):l>=u.length?(h=new qx,u.push(h)):h=u[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function Xw(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new lt,color:new Ze};break;case"SpotLight":i={position:new lt,direction:new lt,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new lt,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":i={direction:new lt,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":i={color:new Ze,position:new lt,halfWidth:new lt,halfHeight:new lt};break}return o[e.id]=i,i}}}function qw(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let Yw=0;function Ww(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function jw(o){const e=new Xw,i=qw(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new lt);const l=new lt,u=new An,h=new An;function d(m){let g=0,v=0,y=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let S=0,E=0,b=0,M=0,_=0,U=0,N=0,C=0,B=0,z=0,L=0;m.sort(Ww);for(let D=0,w=m.length;D<w;D++){const F=m[D],W=F.color,$=F.intensity,ut=F.distance,ct=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)g+=W.r*$,v+=W.g*$,y+=W.b*$;else if(F.isLightProbe){for(let q=0;q<9;q++)s.probe[q].addScaledVector(F.sh.coefficients[q],$);L++}else if(F.isDirectionalLight){const q=e.get(F);if(q.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const st=F.shadow,k=i.get(F);k.shadowIntensity=st.intensity,k.shadowBias=st.bias,k.shadowNormalBias=st.normalBias,k.shadowRadius=st.radius,k.shadowMapSize=st.mapSize,s.directionalShadow[S]=k,s.directionalShadowMap[S]=ct,s.directionalShadowMatrix[S]=F.shadow.matrix,U++}s.directional[S]=q,S++}else if(F.isSpotLight){const q=e.get(F);q.position.setFromMatrixPosition(F.matrixWorld),q.color.copy(W).multiplyScalar($),q.distance=ut,q.coneCos=Math.cos(F.angle),q.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),q.decay=F.decay,s.spot[b]=q;const st=F.shadow;if(F.map&&(s.spotLightMap[B]=F.map,B++,st.updateMatrices(F),F.castShadow&&z++),s.spotLightMatrix[b]=st.matrix,F.castShadow){const k=i.get(F);k.shadowIntensity=st.intensity,k.shadowBias=st.bias,k.shadowNormalBias=st.normalBias,k.shadowRadius=st.radius,k.shadowMapSize=st.mapSize,s.spotShadow[b]=k,s.spotShadowMap[b]=ct,C++}b++}else if(F.isRectAreaLight){const q=e.get(F);q.color.copy(W).multiplyScalar($),q.halfWidth.set(F.width*.5,0,0),q.halfHeight.set(0,F.height*.5,0),s.rectArea[M]=q,M++}else if(F.isPointLight){const q=e.get(F);if(q.color.copy(F.color).multiplyScalar(F.intensity),q.distance=F.distance,q.decay=F.decay,F.castShadow){const st=F.shadow,k=i.get(F);k.shadowIntensity=st.intensity,k.shadowBias=st.bias,k.shadowNormalBias=st.normalBias,k.shadowRadius=st.radius,k.shadowMapSize=st.mapSize,k.shadowCameraNear=st.camera.near,k.shadowCameraFar=st.camera.far,s.pointShadow[E]=k,s.pointShadowMap[E]=ct,s.pointShadowMatrix[E]=F.shadow.matrix,N++}s.point[E]=q,E++}else if(F.isHemisphereLight){const q=e.get(F);q.skyColor.copy(F.color).multiplyScalar($),q.groundColor.copy(F.groundColor).multiplyScalar($),s.hemi[_]=q,_++}}M>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=It.LTC_FLOAT_1,s.rectAreaLTC2=It.LTC_FLOAT_2):(s.rectAreaLTC1=It.LTC_HALF_1,s.rectAreaLTC2=It.LTC_HALF_2)),s.ambient[0]=g,s.ambient[1]=v,s.ambient[2]=y;const I=s.hash;(I.directionalLength!==S||I.pointLength!==E||I.spotLength!==b||I.rectAreaLength!==M||I.hemiLength!==_||I.numDirectionalShadows!==U||I.numPointShadows!==N||I.numSpotShadows!==C||I.numSpotMaps!==B||I.numLightProbes!==L)&&(s.directional.length=S,s.spot.length=b,s.rectArea.length=M,s.point.length=E,s.hemi.length=_,s.directionalShadow.length=U,s.directionalShadowMap.length=U,s.pointShadow.length=N,s.pointShadowMap.length=N,s.spotShadow.length=C,s.spotShadowMap.length=C,s.directionalShadowMatrix.length=U,s.pointShadowMatrix.length=N,s.spotLightMatrix.length=C+B-z,s.spotLightMap.length=B,s.numSpotLightShadowsWithMaps=z,s.numLightProbes=L,I.directionalLength=S,I.pointLength=E,I.spotLength=b,I.rectAreaLength=M,I.hemiLength=_,I.numDirectionalShadows=U,I.numPointShadows=N,I.numSpotShadows=C,I.numSpotMaps=B,I.numLightProbes=L,s.version=Yw++)}function p(m,g){let v=0,y=0,S=0,E=0,b=0;const M=g.matrixWorldInverse;for(let _=0,U=m.length;_<U;_++){const N=m[_];if(N.isDirectionalLight){const C=s.directional[v];C.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(M),v++}else if(N.isSpotLight){const C=s.spot[S];C.position.setFromMatrixPosition(N.matrixWorld),C.position.applyMatrix4(M),C.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(M),S++}else if(N.isRectAreaLight){const C=s.rectArea[E];C.position.setFromMatrixPosition(N.matrixWorld),C.position.applyMatrix4(M),h.identity(),u.copy(N.matrixWorld),u.premultiply(M),h.extractRotation(u),C.halfWidth.set(N.width*.5,0,0),C.halfHeight.set(0,N.height*.5,0),C.halfWidth.applyMatrix4(h),C.halfHeight.applyMatrix4(h),E++}else if(N.isPointLight){const C=s.point[y];C.position.setFromMatrixPosition(N.matrixWorld),C.position.applyMatrix4(M),y++}else if(N.isHemisphereLight){const C=s.hemi[b];C.direction.setFromMatrixPosition(N.matrixWorld),C.direction.transformDirection(M),b++}}}return{setup:d,setupView:p,state:s}}function Yx(o){const e=new jw(o),i=[],s=[];function l(g){m.camera=g,i.length=0,s.length=0}function u(g){i.push(g)}function h(g){s.push(g)}function d(){e.setup(i)}function p(g){e.setupView(i,g)}const m={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:d,setupLightsView:p,pushLight:u,pushShadow:h}}function Zw(o){let e=new WeakMap;function i(l,u=0){const h=e.get(l);let d;return h===void 0?(d=new Yx(o),e.set(l,[d])):u>=h.length?(d=new Yx(o),h.push(d)):d=h[u],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const Kw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Jw(o,e,i){let s=new Uy;const l=new ge,u=new ge,h=new be,d=new TT({depthPacking:OE}),p=new bT,m={},g=i.maxTextureSize,v={[ws]:ri,[ri]:ws,[zi]:zi},y=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:Kw,fragmentShader:Qw}),S=y.clone();S.defines.HORIZONTAL_PASS=1;const E=new da;E.setAttribute("position",new Ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new nn(E,y),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cy;let _=this.type;this.render=function(z,L,I){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||z.length===0)return;const D=o.getRenderTarget(),w=o.getActiveCubeFace(),F=o.getActiveMipmapLevel(),W=o.state;W.setBlending(bs),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const $=_!==Pa&&this.type===Pa,ut=_===Pa&&this.type!==Pa;for(let ct=0,q=z.length;ct<q;ct++){const st=z[ct],k=st.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;l.copy(k.mapSize);const vt=k.getFrameExtents();if(l.multiply(vt),u.copy(k.mapSize),(l.x>g||l.y>g)&&(l.x>g&&(u.x=Math.floor(g/vt.x),l.x=u.x*vt.x,k.mapSize.x=u.x),l.y>g&&(u.y=Math.floor(g/vt.y),l.y=u.y*vt.y,k.mapSize.y=u.y)),k.map===null||$===!0||ut===!0){const Ht=this.type!==Pa?{minFilter:yi,magFilter:yi}:{};k.map!==null&&k.map.dispose(),k.map=new pr(l.x,l.y,Ht),k.map.texture.name=st.name+".shadowMap",k.camera.updateProjectionMatrix()}o.setRenderTarget(k.map),o.clear();const yt=k.getViewportCount();for(let Ht=0;Ht<yt;Ht++){const ae=k.getViewport(Ht);h.set(u.x*ae.x,u.y*ae.y,u.x*ae.z,u.y*ae.w),W.viewport(h),k.updateMatrices(st,Ht),s=k.getFrustum(),C(L,I,k.camera,st,this.type)}k.isPointLightShadow!==!0&&this.type===Pa&&U(k,I),k.needsUpdate=!1}_=this.type,M.needsUpdate=!1,o.setRenderTarget(D,w,F)};function U(z,L){const I=e.update(b);y.defines.VSM_SAMPLES!==z.blurSamples&&(y.defines.VSM_SAMPLES=z.blurSamples,S.defines.VSM_SAMPLES=z.blurSamples,y.needsUpdate=!0,S.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new pr(l.x,l.y)),y.uniforms.shadow_pass.value=z.map.texture,y.uniforms.resolution.value=z.mapSize,y.uniforms.radius.value=z.radius,o.setRenderTarget(z.mapPass),o.clear(),o.renderBufferDirect(L,null,I,y,b,null),S.uniforms.shadow_pass.value=z.mapPass.texture,S.uniforms.resolution.value=z.mapSize,S.uniforms.radius.value=z.radius,o.setRenderTarget(z.map),o.clear(),o.renderBufferDirect(L,null,I,S,b,null)}function N(z,L,I,D){let w=null;const F=I.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(F!==void 0)w=F;else if(w=I.isPointLight===!0?p:d,o.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const W=w.uuid,$=L.uuid;let ut=m[W];ut===void 0&&(ut={},m[W]=ut);let ct=ut[$];ct===void 0&&(ct=w.clone(),ut[$]=ct,L.addEventListener("dispose",B)),w=ct}if(w.visible=L.visible,w.wireframe=L.wireframe,D===Pa?w.side=L.shadowSide!==null?L.shadowSide:L.side:w.side=L.shadowSide!==null?L.shadowSide:v[L.side],w.alphaMap=L.alphaMap,w.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,w.map=L.map,w.clipShadows=L.clipShadows,w.clippingPlanes=L.clippingPlanes,w.clipIntersection=L.clipIntersection,w.displacementMap=L.displacementMap,w.displacementScale=L.displacementScale,w.displacementBias=L.displacementBias,w.wireframeLinewidth=L.wireframeLinewidth,w.linewidth=L.linewidth,I.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const W=o.properties.get(w);W.light=I}return w}function C(z,L,I,D,w){if(z.visible===!1)return;if(z.layers.test(L.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&w===Pa)&&(!z.frustumCulled||s.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,z.matrixWorld);const $=e.update(z),ut=z.material;if(Array.isArray(ut)){const ct=$.groups;for(let q=0,st=ct.length;q<st;q++){const k=ct[q],vt=ut[k.materialIndex];if(vt&&vt.visible){const yt=N(z,vt,D,w);z.onBeforeShadow(o,z,L,I,$,yt,k),o.renderBufferDirect(I,null,$,yt,z,k),z.onAfterShadow(o,z,L,I,$,yt,k)}}}else if(ut.visible){const ct=N(z,ut,D,w);z.onBeforeShadow(o,z,L,I,$,ct,null),o.renderBufferDirect(I,null,$,ct,z,null),z.onAfterShadow(o,z,L,I,$,ct,null)}}const W=z.children;for(let $=0,ut=W.length;$<ut;$++)C(W[$],L,I,D,w)}function B(z){z.target.removeEventListener("dispose",B);for(const I in m){const D=m[I],w=z.target.uuid;w in D&&(D[w].dispose(),delete D[w])}}}const $w={[Ap]:wp,[Rp]:Np,[Cp]:Up,[Ao]:Dp,[wp]:Ap,[Np]:Rp,[Up]:Cp,[Dp]:Ao};function tR(o,e){function i(){let X=!1;const wt=new be;let Nt=null;const Xt=new be(0,0,0,0);return{setMask:function(Tt){Nt!==Tt&&!X&&(o.colorMask(Tt,Tt,Tt,Tt),Nt=Tt)},setLocked:function(Tt){X=Tt},setClear:function(Tt,xt,Zt,de,Ye){Ye===!0&&(Tt*=de,xt*=de,Zt*=de),wt.set(Tt,xt,Zt,de),Xt.equals(wt)===!1&&(o.clearColor(Tt,xt,Zt,de),Xt.copy(wt))},reset:function(){X=!1,Nt=null,Xt.set(-1,0,0,0)}}}function s(){let X=!1,wt=!1,Nt=null,Xt=null,Tt=null;return{setReversed:function(xt){if(wt!==xt){const Zt=e.get("EXT_clip_control");xt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),wt=xt;const de=Tt;Tt=null,this.setClear(de)}},getReversed:function(){return wt},setTest:function(xt){xt?rt(o.DEPTH_TEST):Mt(o.DEPTH_TEST)},setMask:function(xt){Nt!==xt&&!X&&(o.depthMask(xt),Nt=xt)},setFunc:function(xt){if(wt&&(xt=$w[xt]),Xt!==xt){switch(xt){case Ap:o.depthFunc(o.NEVER);break;case wp:o.depthFunc(o.ALWAYS);break;case Rp:o.depthFunc(o.LESS);break;case Ao:o.depthFunc(o.LEQUAL);break;case Cp:o.depthFunc(o.EQUAL);break;case Dp:o.depthFunc(o.GEQUAL);break;case Np:o.depthFunc(o.GREATER);break;case Up:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Xt=xt}},setLocked:function(xt){X=xt},setClear:function(xt){Tt!==xt&&(wt&&(xt=1-xt),o.clearDepth(xt),Tt=xt)},reset:function(){X=!1,Nt=null,Xt=null,Tt=null,wt=!1}}}function l(){let X=!1,wt=null,Nt=null,Xt=null,Tt=null,xt=null,Zt=null,de=null,Ye=null;return{setTest:function(Ae){X||(Ae?rt(o.STENCIL_TEST):Mt(o.STENCIL_TEST))},setMask:function(Ae){wt!==Ae&&!X&&(o.stencilMask(Ae),wt=Ae)},setFunc:function(Ae,ln,En){(Nt!==Ae||Xt!==ln||Tt!==En)&&(o.stencilFunc(Ae,ln,En),Nt=Ae,Xt=ln,Tt=En)},setOp:function(Ae,ln,En){(xt!==Ae||Zt!==ln||de!==En)&&(o.stencilOp(Ae,ln,En),xt=Ae,Zt=ln,de=En)},setLocked:function(Ae){X=Ae},setClear:function(Ae){Ye!==Ae&&(o.clearStencil(Ae),Ye=Ae)},reset:function(){X=!1,wt=null,Nt=null,Xt=null,Tt=null,xt=null,Zt=null,de=null,Ye=null}}}const u=new i,h=new s,d=new l,p=new WeakMap,m=new WeakMap;let g={},v={},y=new WeakMap,S=[],E=null,b=!1,M=null,_=null,U=null,N=null,C=null,B=null,z=null,L=new Ze(0,0,0),I=0,D=!1,w=null,F=null,W=null,$=null,ut=null;const ct=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,st=0;const k=o.getParameter(o.VERSION);k.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(k)[1]),q=st>=1):k.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),q=st>=2);let vt=null,yt={};const Ht=o.getParameter(o.SCISSOR_BOX),ae=o.getParameter(o.VIEWPORT),oe=new be().fromArray(Ht),V=new be().fromArray(ae);function dt(X,wt,Nt,Xt){const Tt=new Uint8Array(4),xt=o.createTexture();o.bindTexture(X,xt),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Zt=0;Zt<Nt;Zt++)X===o.TEXTURE_3D||X===o.TEXTURE_2D_ARRAY?o.texImage3D(wt,0,o.RGBA,1,1,Xt,0,o.RGBA,o.UNSIGNED_BYTE,Tt):o.texImage2D(wt+Zt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Tt);return xt}const tt={};tt[o.TEXTURE_2D]=dt(o.TEXTURE_2D,o.TEXTURE_2D,1),tt[o.TEXTURE_CUBE_MAP]=dt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[o.TEXTURE_2D_ARRAY]=dt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),tt[o.TEXTURE_3D]=dt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),h.setClear(1),d.setClear(0),rt(o.DEPTH_TEST),h.setFunc(Ao),$t(!1),Ot(J_),rt(o.CULL_FACE),qe(bs);function rt(X){g[X]!==!0&&(o.enable(X),g[X]=!0)}function Mt(X){g[X]!==!1&&(o.disable(X),g[X]=!1)}function Ut(X,wt){return v[X]!==wt?(o.bindFramebuffer(X,wt),v[X]=wt,X===o.DRAW_FRAMEBUFFER&&(v[o.FRAMEBUFFER]=wt),X===o.FRAMEBUFFER&&(v[o.DRAW_FRAMEBUFFER]=wt),!0):!1}function Rt(X,wt){let Nt=S,Xt=!1;if(X){Nt=y.get(wt),Nt===void 0&&(Nt=[],y.set(wt,Nt));const Tt=X.textures;if(Nt.length!==Tt.length||Nt[0]!==o.COLOR_ATTACHMENT0){for(let xt=0,Zt=Tt.length;xt<Zt;xt++)Nt[xt]=o.COLOR_ATTACHMENT0+xt;Nt.length=Tt.length,Xt=!0}}else Nt[0]!==o.BACK&&(Nt[0]=o.BACK,Xt=!0);Xt&&o.drawBuffers(Nt)}function Et(X){return E!==X?(o.useProgram(X),E=X,!0):!1}const qt={[Es]:o.FUNC_ADD,[oE]:o.FUNC_SUBTRACT,[lE]:o.FUNC_REVERSE_SUBTRACT};qt[cE]=o.MIN,qt[uE]=o.MAX;const H={[fE]:o.ZERO,[qu]:o.ONE,[hE]:o.SRC_COLOR,[bp]:o.SRC_ALPHA,[_E]:o.SRC_ALPHA_SATURATE,[vE]:o.DST_COLOR,[pE]:o.DST_ALPHA,[dE]:o.ONE_MINUS_SRC_COLOR,[Pl]:o.ONE_MINUS_SRC_ALPHA,[gE]:o.ONE_MINUS_DST_COLOR,[mE]:o.ONE_MINUS_DST_ALPHA,[xE]:o.CONSTANT_COLOR,[yE]:o.ONE_MINUS_CONSTANT_COLOR,[SE]:o.CONSTANT_ALPHA,[ME]:o.ONE_MINUS_CONSTANT_ALPHA};function qe(X,wt,Nt,Xt,Tt,xt,Zt,de,Ye,Ae){if(X===bs){b===!0&&(Mt(o.BLEND),b=!1);return}if(b===!1&&(rt(o.BLEND),b=!0),X!==uy){if(X!==M||Ae!==D){if((_!==Es||C!==Es)&&(o.blendEquation(o.FUNC_ADD),_=Es,C=Es),Ae)switch(X){case To:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case $_:o.blendFunc(o.ONE,o.ONE);break;case tx:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case ex:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case To:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case $_:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case tx:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ex:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}U=null,N=null,B=null,z=null,L.set(0,0,0),I=0,M=X,D=Ae}return}Tt=Tt||wt,xt=xt||Nt,Zt=Zt||Xt,(wt!==_||Tt!==C)&&(o.blendEquationSeparate(qt[wt],qt[Tt]),_=wt,C=Tt),(Nt!==U||Xt!==N||xt!==B||Zt!==z)&&(o.blendFuncSeparate(H[Nt],H[Xt],H[xt],H[Zt]),U=Nt,N=Xt,B=xt,z=Zt),(de.equals(L)===!1||Ye!==I)&&(o.blendColor(de.r,de.g,de.b,Ye),L.copy(de),I=Ye),M=X,D=!1}function ue(X,wt){X.side===zi?Mt(o.CULL_FACE):rt(o.CULL_FACE);let Nt=X.side===ri;wt&&(Nt=!Nt),$t(Nt),X.blending===To&&X.transparent===!1?qe(bs):qe(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),h.setFunc(X.depthFunc),h.setTest(X.depthTest),h.setMask(X.depthWrite),u.setMask(X.colorWrite);const Xt=X.stencilWrite;d.setTest(Xt),Xt&&(d.setMask(X.stencilWriteMask),d.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),d.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Gt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?rt(o.SAMPLE_ALPHA_TO_COVERAGE):Mt(o.SAMPLE_ALPHA_TO_COVERAGE)}function $t(X){w!==X&&(X?o.frontFace(o.CW):o.frontFace(o.CCW),w=X)}function Ot(X){X!==aE?(rt(o.CULL_FACE),X!==F&&(X===J_?o.cullFace(o.BACK):X===sE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Mt(o.CULL_FACE),F=X}function le(X){X!==W&&(q&&o.lineWidth(X),W=X)}function Gt(X,wt,Nt){X?(rt(o.POLYGON_OFFSET_FILL),($!==wt||ut!==Nt)&&(o.polygonOffset(wt,Nt),$=wt,ut=Nt)):Mt(o.POLYGON_OFFSET_FILL)}function fe(X){X?rt(o.SCISSOR_TEST):Mt(o.SCISSOR_TEST)}function Ke(X){X===void 0&&(X=o.TEXTURE0+ct-1),vt!==X&&(o.activeTexture(X),vt=X)}function Je(X,wt,Nt){Nt===void 0&&(vt===null?Nt=o.TEXTURE0+ct-1:Nt=vt);let Xt=yt[Nt];Xt===void 0&&(Xt={type:void 0,texture:void 0},yt[Nt]=Xt),(Xt.type!==X||Xt.texture!==wt)&&(vt!==Nt&&(o.activeTexture(Nt),vt=Nt),o.bindTexture(X,wt||tt[X]),Xt.type=X,Xt.texture=wt)}function O(){const X=yt[vt];X!==void 0&&X.type!==void 0&&(o.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function A(){try{o.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function at(){try{o.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function gt(){try{o.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function St(){try{o.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function pt(){try{o.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Yt(){try{o.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ct(){try{o.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Kt(){try{o.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Jt(){try{o.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function At(){try{o.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function zt(X){oe.equals(X)===!1&&(o.scissor(X.x,X.y,X.z,X.w),oe.copy(X))}function re(X){V.equals(X)===!1&&(o.viewport(X.x,X.y,X.z,X.w),V.copy(X))}function Qt(X,wt){let Nt=m.get(wt);Nt===void 0&&(Nt=new WeakMap,m.set(wt,Nt));let Xt=Nt.get(X);Xt===void 0&&(Xt=o.getUniformBlockIndex(wt,X.name),Nt.set(X,Xt))}function Pt(X,wt){const Xt=m.get(wt).get(X);p.get(wt)!==Xt&&(o.uniformBlockBinding(wt,Xt,X.__bindingPointIndex),p.set(wt,Xt))}function pe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),g={},vt=null,yt={},v={},y=new WeakMap,S=[],E=null,b=!1,M=null,_=null,U=null,N=null,C=null,B=null,z=null,L=new Ze(0,0,0),I=0,D=!1,w=null,F=null,W=null,$=null,ut=null,oe.set(0,0,o.canvas.width,o.canvas.height),V.set(0,0,o.canvas.width,o.canvas.height),u.reset(),h.reset(),d.reset()}return{buffers:{color:u,depth:h,stencil:d},enable:rt,disable:Mt,bindFramebuffer:Ut,drawBuffers:Rt,useProgram:Et,setBlending:qe,setMaterial:ue,setFlipSided:$t,setCullFace:Ot,setLineWidth:le,setPolygonOffset:Gt,setScissorTest:fe,activeTexture:Ke,bindTexture:Je,unbindTexture:O,compressedTexImage2D:A,compressedTexImage3D:at,texImage2D:Jt,texImage3D:At,updateUBOMapping:Qt,uniformBlockBinding:Pt,texStorage2D:Ct,texStorage3D:Kt,texSubImage2D:gt,texSubImage3D:St,compressedTexSubImage2D:pt,compressedTexSubImage3D:Yt,scissor:zt,viewport:re,reset:pe}}function eR(o,e,i,s,l,u,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new ge,g=new WeakMap;let v;const y=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(O,A){return S?new OffscreenCanvas(O,A):Ku("canvas")}function b(O,A,at){let gt=1;const St=Je(O);if((St.width>at||St.height>at)&&(gt=at/Math.max(St.width,St.height)),gt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const pt=Math.floor(gt*St.width),Yt=Math.floor(gt*St.height);v===void 0&&(v=E(pt,Yt));const Ct=A?E(pt,Yt):v;return Ct.width=pt,Ct.height=Yt,Ct.getContext("2d").drawImage(O,0,0,pt,Yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+pt+"x"+Yt+")."),Ct}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),O;return O}function M(O){return O.generateMipmaps}function _(O){o.generateMipmap(O)}function U(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function N(O,A,at,gt,St=!1){if(O!==null){if(o[O]!==void 0)return o[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let pt=A;if(A===o.RED&&(at===o.FLOAT&&(pt=o.R32F),at===o.HALF_FLOAT&&(pt=o.R16F),at===o.UNSIGNED_BYTE&&(pt=o.R8)),A===o.RED_INTEGER&&(at===o.UNSIGNED_BYTE&&(pt=o.R8UI),at===o.UNSIGNED_SHORT&&(pt=o.R16UI),at===o.UNSIGNED_INT&&(pt=o.R32UI),at===o.BYTE&&(pt=o.R8I),at===o.SHORT&&(pt=o.R16I),at===o.INT&&(pt=o.R32I)),A===o.RG&&(at===o.FLOAT&&(pt=o.RG32F),at===o.HALF_FLOAT&&(pt=o.RG16F),at===o.UNSIGNED_BYTE&&(pt=o.RG8)),A===o.RG_INTEGER&&(at===o.UNSIGNED_BYTE&&(pt=o.RG8UI),at===o.UNSIGNED_SHORT&&(pt=o.RG16UI),at===o.UNSIGNED_INT&&(pt=o.RG32UI),at===o.BYTE&&(pt=o.RG8I),at===o.SHORT&&(pt=o.RG16I),at===o.INT&&(pt=o.RG32I)),A===o.RGB_INTEGER&&(at===o.UNSIGNED_BYTE&&(pt=o.RGB8UI),at===o.UNSIGNED_SHORT&&(pt=o.RGB16UI),at===o.UNSIGNED_INT&&(pt=o.RGB32UI),at===o.BYTE&&(pt=o.RGB8I),at===o.SHORT&&(pt=o.RGB16I),at===o.INT&&(pt=o.RGB32I)),A===o.RGBA_INTEGER&&(at===o.UNSIGNED_BYTE&&(pt=o.RGBA8UI),at===o.UNSIGNED_SHORT&&(pt=o.RGBA16UI),at===o.UNSIGNED_INT&&(pt=o.RGBA32UI),at===o.BYTE&&(pt=o.RGBA8I),at===o.SHORT&&(pt=o.RGBA16I),at===o.INT&&(pt=o.RGBA32I)),A===o.RGB&&(at===o.UNSIGNED_INT_5_9_9_9_REV&&(pt=o.RGB9_E5),at===o.UNSIGNED_INT_10F_11F_11F_REV&&(pt=o.R11F_G11F_B10F)),A===o.RGBA){const Yt=St?ju:ze.getTransfer(gt);at===o.FLOAT&&(pt=o.RGBA32F),at===o.HALF_FLOAT&&(pt=o.RGBA16F),at===o.UNSIGNED_BYTE&&(pt=Yt===je?o.SRGB8_ALPHA8:o.RGBA8),at===o.UNSIGNED_SHORT_4_4_4_4&&(pt=o.RGBA4),at===o.UNSIGNED_SHORT_5_5_5_1&&(pt=o.RGB5_A1)}return(pt===o.R16F||pt===o.R32F||pt===o.RG16F||pt===o.RG32F||pt===o.RGBA16F||pt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),pt}function C(O,A){let at;return O?A===null||A===fr||A===Il?at=o.DEPTH24_STENCIL8:A===Ba?at=o.DEPTH32F_STENCIL8:A===Bl&&(at=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===fr||A===Il?at=o.DEPTH_COMPONENT24:A===Ba?at=o.DEPTH_COMPONENT32F:A===Bl&&(at=o.DEPTH_COMPONENT16),at}function B(O,A){return M(O)===!0||O.isFramebufferTexture&&O.minFilter!==yi&&O.minFilter!==xi?Math.log2(Math.max(A.width,A.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?A.mipmaps.length:1}function z(O){const A=O.target;A.removeEventListener("dispose",z),I(A),A.isVideoTexture&&g.delete(A)}function L(O){const A=O.target;A.removeEventListener("dispose",L),w(A)}function I(O){const A=s.get(O);if(A.__webglInit===void 0)return;const at=O.source,gt=y.get(at);if(gt){const St=gt[A.__cacheKey];St.usedTimes--,St.usedTimes===0&&D(O),Object.keys(gt).length===0&&y.delete(at)}s.remove(O)}function D(O){const A=s.get(O);o.deleteTexture(A.__webglTexture);const at=O.source,gt=y.get(at);delete gt[A.__cacheKey],h.memory.textures--}function w(O){const A=s.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),s.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(A.__webglFramebuffer[gt]))for(let St=0;St<A.__webglFramebuffer[gt].length;St++)o.deleteFramebuffer(A.__webglFramebuffer[gt][St]);else o.deleteFramebuffer(A.__webglFramebuffer[gt]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[gt])}else{if(Array.isArray(A.__webglFramebuffer))for(let gt=0;gt<A.__webglFramebuffer.length;gt++)o.deleteFramebuffer(A.__webglFramebuffer[gt]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let gt=0;gt<A.__webglColorRenderbuffer.length;gt++)A.__webglColorRenderbuffer[gt]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[gt]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const at=O.textures;for(let gt=0,St=at.length;gt<St;gt++){const pt=s.get(at[gt]);pt.__webglTexture&&(o.deleteTexture(pt.__webglTexture),h.memory.textures--),s.remove(at[gt])}s.remove(O)}let F=0;function W(){F=0}function $(){const O=F;return O>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+l.maxTextures),F+=1,O}function ut(O){const A=[];return A.push(O.wrapS),A.push(O.wrapT),A.push(O.wrapR||0),A.push(O.magFilter),A.push(O.minFilter),A.push(O.anisotropy),A.push(O.internalFormat),A.push(O.format),A.push(O.type),A.push(O.generateMipmaps),A.push(O.premultiplyAlpha),A.push(O.flipY),A.push(O.unpackAlignment),A.push(O.colorSpace),A.join()}function ct(O,A){const at=s.get(O);if(O.isVideoTexture&&fe(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&at.__version!==O.version){const gt=O.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(at,O,A);return}}else O.isExternalTexture&&(at.__webglTexture=O.sourceTexture?O.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,at.__webglTexture,o.TEXTURE0+A)}function q(O,A){const at=s.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&at.__version!==O.version){tt(at,O,A);return}i.bindTexture(o.TEXTURE_2D_ARRAY,at.__webglTexture,o.TEXTURE0+A)}function st(O,A){const at=s.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&at.__version!==O.version){tt(at,O,A);return}i.bindTexture(o.TEXTURE_3D,at.__webglTexture,o.TEXTURE0+A)}function k(O,A){const at=s.get(O);if(O.version>0&&at.__version!==O.version){rt(at,O,A);return}i.bindTexture(o.TEXTURE_CUBE_MAP,at.__webglTexture,o.TEXTURE0+A)}const vt={[Yu]:o.REPEAT,[cr]:o.CLAMP_TO_EDGE,[Wu]:o.MIRRORED_REPEAT},yt={[yi]:o.NEAREST,[UE]:o.NEAREST_MIPMAP_NEAREST,[gu]:o.NEAREST_MIPMAP_LINEAR,[xi]:o.LINEAR,[Vd]:o.LINEAR_MIPMAP_NEAREST,[fa]:o.LINEAR_MIPMAP_LINEAR},Ht={[BE]:o.NEVER,[kE]:o.ALWAYS,[IE]:o.LESS,[Sy]:o.LEQUAL,[FE]:o.EQUAL,[GE]:o.GEQUAL,[HE]:o.GREATER,[VE]:o.NOTEQUAL};function ae(O,A){if(A.type===Ba&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===xi||A.magFilter===Vd||A.magFilter===gu||A.magFilter===fa||A.minFilter===xi||A.minFilter===Vd||A.minFilter===gu||A.minFilter===fa)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,vt[A.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,vt[A.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,vt[A.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,yt[A.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,yt[A.minFilter]),A.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,Ht[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===yi||A.minFilter!==gu&&A.minFilter!==fa||A.type===Ba&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const at=e.get("EXT_texture_filter_anisotropic");o.texParameterf(O,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,l.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function oe(O,A){let at=!1;O.__webglInit===void 0&&(O.__webglInit=!0,A.addEventListener("dispose",z));const gt=A.source;let St=y.get(gt);St===void 0&&(St={},y.set(gt,St));const pt=ut(A);if(pt!==O.__cacheKey){St[pt]===void 0&&(St[pt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,at=!0),St[pt].usedTimes++;const Yt=St[O.__cacheKey];Yt!==void 0&&(St[O.__cacheKey].usedTimes--,Yt.usedTimes===0&&D(A)),O.__cacheKey=pt,O.__webglTexture=St[pt].texture}return at}function V(O,A,at){return Math.floor(Math.floor(O/at)/A)}function dt(O,A,at,gt){const pt=O.updateRanges;if(pt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,A.width,A.height,at,gt,A.data);else{pt.sort((At,zt)=>At.start-zt.start);let Yt=0;for(let At=1;At<pt.length;At++){const zt=pt[Yt],re=pt[At],Qt=zt.start+zt.count,Pt=V(re.start,A.width,4),pe=V(zt.start,A.width,4);re.start<=Qt+1&&Pt===pe&&V(re.start+re.count-1,A.width,4)===Pt?zt.count=Math.max(zt.count,re.start+re.count-zt.start):(++Yt,pt[Yt]=re)}pt.length=Yt+1;const Ct=o.getParameter(o.UNPACK_ROW_LENGTH),Kt=o.getParameter(o.UNPACK_SKIP_PIXELS),Jt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,A.width);for(let At=0,zt=pt.length;At<zt;At++){const re=pt[At],Qt=Math.floor(re.start/4),Pt=Math.ceil(re.count/4),pe=Qt%A.width,X=Math.floor(Qt/A.width),wt=Pt,Nt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,pe),o.pixelStorei(o.UNPACK_SKIP_ROWS,X),i.texSubImage2D(o.TEXTURE_2D,0,pe,X,wt,Nt,at,gt,A.data)}O.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Ct),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Kt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Jt)}}function tt(O,A,at){let gt=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(gt=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(gt=o.TEXTURE_3D);const St=oe(O,A),pt=A.source;i.bindTexture(gt,O.__webglTexture,o.TEXTURE0+at);const Yt=s.get(pt);if(pt.version!==Yt.__version||St===!0){i.activeTexture(o.TEXTURE0+at);const Ct=ze.getPrimaries(ze.workingColorSpace),Kt=A.colorSpace===ua?null:ze.getPrimaries(A.colorSpace),Jt=A.colorSpace===ua||Ct===Kt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let At=b(A.image,!1,l.maxTextureSize);At=Ke(A,At);const zt=u.convert(A.format,A.colorSpace),re=u.convert(A.type);let Qt=N(A.internalFormat,zt,re,A.colorSpace,A.isVideoTexture);ae(gt,A);let Pt;const pe=A.mipmaps,X=A.isVideoTexture!==!0,wt=Yt.__version===void 0||St===!0,Nt=pt.dataReady,Xt=B(A,At);if(A.isDepthTexture)Qt=C(A.format===Hl,A.type),wt&&(X?i.texStorage2D(o.TEXTURE_2D,1,Qt,At.width,At.height):i.texImage2D(o.TEXTURE_2D,0,Qt,At.width,At.height,0,zt,re,null));else if(A.isDataTexture)if(pe.length>0){X&&wt&&i.texStorage2D(o.TEXTURE_2D,Xt,Qt,pe[0].width,pe[0].height);for(let Tt=0,xt=pe.length;Tt<xt;Tt++)Pt=pe[Tt],X?Nt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,Pt.width,Pt.height,zt,re,Pt.data):i.texImage2D(o.TEXTURE_2D,Tt,Qt,Pt.width,Pt.height,0,zt,re,Pt.data);A.generateMipmaps=!1}else X?(wt&&i.texStorage2D(o.TEXTURE_2D,Xt,Qt,At.width,At.height),Nt&&dt(A,At,zt,re)):i.texImage2D(o.TEXTURE_2D,0,Qt,At.width,At.height,0,zt,re,At.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){X&&wt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Xt,Qt,pe[0].width,pe[0].height,At.depth);for(let Tt=0,xt=pe.length;Tt<xt;Tt++)if(Pt=pe[Tt],A.format!==Pi)if(zt!==null)if(X){if(Nt)if(A.layerUpdates.size>0){const Zt=Mx(Pt.width,Pt.height,A.format,A.type);for(const de of A.layerUpdates){const Ye=Pt.data.subarray(de*Zt/Pt.data.BYTES_PER_ELEMENT,(de+1)*Zt/Pt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,de,Pt.width,Pt.height,1,zt,Ye)}A.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,Pt.width,Pt.height,At.depth,zt,Pt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Tt,Qt,Pt.width,Pt.height,At.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Nt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,Pt.width,Pt.height,At.depth,zt,re,Pt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Tt,Qt,Pt.width,Pt.height,At.depth,0,zt,re,Pt.data)}else{X&&wt&&i.texStorage2D(o.TEXTURE_2D,Xt,Qt,pe[0].width,pe[0].height);for(let Tt=0,xt=pe.length;Tt<xt;Tt++)Pt=pe[Tt],A.format!==Pi?zt!==null?X?Nt&&i.compressedTexSubImage2D(o.TEXTURE_2D,Tt,0,0,Pt.width,Pt.height,zt,Pt.data):i.compressedTexImage2D(o.TEXTURE_2D,Tt,Qt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Nt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,Pt.width,Pt.height,zt,re,Pt.data):i.texImage2D(o.TEXTURE_2D,Tt,Qt,Pt.width,Pt.height,0,zt,re,Pt.data)}else if(A.isDataArrayTexture)if(X){if(wt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Xt,Qt,At.width,At.height,At.depth),Nt)if(A.layerUpdates.size>0){const Tt=Mx(At.width,At.height,A.format,A.type);for(const xt of A.layerUpdates){const Zt=At.data.subarray(xt*Tt/At.data.BYTES_PER_ELEMENT,(xt+1)*Tt/At.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,xt,At.width,At.height,1,zt,re,Zt)}A.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,zt,re,At.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Qt,At.width,At.height,At.depth,0,zt,re,At.data);else if(A.isData3DTexture)X?(wt&&i.texStorage3D(o.TEXTURE_3D,Xt,Qt,At.width,At.height,At.depth),Nt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,zt,re,At.data)):i.texImage3D(o.TEXTURE_3D,0,Qt,At.width,At.height,At.depth,0,zt,re,At.data);else if(A.isFramebufferTexture){if(wt)if(X)i.texStorage2D(o.TEXTURE_2D,Xt,Qt,At.width,At.height);else{let Tt=At.width,xt=At.height;for(let Zt=0;Zt<Xt;Zt++)i.texImage2D(o.TEXTURE_2D,Zt,Qt,Tt,xt,0,zt,re,null),Tt>>=1,xt>>=1}}else if(pe.length>0){if(X&&wt){const Tt=Je(pe[0]);i.texStorage2D(o.TEXTURE_2D,Xt,Qt,Tt.width,Tt.height)}for(let Tt=0,xt=pe.length;Tt<xt;Tt++)Pt=pe[Tt],X?Nt&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,zt,re,Pt):i.texImage2D(o.TEXTURE_2D,Tt,Qt,zt,re,Pt);A.generateMipmaps=!1}else if(X){if(wt){const Tt=Je(At);i.texStorage2D(o.TEXTURE_2D,Xt,Qt,Tt.width,Tt.height)}Nt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,zt,re,At)}else i.texImage2D(o.TEXTURE_2D,0,Qt,zt,re,At);M(A)&&_(gt),Yt.__version=pt.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function rt(O,A,at){if(A.image.length!==6)return;const gt=oe(O,A),St=A.source;i.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+at);const pt=s.get(St);if(St.version!==pt.__version||gt===!0){i.activeTexture(o.TEXTURE0+at);const Yt=ze.getPrimaries(ze.workingColorSpace),Ct=A.colorSpace===ua?null:ze.getPrimaries(A.colorSpace),Kt=A.colorSpace===ua||Yt===Ct?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);const Jt=A.isCompressedTexture||A.image[0].isCompressedTexture,At=A.image[0]&&A.image[0].isDataTexture,zt=[];for(let xt=0;xt<6;xt++)!Jt&&!At?zt[xt]=b(A.image[xt],!0,l.maxCubemapSize):zt[xt]=At?A.image[xt].image:A.image[xt],zt[xt]=Ke(A,zt[xt]);const re=zt[0],Qt=u.convert(A.format,A.colorSpace),Pt=u.convert(A.type),pe=N(A.internalFormat,Qt,Pt,A.colorSpace),X=A.isVideoTexture!==!0,wt=pt.__version===void 0||gt===!0,Nt=St.dataReady;let Xt=B(A,re);ae(o.TEXTURE_CUBE_MAP,A);let Tt;if(Jt){X&&wt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Xt,pe,re.width,re.height);for(let xt=0;xt<6;xt++){Tt=zt[xt].mipmaps;for(let Zt=0;Zt<Tt.length;Zt++){const de=Tt[Zt];A.format!==Pi?Qt!==null?X?Nt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt,0,0,de.width,de.height,Qt,de.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt,pe,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Nt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt,0,0,de.width,de.height,Qt,Pt,de.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt,pe,de.width,de.height,0,Qt,Pt,de.data)}}}else{if(Tt=A.mipmaps,X&&wt){Tt.length>0&&Xt++;const xt=Je(zt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Xt,pe,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(At){X?Nt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,zt[xt].width,zt[xt].height,Qt,Pt,zt[xt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,pe,zt[xt].width,zt[xt].height,0,Qt,Pt,zt[xt].data);for(let Zt=0;Zt<Tt.length;Zt++){const Ye=Tt[Zt].image[xt].image;X?Nt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt+1,0,0,Ye.width,Ye.height,Qt,Pt,Ye.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt+1,pe,Ye.width,Ye.height,0,Qt,Pt,Ye.data)}}else{X?Nt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Qt,Pt,zt[xt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,pe,Qt,Pt,zt[xt]);for(let Zt=0;Zt<Tt.length;Zt++){const de=Tt[Zt];X?Nt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt+1,0,0,Qt,Pt,de.image[xt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt+1,pe,Qt,Pt,de.image[xt])}}}M(A)&&_(o.TEXTURE_CUBE_MAP),pt.__version=St.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function Mt(O,A,at,gt,St,pt){const Yt=u.convert(at.format,at.colorSpace),Ct=u.convert(at.type),Kt=N(at.internalFormat,Yt,Ct,at.colorSpace),Jt=s.get(A),At=s.get(at);if(At.__renderTarget=A,!Jt.__hasExternalTextures){const zt=Math.max(1,A.width>>pt),re=Math.max(1,A.height>>pt);St===o.TEXTURE_3D||St===o.TEXTURE_2D_ARRAY?i.texImage3D(St,pt,Kt,zt,re,A.depth,0,Yt,Ct,null):i.texImage2D(St,pt,Kt,zt,re,0,Yt,Ct,null)}i.bindFramebuffer(o.FRAMEBUFFER,O),Gt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,gt,St,At.__webglTexture,0,le(A)):(St===o.TEXTURE_2D||St>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,gt,St,At.__webglTexture,pt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ut(O,A,at){if(o.bindRenderbuffer(o.RENDERBUFFER,O),A.depthBuffer){const gt=A.depthTexture,St=gt&&gt.isDepthTexture?gt.type:null,pt=C(A.stencilBuffer,St),Yt=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ct=le(A);Gt(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ct,pt,A.width,A.height):at?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ct,pt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,pt,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Yt,o.RENDERBUFFER,O)}else{const gt=A.textures;for(let St=0;St<gt.length;St++){const pt=gt[St],Yt=u.convert(pt.format,pt.colorSpace),Ct=u.convert(pt.type),Kt=N(pt.internalFormat,Yt,Ct,pt.colorSpace),Jt=le(A);at&&Gt(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Jt,Kt,A.width,A.height):Gt(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Jt,Kt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,Kt,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Rt(O,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,O),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const gt=s.get(A.depthTexture);gt.__renderTarget=A,(!gt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ct(A.depthTexture,0);const St=gt.__webglTexture,pt=le(A);if(A.depthTexture.format===Fl)Gt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0);else if(A.depthTexture.format===Hl)Gt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function Et(O){const A=s.get(O),at=O.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==O.depthTexture){const gt=O.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),gt){const St=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,gt.removeEventListener("dispose",St)};gt.addEventListener("dispose",St),A.__depthDisposeCallback=St}A.__boundDepthTexture=gt}if(O.depthTexture&&!A.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");const gt=O.texture.mipmaps;gt&&gt.length>0?Rt(A.__webglFramebuffer[0],O):Rt(A.__webglFramebuffer,O)}else if(at){A.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[gt]),A.__webglDepthbuffer[gt]===void 0)A.__webglDepthbuffer[gt]=o.createRenderbuffer(),Ut(A.__webglDepthbuffer[gt],O,!1);else{const St=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=A.__webglDepthbuffer[gt];o.bindRenderbuffer(o.RENDERBUFFER,pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,pt)}}else{const gt=O.texture.mipmaps;if(gt&&gt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),Ut(A.__webglDepthbuffer,O,!1);else{const St=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,pt)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function qt(O,A,at){const gt=s.get(O);A!==void 0&&Mt(gt.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),at!==void 0&&Et(O)}function H(O){const A=O.texture,at=s.get(O),gt=s.get(A);O.addEventListener("dispose",L);const St=O.textures,pt=O.isWebGLCubeRenderTarget===!0,Yt=St.length>1;if(Yt||(gt.__webglTexture===void 0&&(gt.__webglTexture=o.createTexture()),gt.__version=A.version,h.memory.textures++),pt){at.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(A.mipmaps&&A.mipmaps.length>0){at.__webglFramebuffer[Ct]=[];for(let Kt=0;Kt<A.mipmaps.length;Kt++)at.__webglFramebuffer[Ct][Kt]=o.createFramebuffer()}else at.__webglFramebuffer[Ct]=o.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){at.__webglFramebuffer=[];for(let Ct=0;Ct<A.mipmaps.length;Ct++)at.__webglFramebuffer[Ct]=o.createFramebuffer()}else at.__webglFramebuffer=o.createFramebuffer();if(Yt)for(let Ct=0,Kt=St.length;Ct<Kt;Ct++){const Jt=s.get(St[Ct]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=o.createTexture(),h.memory.textures++)}if(O.samples>0&&Gt(O)===!1){at.__webglMultisampledFramebuffer=o.createFramebuffer(),at.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let Ct=0;Ct<St.length;Ct++){const Kt=St[Ct];at.__webglColorRenderbuffer[Ct]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,at.__webglColorRenderbuffer[Ct]);const Jt=u.convert(Kt.format,Kt.colorSpace),At=u.convert(Kt.type),zt=N(Kt.internalFormat,Jt,At,Kt.colorSpace,O.isXRRenderTarget===!0),re=le(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,re,zt,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ct,o.RENDERBUFFER,at.__webglColorRenderbuffer[Ct])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(at.__webglDepthRenderbuffer=o.createRenderbuffer(),Ut(at.__webglDepthRenderbuffer,O,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(pt){i.bindTexture(o.TEXTURE_CUBE_MAP,gt.__webglTexture),ae(o.TEXTURE_CUBE_MAP,A);for(let Ct=0;Ct<6;Ct++)if(A.mipmaps&&A.mipmaps.length>0)for(let Kt=0;Kt<A.mipmaps.length;Kt++)Mt(at.__webglFramebuffer[Ct][Kt],O,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Kt);else Mt(at.__webglFramebuffer[Ct],O,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);M(A)&&_(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Yt){for(let Ct=0,Kt=St.length;Ct<Kt;Ct++){const Jt=St[Ct],At=s.get(Jt);let zt=o.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(zt=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(zt,At.__webglTexture),ae(zt,Jt),Mt(at.__webglFramebuffer,O,Jt,o.COLOR_ATTACHMENT0+Ct,zt,0),M(Jt)&&_(zt)}i.unbindTexture()}else{let Ct=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ct=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ct,gt.__webglTexture),ae(Ct,A),A.mipmaps&&A.mipmaps.length>0)for(let Kt=0;Kt<A.mipmaps.length;Kt++)Mt(at.__webglFramebuffer[Kt],O,A,o.COLOR_ATTACHMENT0,Ct,Kt);else Mt(at.__webglFramebuffer,O,A,o.COLOR_ATTACHMENT0,Ct,0);M(A)&&_(Ct),i.unbindTexture()}O.depthBuffer&&Et(O)}function qe(O){const A=O.textures;for(let at=0,gt=A.length;at<gt;at++){const St=A[at];if(M(St)){const pt=U(O),Yt=s.get(St).__webglTexture;i.bindTexture(pt,Yt),_(pt),i.unbindTexture()}}}const ue=[],$t=[];function Ot(O){if(O.samples>0){if(Gt(O)===!1){const A=O.textures,at=O.width,gt=O.height;let St=o.COLOR_BUFFER_BIT;const pt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Yt=s.get(O),Ct=A.length>1;if(Ct)for(let Jt=0;Jt<A.length;Jt++)i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer);const Kt=O.texture.mipmaps;Kt&&Kt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let Jt=0;Jt<A.length;Jt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(St|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(St|=o.STENCIL_BUFFER_BIT)),Ct){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Yt.__webglColorRenderbuffer[Jt]);const At=s.get(A[Jt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,At,0)}o.blitFramebuffer(0,0,at,gt,0,0,at,gt,St,o.NEAREST),p===!0&&(ue.length=0,$t.length=0,ue.push(o.COLOR_ATTACHMENT0+Jt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(ue.push(pt),$t.push(pt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,$t)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ue))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ct)for(let Jt=0;Jt<A.length;Jt++){i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.RENDERBUFFER,Yt.__webglColorRenderbuffer[Jt]);const At=s.get(A[Jt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.TEXTURE_2D,At,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&p){const A=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function le(O){return Math.min(l.maxSamples,O.samples)}function Gt(O){const A=s.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function fe(O){const A=h.render.frame;g.get(O)!==A&&(g.set(O,A),O.update())}function Ke(O,A){const at=O.colorSpace,gt=O.format,St=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||at!==hr&&at!==ua&&(ze.getTransfer(at)===je?(gt!==Pi||St!==Ha)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",at)),A}function Je(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(m.width=O.naturalWidth||O.width,m.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(m.width=O.displayWidth,m.height=O.displayHeight):(m.width=O.width,m.height=O.height),m}this.allocateTextureUnit=$,this.resetTextureUnits=W,this.setTexture2D=ct,this.setTexture2DArray=q,this.setTexture3D=st,this.setTextureCube=k,this.rebindTextures=qt,this.setupRenderTarget=H,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Gt}function nR(o,e){function i(s,l=ua){let u;const h=ze.getTransfer(l);if(s===Ha)return o.UNSIGNED_BYTE;if(s===vm)return o.UNSIGNED_SHORT_4_4_4_4;if(s===gm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===my)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===vy)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===dy)return o.BYTE;if(s===py)return o.SHORT;if(s===Bl)return o.UNSIGNED_SHORT;if(s===mm)return o.INT;if(s===fr)return o.UNSIGNED_INT;if(s===Ba)return o.FLOAT;if(s===kl)return o.HALF_FLOAT;if(s===gy)return o.ALPHA;if(s===_y)return o.RGB;if(s===Pi)return o.RGBA;if(s===Fl)return o.DEPTH_COMPONENT;if(s===Hl)return o.DEPTH_STENCIL;if(s===xy)return o.RED;if(s===_m)return o.RED_INTEGER;if(s===yy)return o.RG;if(s===xm)return o.RG_INTEGER;if(s===ym)return o.RGBA_INTEGER;if(s===Fu||s===Hu||s===Vu||s===Gu)if(h===je)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===Fu)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Hu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Vu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Gu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===Fu)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Hu)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Vu)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Gu)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===zp||s===Pp||s===Bp||s===Ip)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===zp)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Pp)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Bp)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Ip)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Fp||s===Hp||s===Vp)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(s===Fp||s===Hp)return h===je?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===Vp)return h===je?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Gp||s===kp||s===Xp||s===qp||s===Yp||s===Wp||s===jp||s===Zp||s===Kp||s===Qp||s===Jp||s===$p||s===tm||s===em)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(s===Gp)return h===je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===kp)return h===je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Xp)return h===je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===qp)return h===je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Yp)return h===je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Wp)return h===je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===jp)return h===je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Zp)return h===je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Kp)return h===je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Qp)return h===je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Jp)return h===je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===$p)return h===je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===tm)return h===je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===em)return h===je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===nm||s===im||s===am)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(s===nm)return h===je?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===im)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===am)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===sm||s===rm||s===om||s===lm)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(s===sm)return u.COMPRESSED_RED_RGTC1_EXT;if(s===rm)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===om)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===lm)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Il?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const iR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,aR=`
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

}`;class sR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new Oy(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new dn({vertexShader:iR,fragmentShader:aR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new nn(new $n(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rR extends Do{constructor(e,i){super();const s=this;let l=null,u=1,h=null,d="local-floor",p=1,m=null,g=null,v=null,y=null,S=null,E=null;const b=typeof XRWebGLBinding<"u",M=new sR,_={},U=i.getContextAttributes();let N=null,C=null;const B=[],z=[],L=new ge;let I=null;const D=new Oi;D.viewport=new be;const w=new Oi;w.viewport=new be;const F=[D,w],W=new wT;let $=null,ut=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let rt=B[tt];return rt===void 0&&(rt=new up,B[tt]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(tt){let rt=B[tt];return rt===void 0&&(rt=new up,B[tt]=rt),rt.getGripSpace()},this.getHand=function(tt){let rt=B[tt];return rt===void 0&&(rt=new up,B[tt]=rt),rt.getHandSpace()};function ct(tt){const rt=z.indexOf(tt.inputSource);if(rt===-1)return;const Mt=B[rt];Mt!==void 0&&(Mt.update(tt.inputSource,tt.frame,m||h),Mt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function q(){l.removeEventListener("select",ct),l.removeEventListener("selectstart",ct),l.removeEventListener("selectend",ct),l.removeEventListener("squeeze",ct),l.removeEventListener("squeezestart",ct),l.removeEventListener("squeezeend",ct),l.removeEventListener("end",q),l.removeEventListener("inputsourceschange",st);for(let tt=0;tt<B.length;tt++){const rt=z[tt];rt!==null&&(z[tt]=null,B[tt].disconnect(rt))}$=null,ut=null,M.reset();for(const tt in _)delete _[tt];e.setRenderTarget(N),S=null,y=null,v=null,l=null,C=null,dt.stop(),s.isPresenting=!1,e.setPixelRatio(I),e.setSize(L.width,L.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){u=tt,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){d=tt,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(tt){m=tt},this.getBaseLayer=function(){return y!==null?y:S},this.getBinding=function(){return v===null&&b&&(v=new XRWebGLBinding(l,i)),v},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(tt){if(l=tt,l!==null){if(N=e.getRenderTarget(),l.addEventListener("select",ct),l.addEventListener("selectstart",ct),l.addEventListener("selectend",ct),l.addEventListener("squeeze",ct),l.addEventListener("squeezestart",ct),l.addEventListener("squeezeend",ct),l.addEventListener("end",q),l.addEventListener("inputsourceschange",st),U.xrCompatible!==!0&&await i.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(L),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Ut=null,Rt=null;U.depth&&(Rt=U.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Mt=U.stencil?Hl:Fl,Ut=U.stencil?Il:fr);const Et={colorFormat:i.RGBA8,depthFormat:Rt,scaleFactor:u};v=this.getBinding(),y=v.createProjectionLayer(Et),l.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),C=new pr(y.textureWidth,y.textureHeight,{format:Pi,type:Ha,depthTexture:new Ly(y.textureWidth,y.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:U.stencil,colorSpace:e.outputColorSpace,samples:U.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}else{const Mt={antialias:U.antialias,alpha:!0,depth:U.depth,stencil:U.stencil,framebufferScaleFactor:u};S=new XRWebGLLayer(l,i,Mt),l.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),C=new pr(S.framebufferWidth,S.framebufferHeight,{format:Pi,type:Ha,colorSpace:e.outputColorSpace,stencilBuffer:U.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(p),m=null,h=await l.requestReferenceSpace(d),dt.setContext(l),dt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function st(tt){for(let rt=0;rt<tt.removed.length;rt++){const Mt=tt.removed[rt],Ut=z.indexOf(Mt);Ut>=0&&(z[Ut]=null,B[Ut].disconnect(Mt))}for(let rt=0;rt<tt.added.length;rt++){const Mt=tt.added[rt];let Ut=z.indexOf(Mt);if(Ut===-1){for(let Et=0;Et<B.length;Et++)if(Et>=z.length){z.push(Mt),Ut=Et;break}else if(z[Et]===null){z[Et]=Mt,Ut=Et;break}if(Ut===-1)break}const Rt=B[Ut];Rt&&Rt.connect(Mt)}}const k=new lt,vt=new lt;function yt(tt,rt,Mt){k.setFromMatrixPosition(rt.matrixWorld),vt.setFromMatrixPosition(Mt.matrixWorld);const Ut=k.distanceTo(vt),Rt=rt.projectionMatrix.elements,Et=Mt.projectionMatrix.elements,qt=Rt[14]/(Rt[10]-1),H=Rt[14]/(Rt[10]+1),qe=(Rt[9]+1)/Rt[5],ue=(Rt[9]-1)/Rt[5],$t=(Rt[8]-1)/Rt[0],Ot=(Et[8]+1)/Et[0],le=qt*$t,Gt=qt*Ot,fe=Ut/(-$t+Ot),Ke=fe*-$t;if(rt.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(Ke),tt.translateZ(fe),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),Rt[10]===-1)tt.projectionMatrix.copy(rt.projectionMatrix),tt.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const Je=qt+fe,O=H+fe,A=le-Ke,at=Gt+(Ut-Ke),gt=qe*H/O*Je,St=ue*H/O*Je;tt.projectionMatrix.makePerspective(A,at,gt,St,Je,O),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function Ht(tt,rt){rt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(rt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(l===null)return;let rt=tt.near,Mt=tt.far;M.texture!==null&&(M.depthNear>0&&(rt=M.depthNear),M.depthFar>0&&(Mt=M.depthFar)),W.near=w.near=D.near=rt,W.far=w.far=D.far=Mt,($!==W.near||ut!==W.far)&&(l.updateRenderState({depthNear:W.near,depthFar:W.far}),$=W.near,ut=W.far),W.layers.mask=tt.layers.mask|6,D.layers.mask=W.layers.mask&3,w.layers.mask=W.layers.mask&5;const Ut=tt.parent,Rt=W.cameras;Ht(W,Ut);for(let Et=0;Et<Rt.length;Et++)Ht(Rt[Et],Ut);Rt.length===2?yt(W,D,w):W.projectionMatrix.copy(D.projectionMatrix),ae(tt,W,Ut)};function ae(tt,rt,Mt){Mt===null?tt.matrix.copy(rt.matrixWorld):(tt.matrix.copy(Mt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(rt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(rt.projectionMatrix),tt.projectionMatrixInverse.copy(rt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=cm*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(y===null&&S===null))return p},this.setFoveation=function(tt){p=tt,y!==null&&(y.fixedFoveation=tt),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=tt)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(W)},this.getCameraTexture=function(tt){return _[tt]};let oe=null;function V(tt,rt){if(g=rt.getViewerPose(m||h),E=rt,g!==null){const Mt=g.views;S!==null&&(e.setRenderTargetFramebuffer(C,S.framebuffer),e.setRenderTarget(C));let Ut=!1;Mt.length!==W.cameras.length&&(W.cameras.length=0,Ut=!0);for(let H=0;H<Mt.length;H++){const qe=Mt[H];let ue=null;if(S!==null)ue=S.getViewport(qe);else{const Ot=v.getViewSubImage(y,qe);ue=Ot.viewport,H===0&&(e.setRenderTargetTextures(C,Ot.colorTexture,Ot.depthStencilTexture),e.setRenderTarget(C))}let $t=F[H];$t===void 0&&($t=new Oi,$t.layers.enable(H),$t.viewport=new be,F[H]=$t),$t.matrix.fromArray(qe.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(qe.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(ue.x,ue.y,ue.width,ue.height),H===0&&(W.matrix.copy($t.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Ut===!0&&W.cameras.push($t)}const Rt=l.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&b){v=s.getBinding();const H=v.getDepthInformation(Mt[0]);H&&H.isValid&&H.texture&&M.init(H,l.renderState)}if(Rt&&Rt.includes("camera-access")&&b){e.state.unbindTexture(),v=s.getBinding();for(let H=0;H<Mt.length;H++){const qe=Mt[H].camera;if(qe){let ue=_[qe];ue||(ue=new Oy,_[qe]=ue);const $t=v.getCameraImage(qe);ue.sourceTexture=$t}}}}for(let Mt=0;Mt<B.length;Mt++){const Ut=z[Mt],Rt=B[Mt];Ut!==null&&Rt!==void 0&&Rt.update(Ut,rt,m||h)}oe&&oe(tt,rt),rt.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:rt}),E=null}const dt=new Py;dt.setAnimationLoop(V),this.setAnimationLoop=function(tt){oe=tt},this.dispose=function(){}}}const ar=new Va,oR=new An;function lR(o,e){function i(M,_){M.matrixAutoUpdate===!0&&M.updateMatrix(),_.value.copy(M.matrix)}function s(M,_){_.color.getRGB(M.fogColor.value,Cy(o)),_.isFog?(M.fogNear.value=_.near,M.fogFar.value=_.far):_.isFogExp2&&(M.fogDensity.value=_.density)}function l(M,_,U,N,C){_.isMeshBasicMaterial||_.isMeshLambertMaterial?u(M,_):_.isMeshToonMaterial?(u(M,_),v(M,_)):_.isMeshPhongMaterial?(u(M,_),g(M,_)):_.isMeshStandardMaterial?(u(M,_),y(M,_),_.isMeshPhysicalMaterial&&S(M,_,C)):_.isMeshMatcapMaterial?(u(M,_),E(M,_)):_.isMeshDepthMaterial?u(M,_):_.isMeshDistanceMaterial?(u(M,_),b(M,_)):_.isMeshNormalMaterial?u(M,_):_.isLineBasicMaterial?(h(M,_),_.isLineDashedMaterial&&d(M,_)):_.isPointsMaterial?p(M,_,U,N):_.isSpriteMaterial?m(M,_):_.isShadowMaterial?(M.color.value.copy(_.color),M.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function u(M,_){M.opacity.value=_.opacity,_.color&&M.diffuse.value.copy(_.color),_.emissive&&M.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(M.map.value=_.map,i(_.map,M.mapTransform)),_.alphaMap&&(M.alphaMap.value=_.alphaMap,i(_.alphaMap,M.alphaMapTransform)),_.bumpMap&&(M.bumpMap.value=_.bumpMap,i(_.bumpMap,M.bumpMapTransform),M.bumpScale.value=_.bumpScale,_.side===ri&&(M.bumpScale.value*=-1)),_.normalMap&&(M.normalMap.value=_.normalMap,i(_.normalMap,M.normalMapTransform),M.normalScale.value.copy(_.normalScale),_.side===ri&&M.normalScale.value.negate()),_.displacementMap&&(M.displacementMap.value=_.displacementMap,i(_.displacementMap,M.displacementMapTransform),M.displacementScale.value=_.displacementScale,M.displacementBias.value=_.displacementBias),_.emissiveMap&&(M.emissiveMap.value=_.emissiveMap,i(_.emissiveMap,M.emissiveMapTransform)),_.specularMap&&(M.specularMap.value=_.specularMap,i(_.specularMap,M.specularMapTransform)),_.alphaTest>0&&(M.alphaTest.value=_.alphaTest);const U=e.get(_),N=U.envMap,C=U.envMapRotation;N&&(M.envMap.value=N,ar.copy(C),ar.x*=-1,ar.y*=-1,ar.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),M.envMapRotation.value.setFromMatrix4(oR.makeRotationFromEuler(ar)),M.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=_.reflectivity,M.ior.value=_.ior,M.refractionRatio.value=_.refractionRatio),_.lightMap&&(M.lightMap.value=_.lightMap,M.lightMapIntensity.value=_.lightMapIntensity,i(_.lightMap,M.lightMapTransform)),_.aoMap&&(M.aoMap.value=_.aoMap,M.aoMapIntensity.value=_.aoMapIntensity,i(_.aoMap,M.aoMapTransform))}function h(M,_){M.diffuse.value.copy(_.color),M.opacity.value=_.opacity,_.map&&(M.map.value=_.map,i(_.map,M.mapTransform))}function d(M,_){M.dashSize.value=_.dashSize,M.totalSize.value=_.dashSize+_.gapSize,M.scale.value=_.scale}function p(M,_,U,N){M.diffuse.value.copy(_.color),M.opacity.value=_.opacity,M.size.value=_.size*U,M.scale.value=N*.5,_.map&&(M.map.value=_.map,i(_.map,M.uvTransform)),_.alphaMap&&(M.alphaMap.value=_.alphaMap,i(_.alphaMap,M.alphaMapTransform)),_.alphaTest>0&&(M.alphaTest.value=_.alphaTest)}function m(M,_){M.diffuse.value.copy(_.color),M.opacity.value=_.opacity,M.rotation.value=_.rotation,_.map&&(M.map.value=_.map,i(_.map,M.mapTransform)),_.alphaMap&&(M.alphaMap.value=_.alphaMap,i(_.alphaMap,M.alphaMapTransform)),_.alphaTest>0&&(M.alphaTest.value=_.alphaTest)}function g(M,_){M.specular.value.copy(_.specular),M.shininess.value=Math.max(_.shininess,1e-4)}function v(M,_){_.gradientMap&&(M.gradientMap.value=_.gradientMap)}function y(M,_){M.metalness.value=_.metalness,_.metalnessMap&&(M.metalnessMap.value=_.metalnessMap,i(_.metalnessMap,M.metalnessMapTransform)),M.roughness.value=_.roughness,_.roughnessMap&&(M.roughnessMap.value=_.roughnessMap,i(_.roughnessMap,M.roughnessMapTransform)),_.envMap&&(M.envMapIntensity.value=_.envMapIntensity)}function S(M,_,U){M.ior.value=_.ior,_.sheen>0&&(M.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),M.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(M.sheenColorMap.value=_.sheenColorMap,i(_.sheenColorMap,M.sheenColorMapTransform)),_.sheenRoughnessMap&&(M.sheenRoughnessMap.value=_.sheenRoughnessMap,i(_.sheenRoughnessMap,M.sheenRoughnessMapTransform))),_.clearcoat>0&&(M.clearcoat.value=_.clearcoat,M.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(M.clearcoatMap.value=_.clearcoatMap,i(_.clearcoatMap,M.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,i(_.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(M.clearcoatNormalMap.value=_.clearcoatNormalMap,i(_.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===ri&&M.clearcoatNormalScale.value.negate())),_.dispersion>0&&(M.dispersion.value=_.dispersion),_.iridescence>0&&(M.iridescence.value=_.iridescence,M.iridescenceIOR.value=_.iridescenceIOR,M.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(M.iridescenceMap.value=_.iridescenceMap,i(_.iridescenceMap,M.iridescenceMapTransform)),_.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=_.iridescenceThicknessMap,i(_.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),_.transmission>0&&(M.transmission.value=_.transmission,M.transmissionSamplerMap.value=U.texture,M.transmissionSamplerSize.value.set(U.width,U.height),_.transmissionMap&&(M.transmissionMap.value=_.transmissionMap,i(_.transmissionMap,M.transmissionMapTransform)),M.thickness.value=_.thickness,_.thicknessMap&&(M.thicknessMap.value=_.thicknessMap,i(_.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=_.attenuationDistance,M.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(M.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(M.anisotropyMap.value=_.anisotropyMap,i(_.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=_.specularIntensity,M.specularColor.value.copy(_.specularColor),_.specularColorMap&&(M.specularColorMap.value=_.specularColorMap,i(_.specularColorMap,M.specularColorMapTransform)),_.specularIntensityMap&&(M.specularIntensityMap.value=_.specularIntensityMap,i(_.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,_){_.matcap&&(M.matcap.value=_.matcap)}function b(M,_){const U=e.get(_).light;M.referencePosition.value.setFromMatrixPosition(U.matrixWorld),M.nearDistance.value=U.shadow.camera.near,M.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function cR(o,e,i,s){let l={},u={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(U,N){const C=N.program;s.uniformBlockBinding(U,C)}function m(U,N){let C=l[U.id];C===void 0&&(E(U),C=g(U),l[U.id]=C,U.addEventListener("dispose",M));const B=N.program;s.updateUBOMapping(U,B);const z=e.render.frame;u[U.id]!==z&&(y(U),u[U.id]=z)}function g(U){const N=v();U.__bindingPointIndex=N;const C=o.createBuffer(),B=U.__size,z=U.usage;return o.bindBuffer(o.UNIFORM_BUFFER,C),o.bufferData(o.UNIFORM_BUFFER,B,z),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,N,C),C}function v(){for(let U=0;U<d;U++)if(h.indexOf(U)===-1)return h.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(U){const N=l[U.id],C=U.uniforms,B=U.__cache;o.bindBuffer(o.UNIFORM_BUFFER,N);for(let z=0,L=C.length;z<L;z++){const I=Array.isArray(C[z])?C[z]:[C[z]];for(let D=0,w=I.length;D<w;D++){const F=I[D];if(S(F,z,D,B)===!0){const W=F.__offset,$=Array.isArray(F.value)?F.value:[F.value];let ut=0;for(let ct=0;ct<$.length;ct++){const q=$[ct],st=b(q);typeof q=="number"||typeof q=="boolean"?(F.__data[0]=q,o.bufferSubData(o.UNIFORM_BUFFER,W+ut,F.__data)):q.isMatrix3?(F.__data[0]=q.elements[0],F.__data[1]=q.elements[1],F.__data[2]=q.elements[2],F.__data[3]=0,F.__data[4]=q.elements[3],F.__data[5]=q.elements[4],F.__data[6]=q.elements[5],F.__data[7]=0,F.__data[8]=q.elements[6],F.__data[9]=q.elements[7],F.__data[10]=q.elements[8],F.__data[11]=0):(q.toArray(F.__data,ut),ut+=st.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,W,F.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(U,N,C,B){const z=U.value,L=N+"_"+C;if(B[L]===void 0)return typeof z=="number"||typeof z=="boolean"?B[L]=z:B[L]=z.clone(),!0;{const I=B[L];if(typeof z=="number"||typeof z=="boolean"){if(I!==z)return B[L]=z,!0}else if(I.equals(z)===!1)return I.copy(z),!0}return!1}function E(U){const N=U.uniforms;let C=0;const B=16;for(let L=0,I=N.length;L<I;L++){const D=Array.isArray(N[L])?N[L]:[N[L]];for(let w=0,F=D.length;w<F;w++){const W=D[w],$=Array.isArray(W.value)?W.value:[W.value];for(let ut=0,ct=$.length;ut<ct;ut++){const q=$[ut],st=b(q),k=C%B,vt=k%st.boundary,yt=k+vt;C+=vt,yt!==0&&B-yt<st.storage&&(C+=B-yt),W.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=C,C+=st.storage}}}const z=C%B;return z>0&&(C+=B-z),U.__size=C,U.__cache={},this}function b(U){const N={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(N.boundary=4,N.storage=4):U.isVector2?(N.boundary=8,N.storage=8):U.isVector3||U.isColor?(N.boundary=16,N.storage=12):U.isVector4?(N.boundary=16,N.storage=16):U.isMatrix3?(N.boundary=48,N.storage=48):U.isMatrix4?(N.boundary=64,N.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),N}function M(U){const N=U.target;N.removeEventListener("dispose",M);const C=h.indexOf(N.__bindingPointIndex);h.splice(C,1),o.deleteBuffer(l[N.id]),delete l[N.id],delete u[N.id]}function _(){for(const U in l)o.deleteBuffer(l[U]);h=[],l={},u={}}return{bind:p,update:m,dispose:_}}class uR{constructor(e={}){const{canvas:i=qE(),context:s=null,depth:l=!0,stencil:u=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let S;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=s.getContextAttributes().alpha}else S=h;const E=new Uint32Array(4),b=new Int32Array(4);let M=null,_=null;const U=[],N=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=As,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let B=!1;this._outputColorSpace=Li;let z=0,L=0,I=null,D=-1,w=null;const F=new be,W=new be;let $=null;const ut=new Ze(0);let ct=0,q=i.width,st=i.height,k=1,vt=null,yt=null;const Ht=new be(0,0,q,st),ae=new be(0,0,q,st);let oe=!1;const V=new Uy;let dt=!1,tt=!1;const rt=new An,Mt=new lt,Ut=new be,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Et=!1;function qt(){return I===null?k:1}let H=s;function qe(R,Q){return i.getContext(R,Q)}try{const R={alpha:!0,depth:l,stencil:u,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${pm}`),i.addEventListener("webglcontextlost",Nt,!1),i.addEventListener("webglcontextrestored",Xt,!1),i.addEventListener("webglcontextcreationerror",Tt,!1),H===null){const Q="webgl2";if(H=qe(Q,R),H===null)throw qe(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ue,$t,Ot,le,Gt,fe,Ke,Je,O,A,at,gt,St,pt,Yt,Ct,Kt,Jt,At,zt,re,Qt,Pt,pe;function X(){ue=new yA(H),ue.init(),Qt=new nR(H,ue),$t=new dA(H,ue,e,Qt),Ot=new tR(H,ue),$t.reversedDepthBuffer&&y&&Ot.buffers.depth.setReversed(!0),le=new EA(H),Gt=new Vw,fe=new eR(H,ue,Ot,Gt,$t,Qt,le),Ke=new mA(C),Je=new xA(C),O=new CT(H),Pt=new fA(H,O),A=new SA(H,O,le,Pt),at=new bA(H,A,O,le),At=new TA(H,$t,fe),Ct=new pA(Gt),gt=new Hw(C,Ke,Je,ue,$t,Pt,Ct),St=new lR(C,Gt),pt=new kw,Yt=new Zw(ue),Jt=new uA(C,Ke,Je,Ot,at,S,p),Kt=new Jw(C,at,$t),pe=new cR(H,le,$t,Ot),zt=new hA(H,ue,le),re=new MA(H,ue,le),le.programs=gt.programs,C.capabilities=$t,C.extensions=ue,C.properties=Gt,C.renderLists=pt,C.shadowMap=Kt,C.state=Ot,C.info=le}X();const wt=new rR(C,H);this.xr=wt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const R=ue.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ue.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(R){R!==void 0&&(k=R,this.setSize(q,st,!1))},this.getSize=function(R){return R.set(q,st)},this.setSize=function(R,Q,ft=!0){if(wt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=R,st=Q,i.width=Math.floor(R*k),i.height=Math.floor(Q*k),ft===!0&&(i.style.width=R+"px",i.style.height=Q+"px"),this.setViewport(0,0,R,Q)},this.getDrawingBufferSize=function(R){return R.set(q*k,st*k).floor()},this.setDrawingBufferSize=function(R,Q,ft){q=R,st=Q,k=ft,i.width=Math.floor(R*ft),i.height=Math.floor(Q*ft),this.setViewport(0,0,R,Q)},this.getCurrentViewport=function(R){return R.copy(F)},this.getViewport=function(R){return R.copy(Ht)},this.setViewport=function(R,Q,ft,ht){R.isVector4?Ht.set(R.x,R.y,R.z,R.w):Ht.set(R,Q,ft,ht),Ot.viewport(F.copy(Ht).multiplyScalar(k).round())},this.getScissor=function(R){return R.copy(ae)},this.setScissor=function(R,Q,ft,ht){R.isVector4?ae.set(R.x,R.y,R.z,R.w):ae.set(R,Q,ft,ht),Ot.scissor(W.copy(ae).multiplyScalar(k).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(R){Ot.setScissorTest(oe=R)},this.setOpaqueSort=function(R){vt=R},this.setTransparentSort=function(R){yt=R},this.getClearColor=function(R){return R.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor(...arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha(...arguments)},this.clear=function(R=!0,Q=!0,ft=!0){let ht=0;if(R){let J=!1;if(I!==null){const bt=I.texture.format;J=bt===ym||bt===xm||bt===_m}if(J){const bt=I.texture.type,Bt=bt===Ha||bt===fr||bt===Bl||bt===Il||bt===vm||bt===gm,Vt=Jt.getClearColor(),Dt=Jt.getClearAlpha(),Wt=Vt.r,se=Vt.g,ee=Vt.b;Bt?(E[0]=Wt,E[1]=se,E[2]=ee,E[3]=Dt,H.clearBufferuiv(H.COLOR,0,E)):(b[0]=Wt,b[1]=se,b[2]=ee,b[3]=Dt,H.clearBufferiv(H.COLOR,0,b))}else ht|=H.COLOR_BUFFER_BIT}Q&&(ht|=H.DEPTH_BUFFER_BIT),ft&&(ht|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Nt,!1),i.removeEventListener("webglcontextrestored",Xt,!1),i.removeEventListener("webglcontextcreationerror",Tt,!1),Jt.dispose(),pt.dispose(),Yt.dispose(),Gt.dispose(),Ke.dispose(),Je.dispose(),at.dispose(),Pt.dispose(),pe.dispose(),gt.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",En),wt.removeEventListener("sessionend",Hn),ma.stop()};function Nt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function Xt(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;const R=le.autoReset,Q=Kt.enabled,ft=Kt.autoUpdate,ht=Kt.needsUpdate,J=Kt.type;X(),le.autoReset=R,Kt.enabled=Q,Kt.autoUpdate=ft,Kt.needsUpdate=ht,Kt.type=J}function Tt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function xt(R){const Q=R.target;Q.removeEventListener("dispose",xt),Zt(Q)}function Zt(R){de(R),Gt.remove(R)}function de(R){const Q=Gt.get(R).programs;Q!==void 0&&(Q.forEach(function(ft){gt.releaseProgram(ft)}),R.isShaderMaterial&&gt.releaseShaderCache(R))}this.renderBufferDirect=function(R,Q,ft,ht,J,bt){Q===null&&(Q=Rt);const Bt=J.isMesh&&J.matrixWorld.determinant()<0,Vt=jl(R,Q,ft,ht,J);Ot.setMaterial(ht,Bt);let Dt=ft.index,Wt=1;if(ht.wireframe===!0){if(Dt=A.getWireframeAttribute(ft),Dt===void 0)return;Wt=2}const se=ft.drawRange,ee=ft.attributes.position;let Me=se.start*Wt,He=(se.start+se.count)*Wt;bt!==null&&(Me=Math.max(Me,bt.start*Wt),He=Math.min(He,(bt.start+bt.count)*Wt)),Dt!==null?(Me=Math.max(Me,0),He=Math.min(He,Dt.count)):ee!=null&&(Me=Math.max(Me,0),He=Math.min(He,ee.count));const an=He-Me;if(an<0||an===1/0)return;Pt.setup(J,ht,Vt,ft,Dt);let Pe,Ue=zt;if(Dt!==null&&(Pe=O.get(Dt),Ue=re,Ue.setIndex(Pe)),J.isMesh)ht.wireframe===!0?(Ot.setLineWidth(ht.wireframeLinewidth*qt()),Ue.setMode(H.LINES)):Ue.setMode(H.TRIANGLES);else if(J.isLine){let ne=ht.linewidth;ne===void 0&&(ne=1),Ot.setLineWidth(ne*qt()),J.isLineSegments?Ue.setMode(H.LINES):J.isLineLoop?Ue.setMode(H.LINE_LOOP):Ue.setMode(H.LINE_STRIP)}else J.isPoints?Ue.setMode(H.POINTS):J.isSprite&&Ue.setMode(H.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Vl("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ue.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))Ue.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const ne=J._multiDrawStarts,Be=J._multiDrawCounts,ye=J._multiDrawCount,Tn=Dt?O.get(Dt).bytesPerElement:1,oi=Gt.get(ht).currentProgram.getUniforms();for(let Le=0;Le<ye;Le++)oi.setValue(H,"_gl_DrawID",Le),Ue.render(ne[Le]/Tn,Be[Le])}else if(J.isInstancedMesh)Ue.renderInstances(Me,an,J.count);else if(ft.isInstancedBufferGeometry){const ne=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,Be=Math.min(ft.instanceCount,ne);Ue.renderInstances(Me,an,Be)}else Ue.render(Me,an)};function Ye(R,Q,ft){R.transparent===!0&&R.side===zi&&R.forceSinglePass===!1?(R.side=ri,R.needsUpdate=!0,Mi(R,Q,ft),R.side=ws,R.needsUpdate=!0,Mi(R,Q,ft),R.side=zi):Mi(R,Q,ft)}this.compile=function(R,Q,ft=null){ft===null&&(ft=R),_=Yt.get(ft),_.init(Q),N.push(_),ft.traverseVisible(function(J){J.isLight&&J.layers.test(Q.layers)&&(_.pushLight(J),J.castShadow&&_.pushShadow(J))}),R!==ft&&R.traverseVisible(function(J){J.isLight&&J.layers.test(Q.layers)&&(_.pushLight(J),J.castShadow&&_.pushShadow(J))}),_.setupLights();const ht=new Set;return R.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const bt=J.material;if(bt)if(Array.isArray(bt))for(let Bt=0;Bt<bt.length;Bt++){const Vt=bt[Bt];Ye(Vt,ft,J),ht.add(Vt)}else Ye(bt,ft,J),ht.add(bt)}),_=N.pop(),ht},this.compileAsync=function(R,Q,ft=null){const ht=this.compile(R,Q,ft);return new Promise(J=>{function bt(){if(ht.forEach(function(Bt){Gt.get(Bt).currentProgram.isReady()&&ht.delete(Bt)}),ht.size===0){J(R);return}setTimeout(bt,10)}ue.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Ae=null;function ln(R){Ae&&Ae(R)}function En(){ma.stop()}function Hn(){ma.start()}const ma=new Py;ma.setAnimationLoop(ln),typeof self<"u"&&ma.setContext(self),this.setAnimationLoop=function(R){Ae=R,wt.setAnimationLoop(R),R===null?ma.stop():ma.start()},wt.addEventListener("sessionstart",En),wt.addEventListener("sessionend",Hn),this.render=function(R,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(Q),Q=wt.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,Q,I),_=Yt.get(R,N.length),_.init(Q),N.push(_),rt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),V.setFromProjectionMatrix(rt,ha,Q.reversedDepth),tt=this.localClippingEnabled,dt=Ct.init(this.clippingPlanes,tt),M=pt.get(R,U.length),M.init(),U.push(M),wt.enabled===!0&&wt.isPresenting===!0){const bt=C.xr.getDepthSensingMesh();bt!==null&&Uo(bt,Q,-1/0,C.sortObjects)}Uo(R,Q,0,C.sortObjects),M.finish(),C.sortObjects===!0&&M.sort(vt,yt),Et=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,Et&&Jt.addToRenderList(M,R),this.info.render.frame++,dt===!0&&Ct.beginShadows();const ft=_.state.shadowsArray;Kt.render(ft,R,Q),dt===!0&&Ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const ht=M.opaque,J=M.transmissive;if(_.setupLights(),Q.isArrayCamera){const bt=Q.cameras;if(J.length>0)for(let Bt=0,Vt=bt.length;Bt<Vt;Bt++){const Dt=bt[Bt];Cs(ht,J,R,Dt)}Et&&Jt.render(R);for(let Bt=0,Vt=bt.length;Bt<Vt;Bt++){const Dt=bt[Bt];Wl(M,R,Dt,Dt.viewport)}}else J.length>0&&Cs(ht,J,R,Q),Et&&Jt.render(R),Wl(M,R,Q);I!==null&&L===0&&(fe.updateMultisampleRenderTarget(I),fe.updateRenderTargetMipmap(I)),R.isScene===!0&&R.onAfterRender(C,R,Q),Pt.resetDefaultState(),D=-1,w=null,N.pop(),N.length>0?(_=N[N.length-1],dt===!0&&Ct.setGlobalState(C.clippingPlanes,_.state.camera)):_=null,U.pop(),U.length>0?M=U[U.length-1]:M=null};function Uo(R,Q,ft,ht){if(R.visible===!1)return;if(R.layers.test(Q.layers)){if(R.isGroup)ft=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Q);else if(R.isLight)_.pushLight(R),R.castShadow&&_.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||V.intersectsSprite(R)){ht&&Ut.setFromMatrixPosition(R.matrixWorld).applyMatrix4(rt);const Bt=at.update(R),Vt=R.material;Vt.visible&&M.push(R,Bt,Vt,ft,Ut.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||V.intersectsObject(R))){const Bt=at.update(R),Vt=R.material;if(ht&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ut.copy(R.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),Ut.copy(Bt.boundingSphere.center)),Ut.applyMatrix4(R.matrixWorld).applyMatrix4(rt)),Array.isArray(Vt)){const Dt=Bt.groups;for(let Wt=0,se=Dt.length;Wt<se;Wt++){const ee=Dt[Wt],Me=Vt[ee.materialIndex];Me&&Me.visible&&M.push(R,Bt,Me,ft,Ut.z,ee)}}else Vt.visible&&M.push(R,Bt,Vt,ft,Ut.z,null)}}const bt=R.children;for(let Bt=0,Vt=bt.length;Bt<Vt;Bt++)Uo(bt[Bt],Q,ft,ht)}function Wl(R,Q,ft,ht){const J=R.opaque,bt=R.transmissive,Bt=R.transparent;_.setupLightsView(ft),dt===!0&&Ct.setGlobalState(C.clippingPlanes,ft),ht&&Ot.viewport(F.copy(ht)),J.length>0&&va(J,Q,ft),bt.length>0&&va(bt,Q,ft),Bt.length>0&&va(Bt,Q,ft),Ot.buffers.depth.setTest(!0),Ot.buffers.depth.setMask(!0),Ot.buffers.color.setMask(!0),Ot.setPolygonOffset(!1)}function Cs(R,Q,ft,ht){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[ht.id]===void 0&&(_.state.transmissionRenderTarget[ht.id]=new pr(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?kl:Ha,minFilter:fa,samples:4,stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ze.workingColorSpace}));const bt=_.state.transmissionRenderTarget[ht.id],Bt=ht.viewport||F;bt.setSize(Bt.z*C.transmissionResolutionScale,Bt.w*C.transmissionResolutionScale);const Vt=C.getRenderTarget(),Dt=C.getActiveCubeFace(),Wt=C.getActiveMipmapLevel();C.setRenderTarget(bt),C.getClearColor(ut),ct=C.getClearAlpha(),ct<1&&C.setClearColor(16777215,.5),C.clear(),Et&&Jt.render(ft);const se=C.toneMapping;C.toneMapping=As;const ee=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),_.setupLightsView(ht),dt===!0&&Ct.setGlobalState(C.clippingPlanes,ht),va(R,ft,ht),fe.updateMultisampleRenderTarget(bt),fe.updateRenderTargetMipmap(bt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let He=0,an=Q.length;He<an;He++){const Pe=Q[He],Ue=Pe.object,ne=Pe.geometry,Be=Pe.material,ye=Pe.group;if(Be.side===zi&&Ue.layers.test(ht.layers)){const Tn=Be.side;Be.side=ri,Be.needsUpdate=!0,Ds(Ue,ft,ht,ne,Be,ye),Be.side=Tn,Be.needsUpdate=!0,Me=!0}}Me===!0&&(fe.updateMultisampleRenderTarget(bt),fe.updateRenderTargetMipmap(bt))}C.setRenderTarget(Vt,Dt,Wt),C.setClearColor(ut,ct),ee!==void 0&&(ht.viewport=ee),C.toneMapping=se}function va(R,Q,ft){const ht=Q.isScene===!0?Q.overrideMaterial:null;for(let J=0,bt=R.length;J<bt;J++){const Bt=R[J],Vt=Bt.object,Dt=Bt.geometry,Wt=Bt.group;let se=Bt.material;se.allowOverride===!0&&ht!==null&&(se=ht),Vt.layers.test(ft.layers)&&Ds(Vt,Q,ft,Dt,se,Wt)}}function Ds(R,Q,ft,ht,J,bt){R.onBeforeRender(C,Q,ft,ht,J,bt),R.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),J.onBeforeRender(C,Q,ft,ht,R,bt),J.transparent===!0&&J.side===zi&&J.forceSinglePass===!1?(J.side=ri,J.needsUpdate=!0,C.renderBufferDirect(ft,Q,ht,J,R,bt),J.side=ws,J.needsUpdate=!0,C.renderBufferDirect(ft,Q,ht,J,R,bt),J.side=zi):C.renderBufferDirect(ft,Q,ht,J,R,bt),R.onAfterRender(C,Q,ft,ht,J,bt)}function Mi(R,Q,ft){Q.isScene!==!0&&(Q=Rt);const ht=Gt.get(R),J=_.state.lights,bt=_.state.shadowsArray,Bt=J.state.version,Vt=gt.getParameters(R,J.state,bt,Q,ft),Dt=gt.getProgramCacheKey(Vt);let Wt=ht.programs;ht.environment=R.isMeshStandardMaterial?Q.environment:null,ht.fog=Q.fog,ht.envMap=(R.isMeshStandardMaterial?Je:Ke).get(R.envMap||ht.environment),ht.envMapRotation=ht.environment!==null&&R.envMap===null?Q.environmentRotation:R.envMapRotation,Wt===void 0&&(R.addEventListener("dispose",xt),Wt=new Map,ht.programs=Wt);let se=Wt.get(Dt);if(se!==void 0){if(ht.currentProgram===se&&ht.lightsStateVersion===Bt)return Ga(R,Vt),se}else Vt.uniforms=gt.getUniforms(R),R.onBeforeCompile(Vt,C),se=gt.acquireProgram(Vt,Dt),Wt.set(Dt,se),ht.uniforms=Vt.uniforms;const ee=ht.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ee.clippingPlanes=Ct.uniform),Ga(R,Vt),ht.needsLights=Zl(R),ht.lightsStateVersion=Bt,ht.needsLights&&(ee.ambientLightColor.value=J.state.ambient,ee.lightProbe.value=J.state.probe,ee.directionalLights.value=J.state.directional,ee.directionalLightShadows.value=J.state.directionalShadow,ee.spotLights.value=J.state.spot,ee.spotLightShadows.value=J.state.spotShadow,ee.rectAreaLights.value=J.state.rectArea,ee.ltc_1.value=J.state.rectAreaLTC1,ee.ltc_2.value=J.state.rectAreaLTC2,ee.pointLights.value=J.state.point,ee.pointLightShadows.value=J.state.pointShadow,ee.hemisphereLights.value=J.state.hemi,ee.directionalShadowMap.value=J.state.directionalShadowMap,ee.directionalShadowMatrix.value=J.state.directionalShadowMatrix,ee.spotShadowMap.value=J.state.spotShadowMap,ee.spotLightMatrix.value=J.state.spotLightMatrix,ee.spotLightMap.value=J.state.spotLightMap,ee.pointShadowMap.value=J.state.pointShadowMap,ee.pointShadowMatrix.value=J.state.pointShadowMatrix),ht.currentProgram=se,ht.uniformsList=null,se}function Ns(R){if(R.uniformsList===null){const Q=R.currentProgram.getUniforms();R.uniformsList=Xu.seqWithValue(Q.seq,R.uniforms)}return R.uniformsList}function Ga(R,Q){const ft=Gt.get(R);ft.outputColorSpace=Q.outputColorSpace,ft.batching=Q.batching,ft.batchingColor=Q.batchingColor,ft.instancing=Q.instancing,ft.instancingColor=Q.instancingColor,ft.instancingMorph=Q.instancingMorph,ft.skinning=Q.skinning,ft.morphTargets=Q.morphTargets,ft.morphNormals=Q.morphNormals,ft.morphColors=Q.morphColors,ft.morphTargetsCount=Q.morphTargetsCount,ft.numClippingPlanes=Q.numClippingPlanes,ft.numIntersection=Q.numClipIntersection,ft.vertexAlphas=Q.vertexAlphas,ft.vertexTangents=Q.vertexTangents,ft.toneMapping=Q.toneMapping}function jl(R,Q,ft,ht,J){Q.isScene!==!0&&(Q=Rt),fe.resetTextureUnits();const bt=Q.fog,Bt=ht.isMeshStandardMaterial?Q.environment:null,Vt=I===null?C.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:hr,Dt=(ht.isMeshStandardMaterial?Je:Ke).get(ht.envMap||Bt),Wt=ht.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,se=!!ft.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),ee=!!ft.morphAttributes.position,Me=!!ft.morphAttributes.normal,He=!!ft.morphAttributes.color;let an=As;ht.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(an=C.toneMapping);const Pe=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,Ue=Pe!==void 0?Pe.length:0,ne=Gt.get(ht),Be=_.state.lights;if(dt===!0&&(tt===!0||R!==w)){const un=R===w&&ht.id===D;Ct.setState(ht,R,un)}let ye=!1;ht.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==Be.state.version||ne.outputColorSpace!==Vt||J.isBatchedMesh&&ne.batching===!1||!J.isBatchedMesh&&ne.batching===!0||J.isBatchedMesh&&ne.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&ne.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&ne.instancing===!1||!J.isInstancedMesh&&ne.instancing===!0||J.isSkinnedMesh&&ne.skinning===!1||!J.isSkinnedMesh&&ne.skinning===!0||J.isInstancedMesh&&ne.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ne.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ne.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ne.instancingMorph===!1&&J.morphTexture!==null||ne.envMap!==Dt||ht.fog===!0&&ne.fog!==bt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==Ct.numPlanes||ne.numIntersection!==Ct.numIntersection)||ne.vertexAlphas!==Wt||ne.vertexTangents!==se||ne.morphTargets!==ee||ne.morphNormals!==Me||ne.morphColors!==He||ne.toneMapping!==an||ne.morphTargetsCount!==Ue)&&(ye=!0):(ye=!0,ne.__version=ht.version);let Tn=ne.currentProgram;ye===!0&&(Tn=Mi(ht,Q,J));let oi=!1,Le=!1,ka=!1;const $e=Tn.getUniforms(),qn=ne.uniforms;if(Ot.useProgram(Tn.program)&&(oi=!0,Le=!0,ka=!0),ht.id!==D&&(D=ht.id,Le=!0),oi||w!==R){Ot.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),$e.setValue(H,"projectionMatrix",R.projectionMatrix),$e.setValue(H,"viewMatrix",R.matrixWorldInverse);const Vn=$e.map.cameraPosition;Vn!==void 0&&Vn.setValue(H,Mt.setFromMatrixPosition(R.matrixWorld)),$t.logarithmicDepthBuffer&&$e.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&$e.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,Le=!0,ka=!0)}if(J.isSkinnedMesh){$e.setOptional(H,J,"bindMatrix"),$e.setOptional(H,J,"bindMatrixInverse");const un=J.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),$e.setValue(H,"boneTexture",un.boneTexture,fe))}J.isBatchedMesh&&($e.setOptional(H,J,"batchingTexture"),$e.setValue(H,"batchingTexture",J._matricesTexture,fe),$e.setOptional(H,J,"batchingIdTexture"),$e.setValue(H,"batchingIdTexture",J._indirectTexture,fe),$e.setOptional(H,J,"batchingColorTexture"),J._colorsTexture!==null&&$e.setValue(H,"batchingColorTexture",J._colorsTexture,fe));const vn=ft.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&At.update(J,ft,Tn),(Le||ne.receiveShadow!==J.receiveShadow)&&(ne.receiveShadow=J.receiveShadow,$e.setValue(H,"receiveShadow",J.receiveShadow)),ht.isMeshGouraudMaterial&&ht.envMap!==null&&(qn.envMap.value=Dt,qn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),ht.isMeshStandardMaterial&&ht.envMap===null&&Q.environment!==null&&(qn.envMapIntensity.value=Q.environmentIntensity),Le&&($e.setValue(H,"toneMappingExposure",C.toneMappingExposure),ne.needsLights&&of(qn,ka),bt&&ht.fog===!0&&St.refreshFogUniforms(qn,bt),St.refreshMaterialUniforms(qn,ht,k,st,_.state.transmissionRenderTarget[R.id]),Xu.upload(H,Ns(ne),qn,fe)),ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(Xu.upload(H,Ns(ne),qn,fe),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&$e.setValue(H,"center",J.center),$e.setValue(H,"modelViewMatrix",J.modelViewMatrix),$e.setValue(H,"normalMatrix",J.normalMatrix),$e.setValue(H,"modelMatrix",J.matrixWorld),ht.isShaderMaterial||ht.isRawShaderMaterial){const un=ht.uniformsGroups;for(let Vn=0,gr=un.length;Vn<gr;Vn++){const Qi=un[Vn];pe.update(Qi,Tn),pe.bind(Qi,Tn)}}return Tn}function of(R,Q){R.ambientLightColor.needsUpdate=Q,R.lightProbe.needsUpdate=Q,R.directionalLights.needsUpdate=Q,R.directionalLightShadows.needsUpdate=Q,R.pointLights.needsUpdate=Q,R.pointLightShadows.needsUpdate=Q,R.spotLights.needsUpdate=Q,R.spotLightShadows.needsUpdate=Q,R.rectAreaLights.needsUpdate=Q,R.hemisphereLights.needsUpdate=Q}function Zl(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(R,Q,ft){const ht=Gt.get(R);ht.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),Gt.get(R.texture).__webglTexture=Q,Gt.get(R.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:ft,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Q){const ft=Gt.get(R);ft.__webglFramebuffer=Q,ft.__useDefaultFramebuffer=Q===void 0};const Lo=H.createFramebuffer();this.setRenderTarget=function(R,Q=0,ft=0){I=R,z=Q,L=ft;let ht=!0,J=null,bt=!1,Bt=!1;if(R){const Dt=Gt.get(R);if(Dt.__useDefaultFramebuffer!==void 0)Ot.bindFramebuffer(H.FRAMEBUFFER,null),ht=!1;else if(Dt.__webglFramebuffer===void 0)fe.setupRenderTarget(R);else if(Dt.__hasExternalTextures)fe.rebindTextures(R,Gt.get(R.texture).__webglTexture,Gt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const ee=R.depthTexture;if(Dt.__boundDepthTexture!==ee){if(ee!==null&&Gt.has(ee)&&(R.width!==ee.image.width||R.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(R)}}const Wt=R.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Bt=!0);const se=Gt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(se[Q])?J=se[Q][ft]:J=se[Q],bt=!0):R.samples>0&&fe.useMultisampledRTT(R)===!1?J=Gt.get(R).__webglMultisampledFramebuffer:Array.isArray(se)?J=se[ft]:J=se,F.copy(R.viewport),W.copy(R.scissor),$=R.scissorTest}else F.copy(Ht).multiplyScalar(k).floor(),W.copy(ae).multiplyScalar(k).floor(),$=oe;if(ft!==0&&(J=Lo),Ot.bindFramebuffer(H.FRAMEBUFFER,J)&&ht&&Ot.drawBuffers(R,J),Ot.viewport(F),Ot.scissor(W),Ot.setScissorTest($),bt){const Dt=Gt.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt.__webglTexture,ft)}else if(Bt){const Dt=Q;for(let Wt=0;Wt<R.textures.length;Wt++){const se=Gt.get(R.textures[Wt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Wt,se.__webglTexture,ft,Dt)}}else if(R!==null&&ft!==0){const Dt=Gt.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Dt.__webglTexture,ft)}D=-1},this.readRenderTargetPixels=function(R,Q,ft,ht,J,bt,Bt,Vt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Gt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Bt!==void 0&&(Dt=Dt[Bt]),Dt){Ot.bindFramebuffer(H.FRAMEBUFFER,Dt);try{const Wt=R.textures[Vt],se=Wt.format,ee=Wt.type;if(!$t.textureFormatReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=R.width-ht&&ft>=0&&ft<=R.height-J&&(R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Vt),H.readPixels(Q,ft,ht,J,Qt.convert(se),Qt.convert(ee),bt))}finally{const Wt=I!==null?Gt.get(I).__webglFramebuffer:null;Ot.bindFramebuffer(H.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(R,Q,ft,ht,J,bt,Bt,Vt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Gt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Bt!==void 0&&(Dt=Dt[Bt]),Dt)if(Q>=0&&Q<=R.width-ht&&ft>=0&&ft<=R.height-J){Ot.bindFramebuffer(H.FRAMEBUFFER,Dt);const Wt=R.textures[Vt],se=Wt.format,ee=Wt.type;if(!$t.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Me=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Me),H.bufferData(H.PIXEL_PACK_BUFFER,bt.byteLength,H.STREAM_READ),R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Vt),H.readPixels(Q,ft,ht,J,Qt.convert(se),Qt.convert(ee),0);const He=I!==null?Gt.get(I).__webglFramebuffer:null;Ot.bindFramebuffer(H.FRAMEBUFFER,He);const an=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await YE(H,an,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Me),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,bt),H.deleteBuffer(Me),H.deleteSync(an),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Q=null,ft=0){const ht=Math.pow(2,-ft),J=Math.floor(R.image.width*ht),bt=Math.floor(R.image.height*ht),Bt=Q!==null?Q.x:0,Vt=Q!==null?Q.y:0;fe.setTexture2D(R,0),H.copyTexSubImage2D(H.TEXTURE_2D,ft,0,0,Bt,Vt,J,bt),Ot.unbindTexture()};const Us=H.createFramebuffer(),lf=H.createFramebuffer();this.copyTextureToTexture=function(R,Q,ft=null,ht=null,J=0,bt=null){bt===null&&(J!==0?(Vl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=J,J=0):bt=0);let Bt,Vt,Dt,Wt,se,ee,Me,He,an;const Pe=R.isCompressedTexture?R.mipmaps[bt]:R.image;if(ft!==null)Bt=ft.max.x-ft.min.x,Vt=ft.max.y-ft.min.y,Dt=ft.isBox3?ft.max.z-ft.min.z:1,Wt=ft.min.x,se=ft.min.y,ee=ft.isBox3?ft.min.z:0;else{const vn=Math.pow(2,-J);Bt=Math.floor(Pe.width*vn),Vt=Math.floor(Pe.height*vn),R.isDataArrayTexture?Dt=Pe.depth:R.isData3DTexture?Dt=Math.floor(Pe.depth*vn):Dt=1,Wt=0,se=0,ee=0}ht!==null?(Me=ht.x,He=ht.y,an=ht.z):(Me=0,He=0,an=0);const Ue=Qt.convert(Q.format),ne=Qt.convert(Q.type);let Be;Q.isData3DTexture?(fe.setTexture3D(Q,0),Be=H.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(fe.setTexture2DArray(Q,0),Be=H.TEXTURE_2D_ARRAY):(fe.setTexture2D(Q,0),Be=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,Q.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,Q.unpackAlignment);const ye=H.getParameter(H.UNPACK_ROW_LENGTH),Tn=H.getParameter(H.UNPACK_IMAGE_HEIGHT),oi=H.getParameter(H.UNPACK_SKIP_PIXELS),Le=H.getParameter(H.UNPACK_SKIP_ROWS),ka=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Pe.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Pe.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Wt),H.pixelStorei(H.UNPACK_SKIP_ROWS,se),H.pixelStorei(H.UNPACK_SKIP_IMAGES,ee);const $e=R.isDataArrayTexture||R.isData3DTexture,qn=Q.isDataArrayTexture||Q.isData3DTexture;if(R.isDepthTexture){const vn=Gt.get(R),un=Gt.get(Q),Vn=Gt.get(vn.__renderTarget),gr=Gt.get(un.__renderTarget);Ot.bindFramebuffer(H.READ_FRAMEBUFFER,Vn.__webglFramebuffer),Ot.bindFramebuffer(H.DRAW_FRAMEBUFFER,gr.__webglFramebuffer);for(let Qi=0;Qi<Dt;Qi++)$e&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Gt.get(R).__webglTexture,J,ee+Qi),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Gt.get(Q).__webglTexture,bt,an+Qi)),H.blitFramebuffer(Wt,se,Bt,Vt,Me,He,Bt,Vt,H.DEPTH_BUFFER_BIT,H.NEAREST);Ot.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(J!==0||R.isRenderTargetTexture||Gt.has(R)){const vn=Gt.get(R),un=Gt.get(Q);Ot.bindFramebuffer(H.READ_FRAMEBUFFER,Us),Ot.bindFramebuffer(H.DRAW_FRAMEBUFFER,lf);for(let Vn=0;Vn<Dt;Vn++)$e?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,vn.__webglTexture,J,ee+Vn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,vn.__webglTexture,J),qn?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,un.__webglTexture,bt,an+Vn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,un.__webglTexture,bt),J!==0?H.blitFramebuffer(Wt,se,Bt,Vt,Me,He,Bt,Vt,H.COLOR_BUFFER_BIT,H.NEAREST):qn?H.copyTexSubImage3D(Be,bt,Me,He,an+Vn,Wt,se,Bt,Vt):H.copyTexSubImage2D(Be,bt,Me,He,Wt,se,Bt,Vt);Ot.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else qn?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(Be,bt,Me,He,an,Bt,Vt,Dt,Ue,ne,Pe.data):Q.isCompressedArrayTexture?H.compressedTexSubImage3D(Be,bt,Me,He,an,Bt,Vt,Dt,Ue,Pe.data):H.texSubImage3D(Be,bt,Me,He,an,Bt,Vt,Dt,Ue,ne,Pe):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,bt,Me,He,Bt,Vt,Ue,ne,Pe.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,bt,Me,He,Pe.width,Pe.height,Ue,Pe.data):H.texSubImage2D(H.TEXTURE_2D,bt,Me,He,Bt,Vt,Ue,ne,Pe);H.pixelStorei(H.UNPACK_ROW_LENGTH,ye),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Tn),H.pixelStorei(H.UNPACK_SKIP_PIXELS,oi),H.pixelStorei(H.UNPACK_SKIP_ROWS,Le),H.pixelStorei(H.UNPACK_SKIP_IMAGES,ka),bt===0&&Q.generateMipmaps&&H.generateMipmap(Be),Ot.unbindTexture()},this.initRenderTarget=function(R){Gt.get(R).__webglFramebuffer===void 0&&fe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?fe.setTextureCube(R,0):R.isData3DTexture?fe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?fe.setTexture2DArray(R,0):fe.setTexture2D(R,0),Ot.unbindTexture()},this.resetState=function(){z=0,L=0,I=null,Ot.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ha}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=ze._getDrawingBufferColorSpace(e),i.unpackColorSpace=ze._getUnpackColorSpace()}}const Ia={brand:"Flame N Burger",nav:[{label:"Menu",to:"menu"},{label:"The grill",to:"grill"},{label:"Visit",to:"visit"}],hero:{script:"Straight off the grill",head:["BORN","TO BE","FLAMED."],body:`Charbroiled patties. Melty cheese.
Zero regrets.`,cta:"Get flamed",strip:["Charbroiled beef","Melted cheese","Crisp lettuce","Fresh tomato","Toasted bun","Golden fries"],slides:[{name:"Golden Fries",price:"HOT",note:"crispy & salted"},{name:"Classic Flame",price:"HOT",note:"charbroiled burger"}]},apart:{script:"First, we stack it",head:["TAKEN","APART."],body:`Toasted bun, charbroiled beef,
melty cheese and fresh veg.`,cta:"See where it lands"},caught:{script:"Then we stack it",head:["STACKED","HOT."],body:`Every layer caught, stacked
and served hot.`},splash:{script:"Hold your breath",head:["NOW,","MELT."],body:`542 Richgrove Dr, Richgrove, CA.
Call 661-370-0333.`,cta:"Call to order",done:"Calling Flame N Burger"},chapters:["Burger","Apart","Stacked","Melt"]},tf=10,fR=2*Math.atan(1/tf)*180/Math.PI,fm=Math.PI*2;function hR(){let e=7;const i=()=>(e=e*1664525+1013904223>>>0,e/4294967296),s=g=>{const v=Float32Array.from({length:g*g},i),y=new Float32Array(256*256);for(let S=0;S<256;S++)for(let E=0;E<256;E++){const b=E/256*g,M=S/256*g,_=Math.floor(b),U=Math.floor(M);let N=b-_,C=M-U;N=N*N*(3-2*N),C=C*C*(3-2*C);const B=v[U%g*g+_%g],z=v[U%g*g+(_+1)%g],L=v[(U+1)%g*g+_%g],I=v[(U+1)%g*g+(_+1)%g];y[S*256+E]=(B+(z-B)*N)*(1-C)+(L+(I-L)*N)*C}return y},l=()=>{const g=new Float32Array(65536);let v=.5,y=0;for(const S of[4,8,16,32,64]){const E=s(S);for(let b=0;b<g.length;b++)g[b]+=E[b]*v;y+=v,v*=.5}for(let S=0;S<g.length;S++)g[S]=Math.min(1,Math.max(0,(g[S]/y-.5)*1.7+.5));return g},u=l(),h=l(),d=s(64),p=new Uint8Array(256*256*4);for(let g=0;g<256*256;g++)p[g*4]=u[g]*255,p[g*4+1]=h[g]*255,p[g*4+2]=d[g]*255,p[g*4+3]=i()*255;const m=new xT(p,256,256,Pi);return m.wrapS=m.wrapT=Yu,m.magFilter=xi,m.minFilter=fa,m.generateMipmaps=!0,m.needsUpdate=!0,m}const dR=()=>({uNoise:{value:hR()},uTime:{value:0},uAspect:{value:1.6},uBand:{value:new ge(-.6,-1.6)},uSplit:{value:.6},uFlood:{value:new be(0,-.6,0,0)},uL:{value:new lt(-.42,.55,.72).normalize()},uEmber:{value:0}}),vr=`
uniform sampler2D uNoise;
uniform float uTime;
float nz(vec2 p) { return texture2D(uNoise, p).r; }
float nz2(vec2 p) { return texture2D(uNoise, p).g; }
`,Vy=`
uniform vec2 uBand;
uniform float uSplit;
uniform vec4 uFlood;
float inEdge(float d, float aa) { return smoothstep(-aa, aa, d); }
float creamMask(vec2 p) {
  float aa = max(fwidth(p.y), 1e-4) * 0.9;
  float top = uBand.x + 0.013 * sin(p.x * 2.9 + uTime * 0.6) + 0.008 * sin(p.x * 6.7 - uTime * 0.43);
  float m = inEdge(top - p.y, aa);
  // papel picado: scallops, then a row of cut-outs above them
  float c = 0.17;
  float ix = mod(p.x + c * 0.5, c) - c * 0.5;
  float iy = p.y - uBand.y + 0.006 * sin(p.x * 5.0 + uTime * 0.8);
  float body = inEdge(iy, aa);
  float disc = inEdge(c * 0.492 - length(vec2(ix, iy)), aa);
  m *= max(body, disc);
  float jx = mod(p.x, c) - c * 0.5;
  float holes = inEdge(0.026 - (abs(ix) * 1.5 + abs(iy + 0.026)), aa);
  holes = max(holes, inEdge(0.0105 - length(vec2(abs(ix) - 0.043, iy + 0.004)), aa));
  holes = max(holes, inEdge(0.0115 - length(vec2(jx, iy - 0.036)), aa));
  holes = max(holes, inEdge(0.02 - max(abs(ix) * 1.9 + (iy - 0.052) * 0.9, 0.052 - iy), aa) * step(0.052, iy));
  return m * (1.0 - holes);
}
/** > 0 on the ink side of the liquid divide */
float inkSide(vec2 p) {
  float e = uSplit + 0.052 * sin(p.y * 2.3 + uTime * 0.38) + 0.026 * sin(p.y * 5.3 - uTime * 0.55)
    + 0.16 * (nz(vec2(p.y * 0.16 + 0.31, uTime * 0.011)) - 0.5);
  return p.x - e;
}
float floodMask(vec2 p) {
  if (uFlood.z <= 0.0) return 0.0;
  float r = length(p - uFlood.xy) + 0.42 * (nz(p * 0.2 + 0.1) - 0.5) + 0.12 * (nz2(p * 0.7) - 0.5);
  return 1.0 - smoothstep(uFlood.z - 0.34, uFlood.z, r);
}
`,ef=`
uniform vec4 uSl; // ndc near, ndc far, centre distance, range
void sliceDepth(inout vec4 pos, float dist) {
  float dd = clamp(0.5 + (dist - uSl.z) / uSl.w, 0.0, 1.0);
  pos.z = mix(uSl.x, uSl.y, dd) * pos.w;
}
`,_p=96;function pR(o,e,i=0,s=3){const u=.98-Math.max(0,Math.min(_p-1,e))/_p*1.94;o.set(u-1.94/_p*.94,u,tf-i,s)}const Tm=()=>({value:new be(0,1,tf,3)}),nf={transparent:!0,blending:uy,blendEquation:Es,blendSrc:qu,blendDst:Pl,blendSrcAlpha:qu,blendDstAlpha:Pl},pa={...nf,depthTest:!1,depthWrite:!1};function Ts(o,e,i=0,s=3){o.renderOrder=e;const l=o.material.uniforms?.uSl;l&&pR(l.value,e,i,s)}class mR{constructor(e){Z(this,"mesh");Z(this,"u");this.u={...e,uScroll:{value:0},uFocus:{value:new ge(.3,-.1)},uPulse:{value:new ge(0,0)},uHitAt:{value:new ge(.3,-.6)},uMouse:{value:new ge(0,0)}};const i=new dn({uniforms:this.u,depthTest:!1,depthWrite:!1,vertexShader:`
        uniform float uAspect;
        varying vec2 vP;
        void main() {
          vP = position.xy * vec2(2.0 * uAspect, 2.0);
          gl_Position = vec4(position.xy * 2.0, 0.0, 1.0);
        }`,fragmentShader:`
        ${vr}
        uniform float uAspect;
        ${Vy}
        uniform float uScroll;
        uniform vec2 uFocus;
        uniform vec2 uPulse;
        uniform vec2 uHitAt;
        uniform vec2 uMouse;
        varying vec2 vP;

        const vec3 COBALT = vec3(0.722, 0.137, 0.047);
        const vec3 DEEP = vec3(0.400, 0.055, 0.020);
        const vec3 INK = vec3(0.047, 0.027, 0.020);
        const vec3 CREAM = vec3(0.969, 0.902, 0.757);

        // pressed Talavera tile: an eight-petal rosette, its ring and the corner quarters
        float line(float d, float w, float aa) { return 1.0 - smoothstep(w - aa, w + aa, abs(d)); }
        float tile(vec2 p) {
          float c = 0.36;
          vec2 q = mod(p, c) - c * 0.5;
          q /= c;
          float aa = fwidth(p.x) / c * 1.2;
          float r = length(q);
          float a = atan(q.y, q.x);
          float petal = 0.205 + 0.085 * cos(a * 8.0);
          float k = line(r - petal, 0.007, aa);
          k = max(k, line(r - 0.075, 0.007, aa));
          k = max(k, line(r - 0.36, 0.006, aa));
          vec2 o = 0.5 - abs(q);
          float ro = length(o);
          k = max(k, line(ro - 0.15 - 0.025 * cos(atan(o.y, o.x) * 8.0), 0.007, aa));
          k = max(k, line(min(o.x, o.y), 0.004, aa) * 0.7);
          return k;
        }

        void main() {
          vec2 p = vP;
          vec2 q = p - vec2(0.0, uScroll);
          float aa = max(fwidth(p.x), 1e-4);

          // ---------- first page: cobalt poured over ink
          float d = inkSide(p);
          float far = length((p - vec2(uSplit - 0.35, 0.05)) * vec2(0.55, 0.8));
          vec3 cob = mix(COBALT * 1.16, DEEP * 1.1, smoothstep(0.05, 1.25, far));
          float t = tile(q + vec2(0.06, 0.02));
          cob += t * vec3(0.105, 0.045, 0.020) * (0.35 + 0.65 * smoothstep(1.3, 0.2, length(p - uMouse)));
          // the thick glossy lip of the pour
          float lip = smoothstep(-0.10, 0.0, d);
          cob *= 1.0 - 0.22 * lip * lip;
          cob += exp(-pow((d + 0.026) / 0.0075, 2.0)) * vec3(0.95, 0.55, 0.30) * (0.35 + 0.65 * nz(vec2(p.y * 0.35 - uTime * 0.02, 0.4)));
          vec3 ink = INK * (1.0 - 0.45 * exp(-max(d, 0.0) / 0.05));
          ink += vec3(0.110, 0.040, 0.020) * smoothstep(1.2, 0.0, length((p - vec2(uSplit + 0.65, -0.05)) * vec2(0.9, 0.8)));
          vec3 col = mix(cob, ink, smoothstep(-aa, aa, d));

          // ---------- second page: broth ripples in the dark
          vec2 f = (p - uFocus) * vec2(1.0, 1.35);
          float r = length(f);
          float wob = (nz(f * 0.16 + uTime * 0.006) - 0.5) * 1.5;
          float ph = r * 15.0 - uTime * 1.1 + wob * 3.0;
          float ring = sin(ph);
          float crest = pow(max(ring, 0.0), 3.0);
          vec3 dark = mix(COBALT * 0.78, INK * 0.95, smoothstep(0.1, 1.75, length((p - vec2(uFocus.x - 0.55, 0.15)) * vec2(0.72, 0.8))));
          dark += (crest * 0.085 - 0.02) * vec3(1.25, 0.55, 0.25) * exp(-r * 0.85);
          float pr = uPulse.x * 2.2;
          float hr = length((p - uHitAt) * vec2(1.0, 1.35));
          dark += exp(-pow((hr - pr) / 0.09, 2.0)) * uPulse.y * smoothstep(0.0, 0.5, pr) * vec3(0.55, 0.22, 0.08);
          float below = smoothstep(-0.01, 0.01, uBand.y + 0.02 - p.y);
          col = mix(col, dark, below);

          // ---------- cream band
          float cm = creamMask(p);
          vec2 cq = q * 1.0;
          vec3 cr = CREAM - tile(cq + 0.1) * vec3(0.045, 0.030, 0.020);
          cr *= 1.0 - 0.035 * (nz(q * 0.9) - 0.3);
          // a paper-cut sun on the right, half under the fold
          vec2 sc = (p - vec2(uAspect * 0.74, uBand.y + 0.16)) / clamp(uAspect, 0.62, 1.0);
          float sa = atan(sc.y, sc.x) + uTime * 0.03;
          float tri = abs(fract(sa * 20.0 / 6.28318) - 0.5) * 2.0;
          float sr = length(sc);
          float ray = 1.0 - smoothstep(-aa, aa, sr - (0.40 + 0.11 * tri));
          float gap = smoothstep(-aa, aa, sr - 0.335) * (1.0 - smoothstep(-aa, aa, sr - 0.365));
          float core = 1.0 - smoothstep(-aa, aa, sr - 0.335);
          cr = mix(cr, COBALT, ray * (1.0 - gap));
          cr = mix(cr, vec3(1.0, 0.48, 0.10), core);
          float petals = abs(fract((sa - uTime * 0.06) * 12.0 / 6.28318) - 0.5) * 2.0;
          cr = mix(cr, CREAM, core * (1.0 - smoothstep(-aa, aa, sr - (0.17 + 0.09 * petals))));
          cr = mix(cr, vec3(1.0, 0.69, 0.125), 1.0 - smoothstep(-aa, aa, sr - 0.095));
          // soft shade where the pour sits above it
          cr *= 1.0 - 0.10 * exp(-max(uBand.x - p.y, 0.0) / 0.035);
          col = mix(col, cr, cm);
          // paper shadow on the dark under the scallops
          float sh = exp(-max(uBand.y - 0.06 - p.y, 0.0) / 0.06) * below * (1.0 - cm);
          col *= 1.0 - 0.45 * sh;

          // ---------- ember room, flooding out from the impact
          float fm = floodMask(p);
          if (fm > 0.0) {
            vec2 w = p * 0.16;
            float smoke = nz(w + vec2(uTime * 0.006, -uTime * 0.014) + 0.12 * (nz2(w * 1.7 - uTime * 0.008) - 0.5));
            vec3 em = vec3(0.040, 0.014, 0.012);
            em += vec3(0.37, 0.115, 0.026) * exp(-dot((p - vec2(uAspect * 1.02, 0.42)) * vec2(0.62, 0.85), (p - vec2(uAspect * 1.02, 0.42)) * vec2(0.62, 0.85)) * 1.35) * (0.35 + 1.0 * smoke);
            em += vec3(0.25, 0.048, 0.016) * exp(-dot((p - vec2(-uAspect * 0.95, -1.1)) * vec2(0.55, 0.9), (p - vec2(-uAspect * 0.95, -1.1)) * vec2(0.55, 0.9)) * 1.8) * (0.4 + 0.8 * smoke);
            em += vec3(0.12, 0.036, 0.012) * smoothstep(0.42, 0.95, smoke) * (0.35 + 0.65 * smoothstep(-1.0, 0.6, p.x));
            // the page burns like paper: it chars first, then the rim glows, then the room is behind it
            col *= 1.0 - smoothstep(0.02, 0.42, fm);
            col += em * smoothstep(0.45, 1.0, fm);
            float rim = exp(-pow((fm - 0.50) / 0.13, 2.0));
            col += (rim * vec3(0.95, 0.27, 0.035) + pow(rim, 6.0) * vec3(0.25, 0.30, 0.10)) * uFlood.w * (0.55 + 0.7 * nz2(p * 0.45 + uTime * 0.02));
          }

          // vignette + dither
          vec2 v = p / vec2(uAspect, 1.0);
          col *= 1.0 - 0.20 * (1.0 - cm) * smoothstep(0.7, 1.7, dot(v, v));
          col += (texture2D(uNoise, gl_FragCoord.xy / 256.0).a - 0.5) / 128.0;
          gl_FragColor = vec4(col, 1.0);
        }`});this.mesh=new nn(new $n(1,1),i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=0}}class vR{constructor(e,i,s){Z(this,"mesh");Z(this,"u");this.u={...e,uTex:{value:i},uLevel:{value:-1.4},uImp:{value:new be(0,-.6,-1,0)},uShadow:{value:new lt(0,-.6,0)},uSlosh:{value:0}};const l=new dn({...pa,uniforms:this.u,vertexShader:`
        uniform float uAspect;
        varying vec2 vP;
        void main() { vP = position.xy * vec2(2.0 * uAspect, 2.0); gl_Position = vec4(position.xy * 2.0, 0.0, 1.0); }`,fragmentShader:`
        ${vr}
        uniform float uAspect;
        uniform sampler2D uTex;
        uniform float uLevel;
        uniform vec4 uImp;
        uniform vec3 uShadow;
        uniform float uSlosh;
        uniform float uEmber;
        varying vec2 vP;
        const float H0 = 0.30;
        vec2 plane(vec2 p, float lv) { float k = H0 / max(lv + H0 - p.y, 0.02); return vec2(p.x * k, k * 1.15); }
        float edge(float x) {
          float e = uLevel + uSlosh * (0.05 * sin(x * 1.7 - uTime * 2.3) + 0.03 * sin(x * 3.9 + uTime * 3.1));
          e += 0.007 * sin(x * 5.0 + uTime * 1.3) + 0.004 * sin(x * 11.0 - uTime * 1.9);
          float dx = (x - uImp.x) * 1.6;
          float t = max(uImp.z, 0.0);
          e += uImp.w * 0.055 * sin(abs(dx) * 7.0 - t * 9.0) * exp(-abs(dx) * 0.7) * exp(-t * 1.3) * step(0.0, uImp.z);
          return e;
        }
        float height(vec2 w, vec2 c) {
          float h = (nz(w * 0.33 + vec2(uTime * 0.02, uTime * 0.013)) - 0.5) * 0.9 + (nz2(w * 0.9 - vec2(uTime * 0.03, 0.0)) - 0.5) * 0.35;
          if (uImp.z >= 0.0) {
            float r = length((w - c) * vec2(1.0, 1.9));
            float front = uImp.z * 1.15;
            h += uImp.w * 1.6 * sin(r * 17.0 - uImp.z * 13.0) * exp(-abs(r - front * 0.6) * 1.6) * exp(-uImp.z * 0.9) * smoothstep(front + 0.12, front - 0.2, r);
          }
          return h;
        }
        void main() {
          float lv = edge(vP.x);
          float d = lv - vP.y;
          float aa = fwidth(vP.y);
          float a = clamp(d / aa + 0.5, 0.0, 1.0);
          if (a <= 0.0) discard;
          vec2 w = plane(vP, uLevel);
          vec2 c = plane(uImp.xy, uLevel);
          float e = 0.018;
          float h0 = height(w, c);
          vec2 g = vec2(height(w + vec2(e, 0.0), c) - h0, height(w + vec2(0.0, e), c) - h0) / e;
          vec2 uv = w * 1.05 + clamp(g, -3.0, 3.0) * 0.0075 + vec2(uTime * 0.004, 0.0);
          vec3 t = texture2D(uTex, uv).rgb;
          vec3 n = normalize(vec3(-g.x * 0.16, 1.0, g.y * 0.16));
          vec3 V = normalize(vec3(0.0, 0.34, 1.0));
          vec3 L = normalize(vec3(-0.35, 0.5, -0.7));
          float spec = pow(max(dot(reflect(-L, n), V), 0.0), 48.0);
          float far = exp(-d / 0.16);
          vec3 col = t * vec3(0.98, 0.86, 0.80);
          col = mix(col, vec3(0.50, 0.24, 0.020), 0.22 + 0.25 * smoothstep(0.1, 0.9, d));
          col += vec3(1.0, 0.62, 0.12) * far * 0.22;
          col += spec * vec3(1.0, 0.74, 0.48) * 0.6;
          col *= 0.86 + 0.5 * clamp(g.y * 0.22 + 0.25, 0.0, 1.0);
          // meniscus: light through the thin lip
          col += vec3(1.0, 0.78, 0.25) * exp(-pow((d - 0.010) / 0.007, 2.0)) * 0.75;
          // the taco's shadow on the surface
          vec2 sd = (vP - uShadow.xy) / vec2(0.46, 0.10);
          col *= 1.0 - uShadow.z * exp(-dot(sd, sd));
          gl_FragColor = vec4(col * a, a);
        }`});this.mesh=new nn(new $n(1,1),l),this.mesh.frustumCulled=!1,this.mesh.renderOrder=s}}class gR{constructor(e,i,s,l,u){Z(this,"back");Z(this,"front");Z(this,"u");this.u={uNoise:e.uNoise,uTime:e.uTime,uC0:{value:i[0]},uC1:{value:i[1]},uC2:{value:i[2]},uS0:{value:s[0]},uS1:{value:s[1]},uS2:{value:s[2]},uAt:{value:new be(0,-.6,2.8,1)},uW:{value:new lt(1,0,0)},uSx:{value:new lt(1,1,1)},uSy:{value:new lt(1,1,1)}};const h=p=>new dn({...pa,uniforms:this.u,defines:p?{FRONT:1}:{},vertexShader:`
          uniform vec4 uAt;
          varying vec2 vQ; // frame units: width = 1, origin at the foot of the crown
          void main() {
            vQ = vec2(position.x * 1.3, (position.y + 0.5) * 1.35 - 0.25);
            gl_Position = projectionMatrix * viewMatrix * vec4(uAt.xy + vQ * uAt.z, 0.0, 1.0);
          }`,fragmentShader:`
          ${vr}
          uniform sampler2D uC0, uC1, uC2, uS0, uS1, uS2;
          uniform vec4 uAt;
          uniform vec3 uW, uSx, uSy;
          varying vec2 vQ;
          const float FOOT = 0.19; // foot of the crown, from the bottom of the frame
          vec2 at(float sx, float sy) {
            vec2 q = vQ + 0.006 * vec2(nz(vQ * 1.5 + uTime * 0.05) - 0.5, nz2(vQ * 1.5 - uTime * 0.04) - 0.5);
            return vec2(q.x / sx + 0.5, q.y / (q.y > 0.0 ? sy : 1.0) * 1.5 + FOOT);
          }
          // distance to the liquid's outline, with the photo's flat puddle around the crown taken away
          float sd(sampler2D t, vec2 u, float foot) {
            vec2 c = clamp(u, 0.001, 0.999);
            vec2 q = vec2(u.x - 0.5, (u.y - FOOT) / 1.5);
            float puddle = (1.0 - smoothstep(1.06, 1.32, length(q / vec2(0.455, 0.088)))) * smoothstep(foot, foot + 0.07, abs(q.x));
            return texture2D(t, c).r * 2.0 - 1.0 - 4.0 * length(u - c) - 1.2 * puddle;
          }
          void main() {
            vec2 u0 = at(uSx.x, uSy.x), u1 = at(uSx.y, uSy.y), u2 = at(uSx.z, uSy.z);
            float d = uW.x * sd(uS0, u0, 0.27) + uW.y * sd(uS1, u1, 0.275) + uW.z * sd(uS2, u2, 0.30);
            float aa = max(fwidth(d), 0.002);
            float a = clamp(d / aa * 0.8 + 0.5, 0.0, 1.0);
            // melt the photo's own puddle into the pool around it
            float el = length(vec2(vQ.x, min(vQ.y, 0.0)) / vec2(0.455, 0.088));
            float low = 1.0 - smoothstep(0.045, 0.12, vQ.y);
            a *= mix(1.0, 1.0 - smoothstep(0.50, 0.82, el), low);
            a *= 1.0 - smoothstep(0.66, 0.76, abs(vQ.x) / 0.455) * (1.0 - smoothstep(0.10, 0.16, vQ.y));
            #ifdef FRONT
            vec3 xx = vec3(vQ.x) / uSx;
            xx *= xx;
            vec3 rim = uSy * (vec3(0.045, 0.095, 0.02) + vec3(1.2, 1.9, 0.2) * xx);
            float k = dot(uW, rim);
            a *= 1.0 - smoothstep(k - 0.004, k + 0.012, vQ.y);
            #endif
            a *= uAt.w;
            if (a < 0.004) discard;
            vec3 col = uW.x * texture2D(uC0, clamp(u0, 0.0, 1.0)).rgb + uW.y * texture2D(uC1, clamp(u1, 0.0, 1.0)).rgb + uW.z * texture2D(uC2, clamp(u2, 0.0, 1.0)).rgb;
            // thin edges glow amber while the shapes are melting
            float melt = 1.0 - max(uW.x, max(uW.y, uW.z));
            col = mix(col, vec3(1.0, 0.66, 0.10), melt * 0.8 * exp(-max(d, 0.0) * 14.0));
            gl_FragColor = vec4(col * a, a);
          }`}),d=new $n(1,1);this.back=new nn(d,h(!1)),this.front=new nn(d,h(!0)),this.back.frustumCulled=this.front.frustumCulled=!1,this.back.renderOrder=l,this.front.renderOrder=u}set(e,i,s,l){const u=e>0&&e<1;if(this.back.visible=this.front.visible=u,!u)return;const h=(y,S)=>{const E=Math.max(0,Math.min(1,(e-y)/(S-y)));return E*E*(3-2*E)},d=h(.09,.19),p=h(.5,.68);this.u.uW.value.set(1-d,d*(1-p),d*p);const m=1-Math.pow(1-Math.min(1,e/.4),3),g=h(.42,.72),v=h(.62,1);this.u.uSy.value.set(.25+1.9*h(0,.2),.3+.78*m-.5*g,1.25-1.1*v),this.u.uSx.value.set(.55+.5*h(0,.16),.74+.28*m+.12*g,.96+.16*v),this.u.uAt.value.set(i,s,l,1-h(.88,1))}}const af=o=>{const e=new zy,i=new $n(1,1);return e.index=i.index,e.setAttribute("position",i.getAttribute("position")),e.setAttribute("uv",i.getAttribute("uv")),e.instanceCount=o,e},Rs=(o,e,i,s)=>{const l=o.instanceCount,u=new Float32Array(l*i);for(let h=0;h<l;h++)u.set(s(h),h*i);o.setAttribute(e,new ku(u,i))},sf=o=>()=>{o=o+1831565813|0;let e=Math.imul(o^o>>>15,1|o);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},bm=`
vec4 bead(vec2 p, float soft, float seed) {
  float r = length(p);
  float a = 1.0 - smoothstep(1.0 - soft, 1.0, r);
  if (a <= 0.0) return vec4(0.0);
  float z = sqrt(max(1.0 - r * r, 0.0));
  vec3 n = vec3(p, z);
  // light gathers on the side away from the lamp, like in any clear drop
  float gather = smoothstep(-0.2, 1.0, dot(normalize(vec3(p, 0.35)), normalize(vec3(0.42, -0.62, 0.4))));
  vec3 col = mix(vec3(0.86, 0.46, 0.030), vec3(1.0, 0.76, 0.16), gather);
  col = mix(col, vec3(0.62, 0.28, 0.020), smoothstep(0.70, 1.0, r) * (1.0 - gather) * 0.75);
  col += vec3(1.0, 0.86, 0.45) * pow(gather, 5.0) * 0.5;
  vec2 hp = p - vec2(-0.36, 0.42);
  float h = 1.0 - smoothstep(0.10, 0.24, length(hp * vec2(1.0, 1.5)));
  col += vec3(1.0, 0.95, 0.88) * h * 0.95;
  col += vec3(1.0, 0.75, 0.5) * (1.0 - smoothstep(0.02, 0.1, length(p - vec2(0.30, -0.50)))) * 0.5;
  return vec4(col * a, a);
}
`;class _R{constructor(e,i,s=170){Z(this,"mesh");Z(this,"u");this.u={uT:{value:-1},uAt:{value:new lt(0,-.5,1)},uLevel:{value:-.5}};const l=af(s),u=sf(11);Rs(l,"aV",4,h=>{const d=h%9===0,p=u()*fm,m=.35+1.25*Math.pow(u(),.8),g=1.5+2.3*u();return[Math.cos(p)*m*1.25,g*(d?.9:1),d?3.4+2.5*u():Math.sin(p)*.6,u()*.34]}),Rs(l,"aS",3,h=>[.008+.034*Math.pow(u(),2.6),u(),h%9===0?1:0]),this.mesh=new nn(l,new dn({...pa,uniforms:this.u,vertexShader:`
          attribute vec4 aV;
          attribute vec3 aS;
          uniform float uT, uLevel;
          uniform vec3 uAt;
          varying vec2 vP;
          varying float vSoft;
          varying float vSeed;
          varying float vA;
          void main() {
            float t = uT - aV.w;
            float g = 3.1;
            vec3 v = aV.xyz * vec3(uAt.z, uAt.z, 1.0);
            // they leave from the rim of the crown, not from its middle
            vec3 p = vec3(uAt.xy, 0.0) + v * t + vec3((aV.x + sign(aV.x) * 0.35) * 0.34 * uAt.z, 0.10 * uAt.z - 0.5 * g * t * t * uAt.z, 0.0);
            vec3 vel = v - vec3(0.0, g * t * uAt.z, 0.0);
            float alive = step(0.0, t) * step(uLevel - 0.02, p.y + step(0.5, aS.z) * 9.0) * step(t, 1.9);
            float s = aS.x * uAt.z * (1.0 + 0.5 * sin(t * 24.0 + aS.y * 30.0) * exp(-t * 3.0) * 0.4) * smoothstep(0.0, 0.07, t);
            float k = clamp(length(vel.xy) * 0.13, 0.0, 0.5);
            vec2 d = normalize(vel.xy + vec2(1e-4));
            vec2 q = position.xy * 2.0;
            vP = q * 1.02;
            vSoft = mix(0.07, 0.62, aS.z * smoothstep(0.8, 3.5, p.z));
            vSeed = aS.y;
            vA = alive * mix(1.0, 0.75, aS.z) * (1.0 - smoothstep(1.55, 1.9, t));
            vec2 o = d * q.x * s * (1.0 + k) + vec2(-d.y, d.x) * q.y * s * (1.0 - k * 0.42);
            // keep the highlight upright
            vP = vec2(dot(vec2(q.x, q.y), vec2(d.x, -d.y)), dot(vec2(q.x, q.y), vec2(d.y, d.x)));
            vec4 mv = viewMatrix * vec4(p + vec3(o, 0.0), 1.0);
            gl_Position = alive > 0.5 ? projectionMatrix * mv : vec4(2.0, 2.0, 2.0, 1.0);
          }`,fragmentShader:`
          varying vec2 vP;
          varying float vSoft;
          varying float vSeed;
          varying float vA;
          ${bm}
          void main() {
            vec4 c = bead(vP, max(vSoft, fwidth(vP.x) * 1.5), vSeed) * vA;
            if (c.a < 0.004) discard;
            gl_FragColor = c;
          }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=i}}class xR{constructor(e,i,s=15){Z(this,"mesh");Z(this,"u");this.u={uT:{value:-1},uAspect:e.uAspect};const l=af(s),u=sf(5);Rs(l,"aP",4,h=>{const d=h%3,p=d===0?-.95+.18*u():d===1?.78+.2*u():-.5+1.3*u(),m=d===2?.72+.24*u():-.6+1.4*u();return[p,m,.16+.5*u(),.016+.05*Math.pow(u(),2)]}),Rs(l,"aR",2,()=>[u(),u()]),this.mesh=new nn(l,new dn({...pa,uniforms:this.u,vertexShader:`
          attribute vec4 aP; attribute vec2 aR;
          uniform float uT, uAspect;
          varying vec2 vP; varying float vA; varying float vSeed;
          void main() {
            float t = uT - aP.z;
            float pop = t > 0.0 ? 1.0 + 0.55 * exp(-9.0 * t) * cos(26.0 * t) : 0.0;
            float crawl = smoothstep(0.5, 3.2, t) * (0.05 + 0.22 * aR.x);
            vP = position.xy * 2.2;
            vSeed = aR.y;
            vA = smoothstep(0.0, 0.03, t) * (1.0 - smoothstep(2.0 + aR.x, 3.2 + aR.x, t));
            float s = aP.w * pop * (1.0 - 0.25 * smoothstep(0.4, 3.0, t));
            vec2 c = vec2(aP.x * uAspect, aP.y - crawl);
            vec2 o = position.xy * 2.2 * s * vec2(1.0, 1.0 + crawl * 1.4);
            gl_Position = vA > 0.0 ? vec4((c + o) / vec2(uAspect, 1.0), 0.0, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
          }`,fragmentShader:`
          varying vec2 vP; varying float vA; varying float vSeed;
          ${bm}
          void main() {
            float an = atan(vP.y, vP.x);
            float w = 1.0 + 0.10 * sin(an * 3.0 + vSeed * 20.0) + 0.06 * sin(an * 5.0 - vSeed * 33.0);
            vec4 c = bead(vP / w, max(0.06, fwidth(vP.x) * 1.5), vSeed);
            c *= vA * (0.55 + 0.4 * smoothstep(0.2, 1.0, length(vP / w)));
            if (c.a < 0.004) discard;
            gl_FragColor = c;
          }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=i}}class yR{constructor(e){Z(this,"mesh");Z(this,"u");this.u={uAt:{value:new be(0,0,.02,0)}},this.mesh=new nn(new $n(1,1),new dn({...pa,uniforms:this.u,vertexShader:`
          uniform vec4 uAt; // x, y, radius, stretch
          varying vec2 vP;
          void main() {
            vP = position.xy * 2.1;
            vec2 o = vP * uAt.z;
            // a tail when it falls fast
            o.y *= 1.0 + uAt.w * (o.y > 0.0 ? 1.6 : 0.15);
            o.x *= 1.0 - uAt.w * 0.22 - (vP.y > 0.0 ? uAt.w * 0.45 * vP.y : 0.0);
            gl_Position = projectionMatrix * viewMatrix * vec4(uAt.xy + o, 0.0, 1.0);
          }`,fragmentShader:`
          varying vec2 vP;
          ${bm}
          void main() {
            vec4 c = bead(vP, max(0.08, fwidth(vP.x) * 1.5), 0.0);
            if (c.a < 0.004) discard;
            gl_FragColor = c;
          }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=e,this.mesh.visible=!1}}class SR{constructor(e,i,s,l=190){Z(this,"back");Z(this,"front");Z(this,"u");this.u={uTime:e.uTime,uAt:{value:new be(0,0,1,0)},uBurst:{value:0},uScatter:{value:0},uMouse:{value:new lt(9,9,0)},uAlpha:{value:1}};const u=af(l),h=sf(23);Rs(u,"aA",4,p=>{const m=p%3===0?0:1;return[m?(h()<.5?.35:Math.PI+.35)+(h()-.5)*1.5:h()*fm,.86+.42*Math.pow(h(),1.4)+(m?0:.1*h()),(h()-.5)*(m?.3:.62),h()]}),Rs(u,"aB",4,()=>{const p=h();return[.0068+.005*h(),p<.62?0:p<.86?1:2,h()*fm,h()]});const d=p=>new dn({...pa,uniforms:this.u,defines:p?{FRONT:1}:{},vertexShader:`
          attribute vec4 aA; attribute vec4 aB;
          uniform float uTime, uBurst, uScatter;
          uniform vec4 uAt;
          uniform vec3 uMouse;
          varying vec2 vP; varying float vKind; varying float vSeed; varying float vSoft; varying float vLit;
          void main() {
            float b = clamp(uBurst * (1.25 + aA.w * 0.5) - aA.w * 0.3, 0.0, 1.0);
            float e = 1.0 - pow(1.0 - b, 4.0);
            float an = aA.x + uTime * (0.035 + 0.03 * aA.w) + (1.0 - e) * 2.2 + uScatter * 0.6;
            float R = aA.y * mix(0.15, 1.0, e) + uScatter * (0.5 + 0.9 * aA.w);
            vec3 c = vec3(cos(an) * R, aA.z * (0.35 + 0.65 * e) + 0.02 * sin(uTime * 0.7 + aA.w * 40.0), sin(an) * R);
            float depth = c.z;
            vec2 p = vec2(c.x, c.y - c.z * 0.40) * uAt.z;
            p.y -= uScatter * uScatter * (0.2 + 1.5 * aB.w);
            float cs = cos(uAt.w), sn = sin(uAt.w);
            p = mat2(cs, sn, -sn, cs) * p + uAt.xy;
            vec2 m = p - uMouse.xy;
            p += normalize(m + 1e-4) * 0.10 * uMouse.z * exp(-dot(m, m) * 22.0);
            float near = smoothstep(0.5, 1.4, depth);
            vSoft = near * 0.6;
            float spin = aB.z + uTime * (0.5 + aB.w) * (aB.w > 0.5 ? 1.0 : -1.0) + e * 5.0;
            float sc = cos(spin), ss = sin(spin);
            float s = aB.x * (1.0 + 0.45 * depth) * (aB.y > 1.5 ? 1.5 : 1.0) * uAt.z * smoothstep(0.0, 0.1, b);
            vec2 q = position.xy * 2.2;
            vP = q;
            vKind = aB.y;
            vSeed = aB.w;
            vLit = 0.72 + 0.28 * sin(spin * 1.7);
            vec2 o = mat2(sc, ss, -ss, sc) * (q * vec2(1.5, 0.95) * s);
            #ifdef FRONT
            bool mine = depth > 0.0;
            #else
            bool mine = depth <= 0.0;
            #endif
            gl_Position = mine && b > 0.0 ? projectionMatrix * viewMatrix * vec4(p + o, 0.0, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
          }`,fragmentShader:`
          uniform float uAlpha;
          varying vec2 vP; varying float vKind; varying float vSeed; varying float vSoft; varying float vLit;
          void main() {
            // teardrop seed
            vec2 p = vP;
            p.y *= 1.0 + 0.38 * p.x;
            float r = length(p);
            float aa = max(fwidth(r) * 1.4, vSoft + 0.02);
            float a = (1.0 - smoothstep(1.0 - aa, 1.0 + aa * 0.3, r)) * uAlpha;
            if (a < 0.01) discard;
            vec3 base = vKind < 0.5 ? vec3(0.95, 0.83, 0.60) : vKind < 1.5 ? vec3(0.93, 0.60, 0.16) : vec3(0.98, 0.76, 0.16);
            if (vKind > 0.5 && vKind < 1.5) base = mix(base, vec3(0.80, 0.16, 0.06), step(0.5, vSeed));
            float z = sqrt(max(1.0 - r * r, 0.0));
            float l = clamp(dot(vec3(p, z), normalize(vec3(-0.4, 0.6, 0.7))), 0.0, 1.0);
            vec3 col = base * (0.66 + 0.46 * l) * mix(0.86, 1.04, vLit);
            col += pow(l, 18.0) * 0.16;
            gl_FragColor = vec4(col * a, a);
          }`});this.back=new nn(u,d(!1)),this.front=new nn(u,d(!0)),this.back.frustumCulled=this.front.frustumCulled=!1,this.back.renderOrder=i,this.front.renderOrder=s}}class MR{constructor(e,i,s=90){Z(this,"mesh");Z(this,"u");this.u={uTime:e.uTime,uAspect:e.uAspect,uE:{value:0},uPush:{value:0}};const l=af(s),u=sf(41);Rs(l,"aA",4,()=>[u(),u(),u(),u()]),Rs(l,"aB",2,h=>[h%11===0?1:0,u()]),this.mesh=new nn(l,new dn({...pa,blendDst:qu,uniforms:this.u,vertexShader:`
          attribute vec4 aA; attribute vec2 aB;
          uniform float uTime, uAspect, uE, uPush;
          varying vec2 vP; varying float vI; varying float vBig;
          void main() {
            float sp = mix(0.045, 0.13, aA.z) * mix(1.0, 1.5, aB.x);
            float y = fract(aA.y + uTime * sp + uPush * (0.3 + aA.z)) * 2.5 - 1.25;
            float x = (aA.x * 2.0 - 1.0) * uAspect * 1.08;
            x += 0.10 * sin(y * 2.6 + aA.w * 20.0 + uTime * 0.35) + 0.03 * sin(y * 9.0 + aA.z * 30.0 + uTime);
            vec2 v = normalize(vec2(0.26 * cos(y * 2.6 + aA.w * 20.0 + uTime * 0.35), 1.0));
            float s = mix(mix(0.0028, 0.0076, aA.w * aA.w), mix(0.016, 0.030, aA.w), aB.x);
            vBig = aB.x;
            float tw = 0.55 + 0.45 * sin(uTime * (3.0 + 5.0 * aA.x) + aA.w * 40.0);
            vI = uE * tw * smoothstep(-1.25, -0.8, y) * (1.0 - smoothstep(0.5, 1.2, y)) * mix(1.5, 0.6, aB.x);
            vec2 q = position.xy * 2.0;
            vP = q;
            vec2 o = v * q.y * s * mix(3.4, 1.5, aB.x) + vec2(v.y, -v.x) * q.x * s;
            gl_Position = vI > 0.002 ? projectionMatrix * viewMatrix * vec4(vec2(x, y) + o, 0.0, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
          }`,fragmentShader:`
          varying vec2 vP; varying float vI; varying float vBig;
          void main() {
            float r = length(vP);
            float a = pow(max(1.0 - r, 0.0), mix(1.4, 0.9, vBig)) * vI;
            vec3 c = mix(vec3(1.0, 0.34, 0.06), vec3(1.0, 0.82, 0.48), smoothstep(0.5, 0.0, r) * (1.0 - vBig * 0.7));
            gl_FragColor = vec4(c * a, 0.0);
          }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=i}}class xp{constructor(e,i,s=0){Z(this,"mesh");Z(this,"u");this.u={uNoise:e.uNoise,uTime:e.uTime,uEmber:e.uEmber,uAmt:{value:0},uSeed:{value:s},uAt:{value:new be(0,0,.8,1)},uLean:{value:0}},this.mesh=new nn(new $n(1,1),new dn({...pa,uniforms:this.u,vertexShader:`
          uniform vec4 uAt;
          varying vec2 vUv;
          void main() { vUv = uv; gl_Position = projectionMatrix * viewMatrix * vec4(uAt.xy + vec2(position.x * uAt.z, uv.y * uAt.w), 0.0, 1.0); }`,fragmentShader:`
          ${vr}
          uniform float uAmt, uSeed, uLean, uEmber;
          varying vec2 vUv;
          void main() {
            vec2 p = vec2((vUv.x - 0.5) - uLean * vUv.y * vUv.y, vUv.y);
            float t = uTime;
            vec2 w = vec2(nz(vec2(p.x * 0.32 + uSeed, p.y * 0.26 - t * 0.030)), nz2(vec2(p.x * 0.34 - uSeed, p.y * 0.30 - t * 0.026))) - 0.5;
            vec2 q = p + w * vec2(0.42, 0.22) * (0.3 + p.y);
            // two thin sheets folding over each other
            float n1 = nz(vec2(q.x * 0.85 + uSeed * 1.7, q.y * 0.22 - t * 0.045));
            float n2 = nz2(vec2(q.x * 1.25 - uSeed, q.y * 0.30 - t * 0.060));
            float ridge = pow(1.0 - abs(n1 - 0.5) * 2.0, 5.0) * 0.75 + pow(1.0 - abs(n2 - 0.5) * 2.0, 7.0) * 0.5;
            float spread = 0.10 + 0.30 * p.y;
            float plume = exp(-pow(q.x / spread, 2.0) * 1.3);
            float a = ridge * plume * smoothstep(0.0, 0.16, p.y) * pow(1.0 - p.y, 1.3) * uAmt;
            a *= smoothstep(0.5, 0.36, abs(vUv.x - 0.5));
            vec3 c = mix(vec3(0.86, 0.89, 1.0), vec3(1.0, 0.90, 0.80), uEmber);
            a = min(a * 0.55, 0.8);
            gl_FragColor = vec4(c * a, a * 0.75);
          }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=i}}const Wx=.76,jx=.98;class ER{constructor(e,i,s){Z(this,"mesh");Z(this,"u");Z(this,"widthEm",1);Z(this,"linesN");Z(this,"tex");Z(this,"canvas",document.createElement("canvas"));Z(this,"geo",new zy);this.lines=i,this.linesN=i.length,this.tex=new ET(this.canvas),this.tex.colorSpace=ua,this.tex.generateMipmaps=!0,this.tex.minFilter=fa,this.tex.anisotropy=4,this.u={...e,uTex:{value:this.tex},uPos:{value:new ge(0,0)},uEm:{value:.25},uIn:{value:0},uOut:{value:0},uHit:{value:new ge(99,0)},uN:{value:1}};const l=new $n(1,1);this.geo.index=l.index,this.geo.setAttribute("position",l.getAttribute("position")),this.geo.setAttribute("uv",l.getAttribute("uv"));const u=new dn({...pa,uniforms:this.u,vertexShader:`
        attribute vec4 aRect; // centre x, centre y, w, h (em, y down from the block top)
        attribute vec4 aUv;
        attribute vec4 aInfo; // index, baseline y, accent, random
        uniform vec2 uPos;
        uniform float uEm, uIn, uOut, uN;
        uniform vec2 uHit;
        varying vec2 vUv;
        varying vec2 vW;
        varying float vA;
        varying float vClip;
        varying float vAcc;
        float back(float t) { float k = t - 1.0; return 1.0 + 2.4 * k * k * k + 1.4 * k * k; }
        void main() {
          vUv = mix(aUv.xy, aUv.zw, uv);
          float i = aInfo.x / uN;
          float ti = clamp(uIn * 1.7 - i * 0.7, 0.0, 1.0);
          float to = clamp(uOut * 1.6 - i * 0.6, 0.0, 1.0);
          float b = back(ti);
          // letter local, pivot on the baseline
          vec2 c = vec2(aRect.x, aRect.y);
          vec2 l = vec2(position.x * aRect.z, position.y * aRect.w + (aInfo.y - aRect.y));
          float tau = uHit.x - i * 0.22;
          float sq = tau > 0.0 ? uHit.y * exp(-4.2 * tau) * sin(19.0 * tau + 0.4) : 0.0;
          l *= vec2(1.0 + sq * 0.55, 1.0 - sq);
          float rot = (1.0 - b) * (0.5 + 0.5 * aInfo.w) - to * to * (0.25 + 0.5 * aInfo.w) + sq * 0.12 * (aInfo.w - 0.5);
          float cs = cos(rot), sn = sin(rot);
          l = mat2(cs, sn, -sn, cs) * l;
          l.y -= (1.0 - b) * 1.05;
          l.y += to * to * (0.5 + 0.35 * aInfo.w);
          vClip = ti < 1.0 ? l.y : 1.0;
          vA = 1.0 - smoothstep(0.35, 1.0, to);
          vA *= step(0.001, ti);
          vec2 w = uPos + uEm * vec2(c.x + l.x, -aInfo.y + l.y);
          vW = w;
          vAcc = aInfo.z;
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 0.0, 1.0);
        }`,fragmentShader:`
        ${vr}
        ${Vy}
        uniform sampler2D uTex;
        varying vec2 vUv;
        varying vec2 vW;
        varying float vA;
        varying float vClip;
        varying float vAcc;
        void main() {
          float a = texture2D(uTex, vUv).r * vA;
          a *= smoothstep(-0.13, -0.10, vClip);
          a *= 1.0 - smoothstep(0.76, 0.87, vW.y); // gone before it reaches the nav
          if (a < 0.003) discard;
          float cream = creamMask(vW);
          vec3 onDark = mix(vec3(0.969, 0.902, 0.757), vec3(1.0, 0.69, 0.125), vAcc);
          vec3 onCream = mix(vec3(0.722, 0.137, 0.047), vec3(1.0, 0.48, 0.10), vAcc);
          vec3 col = mix(onDark, onCream, cream);
          gl_FragColor = vec4(col * a, a);
        }`});this.mesh=new nn(this.geo,u),this.mesh.frustumCulled=!1,this.mesh.renderOrder=s}build(e){const i=Math.max(48,Math.min(300,Math.round(e))),s=this.canvas,l=s.getContext("2d"),u=`${i}px "Rammetto One"`;l.font=u;const h=Math.ceil(i*.08),d=Math.ceil(i*1.2)+h*2,p=Math.ceil(i*.95)+h,m=[],g=2048;let v=0,y=0;this.widthEm=0,this.lines.forEach((_,U)=>{for(let N=0;N<_.length;N++){const C=l.measureText(_.slice(0,N)).width,B=l.measureText(_.slice(0,N+1)).width;if(this.widthEm=Math.max(this.widthEm,B/i),_[N]===" ")continue;const z=Math.ceil(l.measureText(_[N]).width)+h*2;v+z>g&&(v=0,y+=d),m.push({ch:_[N],x:C,w:z,line:U,sx:v,sy:y}),v+=z}}),s.width=g,s.height=y+d,l.fillStyle="#000",l.fillRect(0,0,s.width,s.height),l.font=u,l.fillStyle="#fff",l.textBaseline="alphabetic";const S=m.length,E=new Float32Array(S*4),b=new Float32Array(S*4),M=new Float32Array(S*4);m.forEach((_,U)=>{l.fillText(_.ch,_.sx+h,_.sy+p);const N=Wx+_.line*jx;E.set([(_.x-h+_.w/2)/i,N-(p-d/2)/i,_.w/i,d/i],U*4),b.set([_.sx/g,1-(_.sy+d)/s.height,(_.sx+_.w)/g,1-_.sy/s.height],U*4),M.set([U,N,/[.,]/.test(_.ch)?1:0,(U*73+17)%29/29],U*4)}),this.geo.setAttribute("aRect",new ku(E,4)),this.geo.setAttribute("aUv",new ku(b,4)),this.geo.setAttribute("aInfo",new ku(M,4)),this.geo.instanceCount=S,this.u.uN.value=S,this.tex.dispose(),this.tex.needsUpdate=!0}get heightEm(){return Wx+(this.linesN-1)*jx}}function Zx(o,e){const i=o/e,s=i>.95,l=Math.min(1,Math.max(0,(i-.95)/.5)),u=s?-i*.82:-i*.87,h=s?Math.min(.268,i*.84/5.45):Math.min(.2,i*1.72/5.45),d=s?Math.min(.28,i*.74/4.4):Math.min(.2,i*1.66/4.4);return{A:i,wide:s,textX:u,em1:h,em2:d,em3:s?Math.min(.25,i*.82/5.4):Math.min(.17,i*1.5/5.4),em4:s?Math.min(.275,i*.82/5.1):Math.min(.2,i*1.6/5.1),head1Y:s?.5:.69,head3Y:s?.6:.72,head4Y:s?.52:.69,split:s?i*.47:i*.62,band0:s?-.64:-.8,band1:s?-.2:.68-1.36*d,bandH:s?.96:1.5,heroX:s?i*(.33+.055*l):0,heroY:s?.03:-.35,tortaW:s?Math.min(1.38,i*.88):i*1.86,chipW:s?Math.min(1.28,i*.84):i*1.62,stackX:s?i*.245:0,stackY:s?0:-.37,spread:s?1:.6,tacoX:s?i*.35:0,tacoY:s?-.36:-.42,R:s?Math.min(.66,i*.42):i*.86,impX:s?i*.2:0,impY:s?-.6:-.62,crownW:s?Math.max(2.7,i*1.75):1.75,tacoW:s?Math.min(1.54,i*.97):i*1.9,finX:s?i*.395:.015,finY:s?.1:-.1}}const yp=[-.2832,-.3593],TR={cx:.00755,cy:.00417,w:.69219,h:.78542,pw:1329,ph:1508},Gy={"torta-master":{cx:0,cy:.00198,w:.85074,h:.84564,pw:1480,ph:1471},totopo:TR,"taco-side":{cx:0,cy:0,w:.8,h:.79521,pw:1480,ph:1471},"taco-hero":{cx:.00454,cy:.00721,w:.80986,h:.78957,pw:1480,ph:1443},"layer-crown":{cx:0,cy:0,w:.77169,h:.37709,pw:1480,ph:723},"layer-onion":{cx:0,cy:0,w:.7221,h:.15768,pw:1480,ph:323},"layer-beef":{cx:0,cy:0,w:.78735,h:.41001,pw:1480,ph:771},"layer-cheese":{cx:0,cy:0,w:.7917,h:.27814,pw:1480,ph:520},"layer-tomato":{cx:0,cy:0,w:.7134,h:.22093,pw:1480,ph:458},"layer-heel":{cx:0,cy:0,w:.7134,h:.37501,pw:1480,ph:778},"salsa-ring":{cx:-.00195,cy:.00749,w:.96354,h:.4707,pw:1480,ph:723},"pieces-sheet":{cols:4,rows:3,pad:.0859,cells:[[1,.836,141,62,30],[1,.892,147,67,28],[1,.952,140,65,32],[1,.862,165,76,28],[1,.893,105,137,30],[1,.933,105,135,25],[1,.85,136,160,23],[1,.84,167,159,48],[1,.853,167,168,72],[1,.818,137,48,35],[1,.862,210,188,153],[1,.727,205,131,30]]},"slices-sheet":{cols:4,rows:3,pad:.0859,cells:[[.997,1,223,183,193],[.973,1,223,157,183],[.99,1,156,174,33],[.997,1,180,187,78],[1,.987,221,59,25],[1,.98,171,54,24],[1,.986,116,147,39],[1,.967,208,67,35],[1,.993,213,47,108],[.983,1,197,151,174],[1,.99,196,140,171],[1,.962,194,137,40]]},"drops-sheet":{cols:4,rows:2,pad:.0859,cells:[[.824,1,162,56,27],[.402,1,158,58,30],[.624,1,161,57,28],[.763,1,159,55,24],[1,.984,149,56,29],[.687,1,157,56,26],[1,.876,163,52,20],[1,.938,160,54,22]]},"layer-lettuce":{cx:0,cy:0,w:.8439,h:.30947,pw:1480,ph:543},"layer-pickles":{cx:0,cy:0,w:.7221,h:.19114,pw:1480,ph:392}},Kx=Gy,Qx={chunk:"pieces-sheet",disc:"slices-sheet",drop:"drops-sheet"},ky=`
uniform sampler2D uMap;
uniform vec4 uCell; // u0, v0, du, dv
uniform vec3 uL;
uniform float uEmber;
uniform vec4 uFxA; // blur, opacity, shade, gloss
vec4 cell(vec2 uv, float lod) {
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return vec4(0.0);
  vec4 t = texture2D(uMap, uCell.xy + uv * uCell.zw, lod);
  return vec4(t.rgb * t.a, t.a);
}
vec4 tapped(vec2 uv) {
  float b = uFxA.x;
  vec4 s = vec4(0.0);
  if (b < 0.004) {
    s = cell(uv, 0.0);
  } else {
    float lod = min(4.0, log2(1.0 + b * 110.0) - 1.0);
    for (int i = 0; i < 16; i++) {
      float f = float(i) + 0.5;
      float r = sqrt(f / 16.0) * b;
      float a = f * 2.39996;
      s += cell(uv + r * vec2(cos(a), sin(a)), lod) / 16.0;
    }
  }
  return s;
}
`,bR=`
${ef}
uniform sampler2D uDepth;
uniform vec4 uCell;
uniform float uSize;
uniform float uRel;
varying vec2 vUv;
varying vec3 vR; varying vec3 vU; varying vec3 vN;
void main() {
  vUv = (uv - 0.5) * 1.5 + 0.5;
  vec2 k = clamp(vUv, 0.01, 0.99);
  float d = texture2D(uDepth, uCell.xy + k * uCell.zw).r;
  vec3 p = vec3((vUv - 0.5) * uSize, (d - 0.5) * uSize * uRel);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  mat3 m = mat3(modelViewMatrix);
  vR = normalize(m * vec3(1.0, 0.0, 0.0));
  vU = normalize(m * vec3(0.0, 1.0, 0.0));
  vN = normalize(m * vec3(0.0, 0.0, 1.0));
  gl_Position = projectionMatrix * mv;
  sliceDepth(gl_Position, -mv.z);
}`,AR=`
${ky}
uniform sampler2D uDepth;
varying vec2 vUv;
varying vec3 vR; varying vec3 vU; varying vec3 vN;
void main() {
  vec4 t = tapped(vUv);
  if (t.a < 0.01) discard;
  vec2 e = vec2(1.5 / 192.0, 0.0);
  vec2 c = clamp(vUv, 0.01, 0.99);
  float gx = texture2D(uDepth, uCell.xy + (c + e.xy) * uCell.zw).r - texture2D(uDepth, uCell.xy + (c - e.xy) * uCell.zw).r;
  float gy = texture2D(uDepth, uCell.xy + (c + e.yx) * uCell.zw).r - texture2D(uDepth, uCell.xy + (c - e.yx) * uCell.zw).r;
  vec3 nc = normalize(vec3(-gx * 11.0, -gy * 11.0, 1.0));
  vec3 n = normalize(vR * nc.x + vU * nc.y + vN * nc.z);
  const vec3 L0 = vec3(-0.4198, 0.5498, 0.7198);
  float relit = clamp(1.0 + 0.75 * (dot(n, uL) - dot(nc, L0)), 0.5, 1.5);
  vec3 H = normalize(uL + vec3(0.0, 0.0, 1.0));
  vec3 col = t.rgb * relit * uFxA.z;
  col += t.a * pow(max(dot(n, H), 0.0), 26.0) * uFxA.w * vec3(1.0, 0.94, 0.85);
  float fres = pow(1.0 - clamp(n.z, 0.0, 1.0), 2.2);
  col += t.a * fres * mix(vec3(0.28, 0.08, 0.03), vec3(0.6, 0.2, 0.04), uEmber) * 0.5;
  gl_FragColor = vec4(col, t.a) * uFxA.y;
}`,Jx=11,wR=`
${ef}
attribute float aS;
uniform float uSize;
uniform float uThick;
uniform float uDish;
varying vec2 vUv;
varying float vS;
varying vec3 vN;
varying vec3 vR; varying vec3 vU;
void main() {
  vUv = (uv - 0.5) * 1.5 + 0.5;
  vS = aS;
  vec2 q = vUv - 0.5;
  vec3 p = vec3(q * uSize, (aS - 0.5) * uThick * uSize + uDish * dot(q, q) * uSize);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  mat3 m = mat3(modelViewMatrix);
  vN = normalize(m * vec3(0.0, 0.0, 1.0));
  vR = normalize(m * vec3(1.0, 0.0, 0.0));
  vU = normalize(m * vec3(0.0, 1.0, 0.0));
  gl_Position = projectionMatrix * mv;
  sliceDepth(gl_Position, -mv.z);
}`,RR=`
${ky}
varying vec2 vUv;
varying float vS;
varying vec3 vN;
varying vec3 vR; varying vec3 vU;
void main() {
  vec4 t = tapped(vUv);
  bool face = vS < 0.02 || vS > 0.98;
  if (uFxA.x < 0.004 && !face) { if (t.a < 0.55) discard; t /= t.a; }
  if (t.a < 0.01) discard;
  vec3 n = vN * sign(vN.z + 1e-4);
  vec3 col;
  float lum = dot(t.rgb, vec3(0.3, 0.59, 0.11));
  if (face) {
    float lx = dot(cell(vUv + vec2(0.006, 0.0), 0.0).rgb - cell(vUv - vec2(0.006, 0.0), 0.0).rgb, vec3(0.33));
    float ly = dot(cell(vUv + vec2(0.0, 0.006), 0.0).rgb - cell(vUv - vec2(0.0, 0.006), 0.0).rgb, vec3(0.33));
    n = normalize(n - (vR * lx + vU * ly) * 1.6);
    float dif = max(dot(n, uL), 0.0);
    vec3 H = normalize(uL + vec3(0.0, 0.0, 1.0));
    col = t.rgb * (0.52 + 0.58 * dif);
    col += t.a * (pow(max(dot(n, H), 0.0), 60.0) * 0.55 + pow(max(dot(n, H), 0.0), 8.0) * 0.06) * uFxA.w * 3.0;
    // a little light comes through thin wet slices
    col += t.rgb * 0.16 * pow(1.0 - abs(vN.z), 2.0);
  } else {
    // the cut side: the rim colour, darker toward the bottom
    col = t.rgb * (0.46 + 0.34 * smoothstep(-0.5, 0.9, uL.y * n.y + 0.5)) * mix(0.9, 1.0, vS);
  }
  col *= uFxA.z * mix(vec3(1.0), vec3(1.06, 0.95, 0.84), uEmber);
  gl_FragColor = vec4(col, t.a) * uFxA.y;
}`;class CR{constructor(e,i,s,l,u,h){Z(this,"mesh");Z(this,"fx");Z(this,"size");Z(this,"u");this.kind=i,this.cell=s;const d=Kx[Qx[i]],p=s%d.cols,m=Math.floor(s/d.cols),g=1-2*d.pad;this.size=l,this.u={uMap:{value:u.map},uDepth:{value:u.depth},uCell:{value:new be(p/d.cols,1-(m+1)/d.rows,1/d.cols,1/d.rows)},uSize:{value:l/g},uThick:{value:.05},uDish:{value:0},uRel:{value:i==="drop"?.1:.17},uL:e.uL,uEmber:e.uEmber,uFxA:{value:new be(0,1,1,i==="disc"?.22:.16)},uSl:Tm()},this.fx=this.u.uFxA.value;const v=new dn({...nf,uniforms:this.u,vertexShader:i==="disc"?wR:bR,fragmentShader:i==="disc"?RR:AR,side:zi,depthTest:!0,depthWrite:!0});this.mesh=new nn(i==="disc"?h.disc:h.chunk,v),this.mesh.frustumCulled=!1}setSize(e){const i=Kx[Qx[this.kind]];this.u.uSize.value=e/(1-2*i.pad),this.size=e}order(e){Ts(this.mesh,e,this.mesh.position.z,2)}}function DR(){const o=new $n(1,1,30,30),e=new $n(1,1),i=new da,s=[],l=[],u=[],h=[],d=e.getAttribute("position"),p=e.getAttribute("uv");for(let m=0;m<Jx;m++){for(let g=0;g<4;g++)s.push(d.getX(g),d.getY(g),0),l.push(p.getX(g),p.getY(g)),u.push(m/(Jx-1));for(const g of e.index.array)h.push(g+m*4)}return i.setAttribute("position",new Bi(s,3)),i.setAttribute("uv",new Bi(l,2)),i.setAttribute("aS",new Bi(u,1)),i.setIndex(h),{chunk:o,disc:i}}const Xy=o=>Gy[o],NR=`
${ef}
uniform sampler2D uDepth;
uniform vec4 uBox; // cx, cy, w, h in world units
uniform float uRelief;
uniform vec3 uStretch; // amount, uv.y where it starts, sway
varying vec2 vUv;
varying vec3 vW;
varying vec3 vR;
varying vec3 vU;
varying vec3 vN;
void main() {
  vUv = uv;
  float d = texture2D(uDepth, uv).r;
  vec3 p = vec3(uBox.xy + (uv - 0.5) * uBox.zw, (d - 0.5) * uRelief);
  float k = max(uStretch.y - uv.y, 0.0) / max(uStretch.y, 1e-3);
  p.y -= uStretch.x * k * k;
  p.x += uStretch.z * k * k;
  vec4 w = modelMatrix * vec4(p, 1.0);
  vW = w.xyz;
  mat3 m = mat3(modelMatrix);
  vR = normalize(m * vec3(1.0, 0.0, 0.0));
  vU = normalize(m * vec3(0.0, 1.0, 0.0));
  vN = normalize(m * vec3(0.0, 0.0, 1.0));
  vec4 mv = viewMatrix * w;
  gl_Position = projectionMatrix * mv;
  sliceDepth(gl_Position, -mv.z);
}
`,UR=`
${vr}
uniform sampler2D uMap;
uniform sampler2D uDepth;
uniform vec4 uBox;
uniform float uRelief;
uniform vec2 uPx;
uniform vec3 uL;
uniform float uGloss;
uniform float uBump;
uniform float uOpacity;
uniform float uDissolve;
uniform vec2 uBlur;
uniform vec2 uShade; // amount from the top, overall multiplier
uniform vec4 uClip;  // y of the cut, curve, centre x, on
uniform float uEmber;
uniform float uWet;
varying vec2 vUv;
varying vec3 vW;
varying vec3 vR;
varying vec3 vU;
varying vec3 vN;
float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
void main() {
  vec4 t;
  float bl = abs(uBlur.x) + abs(uBlur.y);
  if (bl > 0.0015) {
    t = vec4(0.0);
    for (int i = 0; i < 11; i++) {
      float k = (float(i) / 10.0 - 0.5);
      vec4 s = texture2D(uMap, clamp(vUv + uBlur * k, 0.002, 0.998));
      t += vec4(s.rgb * s.a, s.a);
    }
    t /= 11.0;
    t.rgb /= max(t.a, 1e-4);
  } else {
    t = texture2D(uMap, vUv);
  }
  float a = t.a * uOpacity;
  if (uDissolve > 0.0) {
    float n = nz(vUv * 1.3) * 0.75 + nz2(vUv * 4.0) * 0.25;
    a *= smoothstep(uDissolve * 1.15 - 0.12, uDissolve * 1.15, n + 0.06);
  }
  if (uClip.w > 0.5) {
    float dx = vW.x - uClip.z;
    a *= smoothstep(-0.006, 0.006, vW.y - (uClip.x + uClip.y * dx * dx));
  }
  if (a < 0.004) discard;

  vec2 e = vec2(1.6 / 448.0, 1.6 / 448.0 * uBox.z / uBox.w);
  float gx = (texture2D(uDepth, vUv + vec2(e.x, 0.0)).r - texture2D(uDepth, vUv - vec2(e.x, 0.0)).r) * uRelief / (2.0 * e.x * uBox.z);
  float gy = (texture2D(uDepth, vUv + vec2(0.0, e.y)).r - texture2D(uDepth, vUv - vec2(0.0, e.y)).r) * uRelief / (2.0 * e.y * uBox.w);
  float lx = luma(texture2D(uMap, vUv + vec2(uPx.x, 0.0)).rgb) - luma(texture2D(uMap, vUv - vec2(uPx.x, 0.0)).rgb);
  float ly = luma(texture2D(uMap, vUv + vec2(0.0, uPx.y)).rgb) - luma(texture2D(uMap, vUv - vec2(0.0, uPx.y)).rgb);
  vec3 nc = normalize(vec3(-gx - lx * uBump * 2.6, -gy - ly * uBump * 2.6, 1.0));
  vec3 n = normalize(vR * nc.x + vU * nc.y + vN * nc.z);
  const vec3 L0 = vec3(-0.4198, 0.5498, 0.7198);
  // the photo already holds its own light: only add the difference
  float relit = 1.0 + 0.62 * (dot(n, uL) - dot(nc, L0));
  vec3 col = t.rgb * clamp(relit, 0.6, 1.4);
  vec3 H = normalize(uL + vec3(0.0, 0.0, 1.0));
  float lc = luma(t.rgb);
  col += pow(max(dot(n, H), 0.0), 34.0) * uGloss * smoothstep(0.06, 0.5, lc) * vec3(1.0, 0.95, 0.86);
  float fres = pow(1.0 - clamp(n.z, 0.0, 1.0), 2.4);
  col += fres * mix(vec3(0.42, 0.13, 0.05), vec3(0.85, 0.32, 0.07), uEmber) * 0.34 * (0.3 + lc);
  col *= mix(vec3(1.0), vec3(1.05, 0.97, 0.88), uEmber);
  col = mix(col, col * vec3(0.95, 0.52, 0.42) + vec3(0.05, 0.004, 0.0), uWet);
  col *= uShade.y * (1.0 - uShade.x * smoothstep(0.25, 1.0, vUv.y));
  gl_FragColor = vec4(col * a, a);
}
`,Sp=new Map,LR=o=>{const i=Math.max(20,Math.round(110/o)),s=`110x${i}`;return Sp.has(s)||Sp.set(s,new $n(1,1,110,i)),Sp.get(s)},Qn=class Qn{constructor(e,i,s,l,u={}){Z(this,"mesh");Z(this,"box");Z(this,"u");Z(this,"W",1);Z(this,"opts");this.name=i,this.box=Xy(i),this.opts={relief:.16,gloss:.12,bump:1,...u},this.u={uNoise:e.uNoise,uTime:e.uTime,uL:e.uL,uEmber:e.uEmber,uMap:{value:s},uDepth:{value:l},uBox:{value:new be},uRelief:{value:0},uPx:{value:new ge(1.3/this.box.pw,1.3/this.box.ph)},uGloss:{value:this.opts.gloss},uBump:{value:this.opts.bump},uOpacity:{value:1},uDissolve:{value:0},uBlur:{value:new ge},uStretch:{value:new lt(0,.45,0)},uShade:{value:new ge(0,1)},uClip:{value:new be(0,0,0,0)},uWet:{value:0},uSl:Tm()};const h=new dn({...nf,uniforms:this.u,vertexShader:NR,fragmentShader:UR,side:zi,depthTest:!0,depthWrite:!0});this.mesh=new nn(LR(this.box.w/this.box.h),h),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.size(1)}size(e){this.W=e;const i=this.box;this.u.uBox.value.set(i.cx*e,i.cy*e,i.w*e,i.h*e),this.u.uRelief.value=this.opts.relief*e}pose(e,i,s=0,l=0,u=0,h=1,d=h,p=0){const{qa:m,qb:g}=Qn;m.setFromAxisAngle(Qn.Z,s),g.setFromAxisAngle(Qn.axis,l),m.multiply(g),g.setFromAxisAngle(Qn.X,u),m.multiply(g),this.mesh.matrix.compose(Qn.pos.set(e,i,p),m,Qn.scl.set(h,d,(h+d)/2)),this.mesh.matrixWorldNeedsUpdate=!0}set opacity(e){this.u.uOpacity.value=e,this.mesh.visible=e>.003}};Z(Qn,"qa",new dr),Z(Qn,"qb",new dr),Z(Qn,"axis",new lt(0,Math.cos(.436),Math.sin(.436))),Z(Qn,"X",new lt(1,0,0)),Z(Qn,"Z",new lt(0,0,1)),Z(Qn,"pos",new lt),Z(Qn,"scl",new lt);let lr=Qn;class OR{constructor(e,i,s,l){Z(this,"back");Z(this,"front");Z(this,"u");const u=Xy("salsa-ring");this.u={uNoise:e.uNoise,uTime:e.uTime,uMap:{value:i},uBox:{value:new be(u.cx,u.cy,u.w,u.h)},uAt:{value:new be(0,0,2,0)},uGrow:{value:0},uSpin:{value:0},uMelt:{value:0},uBlur:{value:0},uMouse:{value:new lt(9,9,0)}};const h=p=>new dn({...pa,uniforms:this.u,defines:p?{FRONT:1}:{},vertexShader:`
          uniform vec4 uAt;
          varying vec2 vQ; varying vec2 vW;
          void main() {
            vQ = position.xy * vec2(1.5, 1.0);
            float c = cos(uAt.w), s = sin(uAt.w);
            vW = uAt.xy + mat2(c, s, -s, c) * vQ * uAt.z;
            gl_Position = projectionMatrix * viewMatrix * vec4(vW, 0.0, 1.0);
          }`,fragmentShader:`
          ${vr}
          uniform sampler2D uMap;
          uniform vec4 uBox;
          uniform float uGrow, uSpin, uMelt, uBlur;
          uniform vec3 uMouse;
          varying vec2 vQ; varying vec2 vW;
          const vec2 C = vec2(-0.008, 0.0105);  // centre of the hoop in the photo
          const vec2 RAD = vec2(0.360, 0.131);  // radii of the middle of the band
          vec4 tap(float ang, float r) {
            vec2 p = C + vec2(cos(ang), sin(ang)) * RAD * r;
            vec2 uv = (p - uBox.xy) / uBox.zw + 0.5;
            if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return vec4(0.0);
            vec4 t = textureGrad(uMap, uv, dFdx(vQ) / uBox.zw, dFdy(vQ) / uBox.zw);
            return vec4(t.rgb * t.a, t.a);
          }
          void main() {
            vec2 m = vW - uMouse.xy;
            vec2 q = vQ - normalize(m + 1e-4) * 0.045 * uMouse.z * exp(-dot(m, m) * 26.0);
            #ifdef FRONT
            if (q.y - C.y > 0.0) discard;
            #else
            if (q.y - C.y <= 0.0) discard;
            #endif
            vec2 e = (q - C) / RAD;
            float r = length(e);
            if (r < 0.2) discard;
            float ang = atan(e.y, e.x);
            // slow liquid wobble along the band
            float wob = 0.035 * sin(ang * 3.0 + uTime * 0.9) + 0.02 * sin(ang * 5.0 - uTime * 1.3);
            float rr = (r / max(uGrow, 0.05)) + wob * smoothstep(0.7, 1.2, r);
            // the swing only bends the band, it never drags its thin side to the front
            float a0 = ang + uSpin * (0.65 + 0.35 * cos(ang * 2.0));
            vec4 t = vec4(0.0);
            if (uBlur > 0.01) {
              float jit = texture2D(uNoise, gl_FragCoord.xy / 256.0).a;
              for (int i = 0; i < 14; i++) t += tap(a0 + uBlur * ((float(i) + jit) / 14.0 - 0.5), rr);
              t /= 14.0;
            } else t = tap(a0, rr);
            if (uMelt > 0.0) {
              float n = nz(vQ * 0.9 + 0.2) * 0.6 + nz2(vQ * 2.6) * 0.4;
              t *= smoothstep(uMelt * 1.2 - 0.06, uMelt * 1.2, n + 0.05);
            }
            if (t.a < 0.004) discard;
            t.rgb *= 1.0 + 0.10 * sin(ang * 2.0 - uTime * 1.1);
            gl_FragColor = t;
          }`}),d=new $n(1,1);this.back=new nn(d,h(!1)),this.front=new nn(d,h(!0)),this.back.frustumCulled=this.front.frustumCulled=!1,this.back.renderOrder=s,this.front.renderOrder=l}}const Mp=14,$x=5,zR=`
uniform float uR;
uniform vec4 uForm;  // fold angle front, fold angle back, arc radius, dish
uniform vec4 uFlap;  // amplitude, phase, curl of the ends, sag
vec3 bend(vec2 q) {
  float a = abs(q.y);
  float ph = q.y > 0.0 ? uForm.x : uForm.y;
  float rr = uForm.z;
  float L = rr * ph;
  float z, y;
  if (a < L) { float t = a / rr; z = rr * sin(t); y = rr * (1.0 - cos(t)); }
  else { z = rr * sin(ph) + (a - L) * cos(ph); y = rr * (1.0 - cos(ph)) + (a - L) * sin(ph); }
  vec3 p = vec3(q.x, y, sign(q.y) * z);
  float r2 = dot(q, q) / (uR * uR);
  float an = atan(q.y, q.x + 1e-6);
  p.y += uForm.w * uR * r2;
  p.y += uFlap.x * uR * r2 * (sin(an * 2.0 + uFlap.y) * 0.6 + sin(an * 3.0 - uFlap.y * 1.4 + 1.0) * 0.4);
  p.y -= uFlap.z * uR * pow(abs(q.x) / uR, 3.0);
  return p;
}
`;class PR{constructor(e,i,s){Z(this,"group",new Ll);Z(this,"back");Z(this,"front");Z(this,"u");Z(this,"R",.6);Z(this,"hits",Array.from({length:Mp},()=>new be(0,0,.1,0)));this.u={uL:e.uL,uEmber:e.uEmber,uIn:{value:i},uOut:{value:s},uR:{value:this.R},uForm:{value:new be(0,0,.12,.1)},uFlap:{value:new be(0,0,0,0)},uThick:{value:.02},uHits:{value:this.hits},uOpacity:{value:1}};const l=u=>{const h=new da,d=[],p=[],m=[],g=26,v=44;for(let E=0;E<$x;E++){const b=d.length/3;for(let M=0;M<=g;M++)for(let _=0;_<=v;_++){const U=M/g*1.04,N=_/v*Math.PI;d.push(Math.cos(N)*U,u*Math.sin(N)*U,0),p.push(E/($x-1))}for(let M=0;M<g;M++)for(let _=0;_<v;_++){const U=b+M*(v+1)+_;m.push(U,U+v+1,U+1,U+1,U+v+1,U+v+2)}}h.setAttribute("position",new Bi(d,3)),h.setAttribute("aLay",new Bi(p,1)),h.setIndex(m);const y=new dn({...nf,side:zi,depthTest:!0,depthWrite:!0,uniforms:{...this.u,uSl:Tm()},vertexShader:`
          ${ef}
          ${zR}
          attribute float aLay;
          uniform float uThick;
          varying vec2 vQ;
          varying float vLay;
          varying vec3 vN;
          varying float vH;
          void main() {
            vQ = position.xy;
            vLay = aLay;
            vec2 q = position.xy * uR;
            float e = 0.012 * uR;
            vec3 p = bend(q);
            vec3 dx = bend(q + vec2(e, 0.0)) - bend(q - vec2(e, 0.0));
            vec3 dz = bend(q + vec2(0.0, e)) - bend(q - vec2(0.0, e));
            vec3 n = normalize(cross(dz, dx));
            p += n * (aLay - 0.5) * uThick;
            vH = p.y / uR;
            vN = normalize(mat3(modelViewMatrix) * n);
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            gl_Position = projectionMatrix * mv;
            sliceDepth(gl_Position, -mv.z);
          }`,fragmentShader:`
          uniform sampler2D uIn;
          uniform sampler2D uOut;
          uniform vec3 uL;
          uniform float uEmber;
          uniform float uOpacity;
          uniform float uR;
          uniform vec4 uForm;
          uniform vec4 uHits[${Mp}];
          varying vec2 vQ;
          varying float vLay;
          varying vec3 vN;
          varying float vH;
          float lum(vec2 u, bool top) { return dot(mix(texture2D(uOut, u).rgb, texture2D(uIn, u).rgb, top ? 1.0 : 0.0), vec3(0.33)); }
          void main() {
            vec2 uv = vec2(vQ.x, -vQ.y) / 1.04 * 0.5 + 0.5;
            vec4 ti = texture2D(uIn, uv);
            vec4 to = texture2D(uOut, uv);
            bool top = vLay > 0.9;
            bool bot = vLay < 0.1;
            // the outer face, matched to the colour of the finished taco photo
            vec4 outer = vec4(mix(to.rgb, ti.rgb, 0.62) * 1.04, to.a);
            vec4 t = top ? ti : outer;
            float a = t.a;
            if (!top && !bot) { if (ti.a < 0.5) discard; a = 1.0; }
            if (a < 0.02) discard;
            vec3 n = top ? vN : -vN;
            vec2 e = vec2(0.0025, 0.0);
            float px = lum(uv + e.xy, top) - lum(uv - e.xy, top);
            float py = lum(uv + e.yx, top) - lum(uv - e.yx, top);
            vec3 nb = normalize(n - vec3(px, py, 0.0) * 1.5);
            float dif = max(dot(nb, uL), 0.0);
            vec3 H = normalize(uL + vec3(0.0, 0.0, 1.0));
            vec3 col = t.rgb * (top ? 0.50 + 0.66 * dif : 0.78 + 0.42 * dif);
            if (!top && !bot) col = mix(to.rgb, ti.rgb, 0.4) * 0.74;
            if (top || bot) col += pow(max(dot(nb, H), 0.0), 30.0) * (top ? 0.12 : 0.07) * vec3(1.0, 0.86, 0.7);
            if (top) {
              // the fold gets darker as it closes, and every piece that lands leaves a soft shadow
              float closed = max(uForm.x, uForm.y) / 1.4;
              col *= 1.0 - closed * 0.62 * (1.0 - smoothstep(0.0, 0.85, abs(vQ.y)));
              for (int i = 0; i < ${Mp}; i++) {
                vec2 d = (vQ * uR - uHits[i].xy) / uHits[i].z;
                col *= 1.0 - uHits[i].w * exp(-dot(d, d));
              }
            } else {
              col *= 0.84 + 0.22 * smoothstep(-0.05, 0.5, vH);
            }
            col *= mix(vec3(1.0), vec3(1.05, 0.96, 0.86), uEmber);
            a *= uOpacity;
            gl_FragColor = vec4(col * a, a);
          }`}),S=new nn(h,y);return S.frustumCulled=!1,this.group.add(S),S};this.back=l(-1),this.front=l(1)}size(e){this.R=e,this.u.uR.value=e,this.u.uForm.value.z=e*.17,this.u.uThick.value=e*.08}at(e,i,s){const l=this.u.uForm.value,u=this.u.uFlap.value,h=this.R,d=Math.abs(i),p=i>0?l.x:l.y,m=l.z,g=m*p;let v,y;d<g?(v=m*Math.sin(d/m),y=m*(1-Math.cos(d/m))):(v=m*Math.sin(p)+(d-g)*Math.cos(p),y=m*(1-Math.cos(p))+(d-g)*Math.sin(p));const S=(e*e+i*i)/(h*h),E=Math.atan2(i,e);return y+=l.w*h*S,y+=u.x*h*S*(Math.sin(E*2+u.y)*.6+Math.sin(E*3-u.y*1.4+1)*.4),y-=u.z*h*Math.pow(Math.abs(e)/h,3),s.set(e,y,Math.sign(i)*v)}order(e,i,s,l){const u=this.group.position.z;Ts(this.back,e,u,3),Ts(this.front,l?s:i,u,3)}set opacity(e){this.u.uOpacity.value=e,this.group.visible=e>.003}}const BR="./media/",Dl=[{k:"heel",y:-.338,open:-.7,roll:-.03,depth:.2,gloss:.12},{k:"lettuce",y:-.253,open:-.48,roll:.035,depth:.14,gloss:.2},{k:"tomato",y:-.177,open:-.29,roll:-.02,depth:.12,gloss:.3},{k:"beef",y:-.075,open:-.08,roll:.03,depth:.2,gloss:.18},{k:"cheese",y:-.007,open:.12,roll:-.035,depth:.12,gloss:.3},{k:"onion",y:.052,open:.3,roll:.04,depth:.1,gloss:.24},{k:"pickles",y:.104,open:.45,roll:-.03,depth:.12,gloss:.3},{k:"crown",y:.273,open:.7,roll:.02,depth:.25,gloss:.18}],Wi=new lt,Ep=2.5,IR=(o,e)=>(o<e?o*o/(2*e):o<1-e?o-e/2:1-e-(1-o)*(1-o)/(2*e))/(1-e);class FR{constructor(e,i){Z(this,"renderer");Z(this,"scene",new _T);Z(this,"camera",new Oi(fR,1.6,1,40));Z(this,"sh",dR());Z(this,"L",Zx(1440,900));Z(this,"ready",!1);Z(this,"s",0);Z(this,"u",0);Z(this,"w",1);Z(this,"h",1);Z(this,"dpr",1);Z(this,"last",0);Z(this,"clock",0);Z(this,"textures",[]);Z(this,"backdrop");Z(this,"heads");Z(this,"layers",[]);Z(this,"master");Z(this,"chip");Z(this,"tacoSide");Z(this,"tacoHero");Z(this,"ring");Z(this,"seeds");Z(this,"tortilla");Z(this,"pool");Z(this,"crown");Z(this,"spray");Z(this,"lens");Z(this,"embers");Z(this,"steamA");Z(this,"steamB");Z(this,"steamC");Z(this,"drip");Z(this,"bits",[]);Z(this,"intro",0);Z(this,"swap",0);Z(this,"swapDir",0);Z(this,"ringT",-1);Z(this,"mouse",new ge(0,0));Z(this,"mouseS",new ge(0,0));Z(this,"mouseWorld",new ge(9,9));Z(this,"mouseV",0);Z(this,"drag",{on:!1,x:0,yaw:0,vel:0,target:0});Z(this,"scrollV",0);Z(this,"lag",Dl.map(()=>0));Z(this,"lagV",Dl.map(()=>0));Z(this,"hit",{t:99,a:0});Z(this,"wasDeep",!1);Z(this,"dripT",0);Z(this,"dripPhase","rest");Z(this,"dripY",0);Z(this,"dripV",0);Z(this,"slow",0);Z(this,"frames",0);Z(this,"loaded",0);Z(this,"heroPos",new ge);Z(this,"sinceLanded",0);Z(this,"ctaTop",800);Z(this,"dead",!1);this.reduced=i,this.renderer=new uR({canvas:e,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.outputColorSpace=hr,this.renderer.setClearColor(12067596,1),this.renderer.sortObjects=!0,this.camera.position.z=tf}async tex(e,i={}){const s=new Image;s.decoding="async",s.src=window.__M?.[e]??`${BR}${e}.webp`,await s.decode();const l=new Fn(s);return l.colorSpace=ua,l.generateMipmaps=i.mip!==!1,l.minFilter=i.mip===!1?xi:fa,l.magFilter=xi,l.anisotropy=i.aniso??2,i.repeat&&(l.wrapS=l.wrapT=Wu),l.needsUpdate=!0,this.textures.push(l),this.loaded++,ie.progress=Math.min(.96,this.loaded/39),l}async load(){const e=async I=>Promise.all([this.tex(I),this.tex(`${I}.depth`,{mip:!1})]),[i,s,l,u,h,d,p,m,g,v,y,S,E,b,M,_,U]=await Promise.all([Promise.all([document.fonts.load('80px "Rammetto One"',"SPLASH"),document.fonts.load('30px "Yellowtail"',"Splash")]),Promise.all(Dl.map(I=>e(`layer-${I.k}`))),e("torta-master"),e("totopo"),e("taco-side"),e("taco-hero"),this.tex("salsa-ring"),this.tex("tortilla-inside",{aniso:4}),this.tex("tortilla-outside",{aniso:4}),this.tex("pieces-sheet"),this.tex("pieces-sheet.depth",{mip:!1}),this.tex("slices-sheet",{aniso:4}),this.tex("drops-sheet"),this.tex("drops-sheet.depth",{mip:!1}),this.tex("broth-surface",{repeat:!0,aniso:8}),Promise.all([1,2,3].map(I=>this.tex(`splash-${I}`))),Promise.all([1,2,3].map(I=>this.tex(`splash-${I}.sdf`,{mip:!1})))]);if(this.dead)return;const{sh:N,scene:C}=this,B=(...I)=>C.add(...I);this.backdrop=new mR(N),B(this.backdrop.mesh),this.heads=[Ia.hero.head,Ia.apart.head,Ia.caught.head,Ia.splash.head].map((I,D)=>new ER(N,I,2+D*.1)),B(...this.heads.map(I=>I.mesh)),this.steamA=new xp(N,4,.1),this.seeds=new SR(N,5,21),this.ring=new OR(N,p,6,20),B(this.steamA.mesh,this.seeds.back,this.seeds.front,this.ring.back,this.ring.front),this.layers=Dl.map((I,D)=>{const w=new lr(N,`layer-${I.k}`,s[D][0],s[D][1],{relief:I.depth,gloss:I.gloss});return Ts(w.mesh,10+D),w}),this.master=new lr(N,"torta-master",l[0],l[1],{relief:.24,gloss:.14}),Ts(this.master.mesh,18),this.chip=new lr(N,"totopo",u[0],u[1],{relief:.1,gloss:.1,bump:1.3}),Ts(this.chip.mesh,19),this.tacoSide=new lr(N,"taco-side",h[0],h[1],{relief:.22,gloss:.14}),this.tacoHero=new lr(N,"taco-hero",d[0],d[1],{relief:.24,gloss:.2}),Ts(this.tacoSide.mesh,55),Ts(this.tacoHero.mesh,56),B(...this.layers.map(I=>I.mesh),this.master.mesh,this.chip.mesh,this.tacoSide.mesh,this.tacoHero.mesh),this.tortilla=new PR(N,m,g),B(this.tortilla.group);const z=DR(),L={chunk:{map:v,depth:y},disc:{map:S,depth:null},drop:{map:E,depth:b}};this.makeBits((I,D,w)=>{const F=new CR(N,I,D,w,L[I],z);return B(F.mesh),F}),this.pool=new vR(N,M,52),this.crown=new gR(N,_,U,53,58),this.spray=new _R(N,59),this.lens=new xR(N,80),this.embers=new MR(N,76),this.steamB=new xp(N,57,.43),this.steamC=new xp(N,54,.77),this.drip=new yR(62),B(this.pool.mesh,this.crown.back,this.crown.front,this.spray.mesh,this.lens.mesh,this.embers.mesh,this.steamB.mesh,this.steamC.mesh,this.drip.mesh),this.applyLayout();for(const I of this.textures)this.renderer.initTexture(I);if(await this.renderer.compileAsync(C,this.camera),!this.dead){for(const I of[0,.5,2.9,4.6,6.1,6.4,7.2])this.s=I,this.pose(I,0),this.renderer.render(C,this.camera);this.s=0,this.hit={t:99,a:0},this.wasDeep=!1,ie.progress=1,this.ready=!0,ie.ready=!0}}makeBits(e){const i={tx:0,td:0,ty:0,at:0,ox:0,oy:0,vx:0,vy:0,blur:0,par:1};let s=0;const l=()=>{s+=1;const v=Math.sin(s*91.7+4.1)*43758.5453;return v-Math.floor(v)},u=(v,y,S,E,b)=>{const M=[(l()-.5)*.9,(l()-.5)*.9,l()*6.28],_=[(l()-.5)*.5,(l()-.5)*.5,(l()-.5)*.35];this.bits.push({...i,p:e(y,S,E),role:v,x:0,y:0,rot:M,spin:_,seed:l()*100,...b})};u("burst","chunk",4,.27,{x:.86,y:.42,par:1.1,rot:[.2,-.3,.3]}),u("burst","drop",0,.24,{x:-.86,y:-.72,par:1.15,rot:[0,0,1.9]}),u("burst","chunk",5,.15,{x:-.6,y:-.5,par:.95}),u("burst","chunk",11,.12,{x:.78,y:-.05,par:1.2}),u("burst","disc",7,.13,{x:1.06,y:.08,par:1.05,rot:[.9,.4,0]}),u("burst","drop",7,.16,{x:.75,y:-.46,par:1.25}),u("burst","disc",0,.12,{x:-.62,y:.62,par:1.1,rot:[.7,.7,0]}),u("burst","drop",5,.15,{x:.98,y:.74,par:1.3}),u("burst","chunk",3,.17,{x:-.84,y:.5,par:1.05});const h=(v,y,S,E,b,M,_,U,N={})=>u("land",v,y,S,{x:E,y:b,tx:M,td:_,ty:U,par:1+(l()-.5)*.16,...N});h("chunk",6,.42,-.2,-.34,-.42,-.1,.62,{rot:[0,.2,.2]}),h("chunk",6,.4,.22,-.5,.42,-.16,.6,{rot:[0,-.2,-1.1]}),h("chunk",0,.4,.02,-.1,-.2,.06,.62,{rot:[0,0,.1]}),h("chunk",1,.42,.16,.16,.26,.08,.64,{rot:[0,0,-.2]}),h("disc",4,.3,-.24,.08,-.5,.1,.74,{rot:[-.9,.25,.4]}),h("chunk",2,.32,.3,-.16,.02,-.12,.8,{rot:[0,0,1.2]}),h("disc",8,.3,.34,.36,.44,.04,.82,{rot:[-.95,-.3,.2]}),h("chunk",10,.2,-.3,.42,-.12,.2,.86,{rot:[0,0,.3]}),h("disc",0,.22,-.02,.5,-.34,-.04,.95,{rot:[-.7,.4,0]}),h("disc",5,.28,.14,.74,.22,-.1,.84,{rot:[-.95,-.2,1]}),h("disc",8,.27,-.28,.82,-.08,.02,.96,{rot:[-.8,.5,2]}),h("disc",1,.21,.3,1,.36,0,.98,{rot:[-.6,-.5,1]}),h("chunk",4,.3,-.08,1.1,.06,.02,1.05,{rot:[0,0,-.6]}),h("chunk",5,.2,.2,1.26,-.46,.04,.98,{rot:[0,0,.8]});const d=this.bits.filter(v=>v.role==="land");d.forEach((v,y)=>v.at=Ne(rn.land[0],rn.land[1],y/(d.length-1))),u("float","disc",2,.2,{x:-.86,y:-.35,par:1.05,rot:[.5,.6,0]}),u("float","drop",1,.2,{x:.78,y:.28,par:1.1,rot:[0,0,-.5]}),u("float","chunk",9,.26,{x:.86,y:-.5,par:1.12}),u("float","drop",3,.18,{x:-1.3,y:-.3,par:.92,rot:[0,0,.4]}),u("float","chunk",11,.1,{x:.62,y:.66,par:.9}),u("float","drop",5,.11,{x:-.5,y:.66,par:.94}),u("float","chunk",5,.17,{x:.98,y:.5,par:.96,blur:.02}),u("float","disc",8,.62,{x:-1.36,y:-.74,par:1.9,blur:.055,rot:[.5,.35,0]}),u("float","disc",9,.5,{x:-1.02,y:-.98,par:1.75,blur:.06,rot:[.3,-.5,1]}),u("float","chunk",6,.78,{x:1.06,y:-.86,par:2,blur:.06,rot:[0,0,.4]}),u("float","disc",2,.44,{x:1.14,y:.98,par:1.7,blur:.07,rot:[.6,.5,0]});let p=22,m=32,g=60;for(const v of this.bits)v.role==="burst"?v.p.order(p++):v.role==="land"?v.p.order(m++):v.p.order(v.blur>.04?g+++8:48-g%2)}resize(e,i,s){this.w=e,this.h=i,this.dpr=s,this.renderer.setPixelRatio(s),this.renderer.setSize(e,i,!1),this.camera.aspect=e/i,this.camera.updateProjectionMatrix(),this.L=Zx(e,i),ie.w=e,ie.h=i,ie.aspect=e/i,this.heads&&this.applyLayout(),this.cssLayout()}applyLayout(){const{L:e,sh:i}=this;i.uAspect.value=e.A,i.uSplit.value=e.split;const s=h=>h*this.h*this.dpr/2,l=[e.em1,e.em2,e.em3,e.em4];this.heads.forEach((h,d)=>{h.u.uEm.value=l[d],h.build(s(l[d]))}),this.heads[2].mesh.renderOrder=e.wide?2.2:51,this.master.size(e.tortaW),this.layers.forEach(h=>h.size(e.tortaW)),this.chip.size(e.chipW),this.tacoSide.size(e.R*2/.8),this.tacoHero.size(e.tacoW),this.tortilla.size(e.R);const u=e.wide?1:.66;for(const h of this.bits)h.p.mesh.userData.s0||(h.p.mesh.userData.s0=h.p.size),h.p.setSize(h.p.mesh.userData.s0*u);this.cssLayout()}cssLayout(){const{L:e,w:i,h:s}=this,l=document.documentElement.style,u=p=>`${(p/e.A*.5+.5)*i}px`,h=p=>`${(.5-p/2)*s}px`,d=(p,m)=>(.76+(m-1)*.98)*p;l.setProperty("--tx",u(e.textX)),l.setProperty("--h1t",h(e.head1Y)),l.setProperty("--h1b",h(e.head1Y-d(e.em1,3))),l.setProperty("--h2t",h(this.head2Y())),l.setProperty("--h2b",h(this.head2Y()-d(e.em2,2))),l.setProperty("--h3t",h(e.head3Y)),l.setProperty("--h3b",h(e.head3Y-d(e.em3,2))),l.setProperty("--h4t",h(e.head4Y)),l.setProperty("--h4b",h(e.head4Y-d(e.em4,2))),l.setProperty("--band",h(e.band0)),l.setProperty("--dripx",u(e.finX+yp[0]*e.tacoW))}head2Y(){const{L:e}=this;return e.band1+(.38+.98)*e.em2}pointer(e,i){const s=e/this.w*2-1,l=1-i/this.h*2,u=s*this.L.A;this.mouseV=Math.min(1,this.mouseV+Math.hypot(u-this.mouseWorld.x,l-this.mouseWorld.y)*2.2),this.mouse.set(s,l),this.mouseWorld.set(u,l),this.drag.on&&(this.drag.target=mn((e-this.drag.x)/(this.w*.35),-1,1)*.42)}press(e){this.drag.on=!0,this.drag.x=e}release(){this.drag.on=!1,this.drag.target=0}go(e){!this.ready||this.swapDir===e||(this.swapDir=e,ie.slide=e,zl.emit("slide",e),e===1&&(this.ringT=-1))}get slide(){return this.swapDir}frame(e,i){if(!this.ready||this.dead)return;let s=(e-this.last)/1e3;if(this.last=e,!(s>0))return;this.adapt(s),s=Math.min(s,.05),this.clock+=s,this.sh.uTime.value=this.reduced?3:this.clock;const l=(i-this.u)/s;this.u=i,this.scrollV=vu(this.scrollV,mn(l,-6,6),8,s),i>.02&&this.swapDir===0&&this.go(1),this.s=iE(this.s,Math.min(i,Gl),s),this.intro=Math.min(1,this.intro+s/1.3);const u=this.s>.01?2.2:1;this.swap=mn(this.swap+(this.swapDir?s/1.15:-s/.9)*u),this.swapDir&&this.swap>.46?(this.ringT<0&&(this.ringT=0,this.hit={t:0,a:.16}),this.ringT+=s*u):this.swapDir||(this.ringT=Math.max(-1,this.ringT>0?Math.min(this.ringT,.7)-s*1.6:-1)),this.mouseS.x=vu(this.mouseS.x,this.mouse.x,5,s),this.mouseS.y=vu(this.mouseS.y,this.mouse.y,5,s),this.mouseV=vu(this.mouseV,0,2.2,s);const h=this.drag;h.vel+=((h.target-h.yaw)*70-h.vel*9)*s,h.yaw+=h.vel*s;for(let p=0;p<this.lag.length;p++){const m=95-p*5,g=-this.scrollV*.012*(p-3.2);this.lagV[p]+=((g-this.lag[p])*m-this.lagV[p]*8.5)*s,this.lag[p]+=this.lagV[p]*s}this.hit.t+=s;const d=this.s>Mn+.16*(Jn-Mn)&&this.s<Jn;d&&!this.wasDeep&&this.s<Mn+.4&&(this.hit={t:0,a:.5},zl.emit("impact",1)),this.wasDeep=d,this.pose(this.s,s),this.renderer.render(this.scene,this.camera),ie.s=this.s,ie.swap=this.swap}pose(e,i){const{L:s,sh:l}=this,u=l.uTime.value,h=this.mouseS.x*.13+this.drag.yaw,d=-this.mouseS.y*.06,p=Ft(e,Mn,Jn),m=.16,g=(p-m)*ly;l.uL.value.set(-.42+this.mouseS.x*.22,.55+this.mouseS.y*.14,.72).normalize();const v=Ft(e,rn.open[0],rn.open[1]),y=sn(v),S=Ft(e,rn.fall[0],rn.fall[1]),E=IR(S,.1)*Ep,b=Ne(s.band0,s.band1,y)+E;l.uBand.value.set(b,b-s.bandH);const M=this.backdrop.u;M.uScroll.value=y*(s.band1-s.band0)+E,M.uFocus.value.set(s.tacoX,Ne(-1.2,s.tacoY+.28,sn(Ft(e,1.6,2.6)))),M.uMouse.value.copy(this.mouseWorld);const[_,U,N,C]=this.heads,B=this.hit;for(const I of this.heads)I.u.uHit.value.set(B.t,B.a);const z=y*(s.band1-s.band0);_.u.uPos.value.set(s.textX,s.head1Y+z),ie.rise1=-z*this.h/2,ie.rise2=-(b-s.band1)*this.h/2,ie.bandTop=b,ie.bandBottom=b-s.bandH,_.u.uIn.value=this.ready?io(Ft(this.intro,.12,1)):1,_.u.uOut.value=Ft(e,.06,.5),_.mesh.visible=e<.52;const L=this.head2Y()+(b-s.band1);ie.h2=L,U.u.uPos.value.set(s.textX,L),U.u.uIn.value=Ft(e,.34,.98),U.u.uOut.value=0,U.mesh.visible=e>.33&&L<1.5,N.u.uPos.value.set(s.textX,s.head3Y-.25*(1-sn(Ft(e,2.1,2.7)))),N.u.uIn.value=Ft(e,2.15,2.75),N.u.uOut.value=Ft(p,m-.02,m+.2),N.mesh.visible=e>2.14&&p<m+.2,C.u.uPos.value.set(s.textX,s.head4Y),C.u.uIn.value=Ft(p,.6,.97),C.mesh.visible=p>.6,this.poseOpening(e,u,E,h,d,y),this.poseBits(e,u,E,i,p),this.poseTortilla(e,u,h,p),this.poseDunk(e,u,h,d,p,m,g),this.poseDrip(i,p)}poseOpening(e,i,s,l,u,h){const{L:d}=this,p=this.swap,m=ao(Ft(this.intro,0,.75),1.3),g=Ft(p,0,.62),v=g<1&&e<.3;if(this.chip.opacity=v?1:0,v){const k=Z_(g),vt=d.heroX+(d.A*.02+k*(d.A*1.25+.5)),yt=d.heroY+.012*Math.sin(i*1.1)+Math.sin(g*Math.PI)*.2-(1-m)*1.6,Ht=g*g*Math.PI*2.5;this.chip.pose(vt,yt,.1-k*1.1+(1-m)*.9+.015*Math.sin(i*.8),l*1.6+Ht+.12*Math.sin(i*.7),u*1.4,1-.12*k),this.chip.u.uRelief.value=.1*d.chipW*(.2+.8*Math.abs(Math.cos(Ht))),this.chip.u.uBlur.value.set(.16*sn(Ft(g,.15,.8)),0),ie.seal.x=vt+d.chipW*.215+k*.5,ie.seal.y=yt+d.chipW*.2+k*.3,ie.seal.k=mn(Ft(this.intro,.62,1)*(1-g*1.6)),ie.seal.rot=k*260}const y=Ft(p,.16,.86),S=ao(y,1.9),E=y>0&&s<2.5,b=Ft(e,0,.42),M=Ne(Ne(d.heroX-.18*(1-S),d.heroX,y),d.stackX,sn(Ft(e,.02,.7))),_=Ne(d.heroY,d.stackY,h)+.014*Math.sin(i*1.05)*(1-h*.5),U=Ne(.29+(1-S)*-1.5,0,sn(b))+.02*Math.sin(i*.9)*(1-h),N=.12+.88*S,C=l+.1*Math.sin(i*.55)*(1-h);if(p>.5){const k=ao(Ft(p,.8,1),2.4)*(1-Ft(e,0,.07));k>.001?(ie.seal.x=M+d.tortaW*.36,ie.seal.y=_+d.tortaW*.36,ie.seal.k=k,ie.seal.rot=0):p>.65&&(ie.seal.k=0)}const B=E?1-Ft(e,.03,.1):0;this.master.opacity=B,this.master.pose(M,_,U,C,u,N),this.master.u.uBlur.value.set(.14*(1-Ft(y,.1,.75))*(y>0?1:0),0);const z=E&&e>.008,L=Math.cos(U),I=Math.sin(U);this.layers.forEach((k,vt)=>{if(k.mesh.visible=z,!z)return;const yt=Dl[vt],Ht=.16*(1-Math.abs(vt-3.5)/3.5),ae=Ft(e,.05+Ht,.8+Ht),oe=Q_(ae),V=Math.sin(ae*Math.PI)*.03*(vt-3.5),dt=yt.y*d.tortaW,tt=Ne(-I*dt,0,oe),rt=Ne(L*dt,yt.open*d.spread,oe)+V,Mt=oe*.011*Math.sin(i*1.15+vt*.85),Ut=M+tt+oe*.012*Math.sin(i*.7+vt*1.7),Rt=Ne(_,d.stackY,oe)+rt+Mt+this.lag[vt]*oe+s*(1+(vt-3.5)*.018),Et=oe*(yt.roll+.014*Math.sin(i*.8+vt*1.3))+this.lagV[vt]*.02*oe,qt=C+oe*(.09*Math.sin(i*.42+vt*.9)+(vt%2?.05:-.05))+Math.sin(ae*Math.PI)*(vt%2?.22:-.22);k.pose(Ut,Rt,U*(1-oe)+Et,qt,u,N),k.u.uShade.value.set(vt===7?0:Ne(.42,.06,oe),1),yt.k==="cheese"&&k.u.uStretch.value.set(d.tortaW*(Math.sin(Ft(e,.12,.62)*Math.PI)*.17-.05*(1-oe))+mn(this.lagV[vt]*-.05,-.04,.1),.5,.01*Math.sin(i*1.4)),yt.k==="heel"&&k.u.uStretch.value.set(.02*oe+.012*Math.sin(i*.9)*oe,.2,0)});const D=this.ringT,w=mn(D/.62),F=Ft(e,.04,.5),W=D>0&&F<1;this.ring.back.visible=this.ring.front.visible=W;const $=M,ut=_-.05*d.tortaW;if(W){const k=this.ring.u;k.uAt.value.set($,ut,d.tortaW*1.56,U*.85),k.uGrow.value=(.34+.66*ao(w,1.5))*(1+.012*Math.sin(i*1.2))+io(F)*.75,k.uSpin.value=(1-K_(mn(D/1.3)))*1.9+.1*Math.sin(i*.45)+F*.5,k.uBlur.value=.9*Math.pow(1-w,1.6),k.uMelt.value=Math.max(F,.9*Math.pow(1-mn(D/.28),2)),k.uMouse.value.set(this.mouseWorld.x,this.mouseWorld.y,.4+this.mouseV)}const ct=Ft(e,.02,1),q=D>0&&s<2.2;if(this.seeds.back.visible=this.seeds.front.visible=q,q){const k=this.seeds.u;k.uAt.value.set(Ne($,d.stackX,h),ut+s*1.1,d.tortaW*.64,U),k.uBurst.value=mn(D/1.5),k.uScatter.value=io(ct)*.55,k.uMouse.value.set(this.mouseWorld.x,this.mouseWorld.y,.4+this.mouseV),k.uAlpha.value=1}const st=this.steamA.u;st.uAt.value.set(M+.02,_+d.tortaW*.2+s,d.tortaW*.62,d.tortaW*.62),st.uLean.value=-.12,st.uAmt.value=Ft(p,.7,1)*(1-Ft(e,.1,.5))*.85,this.steamA.mesh.visible=st.uAmt.value>.01}poseBits(e,i,s,l,u){const{L:h,tortilla:d}=this,p=h.R,m=h.wide?1:.52,g=K_(Ft(e,.1,.95)),v=0,y=d.group;let S=0;for(const E of this.bits){const b=E.p.mesh;let M=0,_=0,U=!0,N=i,C=0;if(E.p.fx.y=1,E.role==="burst"){M=h.stackX+E.x*m*g,_=h.stackY+E.y*(h.wide?1:.72)*g-.08*g*Ft(e,.6,1.3)+s*E.par+.014*Math.sin(i*.9+E.seed),U=e>.1&&_<1.5;const w=sn(Ft(g,.02,.35));b.scale.setScalar(Math.max(.001,w)),N=i*.7+(1-g)*6}else if(E.role==="float"){const w=(s-Ep)*E.par;M=h.tacoX*(E.blur>.04?.5:1)+E.x*(h.wide?1:E.blur>.04?.42:.5),_=E.y+w+.02*Math.sin(i*.7+E.seed);const F=io(Ft(u,.16,.42));M+=F*Math.sign(E.x)*1.4,_+=F*.7-sn(Ft(e,rn.pour[0],Mn))*(E.blur>.04?.5:0),U=e>1.2&&F<1&&_>-2,E.p.fx.x=E.blur,E.blur>.04&&(E.p.u.uRel.value=0),E.p.fx.y=E.blur>.04?.94:1,N=i*.6+F*5}else{const w=Ft(e,E.at-.3,E.at),F=E.y+(s-Ep)*E.par+.016*Math.sin(i*.8+E.seed)*(1-w),W=h.tacoX+E.x*(h.wide?1:.7);C=sn(Ft(w,.45,1));const $=e-E.at,ut=$>0?.055*Math.exp(-9*$)*Math.abs(Math.sin($*16)):0;d.at(E.tx*p,E.td*p,Wi);const ct=E.p.size;Wi.y+=(E.p.kind==="disc"?.1:.2)*ct+ut;const q=E.ty*p*.98;Wi.x=Ne(Wi.x,E.tx*p*1.02,v),Wi.y=Ne(Wi.y,q,v),Wi.z=Ne(Wi.z,0,v),Wi.applyQuaternion(y.quaternion).add(y.position);const st=w*w;M=Ne(W,Wi.x,sn(w)),_=Ne(F,Wi.y,st),U=e>1.2&&F<2.2&&e<rn.swap[1],E.p.fx.y=1-Ft(e,rn.swap[0]+.05,rn.swap[1]),N=(i*.7+st*5)*(1-C),d.hits[S++].set(E.tx*p,E.td*p,ct*.6,.5*Ft(e,E.at-.1,E.at+.02)*(1-v*.5))}if(l>0){const w=M+E.ox-this.mouseWorld.x,F=_+E.oy-this.mouseWorld.y,W=w*w+F*F,$=(1-C)*this.mouseV*Math.exp(-W*14)*2.6,ut=Math.sqrt(W)+.001;E.vx+=(w/ut*$-E.ox*12-E.vx*3.4)*l,E.vy+=(F/ut*$-E.oy*12-E.vy*3.4)*l,E.ox+=E.vx*l,E.oy+=E.vy*l}if(b.visible=U,!U)continue;b.position.set(M+E.ox,_+E.oy,0);const B=E.p.kind==="disc"?1:0,z=B?.82:.34;let L=Math.sin(E.rot[0]+N*E.spin[0]*1.7)*z,I=Math.sin(E.rot[1]+.6+N*E.spin[1]*1.7)*z;const D=E.rot[2]+N*E.spin[2]+E.vx*.6;E.role==="land"&&B&&(L=Ne(L,Ne(-.75,E.rot[0]*.45,v),C),I=Ne(I,E.rot[1]*Ne(.5,1,v),C)),b.rotation.set(L,I,D)}}poseTortilla(e,i,s,l){const{L:u,tortilla:h}=this,d=Ft(e,rn.tortilla[0],rn.tortilla[1]),p=d>0&&e<rn.swap[1]&&l<=0;h.group.visible=p;const m=sn(Ft(e,rn.fold[0],rn.fold[1])),g=ao(d,1.15),v=Q_(Ft(d,.2,1));let y=0,S=0;for(const L of this.bits){if(L.role!=="land")continue;const I=e-L.at;if(I>0&&I<.8){const D=Math.exp(-I*7)*Math.sin(I*22)*L.p.size*.15;y-=D,S-=D*L.tx*1.3}}const E=u.tacoX+(1-g)*.75*(u.wide?1:.5),b=Ne(-1.75,u.tacoY,g)+y*(1-m)+.01*Math.sin(i*.9)-m*.02,M=Ne(Ne(.35,.82,v),.42,m),_=(1-v)*-.75+(1-m)*(-.05+.02*Math.sin(i*.7))+S,U=h.group;U.position.set(E,b,0),U.rotation.set(M,s*.6+(1-v)*.5,_,"ZXY"),U.updateMatrixWorld();const N=(1-v)*.04+(1-m)*.004,C=(1-m)*.05*Math.sin(i*.8),B=h.u.uForm.value,z=Ne(.3,.06,v)+C*.1;B.x=z,B.y=z,B.w=.06,h.u.uFlap.value.set(N,i*1.5+e*9,0,0),h.opacity=p?1-Ft(e,rn.swap[0]+.07,rn.swap[1]):0,h.order(30,31,49,B.x>M)}poseDunk(e,i,s,l,u,h,d){const{L:p,sh:m}=this,g=sn(Ft(e,rn.pour[0],rn.pour[1])),v=sn(Ft(u,.56,.97)),y=Ne(Ne(-1.25,p.impY+.16,g),-1.3,v),S=this.pool.u;this.pool.mesh.visible=e>rn.pour[0]&&u<.98,S.uLevel.value=y,S.uSlosh.value=sn(Ft(e,rn.pour[0],5.45))*(1-Ft(e,5.5,Mn))*.5+(d>0?Math.exp(-d*1.4)*.9:0),S.uImp.value.set(p.impX,p.impY,d>0?d:-1,d>0?1:0);const E=this.tacoSide.W,b=Ft(e,rn.swap[0],rn.swap[0]+.07),M=Ft(u,.05,h+.05),_=b>0&&u<h+.06;this.tacoSide.opacity=_?b:0;const U=Math.sin(Ft(e,rn.swap[0],rn.swap[1]+.12)*Math.PI)*.06,N=sn(Ft(e,5.15,Mn)),C=Math.sin(Ft(u,0,.09)*Math.PI*.5)*.09;if(_){const yt=p.tacoY+.204*E+.01*Math.sin(i*.9)+N*(p.wide?.34:.3)+C,Ht=Z_(M),ae=Ne(p.tacoX,p.impX,sn(Ft(e,5.3,Mn+.16))),oe=Ne(yt,p.impY-.42,Ht),V=N*.16+sn(Ft(u,0,h))*.5;this.tacoSide.pose(ae,oe,V,s*.8,l,1+U,1-U),this.tacoSide.u.uBlur.value.set(0,.1*sn(Ft(M,.35,1))),this.tacoSide.u.uClip.value.set(p.impY,.16,p.impX,u>0?1:0),S.uShadow.value.set(ae,p.impY+.02,.55*sn(Ft(e,5.4,Mn))*(1-Ft(u,h,h+.04)))}else S.uShadow.value.z=0;const B=Ft(u,h-.005,.86),z=Math.min(0,y-(p.impY+.16));this.crown.set(B,p.impX,p.impY+z,p.crownW),this.spray.u.uT.value=d,this.spray.u.uAt.value.set(p.impX,p.impY+.04,p.wide?1:.66),this.spray.u.uLevel.value=y,this.spray.mesh.visible=d>0&&u<1;const L=d-.1+(u>=1?this.sinceLanded:0);this.lens.u.uT.value=L,this.lens.mesh.visible=d>.1&&L<4.4;const I=this.backdrop.u;I.uPulse.value.set(Math.max(0,d)*.9,d>0?Math.exp(-d*2.2):0),I.uHitAt.value.set(p.impX,p.impY);const D=io(Ft(u,h+.015,.62));m.uFlood.value.set(p.impX,p.impY-.42,D*(p.A+2.5),1-Ft(u,.4,.66)),m.uEmber.value=sn(Ft(u,h+.04,.5));const w=Ft(u,.34,.78),F=w>0;this.tacoHero.opacity=F?1:0;const W=ao(w,1.15),$=Ft(u,.8,1),ut=Ne(p.impX,p.finX,sn(Ft(u,.4,.85))),ct=Ne(p.impY-1.05,p.finY,W);if(F){const vt=(1-io(w))*.75+$*.016*Math.sin(i*.8);this.tacoHero.pose(ut,ct+$*.012*Math.sin(i*1),vt,s*.75+$*.05*Math.sin(i*.5),l*.9,Ne(.86,1,W)),this.tacoHero.u.uClip.value.set(p.impY-v*1.2,.16,p.impX,u<.95?1:0),this.tacoHero.u.uStretch.value.set(.016*Math.sin(i*1.3)*$+.07*Math.sin(w*Math.PI),.3,0),this.tacoHero.u.uBlur.value.set(0,.08*Math.sin(Ft(w,.02,.45)*Math.PI))}this.heroPos.set(ut,ct),this.embers.u.uE.value=sn(Ft(u,.3,.8)),this.embers.u.uPush.value=u*.5,this.embers.mesh.visible=u>.3;const q=this.steamB.u,st=Math.sin(Ft(e,4.75,5.6)*Math.PI);q.uAt.value.set(p.tacoX,p.tacoY+p.R*.55+N*.3,p.R*1.7,p.R*1.9),q.uAmt.value=u<=0?st*1.15:0,this.steamB.mesh.visible=q.uAmt.value>.01;const k=this.steamC.u;k.uAt.value.set(ut+p.tacoW*.16,ct+p.tacoW*.2,p.tacoW*.75,p.tacoW*.72),k.uLean.value=.1,k.uAmt.value=sn(Ft(u,.66,1))*1.05,this.steamC.mesh.visible=k.uAmt.value>.01}poseDrip(e,i){const{L:s}=this,l=this.drip.mesh;if(i<1){this.sinceLanded=0,this.dripPhase="rest",this.dripT=0,l.visible=!1,ie.fill=i>.9?ie.fill:0;return}if(this.sinceLanded+=e,this.reduced){ie.fill=1;return}const u=this.heroPos.x+yp[0]*s.tacoW,h=this.heroPos.y+yp[1]*s.tacoW,d=.021*(s.wide?1:.8)*(s.tacoW/1.62),p=1-this.ctaTop/this.h*2;this.dripT+=e;const m=this.drip.u.uAt.value;if(this.dripPhase==="rest")l.visible=!1,this.dripT>.35&&(this.dripPhase="grow",this.dripT=0);else if(this.dripPhase==="grow"){const g=mn(this.dripT/.85);l.visible=!0,m.set(u,h-sn(g)*d*1.5,d*(.45+.55*sn(g)),.25*g),g>=1&&(this.dripPhase="fall",this.dripY=h-d*1.5,this.dripV=0)}else this.dripV+=4.6*e,this.dripY-=this.dripV*e,m.set(u,this.dripY,d,mn(.25+this.dripV*.45,0,.9)),l.visible=!0,this.dripY<p+d*.4&&(l.visible=!1,this.dripPhase="rest",this.dripT=0,ie.fill=Math.min(1,ie.fill+.22),zl.emit("drip",(u/s.A*.5+.5)*this.w))}adapt(e){e>.2||(this.frames++,this.slow=this.slow*.97+(e>.024?.03:0),this.frames>120&&this.slow>.5&&this.dpr>1&&(this.resize(this.w,this.h,Math.max(1,this.dpr-.35)),this.slow=0,this.frames=0))}destroy(){this.dead=!0,this.ready=!1,ie.ready=!1,this.scene.traverse(e=>{const i=e;i.geometry&&i.geometry.dispose(),i.material&&i.material.dispose()});for(const e of this.textures)e.dispose();this.renderer.dispose(),this.renderer.forceContextLoss()}}let ur=null;function HR({reduced:o}){const e=Fe.useRef(null);return Fe.useEffect(()=>{const i=e.current;if(!i)return;const s=$M(i),l=S=>{console.warn("splash: WebGL unavailable, showing the static page",S),ie.failed=!0,document.documentElement.classList.add("no-gl")};let u;try{u=new FR(s,o)}catch(S){s.remove(),l(S);return}ur=u;const h=()=>u.resize(window.innerWidth,window.innerHeight,Math.min(1.75,window.devicePixelRatio||1));h(),u.load().catch(S=>{u.dead||l(S)});const d=S=>!!S.target.closest?.("a,button"),p=S=>u.pointer(S.clientX,S.clientY),m=S=>{S.button!==0||S.pointerType==="touch"||d(S)||(u.press(S.clientX),document.documentElement.classList.add("grabbing"))},g=()=>{u.release(),document.documentElement.classList.remove("grabbing")};window.addEventListener("resize",h),window.addEventListener("pointermove",p,{passive:!0}),window.addEventListener("pointerdown",m),window.addEventListener("pointerup",g),window.addEventListener("pointercancel",g);let v=!1;const y=mr(S=>{if(!v)try{const E=ay();u.frame(S,E>0?sy()/E*Gl:0)}catch(E){v=!0,console.error("splash: frame error",E)}},0);return()=>{y(),window.removeEventListener("resize",h),window.removeEventListener("pointermove",p),window.removeEventListener("pointerdown",m),window.removeEventListener("pointerup",g),window.removeEventListener("pointercancel",g),u.destroy(),ur===u&&(ur=null),s.remove()}},[o]),et.jsx("div",{ref:e,className:"pointer-events-none fixed inset-0 z-0"})}const hm="M12 1.5c4.6 6 8 10.1 8 14.1a8 8 0 0 1-16 0c0-4 3.400-8.100 8-14.100z";function Am({className:o=""}){return et.jsxs("svg",{viewBox:"0 0 24 25",className:o,"aria-hidden":"true",children:[et.jsx("path",{d:hm,fill:"currentColor"}),et.jsx("path",{d:"M8.300 15.200c0 2.300 1.300 4 3.200 4.600",fill:"none",stroke:"#fff",strokeOpacity:".75",strokeWidth:"1.500",strokeLinecap:"round"})]})}const _i=72,yo=56,So=92;function VR({label:o,done:e,onOrder:i}){const s=Fe.useRef(null),l=Fe.useRef(null),[u,h]=Fe.useState(!1),d=Fe.useRef(()=>{});return Fe.useEffect(()=>{const p=s.current,m=l.current,g=m.getContext("2d"),v=new Float32Array(_i),y=new Float32Array(_i),S=[];let E=0,b=0,M=1,_=0,U=0,N=-1;const C=()=>{E=p.offsetWidth,b=p.offsetHeight,M=Math.min(2,window.devicePixelRatio||1),m.width=(E+yo*2)*M,m.height=(b+So+24)*M;const I=p.getBoundingClientRect(),D=new DOMMatrixReadOnly(getComputedStyle(p.closest(".block")).transform);ur&&(ur.ctaTop=I.top-D.m42)};C();const B=new ResizeObserver(C);B.observe(p),window.addEventListener("resize",C),d.current=(I,D,w)=>{const F=mn(Math.round(I/E*(_i-1)),1,_i-2);for(let $=-4;$<=4;$++)v[F+$]!==void 0&&(y[F+$]+=D*Math.exp(-$*$*.16));const W=b*(1-_);for(let $=0;$<w;$++)S.push({x:mn(I,10,E-10),y:Math.min(W,b*.5),vx:(Math.random()-.5)*190,vy:-90-Math.random()*190,r:1.2+Math.random()*2.8})};const z=zl.on("drip",I=>{const D=p.getBoundingClientRect();d.current(I-D.left,240,7)}),L=mr(I=>{const D=Math.min(.034,(I-U)/1e3);if(U=I,ie.s<6.6){_=0,N!==0&&(N=0,p.style.setProperty("--glow","0"));return}_+=(ie.fill-_)*(1-Math.exp(-D*3.2));for(let F=0;F<2;F++){const W=D/2;for(let $=0;$<_i;$++){const ut=v[Math.max(0,$-1)],ct=v[Math.min(_i-1,$+1)];y[$]+=((ut+ct-2*v[$])*2600-v[$]*46-y[$]*2.6)*W}for(let $=0;$<_i;$++)v[$]+=y[$]*W}if(g.setTransform(M,0,0,M,yo*M,So*M),g.clearRect(-yo,-So,E+yo*2,b+So+24),_>.004){g.save(),g.beginPath(),g.roundRect(0,0,E,b,b/2),g.clip();const F=b*(1-_*1.12)+2,W=ut=>F-mn(v[ut],-14,14)+Math.sin(ut*.24+I*.0022)*1.5*(1-_*.4);g.beginPath(),g.moveTo(0,b);for(let ut=0;ut<_i;ut++)g.lineTo(ut/(_i-1)*E,W(ut));g.lineTo(E,b),g.closePath();const $=g.createLinearGradient(0,F-6,0,b);$.addColorStop(0,"#ffc23a"),$.addColorStop(.35,"#f5a015"),$.addColorStop(1,"#c76f05"),g.fillStyle=$,g.fill(),g.lineWidth=2,g.strokeStyle="rgba(255,228,150,.9)",g.beginPath();for(let ut=0;ut<_i;ut++){const ct=ut/(_i-1)*E;ut?g.lineTo(ct,W(ut)):g.moveTo(ct,W(ut))}g.stroke();for(let ut=0;ut<9;ut++){const ct=(ut*.117+.06+I*6e-6*(1+ut%3))%1*E,q=W(mn(Math.round(ct/E*(_i-1)),0,_i-1))+12+ut*13%23/23*b*.75;g.fillStyle="rgba(255,236,170,.3)",g.beginPath(),g.ellipse(ct,q,2+ut%3*1.3,1.3+ut%3*.7,0,0,7),g.fill()}g.restore()}for(let F=S.length-1;F>=0;F--){const W=S[F];if(W.vy+=720*D,W.x+=W.vx*D,W.y+=W.vy*D,W.y>b+20){S.splice(F,1);continue}g.fillStyle="#f5a015",g.beginPath(),g.ellipse(W.x,W.y,W.r,W.r*(1+Math.min(.8,Math.abs(W.vy)*.0024)),0,0,7),g.fill(),g.fillStyle="rgba(255,225,180,.8)",g.beginPath(),g.arc(W.x-W.r*.3,W.y-W.r*.35,W.r*.28,0,7),g.fill()}const w=Math.round(_*50)/50;w!==N&&(N=w,p.style.setProperty("--glow",String(w)))},12);return()=>{L(),z(),B.disconnect(),window.removeEventListener("resize",C)}},[]),Fe.useEffect(()=>{if(!u)return;const p=setTimeout(()=>h(!1),2600);return()=>clearTimeout(p)},[u]),et.jsxs("button",{ref:s,type:"button",className:"dunk",onPointerMove:p=>{const m=p.currentTarget.getBoundingClientRect();d.current(p.clientX-m.left,mn(p.movementX*4,-34,34),0)},onClick:p=>{const m=p.currentTarget.getBoundingClientRect();ie.fill=1,d.current(p.clientX?p.clientX-m.left:m.width/2,520,22),h(!0),i()},children:[et.jsx("canvas",{ref:l,"aria-hidden":"true",style:{left:-yo,top:-So,width:`calc(100% + ${yo*2}px)`,height:`calc(100% + ${So+24}px)`}}),et.jsx("span",{"aria-live":"polite",children:u?e:o})]})}function rf(o){const e=ay(),i=eE[o]/Gl*e,s=Math.abs(i-window.scrollY)/window.innerHeight;ry(i,Math.min(6,1.4+s*.85))}function wm(o){const e=document.getElementById(o);if(!e)return;const i=document.querySelector(".nav"),s=e.getBoundingClientRect().top+window.scrollY-(i?Math.min(i.offsetHeight,90):70)+8,l=Math.abs(s-window.scrollY)/window.innerHeight;ry(s,Math.min(4.5,1.2+l*.35))}function GR(o){o==="grill"?rf(1):wm(o)}function kR({onOrder:o}){const e=Fe.useRef(null),i=Fe.useRef(null),[s,l]=Fe.useState(0);Fe.useEffect(()=>zl.on("slide",g=>l(g)),[]),Fe.useEffect(()=>{const g=M=>e.current.querySelector(M),v=[g('[data-b="1"]'),g('[data-b="2"]'),g('[data-b="3"]'),g('[data-b="4"]')],y=g(".arrows"),S=g('[data-b="2"] .script'),E=[null,null,null,null,null],b=(M,_,U,N)=>{const C=U>.01;E[_]!==C&&(E[_]=C,M.style.visibility=C?"visible":"hidden",M.inert=!C),C&&(M.style.opacity=U.toFixed(3),M.style.transform=`translate3d(0,${N.toFixed(1)}px,0)`)};return mr(()=>{const{s:M}=ie,_=mn((M-Mn)/(Jn-Mn));b(v[0],0,1-Ft(M,.05,.3),ie.rise1),b(y,4,1-Ft(M,.02,.14),ie.rise1);const U=Ft(M,.58,.92);b(v[1],1,U*(1-Ft(ie.bandTop,1.1,1.4)),ie.rise2+(1-U)*24),E[1]&&(S.style.opacity=(ie.aspect>.95?1-Ft(ie.h2,.56,.7):1-Ft(ie.h2,.7,.8)).toFixed(3));const N=Ft(M,2.5,2.85);b(v[2],2,N*(1-Ft(_,.08,.18)),(1-N)*28);const C=Ft(_,.82,1);b(v[3],3,C,(1-C)*26);const B=ie.seal,z=i.current;if(z.style.visibility=B.k>.01?"visible":"hidden",B.k>.01){const L=(B.x/ie.aspect*.5+.5)*ie.w,I=(.5-B.y/2)*ie.h;z.style.transform=`translate3d(${L.toFixed(1)}px,${I.toFixed(1)}px,0) translate(-50%,-50%) rotate(${(B.rot-10).toFixed(1)}deg) scale(${B.k.toFixed(3)})`}},10)},[]);const{hero:u,apart:h,caught:d,splash:p}=Ia,m=u.slides[s];return et.jsxs("div",{ref:e,className:"copy",children:[et.jsxs("section",{"data-b":"1",className:"block b1","aria-labelledby":"t1",children:[et.jsx("h1",{id:"t1",className:"sr",children:u.head.join(" ")}),et.jsx("p",{className:"script",style:{top:"var(--h1t)"},children:u.script}),et.jsxs("div",{className:"under",style:{top:"var(--h1b)"},children:[et.jsx("p",{children:u.body}),et.jsx("button",{type:"button",className:"pill",onClick:()=>wm("menu"),children:u.cta})]}),et.jsx("div",{className:"strip","aria-hidden":"true",children:[0,1,2].map(g=>et.jsx("ul",{children:u.strip.map(v=>et.jsxs("li",{children:[v,et.jsx(Am,{})]},v))},g))})]}),et.jsxs("div",{className:"arrows",children:[et.jsx("button",{type:"button",className:"arrow prev","aria-label":`Show the ${u.slides[0].name}`,disabled:s===0,onClick:()=>ur?.go(0),children:et.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:et.jsx("path",{d:"M20 12H4m7-7-7 7 7 7"})})}),et.jsx("button",{type:"button",className:`arrow next ${s===0?"hint":""}`,"aria-label":`Show the ${u.slides[1].name}`,disabled:s===1,onClick:()=>ur?.go(1),children:et.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:et.jsx("path",{d:"M4 12h16m-7-7 7 7-7 7"})})}),et.jsxs("p",{className:"caption","aria-live":"polite",children:[et.jsx("b",{children:m.name}),et.jsx("span",{children:m.note})]},s)]}),et.jsxs("div",{ref:i,className:"seal","aria-hidden":"true",children:[et.jsxs("svg",{viewBox:"0 0 120 120",children:[et.jsx("path",{className:"seal-edge",d:XR}),et.jsx("defs",{children:et.jsx("path",{id:"sealring",d:"M60 60m-41 0a41 41 0 1 1 82 0a41 41 0 1 1 -82 0"})}),et.jsx("g",{className:"seal-spin",children:et.jsx("text",{children:et.jsx("textPath",{href:"#sealring",textLength:"252",children:"charbroiled · charbroiled ·"})})})]}),et.jsx("b",{children:m.price})]}),et.jsxs("section",{"data-b":"2",className:"block b2","aria-labelledby":"t2",children:[et.jsx("h2",{id:"t2",className:"sr",children:h.head.join(" ")}),et.jsx("p",{className:"script",style:{top:"var(--h2t)"},children:h.script}),et.jsxs("div",{className:"under",style:{top:"var(--h2b)"},children:[et.jsx("p",{children:h.body}),et.jsx("button",{type:"button",className:"pill cobalt",onClick:()=>rf(2),children:h.cta})]})]}),et.jsxs("section",{"data-b":"3",className:"block b3","aria-labelledby":"t3",children:[et.jsx("h2",{id:"t3",className:"sr",children:d.head.join(" ")}),et.jsx("p",{className:"script",style:{top:"var(--h3t)"},children:d.script}),et.jsx("div",{className:"under",style:{top:"var(--h3b)"},children:et.jsx("p",{children:d.body})})]}),et.jsxs("section",{"data-b":"4",className:"block b4","aria-labelledby":"t4",children:[et.jsx("h2",{id:"t4",className:"sr",children:p.head.join(" ")}),et.jsx("p",{className:"script",style:{top:"var(--h4t)"},children:p.script}),et.jsx("div",{className:"under",style:{top:"var(--h4b)"},children:et.jsx("p",{children:p.body})}),et.jsx(VR,{label:p.cta,done:p.done,onOrder:o})]})]})}const XR=(()=>{let e="";for(let i=0;i<=128;i++){const s=i/128*Math.PI*2,l=55+2.8*Math.cos(s*16);e+=`${i?"L":"M"}${(60+Math.cos(s)*l).toFixed(2)} ${(60+Math.sin(s)*l).toFixed(2)}`}return`${e}Z`})();function qR(){const o=Fe.useRef(null),e=Fe.useRef(null),i=Fe.useRef(null),[s,l]=Fe.useState(!1);return Fe.useEffect(()=>{if(s)return;Fd(!0);let u=0,h=!1;const d=mr(p=>{u+=((ie.failed?1:ie.progress)-u)*.12;const m=25-u*25;let g=`M-4 30V${m}`;for(let L=-4;L<=28;L+=2)g+=`L${L} ${(m+Math.sin(L*.5+p*.006)*.9*(1-u*.6)).toFixed(2)}`;if(i.current?.setAttribute("d",`${g}V30Z`),h||!(ie.ready&&u>.985||ie.failed))return;if(h=!0,ie.failed){Fd(!1),l(!0);return}const v=o.current,y=e.current,S=document.getElementById("brand-drop")?.getBoundingClientRect(),E=y.getBoundingClientRect(),b=S?S.left+S.width/2:40,M=S?S.top+S.height/2:40,_=b-E.left-E.width/2,U=M-E.top-E.height/2,N=S?S.height/E.height:.2,C="cubic-bezier(.7,0,.2,1)";y.animate([{transform:"none",offset:0},{transform:"translateY(10px) scale(1.18,.8)",offset:.2},{transform:`translate(${_}px,${U}px) scale(${N*.8},${N*1.25})`,offset:.86},{transform:`translate(${_}px,${U}px) scale(${N})`,offset:1}],{duration:950,easing:C,fill:"forwards"});const B=Math.hypot(innerWidth,innerHeight),z=v.animate([{clipPath:`circle(${B}px at ${b}px ${M}px)`},{clipPath:`circle(${B}px at ${b}px ${M}px)`,offset:.3},{clipPath:`circle(0px at ${b}px ${M}px)`}],{duration:1250,easing:C,fill:"forwards"});document.documentElement.classList.add("started"),z.onfinish=()=>{Fd(!1),l(!0)}},20);return()=>{d()}},[s]),s?null:et.jsx("div",{ref:o,className:"loader",role:"status","aria-label":"Loading Flame N Burger",children:et.jsxs("svg",{ref:e,viewBox:"0 0 24 25",className:"loader-drop","aria-hidden":"true",children:[et.jsx("defs",{children:et.jsx("clipPath",{id:"ld",children:et.jsx("path",{d:hm})})}),et.jsx("path",{d:hm,fill:"#5a1206"}),et.jsx("g",{clipPath:"url(#ld)",children:et.jsx("path",{ref:i,fill:"#ff8a1a"})})]})})}const Iu="tel:+16613700333",YR="https://www.google.com/maps/search/?api=1&query=Flame+N+Burger+542+Richgrove+Dr+Richgrove+CA+93261",WR="https://maps.google.com/maps?q=Flame%20N%20Burger%2C%20542%20Richgrove%20Dr%2C%20Richgrove%2C%20CA%2093261&z=15&output=embed",Tp=o=>window.__M?.[o]??`./media/${o}.webp`,jR=[{title:"Burgers",pic:"torta-master",items:[{name:"Classic Flame Burger",desc:"Charbroiled beef, lettuce, tomato, onion, pickles, house sauce",price:"$8.99",tag:"Fan fave"},{name:"Double Flame Cheeseburger",desc:"Two charbroiled patties, double melted cheese",price:"$11.49",tag:"Hungry?"},{name:"Bacon Cheeseburger",desc:"Crispy bacon, American cheese, house sauce",price:"$10.99"},{name:"Jalapeño Fire Burger",desc:"Grilled jalapeños, pepper jack, chipotle mayo",price:"$10.49",tag:"Spicy"},{name:"Mushroom Swiss Burger",desc:"Sautéed mushrooms, melted Swiss",price:"$10.49"},{name:"Grilled Chicken Sandwich",desc:"Flame-grilled chicken breast, lettuce, tomato, mayo",price:"$9.49"}]},{title:"Sides",pic:"totopo",items:[{name:"Golden Fries",desc:"Crispy & salted",price:"$3.49"},{name:"Chili Cheese Fries",desc:"Fries, chili, melted cheese",price:"$5.99"},{name:"Loaded Fries",desc:"Cheese, bacon, jalapeños, sour cream",price:"$6.99"},{name:"Onion Rings",desc:"Beer-battered, golden",price:"$4.49"},{name:"Chicken Tenders (4)",desc:"With your choice of dip",price:"$7.99"}]},{title:"Drinks & Shakes",items:[{name:"Milkshake",desc:"Chocolate, vanilla or strawberry",price:"$5.49"},{name:"Horchata",desc:"Cold & creamy",price:"$3.29"},{name:"Fountain Drink",desc:"Free refills",price:"$2.29"},{name:"Bottled Water",desc:"",price:"$1.49"}]},{title:"Kids",items:[{name:"Kids Burger Meal",desc:"Small burger, fries & a drink",price:"$6.49"},{name:"Kids Tenders Meal",desc:"2 tenders, fries & a drink",price:"$6.49"}]}];function Nl({href:o,children:e,ghost:i}){const s=o.startsWith("http");return et.jsx("a",{className:`x-btn${i?" ghost":""}`,href:o,...s?{target:"_blank",rel:"noopener"}:{},children:e})}function ZR(){return Fe.useEffect(()=>{let o=null;return mr(()=>{const e=document.querySelector(".more"),i=document.querySelector(".nav");if(!e||!i)return;const s=sy()>e.offsetTop-70;s!==o&&(o=s,i.classList.toggle("solid",s))},11)},[]),et.jsxs("div",{className:"more",id:"menu",children:[et.jsxs("section",{className:"x-sec x-menu","aria-labelledby":"x-menu-h",children:[et.jsx("p",{className:"x-script",children:"Fresh off the flame"}),et.jsxs("h2",{id:"x-menu-h",className:"x-h",children:["The menu",et.jsx("span",{children:"."})]}),et.jsx("p",{className:"x-lead",children:"Everything cooked to order on the grill. Call ahead and it's ready when you walk in."}),et.jsx("div",{className:"x-grid",children:jR.map(o=>et.jsxs("article",{className:`x-cat${o.pic?" has-pic":""}`,children:[o.pic&&et.jsx("img",{className:"x-cat-pic",src:Tp(o.pic),alt:"",loading:"lazy"}),et.jsx("h3",{children:o.title}),et.jsx("ul",{children:o.items.map(e=>et.jsxs("li",{children:[et.jsxs("div",{className:"x-row",children:[et.jsxs("span",{className:"x-name",children:[e.name,e.tag&&et.jsx("em",{children:e.tag})]}),et.jsx("span",{className:"x-dots","aria-hidden":"true"}),et.jsx("span",{className:"x-price",children:e.price})]}),e.desc&&et.jsx("p",{children:e.desc})]},e.name))})]},o.title))}),et.jsx("p",{className:"x-fine",children:"Preview menu · final items & prices from Flame N Burger"})]}),et.jsxs("section",{className:"x-combo","aria-label":"Make it a combo",children:[et.jsx("img",{src:Tp("totopo"),alt:"Golden fries",loading:"lazy"}),et.jsxs("div",{children:[et.jsx("p",{className:"x-script",children:"Go all in"}),et.jsxs("h2",{className:"x-h",children:["Make it a combo",et.jsx("span",{children:"."})]}),et.jsx("p",{className:"x-lead",children:"Add golden fries and a drink to any burger."}),et.jsx("p",{className:"x-big",children:"+$4.50"}),et.jsx(Nl,{href:Iu,children:"Call to order"})]})]}),et.jsxs("section",{className:"x-sec x-why","aria-labelledby":"x-why-h",children:[et.jsx("p",{className:"x-script",children:"Why Flame N Burger"}),et.jsxs("h2",{id:"x-why-h",className:"x-h",children:["Real fire",et.jsx("span",{children:"."})," Real flavor",et.jsx("span",{children:"."})]}),et.jsxs("div",{className:"x-cards",children:[et.jsxs("div",{children:[et.jsx("b",{children:"🔥"}),et.jsx("h3",{children:"Charbroiled"}),et.jsx("p",{children:"Every patty hits the open flame for that smoky, grilled taste."})]}),et.jsxs("div",{children:[et.jsx("b",{children:"🍔"}),et.jsx("h3",{children:"Made to order"}),et.jsx("p",{children:"Nothing sits under a lamp. Your burger is built when you order it."})]}),et.jsxs("div",{children:[et.jsx("b",{children:"📞"}),et.jsx("h3",{children:"Call ahead"}),et.jsx("p",{children:"Call your order in and pick it up hot. No waiting around."})]})]})]}),et.jsxs("section",{className:"x-sec x-visit",id:"visit","aria-labelledby":"x-visit-h",children:[et.jsxs("div",{className:"x-visit-info",children:[et.jsx("p",{className:"x-script",children:"Come hungry"}),et.jsxs("h2",{id:"x-visit-h",className:"x-h",children:["Visit us",et.jsx("span",{children:"."})]}),et.jsxs("dl",{children:[et.jsx("dt",{children:"Address"}),et.jsxs("dd",{children:["542 Richgrove Dr",et.jsx("br",{}),"Richgrove, CA 93261"]}),et.jsx("dt",{children:"Phone"}),et.jsx("dd",{children:et.jsx("a",{href:Iu,children:"(661) 370-0333"})}),et.jsx("dt",{children:"Hours"}),et.jsx("dd",{children:"Call for today's hours"}),et.jsx("dt",{children:"Order"}),et.jsx("dd",{children:"Dine-in or takeout · call ahead to skip the wait"})]}),et.jsxs("div",{className:"x-btns",children:[et.jsx(Nl,{href:Iu,children:"Call now"}),et.jsx(Nl,{href:YR,ghost:!0,children:"Get directions"})]})]}),et.jsx("div",{className:"x-map",children:et.jsx("iframe",{title:"Map to Flame N Burger",src:WR,loading:"lazy",referrerPolicy:"no-referrer-when-downgrade"})})]}),et.jsxs("section",{className:"x-follow","aria-label":"Follow us",children:[et.jsx("img",{src:Tp("taco-hero"),alt:"Cheeseburger with melted cheese",loading:"lazy"}),et.jsxs("div",{children:[et.jsxs("h2",{className:"x-h",children:["Follow the flame",et.jsx("span",{children:"."})]}),et.jsx("p",{className:"x-lead",children:"New specials and fresh pics, straight from the grill."}),et.jsxs("div",{className:"x-btns",children:[et.jsx(Nl,{href:"https://www.instagram.com/flame_n_burgers_/",children:"Instagram"}),et.jsx(Nl,{href:"https://www.facebook.com/p/FLAME-N-Burger-INC-100088989447439/",ghost:!0,children:"Facebook"})]})]})]}),et.jsxs("footer",{className:"x-foot",children:[et.jsx("p",{className:"x-foot-brand",children:"Flame N Burger"}),et.jsxs("p",{children:["542 Richgrove Dr, Richgrove, CA 93261 · ",et.jsx("a",{href:Iu,children:"(661) 370-0333"})]}),et.jsxs("p",{children:["© ",new Date().getFullYear()," Flame N Burger. All rights reserved."]})]})]})}function KR({bag:o}){const e=Fe.useRef(null),i=Fe.useRef(null);return Fe.useEffect(()=>{let s=null,l=null;return mr(()=>{const u=e.current;if(!u)return;const h=ie.bandTop>.95&&ie.bandBottom<.9;h!==s&&(s=h,u.classList.toggle("on-cream",h));const d=window.scrollY+window.innerHeight*.45,p=g=>{const v=document.getElementById(g);return v?v.getBoundingClientRect().top+window.scrollY:1/0},m=d>=p("visit")?"visit":d>=p("menu")?"menu":ie.s>.5?"grill":"";m!==l&&(l=m,u.querySelectorAll("[data-to]").forEach(g=>g.classList.toggle("active",g.dataset.to===m)))},10)},[]),Fe.useEffect(()=>{o&&i.current?.animate([{transform:"scale(1)"},{transform:"scale(1.500,.7)"},{transform:"scale(.85,1.250)"},{transform:"scale(1)"}],{duration:520,easing:"ease-out"})},[o]),et.jsxs("header",{ref:e,className:"nav",children:[et.jsxs("a",{href:"#top",className:"brand",onClick:s=>{s.preventDefault(),rf(0)},children:[et.jsx("span",{id:"brand-drop",className:"brand-drop",children:et.jsx(Am,{})}),Ia.brand]}),et.jsx("nav",{"aria-label":"Main",className:"nav-links",children:Ia.nav.map(s=>et.jsx("button",{type:"button","data-to":s.to,onClick:()=>GR(s.to),children:s.label},s.label))}),et.jsx("button",{type:"button",className:"menu-m",onClick:()=>wm("menu"),children:"Menu"}),et.jsxs("a",{className:"bag",href:"tel:+16613700333","aria-label":"Call Flame N Burger, 661-370-0333",children:["Call now",et.jsx("span",{ref:i,className:"bag-n","aria-hidden":"true",children:o>0?o:"☎"})]})]})}const Mo=[0,1.05,3.1,Jn];function QR(){const o=Fe.useRef(null),e=Fe.useRef(null);return Fe.useEffect(()=>{let i=null,s=0;return mr(()=>{if(!o.current||!e.current)return;const l=ie.s;let u=0;for(;u<Mo.length-2&&l>=Mo[u+1];)u++;const h=mn((u+(l-Mo[u])/(Mo[u+1]-Mo[u]))/(Mo.length-1)),d=mn((h-s)*60,-1,1);s=h,e.current.style.transform=`translate(-50%,-70%) translateY(${(h*o.current.clientHeight).toFixed(1)}px) scale(${(1-Math.abs(d)*.25).toFixed(3)},${(1+Math.abs(d)*.7).toFixed(3)})`;const p=ie.bandTop>.05&&ie.bandBottom<0;p!==i&&(i=p,o.current.classList.toggle("on-cream",p))},10)},[]),et.jsxs("div",{ref:o,className:"rail",children:[Ia.chapters.map((i,s)=>et.jsx("button",{type:"button",style:{top:`${s/(Ia.chapters.length-1)*100}%`},onClick:()=>rf(s),children:et.jsx("span",{children:i})},i)),et.jsx("span",{ref:e,className:"rail-drop",children:et.jsx(Am,{})})]})}function JR(){const o=JM(),[e,i]=Fe.useState(0);return Fe.useEffect(()=>QM(o),[o]),et.jsxs(et.Fragment,{children:[et.jsx(HR,{reduced:o}),et.jsx(KR,{bag:e}),et.jsx(QR,{}),et.jsx("main",{style:{height:`${(Gl+1)*100}svh`},children:et.jsx(kR,{onOrder:()=>{i(s=>s+1),setTimeout(()=>window.location.href="tel:+16613700333",900)}})}),et.jsx(ZR,{}),et.jsx(qR,{})]})}"scrollRestoration"in history&&(history.scrollRestoration="manual");BM.createRoot(document.getElementById("root")).render(et.jsx(Fe.StrictMode,{children:et.jsx(JR,{})}));
