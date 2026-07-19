(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function n(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(r){if(r.ep)return;r.ep=!0;const o=n(r);fetch(r.href,o)}})();var jm={exports:{}},$l={},Gm={exports:{}},qe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ks=Symbol.for("react.element"),Qx=Symbol.for("react.portal"),Zx=Symbol.for("react.fragment"),Jx=Symbol.for("react.strict_mode"),ev=Symbol.for("react.profiler"),tv=Symbol.for("react.provider"),nv=Symbol.for("react.context"),iv=Symbol.for("react.forward_ref"),rv=Symbol.for("react.suspense"),ov=Symbol.for("react.memo"),sv=Symbol.for("react.lazy"),Pp=Symbol.iterator;function av(t){return t===null||typeof t!="object"?null:(t=Pp&&t[Pp]||t["@@iterator"],typeof t=="function"?t:null)}var Wm={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},qm=Object.assign,$m={};function Yo(t,e,n){this.props=t,this.context=e,this.refs=$m,this.updater=n||Wm}Yo.prototype.isReactComponent={};Yo.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Yo.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Xm(){}Xm.prototype=Yo.prototype;function df(t,e,n){this.props=t,this.context=e,this.refs=$m,this.updater=n||Wm}var ff=df.prototype=new Xm;ff.constructor=df;qm(ff,Yo.prototype);ff.isPureReactComponent=!0;var Ip=Array.isArray,Ym=Object.prototype.hasOwnProperty,pf={current:null},Km={key:!0,ref:!0,__self:!0,__source:!0};function Qm(t,e,n){var i,r={},o=null,s=null;if(e!=null)for(i in e.ref!==void 0&&(s=e.ref),e.key!==void 0&&(o=""+e.key),e)Ym.call(e,i)&&!Km.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),d=0;d<a;d++)l[d]=arguments[d+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Ks,type:t,key:o,ref:s,props:r,_owner:pf.current}}function lv(t,e){return{$$typeof:Ks,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function hf(t){return typeof t=="object"&&t!==null&&t.$$typeof===Ks}function cv(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Dp=/\/+/g;function xc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?cv(""+t.key):e.toString(36)}function Za(t,e,n,i,r){var o=typeof t;(o==="undefined"||o==="boolean")&&(t=null);var s=!1;if(t===null)s=!0;else switch(o){case"string":case"number":s=!0;break;case"object":switch(t.$$typeof){case Ks:case Qx:s=!0}}if(s)return s=t,r=r(s),t=i===""?"."+xc(s,0):i,Ip(r)?(n="",t!=null&&(n=t.replace(Dp,"$&/")+"/"),Za(r,e,n,"",function(d){return d})):r!=null&&(hf(r)&&(r=lv(r,n+(!r.key||s&&s.key===r.key?"":(""+r.key).replace(Dp,"$&/")+"/")+t)),e.push(r)),1;if(s=0,i=i===""?".":i+":",Ip(t))for(var a=0;a<t.length;a++){o=t[a];var l=i+xc(o,a);s+=Za(o,e,n,l,r)}else if(l=av(t),typeof l=="function")for(t=l.call(t),a=0;!(o=t.next()).done;)o=o.value,l=i+xc(o,a++),s+=Za(o,e,n,l,r);else if(o==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return s}function ua(t,e,n){if(t==null)return t;var i=[],r=0;return Za(t,i,"","",function(o){return e.call(n,o,r++)}),i}function uv(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var sn={current:null},Ja={transition:null},dv={ReactCurrentDispatcher:sn,ReactCurrentBatchConfig:Ja,ReactCurrentOwner:pf};function Zm(){throw Error("act(...) is not supported in production builds of React.")}qe.Children={map:ua,forEach:function(t,e,n){ua(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return ua(t,function(){e++}),e},toArray:function(t){return ua(t,function(e){return e})||[]},only:function(t){if(!hf(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};qe.Component=Yo;qe.Fragment=Zx;qe.Profiler=ev;qe.PureComponent=df;qe.StrictMode=Jx;qe.Suspense=rv;qe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=dv;qe.act=Zm;qe.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=qm({},t.props),r=t.key,o=t.ref,s=t._owner;if(e!=null){if(e.ref!==void 0&&(o=e.ref,s=pf.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)Ym.call(e,l)&&!Km.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var d=0;d<l;d++)a[d]=arguments[d+2];i.children=a}return{$$typeof:Ks,type:t.type,key:r,ref:o,props:i,_owner:s}};qe.createContext=function(t){return t={$$typeof:nv,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:tv,_context:t},t.Consumer=t};qe.createElement=Qm;qe.createFactory=function(t){var e=Qm.bind(null,t);return e.type=t,e};qe.createRef=function(){return{current:null}};qe.forwardRef=function(t){return{$$typeof:iv,render:t}};qe.isValidElement=hf;qe.lazy=function(t){return{$$typeof:sv,_payload:{_status:-1,_result:t},_init:uv}};qe.memo=function(t,e){return{$$typeof:ov,type:t,compare:e===void 0?null:e}};qe.startTransition=function(t){var e=Ja.transition;Ja.transition={};try{t()}finally{Ja.transition=e}};qe.unstable_act=Zm;qe.useCallback=function(t,e){return sn.current.useCallback(t,e)};qe.useContext=function(t){return sn.current.useContext(t)};qe.useDebugValue=function(){};qe.useDeferredValue=function(t){return sn.current.useDeferredValue(t)};qe.useEffect=function(t,e){return sn.current.useEffect(t,e)};qe.useId=function(){return sn.current.useId()};qe.useImperativeHandle=function(t,e,n){return sn.current.useImperativeHandle(t,e,n)};qe.useInsertionEffect=function(t,e){return sn.current.useInsertionEffect(t,e)};qe.useLayoutEffect=function(t,e){return sn.current.useLayoutEffect(t,e)};qe.useMemo=function(t,e){return sn.current.useMemo(t,e)};qe.useReducer=function(t,e,n){return sn.current.useReducer(t,e,n)};qe.useRef=function(t){return sn.current.useRef(t)};qe.useState=function(t){return sn.current.useState(t)};qe.useSyncExternalStore=function(t,e,n){return sn.current.useSyncExternalStore(t,e,n)};qe.useTransition=function(){return sn.current.useTransition()};qe.version="18.3.1";Gm.exports=qe;var he=Gm.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fv=he,pv=Symbol.for("react.element"),hv=Symbol.for("react.fragment"),mv=Object.prototype.hasOwnProperty,gv=fv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,xv={key:!0,ref:!0,__self:!0,__source:!0};function Jm(t,e,n){var i,r={},o=null,s=null;n!==void 0&&(o=""+n),e.key!==void 0&&(o=""+e.key),e.ref!==void 0&&(s=e.ref);for(i in e)mv.call(e,i)&&!xv.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:pv,type:t,key:o,ref:s,props:r,_owner:gv.current}}$l.Fragment=hv;$l.jsx=Jm;$l.jsxs=Jm;jm.exports=$l;var u=jm.exports,eg={exports:{}},bn={},tg={exports:{}},ng={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(D,z){var K=D.length;D.push(z);e:for(;0<K;){var oe=K-1>>>1,ue=D[oe];if(0<r(ue,z))D[oe]=z,D[K]=ue,K=oe;else break e}}function n(D){return D.length===0?null:D[0]}function i(D){if(D.length===0)return null;var z=D[0],K=D.pop();if(K!==z){D[0]=K;e:for(var oe=0,ue=D.length,Pe=ue>>>1;oe<Pe;){var Ie=2*(oe+1)-1,Le=D[Ie],Q=Ie+1,pe=D[Q];if(0>r(Le,K))Q<ue&&0>r(pe,Le)?(D[oe]=pe,D[Q]=K,oe=Q):(D[oe]=Le,D[Ie]=K,oe=Ie);else if(Q<ue&&0>r(pe,K))D[oe]=pe,D[Q]=K,oe=Q;else break e}}return z}function r(D,z){var K=D.sortIndex-z.sortIndex;return K!==0?K:D.id-z.id}if(typeof performance=="object"&&typeof performance.now=="function"){var o=performance;t.unstable_now=function(){return o.now()}}else{var s=Date,a=s.now();t.unstable_now=function(){return s.now()-a}}var l=[],d=[],f=1,m=null,p=3,g=!1,v=!1,y=!1,x=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,_=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function S(D){for(var z=n(d);z!==null;){if(z.callback===null)i(d);else if(z.startTime<=D)i(d),z.sortIndex=z.expirationTime,e(l,z);else break;z=n(d)}}function M(D){if(y=!1,S(D),!v)if(n(l)!==null)v=!0,B(w);else{var z=n(d);z!==null&&k(M,z.startTime-D)}}function w(D,z){v=!1,y&&(y=!1,h(E),E=-1),g=!0;var K=p;try{for(S(z),m=n(l);m!==null&&(!(m.expirationTime>z)||D&&!L());){var oe=m.callback;if(typeof oe=="function"){m.callback=null,p=m.priorityLevel;var ue=oe(m.expirationTime<=z);z=t.unstable_now(),typeof ue=="function"?m.callback=ue:m===n(l)&&i(l),S(z)}else i(l);m=n(l)}if(m!==null)var Pe=!0;else{var Ie=n(d);Ie!==null&&k(M,Ie.startTime-z),Pe=!1}return Pe}finally{m=null,p=K,g=!1}}var A=!1,R=null,E=-1,P=5,N=-1;function L(){return!(t.unstable_now()-N<P)}function V(){if(R!==null){var D=t.unstable_now();N=D;var z=!0;try{z=R(!0,D)}finally{z?Y():(A=!1,R=null)}}else A=!1}var Y;if(typeof _=="function")Y=function(){_(V)};else if(typeof MessageChannel<"u"){var Z=new MessageChannel,I=Z.port2;Z.port1.onmessage=V,Y=function(){I.postMessage(null)}}else Y=function(){x(V,0)};function B(D){R=D,A||(A=!0,Y())}function k(D,z){E=x(function(){D(t.unstable_now())},z)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(D){D.callback=null},t.unstable_continueExecution=function(){v||g||(v=!0,B(w))},t.unstable_forceFrameRate=function(D){0>D||125<D?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<D?Math.floor(1e3/D):5},t.unstable_getCurrentPriorityLevel=function(){return p},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(D){switch(p){case 1:case 2:case 3:var z=3;break;default:z=p}var K=p;p=z;try{return D()}finally{p=K}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(D,z){switch(D){case 1:case 2:case 3:case 4:case 5:break;default:D=3}var K=p;p=D;try{return z()}finally{p=K}},t.unstable_scheduleCallback=function(D,z,K){var oe=t.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?oe+K:oe):K=oe,D){case 1:var ue=-1;break;case 2:ue=250;break;case 5:ue=1073741823;break;case 4:ue=1e4;break;default:ue=5e3}return ue=K+ue,D={id:f++,callback:z,priorityLevel:D,startTime:K,expirationTime:ue,sortIndex:-1},K>oe?(D.sortIndex=K,e(d,D),n(l)===null&&D===n(d)&&(y?(h(E),E=-1):y=!0,k(M,K-oe))):(D.sortIndex=ue,e(l,D),v||g||(v=!0,B(w))),D},t.unstable_shouldYield=L,t.unstable_wrapCallback=function(D){var z=p;return function(){var K=p;p=z;try{return D.apply(this,arguments)}finally{p=K}}}})(ng);tg.exports=ng;var vv=tg.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _v=he,En=vv;function se(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var ig=new Set,Is={};function $r(t,e){ko(t,e),ko(t+"Capture",e)}function ko(t,e){for(Is[t]=e,t=0;t<e.length;t++)ig.add(e[t])}var Ni=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Eu=Object.prototype.hasOwnProperty,yv=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Lp={},Np={};function Sv(t){return Eu.call(Np,t)?!0:Eu.call(Lp,t)?!1:yv.test(t)?Np[t]=!0:(Lp[t]=!0,!1)}function Mv(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Ev(t,e,n,i){if(e===null||typeof e>"u"||Mv(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function an(t,e,n,i,r,o,s){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=o,this.removeEmptyString=s}var Wt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Wt[t]=new an(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Wt[e]=new an(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Wt[t]=new an(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Wt[t]=new an(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Wt[t]=new an(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Wt[t]=new an(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Wt[t]=new an(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Wt[t]=new an(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Wt[t]=new an(t,5,!1,t.toLowerCase(),null,!1,!1)});var mf=/[\-:]([a-z])/g;function gf(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(mf,gf);Wt[e]=new an(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(mf,gf);Wt[e]=new an(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(mf,gf);Wt[e]=new an(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Wt[t]=new an(t,1,!1,t.toLowerCase(),null,!1,!1)});Wt.xlinkHref=new an("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Wt[t]=new an(t,1,!1,t.toLowerCase(),null,!0,!0)});function xf(t,e,n,i){var r=Wt.hasOwnProperty(e)?Wt[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Ev(e,n,r,i)&&(n=null),i||r===null?Sv(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Hi=_v.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,da=Symbol.for("react.element"),xo=Symbol.for("react.portal"),vo=Symbol.for("react.fragment"),vf=Symbol.for("react.strict_mode"),bu=Symbol.for("react.profiler"),rg=Symbol.for("react.provider"),og=Symbol.for("react.context"),_f=Symbol.for("react.forward_ref"),Tu=Symbol.for("react.suspense"),Au=Symbol.for("react.suspense_list"),yf=Symbol.for("react.memo"),Ji=Symbol.for("react.lazy"),sg=Symbol.for("react.offscreen"),Up=Symbol.iterator;function es(t){return t===null||typeof t!="object"?null:(t=Up&&t[Up]||t["@@iterator"],typeof t=="function"?t:null)}var Mt=Object.assign,vc;function ms(t){if(vc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);vc=e&&e[1]||""}return`
`+vc+t}var _c=!1;function yc(t,e){if(!t||_c)return"";_c=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(d){var i=d}Reflect.construct(t,[],e)}else{try{e.call()}catch(d){i=d}t.call(e.prototype)}else{try{throw Error()}catch(d){i=d}t()}}catch(d){if(d&&i&&typeof d.stack=="string"){for(var r=d.stack.split(`
`),o=i.stack.split(`
`),s=r.length-1,a=o.length-1;1<=s&&0<=a&&r[s]!==o[a];)a--;for(;1<=s&&0<=a;s--,a--)if(r[s]!==o[a]){if(s!==1||a!==1)do if(s--,a--,0>a||r[s]!==o[a]){var l=`
`+r[s].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=s&&0<=a);break}}}finally{_c=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?ms(t):""}function bv(t){switch(t.tag){case 5:return ms(t.type);case 16:return ms("Lazy");case 13:return ms("Suspense");case 19:return ms("SuspenseList");case 0:case 2:case 15:return t=yc(t.type,!1),t;case 11:return t=yc(t.type.render,!1),t;case 1:return t=yc(t.type,!0),t;default:return""}}function wu(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case vo:return"Fragment";case xo:return"Portal";case bu:return"Profiler";case vf:return"StrictMode";case Tu:return"Suspense";case Au:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case og:return(t.displayName||"Context")+".Consumer";case rg:return(t._context.displayName||"Context")+".Provider";case _f:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case yf:return e=t.displayName||null,e!==null?e:wu(t.type)||"Memo";case Ji:e=t._payload,t=t._init;try{return wu(t(e))}catch{}}return null}function Tv(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return wu(e);case 8:return e===vf?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function mr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function ag(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Av(t){var e=ag(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,o=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(s){i=""+s,o.call(this,s)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(s){i=""+s},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function fa(t){t._valueTracker||(t._valueTracker=Av(t))}function lg(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=ag(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function gl(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Cu(t,e){var n=e.checked;return Mt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Fp(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=mr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function cg(t,e){e=e.checked,e!=null&&xf(t,"checked",e,!1)}function Ru(t,e){cg(t,e);var n=mr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Pu(t,e.type,n):e.hasOwnProperty("defaultValue")&&Pu(t,e.type,mr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function kp(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Pu(t,e,n){(e!=="number"||gl(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var gs=Array.isArray;function Ro(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+mr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Iu(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(se(91));return Mt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Op(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(se(92));if(gs(n)){if(1<n.length)throw Error(se(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:mr(n)}}function ug(t,e){var n=mr(e.value),i=mr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function zp(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function dg(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Du(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?dg(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var pa,fg=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(pa=pa||document.createElement("div"),pa.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=pa.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Ds(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Ss={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},wv=["Webkit","ms","Moz","O"];Object.keys(Ss).forEach(function(t){wv.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Ss[e]=Ss[t]})});function pg(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Ss.hasOwnProperty(t)&&Ss[t]?(""+e).trim():e+"px"}function hg(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=pg(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var Cv=Mt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Lu(t,e){if(e){if(Cv[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(se(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(se(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(se(61))}if(e.style!=null&&typeof e.style!="object")throw Error(se(62))}}function Nu(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Uu=null;function Sf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Fu=null,Po=null,Io=null;function Bp(t){if(t=Js(t)){if(typeof Fu!="function")throw Error(se(280));var e=t.stateNode;e&&(e=Zl(e),Fu(t.stateNode,t.type,e))}}function mg(t){Po?Io?Io.push(t):Io=[t]:Po=t}function gg(){if(Po){var t=Po,e=Io;if(Io=Po=null,Bp(t),e)for(t=0;t<e.length;t++)Bp(e[t])}}function xg(t,e){return t(e)}function vg(){}var Sc=!1;function _g(t,e,n){if(Sc)return t(e,n);Sc=!0;try{return xg(t,e,n)}finally{Sc=!1,(Po!==null||Io!==null)&&(vg(),gg())}}function Ls(t,e){var n=t.stateNode;if(n===null)return null;var i=Zl(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(se(231,e,typeof n));return n}var ku=!1;if(Ni)try{var ts={};Object.defineProperty(ts,"passive",{get:function(){ku=!0}}),window.addEventListener("test",ts,ts),window.removeEventListener("test",ts,ts)}catch{ku=!1}function Rv(t,e,n,i,r,o,s,a,l){var d=Array.prototype.slice.call(arguments,3);try{e.apply(n,d)}catch(f){this.onError(f)}}var Ms=!1,xl=null,vl=!1,Ou=null,Pv={onError:function(t){Ms=!0,xl=t}};function Iv(t,e,n,i,r,o,s,a,l){Ms=!1,xl=null,Rv.apply(Pv,arguments)}function Dv(t,e,n,i,r,o,s,a,l){if(Iv.apply(this,arguments),Ms){if(Ms){var d=xl;Ms=!1,xl=null}else throw Error(se(198));vl||(vl=!0,Ou=d)}}function Xr(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function yg(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Hp(t){if(Xr(t)!==t)throw Error(se(188))}function Lv(t){var e=t.alternate;if(!e){if(e=Xr(t),e===null)throw Error(se(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var o=r.alternate;if(o===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===o.child){for(o=r.child;o;){if(o===n)return Hp(r),t;if(o===i)return Hp(r),e;o=o.sibling}throw Error(se(188))}if(n.return!==i.return)n=r,i=o;else{for(var s=!1,a=r.child;a;){if(a===n){s=!0,n=r,i=o;break}if(a===i){s=!0,i=r,n=o;break}a=a.sibling}if(!s){for(a=o.child;a;){if(a===n){s=!0,n=o,i=r;break}if(a===i){s=!0,i=o,n=r;break}a=a.sibling}if(!s)throw Error(se(189))}}if(n.alternate!==i)throw Error(se(190))}if(n.tag!==3)throw Error(se(188));return n.stateNode.current===n?t:e}function Sg(t){return t=Lv(t),t!==null?Mg(t):null}function Mg(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Mg(t);if(e!==null)return e;t=t.sibling}return null}var Eg=En.unstable_scheduleCallback,Vp=En.unstable_cancelCallback,Nv=En.unstable_shouldYield,Uv=En.unstable_requestPaint,Pt=En.unstable_now,Fv=En.unstable_getCurrentPriorityLevel,Mf=En.unstable_ImmediatePriority,bg=En.unstable_UserBlockingPriority,_l=En.unstable_NormalPriority,kv=En.unstable_LowPriority,Tg=En.unstable_IdlePriority,Xl=null,ci=null;function Ov(t){if(ci&&typeof ci.onCommitFiberRoot=="function")try{ci.onCommitFiberRoot(Xl,t,void 0,(t.current.flags&128)===128)}catch{}}var Xn=Math.clz32?Math.clz32:Hv,zv=Math.log,Bv=Math.LN2;function Hv(t){return t>>>=0,t===0?32:31-(zv(t)/Bv|0)|0}var ha=64,ma=4194304;function xs(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function yl(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,o=t.pingedLanes,s=n&268435455;if(s!==0){var a=s&~r;a!==0?i=xs(a):(o&=s,o!==0&&(i=xs(o)))}else s=n&~r,s!==0?i=xs(s):o!==0&&(i=xs(o));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,o=e&-e,r>=o||r===16&&(o&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Xn(e),r=1<<n,i|=t[n],e&=~r;return i}function Vv(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function jv(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,o=t.pendingLanes;0<o;){var s=31-Xn(o),a=1<<s,l=r[s];l===-1?(!(a&n)||a&i)&&(r[s]=Vv(a,e)):l<=e&&(t.expiredLanes|=a),o&=~a}}function zu(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Ag(){var t=ha;return ha<<=1,!(ha&4194240)&&(ha=64),t}function Mc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Qs(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Xn(e),t[e]=n}function Gv(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Xn(n),o=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~o}}function Ef(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Xn(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var ot=0;function wg(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Cg,bf,Rg,Pg,Ig,Bu=!1,ga=[],ar=null,lr=null,cr=null,Ns=new Map,Us=new Map,tr=[],Wv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function jp(t,e){switch(t){case"focusin":case"focusout":ar=null;break;case"dragenter":case"dragleave":lr=null;break;case"mouseover":case"mouseout":cr=null;break;case"pointerover":case"pointerout":Ns.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Us.delete(e.pointerId)}}function ns(t,e,n,i,r,o){return t===null||t.nativeEvent!==o?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:o,targetContainers:[r]},e!==null&&(e=Js(e),e!==null&&bf(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function qv(t,e,n,i,r){switch(e){case"focusin":return ar=ns(ar,t,e,n,i,r),!0;case"dragenter":return lr=ns(lr,t,e,n,i,r),!0;case"mouseover":return cr=ns(cr,t,e,n,i,r),!0;case"pointerover":var o=r.pointerId;return Ns.set(o,ns(Ns.get(o)||null,t,e,n,i,r)),!0;case"gotpointercapture":return o=r.pointerId,Us.set(o,ns(Us.get(o)||null,t,e,n,i,r)),!0}return!1}function Dg(t){var e=Ir(t.target);if(e!==null){var n=Xr(e);if(n!==null){if(e=n.tag,e===13){if(e=yg(n),e!==null){t.blockedOn=e,Ig(t.priority,function(){Rg(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function el(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Hu(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Uu=i,n.target.dispatchEvent(i),Uu=null}else return e=Js(n),e!==null&&bf(e),t.blockedOn=n,!1;e.shift()}return!0}function Gp(t,e,n){el(t)&&n.delete(e)}function $v(){Bu=!1,ar!==null&&el(ar)&&(ar=null),lr!==null&&el(lr)&&(lr=null),cr!==null&&el(cr)&&(cr=null),Ns.forEach(Gp),Us.forEach(Gp)}function is(t,e){t.blockedOn===e&&(t.blockedOn=null,Bu||(Bu=!0,En.unstable_scheduleCallback(En.unstable_NormalPriority,$v)))}function Fs(t){function e(r){return is(r,t)}if(0<ga.length){is(ga[0],t);for(var n=1;n<ga.length;n++){var i=ga[n];i.blockedOn===t&&(i.blockedOn=null)}}for(ar!==null&&is(ar,t),lr!==null&&is(lr,t),cr!==null&&is(cr,t),Ns.forEach(e),Us.forEach(e),n=0;n<tr.length;n++)i=tr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<tr.length&&(n=tr[0],n.blockedOn===null);)Dg(n),n.blockedOn===null&&tr.shift()}var Do=Hi.ReactCurrentBatchConfig,Sl=!0;function Xv(t,e,n,i){var r=ot,o=Do.transition;Do.transition=null;try{ot=1,Tf(t,e,n,i)}finally{ot=r,Do.transition=o}}function Yv(t,e,n,i){var r=ot,o=Do.transition;Do.transition=null;try{ot=4,Tf(t,e,n,i)}finally{ot=r,Do.transition=o}}function Tf(t,e,n,i){if(Sl){var r=Hu(t,e,n,i);if(r===null)Dc(t,e,i,Ml,n),jp(t,i);else if(qv(r,t,e,n,i))i.stopPropagation();else if(jp(t,i),e&4&&-1<Wv.indexOf(t)){for(;r!==null;){var o=Js(r);if(o!==null&&Cg(o),o=Hu(t,e,n,i),o===null&&Dc(t,e,i,Ml,n),o===r)break;r=o}r!==null&&i.stopPropagation()}else Dc(t,e,i,null,n)}}var Ml=null;function Hu(t,e,n,i){if(Ml=null,t=Sf(i),t=Ir(t),t!==null)if(e=Xr(t),e===null)t=null;else if(n=e.tag,n===13){if(t=yg(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Ml=t,null}function Lg(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Fv()){case Mf:return 1;case bg:return 4;case _l:case kv:return 16;case Tg:return 536870912;default:return 16}default:return 16}}var rr=null,Af=null,tl=null;function Ng(){if(tl)return tl;var t,e=Af,n=e.length,i,r="value"in rr?rr.value:rr.textContent,o=r.length;for(t=0;t<n&&e[t]===r[t];t++);var s=n-t;for(i=1;i<=s&&e[n-i]===r[o-i];i++);return tl=r.slice(t,1<i?1-i:void 0)}function nl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function xa(){return!0}function Wp(){return!1}function Tn(t){function e(n,i,r,o,s){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=o,this.target=s,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(o):o[a]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?xa:Wp,this.isPropagationStopped=Wp,this}return Mt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=xa)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=xa)},persist:function(){},isPersistent:xa}),e}var Ko={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},wf=Tn(Ko),Zs=Mt({},Ko,{view:0,detail:0}),Kv=Tn(Zs),Ec,bc,rs,Yl=Mt({},Zs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Cf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==rs&&(rs&&t.type==="mousemove"?(Ec=t.screenX-rs.screenX,bc=t.screenY-rs.screenY):bc=Ec=0,rs=t),Ec)},movementY:function(t){return"movementY"in t?t.movementY:bc}}),qp=Tn(Yl),Qv=Mt({},Yl,{dataTransfer:0}),Zv=Tn(Qv),Jv=Mt({},Zs,{relatedTarget:0}),Tc=Tn(Jv),e_=Mt({},Ko,{animationName:0,elapsedTime:0,pseudoElement:0}),t_=Tn(e_),n_=Mt({},Ko,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),i_=Tn(n_),r_=Mt({},Ko,{data:0}),$p=Tn(r_),o_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},s_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},a_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function l_(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=a_[t])?!!e[t]:!1}function Cf(){return l_}var c_=Mt({},Zs,{key:function(t){if(t.key){var e=o_[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=nl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?s_[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Cf,charCode:function(t){return t.type==="keypress"?nl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?nl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),u_=Tn(c_),d_=Mt({},Yl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Xp=Tn(d_),f_=Mt({},Zs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Cf}),p_=Tn(f_),h_=Mt({},Ko,{propertyName:0,elapsedTime:0,pseudoElement:0}),m_=Tn(h_),g_=Mt({},Yl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),x_=Tn(g_),v_=[9,13,27,32],Rf=Ni&&"CompositionEvent"in window,Es=null;Ni&&"documentMode"in document&&(Es=document.documentMode);var __=Ni&&"TextEvent"in window&&!Es,Ug=Ni&&(!Rf||Es&&8<Es&&11>=Es),Yp=" ",Kp=!1;function Fg(t,e){switch(t){case"keyup":return v_.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function kg(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var _o=!1;function y_(t,e){switch(t){case"compositionend":return kg(e);case"keypress":return e.which!==32?null:(Kp=!0,Yp);case"textInput":return t=e.data,t===Yp&&Kp?null:t;default:return null}}function S_(t,e){if(_o)return t==="compositionend"||!Rf&&Fg(t,e)?(t=Ng(),tl=Af=rr=null,_o=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Ug&&e.locale!=="ko"?null:e.data;default:return null}}var M_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Qp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!M_[t.type]:e==="textarea"}function Og(t,e,n,i){mg(i),e=El(e,"onChange"),0<e.length&&(n=new wf("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var bs=null,ks=null;function E_(t){Yg(t,0)}function Kl(t){var e=Mo(t);if(lg(e))return t}function b_(t,e){if(t==="change")return e}var zg=!1;if(Ni){var Ac;if(Ni){var wc="oninput"in document;if(!wc){var Zp=document.createElement("div");Zp.setAttribute("oninput","return;"),wc=typeof Zp.oninput=="function"}Ac=wc}else Ac=!1;zg=Ac&&(!document.documentMode||9<document.documentMode)}function Jp(){bs&&(bs.detachEvent("onpropertychange",Bg),ks=bs=null)}function Bg(t){if(t.propertyName==="value"&&Kl(ks)){var e=[];Og(e,ks,t,Sf(t)),_g(E_,e)}}function T_(t,e,n){t==="focusin"?(Jp(),bs=e,ks=n,bs.attachEvent("onpropertychange",Bg)):t==="focusout"&&Jp()}function A_(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Kl(ks)}function w_(t,e){if(t==="click")return Kl(e)}function C_(t,e){if(t==="input"||t==="change")return Kl(e)}function R_(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Kn=typeof Object.is=="function"?Object.is:R_;function Os(t,e){if(Kn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Eu.call(e,r)||!Kn(t[r],e[r]))return!1}return!0}function eh(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function th(t,e){var n=eh(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=eh(n)}}function Hg(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Hg(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Vg(){for(var t=window,e=gl();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=gl(t.document)}return e}function Pf(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function P_(t){var e=Vg(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Hg(n.ownerDocument.documentElement,n)){if(i!==null&&Pf(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,o=Math.min(i.start,r);i=i.end===void 0?o:Math.min(i.end,r),!t.extend&&o>i&&(r=i,i=o,o=r),r=th(n,o);var s=th(n,i);r&&s&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==s.node||t.focusOffset!==s.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),o>i?(t.addRange(e),t.extend(s.node,s.offset)):(e.setEnd(s.node,s.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var I_=Ni&&"documentMode"in document&&11>=document.documentMode,yo=null,Vu=null,Ts=null,ju=!1;function nh(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ju||yo==null||yo!==gl(i)||(i=yo,"selectionStart"in i&&Pf(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ts&&Os(Ts,i)||(Ts=i,i=El(Vu,"onSelect"),0<i.length&&(e=new wf("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=yo)))}function va(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var So={animationend:va("Animation","AnimationEnd"),animationiteration:va("Animation","AnimationIteration"),animationstart:va("Animation","AnimationStart"),transitionend:va("Transition","TransitionEnd")},Cc={},jg={};Ni&&(jg=document.createElement("div").style,"AnimationEvent"in window||(delete So.animationend.animation,delete So.animationiteration.animation,delete So.animationstart.animation),"TransitionEvent"in window||delete So.transitionend.transition);function Ql(t){if(Cc[t])return Cc[t];if(!So[t])return t;var e=So[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in jg)return Cc[t]=e[n];return t}var Gg=Ql("animationend"),Wg=Ql("animationiteration"),qg=Ql("animationstart"),$g=Ql("transitionend"),Xg=new Map,ih="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function vr(t,e){Xg.set(t,e),$r(e,[t])}for(var Rc=0;Rc<ih.length;Rc++){var Pc=ih[Rc],D_=Pc.toLowerCase(),L_=Pc[0].toUpperCase()+Pc.slice(1);vr(D_,"on"+L_)}vr(Gg,"onAnimationEnd");vr(Wg,"onAnimationIteration");vr(qg,"onAnimationStart");vr("dblclick","onDoubleClick");vr("focusin","onFocus");vr("focusout","onBlur");vr($g,"onTransitionEnd");ko("onMouseEnter",["mouseout","mouseover"]);ko("onMouseLeave",["mouseout","mouseover"]);ko("onPointerEnter",["pointerout","pointerover"]);ko("onPointerLeave",["pointerout","pointerover"]);$r("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));$r("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));$r("onBeforeInput",["compositionend","keypress","textInput","paste"]);$r("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));$r("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));$r("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var vs="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),N_=new Set("cancel close invalid load scroll toggle".split(" ").concat(vs));function rh(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,Dv(i,e,void 0,t),t.currentTarget=null}function Yg(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var o=void 0;if(e)for(var s=i.length-1;0<=s;s--){var a=i[s],l=a.instance,d=a.currentTarget;if(a=a.listener,l!==o&&r.isPropagationStopped())break e;rh(r,a,d),o=l}else for(s=0;s<i.length;s++){if(a=i[s],l=a.instance,d=a.currentTarget,a=a.listener,l!==o&&r.isPropagationStopped())break e;rh(r,a,d),o=l}}}if(vl)throw t=Ou,vl=!1,Ou=null,t}function xt(t,e){var n=e[Xu];n===void 0&&(n=e[Xu]=new Set);var i=t+"__bubble";n.has(i)||(Kg(e,t,2,!1),n.add(i))}function Ic(t,e,n){var i=0;e&&(i|=4),Kg(n,t,i,e)}var _a="_reactListening"+Math.random().toString(36).slice(2);function zs(t){if(!t[_a]){t[_a]=!0,ig.forEach(function(n){n!=="selectionchange"&&(N_.has(n)||Ic(n,!1,t),Ic(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[_a]||(e[_a]=!0,Ic("selectionchange",!1,e))}}function Kg(t,e,n,i){switch(Lg(e)){case 1:var r=Xv;break;case 4:r=Yv;break;default:r=Tf}n=r.bind(null,e,n,t),r=void 0,!ku||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Dc(t,e,n,i,r){var o=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var s=i.tag;if(s===3||s===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(s===4)for(s=i.return;s!==null;){var l=s.tag;if((l===3||l===4)&&(l=s.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;s=s.return}for(;a!==null;){if(s=Ir(a),s===null)return;if(l=s.tag,l===5||l===6){i=o=s;continue e}a=a.parentNode}}i=i.return}_g(function(){var d=o,f=Sf(n),m=[];e:{var p=Xg.get(t);if(p!==void 0){var g=wf,v=t;switch(t){case"keypress":if(nl(n)===0)break e;case"keydown":case"keyup":g=u_;break;case"focusin":v="focus",g=Tc;break;case"focusout":v="blur",g=Tc;break;case"beforeblur":case"afterblur":g=Tc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=qp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=Zv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=p_;break;case Gg:case Wg:case qg:g=t_;break;case $g:g=m_;break;case"scroll":g=Kv;break;case"wheel":g=x_;break;case"copy":case"cut":case"paste":g=i_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=Xp}var y=(e&4)!==0,x=!y&&t==="scroll",h=y?p!==null?p+"Capture":null:p;y=[];for(var _=d,S;_!==null;){S=_;var M=S.stateNode;if(S.tag===5&&M!==null&&(S=M,h!==null&&(M=Ls(_,h),M!=null&&y.push(Bs(_,M,S)))),x)break;_=_.return}0<y.length&&(p=new g(p,v,null,n,f),m.push({event:p,listeners:y}))}}if(!(e&7)){e:{if(p=t==="mouseover"||t==="pointerover",g=t==="mouseout"||t==="pointerout",p&&n!==Uu&&(v=n.relatedTarget||n.fromElement)&&(Ir(v)||v[Ui]))break e;if((g||p)&&(p=f.window===f?f:(p=f.ownerDocument)?p.defaultView||p.parentWindow:window,g?(v=n.relatedTarget||n.toElement,g=d,v=v?Ir(v):null,v!==null&&(x=Xr(v),v!==x||v.tag!==5&&v.tag!==6)&&(v=null)):(g=null,v=d),g!==v)){if(y=qp,M="onMouseLeave",h="onMouseEnter",_="mouse",(t==="pointerout"||t==="pointerover")&&(y=Xp,M="onPointerLeave",h="onPointerEnter",_="pointer"),x=g==null?p:Mo(g),S=v==null?p:Mo(v),p=new y(M,_+"leave",g,n,f),p.target=x,p.relatedTarget=S,M=null,Ir(f)===d&&(y=new y(h,_+"enter",v,n,f),y.target=S,y.relatedTarget=x,M=y),x=M,g&&v)t:{for(y=g,h=v,_=0,S=y;S;S=Zr(S))_++;for(S=0,M=h;M;M=Zr(M))S++;for(;0<_-S;)y=Zr(y),_--;for(;0<S-_;)h=Zr(h),S--;for(;_--;){if(y===h||h!==null&&y===h.alternate)break t;y=Zr(y),h=Zr(h)}y=null}else y=null;g!==null&&oh(m,p,g,y,!1),v!==null&&x!==null&&oh(m,x,v,y,!0)}}e:{if(p=d?Mo(d):window,g=p.nodeName&&p.nodeName.toLowerCase(),g==="select"||g==="input"&&p.type==="file")var w=b_;else if(Qp(p))if(zg)w=C_;else{w=A_;var A=T_}else(g=p.nodeName)&&g.toLowerCase()==="input"&&(p.type==="checkbox"||p.type==="radio")&&(w=w_);if(w&&(w=w(t,d))){Og(m,w,n,f);break e}A&&A(t,p,d),t==="focusout"&&(A=p._wrapperState)&&A.controlled&&p.type==="number"&&Pu(p,"number",p.value)}switch(A=d?Mo(d):window,t){case"focusin":(Qp(A)||A.contentEditable==="true")&&(yo=A,Vu=d,Ts=null);break;case"focusout":Ts=Vu=yo=null;break;case"mousedown":ju=!0;break;case"contextmenu":case"mouseup":case"dragend":ju=!1,nh(m,n,f);break;case"selectionchange":if(I_)break;case"keydown":case"keyup":nh(m,n,f)}var R;if(Rf)e:{switch(t){case"compositionstart":var E="onCompositionStart";break e;case"compositionend":E="onCompositionEnd";break e;case"compositionupdate":E="onCompositionUpdate";break e}E=void 0}else _o?Fg(t,n)&&(E="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(E="onCompositionStart");E&&(Ug&&n.locale!=="ko"&&(_o||E!=="onCompositionStart"?E==="onCompositionEnd"&&_o&&(R=Ng()):(rr=f,Af="value"in rr?rr.value:rr.textContent,_o=!0)),A=El(d,E),0<A.length&&(E=new $p(E,t,null,n,f),m.push({event:E,listeners:A}),R?E.data=R:(R=kg(n),R!==null&&(E.data=R)))),(R=__?y_(t,n):S_(t,n))&&(d=El(d,"onBeforeInput"),0<d.length&&(f=new $p("onBeforeInput","beforeinput",null,n,f),m.push({event:f,listeners:d}),f.data=R))}Yg(m,e)})}function Bs(t,e,n){return{instance:t,listener:e,currentTarget:n}}function El(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,o=r.stateNode;r.tag===5&&o!==null&&(r=o,o=Ls(t,n),o!=null&&i.unshift(Bs(t,o,r)),o=Ls(t,e),o!=null&&i.push(Bs(t,o,r))),t=t.return}return i}function Zr(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function oh(t,e,n,i,r){for(var o=e._reactName,s=[];n!==null&&n!==i;){var a=n,l=a.alternate,d=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&d!==null&&(a=d,r?(l=Ls(n,o),l!=null&&s.unshift(Bs(n,l,a))):r||(l=Ls(n,o),l!=null&&s.push(Bs(n,l,a)))),n=n.return}s.length!==0&&t.push({event:e,listeners:s})}var U_=/\r\n?/g,F_=/\u0000|\uFFFD/g;function sh(t){return(typeof t=="string"?t:""+t).replace(U_,`
`).replace(F_,"")}function ya(t,e,n){if(e=sh(e),sh(t)!==e&&n)throw Error(se(425))}function bl(){}var Gu=null,Wu=null;function qu(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var $u=typeof setTimeout=="function"?setTimeout:void 0,k_=typeof clearTimeout=="function"?clearTimeout:void 0,ah=typeof Promise=="function"?Promise:void 0,O_=typeof queueMicrotask=="function"?queueMicrotask:typeof ah<"u"?function(t){return ah.resolve(null).then(t).catch(z_)}:$u;function z_(t){setTimeout(function(){throw t})}function Lc(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Fs(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Fs(e)}function ur(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function lh(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Qo=Math.random().toString(36).slice(2),oi="__reactFiber$"+Qo,Hs="__reactProps$"+Qo,Ui="__reactContainer$"+Qo,Xu="__reactEvents$"+Qo,B_="__reactListeners$"+Qo,H_="__reactHandles$"+Qo;function Ir(t){var e=t[oi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Ui]||n[oi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=lh(t);t!==null;){if(n=t[oi])return n;t=lh(t)}return e}t=n,n=t.parentNode}return null}function Js(t){return t=t[oi]||t[Ui],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Mo(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(se(33))}function Zl(t){return t[Hs]||null}var Yu=[],Eo=-1;function _r(t){return{current:t}}function vt(t){0>Eo||(t.current=Yu[Eo],Yu[Eo]=null,Eo--)}function mt(t,e){Eo++,Yu[Eo]=t.current,t.current=e}var gr={},Jt=_r(gr),dn=_r(!1),Or=gr;function Oo(t,e){var n=t.type.contextTypes;if(!n)return gr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},o;for(o in n)r[o]=e[o];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function fn(t){return t=t.childContextTypes,t!=null}function Tl(){vt(dn),vt(Jt)}function ch(t,e,n){if(Jt.current!==gr)throw Error(se(168));mt(Jt,e),mt(dn,n)}function Qg(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(se(108,Tv(t)||"Unknown",r));return Mt({},n,i)}function Al(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||gr,Or=Jt.current,mt(Jt,t),mt(dn,dn.current),!0}function uh(t,e,n){var i=t.stateNode;if(!i)throw Error(se(169));n?(t=Qg(t,e,Or),i.__reactInternalMemoizedMergedChildContext=t,vt(dn),vt(Jt),mt(Jt,t)):vt(dn),mt(dn,n)}var bi=null,Jl=!1,Nc=!1;function Zg(t){bi===null?bi=[t]:bi.push(t)}function V_(t){Jl=!0,Zg(t)}function yr(){if(!Nc&&bi!==null){Nc=!0;var t=0,e=ot;try{var n=bi;for(ot=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}bi=null,Jl=!1}catch(r){throw bi!==null&&(bi=bi.slice(t+1)),Eg(Mf,yr),r}finally{ot=e,Nc=!1}}return null}var bo=[],To=0,wl=null,Cl=0,Rn=[],Pn=0,zr=null,Ai=1,wi="";function Ar(t,e){bo[To++]=Cl,bo[To++]=wl,wl=t,Cl=e}function Jg(t,e,n){Rn[Pn++]=Ai,Rn[Pn++]=wi,Rn[Pn++]=zr,zr=t;var i=Ai;t=wi;var r=32-Xn(i)-1;i&=~(1<<r),n+=1;var o=32-Xn(e)+r;if(30<o){var s=r-r%5;o=(i&(1<<s)-1).toString(32),i>>=s,r-=s,Ai=1<<32-Xn(e)+r|n<<r|i,wi=o+t}else Ai=1<<o|n<<r|i,wi=t}function If(t){t.return!==null&&(Ar(t,1),Jg(t,1,0))}function Df(t){for(;t===wl;)wl=bo[--To],bo[To]=null,Cl=bo[--To],bo[To]=null;for(;t===zr;)zr=Rn[--Pn],Rn[Pn]=null,wi=Rn[--Pn],Rn[Pn]=null,Ai=Rn[--Pn],Rn[Pn]=null}var Mn=null,Sn=null,_t=!1,Wn=null;function e0(t,e){var n=Ln(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function dh(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Mn=t,Sn=ur(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Mn=t,Sn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=zr!==null?{id:Ai,overflow:wi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Ln(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Mn=t,Sn=null,!0):!1;default:return!1}}function Ku(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Qu(t){if(_t){var e=Sn;if(e){var n=e;if(!dh(t,e)){if(Ku(t))throw Error(se(418));e=ur(n.nextSibling);var i=Mn;e&&dh(t,e)?e0(i,n):(t.flags=t.flags&-4097|2,_t=!1,Mn=t)}}else{if(Ku(t))throw Error(se(418));t.flags=t.flags&-4097|2,_t=!1,Mn=t}}}function fh(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Mn=t}function Sa(t){if(t!==Mn)return!1;if(!_t)return fh(t),_t=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!qu(t.type,t.memoizedProps)),e&&(e=Sn)){if(Ku(t))throw t0(),Error(se(418));for(;e;)e0(t,e),e=ur(e.nextSibling)}if(fh(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(se(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Sn=ur(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Sn=null}}else Sn=Mn?ur(t.stateNode.nextSibling):null;return!0}function t0(){for(var t=Sn;t;)t=ur(t.nextSibling)}function zo(){Sn=Mn=null,_t=!1}function Lf(t){Wn===null?Wn=[t]:Wn.push(t)}var j_=Hi.ReactCurrentBatchConfig;function os(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(se(309));var i=n.stateNode}if(!i)throw Error(se(147,t));var r=i,o=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===o?e.ref:(e=function(s){var a=r.refs;s===null?delete a[o]:a[o]=s},e._stringRef=o,e)}if(typeof t!="string")throw Error(se(284));if(!n._owner)throw Error(se(290,t))}return t}function Ma(t,e){throw t=Object.prototype.toString.call(e),Error(se(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function ph(t){var e=t._init;return e(t._payload)}function n0(t){function e(h,_){if(t){var S=h.deletions;S===null?(h.deletions=[_],h.flags|=16):S.push(_)}}function n(h,_){if(!t)return null;for(;_!==null;)e(h,_),_=_.sibling;return null}function i(h,_){for(h=new Map;_!==null;)_.key!==null?h.set(_.key,_):h.set(_.index,_),_=_.sibling;return h}function r(h,_){return h=hr(h,_),h.index=0,h.sibling=null,h}function o(h,_,S){return h.index=S,t?(S=h.alternate,S!==null?(S=S.index,S<_?(h.flags|=2,_):S):(h.flags|=2,_)):(h.flags|=1048576,_)}function s(h){return t&&h.alternate===null&&(h.flags|=2),h}function a(h,_,S,M){return _===null||_.tag!==6?(_=Hc(S,h.mode,M),_.return=h,_):(_=r(_,S),_.return=h,_)}function l(h,_,S,M){var w=S.type;return w===vo?f(h,_,S.props.children,M,S.key):_!==null&&(_.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Ji&&ph(w)===_.type)?(M=r(_,S.props),M.ref=os(h,_,S),M.return=h,M):(M=cl(S.type,S.key,S.props,null,h.mode,M),M.ref=os(h,_,S),M.return=h,M)}function d(h,_,S,M){return _===null||_.tag!==4||_.stateNode.containerInfo!==S.containerInfo||_.stateNode.implementation!==S.implementation?(_=Vc(S,h.mode,M),_.return=h,_):(_=r(_,S.children||[]),_.return=h,_)}function f(h,_,S,M,w){return _===null||_.tag!==7?(_=kr(S,h.mode,M,w),_.return=h,_):(_=r(_,S),_.return=h,_)}function m(h,_,S){if(typeof _=="string"&&_!==""||typeof _=="number")return _=Hc(""+_,h.mode,S),_.return=h,_;if(typeof _=="object"&&_!==null){switch(_.$$typeof){case da:return S=cl(_.type,_.key,_.props,null,h.mode,S),S.ref=os(h,null,_),S.return=h,S;case xo:return _=Vc(_,h.mode,S),_.return=h,_;case Ji:var M=_._init;return m(h,M(_._payload),S)}if(gs(_)||es(_))return _=kr(_,h.mode,S,null),_.return=h,_;Ma(h,_)}return null}function p(h,_,S,M){var w=_!==null?_.key:null;if(typeof S=="string"&&S!==""||typeof S=="number")return w!==null?null:a(h,_,""+S,M);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case da:return S.key===w?l(h,_,S,M):null;case xo:return S.key===w?d(h,_,S,M):null;case Ji:return w=S._init,p(h,_,w(S._payload),M)}if(gs(S)||es(S))return w!==null?null:f(h,_,S,M,null);Ma(h,S)}return null}function g(h,_,S,M,w){if(typeof M=="string"&&M!==""||typeof M=="number")return h=h.get(S)||null,a(_,h,""+M,w);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case da:return h=h.get(M.key===null?S:M.key)||null,l(_,h,M,w);case xo:return h=h.get(M.key===null?S:M.key)||null,d(_,h,M,w);case Ji:var A=M._init;return g(h,_,S,A(M._payload),w)}if(gs(M)||es(M))return h=h.get(S)||null,f(_,h,M,w,null);Ma(_,M)}return null}function v(h,_,S,M){for(var w=null,A=null,R=_,E=_=0,P=null;R!==null&&E<S.length;E++){R.index>E?(P=R,R=null):P=R.sibling;var N=p(h,R,S[E],M);if(N===null){R===null&&(R=P);break}t&&R&&N.alternate===null&&e(h,R),_=o(N,_,E),A===null?w=N:A.sibling=N,A=N,R=P}if(E===S.length)return n(h,R),_t&&Ar(h,E),w;if(R===null){for(;E<S.length;E++)R=m(h,S[E],M),R!==null&&(_=o(R,_,E),A===null?w=R:A.sibling=R,A=R);return _t&&Ar(h,E),w}for(R=i(h,R);E<S.length;E++)P=g(R,h,E,S[E],M),P!==null&&(t&&P.alternate!==null&&R.delete(P.key===null?E:P.key),_=o(P,_,E),A===null?w=P:A.sibling=P,A=P);return t&&R.forEach(function(L){return e(h,L)}),_t&&Ar(h,E),w}function y(h,_,S,M){var w=es(S);if(typeof w!="function")throw Error(se(150));if(S=w.call(S),S==null)throw Error(se(151));for(var A=w=null,R=_,E=_=0,P=null,N=S.next();R!==null&&!N.done;E++,N=S.next()){R.index>E?(P=R,R=null):P=R.sibling;var L=p(h,R,N.value,M);if(L===null){R===null&&(R=P);break}t&&R&&L.alternate===null&&e(h,R),_=o(L,_,E),A===null?w=L:A.sibling=L,A=L,R=P}if(N.done)return n(h,R),_t&&Ar(h,E),w;if(R===null){for(;!N.done;E++,N=S.next())N=m(h,N.value,M),N!==null&&(_=o(N,_,E),A===null?w=N:A.sibling=N,A=N);return _t&&Ar(h,E),w}for(R=i(h,R);!N.done;E++,N=S.next())N=g(R,h,E,N.value,M),N!==null&&(t&&N.alternate!==null&&R.delete(N.key===null?E:N.key),_=o(N,_,E),A===null?w=N:A.sibling=N,A=N);return t&&R.forEach(function(V){return e(h,V)}),_t&&Ar(h,E),w}function x(h,_,S,M){if(typeof S=="object"&&S!==null&&S.type===vo&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case da:e:{for(var w=S.key,A=_;A!==null;){if(A.key===w){if(w=S.type,w===vo){if(A.tag===7){n(h,A.sibling),_=r(A,S.props.children),_.return=h,h=_;break e}}else if(A.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Ji&&ph(w)===A.type){n(h,A.sibling),_=r(A,S.props),_.ref=os(h,A,S),_.return=h,h=_;break e}n(h,A);break}else e(h,A);A=A.sibling}S.type===vo?(_=kr(S.props.children,h.mode,M,S.key),_.return=h,h=_):(M=cl(S.type,S.key,S.props,null,h.mode,M),M.ref=os(h,_,S),M.return=h,h=M)}return s(h);case xo:e:{for(A=S.key;_!==null;){if(_.key===A)if(_.tag===4&&_.stateNode.containerInfo===S.containerInfo&&_.stateNode.implementation===S.implementation){n(h,_.sibling),_=r(_,S.children||[]),_.return=h,h=_;break e}else{n(h,_);break}else e(h,_);_=_.sibling}_=Vc(S,h.mode,M),_.return=h,h=_}return s(h);case Ji:return A=S._init,x(h,_,A(S._payload),M)}if(gs(S))return v(h,_,S,M);if(es(S))return y(h,_,S,M);Ma(h,S)}return typeof S=="string"&&S!==""||typeof S=="number"?(S=""+S,_!==null&&_.tag===6?(n(h,_.sibling),_=r(_,S),_.return=h,h=_):(n(h,_),_=Hc(S,h.mode,M),_.return=h,h=_),s(h)):n(h,_)}return x}var Bo=n0(!0),i0=n0(!1),Rl=_r(null),Pl=null,Ao=null,Nf=null;function Uf(){Nf=Ao=Pl=null}function Ff(t){var e=Rl.current;vt(Rl),t._currentValue=e}function Zu(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Lo(t,e){Pl=t,Nf=Ao=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(un=!0),t.firstContext=null)}function Fn(t){var e=t._currentValue;if(Nf!==t)if(t={context:t,memoizedValue:e,next:null},Ao===null){if(Pl===null)throw Error(se(308));Ao=t,Pl.dependencies={lanes:0,firstContext:t}}else Ao=Ao.next=t;return e}var Dr=null;function kf(t){Dr===null?Dr=[t]:Dr.push(t)}function r0(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,kf(e)):(n.next=r.next,r.next=n),e.interleaved=n,Fi(t,i)}function Fi(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var er=!1;function Of(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function o0(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Pi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function dr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,Qe&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Fi(t,n)}return r=i.interleaved,r===null?(e.next=e,kf(i)):(e.next=r.next,r.next=e),i.interleaved=e,Fi(t,n)}function il(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Ef(t,n)}}function hh(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var s={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?r=o=s:o=o.next=s,n=n.next}while(n!==null);o===null?r=o=e:o=o.next=e}else r=o=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:o,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Il(t,e,n,i){var r=t.updateQueue;er=!1;var o=r.firstBaseUpdate,s=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,d=l.next;l.next=null,s===null?o=d:s.next=d,s=l;var f=t.alternate;f!==null&&(f=f.updateQueue,a=f.lastBaseUpdate,a!==s&&(a===null?f.firstBaseUpdate=d:a.next=d,f.lastBaseUpdate=l))}if(o!==null){var m=r.baseState;s=0,f=d=l=null,a=o;do{var p=a.lane,g=a.eventTime;if((i&p)===p){f!==null&&(f=f.next={eventTime:g,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var v=t,y=a;switch(p=e,g=n,y.tag){case 1:if(v=y.payload,typeof v=="function"){m=v.call(g,m,p);break e}m=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=y.payload,p=typeof v=="function"?v.call(g,m,p):v,p==null)break e;m=Mt({},m,p);break e;case 2:er=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,p=r.effects,p===null?r.effects=[a]:p.push(a))}else g={eventTime:g,lane:p,tag:a.tag,payload:a.payload,callback:a.callback,next:null},f===null?(d=f=g,l=m):f=f.next=g,s|=p;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;p=a,a=p.next,p.next=null,r.lastBaseUpdate=p,r.shared.pending=null}}while(!0);if(f===null&&(l=m),r.baseState=l,r.firstBaseUpdate=d,r.lastBaseUpdate=f,e=r.shared.interleaved,e!==null){r=e;do s|=r.lane,r=r.next;while(r!==e)}else o===null&&(r.shared.lanes=0);Hr|=s,t.lanes=s,t.memoizedState=m}}function mh(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(se(191,r));r.call(i)}}}var ea={},ui=_r(ea),Vs=_r(ea),js=_r(ea);function Lr(t){if(t===ea)throw Error(se(174));return t}function zf(t,e){switch(mt(js,e),mt(Vs,t),mt(ui,ea),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Du(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Du(e,t)}vt(ui),mt(ui,e)}function Ho(){vt(ui),vt(Vs),vt(js)}function s0(t){Lr(js.current);var e=Lr(ui.current),n=Du(e,t.type);e!==n&&(mt(Vs,t),mt(ui,n))}function Bf(t){Vs.current===t&&(vt(ui),vt(Vs))}var yt=_r(0);function Dl(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Uc=[];function Hf(){for(var t=0;t<Uc.length;t++)Uc[t]._workInProgressVersionPrimary=null;Uc.length=0}var rl=Hi.ReactCurrentDispatcher,Fc=Hi.ReactCurrentBatchConfig,Br=0,St=null,Ut=null,Bt=null,Ll=!1,As=!1,Gs=0,G_=0;function $t(){throw Error(se(321))}function Vf(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Kn(t[n],e[n]))return!1;return!0}function jf(t,e,n,i,r,o){if(Br=o,St=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,rl.current=t===null||t.memoizedState===null?X_:Y_,t=n(i,r),As){o=0;do{if(As=!1,Gs=0,25<=o)throw Error(se(301));o+=1,Bt=Ut=null,e.updateQueue=null,rl.current=K_,t=n(i,r)}while(As)}if(rl.current=Nl,e=Ut!==null&&Ut.next!==null,Br=0,Bt=Ut=St=null,Ll=!1,e)throw Error(se(300));return t}function Gf(){var t=Gs!==0;return Gs=0,t}function ii(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Bt===null?St.memoizedState=Bt=t:Bt=Bt.next=t,Bt}function kn(){if(Ut===null){var t=St.alternate;t=t!==null?t.memoizedState:null}else t=Ut.next;var e=Bt===null?St.memoizedState:Bt.next;if(e!==null)Bt=e,Ut=t;else{if(t===null)throw Error(se(310));Ut=t,t={memoizedState:Ut.memoizedState,baseState:Ut.baseState,baseQueue:Ut.baseQueue,queue:Ut.queue,next:null},Bt===null?St.memoizedState=Bt=t:Bt=Bt.next=t}return Bt}function Ws(t,e){return typeof e=="function"?e(t):e}function kc(t){var e=kn(),n=e.queue;if(n===null)throw Error(se(311));n.lastRenderedReducer=t;var i=Ut,r=i.baseQueue,o=n.pending;if(o!==null){if(r!==null){var s=r.next;r.next=o.next,o.next=s}i.baseQueue=r=o,n.pending=null}if(r!==null){o=r.next,i=i.baseState;var a=s=null,l=null,d=o;do{var f=d.lane;if((Br&f)===f)l!==null&&(l=l.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),i=d.hasEagerState?d.eagerState:t(i,d.action);else{var m={lane:f,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};l===null?(a=l=m,s=i):l=l.next=m,St.lanes|=f,Hr|=f}d=d.next}while(d!==null&&d!==o);l===null?s=i:l.next=a,Kn(i,e.memoizedState)||(un=!0),e.memoizedState=i,e.baseState=s,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do o=r.lane,St.lanes|=o,Hr|=o,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Oc(t){var e=kn(),n=e.queue;if(n===null)throw Error(se(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,o=e.memoizedState;if(r!==null){n.pending=null;var s=r=r.next;do o=t(o,s.action),s=s.next;while(s!==r);Kn(o,e.memoizedState)||(un=!0),e.memoizedState=o,e.baseQueue===null&&(e.baseState=o),n.lastRenderedState=o}return[o,i]}function a0(){}function l0(t,e){var n=St,i=kn(),r=e(),o=!Kn(i.memoizedState,r);if(o&&(i.memoizedState=r,un=!0),i=i.queue,Wf(d0.bind(null,n,i,t),[t]),i.getSnapshot!==e||o||Bt!==null&&Bt.memoizedState.tag&1){if(n.flags|=2048,qs(9,u0.bind(null,n,i,r,e),void 0,null),Ht===null)throw Error(se(349));Br&30||c0(n,e,r)}return r}function c0(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=St.updateQueue,e===null?(e={lastEffect:null,stores:null},St.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function u0(t,e,n,i){e.value=n,e.getSnapshot=i,f0(e)&&p0(t)}function d0(t,e,n){return n(function(){f0(e)&&p0(t)})}function f0(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Kn(t,n)}catch{return!0}}function p0(t){var e=Fi(t,1);e!==null&&Yn(e,t,1,-1)}function gh(t){var e=ii();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ws,lastRenderedState:t},e.queue=t,t=t.dispatch=$_.bind(null,St,t),[e.memoizedState,t]}function qs(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=St.updateQueue,e===null?(e={lastEffect:null,stores:null},St.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function h0(){return kn().memoizedState}function ol(t,e,n,i){var r=ii();St.flags|=t,r.memoizedState=qs(1|e,n,void 0,i===void 0?null:i)}function ec(t,e,n,i){var r=kn();i=i===void 0?null:i;var o=void 0;if(Ut!==null){var s=Ut.memoizedState;if(o=s.destroy,i!==null&&Vf(i,s.deps)){r.memoizedState=qs(e,n,o,i);return}}St.flags|=t,r.memoizedState=qs(1|e,n,o,i)}function xh(t,e){return ol(8390656,8,t,e)}function Wf(t,e){return ec(2048,8,t,e)}function m0(t,e){return ec(4,2,t,e)}function g0(t,e){return ec(4,4,t,e)}function x0(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function v0(t,e,n){return n=n!=null?n.concat([t]):null,ec(4,4,x0.bind(null,e,t),n)}function qf(){}function _0(t,e){var n=kn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Vf(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function y0(t,e){var n=kn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Vf(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function S0(t,e,n){return Br&21?(Kn(n,e)||(n=Ag(),St.lanes|=n,Hr|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,un=!0),t.memoizedState=n)}function W_(t,e){var n=ot;ot=n!==0&&4>n?n:4,t(!0);var i=Fc.transition;Fc.transition={};try{t(!1),e()}finally{ot=n,Fc.transition=i}}function M0(){return kn().memoizedState}function q_(t,e,n){var i=pr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},E0(t))b0(e,n);else if(n=r0(t,e,n,i),n!==null){var r=rn();Yn(n,t,i,r),T0(n,e,i)}}function $_(t,e,n){var i=pr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(E0(t))b0(e,r);else{var o=t.alternate;if(t.lanes===0&&(o===null||o.lanes===0)&&(o=e.lastRenderedReducer,o!==null))try{var s=e.lastRenderedState,a=o(s,n);if(r.hasEagerState=!0,r.eagerState=a,Kn(a,s)){var l=e.interleaved;l===null?(r.next=r,kf(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=r0(t,e,r,i),n!==null&&(r=rn(),Yn(n,t,i,r),T0(n,e,i))}}function E0(t){var e=t.alternate;return t===St||e!==null&&e===St}function b0(t,e){As=Ll=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function T0(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Ef(t,n)}}var Nl={readContext:Fn,useCallback:$t,useContext:$t,useEffect:$t,useImperativeHandle:$t,useInsertionEffect:$t,useLayoutEffect:$t,useMemo:$t,useReducer:$t,useRef:$t,useState:$t,useDebugValue:$t,useDeferredValue:$t,useTransition:$t,useMutableSource:$t,useSyncExternalStore:$t,useId:$t,unstable_isNewReconciler:!1},X_={readContext:Fn,useCallback:function(t,e){return ii().memoizedState=[t,e===void 0?null:e],t},useContext:Fn,useEffect:xh,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,ol(4194308,4,x0.bind(null,e,t),n)},useLayoutEffect:function(t,e){return ol(4194308,4,t,e)},useInsertionEffect:function(t,e){return ol(4,2,t,e)},useMemo:function(t,e){var n=ii();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=ii();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=q_.bind(null,St,t),[i.memoizedState,t]},useRef:function(t){var e=ii();return t={current:t},e.memoizedState=t},useState:gh,useDebugValue:qf,useDeferredValue:function(t){return ii().memoizedState=t},useTransition:function(){var t=gh(!1),e=t[0];return t=W_.bind(null,t[1]),ii().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=St,r=ii();if(_t){if(n===void 0)throw Error(se(407));n=n()}else{if(n=e(),Ht===null)throw Error(se(349));Br&30||c0(i,e,n)}r.memoizedState=n;var o={value:n,getSnapshot:e};return r.queue=o,xh(d0.bind(null,i,o,t),[t]),i.flags|=2048,qs(9,u0.bind(null,i,o,n,e),void 0,null),n},useId:function(){var t=ii(),e=Ht.identifierPrefix;if(_t){var n=wi,i=Ai;n=(i&~(1<<32-Xn(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Gs++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=G_++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},Y_={readContext:Fn,useCallback:_0,useContext:Fn,useEffect:Wf,useImperativeHandle:v0,useInsertionEffect:m0,useLayoutEffect:g0,useMemo:y0,useReducer:kc,useRef:h0,useState:function(){return kc(Ws)},useDebugValue:qf,useDeferredValue:function(t){var e=kn();return S0(e,Ut.memoizedState,t)},useTransition:function(){var t=kc(Ws)[0],e=kn().memoizedState;return[t,e]},useMutableSource:a0,useSyncExternalStore:l0,useId:M0,unstable_isNewReconciler:!1},K_={readContext:Fn,useCallback:_0,useContext:Fn,useEffect:Wf,useImperativeHandle:v0,useInsertionEffect:m0,useLayoutEffect:g0,useMemo:y0,useReducer:Oc,useRef:h0,useState:function(){return Oc(Ws)},useDebugValue:qf,useDeferredValue:function(t){var e=kn();return Ut===null?e.memoizedState=t:S0(e,Ut.memoizedState,t)},useTransition:function(){var t=Oc(Ws)[0],e=kn().memoizedState;return[t,e]},useMutableSource:a0,useSyncExternalStore:l0,useId:M0,unstable_isNewReconciler:!1};function jn(t,e){if(t&&t.defaultProps){e=Mt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Ju(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Mt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var tc={isMounted:function(t){return(t=t._reactInternals)?Xr(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=rn(),r=pr(t),o=Pi(i,r);o.payload=e,n!=null&&(o.callback=n),e=dr(t,o,r),e!==null&&(Yn(e,t,r,i),il(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=rn(),r=pr(t),o=Pi(i,r);o.tag=1,o.payload=e,n!=null&&(o.callback=n),e=dr(t,o,r),e!==null&&(Yn(e,t,r,i),il(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=rn(),i=pr(t),r=Pi(n,i);r.tag=2,e!=null&&(r.callback=e),e=dr(t,r,i),e!==null&&(Yn(e,t,i,n),il(e,t,i))}};function vh(t,e,n,i,r,o,s){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,o,s):e.prototype&&e.prototype.isPureReactComponent?!Os(n,i)||!Os(r,o):!0}function A0(t,e,n){var i=!1,r=gr,o=e.contextType;return typeof o=="object"&&o!==null?o=Fn(o):(r=fn(e)?Or:Jt.current,i=e.contextTypes,o=(i=i!=null)?Oo(t,r):gr),e=new e(n,o),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=tc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=o),e}function _h(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&tc.enqueueReplaceState(e,e.state,null)}function ed(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Of(t);var o=e.contextType;typeof o=="object"&&o!==null?r.context=Fn(o):(o=fn(e)?Or:Jt.current,r.context=Oo(t,o)),r.state=t.memoizedState,o=e.getDerivedStateFromProps,typeof o=="function"&&(Ju(t,e,o,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&tc.enqueueReplaceState(r,r.state,null),Il(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function Vo(t,e){try{var n="",i=e;do n+=bv(i),i=i.return;while(i);var r=n}catch(o){r=`
Error generating stack: `+o.message+`
`+o.stack}return{value:t,source:e,stack:r,digest:null}}function zc(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function td(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var Q_=typeof WeakMap=="function"?WeakMap:Map;function w0(t,e,n){n=Pi(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Fl||(Fl=!0,dd=i),td(t,e)},n}function C0(t,e,n){n=Pi(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){td(t,e)}}var o=t.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){td(t,e),typeof i!="function"&&(fr===null?fr=new Set([this]):fr.add(this));var s=e.stack;this.componentDidCatch(e.value,{componentStack:s!==null?s:""})}),n}function yh(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new Q_;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=dy.bind(null,t,e,n),e.then(t,t))}function Sh(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Mh(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Pi(-1,1),e.tag=2,dr(n,e,1))),n.lanes|=1),t)}var Z_=Hi.ReactCurrentOwner,un=!1;function nn(t,e,n,i){e.child=t===null?i0(e,null,n,i):Bo(e,t.child,n,i)}function Eh(t,e,n,i,r){n=n.render;var o=e.ref;return Lo(e,r),i=jf(t,e,n,i,o,r),n=Gf(),t!==null&&!un?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,ki(t,e,r)):(_t&&n&&If(e),e.flags|=1,nn(t,e,i,r),e.child)}function bh(t,e,n,i,r){if(t===null){var o=n.type;return typeof o=="function"&&!ep(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=o,R0(t,e,o,i,r)):(t=cl(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(o=t.child,!(t.lanes&r)){var s=o.memoizedProps;if(n=n.compare,n=n!==null?n:Os,n(s,i)&&t.ref===e.ref)return ki(t,e,r)}return e.flags|=1,t=hr(o,i),t.ref=e.ref,t.return=e,e.child=t}function R0(t,e,n,i,r){if(t!==null){var o=t.memoizedProps;if(Os(o,i)&&t.ref===e.ref)if(un=!1,e.pendingProps=i=o,(t.lanes&r)!==0)t.flags&131072&&(un=!0);else return e.lanes=t.lanes,ki(t,e,r)}return nd(t,e,n,i,r)}function P0(t,e,n){var i=e.pendingProps,r=i.children,o=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},mt(Co,yn),yn|=n;else{if(!(n&1073741824))return t=o!==null?o.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,mt(Co,yn),yn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=o!==null?o.baseLanes:n,mt(Co,yn),yn|=i}else o!==null?(i=o.baseLanes|n,e.memoizedState=null):i=n,mt(Co,yn),yn|=i;return nn(t,e,r,n),e.child}function I0(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function nd(t,e,n,i,r){var o=fn(n)?Or:Jt.current;return o=Oo(e,o),Lo(e,r),n=jf(t,e,n,i,o,r),i=Gf(),t!==null&&!un?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,ki(t,e,r)):(_t&&i&&If(e),e.flags|=1,nn(t,e,n,r),e.child)}function Th(t,e,n,i,r){if(fn(n)){var o=!0;Al(e)}else o=!1;if(Lo(e,r),e.stateNode===null)sl(t,e),A0(e,n,i),ed(e,n,i,r),i=!0;else if(t===null){var s=e.stateNode,a=e.memoizedProps;s.props=a;var l=s.context,d=n.contextType;typeof d=="object"&&d!==null?d=Fn(d):(d=fn(n)?Or:Jt.current,d=Oo(e,d));var f=n.getDerivedStateFromProps,m=typeof f=="function"||typeof s.getSnapshotBeforeUpdate=="function";m||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(a!==i||l!==d)&&_h(e,s,i,d),er=!1;var p=e.memoizedState;s.state=p,Il(e,i,s,r),l=e.memoizedState,a!==i||p!==l||dn.current||er?(typeof f=="function"&&(Ju(e,n,f,i),l=e.memoizedState),(a=er||vh(e,n,a,i,p,l,d))?(m||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),s.props=i,s.state=l,s.context=d,i=a):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{s=e.stateNode,o0(t,e),a=e.memoizedProps,d=e.type===e.elementType?a:jn(e.type,a),s.props=d,m=e.pendingProps,p=s.context,l=n.contextType,typeof l=="object"&&l!==null?l=Fn(l):(l=fn(n)?Or:Jt.current,l=Oo(e,l));var g=n.getDerivedStateFromProps;(f=typeof g=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(a!==m||p!==l)&&_h(e,s,i,l),er=!1,p=e.memoizedState,s.state=p,Il(e,i,s,r);var v=e.memoizedState;a!==m||p!==v||dn.current||er?(typeof g=="function"&&(Ju(e,n,g,i),v=e.memoizedState),(d=er||vh(e,n,d,i,p,v,l)||!1)?(f||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(i,v,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(i,v,l)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||a===t.memoizedProps&&p===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&p===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=v),s.props=i,s.state=v,s.context=l,i=d):(typeof s.componentDidUpdate!="function"||a===t.memoizedProps&&p===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&p===t.memoizedState||(e.flags|=1024),i=!1)}return id(t,e,n,i,o,r)}function id(t,e,n,i,r,o){I0(t,e);var s=(e.flags&128)!==0;if(!i&&!s)return r&&uh(e,n,!1),ki(t,e,o);i=e.stateNode,Z_.current=e;var a=s&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&s?(e.child=Bo(e,t.child,null,o),e.child=Bo(e,null,a,o)):nn(t,e,a,o),e.memoizedState=i.state,r&&uh(e,n,!0),e.child}function D0(t){var e=t.stateNode;e.pendingContext?ch(t,e.pendingContext,e.pendingContext!==e.context):e.context&&ch(t,e.context,!1),zf(t,e.containerInfo)}function Ah(t,e,n,i,r){return zo(),Lf(r),e.flags|=256,nn(t,e,n,i),e.child}var rd={dehydrated:null,treeContext:null,retryLane:0};function od(t){return{baseLanes:t,cachePool:null,transitions:null}}function L0(t,e,n){var i=e.pendingProps,r=yt.current,o=!1,s=(e.flags&128)!==0,a;if((a=s)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(o=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),mt(yt,r&1),t===null)return Qu(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(s=i.children,t=i.fallback,o?(i=e.mode,o=e.child,s={mode:"hidden",children:s},!(i&1)&&o!==null?(o.childLanes=0,o.pendingProps=s):o=rc(s,i,0,null),t=kr(t,i,n,null),o.return=e,t.return=e,o.sibling=t,e.child=o,e.child.memoizedState=od(n),e.memoizedState=rd,t):$f(e,s));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return J_(t,e,s,i,a,r,n);if(o){o=i.fallback,s=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(s&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=hr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?o=hr(a,o):(o=kr(o,s,n,null),o.flags|=2),o.return=e,i.return=e,i.sibling=o,e.child=i,i=o,o=e.child,s=t.child.memoizedState,s=s===null?od(n):{baseLanes:s.baseLanes|n,cachePool:null,transitions:s.transitions},o.memoizedState=s,o.childLanes=t.childLanes&~n,e.memoizedState=rd,i}return o=t.child,t=o.sibling,i=hr(o,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function $f(t,e){return e=rc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Ea(t,e,n,i){return i!==null&&Lf(i),Bo(e,t.child,null,n),t=$f(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function J_(t,e,n,i,r,o,s){if(n)return e.flags&256?(e.flags&=-257,i=zc(Error(se(422))),Ea(t,e,s,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(o=i.fallback,r=e.mode,i=rc({mode:"visible",children:i.children},r,0,null),o=kr(o,r,s,null),o.flags|=2,i.return=e,o.return=e,i.sibling=o,e.child=i,e.mode&1&&Bo(e,t.child,null,s),e.child.memoizedState=od(s),e.memoizedState=rd,o);if(!(e.mode&1))return Ea(t,e,s,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,o=Error(se(419)),i=zc(o,i,void 0),Ea(t,e,s,i)}if(a=(s&t.childLanes)!==0,un||a){if(i=Ht,i!==null){switch(s&-s){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|s)?0:r,r!==0&&r!==o.retryLane&&(o.retryLane=r,Fi(t,r),Yn(i,t,r,-1))}return Jf(),i=zc(Error(se(421))),Ea(t,e,s,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=fy.bind(null,t),r._reactRetry=e,null):(t=o.treeContext,Sn=ur(r.nextSibling),Mn=e,_t=!0,Wn=null,t!==null&&(Rn[Pn++]=Ai,Rn[Pn++]=wi,Rn[Pn++]=zr,Ai=t.id,wi=t.overflow,zr=e),e=$f(e,i.children),e.flags|=4096,e)}function wh(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Zu(t.return,e,n)}function Bc(t,e,n,i,r){var o=t.memoizedState;o===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(o.isBackwards=e,o.rendering=null,o.renderingStartTime=0,o.last=i,o.tail=n,o.tailMode=r)}function N0(t,e,n){var i=e.pendingProps,r=i.revealOrder,o=i.tail;if(nn(t,e,i.children,n),i=yt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&wh(t,n,e);else if(t.tag===19)wh(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(mt(yt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Dl(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Bc(e,!1,r,n,o);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Dl(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Bc(e,!0,n,null,o);break;case"together":Bc(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function sl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function ki(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Hr|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(se(153));if(e.child!==null){for(t=e.child,n=hr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=hr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function ey(t,e,n){switch(e.tag){case 3:D0(e),zo();break;case 5:s0(e);break;case 1:fn(e.type)&&Al(e);break;case 4:zf(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;mt(Rl,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(mt(yt,yt.current&1),e.flags|=128,null):n&e.child.childLanes?L0(t,e,n):(mt(yt,yt.current&1),t=ki(t,e,n),t!==null?t.sibling:null);mt(yt,yt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return N0(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),mt(yt,yt.current),i)break;return null;case 22:case 23:return e.lanes=0,P0(t,e,n)}return ki(t,e,n)}var U0,sd,F0,k0;U0=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};sd=function(){};F0=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,Lr(ui.current);var o=null;switch(n){case"input":r=Cu(t,r),i=Cu(t,i),o=[];break;case"select":r=Mt({},r,{value:void 0}),i=Mt({},i,{value:void 0}),o=[];break;case"textarea":r=Iu(t,r),i=Iu(t,i),o=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=bl)}Lu(n,i);var s;n=null;for(d in r)if(!i.hasOwnProperty(d)&&r.hasOwnProperty(d)&&r[d]!=null)if(d==="style"){var a=r[d];for(s in a)a.hasOwnProperty(s)&&(n||(n={}),n[s]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(Is.hasOwnProperty(d)?o||(o=[]):(o=o||[]).push(d,null));for(d in i){var l=i[d];if(a=r!=null?r[d]:void 0,i.hasOwnProperty(d)&&l!==a&&(l!=null||a!=null))if(d==="style")if(a){for(s in a)!a.hasOwnProperty(s)||l&&l.hasOwnProperty(s)||(n||(n={}),n[s]="");for(s in l)l.hasOwnProperty(s)&&a[s]!==l[s]&&(n||(n={}),n[s]=l[s])}else n||(o||(o=[]),o.push(d,n)),n=l;else d==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(o=o||[]).push(d,l)):d==="children"?typeof l!="string"&&typeof l!="number"||(o=o||[]).push(d,""+l):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(Is.hasOwnProperty(d)?(l!=null&&d==="onScroll"&&xt("scroll",t),o||a===l||(o=[])):(o=o||[]).push(d,l))}n&&(o=o||[]).push("style",n);var d=o;(e.updateQueue=d)&&(e.flags|=4)}};k0=function(t,e,n,i){n!==i&&(e.flags|=4)};function ss(t,e){if(!_t)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Xt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function ty(t,e,n){var i=e.pendingProps;switch(Df(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Xt(e),null;case 1:return fn(e.type)&&Tl(),Xt(e),null;case 3:return i=e.stateNode,Ho(),vt(dn),vt(Jt),Hf(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Sa(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Wn!==null&&(hd(Wn),Wn=null))),sd(t,e),Xt(e),null;case 5:Bf(e);var r=Lr(js.current);if(n=e.type,t!==null&&e.stateNode!=null)F0(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(se(166));return Xt(e),null}if(t=Lr(ui.current),Sa(e)){i=e.stateNode,n=e.type;var o=e.memoizedProps;switch(i[oi]=e,i[Hs]=o,t=(e.mode&1)!==0,n){case"dialog":xt("cancel",i),xt("close",i);break;case"iframe":case"object":case"embed":xt("load",i);break;case"video":case"audio":for(r=0;r<vs.length;r++)xt(vs[r],i);break;case"source":xt("error",i);break;case"img":case"image":case"link":xt("error",i),xt("load",i);break;case"details":xt("toggle",i);break;case"input":Fp(i,o),xt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!o.multiple},xt("invalid",i);break;case"textarea":Op(i,o),xt("invalid",i)}Lu(n,o),r=null;for(var s in o)if(o.hasOwnProperty(s)){var a=o[s];s==="children"?typeof a=="string"?i.textContent!==a&&(o.suppressHydrationWarning!==!0&&ya(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(o.suppressHydrationWarning!==!0&&ya(i.textContent,a,t),r=["children",""+a]):Is.hasOwnProperty(s)&&a!=null&&s==="onScroll"&&xt("scroll",i)}switch(n){case"input":fa(i),kp(i,o,!0);break;case"textarea":fa(i),zp(i);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(i.onclick=bl)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{s=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=dg(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=s.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=s.createElement(n,{is:i.is}):(t=s.createElement(n),n==="select"&&(s=t,i.multiple?s.multiple=!0:i.size&&(s.size=i.size))):t=s.createElementNS(t,n),t[oi]=e,t[Hs]=i,U0(t,e,!1,!1),e.stateNode=t;e:{switch(s=Nu(n,i),n){case"dialog":xt("cancel",t),xt("close",t),r=i;break;case"iframe":case"object":case"embed":xt("load",t),r=i;break;case"video":case"audio":for(r=0;r<vs.length;r++)xt(vs[r],t);r=i;break;case"source":xt("error",t),r=i;break;case"img":case"image":case"link":xt("error",t),xt("load",t),r=i;break;case"details":xt("toggle",t),r=i;break;case"input":Fp(t,i),r=Cu(t,i),xt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Mt({},i,{value:void 0}),xt("invalid",t);break;case"textarea":Op(t,i),r=Iu(t,i),xt("invalid",t);break;default:r=i}Lu(n,r),a=r;for(o in a)if(a.hasOwnProperty(o)){var l=a[o];o==="style"?hg(t,l):o==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&fg(t,l)):o==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Ds(t,l):typeof l=="number"&&Ds(t,""+l):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(Is.hasOwnProperty(o)?l!=null&&o==="onScroll"&&xt("scroll",t):l!=null&&xf(t,o,l,s))}switch(n){case"input":fa(t),kp(t,i,!1);break;case"textarea":fa(t),zp(t);break;case"option":i.value!=null&&t.setAttribute("value",""+mr(i.value));break;case"select":t.multiple=!!i.multiple,o=i.value,o!=null?Ro(t,!!i.multiple,o,!1):i.defaultValue!=null&&Ro(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=bl)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Xt(e),null;case 6:if(t&&e.stateNode!=null)k0(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(se(166));if(n=Lr(js.current),Lr(ui.current),Sa(e)){if(i=e.stateNode,n=e.memoizedProps,i[oi]=e,(o=i.nodeValue!==n)&&(t=Mn,t!==null))switch(t.tag){case 3:ya(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&ya(i.nodeValue,n,(t.mode&1)!==0)}o&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[oi]=e,e.stateNode=i}return Xt(e),null;case 13:if(vt(yt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(_t&&Sn!==null&&e.mode&1&&!(e.flags&128))t0(),zo(),e.flags|=98560,o=!1;else if(o=Sa(e),i!==null&&i.dehydrated!==null){if(t===null){if(!o)throw Error(se(318));if(o=e.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(se(317));o[oi]=e}else zo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Xt(e),o=!1}else Wn!==null&&(hd(Wn),Wn=null),o=!0;if(!o)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||yt.current&1?Ft===0&&(Ft=3):Jf())),e.updateQueue!==null&&(e.flags|=4),Xt(e),null);case 4:return Ho(),sd(t,e),t===null&&zs(e.stateNode.containerInfo),Xt(e),null;case 10:return Ff(e.type._context),Xt(e),null;case 17:return fn(e.type)&&Tl(),Xt(e),null;case 19:if(vt(yt),o=e.memoizedState,o===null)return Xt(e),null;if(i=(e.flags&128)!==0,s=o.rendering,s===null)if(i)ss(o,!1);else{if(Ft!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(s=Dl(t),s!==null){for(e.flags|=128,ss(o,!1),i=s.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)o=n,t=i,o.flags&=14680066,s=o.alternate,s===null?(o.childLanes=0,o.lanes=t,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=s.childLanes,o.lanes=s.lanes,o.child=s.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=s.memoizedProps,o.memoizedState=s.memoizedState,o.updateQueue=s.updateQueue,o.type=s.type,t=s.dependencies,o.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return mt(yt,yt.current&1|2),e.child}t=t.sibling}o.tail!==null&&Pt()>jo&&(e.flags|=128,i=!0,ss(o,!1),e.lanes=4194304)}else{if(!i)if(t=Dl(s),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),ss(o,!0),o.tail===null&&o.tailMode==="hidden"&&!s.alternate&&!_t)return Xt(e),null}else 2*Pt()-o.renderingStartTime>jo&&n!==1073741824&&(e.flags|=128,i=!0,ss(o,!1),e.lanes=4194304);o.isBackwards?(s.sibling=e.child,e.child=s):(n=o.last,n!==null?n.sibling=s:e.child=s,o.last=s)}return o.tail!==null?(e=o.tail,o.rendering=e,o.tail=e.sibling,o.renderingStartTime=Pt(),e.sibling=null,n=yt.current,mt(yt,i?n&1|2:n&1),e):(Xt(e),null);case 22:case 23:return Zf(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?yn&1073741824&&(Xt(e),e.subtreeFlags&6&&(e.flags|=8192)):Xt(e),null;case 24:return null;case 25:return null}throw Error(se(156,e.tag))}function ny(t,e){switch(Df(e),e.tag){case 1:return fn(e.type)&&Tl(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Ho(),vt(dn),vt(Jt),Hf(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Bf(e),null;case 13:if(vt(yt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(se(340));zo()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return vt(yt),null;case 4:return Ho(),null;case 10:return Ff(e.type._context),null;case 22:case 23:return Zf(),null;case 24:return null;default:return null}}var ba=!1,Qt=!1,iy=typeof WeakSet=="function"?WeakSet:Set,be=null;function wo(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Tt(t,e,i)}else n.current=null}function ad(t,e,n){try{n()}catch(i){Tt(t,e,i)}}var Ch=!1;function ry(t,e){if(Gu=Sl,t=Vg(),Pf(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var s=0,a=-1,l=-1,d=0,f=0,m=t,p=null;t:for(;;){for(var g;m!==n||r!==0&&m.nodeType!==3||(a=s+r),m!==o||i!==0&&m.nodeType!==3||(l=s+i),m.nodeType===3&&(s+=m.nodeValue.length),(g=m.firstChild)!==null;)p=m,m=g;for(;;){if(m===t)break t;if(p===n&&++d===r&&(a=s),p===o&&++f===i&&(l=s),(g=m.nextSibling)!==null)break;m=p,p=m.parentNode}m=g}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Wu={focusedElem:t,selectionRange:n},Sl=!1,be=e;be!==null;)if(e=be,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,be=t;else for(;be!==null;){e=be;try{var v=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var y=v.memoizedProps,x=v.memoizedState,h=e.stateNode,_=h.getSnapshotBeforeUpdate(e.elementType===e.type?y:jn(e.type,y),x);h.__reactInternalSnapshotBeforeUpdate=_}break;case 3:var S=e.stateNode.containerInfo;S.nodeType===1?S.textContent="":S.nodeType===9&&S.documentElement&&S.removeChild(S.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(se(163))}}catch(M){Tt(e,e.return,M)}if(t=e.sibling,t!==null){t.return=e.return,be=t;break}be=e.return}return v=Ch,Ch=!1,v}function ws(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var o=r.destroy;r.destroy=void 0,o!==void 0&&ad(e,n,o)}r=r.next}while(r!==i)}}function nc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function ld(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function O0(t){var e=t.alternate;e!==null&&(t.alternate=null,O0(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[oi],delete e[Hs],delete e[Xu],delete e[B_],delete e[H_])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function z0(t){return t.tag===5||t.tag===3||t.tag===4}function Rh(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||z0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function cd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=bl));else if(i!==4&&(t=t.child,t!==null))for(cd(t,e,n),t=t.sibling;t!==null;)cd(t,e,n),t=t.sibling}function ud(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(ud(t,e,n),t=t.sibling;t!==null;)ud(t,e,n),t=t.sibling}var Vt=null,Gn=!1;function Wi(t,e,n){for(n=n.child;n!==null;)B0(t,e,n),n=n.sibling}function B0(t,e,n){if(ci&&typeof ci.onCommitFiberUnmount=="function")try{ci.onCommitFiberUnmount(Xl,n)}catch{}switch(n.tag){case 5:Qt||wo(n,e);case 6:var i=Vt,r=Gn;Vt=null,Wi(t,e,n),Vt=i,Gn=r,Vt!==null&&(Gn?(t=Vt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Vt.removeChild(n.stateNode));break;case 18:Vt!==null&&(Gn?(t=Vt,n=n.stateNode,t.nodeType===8?Lc(t.parentNode,n):t.nodeType===1&&Lc(t,n),Fs(t)):Lc(Vt,n.stateNode));break;case 4:i=Vt,r=Gn,Vt=n.stateNode.containerInfo,Gn=!0,Wi(t,e,n),Vt=i,Gn=r;break;case 0:case 11:case 14:case 15:if(!Qt&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var o=r,s=o.destroy;o=o.tag,s!==void 0&&(o&2||o&4)&&ad(n,e,s),r=r.next}while(r!==i)}Wi(t,e,n);break;case 1:if(!Qt&&(wo(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){Tt(n,e,a)}Wi(t,e,n);break;case 21:Wi(t,e,n);break;case 22:n.mode&1?(Qt=(i=Qt)||n.memoizedState!==null,Wi(t,e,n),Qt=i):Wi(t,e,n);break;default:Wi(t,e,n)}}function Ph(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new iy),e.forEach(function(i){var r=py.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function zn(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var o=t,s=e,a=s;e:for(;a!==null;){switch(a.tag){case 5:Vt=a.stateNode,Gn=!1;break e;case 3:Vt=a.stateNode.containerInfo,Gn=!0;break e;case 4:Vt=a.stateNode.containerInfo,Gn=!0;break e}a=a.return}if(Vt===null)throw Error(se(160));B0(o,s,r),Vt=null,Gn=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(d){Tt(r,e,d)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)H0(e,t),e=e.sibling}function H0(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(zn(e,t),ei(t),i&4){try{ws(3,t,t.return),nc(3,t)}catch(y){Tt(t,t.return,y)}try{ws(5,t,t.return)}catch(y){Tt(t,t.return,y)}}break;case 1:zn(e,t),ei(t),i&512&&n!==null&&wo(n,n.return);break;case 5:if(zn(e,t),ei(t),i&512&&n!==null&&wo(n,n.return),t.flags&32){var r=t.stateNode;try{Ds(r,"")}catch(y){Tt(t,t.return,y)}}if(i&4&&(r=t.stateNode,r!=null)){var o=t.memoizedProps,s=n!==null?n.memoizedProps:o,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&o.type==="radio"&&o.name!=null&&cg(r,o),Nu(a,s);var d=Nu(a,o);for(s=0;s<l.length;s+=2){var f=l[s],m=l[s+1];f==="style"?hg(r,m):f==="dangerouslySetInnerHTML"?fg(r,m):f==="children"?Ds(r,m):xf(r,f,m,d)}switch(a){case"input":Ru(r,o);break;case"textarea":ug(r,o);break;case"select":var p=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!o.multiple;var g=o.value;g!=null?Ro(r,!!o.multiple,g,!1):p!==!!o.multiple&&(o.defaultValue!=null?Ro(r,!!o.multiple,o.defaultValue,!0):Ro(r,!!o.multiple,o.multiple?[]:"",!1))}r[Hs]=o}catch(y){Tt(t,t.return,y)}}break;case 6:if(zn(e,t),ei(t),i&4){if(t.stateNode===null)throw Error(se(162));r=t.stateNode,o=t.memoizedProps;try{r.nodeValue=o}catch(y){Tt(t,t.return,y)}}break;case 3:if(zn(e,t),ei(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Fs(e.containerInfo)}catch(y){Tt(t,t.return,y)}break;case 4:zn(e,t),ei(t);break;case 13:zn(e,t),ei(t),r=t.child,r.flags&8192&&(o=r.memoizedState!==null,r.stateNode.isHidden=o,!o||r.alternate!==null&&r.alternate.memoizedState!==null||(Kf=Pt())),i&4&&Ph(t);break;case 22:if(f=n!==null&&n.memoizedState!==null,t.mode&1?(Qt=(d=Qt)||f,zn(e,t),Qt=d):zn(e,t),ei(t),i&8192){if(d=t.memoizedState!==null,(t.stateNode.isHidden=d)&&!f&&t.mode&1)for(be=t,f=t.child;f!==null;){for(m=be=f;be!==null;){switch(p=be,g=p.child,p.tag){case 0:case 11:case 14:case 15:ws(4,p,p.return);break;case 1:wo(p,p.return);var v=p.stateNode;if(typeof v.componentWillUnmount=="function"){i=p,n=p.return;try{e=i,v.props=e.memoizedProps,v.state=e.memoizedState,v.componentWillUnmount()}catch(y){Tt(i,n,y)}}break;case 5:wo(p,p.return);break;case 22:if(p.memoizedState!==null){Dh(m);continue}}g!==null?(g.return=p,be=g):Dh(m)}f=f.sibling}e:for(f=null,m=t;;){if(m.tag===5){if(f===null){f=m;try{r=m.stateNode,d?(o=r.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(a=m.stateNode,l=m.memoizedProps.style,s=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=pg("display",s))}catch(y){Tt(t,t.return,y)}}}else if(m.tag===6){if(f===null)try{m.stateNode.nodeValue=d?"":m.memoizedProps}catch(y){Tt(t,t.return,y)}}else if((m.tag!==22&&m.tag!==23||m.memoizedState===null||m===t)&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===t)break e;for(;m.sibling===null;){if(m.return===null||m.return===t)break e;f===m&&(f=null),m=m.return}f===m&&(f=null),m.sibling.return=m.return,m=m.sibling}}break;case 19:zn(e,t),ei(t),i&4&&Ph(t);break;case 21:break;default:zn(e,t),ei(t)}}function ei(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(z0(n)){var i=n;break e}n=n.return}throw Error(se(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ds(r,""),i.flags&=-33);var o=Rh(t);ud(t,o,r);break;case 3:case 4:var s=i.stateNode.containerInfo,a=Rh(t);cd(t,a,s);break;default:throw Error(se(161))}}catch(l){Tt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function oy(t,e,n){be=t,V0(t)}function V0(t,e,n){for(var i=(t.mode&1)!==0;be!==null;){var r=be,o=r.child;if(r.tag===22&&i){var s=r.memoizedState!==null||ba;if(!s){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Qt;a=ba;var d=Qt;if(ba=s,(Qt=l)&&!d)for(be=r;be!==null;)s=be,l=s.child,s.tag===22&&s.memoizedState!==null?Lh(r):l!==null?(l.return=s,be=l):Lh(r);for(;o!==null;)be=o,V0(o),o=o.sibling;be=r,ba=a,Qt=d}Ih(t)}else r.subtreeFlags&8772&&o!==null?(o.return=r,be=o):Ih(t)}}function Ih(t){for(;be!==null;){var e=be;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Qt||nc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Qt)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:jn(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var o=e.updateQueue;o!==null&&mh(e,o,i);break;case 3:var s=e.updateQueue;if(s!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}mh(e,s,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var d=e.alternate;if(d!==null){var f=d.memoizedState;if(f!==null){var m=f.dehydrated;m!==null&&Fs(m)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(se(163))}Qt||e.flags&512&&ld(e)}catch(p){Tt(e,e.return,p)}}if(e===t){be=null;break}if(n=e.sibling,n!==null){n.return=e.return,be=n;break}be=e.return}}function Dh(t){for(;be!==null;){var e=be;if(e===t){be=null;break}var n=e.sibling;if(n!==null){n.return=e.return,be=n;break}be=e.return}}function Lh(t){for(;be!==null;){var e=be;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{nc(4,e)}catch(l){Tt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Tt(e,r,l)}}var o=e.return;try{ld(e)}catch(l){Tt(e,o,l)}break;case 5:var s=e.return;try{ld(e)}catch(l){Tt(e,s,l)}}}catch(l){Tt(e,e.return,l)}if(e===t){be=null;break}var a=e.sibling;if(a!==null){a.return=e.return,be=a;break}be=e.return}}var sy=Math.ceil,Ul=Hi.ReactCurrentDispatcher,Xf=Hi.ReactCurrentOwner,Nn=Hi.ReactCurrentBatchConfig,Qe=0,Ht=null,Lt=null,Gt=0,yn=0,Co=_r(0),Ft=0,$s=null,Hr=0,ic=0,Yf=0,Cs=null,cn=null,Kf=0,jo=1/0,Ei=null,Fl=!1,dd=null,fr=null,Ta=!1,or=null,kl=0,Rs=0,fd=null,al=-1,ll=0;function rn(){return Qe&6?Pt():al!==-1?al:al=Pt()}function pr(t){return t.mode&1?Qe&2&&Gt!==0?Gt&-Gt:j_.transition!==null?(ll===0&&(ll=Ag()),ll):(t=ot,t!==0||(t=window.event,t=t===void 0?16:Lg(t.type)),t):1}function Yn(t,e,n,i){if(50<Rs)throw Rs=0,fd=null,Error(se(185));Qs(t,n,i),(!(Qe&2)||t!==Ht)&&(t===Ht&&(!(Qe&2)&&(ic|=n),Ft===4&&nr(t,Gt)),pn(t,i),n===1&&Qe===0&&!(e.mode&1)&&(jo=Pt()+500,Jl&&yr()))}function pn(t,e){var n=t.callbackNode;jv(t,e);var i=yl(t,t===Ht?Gt:0);if(i===0)n!==null&&Vp(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Vp(n),e===1)t.tag===0?V_(Nh.bind(null,t)):Zg(Nh.bind(null,t)),O_(function(){!(Qe&6)&&yr()}),n=null;else{switch(wg(i)){case 1:n=Mf;break;case 4:n=bg;break;case 16:n=_l;break;case 536870912:n=Tg;break;default:n=_l}n=K0(n,j0.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function j0(t,e){if(al=-1,ll=0,Qe&6)throw Error(se(327));var n=t.callbackNode;if(No()&&t.callbackNode!==n)return null;var i=yl(t,t===Ht?Gt:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Ol(t,i);else{e=i;var r=Qe;Qe|=2;var o=W0();(Ht!==t||Gt!==e)&&(Ei=null,jo=Pt()+500,Fr(t,e));do try{cy();break}catch(a){G0(t,a)}while(!0);Uf(),Ul.current=o,Qe=r,Lt!==null?e=0:(Ht=null,Gt=0,e=Ft)}if(e!==0){if(e===2&&(r=zu(t),r!==0&&(i=r,e=pd(t,r))),e===1)throw n=$s,Fr(t,0),nr(t,i),pn(t,Pt()),n;if(e===6)nr(t,i);else{if(r=t.current.alternate,!(i&30)&&!ay(r)&&(e=Ol(t,i),e===2&&(o=zu(t),o!==0&&(i=o,e=pd(t,o))),e===1))throw n=$s,Fr(t,0),nr(t,i),pn(t,Pt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(se(345));case 2:wr(t,cn,Ei);break;case 3:if(nr(t,i),(i&130023424)===i&&(e=Kf+500-Pt(),10<e)){if(yl(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){rn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=$u(wr.bind(null,t,cn,Ei),e);break}wr(t,cn,Ei);break;case 4:if(nr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var s=31-Xn(i);o=1<<s,s=e[s],s>r&&(r=s),i&=~o}if(i=r,i=Pt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*sy(i/1960))-i,10<i){t.timeoutHandle=$u(wr.bind(null,t,cn,Ei),i);break}wr(t,cn,Ei);break;case 5:wr(t,cn,Ei);break;default:throw Error(se(329))}}}return pn(t,Pt()),t.callbackNode===n?j0.bind(null,t):null}function pd(t,e){var n=Cs;return t.current.memoizedState.isDehydrated&&(Fr(t,e).flags|=256),t=Ol(t,e),t!==2&&(e=cn,cn=n,e!==null&&hd(e)),t}function hd(t){cn===null?cn=t:cn.push.apply(cn,t)}function ay(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],o=r.getSnapshot;r=r.value;try{if(!Kn(o(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function nr(t,e){for(e&=~Yf,e&=~ic,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Xn(e),i=1<<n;t[n]=-1,e&=~i}}function Nh(t){if(Qe&6)throw Error(se(327));No();var e=yl(t,0);if(!(e&1))return pn(t,Pt()),null;var n=Ol(t,e);if(t.tag!==0&&n===2){var i=zu(t);i!==0&&(e=i,n=pd(t,i))}if(n===1)throw n=$s,Fr(t,0),nr(t,e),pn(t,Pt()),n;if(n===6)throw Error(se(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,wr(t,cn,Ei),pn(t,Pt()),null}function Qf(t,e){var n=Qe;Qe|=1;try{return t(e)}finally{Qe=n,Qe===0&&(jo=Pt()+500,Jl&&yr())}}function Vr(t){or!==null&&or.tag===0&&!(Qe&6)&&No();var e=Qe;Qe|=1;var n=Nn.transition,i=ot;try{if(Nn.transition=null,ot=1,t)return t()}finally{ot=i,Nn.transition=n,Qe=e,!(Qe&6)&&yr()}}function Zf(){yn=Co.current,vt(Co)}function Fr(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,k_(n)),Lt!==null)for(n=Lt.return;n!==null;){var i=n;switch(Df(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Tl();break;case 3:Ho(),vt(dn),vt(Jt),Hf();break;case 5:Bf(i);break;case 4:Ho();break;case 13:vt(yt);break;case 19:vt(yt);break;case 10:Ff(i.type._context);break;case 22:case 23:Zf()}n=n.return}if(Ht=t,Lt=t=hr(t.current,null),Gt=yn=e,Ft=0,$s=null,Yf=ic=Hr=0,cn=Cs=null,Dr!==null){for(e=0;e<Dr.length;e++)if(n=Dr[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,o=n.pending;if(o!==null){var s=o.next;o.next=r,i.next=s}n.pending=i}Dr=null}return t}function G0(t,e){do{var n=Lt;try{if(Uf(),rl.current=Nl,Ll){for(var i=St.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Ll=!1}if(Br=0,Bt=Ut=St=null,As=!1,Gs=0,Xf.current=null,n===null||n.return===null){Ft=1,$s=e,Lt=null;break}e:{var o=t,s=n.return,a=n,l=e;if(e=Gt,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var d=l,f=a,m=f.tag;if(!(f.mode&1)&&(m===0||m===11||m===15)){var p=f.alternate;p?(f.updateQueue=p.updateQueue,f.memoizedState=p.memoizedState,f.lanes=p.lanes):(f.updateQueue=null,f.memoizedState=null)}var g=Sh(s);if(g!==null){g.flags&=-257,Mh(g,s,a,o,e),g.mode&1&&yh(o,d,e),e=g,l=d;var v=e.updateQueue;if(v===null){var y=new Set;y.add(l),e.updateQueue=y}else v.add(l);break e}else{if(!(e&1)){yh(o,d,e),Jf();break e}l=Error(se(426))}}else if(_t&&a.mode&1){var x=Sh(s);if(x!==null){!(x.flags&65536)&&(x.flags|=256),Mh(x,s,a,o,e),Lf(Vo(l,a));break e}}o=l=Vo(l,a),Ft!==4&&(Ft=2),Cs===null?Cs=[o]:Cs.push(o),o=s;do{switch(o.tag){case 3:o.flags|=65536,e&=-e,o.lanes|=e;var h=w0(o,l,e);hh(o,h);break e;case 1:a=l;var _=o.type,S=o.stateNode;if(!(o.flags&128)&&(typeof _.getDerivedStateFromError=="function"||S!==null&&typeof S.componentDidCatch=="function"&&(fr===null||!fr.has(S)))){o.flags|=65536,e&=-e,o.lanes|=e;var M=C0(o,a,e);hh(o,M);break e}}o=o.return}while(o!==null)}$0(n)}catch(w){e=w,Lt===n&&n!==null&&(Lt=n=n.return);continue}break}while(!0)}function W0(){var t=Ul.current;return Ul.current=Nl,t===null?Nl:t}function Jf(){(Ft===0||Ft===3||Ft===2)&&(Ft=4),Ht===null||!(Hr&268435455)&&!(ic&268435455)||nr(Ht,Gt)}function Ol(t,e){var n=Qe;Qe|=2;var i=W0();(Ht!==t||Gt!==e)&&(Ei=null,Fr(t,e));do try{ly();break}catch(r){G0(t,r)}while(!0);if(Uf(),Qe=n,Ul.current=i,Lt!==null)throw Error(se(261));return Ht=null,Gt=0,Ft}function ly(){for(;Lt!==null;)q0(Lt)}function cy(){for(;Lt!==null&&!Nv();)q0(Lt)}function q0(t){var e=Y0(t.alternate,t,yn);t.memoizedProps=t.pendingProps,e===null?$0(t):Lt=e,Xf.current=null}function $0(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=ny(n,e),n!==null){n.flags&=32767,Lt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Ft=6,Lt=null;return}}else if(n=ty(n,e,yn),n!==null){Lt=n;return}if(e=e.sibling,e!==null){Lt=e;return}Lt=e=t}while(e!==null);Ft===0&&(Ft=5)}function wr(t,e,n){var i=ot,r=Nn.transition;try{Nn.transition=null,ot=1,uy(t,e,n,i)}finally{Nn.transition=r,ot=i}return null}function uy(t,e,n,i){do No();while(or!==null);if(Qe&6)throw Error(se(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(se(177));t.callbackNode=null,t.callbackPriority=0;var o=n.lanes|n.childLanes;if(Gv(t,o),t===Ht&&(Lt=Ht=null,Gt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Ta||(Ta=!0,K0(_l,function(){return No(),null})),o=(n.flags&15990)!==0,n.subtreeFlags&15990||o){o=Nn.transition,Nn.transition=null;var s=ot;ot=1;var a=Qe;Qe|=4,Xf.current=null,ry(t,n),H0(n,t),P_(Wu),Sl=!!Gu,Wu=Gu=null,t.current=n,oy(n),Uv(),Qe=a,ot=s,Nn.transition=o}else t.current=n;if(Ta&&(Ta=!1,or=t,kl=r),o=t.pendingLanes,o===0&&(fr=null),Ov(n.stateNode),pn(t,Pt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Fl)throw Fl=!1,t=dd,dd=null,t;return kl&1&&t.tag!==0&&No(),o=t.pendingLanes,o&1?t===fd?Rs++:(Rs=0,fd=t):Rs=0,yr(),null}function No(){if(or!==null){var t=wg(kl),e=Nn.transition,n=ot;try{if(Nn.transition=null,ot=16>t?16:t,or===null)var i=!1;else{if(t=or,or=null,kl=0,Qe&6)throw Error(se(331));var r=Qe;for(Qe|=4,be=t.current;be!==null;){var o=be,s=o.child;if(be.flags&16){var a=o.deletions;if(a!==null){for(var l=0;l<a.length;l++){var d=a[l];for(be=d;be!==null;){var f=be;switch(f.tag){case 0:case 11:case 15:ws(8,f,o)}var m=f.child;if(m!==null)m.return=f,be=m;else for(;be!==null;){f=be;var p=f.sibling,g=f.return;if(O0(f),f===d){be=null;break}if(p!==null){p.return=g,be=p;break}be=g}}}var v=o.alternate;if(v!==null){var y=v.child;if(y!==null){v.child=null;do{var x=y.sibling;y.sibling=null,y=x}while(y!==null)}}be=o}}if(o.subtreeFlags&2064&&s!==null)s.return=o,be=s;else e:for(;be!==null;){if(o=be,o.flags&2048)switch(o.tag){case 0:case 11:case 15:ws(9,o,o.return)}var h=o.sibling;if(h!==null){h.return=o.return,be=h;break e}be=o.return}}var _=t.current;for(be=_;be!==null;){s=be;var S=s.child;if(s.subtreeFlags&2064&&S!==null)S.return=s,be=S;else e:for(s=_;be!==null;){if(a=be,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:nc(9,a)}}catch(w){Tt(a,a.return,w)}if(a===s){be=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,be=M;break e}be=a.return}}if(Qe=r,yr(),ci&&typeof ci.onPostCommitFiberRoot=="function")try{ci.onPostCommitFiberRoot(Xl,t)}catch{}i=!0}return i}finally{ot=n,Nn.transition=e}}return!1}function Uh(t,e,n){e=Vo(n,e),e=w0(t,e,1),t=dr(t,e,1),e=rn(),t!==null&&(Qs(t,1,e),pn(t,e))}function Tt(t,e,n){if(t.tag===3)Uh(t,t,n);else for(;e!==null;){if(e.tag===3){Uh(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(fr===null||!fr.has(i))){t=Vo(n,t),t=C0(e,t,1),e=dr(e,t,1),t=rn(),e!==null&&(Qs(e,1,t),pn(e,t));break}}e=e.return}}function dy(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=rn(),t.pingedLanes|=t.suspendedLanes&n,Ht===t&&(Gt&n)===n&&(Ft===4||Ft===3&&(Gt&130023424)===Gt&&500>Pt()-Kf?Fr(t,0):Yf|=n),pn(t,e)}function X0(t,e){e===0&&(t.mode&1?(e=ma,ma<<=1,!(ma&130023424)&&(ma=4194304)):e=1);var n=rn();t=Fi(t,e),t!==null&&(Qs(t,e,n),pn(t,n))}function fy(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),X0(t,n)}function py(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(se(314))}i!==null&&i.delete(e),X0(t,n)}var Y0;Y0=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||dn.current)un=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return un=!1,ey(t,e,n);un=!!(t.flags&131072)}else un=!1,_t&&e.flags&1048576&&Jg(e,Cl,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;sl(t,e),t=e.pendingProps;var r=Oo(e,Jt.current);Lo(e,n),r=jf(null,e,i,t,r,n);var o=Gf();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,fn(i)?(o=!0,Al(e)):o=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Of(e),r.updater=tc,e.stateNode=r,r._reactInternals=e,ed(e,i,t,n),e=id(null,e,i,!0,o,n)):(e.tag=0,_t&&o&&If(e),nn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(sl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=my(i),t=jn(i,t),r){case 0:e=nd(null,e,i,t,n);break e;case 1:e=Th(null,e,i,t,n);break e;case 11:e=Eh(null,e,i,t,n);break e;case 14:e=bh(null,e,i,jn(i.type,t),n);break e}throw Error(se(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:jn(i,r),nd(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:jn(i,r),Th(t,e,i,r,n);case 3:e:{if(D0(e),t===null)throw Error(se(387));i=e.pendingProps,o=e.memoizedState,r=o.element,o0(t,e),Il(e,i,null,n);var s=e.memoizedState;if(i=s.element,o.isDehydrated)if(o={element:i,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},e.updateQueue.baseState=o,e.memoizedState=o,e.flags&256){r=Vo(Error(se(423)),e),e=Ah(t,e,i,n,r);break e}else if(i!==r){r=Vo(Error(se(424)),e),e=Ah(t,e,i,n,r);break e}else for(Sn=ur(e.stateNode.containerInfo.firstChild),Mn=e,_t=!0,Wn=null,n=i0(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(zo(),i===r){e=ki(t,e,n);break e}nn(t,e,i,n)}e=e.child}return e;case 5:return s0(e),t===null&&Qu(e),i=e.type,r=e.pendingProps,o=t!==null?t.memoizedProps:null,s=r.children,qu(i,r)?s=null:o!==null&&qu(i,o)&&(e.flags|=32),I0(t,e),nn(t,e,s,n),e.child;case 6:return t===null&&Qu(e),null;case 13:return L0(t,e,n);case 4:return zf(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Bo(e,null,i,n):nn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:jn(i,r),Eh(t,e,i,r,n);case 7:return nn(t,e,e.pendingProps,n),e.child;case 8:return nn(t,e,e.pendingProps.children,n),e.child;case 12:return nn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,o=e.memoizedProps,s=r.value,mt(Rl,i._currentValue),i._currentValue=s,o!==null)if(Kn(o.value,s)){if(o.children===r.children&&!dn.current){e=ki(t,e,n);break e}}else for(o=e.child,o!==null&&(o.return=e);o!==null;){var a=o.dependencies;if(a!==null){s=o.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(o.tag===1){l=Pi(-1,n&-n),l.tag=2;var d=o.updateQueue;if(d!==null){d=d.shared;var f=d.pending;f===null?l.next=l:(l.next=f.next,f.next=l),d.pending=l}}o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),Zu(o.return,n,e),a.lanes|=n;break}l=l.next}}else if(o.tag===10)s=o.type===e.type?null:o.child;else if(o.tag===18){if(s=o.return,s===null)throw Error(se(341));s.lanes|=n,a=s.alternate,a!==null&&(a.lanes|=n),Zu(s,n,e),s=o.sibling}else s=o.child;if(s!==null)s.return=o;else for(s=o;s!==null;){if(s===e){s=null;break}if(o=s.sibling,o!==null){o.return=s.return,s=o;break}s=s.return}o=s}nn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Lo(e,n),r=Fn(r),i=i(r),e.flags|=1,nn(t,e,i,n),e.child;case 14:return i=e.type,r=jn(i,e.pendingProps),r=jn(i.type,r),bh(t,e,i,r,n);case 15:return R0(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:jn(i,r),sl(t,e),e.tag=1,fn(i)?(t=!0,Al(e)):t=!1,Lo(e,n),A0(e,i,r),ed(e,i,r,n),id(null,e,i,!0,t,n);case 19:return N0(t,e,n);case 22:return P0(t,e,n)}throw Error(se(156,e.tag))};function K0(t,e){return Eg(t,e)}function hy(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ln(t,e,n,i){return new hy(t,e,n,i)}function ep(t){return t=t.prototype,!(!t||!t.isReactComponent)}function my(t){if(typeof t=="function")return ep(t)?1:0;if(t!=null){if(t=t.$$typeof,t===_f)return 11;if(t===yf)return 14}return 2}function hr(t,e){var n=t.alternate;return n===null?(n=Ln(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function cl(t,e,n,i,r,o){var s=2;if(i=t,typeof t=="function")ep(t)&&(s=1);else if(typeof t=="string")s=5;else e:switch(t){case vo:return kr(n.children,r,o,e);case vf:s=8,r|=8;break;case bu:return t=Ln(12,n,e,r|2),t.elementType=bu,t.lanes=o,t;case Tu:return t=Ln(13,n,e,r),t.elementType=Tu,t.lanes=o,t;case Au:return t=Ln(19,n,e,r),t.elementType=Au,t.lanes=o,t;case sg:return rc(n,r,o,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case rg:s=10;break e;case og:s=9;break e;case _f:s=11;break e;case yf:s=14;break e;case Ji:s=16,i=null;break e}throw Error(se(130,t==null?t:typeof t,""))}return e=Ln(s,n,e,r),e.elementType=t,e.type=i,e.lanes=o,e}function kr(t,e,n,i){return t=Ln(7,t,i,e),t.lanes=n,t}function rc(t,e,n,i){return t=Ln(22,t,i,e),t.elementType=sg,t.lanes=n,t.stateNode={isHidden:!1},t}function Hc(t,e,n){return t=Ln(6,t,null,e),t.lanes=n,t}function Vc(t,e,n){return e=Ln(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function gy(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Mc(0),this.expirationTimes=Mc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Mc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function tp(t,e,n,i,r,o,s,a,l){return t=new gy(t,e,n,a,l),e===1?(e=1,o===!0&&(e|=8)):e=0,o=Ln(3,null,null,e),t.current=o,o.stateNode=t,o.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Of(o),t}function xy(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:xo,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function Q0(t){if(!t)return gr;t=t._reactInternals;e:{if(Xr(t)!==t||t.tag!==1)throw Error(se(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(fn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(se(171))}if(t.tag===1){var n=t.type;if(fn(n))return Qg(t,n,e)}return e}function Z0(t,e,n,i,r,o,s,a,l){return t=tp(n,i,!0,t,r,o,s,a,l),t.context=Q0(null),n=t.current,i=rn(),r=pr(n),o=Pi(i,r),o.callback=e??null,dr(n,o,r),t.current.lanes=r,Qs(t,r,i),pn(t,i),t}function oc(t,e,n,i){var r=e.current,o=rn(),s=pr(r);return n=Q0(n),e.context===null?e.context=n:e.pendingContext=n,e=Pi(o,s),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=dr(r,e,s),t!==null&&(Yn(t,r,s,o),il(t,r,s)),s}function zl(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Fh(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function np(t,e){Fh(t,e),(t=t.alternate)&&Fh(t,e)}function vy(){return null}var J0=typeof reportError=="function"?reportError:function(t){console.error(t)};function ip(t){this._internalRoot=t}sc.prototype.render=ip.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(se(409));oc(t,e,null,null)};sc.prototype.unmount=ip.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Vr(function(){oc(null,t,null,null)}),e[Ui]=null}};function sc(t){this._internalRoot=t}sc.prototype.unstable_scheduleHydration=function(t){if(t){var e=Pg();t={blockedOn:null,target:t,priority:e};for(var n=0;n<tr.length&&e!==0&&e<tr[n].priority;n++);tr.splice(n,0,t),n===0&&Dg(t)}};function rp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function ac(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function kh(){}function _y(t,e,n,i,r){if(r){if(typeof i=="function"){var o=i;i=function(){var d=zl(s);o.call(d)}}var s=Z0(e,i,t,0,null,!1,!1,"",kh);return t._reactRootContainer=s,t[Ui]=s.current,zs(t.nodeType===8?t.parentNode:t),Vr(),s}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var d=zl(l);a.call(d)}}var l=tp(t,0,!1,null,null,!1,!1,"",kh);return t._reactRootContainer=l,t[Ui]=l.current,zs(t.nodeType===8?t.parentNode:t),Vr(function(){oc(e,l,n,i)}),l}function lc(t,e,n,i,r){var o=n._reactRootContainer;if(o){var s=o;if(typeof r=="function"){var a=r;r=function(){var l=zl(s);a.call(l)}}oc(e,s,t,r)}else s=_y(n,e,t,r,i);return zl(s)}Cg=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=xs(e.pendingLanes);n!==0&&(Ef(e,n|1),pn(e,Pt()),!(Qe&6)&&(jo=Pt()+500,yr()))}break;case 13:Vr(function(){var i=Fi(t,1);if(i!==null){var r=rn();Yn(i,t,1,r)}}),np(t,1)}};bf=function(t){if(t.tag===13){var e=Fi(t,134217728);if(e!==null){var n=rn();Yn(e,t,134217728,n)}np(t,134217728)}};Rg=function(t){if(t.tag===13){var e=pr(t),n=Fi(t,e);if(n!==null){var i=rn();Yn(n,t,e,i)}np(t,e)}};Pg=function(){return ot};Ig=function(t,e){var n=ot;try{return ot=t,e()}finally{ot=n}};Fu=function(t,e,n){switch(e){case"input":if(Ru(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Zl(i);if(!r)throw Error(se(90));lg(i),Ru(i,r)}}}break;case"textarea":ug(t,n);break;case"select":e=n.value,e!=null&&Ro(t,!!n.multiple,e,!1)}};xg=Qf;vg=Vr;var yy={usingClientEntryPoint:!1,Events:[Js,Mo,Zl,mg,gg,Qf]},as={findFiberByHostInstance:Ir,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Sy={bundleType:as.bundleType,version:as.version,rendererPackageName:as.rendererPackageName,rendererConfig:as.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Hi.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Sg(t),t===null?null:t.stateNode},findFiberByHostInstance:as.findFiberByHostInstance||vy,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Aa=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Aa.isDisabled&&Aa.supportsFiber)try{Xl=Aa.inject(Sy),ci=Aa}catch{}}bn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=yy;bn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!rp(e))throw Error(se(200));return xy(t,e,null,n)};bn.createRoot=function(t,e){if(!rp(t))throw Error(se(299));var n=!1,i="",r=J0;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=tp(t,1,!1,null,null,n,!1,i,r),t[Ui]=e.current,zs(t.nodeType===8?t.parentNode:t),new ip(e)};bn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(se(188)):(t=Object.keys(t).join(","),Error(se(268,t)));return t=Sg(e),t=t===null?null:t.stateNode,t};bn.flushSync=function(t){return Vr(t)};bn.hydrate=function(t,e,n){if(!ac(e))throw Error(se(200));return lc(null,t,e,!0,n)};bn.hydrateRoot=function(t,e,n){if(!rp(t))throw Error(se(405));var i=n!=null&&n.hydratedSources||null,r=!1,o="",s=J0;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),e=Z0(e,null,t,1,n??null,r,!1,o,s),t[Ui]=e.current,zs(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new sc(e)};bn.render=function(t,e,n){if(!ac(e))throw Error(se(200));return lc(null,t,e,!1,n)};bn.unmountComponentAtNode=function(t){if(!ac(t))throw Error(se(40));return t._reactRootContainer?(Vr(function(){lc(null,null,t,!1,function(){t._reactRootContainer=null,t[Ui]=null})}),!0):!1};bn.unstable_batchedUpdates=Qf;bn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!ac(n))throw Error(se(200));if(t==null||t._reactInternals===void 0)throw Error(se(38));return lc(t,e,n,!1,i)};bn.version="18.3.1-next-f1338f8080-20240426";function ex(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ex)}catch(t){console.error(t)}}ex(),eg.exports=bn;var My=eg.exports,tx,Oh=My;tx=Oh.createRoot,Oh.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const op="184",Ey=0,zh=1,by=2,ul=1,Ty=2,_s=3,xr=0,hn=1,Ti=2,Ii=0,Uo=1,Bh=2,Hh=3,Vh=4,Ay=5,Rr=100,wy=101,Cy=102,Ry=103,Py=104,Iy=200,Dy=201,Ly=202,Ny=203,md=204,gd=205,Uy=206,Fy=207,ky=208,Oy=209,zy=210,By=211,Hy=212,Vy=213,jy=214,xd=0,vd=1,_d=2,Go=3,yd=4,Sd=5,Md=6,Ed=7,nx=0,Gy=1,Wy=2,di=0,ix=1,rx=2,ox=3,sx=4,ax=5,lx=6,cx=7,ux=300,jr=301,Wo=302,jc=303,Gc=304,cc=306,bd=1e3,Ci=1001,Td=1002,jt=1003,qy=1004,wa=1005,Zt=1006,Wc=1007,Nr=1008,Dn=1009,dx=1010,fx=1011,Xs=1012,sp=1013,pi=1014,si=1015,Oi=1016,ap=1017,lp=1018,Ys=1020,px=35902,hx=35899,mx=1021,gx=1022,$n=1023,zi=1026,Ur=1027,xx=1028,cp=1029,Gr=1030,up=1031,dp=1033,dl=33776,fl=33777,pl=33778,hl=33779,Ad=35840,wd=35841,Cd=35842,Rd=35843,Pd=36196,Id=37492,Dd=37496,Ld=37488,Nd=37489,Bl=37490,Ud=37491,Fd=37808,kd=37809,Od=37810,zd=37811,Bd=37812,Hd=37813,Vd=37814,jd=37815,Gd=37816,Wd=37817,qd=37818,$d=37819,Xd=37820,Yd=37821,Kd=36492,Qd=36494,Zd=36495,Jd=36283,ef=36284,Hl=36285,tf=36286,$y=3200,jh=0,Xy=1,ir="",Cn="srgb",Vl="srgb-linear",jl="linear",rt="srgb",Jr=7680,Gh=519,Yy=512,Ky=513,Qy=514,fp=515,Zy=516,Jy=517,pp=518,eS=519,Wh=35044,qh="300 es",ai=2e3,Gl=2001;function tS(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Wl(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function nS(){const t=Wl("canvas");return t.style.display="block",t}const $h={};function Xh(...t){const e="THREE."+t.shift();console.log(e,...t)}function vx(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Ne(...t){t=vx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function Ke(...t){t=vx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function nf(...t){const e=t.join(" ");e in $h||($h[e]=!0,Ne(...t))}function iS(t,e,n){return new Promise(function(i,r){function o(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(o,n);break;default:i()}}setTimeout(o,n)})}const rS={[xd]:vd,[_d]:Md,[yd]:Ed,[Go]:Sd,[vd]:xd,[Md]:_d,[Ed]:yd,[Sd]:Go};class Yr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const o=r.indexOf(n);o!==-1&&r.splice(o,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let o=0,s=r.length;o<s;o++)r[o].call(this,e);e.target=null}}}const Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qc=Math.PI/180,rf=180/Math.PI;function ta(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yt[t&255]+Yt[t>>8&255]+Yt[t>>16&255]+Yt[t>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[n&63|128]+Yt[n>>8&255]+"-"+Yt[n>>16&255]+Yt[n>>24&255]+Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]).toLowerCase()}function Xe(t,e,n){return Math.max(e,Math.min(n,t))}function oS(t,e){return(t%e+e)%e}function $c(t,e,n){return(1-n)*t+n*e}function ls(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function ln(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const xp=class xp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Xe(this.x,e.x,n.x),this.y=Xe(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Xe(this.x,e,n),this.y=Xe(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Xe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),o=this.x-e.x,s=this.y-e.y;return this.x=o*i-s*r+e.x,this.y=o*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xp.prototype.isVector2=!0;let ct=xp;class Zo{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,o,s,a){let l=i[r+0],d=i[r+1],f=i[r+2],m=i[r+3],p=o[s+0],g=o[s+1],v=o[s+2],y=o[s+3];if(m!==y||l!==p||d!==g||f!==v){let x=l*p+d*g+f*v+m*y;x<0&&(p=-p,g=-g,v=-v,y=-y,x=-x);let h=1-a;if(x<.9995){const _=Math.acos(x),S=Math.sin(_);h=Math.sin(h*_)/S,a=Math.sin(a*_)/S,l=l*h+p*a,d=d*h+g*a,f=f*h+v*a,m=m*h+y*a}else{l=l*h+p*a,d=d*h+g*a,f=f*h+v*a,m=m*h+y*a;const _=1/Math.sqrt(l*l+d*d+f*f+m*m);l*=_,d*=_,f*=_,m*=_}}e[n]=l,e[n+1]=d,e[n+2]=f,e[n+3]=m}static multiplyQuaternionsFlat(e,n,i,r,o,s){const a=i[r],l=i[r+1],d=i[r+2],f=i[r+3],m=o[s],p=o[s+1],g=o[s+2],v=o[s+3];return e[n]=a*v+f*m+l*g-d*p,e[n+1]=l*v+f*p+d*m-a*g,e[n+2]=d*v+f*g+a*p-l*m,e[n+3]=f*v-a*m-l*p-d*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,o=e._z,s=e._order,a=Math.cos,l=Math.sin,d=a(i/2),f=a(r/2),m=a(o/2),p=l(i/2),g=l(r/2),v=l(o/2);switch(s){case"XYZ":this._x=p*f*m+d*g*v,this._y=d*g*m-p*f*v,this._z=d*f*v+p*g*m,this._w=d*f*m-p*g*v;break;case"YXZ":this._x=p*f*m+d*g*v,this._y=d*g*m-p*f*v,this._z=d*f*v-p*g*m,this._w=d*f*m+p*g*v;break;case"ZXY":this._x=p*f*m-d*g*v,this._y=d*g*m+p*f*v,this._z=d*f*v+p*g*m,this._w=d*f*m-p*g*v;break;case"ZYX":this._x=p*f*m-d*g*v,this._y=d*g*m+p*f*v,this._z=d*f*v-p*g*m,this._w=d*f*m+p*g*v;break;case"YZX":this._x=p*f*m+d*g*v,this._y=d*g*m+p*f*v,this._z=d*f*v-p*g*m,this._w=d*f*m-p*g*v;break;case"XZY":this._x=p*f*m-d*g*v,this._y=d*g*m-p*f*v,this._z=d*f*v+p*g*m,this._w=d*f*m+p*g*v;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],o=n[8],s=n[1],a=n[5],l=n[9],d=n[2],f=n[6],m=n[10],p=i+a+m;if(p>0){const g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(f-l)*g,this._y=(o-d)*g,this._z=(s-r)*g}else if(i>a&&i>m){const g=2*Math.sqrt(1+i-a-m);this._w=(f-l)/g,this._x=.25*g,this._y=(r+s)/g,this._z=(o+d)/g}else if(a>m){const g=2*Math.sqrt(1+a-i-m);this._w=(o-d)/g,this._x=(r+s)/g,this._y=.25*g,this._z=(l+f)/g}else{const g=2*Math.sqrt(1+m-i-a);this._w=(s-r)/g,this._x=(o+d)/g,this._y=(l+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,o=e._z,s=e._w,a=n._x,l=n._y,d=n._z,f=n._w;return this._x=i*f+s*a+r*d-o*l,this._y=r*f+s*l+o*a-i*d,this._z=o*f+s*d+i*l-r*a,this._w=s*f-i*a-r*l-o*d,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,o=e._z,s=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,o=-o,s=-s,a=-a);let l=1-n;if(a<.9995){const d=Math.acos(a),f=Math.sin(d);l=Math.sin(l*d)/f,n=Math.sin(n*d)/f,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+o*n,this._w=this._w*l+s*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+o*n,this._w=this._w*l+s*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),o*Math.sin(n),o*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const vp=class vp{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Yh.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Yh.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*n+o[3]*i+o[6]*r,this.y=o[1]*n+o[4]*i+o[7]*r,this.z=o[2]*n+o[5]*i+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,o=e.elements,s=1/(o[3]*n+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*n+o[4]*i+o[8]*r+o[12])*s,this.y=(o[1]*n+o[5]*i+o[9]*r+o[13])*s,this.z=(o[2]*n+o[6]*i+o[10]*r+o[14])*s,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,o=e.x,s=e.y,a=e.z,l=e.w,d=2*(s*r-a*i),f=2*(a*n-o*r),m=2*(o*i-s*n);return this.x=n+l*d+s*m-a*f,this.y=i+l*f+a*d-o*m,this.z=r+l*m+o*f-s*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r,this.y=o[1]*n+o[5]*i+o[9]*r,this.z=o[2]*n+o[6]*i+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Xe(this.x,e.x,n.x),this.y=Xe(this.y,e.y,n.y),this.z=Xe(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Xe(this.x,e,n),this.y=Xe(this.y,e,n),this.z=Xe(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,o=e.z,s=n.x,a=n.y,l=n.z;return this.x=r*l-o*a,this.y=o*s-i*l,this.z=i*a-r*s,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Xc.copy(this).projectOnVector(e),this.sub(Xc)}reflect(e){return this.sub(Xc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Xe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vp.prototype.isVector3=!0;let W=vp;const Xc=new W,Yh=new Zo,_p=class _p{constructor(e,n,i,r,o,s,a,l,d){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,o,s,a,l,d)}set(e,n,i,r,o,s,a,l,d){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=n,f[4]=o,f[5]=l,f[6]=i,f[7]=s,f[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,o=this.elements,s=i[0],a=i[3],l=i[6],d=i[1],f=i[4],m=i[7],p=i[2],g=i[5],v=i[8],y=r[0],x=r[3],h=r[6],_=r[1],S=r[4],M=r[7],w=r[2],A=r[5],R=r[8];return o[0]=s*y+a*_+l*w,o[3]=s*x+a*S+l*A,o[6]=s*h+a*M+l*R,o[1]=d*y+f*_+m*w,o[4]=d*x+f*S+m*A,o[7]=d*h+f*M+m*R,o[2]=p*y+g*_+v*w,o[5]=p*x+g*S+v*A,o[8]=p*h+g*M+v*R,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],d=e[7],f=e[8];return n*s*f-n*a*d-i*o*f+i*a*l+r*o*d-r*s*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],d=e[7],f=e[8],m=f*s-a*d,p=a*l-f*o,g=d*o-s*l,v=n*m+i*p+r*g;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/v;return e[0]=m*y,e[1]=(r*d-f*i)*y,e[2]=(a*i-r*s)*y,e[3]=p*y,e[4]=(f*n-r*l)*y,e[5]=(r*o-a*n)*y,e[6]=g*y,e[7]=(i*l-d*n)*y,e[8]=(s*n-i*o)*y,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,o,s,a){const l=Math.cos(o),d=Math.sin(o);return this.set(i*l,i*d,-i*(l*s+d*a)+s+e,-r*d,r*l,-r*(-d*s+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(Yc.makeScale(e,n)),this}rotate(e){return this.premultiply(Yc.makeRotation(-e)),this}translate(e,n){return this.premultiply(Yc.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};_p.prototype.isMatrix3=!0;let ke=_p;const Yc=new ke,Kh=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qh=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sS(){const t={enabled:!0,workingColorSpace:Vl,spaces:{},convert:function(r,o,s){return this.enabled===!1||o===s||!o||!s||(this.spaces[o].transfer===rt&&(r.r=Di(r.r),r.g=Di(r.g),r.b=Di(r.b)),this.spaces[o].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===rt&&(r.r=Fo(r.r),r.g=Fo(r.g),r.b=Fo(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ir?jl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,s){return r.copy(this.spaces[o].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,o){return nf("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(r,o)},toWorkingColorSpace:function(r,o){return nf("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(r,o)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Vl]:{primaries:e,whitePoint:i,transfer:jl,toXYZ:Kh,fromXYZ:Qh,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:e,whitePoint:i,transfer:rt,toXYZ:Kh,fromXYZ:Qh,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),t}const $e=sS();function Di(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Fo(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let eo;class aS{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{eo===void 0&&(eo=Wl("canvas")),eo.width=e.width,eo.height=e.height;const r=eo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=eo}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Wl("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),o=r.data;for(let s=0;s<o.length;s++)o[s]=Di(o[s]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Di(n[i]/255)*255):n[i]=Di(n[i]);return{data:n,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let lS=0;class hp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lS++}),this.uuid=ta(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let s=0,a=r.length;s<a;s++)r[s].isDataTexture?o.push(Kc(r[s].image)):o.push(Kc(r[s]))}else o=Kc(r);i.url=o}return n||(e.images[this.uuid]=i),i}}function Kc(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?aS.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}let cS=0;const Qc=new W;class on extends Yr{constructor(e=on.DEFAULT_IMAGE,n=on.DEFAULT_MAPPING,i=Ci,r=Ci,o=Zt,s=Nr,a=$n,l=Dn,d=on.DEFAULT_ANISOTROPY,f=ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cS++}),this.uuid=ta(),this.name="",this.source=new hp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=s,this.anisotropy=d,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Qc).x}get height(){return this.source.getSize(Qc).y}get depth(){return this.source.getSize(Qc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Ne(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Ne(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ux)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bd:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case Td:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bd:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case Td:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=ux;on.DEFAULT_ANISOTROPY=1;const yp=class yp{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,o=this.w,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r+s[12]*o,this.y=s[1]*n+s[5]*i+s[9]*r+s[13]*o,this.z=s[2]*n+s[6]*i+s[10]*r+s[14]*o,this.w=s[3]*n+s[7]*i+s[11]*r+s[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,o;const l=e.elements,d=l[0],f=l[4],m=l[8],p=l[1],g=l[5],v=l[9],y=l[2],x=l[6],h=l[10];if(Math.abs(f-p)<.01&&Math.abs(m-y)<.01&&Math.abs(v-x)<.01){if(Math.abs(f+p)<.1&&Math.abs(m+y)<.1&&Math.abs(v+x)<.1&&Math.abs(d+g+h-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const S=(d+1)/2,M=(g+1)/2,w=(h+1)/2,A=(f+p)/4,R=(m+y)/4,E=(v+x)/4;return S>M&&S>w?S<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(S),r=A/i,o=R/i):M>w?M<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(M),i=A/r,o=E/r):w<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(w),i=R/o,r=E/o),this.set(i,r,o,n),this}let _=Math.sqrt((x-v)*(x-v)+(m-y)*(m-y)+(p-f)*(p-f));return Math.abs(_)<.001&&(_=1),this.x=(x-v)/_,this.y=(m-y)/_,this.z=(p-f)/_,this.w=Math.acos((d+g+h-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Xe(this.x,e.x,n.x),this.y=Xe(this.y,e.y,n.y),this.z=Xe(this.z,e.z,n.z),this.w=Xe(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Xe(this.x,e,n),this.y=Xe(this.y,e,n),this.z=Xe(this.z,e,n),this.w=Xe(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yp.prototype.isVector4=!0;let It=yp;class uS extends Yr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new It(0,0,e,n),this.scissorTest=!1,this.viewport=new It(0,0,e,n),this.textures=[];const r={width:e,height:n,depth:i.depth},o=new on(r),s=i.count;for(let a=0;a<s;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const n={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new hp(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fi extends uS{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class _x extends on{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class dS extends on{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ql=class ql{constructor(e,n,i,r,o,s,a,l,d,f,m,p,g,v,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,o,s,a,l,d,f,m,p,g,v,y,x)}set(e,n,i,r,o,s,a,l,d,f,m,p,g,v,y,x){const h=this.elements;return h[0]=e,h[4]=n,h[8]=i,h[12]=r,h[1]=o,h[5]=s,h[9]=a,h[13]=l,h[2]=d,h[6]=f,h[10]=m,h[14]=p,h[3]=g,h[7]=v,h[11]=y,h[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ql().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinant()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const n=this.elements,i=e.elements,r=1/to.setFromMatrixColumn(e,0).length(),o=1/to.setFromMatrixColumn(e,1).length(),s=1/to.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*o,n[5]=i[5]*o,n[6]=i[6]*o,n[7]=0,n[8]=i[8]*s,n[9]=i[9]*s,n[10]=i[10]*s,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,o=e.z,s=Math.cos(i),a=Math.sin(i),l=Math.cos(r),d=Math.sin(r),f=Math.cos(o),m=Math.sin(o);if(e.order==="XYZ"){const p=s*f,g=s*m,v=a*f,y=a*m;n[0]=l*f,n[4]=-l*m,n[8]=d,n[1]=g+v*d,n[5]=p-y*d,n[9]=-a*l,n[2]=y-p*d,n[6]=v+g*d,n[10]=s*l}else if(e.order==="YXZ"){const p=l*f,g=l*m,v=d*f,y=d*m;n[0]=p+y*a,n[4]=v*a-g,n[8]=s*d,n[1]=s*m,n[5]=s*f,n[9]=-a,n[2]=g*a-v,n[6]=y+p*a,n[10]=s*l}else if(e.order==="ZXY"){const p=l*f,g=l*m,v=d*f,y=d*m;n[0]=p-y*a,n[4]=-s*m,n[8]=v+g*a,n[1]=g+v*a,n[5]=s*f,n[9]=y-p*a,n[2]=-s*d,n[6]=a,n[10]=s*l}else if(e.order==="ZYX"){const p=s*f,g=s*m,v=a*f,y=a*m;n[0]=l*f,n[4]=v*d-g,n[8]=p*d+y,n[1]=l*m,n[5]=y*d+p,n[9]=g*d-v,n[2]=-d,n[6]=a*l,n[10]=s*l}else if(e.order==="YZX"){const p=s*l,g=s*d,v=a*l,y=a*d;n[0]=l*f,n[4]=y-p*m,n[8]=v*m+g,n[1]=m,n[5]=s*f,n[9]=-a*f,n[2]=-d*f,n[6]=g*m+v,n[10]=p-y*m}else if(e.order==="XZY"){const p=s*l,g=s*d,v=a*l,y=a*d;n[0]=l*f,n[4]=-m,n[8]=d*f,n[1]=p*m+y,n[5]=s*f,n[9]=g*m-v,n[2]=v*m-g,n[6]=a*f,n[10]=y*m+p}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fS,e,pS)}lookAt(e,n,i){const r=this.elements;return vn.subVectors(e,n),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),qi.crossVectors(i,vn),qi.lengthSq()===0&&(Math.abs(i.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),qi.crossVectors(i,vn)),qi.normalize(),Ca.crossVectors(vn,qi),r[0]=qi.x,r[4]=Ca.x,r[8]=vn.x,r[1]=qi.y,r[5]=Ca.y,r[9]=vn.y,r[2]=qi.z,r[6]=Ca.z,r[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,o=this.elements,s=i[0],a=i[4],l=i[8],d=i[12],f=i[1],m=i[5],p=i[9],g=i[13],v=i[2],y=i[6],x=i[10],h=i[14],_=i[3],S=i[7],M=i[11],w=i[15],A=r[0],R=r[4],E=r[8],P=r[12],N=r[1],L=r[5],V=r[9],Y=r[13],Z=r[2],I=r[6],B=r[10],k=r[14],D=r[3],z=r[7],K=r[11],oe=r[15];return o[0]=s*A+a*N+l*Z+d*D,o[4]=s*R+a*L+l*I+d*z,o[8]=s*E+a*V+l*B+d*K,o[12]=s*P+a*Y+l*k+d*oe,o[1]=f*A+m*N+p*Z+g*D,o[5]=f*R+m*L+p*I+g*z,o[9]=f*E+m*V+p*B+g*K,o[13]=f*P+m*Y+p*k+g*oe,o[2]=v*A+y*N+x*Z+h*D,o[6]=v*R+y*L+x*I+h*z,o[10]=v*E+y*V+x*B+h*K,o[14]=v*P+y*Y+x*k+h*oe,o[3]=_*A+S*N+M*Z+w*D,o[7]=_*R+S*L+M*I+w*z,o[11]=_*E+S*V+M*B+w*K,o[15]=_*P+S*Y+M*k+w*oe,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],o=e[12],s=e[1],a=e[5],l=e[9],d=e[13],f=e[2],m=e[6],p=e[10],g=e[14],v=e[3],y=e[7],x=e[11],h=e[15],_=l*g-d*p,S=a*g-d*m,M=a*p-l*m,w=s*g-d*f,A=s*p-l*f,R=s*m-a*f;return n*(y*_-x*S+h*M)-i*(v*_-x*w+h*A)+r*(v*S-y*w+h*R)-o*(v*M-y*A+x*R)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],d=e[7],f=e[8],m=e[9],p=e[10],g=e[11],v=e[12],y=e[13],x=e[14],h=e[15],_=n*a-i*s,S=n*l-r*s,M=n*d-o*s,w=i*l-r*a,A=i*d-o*a,R=r*d-o*l,E=f*y-m*v,P=f*x-p*v,N=f*h-g*v,L=m*x-p*y,V=m*h-g*y,Y=p*h-g*x,Z=_*Y-S*V+M*L+w*N-A*P+R*E;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/Z;return e[0]=(a*Y-l*V+d*L)*I,e[1]=(r*V-i*Y-o*L)*I,e[2]=(y*R-x*A+h*w)*I,e[3]=(p*A-m*R-g*w)*I,e[4]=(l*N-s*Y-d*P)*I,e[5]=(n*Y-r*N+o*P)*I,e[6]=(x*M-v*R-h*S)*I,e[7]=(f*R-p*M+g*S)*I,e[8]=(s*V-a*N+d*E)*I,e[9]=(i*N-n*V-o*E)*I,e[10]=(v*A-y*M+h*_)*I,e[11]=(m*M-f*A-g*_)*I,e[12]=(a*P-s*L-l*E)*I,e[13]=(n*L-i*P+r*E)*I,e[14]=(y*S-v*w-x*_)*I,e[15]=(f*w-m*S+p*_)*I,this}scale(e){const n=this.elements,i=e.x,r=e.y,o=e.z;return n[0]*=i,n[4]*=r,n[8]*=o,n[1]*=i,n[5]*=r,n[9]*=o,n[2]*=i,n[6]*=r,n[10]*=o,n[3]*=i,n[7]*=r,n[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),o=1-i,s=e.x,a=e.y,l=e.z,d=o*s,f=o*a;return this.set(d*s+i,d*a-r*l,d*l+r*a,0,d*a+r*l,f*a+i,f*l-r*s,0,d*l-r*a,f*l+r*s,o*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,o,s){return this.set(1,i,o,0,e,1,s,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,o=n._x,s=n._y,a=n._z,l=n._w,d=o+o,f=s+s,m=a+a,p=o*d,g=o*f,v=o*m,y=s*f,x=s*m,h=a*m,_=l*d,S=l*f,M=l*m,w=i.x,A=i.y,R=i.z;return r[0]=(1-(y+h))*w,r[1]=(g+M)*w,r[2]=(v-S)*w,r[3]=0,r[4]=(g-M)*A,r[5]=(1-(p+h))*A,r[6]=(x+_)*A,r[7]=0,r[8]=(v+S)*R,r[9]=(x-_)*R,r[10]=(1-(p+y))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const o=this.determinant();if(o===0)return i.set(1,1,1),n.identity(),this;let s=to.set(r[0],r[1],r[2]).length();const a=to.set(r[4],r[5],r[6]).length(),l=to.set(r[8],r[9],r[10]).length();o<0&&(s=-s),Bn.copy(this);const d=1/s,f=1/a,m=1/l;return Bn.elements[0]*=d,Bn.elements[1]*=d,Bn.elements[2]*=d,Bn.elements[4]*=f,Bn.elements[5]*=f,Bn.elements[6]*=f,Bn.elements[8]*=m,Bn.elements[9]*=m,Bn.elements[10]*=m,n.setFromRotationMatrix(Bn),i.x=s,i.y=a,i.z=l,this}makePerspective(e,n,i,r,o,s,a=ai,l=!1){const d=this.elements,f=2*o/(n-e),m=2*o/(i-r),p=(n+e)/(n-e),g=(i+r)/(i-r);let v,y;if(l)v=o/(s-o),y=s*o/(s-o);else if(a===ai)v=-(s+o)/(s-o),y=-2*s*o/(s-o);else if(a===Gl)v=-s/(s-o),y=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return d[0]=f,d[4]=0,d[8]=p,d[12]=0,d[1]=0,d[5]=m,d[9]=g,d[13]=0,d[2]=0,d[6]=0,d[10]=v,d[14]=y,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,n,i,r,o,s,a=ai,l=!1){const d=this.elements,f=2/(n-e),m=2/(i-r),p=-(n+e)/(n-e),g=-(i+r)/(i-r);let v,y;if(l)v=1/(s-o),y=s/(s-o);else if(a===ai)v=-2/(s-o),y=-(s+o)/(s-o);else if(a===Gl)v=-1/(s-o),y=-o/(s-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return d[0]=f,d[4]=0,d[8]=0,d[12]=p,d[1]=0,d[5]=m,d[9]=0,d[13]=g,d[2]=0,d[6]=0,d[10]=v,d[14]=y,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};ql.prototype.isMatrix4=!0;let Nt=ql;const to=new W,Bn=new Nt,fS=new W(0,0,0),pS=new W(1,1,1),qi=new W,Ca=new W,vn=new W,Zh=new Nt,Jh=new Zo;class Wr{constructor(e=0,n=0,i=0,r=Wr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,o=r[0],s=r[4],a=r[8],l=r[1],d=r[5],f=r[9],m=r[2],p=r[6],g=r[10];switch(n){case"XYZ":this._y=Math.asin(Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(p,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,d)):(this._y=Math.atan2(-m,o),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-s,d)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Xe(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-s,d));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,d),this._y=Math.atan2(-m,o)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Xe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,d),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-f,g),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Zh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zh,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Jh.setFromEuler(this),this.setFromQuaternion(Jh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wr.DEFAULT_ORDER="XYZ";class yx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let hS=0;const em=new W,no=new Zo,vi=new Nt,Ra=new W,cs=new W,mS=new W,gS=new Zo,tm=new W(1,0,0),nm=new W(0,1,0),im=new W(0,0,1),rm={type:"added"},xS={type:"removed"},io={type:"childadded",child:null},Zc={type:"childremoved",child:null};class mn extends Yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hS++}),this.uuid=ta(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mn.DEFAULT_UP.clone();const e=new W,n=new Wr,i=new Zo,r=new W(1,1,1);function o(){i.setFromEuler(n,!1)}function s(){n.setFromQuaternion(i,void 0,!1)}n._onChange(o),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Nt},normalMatrix:{value:new ke}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=mn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return no.setFromAxisAngle(e,n),this.quaternion.multiply(no),this}rotateOnWorldAxis(e,n){return no.setFromAxisAngle(e,n),this.quaternion.premultiply(no),this}rotateX(e){return this.rotateOnAxis(tm,e)}rotateY(e){return this.rotateOnAxis(nm,e)}rotateZ(e){return this.rotateOnAxis(im,e)}translateOnAxis(e,n){return em.copy(e).applyQuaternion(this.quaternion),this.position.add(em.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(tm,e)}translateY(e){return this.translateOnAxis(nm,e)}translateZ(e){return this.translateOnAxis(im,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Ra.copy(e):Ra.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(cs,Ra,this.up):vi.lookAt(Ra,cs,this.up),this.quaternion.setFromRotationMatrix(vi),r&&(vi.extractRotation(r.matrixWorld),no.setFromRotationMatrix(vi),this.quaternion.premultiply(no.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rm),io.child=e,this.dispatchEvent(io),io.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(xS),Zc.child=e,this.dispatchEvent(Zc),Zc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rm),io.child=e,this.dispatchEvent(io),io.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const s=this.children[i].getObjectByProperty(e,n);if(s!==void 0)return s}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,e,mS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,gS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,o=this.matrix.elements;o[12]+=n-o[0]*n-o[4]*i-o[8]*r,o[13]+=i-o[1]*n-o[5]*i-o[9]*r,o[14]+=r-o[2]*n-o[6]*i-o[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let d=0,f=l.length;d<f;d++){const m=l[d];o(e.shapes,m)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,d=this.material.length;l<d;l++)a.push(o(e.materials,this.material[l]));r.material=a}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(o(e.animations,l))}}if(n){const a=s(e.geometries),l=s(e.materials),d=s(e.textures),f=s(e.images),m=s(e.shapes),p=s(e.skeletons),g=s(e.animations),v=s(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),d.length>0&&(i.textures=d),f.length>0&&(i.images=f),m.length>0&&(i.shapes=m),p.length>0&&(i.skeletons=p),g.length>0&&(i.animations=g),v.length>0&&(i.nodes=v)}return i.object=r,i;function s(a){const l=[];for(const d in a){const f=a[d];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}mn.DEFAULT_UP=new W(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Pa extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vS={type:"move"};class Jc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,o=null,s=null;const a=this._targetRay,l=this._grip,d=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(d&&e.hand){s=!0;for(const y of e.hand.values()){const x=n.getJointPose(y,i),h=this._getHandJoint(d,y);x!==null&&(h.matrix.fromArray(x.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=x.radius),h.visible=x!==null}const f=d.joints["index-finger-tip"],m=d.joints["thumb-tip"],p=f.position.distanceTo(m.position),g=.02,v=.005;d.inputState.pinching&&p>g+v?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&p<=g-v&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=n.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vS)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=o!==null),d!==null&&(d.visible=s!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Pa;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const Sx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function eu(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class et{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=$e.workingColorSpace){return this.r=e,this.g=n,this.b=i,$e.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=$e.workingColorSpace){if(e=oS(e,1),n=Xe(n,0,1),i=Xe(i,0,1),n===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+n):i+n-i*n,s=2*i-o;this.r=eu(s,o,e+1/3),this.g=eu(s,o,e),this.b=eu(s,o,e-1/3)}return $e.colorSpaceToWorking(this,r),this}setStyle(e,n=Cn){function i(o){o!==void 0&&parseFloat(o)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const s=r[1],a=r[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,n);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,n);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,n);break;default:Ne("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=r[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,n);if(s===6)return this.setHex(parseInt(o,16),n);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Cn){const i=Sx[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=Fo(e.r),this.g=Fo(e.g),this.b=Fo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return $e.workingToColorSpace(Kt.copy(this),e),Math.round(Xe(Kt.r*255,0,255))*65536+Math.round(Xe(Kt.g*255,0,255))*256+Math.round(Xe(Kt.b*255,0,255))}getHexString(e=Cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=$e.workingColorSpace){$e.workingToColorSpace(Kt.copy(this),n);const i=Kt.r,r=Kt.g,o=Kt.b,s=Math.max(i,r,o),a=Math.min(i,r,o);let l,d;const f=(a+s)/2;if(a===s)l=0,d=0;else{const m=s-a;switch(d=f<=.5?m/(s+a):m/(2-s-a),s){case i:l=(r-o)/m+(r<o?6:0);break;case r:l=(o-i)/m+2;break;case o:l=(i-r)/m+4;break}l/=6}return e.h=l,e.s=d,e.l=f,e}getRGB(e,n=$e.workingColorSpace){return $e.workingToColorSpace(Kt.copy(this),n),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=Cn){$e.workingToColorSpace(Kt.copy(this),e);const n=Kt.r,i=Kt.g,r=Kt.b;return e!==Cn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL($i),this.setHSL($i.h+e,$i.s+n,$i.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL($i),e.getHSL(Ia);const i=$c($i.h,Ia.h,n),r=$c($i.s,Ia.s,n),o=$c($i.l,Ia.l,n);return this.setHSL(i,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,o=e.elements;return this.r=o[0]*n+o[3]*i+o[6]*r,this.g=o[1]*n+o[4]*i+o[7]*r,this.b=o[2]*n+o[5]*i+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Kt=new et;et.NAMES=Sx;class _S extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wr,this.environmentIntensity=1,this.environmentRotation=new Wr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Hn=new W,_i=new W,tu=new W,yi=new W,ro=new W,oo=new W,om=new W,nu=new W,iu=new W,ru=new W,ou=new It,su=new It,au=new It;class qn{constructor(e=new W,n=new W,i=new W){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Hn.subVectors(e,n),r.cross(Hn);const o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,n,i,r,o){Hn.subVectors(r,n),_i.subVectors(i,n),tu.subVectors(e,n);const s=Hn.dot(Hn),a=Hn.dot(_i),l=Hn.dot(tu),d=_i.dot(_i),f=_i.dot(tu),m=s*d-a*a;if(m===0)return o.set(0,0,0),null;const p=1/m,g=(d*l-a*f)*p,v=(s*f-a*l)*p;return o.set(1-g-v,v,g)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,n,i,r,o,s,a,l){return this.getBarycoord(e,n,i,r,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,yi.x),l.addScaledVector(s,yi.y),l.addScaledVector(a,yi.z),l)}static getInterpolatedAttribute(e,n,i,r,o,s){return ou.setScalar(0),su.setScalar(0),au.setScalar(0),ou.fromBufferAttribute(e,n),su.fromBufferAttribute(e,i),au.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(ou,o.x),s.addScaledVector(su,o.y),s.addScaledVector(au,o.z),s}static isFrontFacing(e,n,i,r){return Hn.subVectors(i,n),_i.subVectors(e,n),Hn.cross(_i).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Hn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return qn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return qn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,o){return qn.getInterpolation(e,this.a,this.b,this.c,n,i,r,o)}containsPoint(e){return qn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return qn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,o=this.c;let s,a;ro.subVectors(r,i),oo.subVectors(o,i),nu.subVectors(e,i);const l=ro.dot(nu),d=oo.dot(nu);if(l<=0&&d<=0)return n.copy(i);iu.subVectors(e,r);const f=ro.dot(iu),m=oo.dot(iu);if(f>=0&&m<=f)return n.copy(r);const p=l*m-f*d;if(p<=0&&l>=0&&f<=0)return s=l/(l-f),n.copy(i).addScaledVector(ro,s);ru.subVectors(e,o);const g=ro.dot(ru),v=oo.dot(ru);if(v>=0&&g<=v)return n.copy(o);const y=g*d-l*v;if(y<=0&&d>=0&&v<=0)return a=d/(d-v),n.copy(i).addScaledVector(oo,a);const x=f*v-g*m;if(x<=0&&m-f>=0&&g-v>=0)return om.subVectors(o,r),a=(m-f)/(m-f+(g-v)),n.copy(r).addScaledVector(om,a);const h=1/(x+y+p);return s=y*h,a=p*h,n.copy(i).addScaledVector(ro,s).addScaledVector(oo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class na{constructor(e=new W(1/0,1/0,1/0),n=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Vn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Vn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Vn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(n===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let s=0,a=o.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,Vn):Vn.fromBufferAttribute(o,s),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Da.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Da.copy(i.boundingBox)),Da.applyMatrix4(e.matrixWorld),this.union(Da)}const r=e.children;for(let o=0,s=r.length;o<s;o++)this.expandByObject(r[o],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(us),La.subVectors(this.max,us),so.subVectors(e.a,us),ao.subVectors(e.b,us),lo.subVectors(e.c,us),Xi.subVectors(ao,so),Yi.subVectors(lo,ao),Mr.subVectors(so,lo);let n=[0,-Xi.z,Xi.y,0,-Yi.z,Yi.y,0,-Mr.z,Mr.y,Xi.z,0,-Xi.x,Yi.z,0,-Yi.x,Mr.z,0,-Mr.x,-Xi.y,Xi.x,0,-Yi.y,Yi.x,0,-Mr.y,Mr.x,0];return!lu(n,so,ao,lo,La)||(n=[1,0,0,0,1,0,0,0,1],!lu(n,so,ao,lo,La))?!1:(Na.crossVectors(Xi,Yi),n=[Na.x,Na.y,Na.z],lu(n,so,ao,lo,La))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Si=[new W,new W,new W,new W,new W,new W,new W,new W],Vn=new W,Da=new na,so=new W,ao=new W,lo=new W,Xi=new W,Yi=new W,Mr=new W,us=new W,La=new W,Na=new W,Er=new W;function lu(t,e,n,i,r){for(let o=0,s=t.length-3;o<=s;o+=3){Er.fromArray(t,o);const a=r.x*Math.abs(Er.x)+r.y*Math.abs(Er.y)+r.z*Math.abs(Er.z),l=e.dot(Er),d=n.dot(Er),f=i.dot(Er);if(Math.max(-Math.max(l,d,f),Math.min(l,d,f))>a)return!1}return!0}const Dt=new W,Ua=new ct;let yS=0;class Un extends Yr{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yS++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Wh,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Ua.fromBufferAttribute(this,n),Ua.applyMatrix3(e),this.setXY(n,Ua.x,Ua.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Dt.fromBufferAttribute(this,n),Dt.applyMatrix3(e),this.setXYZ(n,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Dt.fromBufferAttribute(this,n),Dt.applyMatrix4(e),this.setXYZ(n,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Dt.fromBufferAttribute(this,n),Dt.applyNormalMatrix(e),this.setXYZ(n,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Dt.fromBufferAttribute(this,n),Dt.transformDirection(e),this.setXYZ(n,Dt.x,Dt.y,Dt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=ls(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=ln(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=ls(n,this.array)),n}setX(e,n){return this.normalized&&(n=ln(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=ls(n,this.array)),n}setY(e,n){return this.normalized&&(n=ln(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=ls(n,this.array)),n}setZ(e,n){return this.normalized&&(n=ln(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=ls(n,this.array)),n}setW(e,n){return this.normalized&&(n=ln(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=ln(n,this.array),i=ln(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=ln(n,this.array),i=ln(i,this.array),r=ln(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,o){return e*=this.itemSize,this.normalized&&(n=ln(n,this.array),i=ln(i,this.array),r=ln(r,this.array),o=ln(o,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wh&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class Mx extends Un{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Ex extends Un{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Li extends Un{constructor(e,n,i){super(new Float32Array(e),n,i)}}const SS=new na,ds=new W,cu=new W;class uc{constructor(e=new W,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):SS.setFromPoints(e).getCenter(i);let r=0;for(let o=0,s=e.length;o<s;o++)r=Math.max(r,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ds.subVectors(e,this.center);const n=ds.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(ds,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ds.copy(e.center).add(cu)),this.expandByPoint(ds.copy(e.center).sub(cu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let MS=0;const wn=new Nt,uu=new mn,co=new W,_n=new na,fs=new na,zt=new W;class Qn extends Yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:MS++}),this.uuid=ta(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tS(e)?Ex:Mx)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new ke().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,n,i){return wn.makeTranslation(e,n,i),this.applyMatrix4(wn),this}scale(e,n,i){return wn.makeScale(e,n,i),this.applyMatrix4(wn),this}lookAt(e){return uu.lookAt(e),uu.updateMatrix(),this.applyMatrix4(uu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,o=e.length;r<o;r++){const s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Li(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const o=e[r];n.setXYZ(r,o.x,o.y,o.z||0)}e.length>n.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new na);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const o=n[i];_n.setFromBufferAttribute(o),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uc);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const i=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),n)for(let o=0,s=n.length;o<s;o++){const a=n[o];fs.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(_n.min,fs.min),_n.expandByPoint(zt),zt.addVectors(_n.max,fs.max),_n.expandByPoint(zt)):(_n.expandByPoint(fs.min),_n.expandByPoint(fs.max))}_n.getCenter(i);let r=0;for(let o=0,s=e.count;o<s;o++)zt.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared(zt));if(n)for(let o=0,s=n.length;o<s;o++){const a=n[o],l=this.morphTargetsRelative;for(let d=0,f=a.count;d<f;d++)zt.fromBufferAttribute(a,d),l&&(co.fromBufferAttribute(e,d),zt.add(co)),r=Math.max(r,i.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,o=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Un(new Float32Array(4*i.count),4));const s=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<i.count;E++)a[E]=new W,l[E]=new W;const d=new W,f=new W,m=new W,p=new ct,g=new ct,v=new ct,y=new W,x=new W;function h(E,P,N){d.fromBufferAttribute(i,E),f.fromBufferAttribute(i,P),m.fromBufferAttribute(i,N),p.fromBufferAttribute(o,E),g.fromBufferAttribute(o,P),v.fromBufferAttribute(o,N),f.sub(d),m.sub(d),g.sub(p),v.sub(p);const L=1/(g.x*v.y-v.x*g.y);isFinite(L)&&(y.copy(f).multiplyScalar(v.y).addScaledVector(m,-g.y).multiplyScalar(L),x.copy(m).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(L),a[E].add(y),a[P].add(y),a[N].add(y),l[E].add(x),l[P].add(x),l[N].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let E=0,P=_.length;E<P;++E){const N=_[E],L=N.start,V=N.count;for(let Y=L,Z=L+V;Y<Z;Y+=3)h(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}const S=new W,M=new W,w=new W,A=new W;function R(E){w.fromBufferAttribute(r,E),A.copy(w);const P=a[E];S.copy(P),S.sub(w.multiplyScalar(w.dot(P))).normalize(),M.crossVectors(A,P);const L=M.dot(l[E])<0?-1:1;s.setXYZW(E,S.x,S.y,S.z,L)}for(let E=0,P=_.length;E<P;++E){const N=_[E],L=N.start,V=N.count;for(let Y=L,Z=L+V;Y<Z;Y+=3)R(e.getX(Y+0)),R(e.getX(Y+1)),R(e.getX(Y+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Un(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let p=0,g=i.count;p<g;p++)i.setXYZ(p,0,0,0);const r=new W,o=new W,s=new W,a=new W,l=new W,d=new W,f=new W,m=new W;if(e)for(let p=0,g=e.count;p<g;p+=3){const v=e.getX(p+0),y=e.getX(p+1),x=e.getX(p+2);r.fromBufferAttribute(n,v),o.fromBufferAttribute(n,y),s.fromBufferAttribute(n,x),f.subVectors(s,o),m.subVectors(r,o),f.cross(m),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,y),d.fromBufferAttribute(i,x),a.add(f),l.add(f),d.add(f),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(x,d.x,d.y,d.z)}else for(let p=0,g=n.count;p<g;p+=3)r.fromBufferAttribute(n,p+0),o.fromBufferAttribute(n,p+1),s.fromBufferAttribute(n,p+2),f.subVectors(s,o),m.subVectors(r,o),f.cross(m),i.setXYZ(p+0,f.x,f.y,f.z),i.setXYZ(p+1,f.x,f.y,f.z),i.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)zt.fromBufferAttribute(e,n),zt.normalize(),e.setXYZ(n,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,l){const d=a.array,f=a.itemSize,m=a.normalized,p=new d.constructor(l.length*f);let g=0,v=0;for(let y=0,x=l.length;y<x;y++){a.isInterleavedBufferAttribute?g=l[y]*a.data.stride+a.offset:g=l[y]*f;for(let h=0;h<f;h++)p[v++]=d[g++]}return new Un(p,f,m)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Qn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],d=e(l,i);n.setAttribute(a,d)}const o=this.morphAttributes;for(const a in o){const l=[],d=o[a];for(let f=0,m=d.length;f<m;f++){const p=d[f],g=e(p,i);l.push(g)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let a=0,l=s.length;a<l;a++){const d=s[a];n.addGroup(d.start,d.count,d.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const d in l)l[d]!==void 0&&(e[d]=l[d]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const d=i[l];e.data.attributes[l]=d.toJSON(e.data)}const r={};let o=!1;for(const l in this.morphAttributes){const d=this.morphAttributes[l],f=[];for(let m=0,p=d.length;m<p;m++){const g=d[m];f.push(g.toJSON(e.data))}f.length>0&&(r[l]=f,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const d in r){const f=r[d];this.setAttribute(d,f.clone(n))}const o=e.morphAttributes;for(const d in o){const f=[],m=o[d];for(let p=0,g=m.length;p<g;p++)f.push(m[p].clone(n));this.morphAttributes[d]=f}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let d=0,f=s.length;d<f;d++){const m=s[d];this.addGroup(m.start,m.count,m.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let ES=0;class ia extends Yr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ES++}),this.uuid=ta(),this.name="",this.type="Material",this.blending=Uo,this.side=xr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=md,this.blendDst=gd,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Go,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jr,this.stencilZFail=Jr,this.stencilZPass=Jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Ne(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Ne(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Uo&&(i.blending=this.blending),this.side!==xr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==md&&(i.blendSrc=this.blendSrc),this.blendDst!==gd&&(i.blendDst=this.blendDst),this.blendEquation!==Rr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Go&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Jr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Jr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Jr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){const s=[];for(const a in o){const l=o[a];delete l.metadata,s.push(l)}return s}if(n){const o=r(e.textures),s=r(e.images);o.length>0&&(i.textures=o),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=n[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Mi=new W,du=new W,Fa=new W,Ki=new W,fu=new W,ka=new W,pu=new W;class bx{constructor(e=new W,n=new W(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Mi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,n),Mi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){du.copy(e).add(n).multiplyScalar(.5),Fa.copy(n).sub(e).normalize(),Ki.copy(this.origin).sub(du);const o=e.distanceTo(n)*.5,s=-this.direction.dot(Fa),a=Ki.dot(this.direction),l=-Ki.dot(Fa),d=Ki.lengthSq(),f=Math.abs(1-s*s);let m,p,g,v;if(f>0)if(m=s*l-a,p=s*a-l,v=o*f,m>=0)if(p>=-v)if(p<=v){const y=1/f;m*=y,p*=y,g=m*(m+s*p+2*a)+p*(s*m+p+2*l)+d}else p=o,m=Math.max(0,-(s*p+a)),g=-m*m+p*(p+2*l)+d;else p=-o,m=Math.max(0,-(s*p+a)),g=-m*m+p*(p+2*l)+d;else p<=-v?(m=Math.max(0,-(-s*o+a)),p=m>0?-o:Math.min(Math.max(-o,-l),o),g=-m*m+p*(p+2*l)+d):p<=v?(m=0,p=Math.min(Math.max(-o,-l),o),g=p*(p+2*l)+d):(m=Math.max(0,-(s*o+a)),p=m>0?o:Math.min(Math.max(-o,-l),o),g=-m*m+p*(p+2*l)+d);else p=s>0?-o:o,m=Math.max(0,-(s*p+a)),g=-m*m+p*(p+2*l)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(du).addScaledVector(Fa,p),g}intersectSphere(e,n){Mi.subVectors(e.center,this.origin);const i=Mi.dot(this.direction),r=Mi.dot(Mi)-i*i,o=e.radius*e.radius;if(r>o)return null;const s=Math.sqrt(o-r),a=i-s,l=i+s;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,o,s,a,l;const d=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,p=this.origin;return d>=0?(i=(e.min.x-p.x)*d,r=(e.max.x-p.x)*d):(i=(e.max.x-p.x)*d,r=(e.min.x-p.x)*d),f>=0?(o=(e.min.y-p.y)*f,s=(e.max.y-p.y)*f):(o=(e.max.y-p.y)*f,s=(e.min.y-p.y)*f),i>s||o>r||((o>i||isNaN(i))&&(i=o),(s<r||isNaN(r))&&(r=s),m>=0?(a=(e.min.z-p.z)*m,l=(e.max.z-p.z)*m):(a=(e.max.z-p.z)*m,l=(e.min.z-p.z)*m),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,n,i,r,o){fu.subVectors(n,e),ka.subVectors(i,e),pu.crossVectors(fu,ka);let s=this.direction.dot(pu),a;if(s>0){if(r)return null;a=1}else if(s<0)a=-1,s=-s;else return null;Ki.subVectors(this.origin,e);const l=a*this.direction.dot(ka.crossVectors(Ki,ka));if(l<0)return null;const d=a*this.direction.dot(fu.cross(Ki));if(d<0||l+d>s)return null;const f=-a*Ki.dot(pu);return f<0?null:this.at(f/s,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Tx extends ia{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wr,this.combine=nx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const sm=new Nt,br=new bx,Oa=new uc,am=new W,za=new W,Ba=new W,Ha=new W,hu=new W,Va=new W,lm=new W,ja=new W;class Bi extends mn{constructor(e=new Qn,n=new Tx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){const a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,o=i.morphAttributes.position,s=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(o&&a){Va.set(0,0,0);for(let l=0,d=o.length;l<d;l++){const f=a[l],m=o[l];f!==0&&(hu.fromBufferAttribute(m,e),s?Va.addScaledVector(hu,f):Va.addScaledVector(hu.sub(n),f))}n.add(Va)}return n}raycast(e,n){const i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oa.copy(i.boundingSphere),Oa.applyMatrix4(o),br.copy(e.ray).recast(e.near),!(Oa.containsPoint(br.origin)===!1&&(br.intersectSphere(Oa,am)===null||br.origin.distanceToSquared(am)>(e.far-e.near)**2))&&(sm.copy(o).invert(),br.copy(e.ray).applyMatrix4(sm),!(i.boundingBox!==null&&br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,br)))}_computeIntersections(e,n,i){let r;const o=this.geometry,s=this.material,a=o.index,l=o.attributes.position,d=o.attributes.uv,f=o.attributes.uv1,m=o.attributes.normal,p=o.groups,g=o.drawRange;if(a!==null)if(Array.isArray(s))for(let v=0,y=p.length;v<y;v++){const x=p[v],h=s[x.materialIndex],_=Math.max(x.start,g.start),S=Math.min(a.count,Math.min(x.start+x.count,g.start+g.count));for(let M=_,w=S;M<w;M+=3){const A=a.getX(M),R=a.getX(M+1),E=a.getX(M+2);r=Ga(this,h,e,i,d,f,m,A,R,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=x.materialIndex,n.push(r))}}else{const v=Math.max(0,g.start),y=Math.min(a.count,g.start+g.count);for(let x=v,h=y;x<h;x+=3){const _=a.getX(x),S=a.getX(x+1),M=a.getX(x+2);r=Ga(this,s,e,i,d,f,m,_,S,M),r&&(r.faceIndex=Math.floor(x/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let v=0,y=p.length;v<y;v++){const x=p[v],h=s[x.materialIndex],_=Math.max(x.start,g.start),S=Math.min(l.count,Math.min(x.start+x.count,g.start+g.count));for(let M=_,w=S;M<w;M+=3){const A=M,R=M+1,E=M+2;r=Ga(this,h,e,i,d,f,m,A,R,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=x.materialIndex,n.push(r))}}else{const v=Math.max(0,g.start),y=Math.min(l.count,g.start+g.count);for(let x=v,h=y;x<h;x+=3){const _=x,S=x+1,M=x+2;r=Ga(this,s,e,i,d,f,m,_,S,M),r&&(r.faceIndex=Math.floor(x/3),n.push(r))}}}}function bS(t,e,n,i,r,o,s,a){let l;if(e.side===hn?l=i.intersectTriangle(s,o,r,!0,a):l=i.intersectTriangle(r,o,s,e.side===xr,a),l===null)return null;ja.copy(a),ja.applyMatrix4(t.matrixWorld);const d=n.ray.origin.distanceTo(ja);return d<n.near||d>n.far?null:{distance:d,point:ja.clone(),object:t}}function Ga(t,e,n,i,r,o,s,a,l,d){t.getVertexPosition(a,za),t.getVertexPosition(l,Ba),t.getVertexPosition(d,Ha);const f=bS(t,e,n,i,za,Ba,Ha,lm);if(f){const m=new W;qn.getBarycoord(lm,za,Ba,Ha,m),r&&(f.uv=qn.getInterpolatedAttribute(r,a,l,d,m,new ct)),o&&(f.uv1=qn.getInterpolatedAttribute(o,a,l,d,m,new ct)),s&&(f.normal=qn.getInterpolatedAttribute(s,a,l,d,m,new W),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const p={a,b:l,c:d,normal:new W,materialIndex:0};qn.getNormal(za,Ba,Ha,p.normal),f.face=p,f.barycoord=m}return f}class TS extends on{constructor(e=null,n=1,i=1,r,o,s,a,l,d=jt,f=jt,m,p){super(null,s,a,l,d,f,r,o,m,p),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const mu=new W,AS=new W,wS=new ke;class Cr{constructor(e=new W(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=mu.subVectors(i,n).cross(AS.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(mu),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/o;return i===!0&&(s<0||s>1)?null:n.copy(e.start).addScaledVector(r,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||wS.getNormalMatrix(e),r=this.coplanarPoint(mu).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Tr=new uc,CS=new ct(.5,.5),Wa=new W;class Ax{constructor(e=new Cr,n=new Cr,i=new Cr,r=new Cr,o=new Cr,s=new Cr){this.planes=[e,n,i,r,o,s]}set(e,n,i,r,o,s){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(o),a[5].copy(s),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=ai,i=!1){const r=this.planes,o=e.elements,s=o[0],a=o[1],l=o[2],d=o[3],f=o[4],m=o[5],p=o[6],g=o[7],v=o[8],y=o[9],x=o[10],h=o[11],_=o[12],S=o[13],M=o[14],w=o[15];if(r[0].setComponents(d-s,g-f,h-v,w-_).normalize(),r[1].setComponents(d+s,g+f,h+v,w+_).normalize(),r[2].setComponents(d+a,g+m,h+y,w+S).normalize(),r[3].setComponents(d-a,g-m,h-y,w-S).normalize(),i)r[4].setComponents(l,p,x,M).normalize(),r[5].setComponents(d-l,g-p,h-x,w-M).normalize();else if(r[4].setComponents(d-l,g-p,h-x,w-M).normalize(),n===ai)r[5].setComponents(d+l,g+p,h+x,w+M).normalize();else if(n===Gl)r[5].setComponents(l,p,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Tr)}intersectsSprite(e){Tr.center.set(0,0,0);const n=CS.distanceTo(e.center);return Tr.radius=.7071067811865476+n,Tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Tr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let o=0;o<6;o++)if(n[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Wa.x=r.normal.x>0?e.max.x:e.min.x,Wa.y=r.normal.y>0?e.max.y:e.min.y,Wa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Wa)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class wx extends ia{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const cm=new Nt,of=new bx,qa=new uc,$a=new W;class RS extends mn{constructor(e=new Qn,n=new wx){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){const i=this.geometry,r=this.matrixWorld,o=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qa.copy(i.boundingSphere),qa.applyMatrix4(r),qa.radius+=o,e.ray.intersectsSphere(qa)===!1)return;cm.copy(r).invert(),of.copy(e.ray).applyMatrix4(cm);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,d=i.index,m=i.attributes.position;if(d!==null){const p=Math.max(0,s.start),g=Math.min(d.count,s.start+s.count);for(let v=p,y=g;v<y;v++){const x=d.getX(v);$a.fromBufferAttribute(m,x),um($a,x,l,r,e,n,this)}}else{const p=Math.max(0,s.start),g=Math.min(m.count,s.start+s.count);for(let v=p,y=g;v<y;v++)$a.fromBufferAttribute(m,v),um($a,v,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){const a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function um(t,e,n,i,r,o,s){const a=of.distanceSqToPoint(t);if(a<n){const l=new W;of.closestPointToPoint(t,l),l.applyMatrix4(i);const d=r.ray.origin.distanceTo(l);if(d<r.near||d>r.far)return;o.push({distance:d,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}class Cx extends on{constructor(e=[],n=jr,i,r,o,s,a,l,d,f){super(e,n,i,r,o,s,a,l,d,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class qo extends on{constructor(e,n,i=pi,r,o,s,a=jt,l=jt,d,f=zi,m=1){if(f!==zi&&f!==Ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:n,depth:m};super(p,r,o,s,a,l,f,i,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class PS extends qo{constructor(e,n=pi,i=jr,r,o,s=jt,a=jt,l,d=zi){const f={width:e,height:e,depth:1},m=[f,f,f,f,f,f];super(e,e,n,i,r,o,s,a,l,d),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Rx extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ra extends Qn{constructor(e=1,n=1,i=1,r=1,o=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:o,depthSegments:s};const a=this;r=Math.floor(r),o=Math.floor(o),s=Math.floor(s);const l=[],d=[],f=[],m=[];let p=0,g=0;v("z","y","x",-1,-1,i,n,e,s,o,0),v("z","y","x",1,-1,i,n,-e,s,o,1),v("x","z","y",1,1,e,i,n,r,s,2),v("x","z","y",1,-1,e,i,-n,r,s,3),v("x","y","z",1,-1,e,n,i,r,o,4),v("x","y","z",-1,-1,e,n,-i,r,o,5),this.setIndex(l),this.setAttribute("position",new Li(d,3)),this.setAttribute("normal",new Li(f,3)),this.setAttribute("uv",new Li(m,2));function v(y,x,h,_,S,M,w,A,R,E,P){const N=M/R,L=w/E,V=M/2,Y=w/2,Z=A/2,I=R+1,B=E+1;let k=0,D=0;const z=new W;for(let K=0;K<B;K++){const oe=K*L-Y;for(let ue=0;ue<I;ue++){const Pe=ue*N-V;z[y]=Pe*_,z[x]=oe*S,z[h]=Z,d.push(z.x,z.y,z.z),z[y]=0,z[x]=0,z[h]=A>0?1:-1,f.push(z.x,z.y,z.z),m.push(ue/R),m.push(1-K/E),k+=1}}for(let K=0;K<E;K++)for(let oe=0;oe<R;oe++){const ue=p+oe+I*K,Pe=p+oe+I*(K+1),Ie=p+(oe+1)+I*(K+1),Le=p+(oe+1)+I*K;l.push(ue,Pe,Le),l.push(Pe,Ie,Le),D+=6}a.addGroup(g,D,P),g+=D,p+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ra(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class dc extends Qn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const o=e/2,s=n/2,a=Math.floor(i),l=Math.floor(r),d=a+1,f=l+1,m=e/a,p=n/l,g=[],v=[],y=[],x=[];for(let h=0;h<f;h++){const _=h*p-s;for(let S=0;S<d;S++){const M=S*m-o;v.push(M,-_,0),y.push(0,0,1),x.push(S/a),x.push(1-h/l)}}for(let h=0;h<l;h++)for(let _=0;_<a;_++){const S=_+d*h,M=_+d*(h+1),w=_+1+d*(h+1),A=_+1+d*h;g.push(S,M,A),g.push(M,w,A)}this.setIndex(g),this.setAttribute("position",new Li(v,3)),this.setAttribute("normal",new Li(y,3)),this.setAttribute("uv",new Li(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dc(e.width,e.height,e.widthSegments,e.heightSegments)}}function $o(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(dm(r))r.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(dm(r[0])){const o=[];for(let s=0,a=r.length;s<a;s++)o[s]=r[s].clone();e[n][i]=o}else e[n][i]=r.slice();else e[n][i]=r}}return e}function tn(t){const e={};for(let n=0;n<t.length;n++){const i=$o(t[n]);for(const r in i)e[r]=i[r]}return e}function dm(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function IS(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Px(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}const DS={clone:$o,merge:tn};var LS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,NS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hi extends ia{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=LS,this.fragmentShader=NS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$o(e.uniforms),this.uniformsGroups=IS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?n.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?n.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?n.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?n.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?n.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?n.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?n.uniforms[r]={type:"m4",value:s.toArray()}:n.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class US extends hi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class FS extends ia{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$y,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class kS extends ia{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Xa=new W,Ya=new Zo,ti=new W;class Ix extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xa,Ya,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,Ya,ti.set(1,1,1)).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorld.decompose(Xa,Ya,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,Ya,ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Qi=new W,fm=new ct,pm=new ct;class In extends Ix{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=rf*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(qc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rf*2*Math.atan(Math.tan(qc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,n){return this.getViewBounds(e,fm,pm),n.subVectors(pm,fm)}setViewOffset(e,n,i,r,o,s){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(qc*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,o=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,d=s.fullHeight;o+=s.offsetX*r/l,n-=s.offsetY*i/d,r*=s.width/l,i*=s.height/d}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class Dx extends Ix{constructor(e=-1,n=1,i=1,r=-1,o=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=o,this.far=s,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,o,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let o=i-e,s=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=d*this.view.offsetX,s=o+d*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(o,s,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const uo=-90,fo=1;class OS extends mn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new In(uo,fo,e,n);r.layers=this.layers,this.add(r);const o=new In(uo,fo,e,n);o.layers=this.layers,this.add(o);const s=new In(uo,fo,e,n);s.layers=this.layers,this.add(s);const a=new In(uo,fo,e,n);a.layers=this.layers,this.add(a);const l=new In(uo,fo,e,n);l.layers=this.layers,this.add(l);const d=new In(uo,fo,e,n);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,o,s,a,l]=n;for(const d of n)this.remove(d);if(e===ai)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Gl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of n)this.add(d),d.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,s,a,l,d,f]=this.children,m=e.getRenderTarget(),p=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,1,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,2,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,d),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,f),e.setRenderTarget(m,p,g),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class zS extends In{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Sp=class Sp{constructor(e,n,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,n,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,n=0){for(let i=0;i<4;i++)this.elements[i]=e[i+n];return this}set(e,n,i,r){const o=this.elements;return o[0]=e,o[2]=n,o[1]=i,o[3]=r,this}};Sp.prototype.isMatrix2=!0;let hm=Sp;function mm(t,e,n,i){const r=BS(i);switch(n){case mx:return t*e;case xx:return t*e/r.components*r.byteLength;case cp:return t*e/r.components*r.byteLength;case Gr:return t*e*2/r.components*r.byteLength;case up:return t*e*2/r.components*r.byteLength;case gx:return t*e*3/r.components*r.byteLength;case $n:return t*e*4/r.components*r.byteLength;case dp:return t*e*4/r.components*r.byteLength;case dl:case fl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case pl:case hl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case wd:case Rd:return Math.max(t,16)*Math.max(e,8)/4;case Ad:case Cd:return Math.max(t,8)*Math.max(e,8)/2;case Pd:case Id:case Ld:case Nd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Dd:case Bl:case Ud:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Fd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case kd:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Od:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case zd:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Bd:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Hd:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Vd:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case jd:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Gd:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Wd:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case qd:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case $d:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Xd:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Yd:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Kd:case Qd:case Zd:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Jd:case ef:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Hl:case tf:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function BS(t){switch(t){case Dn:case dx:return{byteLength:1,components:1};case Xs:case fx:case Oi:return{byteLength:2,components:1};case ap:case lp:return{byteLength:2,components:4};case pi:case sp:case si:return{byteLength:4,components:1};case px:case hx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:op}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=op);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Lx(){let t=null,e=!1,n=null,i=null;function r(o,s){n(o,s),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){n=o},setContext:function(o){t=o}}}function HS(t){const e=new WeakMap;function n(a,l){const d=a.array,f=a.usage,m=d.byteLength,p=t.createBuffer();t.bindBuffer(l,p),t.bufferData(l,d,f),a.onUploadCallback();let g;if(d instanceof Float32Array)g=t.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)g=t.HALF_FLOAT;else if(d instanceof Uint16Array)a.isFloat16BufferAttribute?g=t.HALF_FLOAT:g=t.UNSIGNED_SHORT;else if(d instanceof Int16Array)g=t.SHORT;else if(d instanceof Uint32Array)g=t.UNSIGNED_INT;else if(d instanceof Int32Array)g=t.INT;else if(d instanceof Int8Array)g=t.BYTE;else if(d instanceof Uint8Array)g=t.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)g=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:a.version,size:m}}function i(a,l,d){const f=l.array,m=l.updateRanges;if(t.bindBuffer(d,a),m.length===0)t.bufferSubData(d,0,f);else{m.sort((g,v)=>g.start-v.start);let p=0;for(let g=1;g<m.length;g++){const v=m[p],y=m[g];y.start<=v.start+v.count+1?v.count=Math.max(v.count,y.start+y.count-v.start):(++p,m[p]=y)}m.length=p+1;for(let g=0,v=m.length;g<v;g++){const y=m[g];t.bufferSubData(d,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function s(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const d=e.get(a);if(d===void 0)e.set(a,n(a,l));else if(d.version<a.version){if(d.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,a,l),d.version=a.version}}return{get:r,remove:o,update:s}}var VS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jS=`#ifdef USE_ALPHAHASH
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
#endif`,GS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,WS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$S=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,XS=`#ifdef USE_AOMAP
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
#endif`,YS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,KS=`#ifdef USE_BATCHING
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
#endif`,QS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ZS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,JS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,e1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,t1=`#ifdef USE_IRIDESCENCE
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
#endif`,n1=`#ifdef USE_BUMPMAP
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
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,l1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,c1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,u1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,d1=`#define PI 3.141592653589793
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
} // validated`,f1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,p1=`vec3 transformedNormal = objectNormal;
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
#endif`,h1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,v1="gl_FragColor = linearToOutputTexel( gl_FragColor );",_1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y1=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,S1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,M1=`#ifdef USE_ENVMAP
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
#endif`,E1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b1=`#ifdef USE_ENVMAP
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
#endif`,T1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,A1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,C1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R1=`#ifdef USE_GRADIENTMAP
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
}`,P1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,I1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L1=`uniform bool receiveShadow;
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
#endif
#include <lightprobes_pars_fragment>`,N1=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,U1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,k1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,z1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,B1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,H1=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,V1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,j1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G1=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,W1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,K1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Z1=`#if defined( USE_POINTS_UV )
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
#endif`,J1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,iM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rM=`#ifdef USE_MORPHTARGETS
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
#endif`,oM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,aM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dM=`#ifdef USE_NORMALMAP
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
#endif`,fM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_M=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,SM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,MM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,EM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,TM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,AM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,wM=`float getShadowMask() {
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
}`,CM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,RM=`#ifdef USE_SKINNING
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
#endif`,PM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,IM=`#ifdef USE_SKINNING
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
#endif`,DM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,LM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,NM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,UM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,FM=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,kM=`#ifdef USE_TRANSMISSION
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
#endif`,OM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,BM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,HM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const VM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jM=`uniform sampler2D t2D;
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
}`,GM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,WM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$M=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XM=`#include <common>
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
}`,YM=`#if DEPTH_PACKING == 3200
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
}`,KM=`#define DISTANCE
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
}`,QM=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,ZM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,JM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eE=`uniform float scale;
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
}`,tE=`uniform vec3 diffuse;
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
}`,nE=`#include <common>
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
}`,iE=`uniform vec3 diffuse;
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
}`,rE=`#define LAMBERT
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
}`,oE=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,sE=`#define MATCAP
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
}`,aE=`#define MATCAP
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
}`,lE=`#define NORMAL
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
}`,cE=`#define NORMAL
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
}`,uE=`#define PHONG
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
}`,dE=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,fE=`#define STANDARD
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
}`,pE=`#define STANDARD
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
}`,hE=`#define TOON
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
}`,mE=`#define TOON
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
}`,gE=`uniform float size;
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
}`,xE=`uniform vec3 diffuse;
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
}`,vE=`#include <common>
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
}`,_E=`uniform vec3 color;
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
}`,yE=`uniform float rotation;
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
}`,SE=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:VS,alphahash_pars_fragment:jS,alphamap_fragment:GS,alphamap_pars_fragment:WS,alphatest_fragment:qS,alphatest_pars_fragment:$S,aomap_fragment:XS,aomap_pars_fragment:YS,batching_pars_vertex:KS,batching_vertex:QS,begin_vertex:ZS,beginnormal_vertex:JS,bsdfs:e1,iridescence_fragment:t1,bumpmap_pars_fragment:n1,clipping_planes_fragment:i1,clipping_planes_pars_fragment:r1,clipping_planes_pars_vertex:o1,clipping_planes_vertex:s1,color_fragment:a1,color_pars_fragment:l1,color_pars_vertex:c1,color_vertex:u1,common:d1,cube_uv_reflection_fragment:f1,defaultnormal_vertex:p1,displacementmap_pars_vertex:h1,displacementmap_vertex:m1,emissivemap_fragment:g1,emissivemap_pars_fragment:x1,colorspace_fragment:v1,colorspace_pars_fragment:_1,envmap_fragment:y1,envmap_common_pars_fragment:S1,envmap_pars_fragment:M1,envmap_pars_vertex:E1,envmap_physical_pars_fragment:N1,envmap_vertex:b1,fog_vertex:T1,fog_pars_vertex:A1,fog_fragment:w1,fog_pars_fragment:C1,gradientmap_pars_fragment:R1,lightmap_pars_fragment:P1,lights_lambert_fragment:I1,lights_lambert_pars_fragment:D1,lights_pars_begin:L1,lights_toon_fragment:U1,lights_toon_pars_fragment:F1,lights_phong_fragment:k1,lights_phong_pars_fragment:O1,lights_physical_fragment:z1,lights_physical_pars_fragment:B1,lights_fragment_begin:H1,lights_fragment_maps:V1,lights_fragment_end:j1,lightprobes_pars_fragment:G1,logdepthbuf_fragment:W1,logdepthbuf_pars_fragment:q1,logdepthbuf_pars_vertex:$1,logdepthbuf_vertex:X1,map_fragment:Y1,map_pars_fragment:K1,map_particle_fragment:Q1,map_particle_pars_fragment:Z1,metalnessmap_fragment:J1,metalnessmap_pars_fragment:eM,morphinstance_vertex:tM,morphcolor_vertex:nM,morphnormal_vertex:iM,morphtarget_pars_vertex:rM,morphtarget_vertex:oM,normal_fragment_begin:sM,normal_fragment_maps:aM,normal_pars_fragment:lM,normal_pars_vertex:cM,normal_vertex:uM,normalmap_pars_fragment:dM,clearcoat_normal_fragment_begin:fM,clearcoat_normal_fragment_maps:pM,clearcoat_pars_fragment:hM,iridescence_pars_fragment:mM,opaque_fragment:gM,packing:xM,premultiplied_alpha_fragment:vM,project_vertex:_M,dithering_fragment:yM,dithering_pars_fragment:SM,roughnessmap_fragment:MM,roughnessmap_pars_fragment:EM,shadowmap_pars_fragment:bM,shadowmap_pars_vertex:TM,shadowmap_vertex:AM,shadowmask_pars_fragment:wM,skinbase_vertex:CM,skinning_pars_vertex:RM,skinning_vertex:PM,skinnormal_vertex:IM,specularmap_fragment:DM,specularmap_pars_fragment:LM,tonemapping_fragment:NM,tonemapping_pars_fragment:UM,transmission_fragment:FM,transmission_pars_fragment:kM,uv_pars_fragment:OM,uv_pars_vertex:zM,uv_vertex:BM,worldpos_vertex:HM,background_vert:VM,background_frag:jM,backgroundCube_vert:GM,backgroundCube_frag:WM,cube_vert:qM,cube_frag:$M,depth_vert:XM,depth_frag:YM,distance_vert:KM,distance_frag:QM,equirect_vert:ZM,equirect_frag:JM,linedashed_vert:eE,linedashed_frag:tE,meshbasic_vert:nE,meshbasic_frag:iE,meshlambert_vert:rE,meshlambert_frag:oE,meshmatcap_vert:sE,meshmatcap_frag:aE,meshnormal_vert:lE,meshnormal_frag:cE,meshphong_vert:uE,meshphong_frag:dE,meshphysical_vert:fE,meshphysical_frag:pE,meshtoon_vert:hE,meshtoon_frag:mE,points_vert:gE,points_frag:xE,shadow_vert:vE,shadow_frag:_E,sprite_vert:yE,sprite_frag:SE},ge={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new W},probesMax:{value:new W},probesResolution:{value:new W}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},ri={basic:{uniforms:tn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:tn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:tn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:tn([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:tn([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new et(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:tn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:tn([ge.points,ge.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:tn([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:tn([ge.common,ge.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:tn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:tn([ge.sprite,ge.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distance:{uniforms:tn([ge.common,ge.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distance_vert,fragmentShader:Ve.distance_frag},shadow:{uniforms:tn([ge.lights,ge.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};ri.physical={uniforms:tn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};const Ka={r:0,b:0,g:0},ME=new Nt,Nx=new ke;Nx.set(-1,0,0,0,1,0,0,0,1);function EE(t,e,n,i,r,o){const s=new et(0);let a=r===!0?0:1,l,d,f=null,m=0,p=null;function g(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){const M=_.backgroundBlurriness>0;S=e.get(S,M)}return S}function v(_){let S=!1;const M=g(_);M===null?x(s,a):M&&M.isColor&&(x(M,1),S=!0);const w=t.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(t.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function y(_,S){const M=g(S);M&&(M.isCubeTexture||M.mapping===cc)?(d===void 0&&(d=new Bi(new ra(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:$o(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(w,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),d.material.uniforms.envMap.value=M,d.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(ME.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(Nx),d.material.toneMapped=$e.getTransfer(M.colorSpace)!==rt,(f!==M||m!==M.version||p!==t.toneMapping)&&(d.material.needsUpdate=!0,f=M,m=M.version,p=t.toneMapping),d.layers.enableAll(),_.unshift(d,d.geometry,d.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Bi(new dc(2,2),new hi({name:"BackgroundMaterial",uniforms:$o(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:xr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=$e.getTransfer(M.colorSpace)!==rt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||m!==M.version||p!==t.toneMapping)&&(l.material.needsUpdate=!0,f=M,m=M.version,p=t.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function x(_,S){_.getRGB(Ka,Px(t)),n.buffers.color.setClear(Ka.r,Ka.g,Ka.b,S,o)}function h(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(_,S=1){s.set(_),a=S,x(s,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,x(s,a)},render:v,addToRenderList:y,dispose:h}}function bE(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=p(null);let o=r,s=!1;function a(L,V,Y,Z,I){let B=!1;const k=m(L,Z,Y,V);o!==k&&(o=k,d(o.object)),B=g(L,Z,Y,I),B&&v(L,Z,Y,I),I!==null&&e.update(I,t.ELEMENT_ARRAY_BUFFER),(B||s)&&(s=!1,M(L,V,Y,Z),I!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return t.createVertexArray()}function d(L){return t.bindVertexArray(L)}function f(L){return t.deleteVertexArray(L)}function m(L,V,Y,Z){const I=Z.wireframe===!0;let B=i[V.id];B===void 0&&(B={},i[V.id]=B);const k=L.isInstancedMesh===!0?L.id:0;let D=B[k];D===void 0&&(D={},B[k]=D);let z=D[Y.id];z===void 0&&(z={},D[Y.id]=z);let K=z[I];return K===void 0&&(K=p(l()),z[I]=K),K}function p(L){const V=[],Y=[],Z=[];for(let I=0;I<n;I++)V[I]=0,Y[I]=0,Z[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:Y,attributeDivisors:Z,object:L,attributes:{},index:null}}function g(L,V,Y,Z){const I=o.attributes,B=V.attributes;let k=0;const D=Y.getAttributes();for(const z in D)if(D[z].location>=0){const oe=I[z];let ue=B[z];if(ue===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(ue=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(ue=L.instanceColor)),oe===void 0||oe.attribute!==ue||ue&&oe.data!==ue.data)return!0;k++}return o.attributesNum!==k||o.index!==Z}function v(L,V,Y,Z){const I={},B=V.attributes;let k=0;const D=Y.getAttributes();for(const z in D)if(D[z].location>=0){let oe=B[z];oe===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(oe=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(oe=L.instanceColor));const ue={};ue.attribute=oe,oe&&oe.data&&(ue.data=oe.data),I[z]=ue,k++}o.attributes=I,o.attributesNum=k,o.index=Z}function y(){const L=o.newAttributes;for(let V=0,Y=L.length;V<Y;V++)L[V]=0}function x(L){h(L,0)}function h(L,V){const Y=o.newAttributes,Z=o.enabledAttributes,I=o.attributeDivisors;Y[L]=1,Z[L]===0&&(t.enableVertexAttribArray(L),Z[L]=1),I[L]!==V&&(t.vertexAttribDivisor(L,V),I[L]=V)}function _(){const L=o.newAttributes,V=o.enabledAttributes;for(let Y=0,Z=V.length;Y<Z;Y++)V[Y]!==L[Y]&&(t.disableVertexAttribArray(Y),V[Y]=0)}function S(L,V,Y,Z,I,B,k){k===!0?t.vertexAttribIPointer(L,V,Y,I,B):t.vertexAttribPointer(L,V,Y,Z,I,B)}function M(L,V,Y,Z){y();const I=Z.attributes,B=Y.getAttributes(),k=V.defaultAttributeValues;for(const D in B){const z=B[D];if(z.location>=0){let K=I[D];if(K===void 0&&(D==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),D==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),K!==void 0){const oe=K.normalized,ue=K.itemSize,Pe=e.get(K);if(Pe===void 0)continue;const Ie=Pe.buffer,Le=Pe.type,Q=Pe.bytesPerElement,pe=Le===t.INT||Le===t.UNSIGNED_INT||K.gpuType===sp;if(K.isInterleavedBufferAttribute){const ae=K.data,Re=ae.stride,Ue=K.offset;if(ae.isInstancedInterleavedBuffer){for(let De=0;De<z.locationSize;De++)h(z.location+De,ae.meshPerAttribute);L.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let De=0;De<z.locationSize;De++)x(z.location+De);t.bindBuffer(t.ARRAY_BUFFER,Ie);for(let De=0;De<z.locationSize;De++)S(z.location+De,ue/z.locationSize,Le,oe,Re*Q,(Ue+ue/z.locationSize*De)*Q,pe)}else{if(K.isInstancedBufferAttribute){for(let ae=0;ae<z.locationSize;ae++)h(z.location+ae,K.meshPerAttribute);L.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ae=0;ae<z.locationSize;ae++)x(z.location+ae);t.bindBuffer(t.ARRAY_BUFFER,Ie);for(let ae=0;ae<z.locationSize;ae++)S(z.location+ae,ue/z.locationSize,Le,oe,ue*Q,ue/z.locationSize*ae*Q,pe)}}else if(k!==void 0){const oe=k[D];if(oe!==void 0)switch(oe.length){case 2:t.vertexAttrib2fv(z.location,oe);break;case 3:t.vertexAttrib3fv(z.location,oe);break;case 4:t.vertexAttrib4fv(z.location,oe);break;default:t.vertexAttrib1fv(z.location,oe)}}}}_()}function w(){P();for(const L in i){const V=i[L];for(const Y in V){const Z=V[Y];for(const I in Z){const B=Z[I];for(const k in B)f(B[k].object),delete B[k];delete Z[I]}}delete i[L]}}function A(L){if(i[L.id]===void 0)return;const V=i[L.id];for(const Y in V){const Z=V[Y];for(const I in Z){const B=Z[I];for(const k in B)f(B[k].object),delete B[k];delete Z[I]}}delete i[L.id]}function R(L){for(const V in i){const Y=i[V];for(const Z in Y){const I=Y[Z];if(I[L.id]===void 0)continue;const B=I[L.id];for(const k in B)f(B[k].object),delete B[k];delete I[L.id]}}}function E(L){for(const V in i){const Y=i[V],Z=L.isInstancedMesh===!0?L.id:0,I=Y[Z];if(I!==void 0){for(const B in I){const k=I[B];for(const D in k)f(k[D].object),delete k[D];delete I[B]}delete Y[Z],Object.keys(Y).length===0&&delete i[V]}}}function P(){N(),s=!0,o!==r&&(o=r,d(o.object))}function N(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:N,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:E,releaseStatesOfProgram:R,initAttributes:y,enableAttribute:x,disableUnusedAttributes:_}}function TE(t,e,n){let i;function r(l){i=l}function o(l,d){t.drawArrays(i,l,d),n.update(d,i,1)}function s(l,d,f){f!==0&&(t.drawArraysInstanced(i,l,d,f),n.update(d,i,f))}function a(l,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,d,0,f);let p=0;for(let g=0;g<f;g++)p+=d[g];n.update(p,i,1)}this.setMode=r,this.render=o,this.renderInstances=s,this.renderMultiDraw=a}function AE(t,e,n,i){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(R){return!(R!==$n&&i.convert(R)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const E=R===Oi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Dn&&i.convert(R)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==si&&!E)}function l(R){if(R==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=n.precision!==void 0?n.precision:"highp";const f=l(d);f!==d&&(Ne("WebGLRenderer:",d,"not supported, using",f,"instead."),d=f);const m=n.logarithmicDepthBuffer===!0,p=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control");n.reversedDepthBuffer===!0&&p===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const g=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),x=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),h=t.getParameter(t.MAX_VERTEX_ATTRIBS),_=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),S=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),w=t.getParameter(t.MAX_SAMPLES),A=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:a,precision:d,logarithmicDepthBuffer:m,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:x,maxAttributes:h,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:M,maxSamples:w,samples:A}}function wE(t){const e=this;let n=null,i=0,r=!1,o=!1;const s=new Cr,a=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){const g=m.length!==0||p||i!==0||r;return r=p,i=m.length,g},this.beginShadows=function(){o=!0,f(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(m,p){n=f(m,p,0)},this.setState=function(m,p,g){const v=m.clippingPlanes,y=m.clipIntersection,x=m.clipShadows,h=t.get(m);if(!r||v===null||v.length===0||o&&!x)o?f(null):d();else{const _=o?0:i,S=_*4;let M=h.clippingState||null;l.value=M,M=f(v,p,S,g);for(let w=0;w!==S;++w)M[w]=n[w];h.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function d(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(m,p,g,v){const y=m!==null?m.length:0;let x=null;if(y!==0){if(x=l.value,v!==!0||x===null){const h=g+y*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(x===null||x.length<h)&&(x=new Float32Array(h));for(let S=0,M=g;S!==y;++S,M+=4)s.copy(m[S]).applyMatrix4(_,a),s.normal.toArray(x,M),x[M+3]=s.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,x}}const sr=4,gm=[.125,.215,.35,.446,.526,.582],Pr=20,CE=256,ps=new Dx,xm=new et;let gu=null,xu=0,vu=0,_u=!1;const RE=new W;class vm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,n=0,i=.1,r=100,o={}){const{size:s=256,position:a=RE}=o;gu=this._renderer.getRenderTarget(),xu=this._renderer.getActiveCubeFace(),vu=this._renderer.getActiveMipmapLevel(),_u=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ym(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(gu,xu,vu),this._renderer.xr.enabled=_u,e.scissorTest=!1,po(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===jr||e.mapping===Wo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gu=this._renderer.getRenderTarget(),xu=this._renderer.getActiveCubeFace(),vu=this._renderer.getActiveMipmapLevel(),_u=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Zt,minFilter:Zt,generateMipmaps:!1,type:Oi,format:$n,colorSpace:Vl,depthBuffer:!1},r=_m(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_m(e,n,i);const{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=PE(o)),this._blurMaterial=DE(o,e,n),this._ggxMaterial=IE(o,e,n)}return r}_compileMaterial(e){const n=new Bi(new Qn,e);this._renderer.compile(n,ps)}_sceneToCubeUV(e,n,i,r,o){const l=new In(90,1,n,i),d=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],m=this._renderer,p=m.autoClear,g=m.toneMapping;m.getClearColor(xm),m.toneMapping=di,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(r),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Bi(new ra,new Tx({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1})));const y=this._backgroundBox,x=y.material;let h=!1;const _=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,h=!0):(x.color.copy(xm),h=!0);for(let S=0;S<6;S++){const M=S%3;M===0?(l.up.set(0,d[S],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+f[S],o.y,o.z)):M===1?(l.up.set(0,0,d[S]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+f[S],o.z)):(l.up.set(0,d[S],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+f[S]));const w=this._cubeSize;po(r,M*w,S>2?w:0,w,w),m.setRenderTarget(r),h&&m.render(y,l),m.render(e,l)}m.toneMapping=g,m.autoClear=p,e.background=_}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===jr||e.mapping===Wo;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ym());const o=r?this._cubemapMaterial:this._equirectMaterial,s=this._lodMeshes[0];s.material=o;const a=o.uniforms;a.envMap.value=e;const l=this._cubeSize;po(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(s,ps)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodMeshes.length;for(let o=1;o<r;o++)this._applyGGXFilter(e,o-1,o);n.autoClear=i}_applyGGXFilter(e,n,i){const r=this._renderer,o=this._pingPongRenderTarget,s=this._ggxMaterial,a=this._lodMeshes[i];a.material=s;const l=s.uniforms,d=i/(this._lodMeshes.length-1),f=n/(this._lodMeshes.length-1),m=Math.sqrt(d*d-f*f),p=0+d*1.25,g=m*p,{_lodMax:v}=this,y=this._sizeLods[i],x=3*y*(i>v-sr?i-v+sr:0),h=4*(this._cubeSize-y);l.envMap.value=e.texture,l.roughness.value=g,l.mipInt.value=v-n,po(o,x,h,3*y,2*y),r.setRenderTarget(o),r.render(a,ps),l.envMap.value=o.texture,l.roughness.value=0,l.mipInt.value=v-i,po(e,x,h,3*y,2*y),r.setRenderTarget(e),r.render(a,ps)}_blur(e,n,i,r,o){const s=this._pingPongRenderTarget;this._halfBlur(e,s,n,i,r,"latitudinal",o),this._halfBlur(s,e,i,i,r,"longitudinal",o)}_halfBlur(e,n,i,r,o,s,a){const l=this._renderer,d=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&Ke("blur direction must be either latitudinal or longitudinal!");const f=3,m=this._lodMeshes[r];m.material=d;const p=d.uniforms,g=this._sizeLods[i]-1,v=isFinite(o)?Math.PI/(2*g):2*Math.PI/(2*Pr-1),y=o/v,x=isFinite(o)?1+Math.floor(f*y):Pr;x>Pr&&Ne(`sigmaRadians, ${o}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Pr}`);const h=[];let _=0;for(let R=0;R<Pr;++R){const E=R/y,P=Math.exp(-E*E/2);h.push(P),R===0?_+=P:R<x&&(_+=2*P)}for(let R=0;R<h.length;R++)h[R]=h[R]/_;p.envMap.value=e.texture,p.samples.value=x,p.weights.value=h,p.latitudinal.value=s==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:S}=this;p.dTheta.value=v,p.mipInt.value=S-i;const M=this._sizeLods[r],w=3*M*(r>S-sr?r-S+sr:0),A=4*(this._cubeSize-M);po(n,w,A,3*M,2*M),l.setRenderTarget(n),l.render(m,ps)}}function PE(t){const e=[],n=[],i=[];let r=t;const o=t-sr+1+gm.length;for(let s=0;s<o;s++){const a=Math.pow(2,r);e.push(a);let l=1/a;s>t-sr?l=gm[s-t+sr-1]:s===0&&(l=0),n.push(l);const d=1/(a-2),f=-d,m=1+d,p=[f,f,m,f,m,m,f,f,m,m,f,m],g=6,v=6,y=3,x=2,h=1,_=new Float32Array(y*v*g),S=new Float32Array(x*v*g),M=new Float32Array(h*v*g);for(let A=0;A<g;A++){const R=A%3*2/3-1,E=A>2?0:-1,P=[R,E,0,R+2/3,E,0,R+2/3,E+1,0,R,E,0,R+2/3,E+1,0,R,E+1,0];_.set(P,y*v*A),S.set(p,x*v*A);const N=[A,A,A,A,A,A];M.set(N,h*v*A)}const w=new Qn;w.setAttribute("position",new Un(_,y)),w.setAttribute("uv",new Un(S,x)),w.setAttribute("faceIndex",new Un(M,h)),i.push(new Bi(w,null)),r>sr&&r--}return{lodMeshes:i,sizeLods:e,sigmas:n}}function _m(t,e,n){const i=new fi(t,e,n);return i.texture.mapping=cc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function po(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function IE(t,e,n){return new hi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:CE,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:fc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function DE(t,e,n){const i=new Float32Array(Pr),r=new W(0,1,0);return new hi({name:"SphericalGaussianBlur",defines:{n:Pr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:fc(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function ym(){return new hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fc(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Sm(){return new hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function fc(){return`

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
	`}class Ux extends fi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Cx(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ra(5,5,5),o=new hi({name:"CubemapFromEquirect",uniforms:$o(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:Ii});o.uniforms.tEquirect.value=n;const s=new Bi(r,o),a=n.minFilter;return n.minFilter===Nr&&(n.minFilter=Zt),new OS(1,10,this).update(e,s),n.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const o=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(n,i,r);e.setRenderTarget(o)}}function LE(t){let e=new WeakMap,n=new WeakMap,i=null;function r(p,g=!1){return p==null?null:g?s(p):o(p)}function o(p){if(p&&p.isTexture){const g=p.mapping;if(g===jc||g===Gc)if(e.has(p)){const v=e.get(p).texture;return a(v,p.mapping)}else{const v=p.image;if(v&&v.height>0){const y=new Ux(v.height);return y.fromEquirectangularTexture(t,p),e.set(p,y),p.addEventListener("dispose",d),a(y.texture,p.mapping)}else return null}}return p}function s(p){if(p&&p.isTexture){const g=p.mapping,v=g===jc||g===Gc,y=g===jr||g===Wo;if(v||y){let x=n.get(p);const h=x!==void 0?x.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==h)return i===null&&(i=new vm(t)),x=v?i.fromEquirectangular(p,x):i.fromCubemap(p,x),x.texture.pmremVersion=p.pmremVersion,n.set(p,x),x.texture;if(x!==void 0)return x.texture;{const _=p.image;return v&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new vm(t)),x=v?i.fromEquirectangular(p):i.fromCubemap(p),x.texture.pmremVersion=p.pmremVersion,n.set(p,x),p.addEventListener("dispose",f),x.texture):null}}}return p}function a(p,g){return g===jc?p.mapping=jr:g===Gc&&(p.mapping=Wo),p}function l(p){let g=0;const v=6;for(let y=0;y<v;y++)p[y]!==void 0&&g++;return g===v}function d(p){const g=p.target;g.removeEventListener("dispose",d);const v=e.get(g);v!==void 0&&(e.delete(g),v.dispose())}function f(p){const g=p.target;g.removeEventListener("dispose",f);const v=n.get(g);v!==void 0&&(n.delete(g),v.dispose())}function m(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:m}}function NE(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&nf("WebGLRenderer: "+i+" extension not supported."),r}}}function UE(t,e,n,i){const r={},o=new WeakMap;function s(m){const p=m.target;p.index!==null&&e.remove(p.index);for(const v in p.attributes)e.remove(p.attributes[v]);p.removeEventListener("dispose",s),delete r[p.id];const g=o.get(p);g&&(e.remove(g),o.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function a(m,p){return r[p.id]===!0||(p.addEventListener("dispose",s),r[p.id]=!0,n.memory.geometries++),p}function l(m){const p=m.attributes;for(const g in p)e.update(p[g],t.ARRAY_BUFFER)}function d(m){const p=[],g=m.index,v=m.attributes.position;let y=0;if(v===void 0)return;if(g!==null){const _=g.array;y=g.version;for(let S=0,M=_.length;S<M;S+=3){const w=_[S+0],A=_[S+1],R=_[S+2];p.push(w,A,A,R,R,w)}}else{const _=v.array;y=v.version;for(let S=0,M=_.length/3-1;S<M;S+=3){const w=S+0,A=S+1,R=S+2;p.push(w,A,A,R,R,w)}}const x=new(v.count>=65535?Ex:Mx)(p,1);x.version=y;const h=o.get(m);h&&e.remove(h),o.set(m,x)}function f(m){const p=o.get(m);if(p){const g=m.index;g!==null&&p.version<g.version&&d(m)}else d(m);return o.get(m)}return{get:a,update:l,getWireframeAttribute:f}}function FE(t,e,n){let i;function r(m){i=m}let o,s;function a(m){o=m.type,s=m.bytesPerElement}function l(m,p){t.drawElements(i,p,o,m*s),n.update(p,i,1)}function d(m,p,g){g!==0&&(t.drawElementsInstanced(i,p,o,m*s,g),n.update(p,i,g))}function f(m,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,m,0,g);let y=0;for(let x=0;x<g;x++)y+=p[x];n.update(y,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=d,this.renderMultiDraw=f}function kE(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,s,a){switch(n.calls++,s){case t.TRIANGLES:n.triangles+=a*(o/3);break;case t.LINES:n.lines+=a*(o/2);break;case t.LINE_STRIP:n.lines+=a*(o-1);break;case t.LINE_LOOP:n.lines+=a*o;break;case t.POINTS:n.points+=a*o;break;default:Ke("WebGLInfo: Unknown draw mode:",s);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function OE(t,e,n){const i=new WeakMap,r=new It;function o(s,a,l){const d=s.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=f!==void 0?f.length:0;let p=i.get(a);if(p===void 0||p.count!==m){let N=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",N)};var g=N;p!==void 0&&p.texture.dispose();const v=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let M=0;v===!0&&(M=1),y===!0&&(M=2),x===!0&&(M=3);let w=a.attributes.position.count*M,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const R=new Float32Array(w*A*4*m),E=new _x(R,w,A,m);E.type=si,E.needsUpdate=!0;const P=M*4;for(let L=0;L<m;L++){const V=h[L],Y=_[L],Z=S[L],I=w*A*4*L;for(let B=0;B<V.count;B++){const k=B*P;v===!0&&(r.fromBufferAttribute(V,B),R[I+k+0]=r.x,R[I+k+1]=r.y,R[I+k+2]=r.z,R[I+k+3]=0),y===!0&&(r.fromBufferAttribute(Y,B),R[I+k+4]=r.x,R[I+k+5]=r.y,R[I+k+6]=r.z,R[I+k+7]=0),x===!0&&(r.fromBufferAttribute(Z,B),R[I+k+8]=r.x,R[I+k+9]=r.y,R[I+k+10]=r.z,R[I+k+11]=Z.itemSize===4?r.w:1)}}p={count:m,texture:E,size:new ct(w,A)},i.set(a,p),a.addEventListener("dispose",N)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",s.morphTexture,n);else{let v=0;for(let x=0;x<d.length;x++)v+=d[x];const y=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(t,"morphTargetBaseInfluence",y),l.getUniforms().setValue(t,"morphTargetInfluences",d)}l.getUniforms().setValue(t,"morphTargetsTexture",p.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",p.size)}return{update:o}}function zE(t,e,n,i,r){let o=new WeakMap;function s(d){const f=r.render.frame,m=d.geometry,p=e.get(d,m);if(o.get(p)!==f&&(e.update(p),o.set(p,f)),d.isInstancedMesh&&(d.hasEventListener("dispose",l)===!1&&d.addEventListener("dispose",l),o.get(d)!==f&&(n.update(d.instanceMatrix,t.ARRAY_BUFFER),d.instanceColor!==null&&n.update(d.instanceColor,t.ARRAY_BUFFER),o.set(d,f))),d.isSkinnedMesh){const g=d.skeleton;o.get(g)!==f&&(g.update(),o.set(g,f))}return p}function a(){o=new WeakMap}function l(d){const f=d.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:s,dispose:a}}const BE={[ix]:"LINEAR_TONE_MAPPING",[rx]:"REINHARD_TONE_MAPPING",[ox]:"CINEON_TONE_MAPPING",[sx]:"ACES_FILMIC_TONE_MAPPING",[lx]:"AGX_TONE_MAPPING",[cx]:"NEUTRAL_TONE_MAPPING",[ax]:"CUSTOM_TONE_MAPPING"};function HE(t,e,n,i,r){const o=new fi(e,n,{type:t,depthBuffer:i,stencilBuffer:r,depthTexture:i?new qo(e,n):void 0}),s=new fi(e,n,{type:Oi,depthBuffer:!1,stencilBuffer:!1}),a=new Qn;a.setAttribute("position",new Li([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new Li([0,2,0,0,2,0],2));const l=new US({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Bi(a,l),f=new Dx(-1,1,1,-1,0,1);let m=null,p=null,g=!1,v,y=null,x=[],h=!1;this.setSize=function(_,S){o.setSize(_,S),s.setSize(_,S);for(let M=0;M<x.length;M++){const w=x[M];w.setSize&&w.setSize(_,S)}},this.setEffects=function(_){x=_,h=x.length>0&&x[0].isRenderPass===!0;const S=o.width,M=o.height;for(let w=0;w<x.length;w++){const A=x[w];A.setSize&&A.setSize(S,M)}},this.begin=function(_,S){if(g||_.toneMapping===di&&x.length===0)return!1;if(y=S,S!==null){const M=S.width,w=S.height;(o.width!==M||o.height!==w)&&this.setSize(M,w)}return h===!1&&_.setRenderTarget(o),v=_.toneMapping,_.toneMapping=di,!0},this.hasRenderPass=function(){return h},this.end=function(_,S){_.toneMapping=v,g=!0;let M=o,w=s;for(let A=0;A<x.length;A++){const R=x[A];if(R.enabled!==!1&&(R.render(_,w,M,S),R.needsSwap!==!1)){const E=M;M=w,w=E}}if(m!==_.outputColorSpace||p!==_.toneMapping){m=_.outputColorSpace,p=_.toneMapping,l.defines={},$e.getTransfer(m)===rt&&(l.defines.SRGB_TRANSFER="");const A=BE[p];A&&(l.defines[A]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=M.texture,_.setRenderTarget(y),_.render(d,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),s.dispose(),a.dispose(),l.dispose()}}const Fx=new on,sf=new qo(1,1),kx=new _x,Ox=new dS,zx=new Cx,Mm=[],Em=[],bm=new Float32Array(16),Tm=new Float32Array(9),Am=new Float32Array(4);function Jo(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let o=Mm[r];if(o===void 0&&(o=new Float32Array(r),Mm[r]=o),e!==0){i.toArray(o,0);for(let s=1,a=0;s!==e;++s)a+=n,t[s].toArray(o,a)}return o}function kt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Ot(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function pc(t,e){let n=Em[e];n===void 0&&(n=new Int32Array(e),Em[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function VE(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function jE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(kt(n,e))return;t.uniform2fv(this.addr,e),Ot(n,e)}}function GE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(kt(n,e))return;t.uniform3fv(this.addr,e),Ot(n,e)}}function WE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(kt(n,e))return;t.uniform4fv(this.addr,e),Ot(n,e)}}function qE(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(kt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ot(n,e)}else{if(kt(n,i))return;Am.set(i),t.uniformMatrix2fv(this.addr,!1,Am),Ot(n,i)}}function $E(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(kt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ot(n,e)}else{if(kt(n,i))return;Tm.set(i),t.uniformMatrix3fv(this.addr,!1,Tm),Ot(n,i)}}function XE(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(kt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ot(n,e)}else{if(kt(n,i))return;bm.set(i),t.uniformMatrix4fv(this.addr,!1,bm),Ot(n,i)}}function YE(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function KE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(kt(n,e))return;t.uniform2iv(this.addr,e),Ot(n,e)}}function QE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(kt(n,e))return;t.uniform3iv(this.addr,e),Ot(n,e)}}function ZE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(kt(n,e))return;t.uniform4iv(this.addr,e),Ot(n,e)}}function JE(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function eb(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(kt(n,e))return;t.uniform2uiv(this.addr,e),Ot(n,e)}}function tb(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(kt(n,e))return;t.uniform3uiv(this.addr,e),Ot(n,e)}}function nb(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(kt(n,e))return;t.uniform4uiv(this.addr,e),Ot(n,e)}}function ib(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let o;this.type===t.SAMPLER_2D_SHADOW?(sf.compareFunction=n.isReversedDepthBuffer()?pp:fp,o=sf):o=Fx,n.setTexture2D(e||o,r)}function rb(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Ox,r)}function ob(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||zx,r)}function sb(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||kx,r)}function ab(t){switch(t){case 5126:return VE;case 35664:return jE;case 35665:return GE;case 35666:return WE;case 35674:return qE;case 35675:return $E;case 35676:return XE;case 5124:case 35670:return YE;case 35667:case 35671:return KE;case 35668:case 35672:return QE;case 35669:case 35673:return ZE;case 5125:return JE;case 36294:return eb;case 36295:return tb;case 36296:return nb;case 35678:case 36198:case 36298:case 36306:case 35682:return ib;case 35679:case 36299:case 36307:return rb;case 35680:case 36300:case 36308:case 36293:return ob;case 36289:case 36303:case 36311:case 36292:return sb}}function lb(t,e){t.uniform1fv(this.addr,e)}function cb(t,e){const n=Jo(e,this.size,2);t.uniform2fv(this.addr,n)}function ub(t,e){const n=Jo(e,this.size,3);t.uniform3fv(this.addr,n)}function db(t,e){const n=Jo(e,this.size,4);t.uniform4fv(this.addr,n)}function fb(t,e){const n=Jo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function pb(t,e){const n=Jo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function hb(t,e){const n=Jo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function mb(t,e){t.uniform1iv(this.addr,e)}function gb(t,e){t.uniform2iv(this.addr,e)}function xb(t,e){t.uniform3iv(this.addr,e)}function vb(t,e){t.uniform4iv(this.addr,e)}function _b(t,e){t.uniform1uiv(this.addr,e)}function yb(t,e){t.uniform2uiv(this.addr,e)}function Sb(t,e){t.uniform3uiv(this.addr,e)}function Mb(t,e){t.uniform4uiv(this.addr,e)}function Eb(t,e,n){const i=this.cache,r=e.length,o=pc(n,r);kt(i,o)||(t.uniform1iv(this.addr,o),Ot(i,o));let s;this.type===t.SAMPLER_2D_SHADOW?s=sf:s=Fx;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||s,o[a])}function bb(t,e,n){const i=this.cache,r=e.length,o=pc(n,r);kt(i,o)||(t.uniform1iv(this.addr,o),Ot(i,o));for(let s=0;s!==r;++s)n.setTexture3D(e[s]||Ox,o[s])}function Tb(t,e,n){const i=this.cache,r=e.length,o=pc(n,r);kt(i,o)||(t.uniform1iv(this.addr,o),Ot(i,o));for(let s=0;s!==r;++s)n.setTextureCube(e[s]||zx,o[s])}function Ab(t,e,n){const i=this.cache,r=e.length,o=pc(n,r);kt(i,o)||(t.uniform1iv(this.addr,o),Ot(i,o));for(let s=0;s!==r;++s)n.setTexture2DArray(e[s]||kx,o[s])}function wb(t){switch(t){case 5126:return lb;case 35664:return cb;case 35665:return ub;case 35666:return db;case 35674:return fb;case 35675:return pb;case 35676:return hb;case 5124:case 35670:return mb;case 35667:case 35671:return gb;case 35668:case 35672:return xb;case 35669:case 35673:return vb;case 5125:return _b;case 36294:return yb;case 36295:return Sb;case 36296:return Mb;case 35678:case 36198:case 36298:case 36306:case 35682:return Eb;case 35679:case 36299:case 36307:return bb;case 35680:case 36300:case 36308:case 36293:return Tb;case 36289:case 36303:case 36311:case 36292:return Ab}}class Cb{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=ab(n.type)}}class Rb{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=wb(n.type)}}class Pb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let o=0,s=r.length;o!==s;++o){const a=r[o];a.setValue(e,n[a.id],i)}}}const yu=/(\w+)(\])?(\[|\.)?/g;function wm(t,e){t.seq.push(e),t.map[e.id]=e}function Ib(t,e,n){const i=t.name,r=i.length;for(yu.lastIndex=0;;){const o=yu.exec(i),s=yu.lastIndex;let a=o[1];const l=o[2]==="]",d=o[3];if(l&&(a=a|0),d===void 0||d==="["&&s+2===r){wm(n,d===void 0?new Cb(a,t,e):new Rb(a,t,e));break}else{let m=n.map[a];m===void 0&&(m=new Pb(a),wm(n,m)),n=m}}}class ml{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const a=e.getActiveUniform(n,s),l=e.getUniformLocation(n,a.name);Ib(a,l,this)}const r=[],o=[];for(const s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):o.push(s);r.length>0&&(this.seq=r.concat(o))}setValue(e,n,i,r){const o=this.map[n];o!==void 0&&o.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let o=0,s=n.length;o!==s;++o){const a=n[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,o=e.length;r!==o;++r){const s=e[r];s.id in n&&i.push(s)}return i}}function Cm(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const Db=37297;let Lb=0;function Nb(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),o=Math.min(e+6,n.length);for(let s=r;s<o;s++){const a=s+1;i.push(`${a===e?">":" "} ${a}: ${n[s]}`)}return i.join(`
`)}const Rm=new ke;function Ub(t){$e._getMatrix(Rm,$e.workingColorSpace,t);const e=`mat3( ${Rm.elements.map(n=>n.toFixed(4))} )`;switch($e.getTransfer(t)){case jl:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Pm(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),o=(t.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const a=parseInt(s[1]);return n.toUpperCase()+`

`+o+`

`+Nb(t.getShaderSource(e),a)}else return o}function Fb(t,e){const n=Ub(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}const kb={[ix]:"Linear",[rx]:"Reinhard",[ox]:"Cineon",[sx]:"ACESFilmic",[lx]:"AgX",[cx]:"Neutral",[ax]:"Custom"};function Ob(t,e){const n=kb[e];return n===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Qa=new W;function zb(){$e.getLuminanceCoefficients(Qa);const t=Qa.x.toFixed(4),e=Qa.y.toFixed(4),n=Qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bb(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function Hb(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function Vb(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const o=t.getActiveAttrib(e,r),s=o.name;let a=1;o.type===t.FLOAT_MAT2&&(a=2),o.type===t.FLOAT_MAT3&&(a=3),o.type===t.FLOAT_MAT4&&(a=4),n[s]={type:o.type,location:t.getAttribLocation(e,s),locationSize:a}}return n}function ys(t){return t!==""}function Im(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dm(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const jb=/^[ \t]*#include +<([\w\d./]+)>/gm;function af(t){return t.replace(jb,Wb)}const Gb=new Map;function Wb(t,e){let n=Ve[e];if(n===void 0){const i=Gb.get(e);if(i!==void 0)n=Ve[i],Ne('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return af(n)}const qb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lm(t){return t.replace(qb,$b)}function $b(t,e,n,i){let r="";for(let o=parseInt(e);o<parseInt(n);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function Nm(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Xb={[ul]:"SHADOWMAP_TYPE_PCF",[_s]:"SHADOWMAP_TYPE_VSM"};function Yb(t){return Xb[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Kb={[jr]:"ENVMAP_TYPE_CUBE",[Wo]:"ENVMAP_TYPE_CUBE",[cc]:"ENVMAP_TYPE_CUBE_UV"};function Qb(t){return t.envMap===!1?"ENVMAP_TYPE_CUBE":Kb[t.envMapMode]||"ENVMAP_TYPE_CUBE"}const Zb={[Wo]:"ENVMAP_MODE_REFRACTION"};function Jb(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":Zb[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const eT={[nx]:"ENVMAP_BLENDING_MULTIPLY",[Gy]:"ENVMAP_BLENDING_MIX",[Wy]:"ENVMAP_BLENDING_ADD"};function tT(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":eT[t.combine]||"ENVMAP_BLENDING_NONE"}function nT(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function iT(t,e,n,i){const r=t.getContext(),o=n.defines;let s=n.vertexShader,a=n.fragmentShader;const l=Yb(n),d=Qb(n),f=Jb(n),m=tT(n),p=nT(n),g=Bb(n),v=Hb(o),y=r.createProgram();let x,h,_=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(ys).join(`
`),x.length>0&&(x+=`
`),h=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(ys).join(`
`),h.length>0&&(h+=`
`)):(x=[Nm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),h=[Nm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.envMap?"#define "+f:"",n.envMap?"#define "+m:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==di?"#define TONE_MAPPING":"",n.toneMapping!==di?Ve.tonemapping_pars_fragment:"",n.toneMapping!==di?Ob("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,Fb("linearToOutputTexel",n.outputColorSpace),zb(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ys).join(`
`)),s=af(s),s=Im(s,n),s=Dm(s,n),a=af(a),a=Im(a,n),a=Dm(a,n),s=Lm(s),a=Lm(a),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,h=["#define varying in",n.glslVersion===qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const S=_+x+s,M=_+h+a,w=Cm(r,r.VERTEX_SHADER,S),A=Cm(r,r.FRAGMENT_SHADER,M);r.attachShader(y,w),r.attachShader(y,A),n.index0AttributeName!==void 0?r.bindAttribLocation(y,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function R(L){if(t.debug.checkShaderErrors){const V=r.getProgramInfoLog(y)||"",Y=r.getShaderInfoLog(w)||"",Z=r.getShaderInfoLog(A)||"",I=V.trim(),B=Y.trim(),k=Z.trim();let D=!0,z=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(D=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,y,w,A);else{const K=Pm(r,w,"vertex"),oe=Pm(r,A,"fragment");Ke("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+I+`
`+K+`
`+oe)}else I!==""?Ne("WebGLProgram: Program Info Log:",I):(B===""||k==="")&&(z=!1);z&&(L.diagnostics={runnable:D,programLog:I,vertexShader:{log:B,prefix:x},fragmentShader:{log:k,prefix:h}})}r.deleteShader(w),r.deleteShader(A),E=new ml(r,y),P=Vb(r,y)}let E;this.getUniforms=function(){return E===void 0&&R(this),E};let P;this.getAttributes=function(){return P===void 0&&R(this),P};let N=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(y,Db)),N},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Lb++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=w,this.fragmentShader=A,this}let rT=0;class oT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),o=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(o)===!1&&(s.add(o),o.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new sT(e),n.set(e,i)),i}}class sT{constructor(e){this.id=rT++,this.code=e,this.usedTimes=0}}function aT(t){return t===Gr||t===Bl||t===Hl}function lT(t,e,n,i,r,o){const s=new yx,a=new oT,l=new Set,d=[],f=new Map,m=i.logarithmicDepthBuffer;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return l.add(E),E===0?"uv":`uv${E}`}function y(E,P,N,L,V,Y){const Z=L.fog,I=V.geometry,B=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?L.environment:null,k=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,D=e.get(E.envMap||B,k),z=D&&D.mapping===cc?D.image.height:null,K=g[E.type];E.precision!==null&&(p=i.getMaxPrecision(E.precision),p!==E.precision&&Ne("WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const oe=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ue=oe!==void 0?oe.length:0;let Pe=0;I.morphAttributes.position!==void 0&&(Pe=1),I.morphAttributes.normal!==void 0&&(Pe=2),I.morphAttributes.color!==void 0&&(Pe=3);let Ie,Le,Q,pe;if(K){const Oe=ri[K];Ie=Oe.vertexShader,Le=Oe.fragmentShader}else Ie=E.vertexShader,Le=E.fragmentShader,a.update(E),Q=a.getVertexShaderID(E),pe=a.getFragmentShaderID(E);const ae=t.getRenderTarget(),Re=t.state.buffers.depth.getReversed(),Ue=V.isInstancedMesh===!0,De=V.isBatchedMesh===!0,it=!!E.map,He=!!E.matcap,nt=!!D,ut=!!E.aoMap,je=!!E.lightMap,Et=!!E.bumpMap,gt=!!E.normalMap,en=!!E.displacementMap,F=!!E.emissiveMap,At=!!E.metalnessMap,Ge=!!E.roughnessMap,st=E.anisotropy>0,me=E.clearcoat>0,pt=E.dispersion>0,C=E.iridescence>0,b=E.sheen>0,H=E.transmission>0,te=st&&!!E.anisotropyMap,ne=me&&!!E.clearcoatMap,X=me&&!!E.clearcoatNormalMap,ie=me&&!!E.clearcoatRoughnessMap,$=C&&!!E.iridescenceMap,ee=C&&!!E.iridescenceThicknessMap,xe=b&&!!E.sheenColorMap,Me=b&&!!E.sheenRoughnessMap,de=!!E.specularMap,le=!!E.specularColorMap,Fe=!!E.specularIntensityMap,Be=H&&!!E.transmissionMap,Ze=H&&!!E.thicknessMap,U=!!E.gradientMap,ce=!!E.alphaMap,J=E.alphaTest>0,ye=!!E.alphaHash,fe=!!E.extensions;let re=di;E.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(re=t.toneMapping);const Ae={shaderID:K,shaderType:E.type,shaderName:E.name,vertexShader:Ie,fragmentShader:Le,defines:E.defines,customVertexShaderID:Q,customFragmentShaderID:pe,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:De,batchingColor:De&&V._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&V.instanceColor!==null,instancingMorph:Ue&&V.morphTexture!==null,outputColorSpace:ae===null?t.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:it,matcap:He,envMap:nt,envMapMode:nt&&D.mapping,envMapCubeUVHeight:z,aoMap:ut,lightMap:je,bumpMap:Et,normalMap:gt,displacementMap:en,emissiveMap:F,normalMapObjectSpace:gt&&E.normalMapType===Xy,normalMapTangentSpace:gt&&E.normalMapType===jh,packedNormalMap:gt&&E.normalMapType===jh&&aT(E.normalMap.format),metalnessMap:At,roughnessMap:Ge,anisotropy:st,anisotropyMap:te,clearcoat:me,clearcoatMap:ne,clearcoatNormalMap:X,clearcoatRoughnessMap:ie,dispersion:pt,iridescence:C,iridescenceMap:$,iridescenceThicknessMap:ee,sheen:b,sheenColorMap:xe,sheenRoughnessMap:Me,specularMap:de,specularColorMap:le,specularIntensityMap:Fe,transmission:H,transmissionMap:Be,thicknessMap:Ze,gradientMap:U,opaque:E.transparent===!1&&E.blending===Uo&&E.alphaToCoverage===!1,alphaMap:ce,alphaTest:J,alphaHash:ye,combine:E.combine,mapUv:it&&v(E.map.channel),aoMapUv:ut&&v(E.aoMap.channel),lightMapUv:je&&v(E.lightMap.channel),bumpMapUv:Et&&v(E.bumpMap.channel),normalMapUv:gt&&v(E.normalMap.channel),displacementMapUv:en&&v(E.displacementMap.channel),emissiveMapUv:F&&v(E.emissiveMap.channel),metalnessMapUv:At&&v(E.metalnessMap.channel),roughnessMapUv:Ge&&v(E.roughnessMap.channel),anisotropyMapUv:te&&v(E.anisotropyMap.channel),clearcoatMapUv:ne&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:X&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:$&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Me&&v(E.sheenRoughnessMap.channel),specularMapUv:de&&v(E.specularMap.channel),specularColorMapUv:le&&v(E.specularColorMap.channel),specularIntensityMapUv:Fe&&v(E.specularIntensityMap.channel),transmissionMapUv:Be&&v(E.transmissionMap.channel),thicknessMapUv:Ze&&v(E.thicknessMap.channel),alphaMapUv:ce&&v(E.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(gt||st),vertexNormals:!!I.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!I.attributes.uv&&(it||ce),fog:!!Z,useFog:E.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||I.attributes.normal===void 0&&gt===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Re,skinning:V.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Pe,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:Y.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:t.shadowMap.enabled&&N.length>0,shadowMapType:t.shadowMap.type,toneMapping:re,decodeVideoTexture:it&&E.map.isVideoTexture===!0&&$e.getTransfer(E.map.colorSpace)===rt,decodeVideoTextureEmissive:F&&E.emissiveMap.isVideoTexture===!0&&$e.getTransfer(E.emissiveMap.colorSpace)===rt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ti,flipSided:E.side===hn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:fe&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&E.extensions.multiDraw===!0||De)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function x(E){const P=[];if(E.shaderID?P.push(E.shaderID):(P.push(E.customVertexShaderID),P.push(E.customFragmentShaderID)),E.defines!==void 0)for(const N in E.defines)P.push(N),P.push(E.defines[N]);return E.isRawShaderMaterial===!1&&(h(P,E),_(P,E),P.push(t.outputColorSpace)),P.push(E.customProgramCacheKey),P.join()}function h(E,P){E.push(P.precision),E.push(P.outputColorSpace),E.push(P.envMapMode),E.push(P.envMapCubeUVHeight),E.push(P.mapUv),E.push(P.alphaMapUv),E.push(P.lightMapUv),E.push(P.aoMapUv),E.push(P.bumpMapUv),E.push(P.normalMapUv),E.push(P.displacementMapUv),E.push(P.emissiveMapUv),E.push(P.metalnessMapUv),E.push(P.roughnessMapUv),E.push(P.anisotropyMapUv),E.push(P.clearcoatMapUv),E.push(P.clearcoatNormalMapUv),E.push(P.clearcoatRoughnessMapUv),E.push(P.iridescenceMapUv),E.push(P.iridescenceThicknessMapUv),E.push(P.sheenColorMapUv),E.push(P.sheenRoughnessMapUv),E.push(P.specularMapUv),E.push(P.specularColorMapUv),E.push(P.specularIntensityMapUv),E.push(P.transmissionMapUv),E.push(P.thicknessMapUv),E.push(P.combine),E.push(P.fogExp2),E.push(P.sizeAttenuation),E.push(P.morphTargetsCount),E.push(P.morphAttributeCount),E.push(P.numDirLights),E.push(P.numPointLights),E.push(P.numSpotLights),E.push(P.numSpotLightMaps),E.push(P.numHemiLights),E.push(P.numRectAreaLights),E.push(P.numDirLightShadows),E.push(P.numPointLightShadows),E.push(P.numSpotLightShadows),E.push(P.numSpotLightShadowsWithMaps),E.push(P.numLightProbes),E.push(P.shadowMapType),E.push(P.toneMapping),E.push(P.numClippingPlanes),E.push(P.numClipIntersection),E.push(P.depthPacking)}function _(E,P){s.disableAll(),P.instancing&&s.enable(0),P.instancingColor&&s.enable(1),P.instancingMorph&&s.enable(2),P.matcap&&s.enable(3),P.envMap&&s.enable(4),P.normalMapObjectSpace&&s.enable(5),P.normalMapTangentSpace&&s.enable(6),P.clearcoat&&s.enable(7),P.iridescence&&s.enable(8),P.alphaTest&&s.enable(9),P.vertexColors&&s.enable(10),P.vertexAlphas&&s.enable(11),P.vertexUv1s&&s.enable(12),P.vertexUv2s&&s.enable(13),P.vertexUv3s&&s.enable(14),P.vertexTangents&&s.enable(15),P.anisotropy&&s.enable(16),P.alphaHash&&s.enable(17),P.batching&&s.enable(18),P.dispersion&&s.enable(19),P.batchingColor&&s.enable(20),P.gradientMap&&s.enable(21),P.packedNormalMap&&s.enable(22),P.vertexNormals&&s.enable(23),E.push(s.mask),s.disableAll(),P.fog&&s.enable(0),P.useFog&&s.enable(1),P.flatShading&&s.enable(2),P.logarithmicDepthBuffer&&s.enable(3),P.reversedDepthBuffer&&s.enable(4),P.skinning&&s.enable(5),P.morphTargets&&s.enable(6),P.morphNormals&&s.enable(7),P.morphColors&&s.enable(8),P.premultipliedAlpha&&s.enable(9),P.shadowMapEnabled&&s.enable(10),P.doubleSided&&s.enable(11),P.flipSided&&s.enable(12),P.useDepthPacking&&s.enable(13),P.dithering&&s.enable(14),P.transmission&&s.enable(15),P.sheen&&s.enable(16),P.opaque&&s.enable(17),P.pointsUvs&&s.enable(18),P.decodeVideoTexture&&s.enable(19),P.decodeVideoTextureEmissive&&s.enable(20),P.alphaToCoverage&&s.enable(21),P.numLightProbeGrids>0&&s.enable(22),E.push(s.mask)}function S(E){const P=g[E.type];let N;if(P){const L=ri[P];N=DS.clone(L.uniforms)}else N=E.uniforms;return N}function M(E,P){let N=f.get(P);return N!==void 0?++N.usedTimes:(N=new iT(t,P,E,r),d.push(N),f.set(P,N)),N}function w(E){if(--E.usedTimes===0){const P=d.indexOf(E);d[P]=d[d.length-1],d.pop(),f.delete(E.cacheKey),E.destroy()}}function A(E){a.remove(E)}function R(){a.dispose()}return{getParameters:y,getProgramCacheKey:x,getUniforms:S,acquireProgram:M,releaseProgram:w,releaseShaderCache:A,programs:d,dispose:R}}function cT(){let t=new WeakMap;function e(s){return t.has(s)}function n(s){let a=t.get(s);return a===void 0&&(a={},t.set(s,a)),a}function i(s){t.delete(s)}function r(s,a,l){t.get(s)[a]=l}function o(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:o}}function uT(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Um(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Fm(){const t=[];let e=0;const n=[],i=[],r=[];function o(){e=0,n.length=0,i.length=0,r.length=0}function s(p){let g=0;return p.isInstancedMesh&&(g+=2),p.isSkinnedMesh&&(g+=1),g}function a(p,g,v,y,x,h){let _=t[e];return _===void 0?(_={id:p.id,object:p,geometry:g,material:v,materialVariant:s(p),groupOrder:y,renderOrder:p.renderOrder,z:x,group:h},t[e]=_):(_.id=p.id,_.object=p,_.geometry=g,_.material=v,_.materialVariant=s(p),_.groupOrder=y,_.renderOrder=p.renderOrder,_.z=x,_.group=h),e++,_}function l(p,g,v,y,x,h){const _=a(p,g,v,y,x,h);v.transmission>0?i.push(_):v.transparent===!0?r.push(_):n.push(_)}function d(p,g,v,y,x,h){const _=a(p,g,v,y,x,h);v.transmission>0?i.unshift(_):v.transparent===!0?r.unshift(_):n.unshift(_)}function f(p,g){n.length>1&&n.sort(p||uT),i.length>1&&i.sort(g||Um),r.length>1&&r.sort(g||Um)}function m(){for(let p=e,g=t.length;p<g;p++){const v=t[p];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:n,transmissive:i,transparent:r,init:o,push:l,unshift:d,finish:m,sort:f}}function dT(){let t=new WeakMap;function e(i,r){const o=t.get(i);let s;return o===void 0?(s=new Fm,t.set(i,[s])):r>=o.length?(s=new Fm,o.push(s)):s=o[r],s}function n(){t=new WeakMap}return{get:e,dispose:n}}function fT(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new W,color:new et};break;case"SpotLight":n={position:new W,direction:new W,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new W,color:new et,distance:0,decay:0};break;case"HemisphereLight":n={direction:new W,skyColor:new et,groundColor:new et};break;case"RectAreaLight":n={color:new et,position:new W,halfWidth:new W,halfHeight:new W};break}return t[e.id]=n,n}}}function pT(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let hT=0;function mT(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function gT(t){const e=new fT,n=pT(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new W);const r=new W,o=new Nt,s=new Nt;function a(d){let f=0,m=0,p=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let g=0,v=0,y=0,x=0,h=0,_=0,S=0,M=0,w=0,A=0,R=0;d.sort(mT);for(let P=0,N=d.length;P<N;P++){const L=d[P],V=L.color,Y=L.intensity,Z=L.distance;let I=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Gr?I=L.shadow.map.texture:I=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=V.r*Y,m+=V.g*Y,p+=V.b*Y;else if(L.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(L.sh.coefficients[B],Y);R++}else if(L.isDirectionalLight){const B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const k=L.shadow,D=n.get(L);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,i.directionalShadow[g]=D,i.directionalShadowMap[g]=I,i.directionalShadowMatrix[g]=L.shadow.matrix,_++}i.directional[g]=B,g++}else if(L.isSpotLight){const B=e.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(V).multiplyScalar(Y),B.distance=Z,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,i.spot[y]=B;const k=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,k.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[y]=k.matrix,L.castShadow){const D=n.get(L);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,i.spotShadow[y]=D,i.spotShadowMap[y]=I,M++}y++}else if(L.isRectAreaLight){const B=e.get(L);B.color.copy(V).multiplyScalar(Y),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),i.rectArea[x]=B,x++}else if(L.isPointLight){const B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){const k=L.shadow,D=n.get(L);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,D.shadowCameraNear=k.camera.near,D.shadowCameraFar=k.camera.far,i.pointShadow[v]=D,i.pointShadowMap[v]=I,i.pointShadowMatrix[v]=L.shadow.matrix,S++}i.point[v]=B,v++}else if(L.isHemisphereLight){const B=e.get(L);B.skyColor.copy(L.color).multiplyScalar(Y),B.groundColor.copy(L.groundColor).multiplyScalar(Y),i.hemi[h]=B,h++}}x>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=m,i.ambient[2]=p;const E=i.hash;(E.directionalLength!==g||E.pointLength!==v||E.spotLength!==y||E.rectAreaLength!==x||E.hemiLength!==h||E.numDirectionalShadows!==_||E.numPointShadows!==S||E.numSpotShadows!==M||E.numSpotMaps!==w||E.numLightProbes!==R)&&(i.directional.length=g,i.spot.length=y,i.rectArea.length=x,i.point.length=v,i.hemi.length=h,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=M+w-A,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,E.directionalLength=g,E.pointLength=v,E.spotLength=y,E.rectAreaLength=x,E.hemiLength=h,E.numDirectionalShadows=_,E.numPointShadows=S,E.numSpotShadows=M,E.numSpotMaps=w,E.numLightProbes=R,i.version=hT++)}function l(d,f){let m=0,p=0,g=0,v=0,y=0;const x=f.matrixWorldInverse;for(let h=0,_=d.length;h<_;h++){const S=d[h];if(S.isDirectionalLight){const M=i.directional[m];M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(x),m++}else if(S.isSpotLight){const M=i.spot[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(x),M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(x),g++}else if(S.isRectAreaLight){const M=i.rectArea[v];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(x),s.identity(),o.copy(S.matrixWorld),o.premultiply(x),s.extractRotation(o),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(s),M.halfHeight.applyMatrix4(s),v++}else if(S.isPointLight){const M=i.point[p];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(x),p++}else if(S.isHemisphereLight){const M=i.hemi[y];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(x),y++}}}return{setup:a,setupView:l,state:i}}function km(t){const e=new gT(t),n=[],i=[],r=[];function o(p){m.camera=p,n.length=0,i.length=0,r.length=0}function s(p){n.push(p)}function a(p){i.push(p)}function l(p){r.push(p)}function d(){e.setup(n)}function f(p){e.setupView(n,p)}const m={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:m,setupLights:d,setupLightsView:f,pushLight:s,pushShadow:a,pushLightProbeGrid:l}}function xT(t){let e=new WeakMap;function n(r,o=0){const s=e.get(r);let a;return s===void 0?(a=new km(t),e.set(r,[a])):o>=s.length?(a=new km(t),s.push(a)):a=s[o],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const vT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_T=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,yT=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],ST=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Om=new Nt,hs=new W,Su=new W;function MT(t,e,n){let i=new Ax;const r=new ct,o=new ct,s=new It,a=new FS,l=new kS,d={},f=n.maxTextureSize,m={[xr]:hn,[hn]:xr,[Ti]:Ti},p=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:vT,fragmentShader:_T}),g=p.clone();g.defines.HORIZONTAL_PASS=1;const v=new Qn;v.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Bi(v,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ul;let h=this.type;this.render=function(A,R,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||A.length===0)return;this.type===Ty&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ul);const P=t.getRenderTarget(),N=t.getActiveCubeFace(),L=t.getActiveMipmapLevel(),V=t.state;V.setBlending(Ii),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const Y=h!==this.type;Y&&R.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(I=>I.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,I=A.length;Z<I;Z++){const B=A[Z],k=B.shadow;if(k===void 0){Ne("WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const D=k.getFrameExtents();r.multiply(D),o.copy(k.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(o.x=Math.floor(f/D.x),r.x=o.x*D.x,k.mapSize.x=o.x),r.y>f&&(o.y=Math.floor(f/D.y),r.y=o.y*D.y,k.mapSize.y=o.y));const z=t.state.buffers.depth.getReversed();if(k.camera._reversedDepth=z,k.map===null||Y===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===_s){if(B.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new fi(r.x,r.y,{format:Gr,type:Oi,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),k.map.texture.name=B.name+".shadowMap",k.map.depthTexture=new qo(r.x,r.y,si),k.map.depthTexture.name=B.name+".shadowMapDepth",k.map.depthTexture.format=zi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=jt,k.map.depthTexture.magFilter=jt}else B.isPointLight?(k.map=new Ux(r.x),k.map.depthTexture=new PS(r.x,pi)):(k.map=new fi(r.x,r.y),k.map.depthTexture=new qo(r.x,r.y,pi)),k.map.depthTexture.name=B.name+".shadowMap",k.map.depthTexture.format=zi,this.type===ul?(k.map.depthTexture.compareFunction=z?pp:fp,k.map.depthTexture.minFilter=Zt,k.map.depthTexture.magFilter=Zt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=jt,k.map.depthTexture.magFilter=jt);k.camera.updateProjectionMatrix()}const K=k.map.isWebGLCubeRenderTarget?6:1;for(let oe=0;oe<K;oe++){if(k.map.isWebGLCubeRenderTarget)t.setRenderTarget(k.map,oe),t.clear();else{oe===0&&(t.setRenderTarget(k.map),t.clear());const ue=k.getViewport(oe);s.set(o.x*ue.x,o.y*ue.y,o.x*ue.z,o.y*ue.w),V.viewport(s)}if(B.isPointLight){const ue=k.camera,Pe=k.matrix,Ie=B.distance||ue.far;Ie!==ue.far&&(ue.far=Ie,ue.updateProjectionMatrix()),hs.setFromMatrixPosition(B.matrixWorld),ue.position.copy(hs),Su.copy(ue.position),Su.add(yT[oe]),ue.up.copy(ST[oe]),ue.lookAt(Su),ue.updateMatrixWorld(),Pe.makeTranslation(-hs.x,-hs.y,-hs.z),Om.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Om,ue.coordinateSystem,ue.reversedDepth)}else k.updateMatrices(B);i=k.getFrustum(),M(R,E,k.camera,B,this.type)}k.isPointLightShadow!==!0&&this.type===_s&&_(k,E),k.needsUpdate=!1}h=this.type,x.needsUpdate=!1,t.setRenderTarget(P,N,L)};function _(A,R){const E=e.update(y);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new fi(r.x,r.y,{format:Gr,type:Oi})),p.uniforms.shadow_pass.value=A.map.depthTexture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(R,null,E,p,y,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value=A.mapSize,g.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(R,null,E,g,y,null)}function S(A,R,E,P){let N=null;const L=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)N=L;else if(N=E.isPointLight===!0?l:a,t.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const V=N.uuid,Y=R.uuid;let Z=d[V];Z===void 0&&(Z={},d[V]=Z);let I=Z[Y];I===void 0&&(I=N.clone(),Z[Y]=I,R.addEventListener("dispose",w)),N=I}if(N.visible=R.visible,N.wireframe=R.wireframe,P===_s?N.side=R.shadowSide!==null?R.shadowSide:R.side:N.side=R.shadowSide!==null?R.shadowSide:m[R.side],N.alphaMap=R.alphaMap,N.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,N.map=R.map,N.clipShadows=R.clipShadows,N.clippingPlanes=R.clippingPlanes,N.clipIntersection=R.clipIntersection,N.displacementMap=R.displacementMap,N.displacementScale=R.displacementScale,N.displacementBias=R.displacementBias,N.wireframeLinewidth=R.wireframeLinewidth,N.linewidth=R.linewidth,E.isPointLight===!0&&N.isMeshDistanceMaterial===!0){const V=t.properties.get(N);V.light=E}return N}function M(A,R,E,P,N){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&N===_s)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);const Y=e.update(A),Z=A.material;if(Array.isArray(Z)){const I=Y.groups;for(let B=0,k=I.length;B<k;B++){const D=I[B],z=Z[D.materialIndex];if(z&&z.visible){const K=S(A,z,P,N);A.onBeforeShadow(t,A,R,E,Y,K,D),t.renderBufferDirect(E,null,Y,K,A,D),A.onAfterShadow(t,A,R,E,Y,K,D)}}}else if(Z.visible){const I=S(A,Z,P,N);A.onBeforeShadow(t,A,R,E,Y,I,null),t.renderBufferDirect(E,null,Y,I,A,null),A.onAfterShadow(t,A,R,E,Y,I,null)}}const V=A.children;for(let Y=0,Z=V.length;Y<Z;Y++)M(V[Y],R,E,P,N)}function w(A){A.target.removeEventListener("dispose",w);for(const E in d){const P=d[E],N=A.target.uuid;N in P&&(P[N].dispose(),delete P[N])}}}function ET(t,e){function n(){let U=!1;const ce=new It;let J=null;const ye=new It(0,0,0,0);return{setMask:function(fe){J!==fe&&!U&&(t.colorMask(fe,fe,fe,fe),J=fe)},setLocked:function(fe){U=fe},setClear:function(fe,re,Ae,Oe,wt){wt===!0&&(fe*=Oe,re*=Oe,Ae*=Oe),ce.set(fe,re,Ae,Oe),ye.equals(ce)===!1&&(t.clearColor(fe,re,Ae,Oe),ye.copy(ce))},reset:function(){U=!1,J=null,ye.set(-1,0,0,0)}}}function i(){let U=!1,ce=!1,J=null,ye=null,fe=null;return{setReversed:function(re){if(ce!==re){const Ae=e.get("EXT_clip_control");re?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),ce=re;const Oe=fe;fe=null,this.setClear(Oe)}},getReversed:function(){return ce},setTest:function(re){re?ae(t.DEPTH_TEST):Re(t.DEPTH_TEST)},setMask:function(re){J!==re&&!U&&(t.depthMask(re),J=re)},setFunc:function(re){if(ce&&(re=rS[re]),ye!==re){switch(re){case xd:t.depthFunc(t.NEVER);break;case vd:t.depthFunc(t.ALWAYS);break;case _d:t.depthFunc(t.LESS);break;case Go:t.depthFunc(t.LEQUAL);break;case yd:t.depthFunc(t.EQUAL);break;case Sd:t.depthFunc(t.GEQUAL);break;case Md:t.depthFunc(t.GREATER);break;case Ed:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ye=re}},setLocked:function(re){U=re},setClear:function(re){fe!==re&&(fe=re,ce&&(re=1-re),t.clearDepth(re))},reset:function(){U=!1,J=null,ye=null,fe=null,ce=!1}}}function r(){let U=!1,ce=null,J=null,ye=null,fe=null,re=null,Ae=null,Oe=null,wt=null;return{setTest:function(at){U||(at?ae(t.STENCIL_TEST):Re(t.STENCIL_TEST))},setMask:function(at){ce!==at&&!U&&(t.stencilMask(at),ce=at)},setFunc:function(at,xi,Zn){(J!==at||ye!==xi||fe!==Zn)&&(t.stencilFunc(at,xi,Zn),J=at,ye=xi,fe=Zn)},setOp:function(at,xi,Zn){(re!==at||Ae!==xi||Oe!==Zn)&&(t.stencilOp(at,xi,Zn),re=at,Ae=xi,Oe=Zn)},setLocked:function(at){U=at},setClear:function(at){wt!==at&&(t.clearStencil(at),wt=at)},reset:function(){U=!1,ce=null,J=null,ye=null,fe=null,re=null,Ae=null,Oe=null,wt=null}}}const o=new n,s=new i,a=new r,l=new WeakMap,d=new WeakMap;let f={},m={},p={},g=new WeakMap,v=[],y=null,x=!1,h=null,_=null,S=null,M=null,w=null,A=null,R=null,E=new et(0,0,0),P=0,N=!1,L=null,V=null,Y=null,Z=null,I=null;const B=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,D=0;const z=t.getParameter(t.VERSION);z.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(z)[1]),k=D>=1):z.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),k=D>=2);let K=null,oe={};const ue=t.getParameter(t.SCISSOR_BOX),Pe=t.getParameter(t.VIEWPORT),Ie=new It().fromArray(ue),Le=new It().fromArray(Pe);function Q(U,ce,J,ye){const fe=new Uint8Array(4),re=t.createTexture();t.bindTexture(U,re),t.texParameteri(U,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(U,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ae=0;Ae<J;Ae++)U===t.TEXTURE_3D||U===t.TEXTURE_2D_ARRAY?t.texImage3D(ce,0,t.RGBA,1,1,ye,0,t.RGBA,t.UNSIGNED_BYTE,fe):t.texImage2D(ce+Ae,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,fe);return re}const pe={};pe[t.TEXTURE_2D]=Q(t.TEXTURE_2D,t.TEXTURE_2D,1),pe[t.TEXTURE_CUBE_MAP]=Q(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[t.TEXTURE_2D_ARRAY]=Q(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),pe[t.TEXTURE_3D]=Q(t.TEXTURE_3D,t.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),a.setClear(0),ae(t.DEPTH_TEST),s.setFunc(Go),Et(!1),gt(zh),ae(t.CULL_FACE),ut(Ii);function ae(U){f[U]!==!0&&(t.enable(U),f[U]=!0)}function Re(U){f[U]!==!1&&(t.disable(U),f[U]=!1)}function Ue(U,ce){return p[U]!==ce?(t.bindFramebuffer(U,ce),p[U]=ce,U===t.DRAW_FRAMEBUFFER&&(p[t.FRAMEBUFFER]=ce),U===t.FRAMEBUFFER&&(p[t.DRAW_FRAMEBUFFER]=ce),!0):!1}function De(U,ce){let J=v,ye=!1;if(U){J=g.get(ce),J===void 0&&(J=[],g.set(ce,J));const fe=U.textures;if(J.length!==fe.length||J[0]!==t.COLOR_ATTACHMENT0){for(let re=0,Ae=fe.length;re<Ae;re++)J[re]=t.COLOR_ATTACHMENT0+re;J.length=fe.length,ye=!0}}else J[0]!==t.BACK&&(J[0]=t.BACK,ye=!0);ye&&t.drawBuffers(J)}function it(U){return y!==U?(t.useProgram(U),y=U,!0):!1}const He={[Rr]:t.FUNC_ADD,[wy]:t.FUNC_SUBTRACT,[Cy]:t.FUNC_REVERSE_SUBTRACT};He[Ry]=t.MIN,He[Py]=t.MAX;const nt={[Iy]:t.ZERO,[Dy]:t.ONE,[Ly]:t.SRC_COLOR,[md]:t.SRC_ALPHA,[zy]:t.SRC_ALPHA_SATURATE,[ky]:t.DST_COLOR,[Uy]:t.DST_ALPHA,[Ny]:t.ONE_MINUS_SRC_COLOR,[gd]:t.ONE_MINUS_SRC_ALPHA,[Oy]:t.ONE_MINUS_DST_COLOR,[Fy]:t.ONE_MINUS_DST_ALPHA,[By]:t.CONSTANT_COLOR,[Hy]:t.ONE_MINUS_CONSTANT_COLOR,[Vy]:t.CONSTANT_ALPHA,[jy]:t.ONE_MINUS_CONSTANT_ALPHA};function ut(U,ce,J,ye,fe,re,Ae,Oe,wt,at){if(U===Ii){x===!0&&(Re(t.BLEND),x=!1);return}if(x===!1&&(ae(t.BLEND),x=!0),U!==Ay){if(U!==h||at!==N){if((_!==Rr||w!==Rr)&&(t.blendEquation(t.FUNC_ADD),_=Rr,w=Rr),at)switch(U){case Uo:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Bh:t.blendFunc(t.ONE,t.ONE);break;case Hh:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Vh:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Ke("WebGLState: Invalid blending: ",U);break}else switch(U){case Uo:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Bh:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Hh:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vh:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",U);break}S=null,M=null,A=null,R=null,E.set(0,0,0),P=0,h=U,N=at}return}fe=fe||ce,re=re||J,Ae=Ae||ye,(ce!==_||fe!==w)&&(t.blendEquationSeparate(He[ce],He[fe]),_=ce,w=fe),(J!==S||ye!==M||re!==A||Ae!==R)&&(t.blendFuncSeparate(nt[J],nt[ye],nt[re],nt[Ae]),S=J,M=ye,A=re,R=Ae),(Oe.equals(E)===!1||wt!==P)&&(t.blendColor(Oe.r,Oe.g,Oe.b,wt),E.copy(Oe),P=wt),h=U,N=!1}function je(U,ce){U.side===Ti?Re(t.CULL_FACE):ae(t.CULL_FACE);let J=U.side===hn;ce&&(J=!J),Et(J),U.blending===Uo&&U.transparent===!1?ut(Ii):ut(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),o.setMask(U.colorWrite);const ye=U.stencilWrite;a.setTest(ye),ye&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),F(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ae(t.SAMPLE_ALPHA_TO_COVERAGE):Re(t.SAMPLE_ALPHA_TO_COVERAGE)}function Et(U){L!==U&&(U?t.frontFace(t.CW):t.frontFace(t.CCW),L=U)}function gt(U){U!==Ey?(ae(t.CULL_FACE),U!==V&&(U===zh?t.cullFace(t.BACK):U===by?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Re(t.CULL_FACE),V=U}function en(U){U!==Y&&(k&&t.lineWidth(U),Y=U)}function F(U,ce,J){U?(ae(t.POLYGON_OFFSET_FILL),(Z!==ce||I!==J)&&(Z=ce,I=J,s.getReversed()&&(ce=-ce),t.polygonOffset(ce,J))):Re(t.POLYGON_OFFSET_FILL)}function At(U){U?ae(t.SCISSOR_TEST):Re(t.SCISSOR_TEST)}function Ge(U){U===void 0&&(U=t.TEXTURE0+B-1),K!==U&&(t.activeTexture(U),K=U)}function st(U,ce,J){J===void 0&&(K===null?J=t.TEXTURE0+B-1:J=K);let ye=oe[J];ye===void 0&&(ye={type:void 0,texture:void 0},oe[J]=ye),(ye.type!==U||ye.texture!==ce)&&(K!==J&&(t.activeTexture(J),K=J),t.bindTexture(U,ce||pe[U]),ye.type=U,ye.texture=ce)}function me(){const U=oe[K];U!==void 0&&U.type!==void 0&&(t.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function pt(){try{t.compressedTexImage2D(...arguments)}catch(U){Ke("WebGLState:",U)}}function C(){try{t.compressedTexImage3D(...arguments)}catch(U){Ke("WebGLState:",U)}}function b(){try{t.texSubImage2D(...arguments)}catch(U){Ke("WebGLState:",U)}}function H(){try{t.texSubImage3D(...arguments)}catch(U){Ke("WebGLState:",U)}}function te(){try{t.compressedTexSubImage2D(...arguments)}catch(U){Ke("WebGLState:",U)}}function ne(){try{t.compressedTexSubImage3D(...arguments)}catch(U){Ke("WebGLState:",U)}}function X(){try{t.texStorage2D(...arguments)}catch(U){Ke("WebGLState:",U)}}function ie(){try{t.texStorage3D(...arguments)}catch(U){Ke("WebGLState:",U)}}function $(){try{t.texImage2D(...arguments)}catch(U){Ke("WebGLState:",U)}}function ee(){try{t.texImage3D(...arguments)}catch(U){Ke("WebGLState:",U)}}function xe(U){return m[U]!==void 0?m[U]:t.getParameter(U)}function Me(U,ce){m[U]!==ce&&(t.pixelStorei(U,ce),m[U]=ce)}function de(U){Ie.equals(U)===!1&&(t.scissor(U.x,U.y,U.z,U.w),Ie.copy(U))}function le(U){Le.equals(U)===!1&&(t.viewport(U.x,U.y,U.z,U.w),Le.copy(U))}function Fe(U,ce){let J=d.get(ce);J===void 0&&(J=new WeakMap,d.set(ce,J));let ye=J.get(U);ye===void 0&&(ye=t.getUniformBlockIndex(ce,U.name),J.set(U,ye))}function Be(U,ce){const ye=d.get(ce).get(U);l.get(ce)!==ye&&(t.uniformBlockBinding(ce,ye,U.__bindingPointIndex),l.set(ce,ye))}function Ze(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),s.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),f={},m={},K=null,oe={},p={},g=new WeakMap,v=[],y=null,x=!1,h=null,_=null,S=null,M=null,w=null,A=null,R=null,E=new et(0,0,0),P=0,N=!1,L=null,V=null,Y=null,Z=null,I=null,Ie.set(0,0,t.canvas.width,t.canvas.height),Le.set(0,0,t.canvas.width,t.canvas.height),o.reset(),s.reset(),a.reset()}return{buffers:{color:o,depth:s,stencil:a},enable:ae,disable:Re,bindFramebuffer:Ue,drawBuffers:De,useProgram:it,setBlending:ut,setMaterial:je,setFlipSided:Et,setCullFace:gt,setLineWidth:en,setPolygonOffset:F,setScissorTest:At,activeTexture:Ge,bindTexture:st,unbindTexture:me,compressedTexImage2D:pt,compressedTexImage3D:C,texImage2D:$,texImage3D:ee,pixelStorei:Me,getParameter:xe,updateUBOMapping:Fe,uniformBlockBinding:Be,texStorage2D:X,texStorage3D:ie,texSubImage2D:b,texSubImage3D:H,compressedTexSubImage2D:te,compressedTexSubImage3D:ne,scissor:de,viewport:le,reset:Ze}}function bT(t,e,n,i,r,o,s){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new ct,f=new WeakMap,m=new Set;let p;const g=new WeakMap;let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(C,b){return v?new OffscreenCanvas(C,b):Wl("canvas")}function x(C,b,H){let te=1;const ne=pt(C);if((ne.width>H||ne.height>H)&&(te=H/Math.max(ne.width,ne.height)),te<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const X=Math.floor(te*ne.width),ie=Math.floor(te*ne.height);p===void 0&&(p=y(X,ie));const $=b?y(X,ie):p;return $.width=X,$.height=ie,$.getContext("2d").drawImage(C,0,0,X,ie),Ne("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+X+"x"+ie+")."),$}else return"data"in C&&Ne("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),C;return C}function h(C){return C.generateMipmaps}function _(C){t.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?t.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function M(C,b,H,te,ne,X=!1){if(C!==null){if(t[C]!==void 0)return t[C];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ie;te&&(ie=e.get("EXT_texture_norm16"),ie||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=b;if(b===t.RED&&(H===t.FLOAT&&($=t.R32F),H===t.HALF_FLOAT&&($=t.R16F),H===t.UNSIGNED_BYTE&&($=t.R8),H===t.UNSIGNED_SHORT&&ie&&($=ie.R16_EXT),H===t.SHORT&&ie&&($=ie.R16_SNORM_EXT)),b===t.RED_INTEGER&&(H===t.UNSIGNED_BYTE&&($=t.R8UI),H===t.UNSIGNED_SHORT&&($=t.R16UI),H===t.UNSIGNED_INT&&($=t.R32UI),H===t.BYTE&&($=t.R8I),H===t.SHORT&&($=t.R16I),H===t.INT&&($=t.R32I)),b===t.RG&&(H===t.FLOAT&&($=t.RG32F),H===t.HALF_FLOAT&&($=t.RG16F),H===t.UNSIGNED_BYTE&&($=t.RG8),H===t.UNSIGNED_SHORT&&ie&&($=ie.RG16_EXT),H===t.SHORT&&ie&&($=ie.RG16_SNORM_EXT)),b===t.RG_INTEGER&&(H===t.UNSIGNED_BYTE&&($=t.RG8UI),H===t.UNSIGNED_SHORT&&($=t.RG16UI),H===t.UNSIGNED_INT&&($=t.RG32UI),H===t.BYTE&&($=t.RG8I),H===t.SHORT&&($=t.RG16I),H===t.INT&&($=t.RG32I)),b===t.RGB_INTEGER&&(H===t.UNSIGNED_BYTE&&($=t.RGB8UI),H===t.UNSIGNED_SHORT&&($=t.RGB16UI),H===t.UNSIGNED_INT&&($=t.RGB32UI),H===t.BYTE&&($=t.RGB8I),H===t.SHORT&&($=t.RGB16I),H===t.INT&&($=t.RGB32I)),b===t.RGBA_INTEGER&&(H===t.UNSIGNED_BYTE&&($=t.RGBA8UI),H===t.UNSIGNED_SHORT&&($=t.RGBA16UI),H===t.UNSIGNED_INT&&($=t.RGBA32UI),H===t.BYTE&&($=t.RGBA8I),H===t.SHORT&&($=t.RGBA16I),H===t.INT&&($=t.RGBA32I)),b===t.RGB&&(H===t.UNSIGNED_SHORT&&ie&&($=ie.RGB16_EXT),H===t.SHORT&&ie&&($=ie.RGB16_SNORM_EXT),H===t.UNSIGNED_INT_5_9_9_9_REV&&($=t.RGB9_E5),H===t.UNSIGNED_INT_10F_11F_11F_REV&&($=t.R11F_G11F_B10F)),b===t.RGBA){const ee=X?jl:$e.getTransfer(ne);H===t.FLOAT&&($=t.RGBA32F),H===t.HALF_FLOAT&&($=t.RGBA16F),H===t.UNSIGNED_BYTE&&($=ee===rt?t.SRGB8_ALPHA8:t.RGBA8),H===t.UNSIGNED_SHORT&&ie&&($=ie.RGBA16_EXT),H===t.SHORT&&ie&&($=ie.RGBA16_SNORM_EXT),H===t.UNSIGNED_SHORT_4_4_4_4&&($=t.RGBA4),H===t.UNSIGNED_SHORT_5_5_5_1&&($=t.RGB5_A1)}return($===t.R16F||$===t.R32F||$===t.RG16F||$===t.RG32F||$===t.RGBA16F||$===t.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function w(C,b){let H;return C?b===null||b===pi||b===Ys?H=t.DEPTH24_STENCIL8:b===si?H=t.DEPTH32F_STENCIL8:b===Xs&&(H=t.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===pi||b===Ys?H=t.DEPTH_COMPONENT24:b===si?H=t.DEPTH_COMPONENT32F:b===Xs&&(H=t.DEPTH_COMPONENT16),H}function A(C,b){return h(C)===!0||C.isFramebufferTexture&&C.minFilter!==jt&&C.minFilter!==Zt?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function R(C){const b=C.target;b.removeEventListener("dispose",R),P(b),b.isVideoTexture&&f.delete(b),b.isHTMLTexture&&m.delete(b)}function E(C){const b=C.target;b.removeEventListener("dispose",E),L(b)}function P(C){const b=i.get(C);if(b.__webglInit===void 0)return;const H=C.source,te=g.get(H);if(te){const ne=te[b.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&N(C),Object.keys(te).length===0&&g.delete(H)}i.remove(C)}function N(C){const b=i.get(C);t.deleteTexture(b.__webglTexture);const H=C.source,te=g.get(H);delete te[b.__cacheKey],s.memory.textures--}function L(C){const b=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(b.__webglFramebuffer[te]))for(let ne=0;ne<b.__webglFramebuffer[te].length;ne++)t.deleteFramebuffer(b.__webglFramebuffer[te][ne]);else t.deleteFramebuffer(b.__webglFramebuffer[te]);b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer[te])}else{if(Array.isArray(b.__webglFramebuffer))for(let te=0;te<b.__webglFramebuffer.length;te++)t.deleteFramebuffer(b.__webglFramebuffer[te]);else t.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&t.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let te=0;te<b.__webglColorRenderbuffer.length;te++)b.__webglColorRenderbuffer[te]&&t.deleteRenderbuffer(b.__webglColorRenderbuffer[te]);b.__webglDepthRenderbuffer&&t.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const H=C.textures;for(let te=0,ne=H.length;te<ne;te++){const X=i.get(H[te]);X.__webglTexture&&(t.deleteTexture(X.__webglTexture),s.memory.textures--),i.remove(H[te])}i.remove(C)}let V=0;function Y(){V=0}function Z(){return V}function I(C){V=C}function B(){const C=V;return C>=r.maxTextures&&Ne("WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),V+=1,C}function k(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function D(C,b){const H=i.get(C);if(C.isVideoTexture&&st(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){const te=C.image;if(te===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(H,C,b);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,H.__webglTexture,t.TEXTURE0+b)}function z(C,b){const H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Re(H,C,b);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,H.__webglTexture,t.TEXTURE0+b)}function K(C,b){const H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Re(H,C,b);return}n.bindTexture(t.TEXTURE_3D,H.__webglTexture,t.TEXTURE0+b)}function oe(C,b){const H=i.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&H.__version!==C.version){Ue(H,C,b);return}n.bindTexture(t.TEXTURE_CUBE_MAP,H.__webglTexture,t.TEXTURE0+b)}const ue={[bd]:t.REPEAT,[Ci]:t.CLAMP_TO_EDGE,[Td]:t.MIRRORED_REPEAT},Pe={[jt]:t.NEAREST,[qy]:t.NEAREST_MIPMAP_NEAREST,[wa]:t.NEAREST_MIPMAP_LINEAR,[Zt]:t.LINEAR,[Wc]:t.LINEAR_MIPMAP_NEAREST,[Nr]:t.LINEAR_MIPMAP_LINEAR},Ie={[Yy]:t.NEVER,[eS]:t.ALWAYS,[Ky]:t.LESS,[fp]:t.LEQUAL,[Qy]:t.EQUAL,[pp]:t.GEQUAL,[Zy]:t.GREATER,[Jy]:t.NOTEQUAL};function Le(C,b){if(b.type===si&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Zt||b.magFilter===Wc||b.magFilter===wa||b.magFilter===Nr||b.minFilter===Zt||b.minFilter===Wc||b.minFilter===wa||b.minFilter===Nr)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(C,t.TEXTURE_WRAP_S,ue[b.wrapS]),t.texParameteri(C,t.TEXTURE_WRAP_T,ue[b.wrapT]),(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)&&t.texParameteri(C,t.TEXTURE_WRAP_R,ue[b.wrapR]),t.texParameteri(C,t.TEXTURE_MAG_FILTER,Pe[b.magFilter]),t.texParameteri(C,t.TEXTURE_MIN_FILTER,Pe[b.minFilter]),b.compareFunction&&(t.texParameteri(C,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(C,t.TEXTURE_COMPARE_FUNC,Ie[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===jt||b.minFilter!==wa&&b.minFilter!==Nr||b.type===si&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");t.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Q(C,b){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",R));const te=b.source;let ne=g.get(te);ne===void 0&&(ne={},g.set(te,ne));const X=k(b);if(X!==C.__cacheKey){ne[X]===void 0&&(ne[X]={texture:t.createTexture(),usedTimes:0},s.memory.textures++,H=!0),ne[X].usedTimes++;const ie=ne[C.__cacheKey];ie!==void 0&&(ne[C.__cacheKey].usedTimes--,ie.usedTimes===0&&N(b)),C.__cacheKey=X,C.__webglTexture=ne[X].texture}return H}function pe(C,b,H){return Math.floor(Math.floor(C/H)/b)}function ae(C,b,H,te){const X=C.updateRanges;if(X.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,b.width,b.height,H,te,b.data);else{X.sort((Me,de)=>Me.start-de.start);let ie=0;for(let Me=1;Me<X.length;Me++){const de=X[ie],le=X[Me],Fe=de.start+de.count,Be=pe(le.start,b.width,4),Ze=pe(de.start,b.width,4);le.start<=Fe+1&&Be===Ze&&pe(le.start+le.count-1,b.width,4)===Be?de.count=Math.max(de.count,le.start+le.count-de.start):(++ie,X[ie]=le)}X.length=ie+1;const $=n.getParameter(t.UNPACK_ROW_LENGTH),ee=n.getParameter(t.UNPACK_SKIP_PIXELS),xe=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,b.width);for(let Me=0,de=X.length;Me<de;Me++){const le=X[Me],Fe=Math.floor(le.start/4),Be=Math.ceil(le.count/4),Ze=Fe%b.width,U=Math.floor(Fe/b.width),ce=Be,J=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Ze),n.pixelStorei(t.UNPACK_SKIP_ROWS,U),n.texSubImage2D(t.TEXTURE_2D,0,Ze,U,ce,J,H,te,b.data)}C.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,$),n.pixelStorei(t.UNPACK_SKIP_PIXELS,ee),n.pixelStorei(t.UNPACK_SKIP_ROWS,xe)}}function Re(C,b,H){let te=t.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(te=t.TEXTURE_2D_ARRAY),b.isData3DTexture&&(te=t.TEXTURE_3D);const ne=Q(C,b),X=b.source;n.bindTexture(te,C.__webglTexture,t.TEXTURE0+H);const ie=i.get(X);if(X.version!==ie.__version||ne===!0){if(n.activeTexture(t.TEXTURE0+H),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const J=$e.getPrimaries($e.workingColorSpace),ye=b.colorSpace===ir?null:$e.getPrimaries(b.colorSpace),fe=b.colorSpace===ir||J===ye?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe)}n.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment);let ee=x(b.image,!1,r.maxTextureSize);ee=me(b,ee);const xe=o.convert(b.format,b.colorSpace),Me=o.convert(b.type);let de=M(b.internalFormat,xe,Me,b.normalized,b.colorSpace,b.isVideoTexture);Le(te,b);let le;const Fe=b.mipmaps,Be=b.isVideoTexture!==!0,Ze=ie.__version===void 0||ne===!0,U=X.dataReady,ce=A(b,ee);if(b.isDepthTexture)de=w(b.format===Ur,b.type),Ze&&(Be?n.texStorage2D(t.TEXTURE_2D,1,de,ee.width,ee.height):n.texImage2D(t.TEXTURE_2D,0,de,ee.width,ee.height,0,xe,Me,null));else if(b.isDataTexture)if(Fe.length>0){Be&&Ze&&n.texStorage2D(t.TEXTURE_2D,ce,de,Fe[0].width,Fe[0].height);for(let J=0,ye=Fe.length;J<ye;J++)le=Fe[J],Be?U&&n.texSubImage2D(t.TEXTURE_2D,J,0,0,le.width,le.height,xe,Me,le.data):n.texImage2D(t.TEXTURE_2D,J,de,le.width,le.height,0,xe,Me,le.data);b.generateMipmaps=!1}else Be?(Ze&&n.texStorage2D(t.TEXTURE_2D,ce,de,ee.width,ee.height),U&&ae(b,ee,xe,Me)):n.texImage2D(t.TEXTURE_2D,0,de,ee.width,ee.height,0,xe,Me,ee.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Be&&Ze&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ce,de,Fe[0].width,Fe[0].height,ee.depth);for(let J=0,ye=Fe.length;J<ye;J++)if(le=Fe[J],b.format!==$n)if(xe!==null)if(Be){if(U)if(b.layerUpdates.size>0){const fe=mm(le.width,le.height,b.format,b.type);for(const re of b.layerUpdates){const Ae=le.data.subarray(re*fe/le.data.BYTES_PER_ELEMENT,(re+1)*fe/le.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,J,0,0,re,le.width,le.height,1,xe,Ae)}b.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,J,0,0,0,le.width,le.height,ee.depth,xe,le.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,J,de,le.width,le.height,ee.depth,0,le.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?U&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,J,0,0,0,le.width,le.height,ee.depth,xe,Me,le.data):n.texImage3D(t.TEXTURE_2D_ARRAY,J,de,le.width,le.height,ee.depth,0,xe,Me,le.data)}else{Be&&Ze&&n.texStorage2D(t.TEXTURE_2D,ce,de,Fe[0].width,Fe[0].height);for(let J=0,ye=Fe.length;J<ye;J++)le=Fe[J],b.format!==$n?xe!==null?Be?U&&n.compressedTexSubImage2D(t.TEXTURE_2D,J,0,0,le.width,le.height,xe,le.data):n.compressedTexImage2D(t.TEXTURE_2D,J,de,le.width,le.height,0,le.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?U&&n.texSubImage2D(t.TEXTURE_2D,J,0,0,le.width,le.height,xe,Me,le.data):n.texImage2D(t.TEXTURE_2D,J,de,le.width,le.height,0,xe,Me,le.data)}else if(b.isDataArrayTexture)if(Be){if(Ze&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ce,de,ee.width,ee.height,ee.depth),U)if(b.layerUpdates.size>0){const J=mm(ee.width,ee.height,b.format,b.type);for(const ye of b.layerUpdates){const fe=ee.data.subarray(ye*J/ee.data.BYTES_PER_ELEMENT,(ye+1)*J/ee.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ye,ee.width,ee.height,1,xe,Me,fe)}b.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,xe,Me,ee.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,de,ee.width,ee.height,ee.depth,0,xe,Me,ee.data);else if(b.isData3DTexture)Be?(Ze&&n.texStorage3D(t.TEXTURE_3D,ce,de,ee.width,ee.height,ee.depth),U&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,xe,Me,ee.data)):n.texImage3D(t.TEXTURE_3D,0,de,ee.width,ee.height,ee.depth,0,xe,Me,ee.data);else if(b.isFramebufferTexture){if(Ze)if(Be)n.texStorage2D(t.TEXTURE_2D,ce,de,ee.width,ee.height);else{let J=ee.width,ye=ee.height;for(let fe=0;fe<ce;fe++)n.texImage2D(t.TEXTURE_2D,fe,de,J,ye,0,xe,Me,null),J>>=1,ye>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in t){const J=t.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),ee.parentNode!==J){J.appendChild(ee),m.add(b),J.onpaint=Oe=>{const wt=Oe.changedElements;for(const at of m)wt.includes(at.image)&&(at.needsUpdate=!0)},J.requestPaint();return}const ye=0,fe=t.RGBA,re=t.RGBA,Ae=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,ye,fe,re,Ae,ee),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(Fe.length>0){if(Be&&Ze){const J=pt(Fe[0]);n.texStorage2D(t.TEXTURE_2D,ce,de,J.width,J.height)}for(let J=0,ye=Fe.length;J<ye;J++)le=Fe[J],Be?U&&n.texSubImage2D(t.TEXTURE_2D,J,0,0,xe,Me,le):n.texImage2D(t.TEXTURE_2D,J,de,xe,Me,le);b.generateMipmaps=!1}else if(Be){if(Ze){const J=pt(ee);n.texStorage2D(t.TEXTURE_2D,ce,de,J.width,J.height)}U&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,xe,Me,ee)}else n.texImage2D(t.TEXTURE_2D,0,de,xe,Me,ee);h(b)&&_(te),ie.__version=X.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Ue(C,b,H){if(b.image.length!==6)return;const te=Q(C,b),ne=b.source;n.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+H);const X=i.get(ne);if(ne.version!==X.__version||te===!0){n.activeTexture(t.TEXTURE0+H);const ie=$e.getPrimaries($e.workingColorSpace),$=b.colorSpace===ir?null:$e.getPrimaries(b.colorSpace),ee=b.colorSpace===ir||ie===$?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const xe=b.isCompressedTexture||b.image[0].isCompressedTexture,Me=b.image[0]&&b.image[0].isDataTexture,de=[];for(let re=0;re<6;re++)!xe&&!Me?de[re]=x(b.image[re],!0,r.maxCubemapSize):de[re]=Me?b.image[re].image:b.image[re],de[re]=me(b,de[re]);const le=de[0],Fe=o.convert(b.format,b.colorSpace),Be=o.convert(b.type),Ze=M(b.internalFormat,Fe,Be,b.normalized,b.colorSpace),U=b.isVideoTexture!==!0,ce=X.__version===void 0||te===!0,J=ne.dataReady;let ye=A(b,le);Le(t.TEXTURE_CUBE_MAP,b);let fe;if(xe){U&&ce&&n.texStorage2D(t.TEXTURE_CUBE_MAP,ye,Ze,le.width,le.height);for(let re=0;re<6;re++){fe=de[re].mipmaps;for(let Ae=0;Ae<fe.length;Ae++){const Oe=fe[Ae];b.format!==$n?Fe!==null?U?J&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae,0,0,Oe.width,Oe.height,Fe,Oe.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae,Ze,Oe.width,Oe.height,0,Oe.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?J&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae,0,0,Oe.width,Oe.height,Fe,Be,Oe.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae,Ze,Oe.width,Oe.height,0,Fe,Be,Oe.data)}}}else{if(fe=b.mipmaps,U&&ce){fe.length>0&&ye++;const re=pt(de[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,ye,Ze,re.width,re.height)}for(let re=0;re<6;re++)if(Me){U?J&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,de[re].width,de[re].height,Fe,Be,de[re].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ze,de[re].width,de[re].height,0,Fe,Be,de[re].data);for(let Ae=0;Ae<fe.length;Ae++){const wt=fe[Ae].image[re].image;U?J&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae+1,0,0,wt.width,wt.height,Fe,Be,wt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae+1,Ze,wt.width,wt.height,0,Fe,Be,wt.data)}}else{U?J&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Fe,Be,de[re]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ze,Fe,Be,de[re]);for(let Ae=0;Ae<fe.length;Ae++){const Oe=fe[Ae];U?J&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae+1,0,0,Fe,Be,Oe.image[re]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae+1,Ze,Fe,Be,Oe.image[re])}}}h(b)&&_(t.TEXTURE_CUBE_MAP),X.__version=ne.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function De(C,b,H,te,ne,X){const ie=o.convert(H.format,H.colorSpace),$=o.convert(H.type),ee=M(H.internalFormat,ie,$,H.normalized,H.colorSpace),xe=i.get(b),Me=i.get(H);if(Me.__renderTarget=b,!xe.__hasExternalTextures){const de=Math.max(1,b.width>>X),le=Math.max(1,b.height>>X);ne===t.TEXTURE_3D||ne===t.TEXTURE_2D_ARRAY?n.texImage3D(ne,X,ee,de,le,b.depth,0,ie,$,null):n.texImage2D(ne,X,ee,de,le,0,ie,$,null)}n.bindFramebuffer(t.FRAMEBUFFER,C),Ge(b)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,te,ne,Me.__webglTexture,0,At(b)):(ne===t.TEXTURE_2D||ne>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,te,ne,Me.__webglTexture,X),n.bindFramebuffer(t.FRAMEBUFFER,null)}function it(C,b,H){if(t.bindRenderbuffer(t.RENDERBUFFER,C),b.depthBuffer){const te=b.depthTexture,ne=te&&te.isDepthTexture?te.type:null,X=w(b.stencilBuffer,ne),ie=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;Ge(b)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,At(b),X,b.width,b.height):H?t.renderbufferStorageMultisample(t.RENDERBUFFER,At(b),X,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,X,b.width,b.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ie,t.RENDERBUFFER,C)}else{const te=b.textures;for(let ne=0;ne<te.length;ne++){const X=te[ne],ie=o.convert(X.format,X.colorSpace),$=o.convert(X.type),ee=M(X.internalFormat,ie,$,X.normalized,X.colorSpace);Ge(b)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,At(b),ee,b.width,b.height):H?t.renderbufferStorageMultisample(t.RENDERBUFFER,At(b),ee,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,ee,b.width,b.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function He(C,b,H){const te=b.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ne=i.get(b.depthTexture);if(ne.__renderTarget=b,(!ne.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),te){if(ne.__webglInit===void 0&&(ne.__webglInit=!0,b.depthTexture.addEventListener("dispose",R)),ne.__webglTexture===void 0){ne.__webglTexture=t.createTexture(),n.bindTexture(t.TEXTURE_CUBE_MAP,ne.__webglTexture),Le(t.TEXTURE_CUBE_MAP,b.depthTexture);const xe=o.convert(b.depthTexture.format),Me=o.convert(b.depthTexture.type);let de;b.depthTexture.format===zi?de=t.DEPTH_COMPONENT24:b.depthTexture.format===Ur&&(de=t.DEPTH24_STENCIL8);for(let le=0;le<6;le++)t.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,de,b.width,b.height,0,xe,Me,null)}}else D(b.depthTexture,0);const X=ne.__webglTexture,ie=At(b),$=te?t.TEXTURE_CUBE_MAP_POSITIVE_X+H:t.TEXTURE_2D,ee=b.depthTexture.format===Ur?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(b.depthTexture.format===zi)Ge(b)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ee,$,X,0,ie):t.framebufferTexture2D(t.FRAMEBUFFER,ee,$,X,0);else if(b.depthTexture.format===Ur)Ge(b)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ee,$,X,0,ie):t.framebufferTexture2D(t.FRAMEBUFFER,ee,$,X,0);else throw new Error("Unknown depthTexture format")}function nt(C){const b=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const te=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),te){const ne=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,te.removeEventListener("dispose",ne)};te.addEventListener("dispose",ne),b.__depthDisposeCallback=ne}b.__boundDepthTexture=te}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(H)for(let te=0;te<6;te++)He(b.__webglFramebuffer[te],C,te);else{const te=C.texture.mipmaps;te&&te.length>0?He(b.__webglFramebuffer[0],C,0):He(b.__webglFramebuffer,C,0)}else if(H){b.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[te]),b.__webglDepthbuffer[te]===void 0)b.__webglDepthbuffer[te]=t.createRenderbuffer(),it(b.__webglDepthbuffer[te],C,!1);else{const ne=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer[te];t.bindRenderbuffer(t.RENDERBUFFER,X),t.framebufferRenderbuffer(t.FRAMEBUFFER,ne,t.RENDERBUFFER,X)}}else{const te=C.texture.mipmaps;if(te&&te.length>0?n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=t.createRenderbuffer(),it(b.__webglDepthbuffer,C,!1);else{const ne=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,X),t.framebufferRenderbuffer(t.FRAMEBUFFER,ne,t.RENDERBUFFER,X)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ut(C,b,H){const te=i.get(C);b!==void 0&&De(te.__webglFramebuffer,C,C.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),H!==void 0&&nt(C)}function je(C){const b=C.texture,H=i.get(C),te=i.get(b);C.addEventListener("dispose",E);const ne=C.textures,X=C.isWebGLCubeRenderTarget===!0,ie=ne.length>1;if(ie||(te.__webglTexture===void 0&&(te.__webglTexture=t.createTexture()),te.__version=b.version,s.memory.textures++),X){H.__webglFramebuffer=[];for(let $=0;$<6;$++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[$]=[];for(let ee=0;ee<b.mipmaps.length;ee++)H.__webglFramebuffer[$][ee]=t.createFramebuffer()}else H.__webglFramebuffer[$]=t.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let $=0;$<b.mipmaps.length;$++)H.__webglFramebuffer[$]=t.createFramebuffer()}else H.__webglFramebuffer=t.createFramebuffer();if(ie)for(let $=0,ee=ne.length;$<ee;$++){const xe=i.get(ne[$]);xe.__webglTexture===void 0&&(xe.__webglTexture=t.createTexture(),s.memory.textures++)}if(C.samples>0&&Ge(C)===!1){H.__webglMultisampledFramebuffer=t.createFramebuffer(),H.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let $=0;$<ne.length;$++){const ee=ne[$];H.__webglColorRenderbuffer[$]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,H.__webglColorRenderbuffer[$]);const xe=o.convert(ee.format,ee.colorSpace),Me=o.convert(ee.type),de=M(ee.internalFormat,xe,Me,ee.normalized,ee.colorSpace,C.isXRRenderTarget===!0),le=At(C);t.renderbufferStorageMultisample(t.RENDERBUFFER,le,de,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+$,t.RENDERBUFFER,H.__webglColorRenderbuffer[$])}t.bindRenderbuffer(t.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=t.createRenderbuffer(),it(H.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(X){n.bindTexture(t.TEXTURE_CUBE_MAP,te.__webglTexture),Le(t.TEXTURE_CUBE_MAP,b);for(let $=0;$<6;$++)if(b.mipmaps&&b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)De(H.__webglFramebuffer[$][ee],C,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+$,ee);else De(H.__webglFramebuffer[$],C,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);h(b)&&_(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(ie){for(let $=0,ee=ne.length;$<ee;$++){const xe=ne[$],Me=i.get(xe);let de=t.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(de=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(de,Me.__webglTexture),Le(de,xe),De(H.__webglFramebuffer,C,xe,t.COLOR_ATTACHMENT0+$,de,0),h(xe)&&_(de)}n.unbindTexture()}else{let $=t.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture($,te.__webglTexture),Le($,b),b.mipmaps&&b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)De(H.__webglFramebuffer[ee],C,b,t.COLOR_ATTACHMENT0,$,ee);else De(H.__webglFramebuffer,C,b,t.COLOR_ATTACHMENT0,$,0);h(b)&&_($),n.unbindTexture()}C.depthBuffer&&nt(C)}function Et(C){const b=C.textures;for(let H=0,te=b.length;H<te;H++){const ne=b[H];if(h(ne)){const X=S(C),ie=i.get(ne).__webglTexture;n.bindTexture(X,ie),_(X),n.unbindTexture()}}}const gt=[],en=[];function F(C){if(C.samples>0){if(Ge(C)===!1){const b=C.textures,H=C.width,te=C.height;let ne=t.COLOR_BUFFER_BIT;const X=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ie=i.get(C),$=b.length>1;if($)for(let xe=0;xe<b.length;xe++)n.bindFramebuffer(t.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ie.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer);const ee=C.texture.mipmaps;ee&&ee.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let xe=0;xe<b.length;xe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ne|=t.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ne|=t.STENCIL_BUFFER_BIT)),$){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ie.__webglColorRenderbuffer[xe]);const Me=i.get(b[xe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Me,0)}t.blitFramebuffer(0,0,H,te,0,0,H,te,ne,t.NEAREST),l===!0&&(gt.length=0,en.length=0,gt.push(t.COLOR_ATTACHMENT0+xe),C.depthBuffer&&C.resolveDepthBuffer===!1&&(gt.push(X),en.push(X),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,en)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,gt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),$)for(let xe=0;xe<b.length;xe++){n.bindFramebuffer(t.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.RENDERBUFFER,ie.__webglColorRenderbuffer[xe]);const Me=i.get(b[xe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ie.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.TEXTURE_2D,Me,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const b=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[b])}}}function At(C){return Math.min(r.maxSamples,C.samples)}function Ge(C){const b=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function st(C){const b=s.render.frame;f.get(C)!==b&&(f.set(C,b),C.update())}function me(C,b){const H=C.colorSpace,te=C.format,ne=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Vl&&H!==ir&&($e.getTransfer(H)===rt?(te!==$n||ne!==Dn)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",H)),b}function pt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(d.width=C.naturalWidth||C.width,d.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(d.width=C.displayWidth,d.height=C.displayHeight):(d.width=C.width,d.height=C.height),d}this.allocateTextureUnit=B,this.resetTextureUnits=Y,this.getTextureUnits=Z,this.setTextureUnits=I,this.setTexture2D=D,this.setTexture2DArray=z,this.setTexture3D=K,this.setTextureCube=oe,this.rebindTextures=ut,this.setupRenderTarget=je,this.updateRenderTargetMipmap=Et,this.updateMultisampleRenderTarget=F,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=De,this.useMultisampledRTT=Ge,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function TT(t,e){function n(i,r=ir){let o;const s=$e.getTransfer(r);if(i===Dn)return t.UNSIGNED_BYTE;if(i===ap)return t.UNSIGNED_SHORT_4_4_4_4;if(i===lp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===px)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===hx)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===dx)return t.BYTE;if(i===fx)return t.SHORT;if(i===Xs)return t.UNSIGNED_SHORT;if(i===sp)return t.INT;if(i===pi)return t.UNSIGNED_INT;if(i===si)return t.FLOAT;if(i===Oi)return t.HALF_FLOAT;if(i===mx)return t.ALPHA;if(i===gx)return t.RGB;if(i===$n)return t.RGBA;if(i===zi)return t.DEPTH_COMPONENT;if(i===Ur)return t.DEPTH_STENCIL;if(i===xx)return t.RED;if(i===cp)return t.RED_INTEGER;if(i===Gr)return t.RG;if(i===up)return t.RG_INTEGER;if(i===dp)return t.RGBA_INTEGER;if(i===dl||i===fl||i===pl||i===hl)if(s===rt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===dl)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===pl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===hl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===dl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===pl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===hl)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ad||i===wd||i===Cd||i===Rd)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Ad)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wd)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cd)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Rd)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pd||i===Id||i===Dd||i===Ld||i===Nd||i===Bl||i===Ud)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Pd||i===Id)return s===rt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Dd)return s===rt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ld)return o.COMPRESSED_R11_EAC;if(i===Nd)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Bl)return o.COMPRESSED_RG11_EAC;if(i===Ud)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Fd||i===kd||i===Od||i===zd||i===Bd||i===Hd||i===Vd||i===jd||i===Gd||i===Wd||i===qd||i===$d||i===Xd||i===Yd)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Fd)return s===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kd)return s===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Od)return s===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zd)return s===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bd)return s===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hd)return s===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vd)return s===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jd)return s===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gd)return s===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wd)return s===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qd)return s===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$d)return s===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xd)return s===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yd)return s===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Kd||i===Qd||i===Zd)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===Kd)return s===rt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qd)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zd)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jd||i===ef||i===Hl||i===tf)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===Jd)return o.COMPRESSED_RED_RGTC1_EXT;if(i===ef)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Hl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tf)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ys?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const AT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wT=`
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

}`;class CT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Rx(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new hi({vertexShader:AT,fragmentShader:wT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Bi(new dc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class RT extends Yr{constructor(e,n){super();const i=this;let r=null,o=1,s=null,a="local-floor",l=1,d=null,f=null,m=null,p=null,g=null,v=null;const y=typeof XRWebGLBinding<"u",x=new CT,h={},_=n.getContextAttributes();let S=null,M=null;const w=[],A=[],R=new ct;let E=null;const P=new In;P.viewport=new It;const N=new In;N.viewport=new It;const L=[P,N],V=new zS;let Y=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let pe=w[Q];return pe===void 0&&(pe=new Jc,w[Q]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(Q){let pe=w[Q];return pe===void 0&&(pe=new Jc,w[Q]=pe),pe.getGripSpace()},this.getHand=function(Q){let pe=w[Q];return pe===void 0&&(pe=new Jc,w[Q]=pe),pe.getHandSpace()};function I(Q){const pe=A.indexOf(Q.inputSource);if(pe===-1)return;const ae=w[pe];ae!==void 0&&(ae.update(Q.inputSource,Q.frame,d||s),ae.dispatchEvent({type:Q.type,data:Q.inputSource}))}function B(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",k);for(let Q=0;Q<w.length;Q++){const pe=A[Q];pe!==null&&(A[Q]=null,w[Q].disconnect(pe))}Y=null,Z=null,x.reset();for(const Q in h)delete h[Q];e.setRenderTarget(S),g=null,p=null,m=null,r=null,M=null,Le.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){o=Q,i.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||s},this.setReferenceSpace=function(Q){d=Q},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return m===null&&y&&(m=new XRWebGLBinding(r,n)),m},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",B),r.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await n.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(R),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Re=null,Ue=null;_.depth&&(Ue=_.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ae=_.stencil?Ur:zi,Re=_.stencil?Ys:pi);const De={colorFormat:n.RGBA8,depthFormat:Ue,scaleFactor:o};m=this.getBinding(),p=m.createProjectionLayer(De),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),M=new fi(p.textureWidth,p.textureHeight,{format:$n,type:Dn,depthTexture:new qo(p.textureWidth,p.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const ae={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:o};g=new XRWebGLLayer(r,n,ae),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new fi(g.framebufferWidth,g.framebufferHeight,{format:$n,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),d=null,s=await r.requestReferenceSpace(a),Le.setContext(r),Le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function k(Q){for(let pe=0;pe<Q.removed.length;pe++){const ae=Q.removed[pe],Re=A.indexOf(ae);Re>=0&&(A[Re]=null,w[Re].disconnect(ae))}for(let pe=0;pe<Q.added.length;pe++){const ae=Q.added[pe];let Re=A.indexOf(ae);if(Re===-1){for(let De=0;De<w.length;De++)if(De>=A.length){A.push(ae),Re=De;break}else if(A[De]===null){A[De]=ae,Re=De;break}if(Re===-1)break}const Ue=w[Re];Ue&&Ue.connect(ae)}}const D=new W,z=new W;function K(Q,pe,ae){D.setFromMatrixPosition(pe.matrixWorld),z.setFromMatrixPosition(ae.matrixWorld);const Re=D.distanceTo(z),Ue=pe.projectionMatrix.elements,De=ae.projectionMatrix.elements,it=Ue[14]/(Ue[10]-1),He=Ue[14]/(Ue[10]+1),nt=(Ue[9]+1)/Ue[5],ut=(Ue[9]-1)/Ue[5],je=(Ue[8]-1)/Ue[0],Et=(De[8]+1)/De[0],gt=it*je,en=it*Et,F=Re/(-je+Et),At=F*-je;if(pe.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(At),Q.translateZ(F),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Ue[10]===-1)Q.projectionMatrix.copy(pe.projectionMatrix),Q.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{const Ge=it+F,st=He+F,me=gt-At,pt=en+(Re-At),C=nt*He/st*Ge,b=ut*He/st*Ge;Q.projectionMatrix.makePerspective(me,pt,C,b,Ge,st),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function oe(Q,pe){pe===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(pe.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let pe=Q.near,ae=Q.far;x.texture!==null&&(x.depthNear>0&&(pe=x.depthNear),x.depthFar>0&&(ae=x.depthFar)),V.near=N.near=P.near=pe,V.far=N.far=P.far=ae,(Y!==V.near||Z!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),Y=V.near,Z=V.far),V.layers.mask=Q.layers.mask|6,P.layers.mask=V.layers.mask&-5,N.layers.mask=V.layers.mask&-3;const Re=Q.parent,Ue=V.cameras;oe(V,Re);for(let De=0;De<Ue.length;De++)oe(Ue[De],Re);Ue.length===2?K(V,P,N):V.projectionMatrix.copy(P.projectionMatrix),ue(Q,V,Re)};function ue(Q,pe,ae){ae===null?Q.matrix.copy(pe.matrixWorld):(Q.matrix.copy(ae.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(pe.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(pe.projectionMatrix),Q.projectionMatrixInverse.copy(pe.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=rf*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(p===null&&g===null))return l},this.setFoveation=function(Q){l=Q,p!==null&&(p.fixedFoveation=Q),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(V)},this.getCameraTexture=function(Q){return h[Q]};let Pe=null;function Ie(Q,pe){if(f=pe.getViewerPose(d||s),v=pe,f!==null){const ae=f.views;g!==null&&(e.setRenderTargetFramebuffer(M,g.framebuffer),e.setRenderTarget(M));let Re=!1;ae.length!==V.cameras.length&&(V.cameras.length=0,Re=!0);for(let He=0;He<ae.length;He++){const nt=ae[He];let ut=null;if(g!==null)ut=g.getViewport(nt);else{const Et=m.getViewSubImage(p,nt);ut=Et.viewport,He===0&&(e.setRenderTargetTextures(M,Et.colorTexture,Et.depthStencilTexture),e.setRenderTarget(M))}let je=L[He];je===void 0&&(je=new In,je.layers.enable(He),je.viewport=new It,L[He]=je),je.matrix.fromArray(nt.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(nt.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(ut.x,ut.y,ut.width,ut.height),He===0&&(V.matrix.copy(je.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Re===!0&&V.cameras.push(je)}const Ue=r.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){m=i.getBinding();const He=m.getDepthInformation(ae[0]);He&&He.isValid&&He.texture&&x.init(He,r.renderState)}if(Ue&&Ue.includes("camera-access")&&y){e.state.unbindTexture(),m=i.getBinding();for(let He=0;He<ae.length;He++){const nt=ae[He].camera;if(nt){let ut=h[nt];ut||(ut=new Rx,h[nt]=ut);const je=m.getCameraImage(nt);ut.sourceTexture=je}}}}for(let ae=0;ae<w.length;ae++){const Re=A[ae],Ue=w[ae];Re!==null&&Ue!==void 0&&Ue.update(Re,pe,d||s)}Pe&&Pe(Q,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),v=null}const Le=new Lx;Le.setAnimationLoop(Ie),this.setAnimationLoop=function(Q){Pe=Q},this.dispose=function(){}}}const PT=new Nt,Bx=new ke;Bx.set(-1,0,0,0,1,0,0,0,1);function IT(t,e){function n(x,h){x.matrixAutoUpdate===!0&&x.updateMatrix(),h.value.copy(x.matrix)}function i(x,h){h.color.getRGB(x.fogColor.value,Px(t)),h.isFog?(x.fogNear.value=h.near,x.fogFar.value=h.far):h.isFogExp2&&(x.fogDensity.value=h.density)}function r(x,h,_,S,M){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?o(x,h):h.isMeshLambertMaterial?(o(x,h),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(o(x,h),m(x,h)):h.isMeshPhongMaterial?(o(x,h),f(x,h),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(o(x,h),p(x,h),h.isMeshPhysicalMaterial&&g(x,h,M)):h.isMeshMatcapMaterial?(o(x,h),v(x,h)):h.isMeshDepthMaterial?o(x,h):h.isMeshDistanceMaterial?(o(x,h),y(x,h)):h.isMeshNormalMaterial?o(x,h):h.isLineBasicMaterial?(s(x,h),h.isLineDashedMaterial&&a(x,h)):h.isPointsMaterial?l(x,h,_,S):h.isSpriteMaterial?d(x,h):h.isShadowMaterial?(x.color.value.copy(h.color),x.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function o(x,h){x.opacity.value=h.opacity,h.color&&x.diffuse.value.copy(h.color),h.emissive&&x.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(x.map.value=h.map,n(h.map,x.mapTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,n(h.alphaMap,x.alphaMapTransform)),h.bumpMap&&(x.bumpMap.value=h.bumpMap,n(h.bumpMap,x.bumpMapTransform),x.bumpScale.value=h.bumpScale,h.side===hn&&(x.bumpScale.value*=-1)),h.normalMap&&(x.normalMap.value=h.normalMap,n(h.normalMap,x.normalMapTransform),x.normalScale.value.copy(h.normalScale),h.side===hn&&x.normalScale.value.negate()),h.displacementMap&&(x.displacementMap.value=h.displacementMap,n(h.displacementMap,x.displacementMapTransform),x.displacementScale.value=h.displacementScale,x.displacementBias.value=h.displacementBias),h.emissiveMap&&(x.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,x.emissiveMapTransform)),h.specularMap&&(x.specularMap.value=h.specularMap,n(h.specularMap,x.specularMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest);const _=e.get(h),S=_.envMap,M=_.envMapRotation;S&&(x.envMap.value=S,x.envMapRotation.value.setFromMatrix4(PT.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Bx),x.reflectivity.value=h.reflectivity,x.ior.value=h.ior,x.refractionRatio.value=h.refractionRatio),h.lightMap&&(x.lightMap.value=h.lightMap,x.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,x.lightMapTransform)),h.aoMap&&(x.aoMap.value=h.aoMap,x.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,x.aoMapTransform))}function s(x,h){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,h.map&&(x.map.value=h.map,n(h.map,x.mapTransform))}function a(x,h){x.dashSize.value=h.dashSize,x.totalSize.value=h.dashSize+h.gapSize,x.scale.value=h.scale}function l(x,h,_,S){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,x.size.value=h.size*_,x.scale.value=S*.5,h.map&&(x.map.value=h.map,n(h.map,x.uvTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,n(h.alphaMap,x.alphaMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest)}function d(x,h){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,x.rotation.value=h.rotation,h.map&&(x.map.value=h.map,n(h.map,x.mapTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,n(h.alphaMap,x.alphaMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest)}function f(x,h){x.specular.value.copy(h.specular),x.shininess.value=Math.max(h.shininess,1e-4)}function m(x,h){h.gradientMap&&(x.gradientMap.value=h.gradientMap)}function p(x,h){x.metalness.value=h.metalness,h.metalnessMap&&(x.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,x.metalnessMapTransform)),x.roughness.value=h.roughness,h.roughnessMap&&(x.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,x.roughnessMapTransform)),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)}function g(x,h,_){x.ior.value=h.ior,h.sheen>0&&(x.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),x.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(x.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,x.sheenColorMapTransform)),h.sheenRoughnessMap&&(x.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,x.sheenRoughnessMapTransform))),h.clearcoat>0&&(x.clearcoat.value=h.clearcoat,x.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(x.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,x.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(x.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===hn&&x.clearcoatNormalScale.value.negate())),h.dispersion>0&&(x.dispersion.value=h.dispersion),h.iridescence>0&&(x.iridescence.value=h.iridescence,x.iridescenceIOR.value=h.iridescenceIOR,x.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(x.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,x.iridescenceMapTransform)),h.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),h.transmission>0&&(x.transmission.value=h.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),h.transmissionMap&&(x.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,x.transmissionMapTransform)),x.thickness.value=h.thickness,h.thicknessMap&&(x.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=h.attenuationDistance,x.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(x.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(x.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=h.specularIntensity,x.specularColor.value.copy(h.specularColor),h.specularColorMap&&(x.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,x.specularColorMapTransform)),h.specularIntensityMap&&(x.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,x.specularIntensityMapTransform))}function v(x,h){h.matcap&&(x.matcap.value=h.matcap)}function y(x,h){const _=e.get(h).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function DT(t,e,n,i){let r={},o={},s=[];const a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,S){const M=S.program;i.uniformBlockBinding(_,M)}function d(_,S){let M=r[_.id];M===void 0&&(v(_),M=f(_),r[_.id]=M,_.addEventListener("dispose",x));const w=S.program;i.updateUBOMapping(_,w);const A=e.render.frame;o[_.id]!==A&&(p(_),o[_.id]=A)}function f(_){const S=m();_.__bindingPointIndex=S;const M=t.createBuffer(),w=_.__size,A=_.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,w,A),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,S,M),M}function m(){for(let _=0;_<a;_++)if(s.indexOf(_)===-1)return s.push(_),_;return Ke("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){const S=r[_.id],M=_.uniforms,w=_.__cache;t.bindBuffer(t.UNIFORM_BUFFER,S);for(let A=0,R=M.length;A<R;A++){const E=Array.isArray(M[A])?M[A]:[M[A]];for(let P=0,N=E.length;P<N;P++){const L=E[P];if(g(L,A,P,w)===!0){const V=L.__offset,Y=Array.isArray(L.value)?L.value:[L.value];let Z=0;for(let I=0;I<Y.length;I++){const B=Y[I],k=y(B);typeof B=="number"||typeof B=="boolean"?(L.__data[0]=B,t.bufferSubData(t.UNIFORM_BUFFER,V+Z,L.__data)):B.isMatrix3?(L.__data[0]=B.elements[0],L.__data[1]=B.elements[1],L.__data[2]=B.elements[2],L.__data[3]=0,L.__data[4]=B.elements[3],L.__data[5]=B.elements[4],L.__data[6]=B.elements[5],L.__data[7]=0,L.__data[8]=B.elements[6],L.__data[9]=B.elements[7],L.__data[10]=B.elements[8],L.__data[11]=0):ArrayBuffer.isView(B)?L.__data.set(new B.constructor(B.buffer,B.byteOffset,L.__data.length)):(B.toArray(L.__data,Z),Z+=k.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,V,L.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function g(_,S,M,w){const A=_.value,R=S+"_"+M;if(w[R]===void 0)return typeof A=="number"||typeof A=="boolean"?w[R]=A:ArrayBuffer.isView(A)?w[R]=A.slice():w[R]=A.clone(),!0;{const E=w[R];if(typeof A=="number"||typeof A=="boolean"){if(E!==A)return w[R]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(E.equals(A)===!1)return E.copy(A),!0}}return!1}function v(_){const S=_.uniforms;let M=0;const w=16;for(let R=0,E=S.length;R<E;R++){const P=Array.isArray(S[R])?S[R]:[S[R]];for(let N=0,L=P.length;N<L;N++){const V=P[N],Y=Array.isArray(V.value)?V.value:[V.value];for(let Z=0,I=Y.length;Z<I;Z++){const B=Y[Z],k=y(B),D=M%w,z=D%k.boundary,K=D+z;M+=z,K!==0&&w-K<k.storage&&(M+=w-K),V.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=M,M+=k.storage}}}const A=M%w;return A>0&&(M+=w-A),_.__size=M,_.__cache={},this}function y(_){const S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=48,S.storage=48):_.isMatrix4?(S.boundary=64,S.storage=64):_.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",_),S}function x(_){const S=_.target;S.removeEventListener("dispose",x);const M=s.indexOf(S.__bindingPointIndex);s.splice(M,1),t.deleteBuffer(r[S.id]),delete r[S.id],delete o[S.id]}function h(){for(const _ in r)t.deleteBuffer(r[_]);s=[],r={},o={}}return{bind:l,update:d,dispose:h}}const LT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ni=null;function NT(){return ni===null&&(ni=new TS(LT,16,16,Gr,Oi),ni.name="DFG_LUT",ni.minFilter=Zt,ni.magFilter=Zt,ni.wrapS=Ci,ni.wrapT=Ci,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}class UT{constructor(e={}){const{canvas:n=nS(),context:i=null,depth:r=!0,stencil:o=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:d=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:p=!1,outputBufferType:g=Dn}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=s;const y=g,x=new Set([dp,up,cp]),h=new Set([Dn,pi,Xs,Ys,ap,lp]),_=new Uint32Array(4),S=new Int32Array(4),M=new W;let w=null,A=null;const R=[],E=[];let P=null;this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const N=this;let L=!1,V=null;this._outputColorSpace=Cn;let Y=0,Z=0,I=null,B=-1,k=null;const D=new It,z=new It;let K=null;const oe=new et(0);let ue=0,Pe=n.width,Ie=n.height,Le=1,Q=null,pe=null;const ae=new It(0,0,Pe,Ie),Re=new It(0,0,Pe,Ie);let Ue=!1;const De=new Ax;let it=!1,He=!1;const nt=new Nt,ut=new W,je=new It,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gt=!1;function en(){return I===null?Le:1}let F=i;function At(T,O){return n.getContext(T,O)}try{const T={alpha:!0,depth:r,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${op}`),n.addEventListener("webglcontextlost",re,!1),n.addEventListener("webglcontextrestored",Ae,!1),n.addEventListener("webglcontextcreationerror",Oe,!1),F===null){const O="webgl2";if(F=At(O,T),F===null)throw At(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw Ke("WebGLRenderer: "+T.message),T}let Ge,st,me,pt,C,b,H,te,ne,X,ie,$,ee,xe,Me,de,le,Fe,Be,Ze,U,ce,J;function ye(){Ge=new NE(F),Ge.init(),U=new TT(F,Ge),st=new AE(F,Ge,e,U),me=new ET(F,Ge),st.reversedDepthBuffer&&p&&me.buffers.depth.setReversed(!0),pt=new kE(F),C=new cT,b=new bT(F,Ge,me,C,st,U,pt),H=new LE(N),te=new HS(F),ce=new bE(F,te),ne=new UE(F,te,pt,ce),X=new zE(F,ne,te,ce,pt),Fe=new OE(F,st,b),Me=new wE(C),ie=new lT(N,H,Ge,st,ce,Me),$=new IT(N,C),ee=new dT,xe=new xT(Ge),le=new EE(N,H,me,X,v,l),de=new MT(N,X,st),J=new DT(F,pt,st,me),Be=new TE(F,Ge,pt),Ze=new FE(F,Ge,pt),pt.programs=ie.programs,N.capabilities=st,N.extensions=Ge,N.properties=C,N.renderLists=ee,N.shadowMap=de,N.state=me,N.info=pt}ye(),y!==Dn&&(P=new HE(y,n.width,n.height,r,o));const fe=new RT(N,F);this.xr=fe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const T=Ge.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Ge.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Le},this.setPixelRatio=function(T){T!==void 0&&(Le=T,this.setSize(Pe,Ie,!1))},this.getSize=function(T){return T.set(Pe,Ie)},this.setSize=function(T,O,q=!0){if(fe.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=T,Ie=O,n.width=Math.floor(T*Le),n.height=Math.floor(O*Le),q===!0&&(n.style.width=T+"px",n.style.height=O+"px"),P!==null&&P.setSize(n.width,n.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(Pe*Le,Ie*Le).floor()},this.setDrawingBufferSize=function(T,O,q){Pe=T,Ie=O,Le=q,n.width=Math.floor(T*q),n.height=Math.floor(O*q),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(y===Dn){Ke("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Ne("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(ae)},this.setViewport=function(T,O,q,j){T.isVector4?ae.set(T.x,T.y,T.z,T.w):ae.set(T,O,q,j),me.viewport(D.copy(ae).multiplyScalar(Le).round())},this.getScissor=function(T){return T.copy(Re)},this.setScissor=function(T,O,q,j){T.isVector4?Re.set(T.x,T.y,T.z,T.w):Re.set(T,O,q,j),me.scissor(z.copy(Re).multiplyScalar(Le).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(T){me.setScissorTest(Ue=T)},this.setOpaqueSort=function(T){Q=T},this.setTransparentSort=function(T){pe=T},this.getClearColor=function(T){return T.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor(...arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,q=!0){let j=0;if(T){let G=!1;if(I!==null){const _e=I.texture.format;G=x.has(_e)}if(G){const _e=I.texture.type,Ee=h.has(_e),ve=le.getClearColor(),Te=le.getClearAlpha(),we=ve.r,ze=ve.g,We=ve.b;Ee?(_[0]=we,_[1]=ze,_[2]=We,_[3]=Te,F.clearBufferuiv(F.COLOR,0,_)):(S[0]=we,S[1]=ze,S[2]=We,S[3]=Te,F.clearBufferiv(F.COLOR,0,S))}else j|=F.COLOR_BUFFER_BIT}O&&(j|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(j|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&F.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),V=T},this.dispose=function(){n.removeEventListener("webglcontextlost",re,!1),n.removeEventListener("webglcontextrestored",Ae,!1),n.removeEventListener("webglcontextcreationerror",Oe,!1),le.dispose(),ee.dispose(),xe.dispose(),C.dispose(),H.dispose(),X.dispose(),ce.dispose(),J.dispose(),ie.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Mp),fe.removeEventListener("sessionend",Ep),Sr.stop()};function re(T){T.preventDefault(),Xh("WebGLRenderer: Context Lost."),L=!0}function Ae(){Xh("WebGLRenderer: Context Restored."),L=!1;const T=pt.autoReset,O=de.enabled,q=de.autoUpdate,j=de.needsUpdate,G=de.type;ye(),pt.autoReset=T,de.enabled=O,de.autoUpdate=q,de.needsUpdate=j,de.type=G}function Oe(T){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function wt(T){const O=T.target;O.removeEventListener("dispose",wt),at(O)}function at(T){xi(T),C.remove(T)}function xi(T){const O=C.get(T).programs;O!==void 0&&(O.forEach(function(q){ie.releaseProgram(q)}),T.isShaderMaterial&&ie.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,q,j,G,_e){O===null&&(O=Et);const Ee=G.isMesh&&G.matrixWorld.determinant()<0,ve=Wx(T,O,q,j,G);me.setMaterial(j,Ee);let Te=q.index,we=1;if(j.wireframe===!0){if(Te=ne.getWireframeAttribute(q),Te===void 0)return;we=2}const ze=q.drawRange,We=q.attributes.position;let Ce=ze.start*we,lt=(ze.start+ze.count)*we;_e!==null&&(Ce=Math.max(Ce,_e.start*we),lt=Math.min(lt,(_e.start+_e.count)*we)),Te!==null?(Ce=Math.max(Ce,0),lt=Math.min(lt,Te.count)):We!=null&&(Ce=Math.max(Ce,0),lt=Math.min(lt,We.count));const Ct=lt-Ce;if(Ct<0||Ct===1/0)return;ce.setup(G,j,ve,q,Te);let bt,dt=Be;if(Te!==null&&(bt=te.get(Te),dt=Ze,dt.setIndex(bt)),G.isMesh)j.wireframe===!0?(me.setLineWidth(j.wireframeLinewidth*en()),dt.setMode(F.LINES)):dt.setMode(F.TRIANGLES);else if(G.isLine){let qt=j.linewidth;qt===void 0&&(qt=1),me.setLineWidth(qt*en()),G.isLineSegments?dt.setMode(F.LINES):G.isLineLoop?dt.setMode(F.LINE_LOOP):dt.setMode(F.LINE_STRIP)}else G.isPoints?dt.setMode(F.POINTS):G.isSprite&&dt.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(Ge.get("WEBGL_multi_draw"))dt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const qt=G._multiDrawStarts,Se=G._multiDrawCounts,xn=G._multiDrawCount,Ye=Te?te.get(Te).bytesPerElement:1,An=C.get(j).currentProgram.getUniforms();for(let Jn=0;Jn<xn;Jn++)An.setValue(F,"_gl_DrawID",Jn),dt.render(qt[Jn]/Ye,Se[Jn])}else if(G.isInstancedMesh)dt.renderInstances(Ce,Ct,G.count);else if(q.isInstancedBufferGeometry){const qt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Se=Math.min(q.instanceCount,qt);dt.renderInstances(Ce,Ct,Se)}else dt.render(Ce,Ct)};function Zn(T,O,q){T.transparent===!0&&T.side===Ti&&T.forceSinglePass===!1?(T.side=hn,T.needsUpdate=!0,ca(T,O,q),T.side=xr,T.needsUpdate=!0,ca(T,O,q),T.side=Ti):ca(T,O,q)}this.compile=function(T,O,q=null){q===null&&(q=T),A=xe.get(q),A.init(O),E.push(A),q.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(A.pushLight(G),G.castShadow&&A.pushShadow(G))}),T!==q&&T.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(A.pushLight(G),G.castShadow&&A.pushShadow(G))}),A.setupLights();const j=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const _e=G.material;if(_e)if(Array.isArray(_e))for(let Ee=0;Ee<_e.length;Ee++){const ve=_e[Ee];Zn(ve,q,G),j.add(ve)}else Zn(_e,q,G),j.add(_e)}),A=E.pop(),j},this.compileAsync=function(T,O,q=null){const j=this.compile(T,O,q);return new Promise(G=>{function _e(){if(j.forEach(function(Ee){C.get(Ee).currentProgram.isReady()&&j.delete(Ee)}),j.size===0){G(T);return}setTimeout(_e,10)}Ge.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let mc=null;function jx(T){mc&&mc(T)}function Mp(){Sr.stop()}function Ep(){Sr.start()}const Sr=new Lx;Sr.setAnimationLoop(jx),typeof self<"u"&&Sr.setContext(self),this.setAnimationLoop=function(T){mc=T,fe.setAnimationLoop(T),T===null?Sr.stop():Sr.start()},fe.addEventListener("sessionstart",Mp),fe.addEventListener("sessionend",Ep),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;V!==null&&V.renderStart(T,O);const q=fe.enabled===!0&&fe.isPresenting===!0,j=P!==null&&(I===null||q)&&P.begin(N,I);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(O),O=fe.getCamera()),T.isScene===!0&&T.onBeforeRender(N,T,O,I),A=xe.get(T,E.length),A.init(O),A.state.textureUnits=b.getTextureUnits(),E.push(A),nt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),De.setFromProjectionMatrix(nt,ai,O.reversedDepth),He=this.localClippingEnabled,it=Me.init(this.clippingPlanes,He),w=ee.get(T,R.length),w.init(),R.push(w),fe.enabled===!0&&fe.isPresenting===!0){const Ee=N.xr.getDepthSensingMesh();Ee!==null&&gc(Ee,O,-1/0,N.sortObjects)}gc(T,O,0,N.sortObjects),w.finish(),N.sortObjects===!0&&w.sort(Q,pe),gt=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,gt&&le.addToRenderList(w,T),this.info.render.frame++,it===!0&&Me.beginShadows();const G=A.state.shadowsArray;if(de.render(G,T,O),it===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset(),(j&&P.hasRenderPass())===!1){const Ee=w.opaque,ve=w.transmissive;if(A.setupLights(),O.isArrayCamera){const Te=O.cameras;if(ve.length>0)for(let we=0,ze=Te.length;we<ze;we++){const We=Te[we];Tp(Ee,ve,T,We)}gt&&le.render(T);for(let we=0,ze=Te.length;we<ze;we++){const We=Te[we];bp(w,T,We,We.viewport)}}else ve.length>0&&Tp(Ee,ve,T,O),gt&&le.render(T),bp(w,T,O)}I!==null&&Z===0&&(b.updateMultisampleRenderTarget(I),b.updateRenderTargetMipmap(I)),j&&P.end(N),T.isScene===!0&&T.onAfterRender(N,T,O),ce.resetDefaultState(),B=-1,k=null,E.pop(),E.length>0?(A=E[E.length-1],b.setTextureUnits(A.state.textureUnits),it===!0&&Me.setGlobalState(N.clippingPlanes,A.state.camera)):A=null,R.pop(),R.length>0?w=R[R.length-1]:w=null,V!==null&&V.renderEnd()};function gc(T,O,q,j){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLightProbeGrid)A.pushLightProbeGrid(T);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||De.intersectsSprite(T)){j&&je.setFromMatrixPosition(T.matrixWorld).applyMatrix4(nt);const Ee=X.update(T),ve=T.material;ve.visible&&w.push(T,Ee,ve,q,je.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||De.intersectsObject(T))){const Ee=X.update(T),ve=T.material;if(j&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),je.copy(T.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),je.copy(Ee.boundingSphere.center)),je.applyMatrix4(T.matrixWorld).applyMatrix4(nt)),Array.isArray(ve)){const Te=Ee.groups;for(let we=0,ze=Te.length;we<ze;we++){const We=Te[we],Ce=ve[We.materialIndex];Ce&&Ce.visible&&w.push(T,Ee,Ce,q,je.z,We)}}else ve.visible&&w.push(T,Ee,ve,q,je.z,null)}}const _e=T.children;for(let Ee=0,ve=_e.length;Ee<ve;Ee++)gc(_e[Ee],O,q,j)}function bp(T,O,q,j){const{opaque:G,transmissive:_e,transparent:Ee}=T;A.setupLightsView(q),it===!0&&Me.setGlobalState(N.clippingPlanes,q),j&&me.viewport(D.copy(j)),G.length>0&&la(G,O,q),_e.length>0&&la(_e,O,q),Ee.length>0&&la(Ee,O,q),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Tp(T,O,q,j){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[j.id]===void 0){const Ce=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[j.id]=new fi(1,1,{generateMipmaps:!0,type:Ce?Oi:Dn,minFilter:Nr,samples:Math.max(4,st.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace})}const _e=A.state.transmissionRenderTarget[j.id],Ee=j.viewport||D;_e.setSize(Ee.z*N.transmissionResolutionScale,Ee.w*N.transmissionResolutionScale);const ve=N.getRenderTarget(),Te=N.getActiveCubeFace(),we=N.getActiveMipmapLevel();N.setRenderTarget(_e),N.getClearColor(oe),ue=N.getClearAlpha(),ue<1&&N.setClearColor(16777215,.5),N.clear(),gt&&le.render(q);const ze=N.toneMapping;N.toneMapping=di;const We=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),A.setupLightsView(j),it===!0&&Me.setGlobalState(N.clippingPlanes,j),la(T,q,j),b.updateMultisampleRenderTarget(_e),b.updateRenderTargetMipmap(_e),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let lt=0,Ct=O.length;lt<Ct;lt++){const bt=O[lt],{object:dt,geometry:qt,material:Se,group:xn}=bt;if(Se.side===Ti&&dt.layers.test(j.layers)){const Ye=Se.side;Se.side=hn,Se.needsUpdate=!0,Ap(dt,q,j,qt,Se,xn),Se.side=Ye,Se.needsUpdate=!0,Ce=!0}}Ce===!0&&(b.updateMultisampleRenderTarget(_e),b.updateRenderTargetMipmap(_e))}N.setRenderTarget(ve,Te,we),N.setClearColor(oe,ue),We!==void 0&&(j.viewport=We),N.toneMapping=ze}function la(T,O,q){const j=O.isScene===!0?O.overrideMaterial:null;for(let G=0,_e=T.length;G<_e;G++){const Ee=T[G],{object:ve,geometry:Te,group:we}=Ee;let ze=Ee.material;ze.allowOverride===!0&&j!==null&&(ze=j),ve.layers.test(q.layers)&&Ap(ve,O,q,Te,ze,we)}}function Ap(T,O,q,j,G,_e){T.onBeforeRender(N,O,q,j,G,_e),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(N,O,q,j,T,_e),G.transparent===!0&&G.side===Ti&&G.forceSinglePass===!1?(G.side=hn,G.needsUpdate=!0,N.renderBufferDirect(q,O,j,G,T,_e),G.side=xr,G.needsUpdate=!0,N.renderBufferDirect(q,O,j,G,T,_e),G.side=Ti):N.renderBufferDirect(q,O,j,G,T,_e),T.onAfterRender(N,O,q,j,G,_e)}function ca(T,O,q){O.isScene!==!0&&(O=Et);const j=C.get(T),G=A.state.lights,_e=A.state.shadowsArray,Ee=G.state.version,ve=ie.getParameters(T,G.state,_e,O,q,A.state.lightProbeGridArray),Te=ie.getProgramCacheKey(ve);let we=j.programs;j.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,j.fog=O.fog;const ze=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;j.envMap=H.get(T.envMap||j.environment,ze),j.envMapRotation=j.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,we===void 0&&(T.addEventListener("dispose",wt),we=new Map,j.programs=we);let We=we.get(Te);if(We!==void 0){if(j.currentProgram===We&&j.lightsStateVersion===Ee)return Cp(T,ve),We}else ve.uniforms=ie.getUniforms(T),V!==null&&T.isNodeMaterial&&V.build(T,q,ve),T.onBeforeCompile(ve,N),We=ie.acquireProgram(ve,Te),we.set(Te,We),j.uniforms=ve.uniforms;const Ce=j.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ce.clippingPlanes=Me.uniform),Cp(T,ve),j.needsLights=$x(T),j.lightsStateVersion=Ee,j.needsLights&&(Ce.ambientLightColor.value=G.state.ambient,Ce.lightProbe.value=G.state.probe,Ce.directionalLights.value=G.state.directional,Ce.directionalLightShadows.value=G.state.directionalShadow,Ce.spotLights.value=G.state.spot,Ce.spotLightShadows.value=G.state.spotShadow,Ce.rectAreaLights.value=G.state.rectArea,Ce.ltc_1.value=G.state.rectAreaLTC1,Ce.ltc_2.value=G.state.rectAreaLTC2,Ce.pointLights.value=G.state.point,Ce.pointLightShadows.value=G.state.pointShadow,Ce.hemisphereLights.value=G.state.hemi,Ce.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ce.spotLightMatrix.value=G.state.spotLightMatrix,Ce.spotLightMap.value=G.state.spotLightMap,Ce.pointShadowMatrix.value=G.state.pointShadowMatrix),j.lightProbeGrid=A.state.lightProbeGridArray.length>0,j.currentProgram=We,j.uniformsList=null,We}function wp(T){if(T.uniformsList===null){const O=T.currentProgram.getUniforms();T.uniformsList=ml.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Cp(T,O){const q=C.get(T);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function Gx(T,O){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;M.setFromMatrixPosition(O.matrixWorld);for(let q=0,j=T.length;q<j;q++){const G=T[q];if(G.texture!==null&&G.boundingBox.containsPoint(M))return G}return null}function Wx(T,O,q,j,G){O.isScene!==!0&&(O=Et),b.resetTextureUnits();const _e=O.fog,Ee=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?O.environment:null,ve=I===null?N.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:$e.workingColorSpace,Te=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,we=H.get(j.envMap||Ee,Te),ze=j.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,We=!!q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ce=!!q.morphAttributes.position,lt=!!q.morphAttributes.normal,Ct=!!q.morphAttributes.color;let bt=di;j.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(bt=N.toneMapping);const dt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,qt=dt!==void 0?dt.length:0,Se=C.get(j),xn=A.state.lights;if(it===!0&&(He===!0||T!==k)){const ht=T===k&&j.id===B;Me.setState(j,T,ht)}let Ye=!1;j.version===Se.__version?(Se.needsLights&&Se.lightsStateVersion!==xn.state.version||Se.outputColorSpace!==ve||G.isBatchedMesh&&Se.batching===!1||!G.isBatchedMesh&&Se.batching===!0||G.isBatchedMesh&&Se.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Se.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Se.instancing===!1||!G.isInstancedMesh&&Se.instancing===!0||G.isSkinnedMesh&&Se.skinning===!1||!G.isSkinnedMesh&&Se.skinning===!0||G.isInstancedMesh&&Se.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Se.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Se.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Se.instancingMorph===!1&&G.morphTexture!==null||Se.envMap!==we||j.fog===!0&&Se.fog!==_e||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==Me.numPlanes||Se.numIntersection!==Me.numIntersection)||Se.vertexAlphas!==ze||Se.vertexTangents!==We||Se.morphTargets!==Ce||Se.morphNormals!==lt||Se.morphColors!==Ct||Se.toneMapping!==bt||Se.morphTargetsCount!==qt||!!Se.lightProbeGrid!=A.state.lightProbeGridArray.length>0)&&(Ye=!0):(Ye=!0,Se.__version=j.version);let An=Se.currentProgram;Ye===!0&&(An=ca(j,O,G),V&&j.isNodeMaterial&&V.onUpdateProgram(j,An,Se));let Jn=!1,Vi=!1,Kr=!1;const ft=An.getUniforms(),Rt=Se.uniforms;if(me.useProgram(An.program)&&(Jn=!0,Vi=!0,Kr=!0),j.id!==B&&(B=j.id,Vi=!0),Se.needsLights){const ht=Gx(A.state.lightProbeGridArray,G);Se.lightProbeGrid!==ht&&(Se.lightProbeGrid=ht,Vi=!0)}if(Jn||k!==T){me.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ft.setValue(F,"projectionMatrix",T.projectionMatrix),ft.setValue(F,"viewMatrix",T.matrixWorldInverse);const Gi=ft.map.cameraPosition;Gi!==void 0&&Gi.setValue(F,ut.setFromMatrixPosition(T.matrixWorld)),st.logarithmicDepthBuffer&&ft.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ft.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),k!==T&&(k=T,Vi=!0,Kr=!0)}if(Se.needsLights&&(xn.state.directionalShadowMap.length>0&&ft.setValue(F,"directionalShadowMap",xn.state.directionalShadowMap,b),xn.state.spotShadowMap.length>0&&ft.setValue(F,"spotShadowMap",xn.state.spotShadowMap,b),xn.state.pointShadowMap.length>0&&ft.setValue(F,"pointShadowMap",xn.state.pointShadowMap,b)),G.isSkinnedMesh){ft.setOptional(F,G,"bindMatrix"),ft.setOptional(F,G,"bindMatrixInverse");const ht=G.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),ft.setValue(F,"boneTexture",ht.boneTexture,b))}G.isBatchedMesh&&(ft.setOptional(F,G,"batchingTexture"),ft.setValue(F,"batchingTexture",G._matricesTexture,b),ft.setOptional(F,G,"batchingIdTexture"),ft.setValue(F,"batchingIdTexture",G._indirectTexture,b),ft.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&ft.setValue(F,"batchingColorTexture",G._colorsTexture,b));const ji=q.morphAttributes;if((ji.position!==void 0||ji.normal!==void 0||ji.color!==void 0)&&Fe.update(G,q,An),(Vi||Se.receiveShadow!==G.receiveShadow)&&(Se.receiveShadow=G.receiveShadow,ft.setValue(F,"receiveShadow",G.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&O.environment!==null&&(Rt.envMapIntensity.value=O.environmentIntensity),Rt.dfgLUT!==void 0&&(Rt.dfgLUT.value=NT()),Vi){if(ft.setValue(F,"toneMappingExposure",N.toneMappingExposure),Se.needsLights&&qx(Rt,Kr),_e&&j.fog===!0&&$.refreshFogUniforms(Rt,_e),$.refreshMaterialUniforms(Rt,j,Le,Ie,A.state.transmissionRenderTarget[T.id]),Se.needsLights&&Se.lightProbeGrid){const ht=Se.lightProbeGrid;Rt.probesSH.value=ht.texture,Rt.probesMin.value.copy(ht.boundingBox.min),Rt.probesMax.value.copy(ht.boundingBox.max),Rt.probesResolution.value.copy(ht.resolution)}ml.upload(F,wp(Se),Rt,b)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ml.upload(F,wp(Se),Rt,b),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ft.setValue(F,"center",G.center),ft.setValue(F,"modelViewMatrix",G.modelViewMatrix),ft.setValue(F,"normalMatrix",G.normalMatrix),ft.setValue(F,"modelMatrix",G.matrixWorld),j.uniformsGroups!==void 0){const ht=j.uniformsGroups;for(let Gi=0,Qr=ht.length;Gi<Qr;Gi++){const Rp=ht[Gi];J.update(Rp,An),J.bind(Rp,An)}}return An}function qx(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function $x(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,O,q){const j=C.get(T);j.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),C.get(T.texture).__webglTexture=O,C.get(T.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:q,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){const q=C.get(T);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0};const Xx=F.createFramebuffer();this.setRenderTarget=function(T,O=0,q=0){I=T,Y=O,Z=q;let j=null,G=!1,_e=!1;if(T){const ve=C.get(T);if(ve.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(F.FRAMEBUFFER,ve.__webglFramebuffer),D.copy(T.viewport),z.copy(T.scissor),K=T.scissorTest,me.viewport(D),me.scissor(z),me.setScissorTest(K),B=-1;return}else if(ve.__webglFramebuffer===void 0)b.setupRenderTarget(T);else if(ve.__hasExternalTextures)b.rebindTextures(T,C.get(T.texture).__webglTexture,C.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const ze=T.depthTexture;if(ve.__boundDepthTexture!==ze){if(ze!==null&&C.has(ze)&&(T.width!==ze.image.width||T.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(T)}}const Te=T.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(_e=!0);const we=C.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(we[O])?j=we[O][q]:j=we[O],G=!0):T.samples>0&&b.useMultisampledRTT(T)===!1?j=C.get(T).__webglMultisampledFramebuffer:Array.isArray(we)?j=we[q]:j=we,D.copy(T.viewport),z.copy(T.scissor),K=T.scissorTest}else D.copy(ae).multiplyScalar(Le).floor(),z.copy(Re).multiplyScalar(Le).floor(),K=Ue;if(q!==0&&(j=Xx),me.bindFramebuffer(F.FRAMEBUFFER,j)&&me.drawBuffers(T,j),me.viewport(D),me.scissor(z),me.setScissorTest(K),G){const ve=C.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,ve.__webglTexture,q)}else if(_e){const ve=O;for(let Te=0;Te<T.textures.length;Te++){const we=C.get(T.textures[Te]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Te,we.__webglTexture,q,ve)}}else if(T!==null&&q!==0){const ve=C.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ve.__webglTexture,q)}B=-1},this.readRenderTargetPixels=function(T,O,q,j,G,_e,Ee,ve=0){if(!(T&&T.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=C.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ee!==void 0&&(Te=Te[Ee]),Te){me.bindFramebuffer(F.FRAMEBUFFER,Te);try{const we=T.textures[ve],ze=we.format,We=we.type;if(T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ve),!st.textureFormatReadable(ze)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(We)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-j&&q>=0&&q<=T.height-G&&F.readPixels(O,q,j,G,U.convert(ze),U.convert(We),_e)}finally{const we=I!==null?C.get(I).__webglFramebuffer:null;me.bindFramebuffer(F.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(T,O,q,j,G,_e,Ee,ve=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=C.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ee!==void 0&&(Te=Te[Ee]),Te)if(O>=0&&O<=T.width-j&&q>=0&&q<=T.height-G){me.bindFramebuffer(F.FRAMEBUFFER,Te);const we=T.textures[ve],ze=we.format,We=we.type;if(T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ve),!st.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ce=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ce),F.bufferData(F.PIXEL_PACK_BUFFER,_e.byteLength,F.STREAM_READ),F.readPixels(O,q,j,G,U.convert(ze),U.convert(We),0);const lt=I!==null?C.get(I).__webglFramebuffer:null;me.bindFramebuffer(F.FRAMEBUFFER,lt);const Ct=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await iS(F,Ct,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ce),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,_e),F.deleteBuffer(Ce),F.deleteSync(Ct),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,q=0){const j=Math.pow(2,-q),G=Math.floor(T.image.width*j),_e=Math.floor(T.image.height*j),Ee=O!==null?O.x:0,ve=O!==null?O.y:0;b.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,Ee,ve,G,_e),me.unbindTexture()};const Yx=F.createFramebuffer(),Kx=F.createFramebuffer();this.copyTextureToTexture=function(T,O,q=null,j=null,G=0,_e=0){let Ee,ve,Te,we,ze,We,Ce,lt,Ct;const bt=T.isCompressedTexture?T.mipmaps[_e]:T.image;if(q!==null)Ee=q.max.x-q.min.x,ve=q.max.y-q.min.y,Te=q.isBox3?q.max.z-q.min.z:1,we=q.min.x,ze=q.min.y,We=q.isBox3?q.min.z:0;else{const Rt=Math.pow(2,-G);Ee=Math.floor(bt.width*Rt),ve=Math.floor(bt.height*Rt),T.isDataArrayTexture?Te=bt.depth:T.isData3DTexture?Te=Math.floor(bt.depth*Rt):Te=1,we=0,ze=0,We=0}j!==null?(Ce=j.x,lt=j.y,Ct=j.z):(Ce=0,lt=0,Ct=0);const dt=U.convert(O.format),qt=U.convert(O.type);let Se;O.isData3DTexture?(b.setTexture3D(O,0),Se=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(b.setTexture2DArray(O,0),Se=F.TEXTURE_2D_ARRAY):(b.setTexture2D(O,0),Se=F.TEXTURE_2D),me.activeTexture(F.TEXTURE0),me.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),me.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),me.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);const xn=me.getParameter(F.UNPACK_ROW_LENGTH),Ye=me.getParameter(F.UNPACK_IMAGE_HEIGHT),An=me.getParameter(F.UNPACK_SKIP_PIXELS),Jn=me.getParameter(F.UNPACK_SKIP_ROWS),Vi=me.getParameter(F.UNPACK_SKIP_IMAGES);me.pixelStorei(F.UNPACK_ROW_LENGTH,bt.width),me.pixelStorei(F.UNPACK_IMAGE_HEIGHT,bt.height),me.pixelStorei(F.UNPACK_SKIP_PIXELS,we),me.pixelStorei(F.UNPACK_SKIP_ROWS,ze),me.pixelStorei(F.UNPACK_SKIP_IMAGES,We);const Kr=T.isDataArrayTexture||T.isData3DTexture,ft=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){const Rt=C.get(T),ji=C.get(O),ht=C.get(Rt.__renderTarget),Gi=C.get(ji.__renderTarget);me.bindFramebuffer(F.READ_FRAMEBUFFER,ht.__webglFramebuffer),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,Gi.__webglFramebuffer);for(let Qr=0;Qr<Te;Qr++)Kr&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,C.get(T).__webglTexture,G,We+Qr),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,C.get(O).__webglTexture,_e,Ct+Qr)),F.blitFramebuffer(we,ze,Ee,ve,Ce,lt,Ee,ve,F.DEPTH_BUFFER_BIT,F.NEAREST);me.bindFramebuffer(F.READ_FRAMEBUFFER,null),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||C.has(T)){const Rt=C.get(T),ji=C.get(O);me.bindFramebuffer(F.READ_FRAMEBUFFER,Yx),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,Kx);for(let ht=0;ht<Te;ht++)Kr?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.__webglTexture,G,We+ht):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Rt.__webglTexture,G),ft?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ji.__webglTexture,_e,Ct+ht):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ji.__webglTexture,_e),G!==0?F.blitFramebuffer(we,ze,Ee,ve,Ce,lt,Ee,ve,F.COLOR_BUFFER_BIT,F.NEAREST):ft?F.copyTexSubImage3D(Se,_e,Ce,lt,Ct+ht,we,ze,Ee,ve):F.copyTexSubImage2D(Se,_e,Ce,lt,we,ze,Ee,ve);me.bindFramebuffer(F.READ_FRAMEBUFFER,null),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ft?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Se,_e,Ce,lt,Ct,Ee,ve,Te,dt,qt,bt.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(Se,_e,Ce,lt,Ct,Ee,ve,Te,dt,bt.data):F.texSubImage3D(Se,_e,Ce,lt,Ct,Ee,ve,Te,dt,qt,bt):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,_e,Ce,lt,Ee,ve,dt,qt,bt.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,_e,Ce,lt,bt.width,bt.height,dt,bt.data):F.texSubImage2D(F.TEXTURE_2D,_e,Ce,lt,Ee,ve,dt,qt,bt);me.pixelStorei(F.UNPACK_ROW_LENGTH,xn),me.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ye),me.pixelStorei(F.UNPACK_SKIP_PIXELS,An),me.pixelStorei(F.UNPACK_SKIP_ROWS,Jn),me.pixelStorei(F.UNPACK_SKIP_IMAGES,Vi),_e===0&&O.generateMipmaps&&F.generateMipmap(Se),me.unbindTexture()},this.initRenderTarget=function(T){C.get(T).__webglFramebuffer===void 0&&b.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?b.setTextureCube(T,0):T.isData3DTexture?b.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?b.setTexture2DArray(T,0):b.setTexture2D(T,0),me.unbindTexture()},this.resetState=function(){Y=0,Z=0,I=null,me.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),n.unpackColorSpace=$e._getUnpackColorSpace()}}const c={bg:"#07090f",surface:"#0d1320",card:"#111827",border:"#1a2540",borderHi:"#2a3a5a",red:"#e51b3f",redL:"#ff4d6d",orange:"#ff8c42",yellow:"#ffd166",green:"#00f5a0",teal:"#00c9ff",purple:"#a855f7",amber:"#f59e0b",navy:"#3b82f6",white:"#f0f4ff",gray:"#64748b",grayDk:"#334155",grayLt:"#94a3b8"},Hx={1:"/modules/m1-quiz-risco.png",2:"/modules/m2-familia.png",3:"/modules/m3-prevencao.png",4:"/modules/m4-sintomas.png",5:"/modules/m5-consequencias.png",6:"/modules/m6-como-ajudar.png"},Xo={cover:"/media/capa-desafio-hipertensao.png",trophyStill:"/media/trophy-still.png",trophyVideo:"/media/trophy-victory.mp4"};function On({mod:t,size:e=120,color:n,style:i}){const r=Hx[t];return r?u.jsx("img",{src:r,alt:"",width:e,height:e,draggable:!1,style:{width:e,height:e,objectFit:"cover",borderRadius:Math.max(10,e*.12),display:"block",boxShadow:n?`0 0 28px ${n}44`:"none",...i}}):null}const FT=`
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{background:#07090f}
  @keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
  @keyframes popIn{from{opacity:0;transform:scale(.86)}to{opacity:1;transform:scale(1)}}
  @keyframes hb{0%,100%{transform:scale(1)}14%{transform:scale(1.12)}28%{transform:scale(1)}42%{transform:scale(1.07)}56%{transform:scale(1)}}
  @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
  @keyframes ping{0%{transform:scale(1);opacity:1}75%,100%{transform:scale(2);opacity:0}}
  @keyframes spin{to{transform:rotate(360deg)}}
  @keyframes slideIn{from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}}
  @keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-8px)}40%{transform:translateX(8px)}60%{transform:translateX(-6px)}80%{transform:translateX(6px)}}
  @keyframes burst{0%{transform:scale(0);opacity:1}100%{transform:scale(3);opacity:0}}
  @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
  @keyframes ripple{from{transform:scale(0);opacity:1}to{transform:scale(1);opacity:0}}
  @keyframes screenEnter{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
  @keyframes neonSweep{0%{transform:translateX(-120%) skewX(-18deg)}100%{transform:translateX(220%) skewX(-18deg)}}
  @keyframes auraPulse{0%,100%{opacity:.38;transform:scale(.96)}50%{opacity:.8;transform:scale(1.04)}}
  @keyframes correctPop{0%{transform:scale(.98)}45%{transform:scale(1.035)}100%{transform:scale(1)}}
  @keyframes wrongBuzz{0%,100%{transform:translateX(0)}20%{transform:translateX(-7px)}40%{transform:translateX(7px)}60%{transform:translateX(-4px)}80%{transform:translateX(4px)}}
  @keyframes unlockGlow{0%{opacity:0;transform:scale(.9) rotate(-2deg)}55%{opacity:1;transform:scale(1.04) rotate(1deg)}100%{opacity:1;transform:scale(1) rotate(0)}}
  @keyframes badgeFlip{0%{opacity:0;transform:rotateY(80deg) scale(.8)}100%{opacity:1;transform:rotateY(0) scale(1)}}
  @keyframes beatLine{0%{transform:translateX(-10%)}100%{transform:translateX(110%)}}
  @keyframes trophyIn{0%{transform:scale(0) rotate(-15deg);opacity:0}55%{transform:scale(1.25) rotate(6deg);opacity:1}75%{transform:scale(0.93) rotate(-3deg)}100%{transform:scale(1) rotate(0)}}
  @keyframes trophyGlow{0%,100%{filter:drop-shadow(0 0 12px #ffd166) drop-shadow(0 0 30px #ffd16660)}50%{filter:drop-shadow(0 0 24px #ffd166) drop-shadow(0 0 60px #ffd16699)}}
  @keyframes confettiFall{0%{transform:translateY(-30px) rotate(0deg) scale(1);opacity:1}85%{opacity:.8}100%{transform:translateY(110vh) rotate(800deg) scale(.5);opacity:0}}
  @keyframes starPop{0%{transform:scale(0) rotate(0deg);opacity:0}60%{transform:scale(1.3) rotate(180deg);opacity:1}100%{transform:scale(1) rotate(360deg);opacity:1}}
  @keyframes celebPulse{0%,100%{opacity:.6;transform:scale(1)}50%{opacity:1;transform:scale(1.04)}}
  @keyframes textReveal{from{opacity:0;transform:translateY(20px) scale(.9)}to{opacity:1;transform:translateY(0) scale(1)}}
  button{transition:all .18s cubic-bezier(.4,0,.2,1);cursor:pointer}
  button:active{transform:scale(.97)!important}
  input,textarea{transition:border-color .2s}
  ::-webkit-scrollbar{width:3px}::-webkit-scrollbar-track{background:transparent}
  ::-webkit-scrollbar-thumb{background:${c.borderHi};border-radius:99px}
  @media print{
    .no-print{display:none!important}
    canvas{display:none!important}
    body *{visibility:hidden}
    [data-report],[data-report] *{visibility:visible}
    [data-report]{position:absolute;top:0;left:0;width:100%;background:#07090f!important;-webkit-print-color-adjust:exact;color-adjust:exact}
  }
`,oa=[{id:1,cat:"🍔 Alimentação",q:"Com que frequência você come ultraprocessados?",sub:"(salgadinhos, fast food, macarrão instantâneo)",opts:[{t:"Raramente ou nunca",pts:0,risk:0},{t:"1–2x por semana",pts:10,risk:5},{t:"Quase todo dia",pts:20,risk:15},{t:"Todo dia, várias vezes",pts:30,risk:25}]},{id:11,cat:"🍔 Alimentação",q:"Você costuma pular o café da manhã antes da escola?",sub:"Pular refeições leva a escolhas piores depois",opts:[{t:"Nunca, como todo dia",pts:0,risk:0},{t:"Às vezes pulo",pts:8,risk:4},{t:"Frequentemente pulo",pts:16,risk:10},{t:"Quase nunca como de manhã",pts:24,risk:16}]},{id:12,cat:"🍔 Alimentação",q:"Na cantina da escola, o que você costuma pedir?",sub:"Escolhas no intervalo impactam sua saúde",opts:[{t:"Frutas ou sanduíche natural",pts:0,risk:0},{t:"Misto quente ou lanche simples",pts:8,risk:4},{t:"Salgado frito ou coxinha",pts:18,risk:12},{t:"Chips, chocolate ou biscoito recheado",pts:26,risk:18}]},{id:2,cat:"🧂 Sal",q:"Como você usa o sal nas refeições?",sub:"Incluindo sal de mesa e temperos prontos",opts:[{t:"Nunca adiciono sal extra",pts:0,risk:0},{t:"Às vezes coloco um pouco",pts:8,risk:5},{t:"Sempre coloco antes de provar",pts:20,risk:12},{t:"Adoro comida bem salgada",pts:30,risk:20}]},{id:13,cat:"🧂 Sal",q:"Com que frequência você come Miojo ou macarrão instantâneo?",sub:"1 pacote tem 75% do sal diário recomendado",opts:[{t:"Raramente ou nunca",pts:0,risk:0},{t:"1–2x por mês",pts:8,risk:5},{t:"1–2x por semana",pts:20,risk:14},{t:"Vários dias da semana",pts:30,risk:22}]},{id:14,cat:"🧂 Sal",q:"Você come salgadinhos de pacote com frequência?",sub:"Chips, Doritos e similares têm sódio oculto",opts:[{t:"Quase nunca",pts:0,risk:0},{t:"Só no final de semana",pts:8,risk:5},{t:"Várias vezes por semana",pts:18,risk:13},{t:"Todo dia",pts:28,risk:20}]},{id:3,cat:"🏃 Exercício",q:"Quantos dias por semana você faz atividade física?",sub:"(caminhada rápida, esporte, academia, dança...)",opts:[{t:"5 dias ou mais",pts:0,risk:0},{t:"3–4 dias",pts:5,risk:3},{t:"1–2 dias",pts:15,risk:10},{t:"Não faço atividade física",pts:25,risk:20}]},{id:15,cat:"🏃 Exercício",q:"Você participa ativamente das aulas de Educação Física?",sub:"EF na escola conta como atividade física!",opts:[{t:"Sim, jogo e me esforço sempre",pts:0,risk:0},{t:"Às vezes participo",pts:8,risk:5},{t:"Fico parado na maioria das aulas",pts:18,risk:12},{t:"Sempre fico de fora ou no celular",pts:26,risk:18}]},{id:4,cat:"😴 Sono",q:"Quantas horas você dorme por noite?",sub:"Adolescentes precisam de 8–10h",opts:[{t:"8–10 horas",pts:0,risk:0},{t:"7–8 horas",pts:5,risk:3},{t:"5–7 horas",pts:15,risk:12},{t:"Menos de 5 horas",pts:25,risk:20}]},{id:16,cat:"😴 Sono",q:"Você fica no celular depois de deitar para dormir?",sub:"A luz azul atrasa a produção de melatonina",opts:[{t:"Não, apago o celular antes de deitar",pts:0,risk:0},{t:"Fico uns 15 min só",pts:8,risk:5},{t:"Fico 1–2 horas deitado no celular",pts:18,risk:14},{t:"Fico até dormir, sem horário",pts:28,risk:22}]},{id:17,cat:"😴 Sono",q:"Como você se sente ao acordar para a escola?",sub:"Sono de qualidade = pressão arterial controlada",opts:[{t:"Descansado e pronto",pts:0,risk:0},{t:"Cansado, mas acordo bem",pts:6,risk:3},{t:"Precisando de muito mais sono",pts:16,risk:10},{t:"Exausto — durmo na aula às vezes",pts:26,risk:18}]},{id:5,cat:"📱 Tela",q:"Quantas horas parado usando telas por dia?",sub:"(celular, computador, TV — somando tudo)",opts:[{t:"Menos de 2 horas",pts:0,risk:0},{t:"2–4 horas",pts:8,risk:5},{t:"4–8 horas",pts:18,risk:12},{t:"Mais de 8 horas",pts:28,risk:18}]},{id:18,cat:"📱 Tela",q:"Quanto tempo você passa no TikTok, Instagram ou YouTube por dia?",sub:"Tempo de tela sedentário acumula risco",opts:[{t:"Menos de 1 hora",pts:0,risk:0},{t:"1–3 horas",pts:10,risk:6},{t:"3–5 horas",pts:20,risk:14},{t:"Mais de 5 horas",pts:30,risk:20}]},{id:6,cat:"😤 Estresse",q:"Seu nível de estresse e ansiedade:",sub:"Cortisol elevado = vasoconstrição = pressão alta",opts:[{t:"Tranquilo, raramente estresso",pts:0,risk:0},{t:"Estresso às vezes, passa logo",pts:8,risk:5},{t:"Estressado frequentemente",pts:20,risk:15},{t:"Ansiedade constante",pts:30,risk:22}]},{id:19,cat:"😤 Estresse",q:"Como provas, ENEM e trabalhos te afetam?",sub:"Estresse crônico por cobranças escolares eleva a PA",opts:[{t:"Fico nervoso mas passa logo",pts:0,risk:0},{t:"Tenho insônia perto das provas",pts:10,risk:7},{t:"Fico ansioso por semanas",pts:20,risk:15},{t:"Ansiedade constante ao longo do ano",pts:30,risk:22}]},{id:20,cat:"😤 Estresse",q:"Você tem conflitos frequentes com amigos, família ou no relacionamento?",sub:"Conflitos relacionais são fonte de estresse crônico",opts:[{t:"Relacionamentos tranquilos em geral",pts:0,risk:0},{t:"Alguns conflitos, mas resolvo",pts:8,risk:5},{t:"Conflitos frequentes me afetam bastante",pts:20,risk:13},{t:"Ambiente muito difícil no dia a dia",pts:30,risk:22}]},{id:7,cat:"⚖️ Peso",q:"Como está seu peso corporal?",sub:"Obesidade é o principal fator de HAS em adolescentes",opts:[{t:"Peso adequado",pts:0,risk:0},{t:"Levemente acima do ideal",pts:10,risk:8},{t:"Sobrepeso (médico comentou)",pts:22,risk:18},{t:"Obesidade diagnosticada",pts:35,risk:30}]},{id:21,cat:"⚖️ Peso",q:"Você já deixou de participar de atividades físicas por causa do seu peso?",sub:"Evitar movimento por autoestima cria ciclo negativo",opts:[{t:"Não, participo normalmente",pts:0,risk:0},{t:"Às vezes me sinto desconfortável mas vou",pts:8,risk:4},{t:"Frequentemente evito por causa disso",pts:20,risk:14},{t:"Sempre evito por causa do peso",pts:30,risk:22}]},{id:8,cat:"🧬 Família",q:"Alguém na sua família tem hipertensão?",sub:"Pai, mãe, avós, tios",opts:[{t:"Ninguém que eu saiba",pts:0,risk:0},{t:"Avós ou tios distantes",pts:10,risk:8},{t:"Pai ou mãe tem hipertensão",pts:20,risk:15},{t:"Pai E mãe têm hipertensão",pts:30,risk:25}]},{id:25,cat:"🧬 Família",q:"Você conhece o histórico de saúde dos seus avós?",sub:"Conhecer a história familiar é poder agir preventivamente",opts:[{t:"Sim, sei bem o histórico deles",pts:0,risk:0},{t:"Sei algumas coisas",pts:5,risk:3},{t:"Sei muito pouco",pts:12,risk:7},{t:"Não sei nada sobre isso",pts:18,risk:12}]},{id:9,cat:"🥤 Bebidas",q:"Frequência de energéticos ou refrigerantes?",sub:"Cafeína e açúcar em excesso elevam a pressão",opts:[{t:"Nunca ou raramente",pts:0,risk:0},{t:"Finais de semana",pts:8,risk:5},{t:"Várias vezes por semana",pts:18,risk:12},{t:"Todo dia",pts:28,risk:18}]},{id:22,cat:"🥤 Bebidas",q:"Com que frequência você toma energéticos (Monster, Red Bull)?",sub:"Cafeína em excesso eleva PA e frequência cardíaca",opts:[{t:"Nunca tomei",pts:0,risk:0},{t:"Raramente, em ocasiões especiais",pts:6,risk:3},{t:"Às vezes — antes de provas ou jogos",pts:18,risk:12},{t:"Regularmente, várias vezes por semana",pts:30,risk:22}]},{id:23,cat:"🥤 Bebidas",q:"Quanto refrigerante você consome por semana?",sub:"Açúcar + sódio do refrigerante = risco duplo",opts:[{t:"Quase nunca bebo",pts:0,risk:0},{t:"Só no final de semana",pts:8,risk:4},{t:"A maioria dos dias",pts:18,risk:12},{t:"Todo dia, como bebida principal",pts:28,risk:20}]},{id:10,cat:"🩺 Saúde",q:"Você já mediu sua pressão arterial?",sub:"75% dos adolescentes hipertensos não sabem",opts:[{t:"Sim, regularmente — normal",pts:0,risk:0},{t:"Medi uma vez, estava normal",pts:5,risk:3},{t:"Nunca medi na vida",pts:15,risk:10},{t:"Sim, e já tive valores altos",pts:35,risk:30}]},{id:24,cat:"🩺 Saúde",q:"Você faz acompanhamento médico pelo menos 1x por ano?",sub:"Check-up periódico detecta pressão alta silenciosa",opts:[{t:"Sim, vou ao médico todo ano",pts:0,risk:0},{t:"Só quando estou doente",pts:10,risk:6},{t:"Fui ao médico uma vez, faz tempo",pts:18,risk:12},{t:"Nunca fui com regularidade",pts:28,risk:20}]},{id:26,cat:"🍔 Alimentação",q:"Depois da escola, qual lanche aparece mais na sua rotina?",sub:"O lanche da tarde pode virar hábito de risco ou proteção",opts:[{t:"Fruta, iogurte ou comida de verdade",pts:0,risk:0},{t:"Pão ou lanche simples",pts:7,risk:4},{t:"Biscoito recheado ou salgadinho",pts:18,risk:12},{t:"Fast food ou fritura quase sempre",pts:28,risk:20}]},{id:27,cat:"🍔 Alimentação",q:"Quantas vezes por semana você come comida de fast food?",sub:"Hambúrguer, batata frita, pizza, nuggets e similares",opts:[{t:"Quase nunca",pts:0,risk:0},{t:"1 vez por semana",pts:8,risk:5},{t:"2–3 vezes por semana",pts:18,risk:13},{t:"4 vezes ou mais",pts:30,risk:22}]},{id:28,cat:"🧂 Sal",q:"Você costuma usar temperos prontos em casa?",sub:"Caldo em cubo, sachês e molhos prontos podem ter muito sódio",opts:[{t:"Quase nunca usamos",pts:0,risk:0},{t:"Às vezes",pts:8,risk:5},{t:"Na maioria das refeições",pts:18,risk:13},{t:"Sempre, em tudo",pts:28,risk:20}]},{id:29,cat:"🧂 Sal",q:"Você lê no rótulo se o alimento tem muito sódio?",sub:"Olhar o rótulo ajuda a escolher melhor",opts:[{t:"Sim, olho com frequência",pts:0,risk:0},{t:"Às vezes olho",pts:6,risk:3},{t:"Quase nunca olho",pts:14,risk:9},{t:"Nem sei onde ver isso",pts:22,risk:15}]},{id:30,cat:"🏃 Exercício",q:"No fim de semana, você costuma se movimentar?",sub:"Vale caminhada, dança, bike, futebol, vôlei ou qualquer esporte",opts:[{t:"Sim, quase sempre",pts:0,risk:0},{t:"Às vezes",pts:7,risk:4},{t:"Raramente",pts:16,risk:11},{t:"Fico parado quase o tempo todo",pts:25,risk:18}]},{id:31,cat:"🏃 Exercício",q:"Como você vai para a escola ou lugares próximos?",sub:"Pequenos deslocamentos também contam como movimento",opts:[{t:"Vou a pé ou de bicicleta quando dá",pts:0,risk:0},{t:"Misturo caminhada e transporte",pts:6,risk:3},{t:"Quase sempre vou sentado em transporte",pts:14,risk:9},{t:"Evito andar até distâncias curtas",pts:24,risk:17}]},{id:32,cat:"😴 Sono",q:"Seu horário de dormir muda muito entre semana e fim de semana?",sub:"Rotina irregular bagunça sono e estresse",opts:[{t:"Quase não muda",pts:0,risk:0},{t:"Muda 1–2 horas",pts:6,risk:4},{t:"Muda 3–4 horas",pts:16,risk:11},{t:"Viro a noite com frequência",pts:28,risk:21}]},{id:33,cat:"😴 Sono",q:"Você toma cafeína à noite?",sub:"Café, energético, refrigerante cola ou pré-treino",opts:[{t:"Não tomo à noite",pts:0,risk:0},{t:"Raramente",pts:6,risk:3},{t:"Algumas noites por semana",pts:16,risk:11},{t:"Quase toda noite",pts:26,risk:18}]},{id:34,cat:"📱 Tela",q:"Você faz pausas quando passa muito tempo sentado?",sub:"Levantar por poucos minutos já ajuda a quebrar o sedentarismo",opts:[{t:"Sim, levanto bastante",pts:0,risk:0},{t:"Às vezes lembro",pts:7,risk:4},{t:"Quase nunca lembro",pts:16,risk:11},{t:"Fico horas sem levantar",pts:26,risk:18}]},{id:35,cat:"📱 Tela",q:"Durante refeições, você costuma comer olhando tela?",sub:"Comer distraído pode aumentar quantidade e escolhas ruins",opts:[{t:"Quase nunca",pts:0,risk:0},{t:"Às vezes",pts:6,risk:3},{t:"Na maioria das refeições",pts:15,risk:10},{t:"Sempre como com tela",pts:24,risk:16}]},{id:36,cat:"😤 Estresse",q:"Quando você fica estressado, como costuma lidar?",sub:"Estratégias de alívio influenciam coração e pressão",opts:[{t:"Converso, respiro ou faço algo saudável",pts:0,risk:0},{t:"Ouço música ou tento descansar",pts:5,risk:3},{t:"Desconto em comida/tela",pts:16,risk:11},{t:"Guardo tudo e fico muito ansioso",pts:26,risk:19}]},{id:37,cat:"😤 Estresse",q:"Você sente pressão para dar conta de tudo?",sub:"Escola, futuro, família, aparência e redes sociais",opts:[{t:"Raramente",pts:0,risk:0},{t:"Às vezes",pts:7,risk:4},{t:"Frequentemente",pts:18,risk:13},{t:"Quase todos os dias",pts:28,risk:21}]},{id:38,cat:"⚖️ Peso",q:"Você percebe ganho de peso nos últimos meses?",sub:"Mudanças rápidas podem indicar rotina desregulada",opts:[{t:"Não, está estável",pts:0,risk:0},{t:"Pouco, sem grande mudança",pts:6,risk:4},{t:"Sim, ganhei um pouco",pts:16,risk:11},{t:"Ganhei bastante peso",pts:28,risk:20}]},{id:39,cat:"⚖️ Peso",q:"Como você se sente com fôlego em escadas ou jogos?",sub:"Fôlego baixo pode sinalizar sedentarismo e peso em excesso",opts:[{t:"Subo/jogo bem",pts:0,risk:0},{t:"Canso um pouco",pts:7,risk:4},{t:"Canso rápido",pts:17,risk:12},{t:"Evito porque fico sem ar",pts:28,risk:21}]},{id:40,cat:"🧬 Família",q:"Alguém da sua família teve AVC ou infarto cedo?",sub:"Homens antes de 55 anos ou mulheres antes de 65 anos",opts:[{t:"Não que eu saiba",pts:0,risk:0},{t:"Parente distante",pts:8,risk:5},{t:"Avô/avó ou tio/tia",pts:18,risk:13},{t:"Pai, mãe ou irmão/irmã",pts:30,risk:24}]},{id:41,cat:"🧬 Família",q:"Na sua casa, as pessoas falam sobre pressão alta e saúde?",sub:"Conversar ajuda a descobrir riscos escondidos",opts:[{t:"Sim, falamos e acompanhamos",pts:0,risk:0},{t:"Falamos às vezes",pts:5,risk:3},{t:"Quase nunca falamos",pts:12,risk:8},{t:"Ninguém sabe ou evita o assunto",pts:20,risk:14}]},{id:42,cat:"🥤 Bebidas",q:"O que você costuma beber nas refeições?",sub:"Trocar bebida açucarada por água faz diferença",opts:[{t:"Água na maioria das vezes",pts:0,risk:0},{t:"Suco natural às vezes",pts:6,risk:3},{t:"Refrigerante ou suco de caixinha",pts:18,risk:12},{t:"Bebida doce quase sempre",pts:28,risk:20}]},{id:43,cat:"🥤 Bebidas",q:"Você usa pré-treino ou estimulante para estudar/treinar?",sub:"Estimulantes podem subir pressão e batimentos",opts:[{t:"Nunca uso",pts:0,risk:0},{t:"Usei uma ou duas vezes",pts:8,risk:5},{t:"Uso em semanas puxadas",pts:20,risk:14},{t:"Uso com frequência",pts:32,risk:24}]},{id:44,cat:"🩺 Saúde",q:"Se você medisse pressão alta uma vez, o que faria?",sub:"A atitude certa evita susto e atraso",opts:[{t:"Repetiria e procuraria orientação",pts:0,risk:0},{t:"Avisaria alguém, mas sem pressa",pts:6,risk:4},{t:"Ignoraria se eu estivesse bem",pts:18,risk:13},{t:"Tomaria remédio de outra pessoa",pts:32,risk:24}]},{id:45,cat:"🩺 Saúde",q:"Você sabe onde medir pressão perto de casa?",sub:"UBS, farmácia e ações de saúde podem ajudar",opts:[{t:"Sim, sei exatamente onde",pts:0,risk:0},{t:"Tenho uma ideia",pts:5,risk:3},{t:"Não sei direito",pts:14,risk:9},{t:"Nunca pensei nisso",pts:22,risk:15}]}];function lf(t){const e=[...t];for(let n=e.length-1;n>0;n--){const i=Math.floor(Math.random()*(n+1));[e[n],e[i]]=[e[i],e[n]]}return e}function kT(){const t={};oa.forEach(i=>{t[i.cat]||(t[i.cat]=[]),t[i.cat].push(i)});const e=Object.keys(t),n=[];return e.forEach(i=>{const r=lf(t[i]);n.push(r[0])}),lf(n).slice(0,10)}const zm=[{min:0,max:15,title:"HERÓI CARDIOVASCULAR",emoji:"🦸",color:c.green,rank:"S",rankColor:"#ffd700",desc:"Seus hábitos são um escudo pro seu coração!",tip:"Monitore a pressão 1x/ano. Você é o exemplo!"},{min:16,max:30,title:"GUARDIÃO DA PRESSÃO",emoji:"⚔️",color:c.teal,rank:"A",rankColor:c.teal,desc:"Você está bem, mas alguns hábitos podem melhorar.",tip:"Foco nos pontos que pesaram mais. Pequenas mudanças = grande diferença."},{min:31,max:50,title:"GUERREIRO EM RISCO",emoji:"⚠️",color:c.yellow,rank:"B",rankColor:c.yellow,desc:"Zona de atenção. Seus hábitos constroem risco silencioso.",tip:"Meça sua pressão esta semana. Mude o que marcou mais pontos."},{min:51,max:70,title:"PRESSÃO NO LIMITE",emoji:"🔴",color:c.orange,rank:"C",rankColor:c.orange,desc:"Múltiplos fatores de risco se acumulando.",tip:"Procure um médico para medir sua pressão. Ação agora!"},{min:71,max:100,title:"ZONA DE PERIGO",emoji:"💀",color:c.red,rank:"D",rankColor:c.red,desc:"Combinação de alto risco. Atenção urgente.",tip:"Marque consulta médica esta semana."}],OT=[{name:"Pedro_RS",score:95,risk:8,avatar:"🦸"},{name:"Ana_Fit",score:92,risk:10,avatar:"💪"},{name:"Gabs2k",score:88,risk:14,avatar:"🎮"},{name:"Ju_Saúde",score:85,risk:17,avatar:"🌟"},{name:"Breno_SP",score:80,risk:22,avatar:"🏋️"},{name:"Carol_RJ",score:74,risk:28,avatar:"🎯"},{name:"Leo_MG",score:68,risk:34,avatar:"🔥"},{name:"Malu_BA",score:62,risk:40,avatar:"⚡"}];function mp(t){return zm.find(e=>t>=e.min&&t<=e.max)||zm[0]}function zT(t,e){const n=t.reduce((r,o)=>r+((o==null?void 0:o.risk)||0),0),i=(e||oa).reduce((r,o)=>r+Math.max(...o.opts.map(s=>s.risk)),0);return Math.min(100,Math.round(n/i*100))}function BT(t,e){const n=t.reduce((r,o)=>r+((o==null?void 0:o.pts)||0),0),i=(e||oa).reduce((r,o)=>r+Math.max(...o.opts.map(s=>s.pts)),0);return Math.max(0,Math.round(100-n/i*100))}const gp=[{id:"hypertension",label:"Hipertensão arterial",icon:"💉",weight:15},{id:"diabetes",label:"Diabetes mellitus",icon:"🩸",weight:12},{id:"dyslipidemia",label:"Colesterol alto",icon:"🫀",weight:10},{id:"smoking",label:"Fumante / ex-fumante",icon:"🚬",weight:14},{id:"obesity",label:"Obesidade",icon:"⚖️",weight:10},{id:"sedentary",label:"Sedentarismo",icon:"🛋️",weight:8},{id:"heartAttack",label:"Infarto do miocárdio",icon:"💔",weight:20},{id:"stroke",label:"AVC / derrame",icon:"🧠",weight:18},{id:"heartFailure",label:"Insuf. cardíaca",icon:"🫁",weight:15},{id:"earlyCAD",label:"Doença cardíaca < 55a",icon:"⚡",weight:22},{id:"alcoholism",label:"Álcool excessivo",icon:"🍺",weight:8},{id:"kidneyDisease",label:"Doença renal",icon:"🫘",weight:10}],Ri=[{id:"father",label:"Pai",icon:"👨",gw:1.4,side:"direto"},{id:"mother",label:"Mãe",icon:"👩",gw:1.4,side:"direto"},{id:"grandpa",label:"Avô",icon:"👴",gw:.8,side:"paterno"},{id:"grandma",label:"Avó",icon:"👵",gw:.8,side:"materno"},{id:"brother",label:"Irmão",icon:"👦",gw:1.2,side:"direto"},{id:"sister",label:"Irmã",icon:"👧",gw:1.2,side:"direto"}];function hc(t,e){if(!t||!t.length)return{level:"baixo",color:c.green,label:"Baixo",score:0};const n=t.reduce((o,s)=>{const a=gp.find(l=>l.id===s);return o+(a?a.weight:0)},0),i=e>=60?1.3:e>=45?1.1:1,r=Math.min(100,Math.round(n*i));return r>=60?{level:"muito_alto",color:c.red,label:"Muito Alto",score:r}:r>=40?{level:"alto",color:c.orange,label:"Alto",score:r}:r>=20?{level:"moderado",color:c.yellow,label:"Moderado",score:r}:{level:"baixo",color:c.green,label:"Baixo",score:r}}function Vx(t){let e=0,n=0;return t.forEach(i=>{const r=Ri.find(s=>s.id===i.id);if(!r||!i.factors||!i.factors.length)return;const{score:o}=hc(i.factors,i.age||50);e+=o*r.gw,n+=100*r.gw}),n?Math.min(100,Math.round(e/n*100)):0}function cf(t,e=0){const n=t.length,i=t.filter(r=>r.factors&&r.factors.length>0).length;return Math.min(60,n*10)+Math.min(40,i*8)+Math.min(40,e*10)}const li=[{id:1,type:"open",icon:"🏃",category:"Exercício",categoryColor:c.green,question:"Como você evitaria pressão alta através da atividade física?",subtitle:"Descreva o que faria no dia a dia para se mover mais.",hint:"Pense em frequência, tipo de exercício e quanto tempo...",keywords:["exercício","exercício físico","atividade física","caminhar","caminhada","correr","corrida","esporte","academia","nadar","natação","dançar","dança","pedalar","bicicleta","ginástica","30 minutos","150 minutos","aeróbico","treinar","treino","musculação","futebol","vôlei","basquete","handebol","tênis","yoga","pilates","movimento"],minKeywords:1,points:25,bonusKeywords:["150 minutos","aeróbico","30 minutos","5 dias","atividade física","exercício físico"],bonusPoints:10,tip:"💡 A OMS recomenda 150 min/semana de atividade aeróbica. Isso equivale a 30 min por dia, 5 dias na semana!",perfect:"🏆 Resposta clínica! Exatamente o que os guidelines recomendam."},{id:2,type:"open",icon:"🥗",category:"Alimentação",categoryColor:c.yellow,question:"Que mudanças na alimentação ajudam a prevenir hipertensão?",subtitle:"O que você cortaria ou adicionaria no prato?",hint:"Pense em sal, frutas, vegetais, ultraprocessados...",keywords:["sal","sódio","fruta","frutas","vegetal","vegetais","verdura","verduras","dieta","alimentação","saudável","ultraprocessado","ultraprocessados","processado","refrigerante","açúcar","potássio","banana","feijão","grão","integral","fibra","fibras","menos sal","pouco sal","sem sal","tempero natural","DASH","mediterrânea","legumes","proteína","peixe","ômega"],minKeywords:1,points:25,bonusKeywords:["sódio","potássio","DASH","ultraprocessado","menos sal","sem sal","sódio"],bonusPoints:10,tip:"💡 A dieta DASH (Dietary Approaches to Stop Hypertension) reduz a PA em até 11 mmHg. Rica em frutas, vegetais e pobre em sódio.",perfect:"🏆 Você mencionou os pilares da dieta anti-hipertensiva!"},{id:3,type:"open",icon:"😴",category:"Sono & Estresse",categoryColor:c.teal,question:"Como o sono e o controle do estresse protegem seu coração?",subtitle:"O que você faria para dormir melhor e se estressar menos?",hint:"Pense em rotina, tempo de tela, técnicas de relaxamento...",keywords:["dormir","sono","descanso","horas de sono","8 horas","relaxar","relaxamento","meditação","meditar","respiração","ansiedade","estresse","stress","desligar","celular","tela","rotina","hora de dormir","descansar","calma","yoga","mindfulness","conversar","psicólogo","terapia","natureza","lazer","hobby","música","pausas","descompressão"],minKeywords:1,points:25,bonusKeywords:["8 horas","meditação","mindfulness","estresse","ansiedade","respiração","rotina"],bonusPoints:10,tip:"💡 Cada hora de sono a menos aumenta a PA sistólica em ~2 mmHg. Dormir 8h reduz o risco cardiovascular em 34%.",perfect:"🏆 Perfeito! Sono e gestão do estresse são pilares da saúde cardiovascular."},{id:4,type:"open",icon:"🚭",category:"Hábitos Tóxicos",categoryColor:c.orange,question:"Quais substâncias ou hábitos você evitaria para proteger sua pressão?",subtitle:"O que faz mal ao coração e às artérias?",hint:"Pense em cigarro, álcool, energéticos, drogas...",keywords:["cigarro","fumar","fumo","tabaco","álcool","bebida","beber","energético","energéticos","cafeína","droga","drogas","substância","vício","cocaína","anfetamina","corticoide","anabolizante","sal","sódio","gordura","trans","açúcar","refrigerante","tóxico","prejudicial","fazer mal","evitar","parar de fumar","não fumar","não beber"],minKeywords:1,points:25,bonusKeywords:["tabaco","cigarro","álcool","energético","anabolizante","não fumar","parar de fumar"],bonusPoints:10,tip:"💡 Fumar aumenta imediatamente a PA em 10–20 mmHg. Cada cigarro = artérias contraídas por 30 minutos.",perfect:"🏆 Você conhece os vilões cardiovasculares!"},{id:5,type:"open",icon:"👥",category:"Aliados",categoryColor:c.purple,question:"Quem são seus ALIADOS nessa batalha contra a hipertensão?",subtitle:"Cite pessoas, profissionais e recursos que podem te ajudar.",hint:"Pense em pessoas ao redor, profissionais de saúde, ambientes...",keywords:["médico","cardiologista","pediatra","enfermeiro","enfermeira","nutricionista","psicólogo","professor","educador físico","personal","família","pais","mãe","pai","amigos","amigo","equipe","escola","posto de saúde","UBS","SUS","academia","time","parceiro","parceira","apoio","parceria","rede","comunidade","app","tecnologia","PressãoCheck","farmacêutico"],minKeywords:1,points:30,bonusKeywords:["médico","cardiologista","nutricionista","educador físico","família","psicólogo","UBS","SUS"],bonusPoints:15,tip:"💡 Aliados-chave: médico/pediatra (triagem), nutricionista (dieta), educador físico (exercício), família (ambiente saudável) e você mesmo!",perfect:"🏆 Excelente! Saúde é trabalho de equipe."},{id:6,type:"open",icon:"📊",category:"Monitoramento",categoryColor:c.amber,question:"Como você monitoraria sua pressão e saberia se está em risco?",subtitle:"Quais ferramentas ou atitudes usaria para se monitorar?",hint:"Pense em medição regular, sinais de alerta, check-up...",keywords:["medir","medição","medir pressão","esfigmomanômetro","aparelho","MRPA","monitorar","acompanhar","check-up","consulta","médico","exame","sangue","colesterol","glicemia","diagnóstico","sinais","sintoma","dor de cabeça","tontura","visão","borrada","app","aplicativo","tecnologia","wearable","smartwatch","regularmente","anual","semestral","frequente","histórico","registro","anotar"],minKeywords:1,points:30,bonusKeywords:["MRPA","esfigmomanômetro","medir pressão","check-up","monitorar","regularmente","app"],bonusPoints:15,tip:"💡 O MRPA (Monitorização Residencial) é o padrão-ouro para adolescentes: 3 medições manhã e noite por 5 dias.",perfect:"🏆 Você domina o monitoramento cardiovascular!"},{id:7,type:"open",icon:"🧠",category:"Educação",categoryColor:c.navy,question:"Como você ensinaria outras pessoas sobre hipertensão?",subtitle:"Como espalharia essa informação? O que contaria?",hint:"Pense em redes sociais, conversas, escola, família...",keywords:["redes sociais","instagram","tiktok","youtube","compartilhar","postar","falar","conversar","ensinar","explicar","escola","aula","família","amigos","palestra","vídeo","conteúdo","educação","informar","conscientizar","campanha","post","história","story","viral","prevenção","consciência","alertar","divulgar","blog","podcast"],minKeywords:1,points:20,bonusKeywords:["instagram","tiktok","redes sociais","escola","conscientizar","campanha","prevenção"],bonusPoints:10,tip:"💡 Conteúdo educativo nas redes sociais é uma das formas mais eficazes de prevenção em saúde para adolescentes!",perfect:"🏆 Agente de saúde em ação!"}],qr=[{id:"medic",name:"Dr. Coração",icon:"👨‍⚕️",color:c.teal,power:"Reduz risco herdado em 20%",unlockWords:["médico","cardiologista","pediatra","clínico"],desc:"O médico é a âncora. Ele diagnostica, trata e acompanha."},{id:"nutri",name:"Nutricionista",icon:"🥗",color:c.green,power:"Bônus +15 pts na alimentação",unlockWords:["nutricionista","dieta","alimentação","DASH","nutrição"],desc:"A dieta certa é remédio. O nutricionista é seu aliado alimentar."},{id:"prof",name:"Prof. Educação Física",icon:"🏋️",color:c.orange,power:"Bônus +15 pts no exercício",unlockWords:["educador físico","personal","professor","academia","treino","esporte"],desc:"Movimento é medicina. Prescrição de exercício é clínica."},{id:"psico",name:"Psicólogo",icon:"🧠",color:c.purple,power:"Reduz pontuação de estresse",unlockWords:["psicólogo","terapia","saúde mental","ansiedade","mindfulness","meditação"],desc:"Estresse crônico mata silenciosamente. Cuidado mental = cuidado cardiovascular."},{id:"family",name:"Família Saudável",icon:"👨‍👩‍👧",color:c.amber,power:"Bônus +20 pts no total",unlockWords:["família","pais","mãe","pai","apoio","casa","lar"],desc:"Ambiente familiar saudável é o maior protetor cardiovascular."},{id:"school",name:"Escola Aliada",icon:"🏫",color:c.navy,power:"Multiplica pontos ×1.5",unlockWords:["escola","professor","aula","educação","UBS","posto","comunidade"],desc:"A escola como espaço terapêutico: onde prevenção escala."}];function HT(t,e){const n=t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""),i=[];return e.forEach(r=>{const o=r.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");n.includes(o)&&i.push(r)}),i}function VT(t){const e=[];return qr.forEach(n=>{HT(t,n.unlockWords).length>0&&e.push(n.id)}),e}function tt({children:t,onClick:e,color:n=c.teal,outline:i,disabled:r,style:o={},size:s="md"}){const a=s==="sm"?"6px 12px":s==="lg"?"16px 24px":"10px 18px",l=s==="sm"?12:s==="lg"?17:14,d=f=>{if(r)return;Je.click();const m=f.currentTarget,p=document.createElement("span"),g=m.getBoundingClientRect(),v=Math.max(g.width,g.height)*2;p.style.cssText=`position:absolute;width:${v}px;height:${v}px;border-radius:50%;background:${i?n+"55":"#ffffff44"};left:${f.clientX-g.left-v/2}px;top:${f.clientY-g.top-v/2}px;animation:ripple .55s ease forwards;pointer-events:none;z-index:0`,m.appendChild(p),setTimeout(()=>p.remove(),560),e&&e(f)};return u.jsx("button",{onClick:d,disabled:r,style:{padding:a,fontSize:l,fontWeight:800,letterSpacing:.5,background:i?"transparent":n,color:i?n:"#000",border:`2px solid ${n}`,borderRadius:11,opacity:r?.45:1,boxShadow:i?"none":`0 0 16px ${n}44`,position:"relative",overflow:"hidden",...o},onMouseEnter:f=>{r||(f.currentTarget.style.transform="scale(1.04)",f.currentTarget.style.boxShadow=`0 0 28px ${n}77`)},onMouseLeave:f=>{f.currentTarget.style.transform="scale(1)",f.currentTarget.style.boxShadow=i?"none":`0 0 16px ${n}44`},children:t})}function gn({label:t,color:e}){return u.jsx("span",{style:{background:`${e}22`,color:e,border:`1px solid ${e}55`,borderRadius:20,padding:"2px 10px",fontSize:11,fontWeight:800,letterSpacing:1.5,textTransform:"uppercase"},children:t})}function sa({color:t,label:e}){return u.jsx("div",{style:{background:`${t}22`,border:`2px solid ${t}`,borderRadius:8,padding:"3px 10px",color:t,fontSize:12,fontWeight:900,boxShadow:`0 0 10px ${t}44`,whiteSpace:"nowrap"},children:e})}function mi({value:t,max:e=100,color:n,h:i=6}){const r=Math.min(100,t/e*100);return u.jsxs("div",{style:{width:"100%",height:i,background:c.border,borderRadius:99,overflow:"hidden",position:"relative",boxShadow:`inset 0 0 0 1px ${n}22`},children:[u.jsx("div",{style:{width:`${r}%`,height:"100%",background:`linear-gradient(90deg,${n}99,${n},#fff,${n})`,backgroundSize:"220% 100%",borderRadius:99,transition:"width .7s cubic-bezier(.4,0,.2,1)",boxShadow:`0 0 14px ${n}cc`,animation:"shimmer 1.5s linear infinite"}}),r>0&&u.jsx("div",{style:{position:"absolute",left:`calc(${r}% - 7px)`,top:"50%",width:14,height:14,borderRadius:"50%",background:n,transform:"translateY(-50%)",boxShadow:`0 0 18px ${n}`,animation:"auraPulse 1.2s ease infinite"}})]})}function jT({on:t,onToggle:e}){return u.jsx("button",{onClick:e,title:t?"Desligar som":"Ligar som",style:{position:"fixed",right:14,bottom:14,zIndex:500,display:"flex",alignItems:"center",justifyContent:"center",width:44,height:44,borderRadius:12,background:t?`${c.teal}22`:c.surface,border:`1px solid ${t?c.teal:c.borderHi}`,color:t?c.teal:c.gray,boxShadow:t?`0 0 20px ${c.teal}44`:"none",fontSize:19},children:t?"🔊":"🔇"})}function GT({color:t,label:e}){return u.jsxs("div",{"aria-hidden":"true",style:{position:"fixed",inset:0,zIndex:0,pointerEvents:"none",overflow:"hidden"},children:[u.jsx("div",{style:{position:"absolute",left:"50%",top:70,width:360,height:360,borderRadius:"50%",background:`radial-gradient(circle,${t}26 0%,${t}10 42%,transparent 70%)`,filter:"blur(4px)",transform:"translateX(-50%)",animation:"auraPulse 3s ease infinite"}}),u.jsx("div",{style:{position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,transparent,${t},transparent)`,animation:"beatLine 2.8s linear infinite",opacity:.7}}),u.jsx("div",{style:{position:"absolute",left:14,top:86,color:`${t}55`,fontFamily:"Impact,sans-serif",fontSize:10,letterSpacing:3,textTransform:"uppercase",writingMode:"vertical-rl"},children:e})]})}function aa({icon:t,title:e,body:n,color:i,children:r,mod:o}){return u.jsxs("div",{style:{background:`linear-gradient(135deg,${i}16,${c.teal}0f)`,border:`1px solid ${i}55`,borderRadius:18,padding:20,textAlign:"center",position:"relative",overflow:"hidden",animation:"unlockGlow .55s cubic-bezier(.34,1.56,.64,1)"},children:[u.jsx("div",{style:{position:"absolute",inset:0,background:`linear-gradient(90deg,transparent,${i}22,transparent)`,animation:"neonSweep 1.6s ease .2s both"}}),u.jsxs("div",{style:{position:"relative"},children:[u.jsx("div",{style:{display:"flex",justifyContent:"center",marginBottom:10,animation:"float 2s ease infinite"},children:o?u.jsx(On,{mod:o,size:96,color:i}):u.jsx("div",{style:{fontSize:40},children:t})}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:16,letterSpacing:4,color:i,marginBottom:6},children:e}),u.jsx("p",{style:{color:c.grayLt,fontSize:14,lineHeight:1.6,margin:"0 0 14px"},children:n}),r]})]})}function gi({target:t,suffix:e="",duration:n=1200}){const[i,r]=he.useState(0);return he.useEffect(()=>{let o=null;const s=a=>{o||(o=a);const l=Math.min((a-o)/n,1);r(Math.round((1-Math.pow(1-l,3))*t)),l<1&&requestAnimationFrame(s)};requestAnimationFrame(s)},[t]),u.jsxs(u.Fragment,{children:[i,e]})}function WT({module:t,score:e,onBack:n}){const i={1:c.red,2:c.amber,3:c.green,4:c.red,5:c.orange,6:c.teal,quiz:c.purple},r={1:"❤️",2:"🧬",3:"🛡️",4:"🔍",5:"⚠️",6:"🏥",quiz:"🎯"},o={1:"Pressão Quest",2:"Missão Família",3:"Batalha da Prevenção",4:"Caçador de Sintomas",5:"Consequências",6:"Como Ajudar",quiz:"Quiz Final"},s=i[t]||c.white,a=Hx[t]?Number(t):null;return u.jsxs("div",{style:{position:"sticky",top:0,zIndex:200,background:`${c.bg}ee`,backdropFilter:"blur(20px)",borderBottom:`1px solid ${c.border}`,padding:"11px 14px",display:"flex",alignItems:"center",gap:10},children:[n&&u.jsx("button",{onClick:n,style:{background:"transparent",border:`1px solid ${c.border}`,borderRadius:8,padding:"4px 10px",color:c.gray,fontSize:12},children:"←"}),a?u.jsx(On,{mod:a,size:28,color:s,style:{borderRadius:8,flexShrink:0}}):u.jsx("span",{style:{fontSize:18},children:r[t]}),u.jsx("span",{style:{fontFamily:"Impact,sans-serif",fontSize:16,letterSpacing:3,background:`linear-gradient(135deg,${s},${s}aa)`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"},children:o[t]}),u.jsxs("span",{style:{marginLeft:"auto",color:c.yellow,fontWeight:800,fontSize:14},children:["⭐ ",e]})]})}function qT({moduleColor:t}){const e=he.useRef(null),n=he.useRef(null);return he.useEffect(()=>{const i=e.current;if(!i)return;const r=new _S,o=new In(60,window.innerWidth/window.innerHeight,.1,100);o.position.z=10;const s=new UT({canvas:i,alpha:!0,antialias:!1});s.setSize(window.innerWidth,window.innerHeight),s.setPixelRatio(Math.min(window.devicePixelRatio,2));const a=420,l=new Float32Array(a*3),d=new Float32Array(a*3),f=new Float32Array(a),m=new Float32Array(a),p=new Float32Array(a),g=new et(t||"#e51b3f"),v=g.clone();for(let A=0;A<a;A++)l[A*3]=(Math.random()-.5)*22,l[A*3+1]=(Math.random()-.5)*22,l[A*3+2]=-1+Math.random()*-9,f[A]=.008+Math.random()*.022,m[A]=Math.random()*Math.PI*2,p[A]=.12+Math.random()*.88,d[A*3]=g.r*p[A],d[A*3+1]=g.g*p[A],d[A*3+2]=g.b*p[A];const y=new Qn;y.setAttribute("position",new Un(l,3)),y.setAttribute("color",new Un(d,3));const x=new wx({size:.18,vertexColors:!0,transparent:!0,opacity:.75,sizeAttenuation:!0}),h=new RS(y,x);r.add(h),n.current={scene:r,camera:o,renderer:s,geo:y,mat:x,positions:l,colors:d,velY:f,phases:m,brightnesses:p,COUNT:a,currentCol:v};let _,S=0;const M=()=>{_=requestAnimationFrame(M),S++;const A=y.attributes.position.array;for(let R=0;R<a;R++)A[R*3+1]+=f[R],A[R*3]+=Math.sin(S*.012+m[R])*.003,A[R*3+1]>12&&(A[R*3+1]=-12,A[R*3]=(Math.random()-.5)*22);y.attributes.position.needsUpdate=!0,s.render(r,o)};M();const w=()=>{o.aspect=window.innerWidth/window.innerHeight,o.updateProjectionMatrix(),s.setSize(window.innerWidth,window.innerHeight)};return window.addEventListener("resize",w),()=>{cancelAnimationFrame(_),window.removeEventListener("resize",w),y.dispose(),x.dispose(),s.dispose()}},[]),he.useEffect(()=>{const i=n.current;if(!i)return;const r=new et(t||"#e51b3f"),{currentCol:o,colors:s,brightnesses:a,COUNT:l,geo:d}=i;let f,m=0;const p=()=>{o.r+=(r.r-o.r)*.045,o.g+=(r.g-o.g)*.045,o.b+=(r.b-o.b)*.045;for(let g=0;g<l;g++)s[g*3]=o.r*a[g],s[g*3+1]=o.g*a[g],s[g*3+2]=o.b*a[g];d.attributes.color.needsUpdate=!0,++m<90&&(f=requestAnimationFrame(p))};return f=requestAnimationFrame(p),()=>cancelAnimationFrame(f)},[t]),u.jsx("canvas",{ref:e,style:{position:"fixed",top:0,left:0,width:"100%",height:"100%",zIndex:0,pointerEvents:"none"}})}function $T({onStart:t,playerName:e,onDevUnlock:n}){const[i,r]=he.useState(!1),[o,s]=he.useState(""),[a,l]=he.useState(!1),d=()=>{r(!0),l(!1),s("")},f=()=>{o==="1806"?(r(!1),s(""),l(!1),n()):(l(!0),s(""))};return u.jsxs("div",{style:{position:"relative",minHeight:"100vh",animation:"fadeUp .4s ease"},children:[u.jsxs("div",{"aria-hidden":!0,style:{position:"fixed",inset:0,zIndex:0,pointerEvents:"none",overflow:"hidden"},children:[u.jsx("img",{src:Xo.cover,alt:"",style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",objectPosition:"center top",display:"block",filter:"saturate(1.05) brightness(0.72)"}}),u.jsx("div",{style:{position:"absolute",inset:0,background:`linear-gradient(180deg,${c.bg}55 0%,${c.bg}88 35%,${c.bg}cc 70%,${c.bg}f2 100%)`}}),u.jsx("div",{style:{position:"absolute",inset:0,background:`radial-gradient(ellipse at 50% 18%,${c.red}22 0%,transparent 55%)`}})]}),u.jsxs("div",{style:{position:"relative",zIndex:1,padding:"16px 16px 28px",display:"flex",flexDirection:"column",gap:16,minHeight:"100vh"},children:[u.jsx("button",{onClick:d,style:{alignSelf:"flex-end",display:"flex",alignItems:"center",gap:8,background:`${c.bg}88`,border:`1px solid ${c.teal}55`,color:c.teal,borderRadius:10,padding:"8px 12px",fontSize:12,fontWeight:900,letterSpacing:1,textTransform:"uppercase",backdropFilter:"blur(10px)"},title:"Abrir modo dev",children:"⚙️ Modo Dev"}),u.jsxs("div",{style:{flex:1,display:"flex",flexDirection:"column",justifyContent:"flex-end",alignItems:"center",gap:14,padding:"12vh 8px 24px",textAlign:"center"},children:[u.jsx("div",{style:{width:"100%",maxWidth:360,aspectRatio:"9 / 14",maxHeight:"42vh",borderRadius:20,overflow:"hidden",border:`1px solid ${c.red}44`,boxShadow:`0 0 50px ${c.red}33`,position:"relative"},children:u.jsx("img",{src:Xo.cover,alt:"Desafio Hipertensão",style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}})}),u.jsx(gn,{label:"6 Módulos · Game educativo",color:c.red}),u.jsx(tt,{onClick:t,color:c.red,size:"lg",style:{width:"100%",maxWidth:320,boxShadow:`0 0 28px ${c.red}66`},children:"INICIAR QUEST ▶"})]}),i&&u.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(0,0,0,.85)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:9999},children:u.jsxs("div",{style:{background:c.card,border:`1px solid ${c.borderHi}`,borderRadius:18,padding:28,width:280,display:"flex",flexDirection:"column",gap:14,alignItems:"center"},children:[u.jsx("div",{style:{fontSize:32},children:"🔧"}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:20,letterSpacing:3,color:c.white},children:"MODO DEV"}),u.jsx("div",{style:{color:c.gray,fontSize:13},children:"Senha de acesso"}),u.jsx("input",{autoFocus:!0,type:"password",value:o,onChange:m=>{s(m.target.value),l(!1)},onKeyDown:m=>m.key==="Enter"&&f(),placeholder:"••••",style:{width:"100%",padding:"11px 14px",background:c.surface,border:`2px solid ${a?c.red:c.borderHi}`,borderRadius:10,color:c.white,fontSize:20,textAlign:"center",outline:"none",letterSpacing:6}}),a&&u.jsx("div",{style:{color:c.red,fontSize:12},children:"Senha incorreta"}),u.jsxs("div",{style:{display:"flex",gap:10,width:"100%"},children:[u.jsx(tt,{onClick:()=>{r(!1),s(""),l(!1)},color:c.gray,style:{flex:1,fontSize:13},children:"Cancelar"}),u.jsx(tt,{onClick:f,color:c.teal,style:{flex:1,fontSize:13},children:"Entrar"})]})]})}),u.jsx("div",{style:{background:`${c.card}cc`,border:`1px solid ${c.borderHi}`,borderRadius:16,padding:18,backdropFilter:"blur(12px)"},children:u.jsxs("p",{style:{color:c.grayLt,fontSize:14,lineHeight:1.8,margin:0},children:["Um game completo sobre hipertensão em ",u.jsx("strong",{style:{color:c.white},children:"6 módulos"}),": descubra seu risco, mapeie sua família, aprenda a prevenir, identifique sintomas e muito mais!"]})}),u.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10},children:[[1,"Módulo 1","Quiz de Risco",c.red],[2,"Módulo 2","Família",c.amber],[3,"Módulo 3","Prevenção",c.green],[4,"Módulo 4","Sintomas",c.red],[5,"Módulo 5","Consequências",c.orange],[6,"Módulo 6","Como Ajudar",c.teal]].map(([m,p,g,v])=>u.jsxs("div",{style:{background:`${c.surface}dd`,border:`1px solid ${v}44`,borderRadius:14,padding:"8px 6px 10px",textAlign:"center",overflow:"hidden",boxShadow:`0 0 18px ${v}18`,backdropFilter:"blur(10px)"},children:[u.jsx(On,{mod:m,size:72,color:v,style:{margin:"0 auto 6px",borderRadius:12}}),u.jsx("div",{style:{color:v,fontWeight:800,fontSize:11},children:p}),u.jsx("div",{style:{color:c.grayDk,fontSize:10},children:g})]},p))}),u.jsxs("div",{style:{background:`${c.surface}dd`,border:`1px solid ${c.border}`,borderRadius:14,padding:14,backdropFilter:"blur(10px)"},children:[u.jsx("div",{style:{color:c.gray,fontSize:11,fontWeight:700,letterSpacing:2,marginBottom:10},children:"🏅 TOP JOGADORES"}),OT.slice(0,4).map((m,p)=>{const g=mp(m.risk);return u.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,padding:"6px 0",borderBottom:p<3?`1px solid ${c.border}`:"none"},children:[u.jsx("span",{style:{fontSize:16,width:24,textAlign:"center"},children:["🥇","🥈","🥉","#4"][p]}),u.jsx("span",{style:{fontSize:16},children:m.avatar}),u.jsx("span",{style:{flex:1,color:c.grayLt,fontSize:13,fontWeight:600},children:m.name}),u.jsx("span",{style:{color:m.score>=80?c.green:m.score>=60?c.yellow:c.red,fontFamily:"Impact,sans-serif",fontSize:16},children:m.score}),u.jsx(sa,{color:g.rankColor,label:g.rank})]},m.name)})]}),u.jsx("p",{style:{color:c.grayDk,fontSize:11,textAlign:"center"},children:"⚕️ Ferramenta educativa — não substitui diagnóstico médico"})]})]})}function XT({onJump:t,onClose:e}){const n=[{label:"M1 — Quiz de Risco",color:c.red,screens:[{name:"m1quiz",icon:"❤️",label:"Quiz"},{name:"m1result",icon:"📊",label:"Resultado M1"}]},{label:"M2 — Família",color:c.amber,screens:[{name:"m2sel",icon:"👨‍👩‍👧",label:"Seletor"},{name:"m2tree",icon:"🧬",label:"Árvore"}]},{label:"M3 — Prevenção",color:c.green,screens:[{name:"m3intro",icon:"🛡️",label:"Intro"},{name:"m3challenge",icon:"⚔️",label:"Desafio"},{name:"m3result",icon:"🏆",label:"Resultado M3"}]},{label:"M4 — Sintomas",color:c.orange,screens:[{name:"m4intro",icon:"🔍",label:"Intro"},{name:"m4game",icon:"🎯",label:"Game"},{name:"m4result",icon:"✅",label:"Resultado M4"}]},{label:"M5 — Consequências",color:c.red,screens:[{name:"m5intro",icon:"⚠️",label:"Intro"},{name:"m5game",icon:"💥",label:"Game"},{name:"m5result",icon:"📈",label:"Resultado M5"}]},{label:"M6 — Como Ajudar",color:c.teal,screens:[{name:"m6intro",icon:"🏥",label:"Intro"},{name:"m6game",icon:"🤝",label:"Game"}]},{label:"Quiz Final + Vitória",color:c.purple,screens:[{name:"quizfinalintro",icon:"📝",label:"Quiz Intro"},{name:"quizfinal",icon:"🧠",label:"Quiz"},{name:"victory",icon:"🎉",label:"Vitória"}]}];return u.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:16,animation:"fadeUp .3s ease"},children:[u.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[u.jsx("div",{style:{fontSize:28},children:"🔧"}),u.jsxs("div",{children:[u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:22,letterSpacing:3,color:c.white},children:"MODO DEV"}),u.jsx("div",{style:{color:c.grayDk,fontSize:11},children:"Acesso direto aos módulos"})]}),u.jsx("button",{onClick:e,style:{marginLeft:"auto",background:"transparent",border:`1px solid ${c.border}`,color:c.gray,borderRadius:8,padding:"4px 10px",cursor:"pointer",fontSize:12},children:"✕ Sair"})]}),n.map(({label:i,color:r,screens:o})=>u.jsxs("div",{style:{background:c.card,border:`1px solid ${r}33`,borderRadius:14,padding:12},children:[u.jsx("div",{style:{color:r,fontWeight:800,fontSize:12,letterSpacing:1,marginBottom:8},children:i}),u.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:8},children:o.map(({name:s,icon:a,label:l})=>u.jsxs("button",{onClick:()=>t(s),style:{background:c.surface,border:`1px solid ${r}55`,borderRadius:10,padding:"8px 14px",cursor:"pointer",display:"flex",alignItems:"center",gap:6,color:c.white,fontSize:13,fontWeight:600},children:[u.jsx("span",{style:{fontSize:16},children:a}),l]},s))})]},i))]})}function YT({onConfirm:t}){const[e,n]=he.useState("");return u.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",padding:"48px 16px",gap:20,animation:"fadeUp .4s ease"},children:[u.jsx("div",{style:{fontSize:60},children:"🎮"}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:26,letterSpacing:4,color:c.white,textAlign:"center"},children:"QUAL SEU NOME?"}),u.jsx("input",{type:"text",value:e,onChange:i=>n(i.target.value),placeholder:"Nickname...",maxLength:16,style:{width:"100%",maxWidth:320,padding:"13px 16px",background:c.surface,border:`2px solid ${c.borderHi}`,borderRadius:13,color:c.white,fontSize:18,textAlign:"center",outline:"none",fontFamily:"Impact,sans-serif",letterSpacing:2},onFocus:i=>i.target.style.borderColor=c.red,onBlur:i=>i.target.style.borderColor=c.borderHi,onKeyDown:i=>i.key==="Enter"&&t(e||"Anônimo")}),u.jsx(tt,{onClick:()=>t(e||"Anônimo"),color:c.red,size:"lg",style:{width:"100%",maxWidth:320},children:"ENTRAR →"}),u.jsx("button",{onClick:()=>t("Anônimo"),style:{background:"transparent",border:"none",color:c.grayDk,fontSize:13},children:"Jogar anônimo"})]})}function KT({onFinish:t}){const[e]=he.useState(()=>kT()),[n,i]=he.useState(0),[r,o]=he.useState(Array(10).fill(null)),[s,a]=he.useState(null),l={"🍔 Alimentação":c.orange,"🧂 Sal":c.yellow,"🏃 Exercício":c.green,"😴 Sono":c.teal,"📱 Tela":c.purple,"😤 Estresse":c.red,"⚖️ Peso":c.orange,"🧬 Família":c.teal,"🥤 Bebidas":c.yellow,"🩺 Saúde":c.green},d=e[n],f=l[d.cat]||c.white,m=e,p=(g,v)=>{Je.click();const y=[...r];y[n]=v,o(y),a(g),setTimeout(()=>{n<e.length-1?(i(x=>x+1),a(null)):t(y,e)},600)};return u.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:14,animation:"slideIn .35s ease"},children:[u.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[u.jsx(gn,{label:d.cat,color:f}),u.jsxs("span",{style:{color:c.gray,fontSize:13,marginLeft:"auto"},children:[n+1,"/",m.length]})]}),u.jsx(mi,{value:n,max:m.length,color:f}),u.jsxs("div",{style:{background:c.card,border:`1px solid ${f}33`,borderRadius:16,padding:18,boxShadow:`0 0 20px ${f}12`},children:[u.jsx("p",{style:{color:c.white,fontSize:17,fontWeight:800,lineHeight:1.4,margin:"0 0 8px"},children:d.q}),u.jsx("p",{style:{color:c.gray,fontSize:13,margin:0,lineHeight:1.5},children:d.sub})]}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:9},children:d.opts.map((g,v)=>{const y=s===v,x=[c.green,c.teal,c.yellow,c.red][v];return u.jsxs("button",{onClick:()=>p(v,g),style:{display:"flex",alignItems:"center",gap:12,padding:"13px 15px",background:y?`${x}22`:c.surface,border:`2px solid ${y?x:c.border}`,borderRadius:13,textAlign:"left",boxShadow:y?`0 0 18px ${x}44`:"none"},onMouseEnter:h=>{y||(h.currentTarget.style.border=`2px solid ${x}55`,h.currentTarget.style.background=`${x}0d`)},onMouseLeave:h=>{y||(h.currentTarget.style.border=`2px solid ${c.border}`,h.currentTarget.style.background=c.surface)},children:[u.jsx("div",{style:{width:30,height:30,borderRadius:8,flexShrink:0,background:y?x:`${x}22`,border:`2px solid ${x}`,display:"flex",alignItems:"center",justifyContent:"center",color:y?"#000":x,fontWeight:900,fontSize:13},children:y?"✓":String.fromCharCode(65+v)}),u.jsx("span",{style:{color:y?c.white:c.grayLt,fontWeight:y?700:500,fontSize:14,lineHeight:1.4},children:g.t}),y&&u.jsx("span",{style:{marginLeft:"auto",color:x,fontSize:11,fontWeight:700,flexShrink:0},children:g.risk===0?"✅ seguro":`⚠️ +${g.risk}%`})]},v)})})]})}function QT({answers:t,score:e,risk:n,playerName:i,onNext:r,questions:o}){const s=mp(n),[a,l]=he.useState(0);he.useEffect(()=>{Je.levelUp();const m=setTimeout(()=>l(1),800),p=setTimeout(()=>l(2),2e3);return()=>{clearTimeout(m),clearTimeout(p)}},[]);const d=o||oa.slice(0,10),f=t.map((m,p)=>({q:d[p],a:m,risk:(m==null?void 0:m.risk)||0})).filter(m=>m.q).sort((m,p)=>p.risk-m.risk).slice(0,3);return u.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:18,animation:"fadeUp .4s ease"},children:[u.jsxs("div",{style:{textAlign:"center",background:`${s.color}11`,border:`1px solid ${s.color}33`,borderRadius:20,padding:"24px 16px",boxShadow:`0 0 40px ${s.color}18`},children:[u.jsx("div",{style:{fontSize:64,marginBottom:8},children:s.emoji}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:44,color:s.rankColor,filter:`drop-shadow(0 0 12px ${s.rankColor})`,lineHeight:1},children:s.rank}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:20,color:s.color,letterSpacing:2,margin:"8px 0"},children:s.title}),u.jsx("p",{style:{color:c.grayLt,fontSize:14,lineHeight:1.6,margin:0},children:s.desc})]}),a>=1&&u.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,animation:"popIn .4s ease"},children:[u.jsxs("div",{style:{background:c.card,border:`1px solid ${c.green}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"},children:[u.jsx("div",{style:{color:c.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6},children:"PONTUAÇÃO"}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:48,color:e>=70?c.green:e>=50?c.yellow:c.red,lineHeight:1,filter:`drop-shadow(0 0 8px ${e>=70?c.green:e>=50?c.yellow:c.red})`},children:u.jsx(gi,{target:e})}),u.jsx("div",{style:{color:c.gray,fontSize:12},children:"de 100 pts"})]}),u.jsxs("div",{style:{background:c.card,border:`1px solid ${s.color}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"},children:[u.jsx("div",{style:{color:c.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6},children:"RISCO DE HAS"}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:48,color:s.color,lineHeight:1,filter:`drop-shadow(0 0 8px ${s.color})`},children:u.jsx(gi,{target:n,suffix:"%"})}),u.jsx("div",{style:{color:c.gray,fontSize:12},children:"probabilidade"})]})]}),a>=2&&u.jsxs(u.Fragment,{children:[u.jsxs("div",{style:{background:c.surface,border:`1px solid ${c.border}`,borderRadius:14,padding:16,animation:"fadeUp .4s ease"},children:[u.jsx("div",{style:{color:c.gray,fontSize:11,fontWeight:700,letterSpacing:2,marginBottom:12},children:"📊 MAIORES RISCOS"}),f.map(({q:m,a:p,risk:g})=>u.jsxs("div",{style:{marginBottom:10},children:[u.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:4},children:[u.jsx("span",{style:{color:c.grayLt,fontSize:13},children:m.cat}),u.jsxs("span",{style:{color:g>15?c.red:c.yellow,fontWeight:700,fontSize:13},children:["+",g,"%"]})]}),u.jsx(mi,{value:g,max:30,color:g>15?c.red:c.yellow})]},m.id))]}),u.jsxs("div",{style:{background:`${s.color}11`,border:`1px solid ${s.color}33`,borderRadius:14,padding:14},children:[u.jsx("div",{style:{color:s.color,fontWeight:800,fontSize:13,marginBottom:6},children:"💡 O que fazer agora:"}),u.jsx("p",{style:{color:c.grayLt,fontSize:14,margin:0,lineHeight:1.6},children:s.tip})]}),u.jsx(aa,{mod:2,icon:"🔓",title:"MÓDULO 2 DESBLOQUEADO!",body:"Agora mapeie sua família e descubra o risco genético que você carrega!",color:c.amber,children:u.jsx(tt,{onClick:r,color:c.amber,size:"lg",style:{width:"100%",color:"#000"},children:"🧬 MISSÃO FAMÍLIA →"})})]})]})}function Bm(){return Ri.map(t=>({id:t.id,factors:[],age:null,deceased:!1,visited:!1}))}function ZT({members:t,onEdit:e,onFinish:n}){const i=t.filter(s=>s.visited).length,r=t.filter(s=>s.factors&&s.factors.length>0).length,o=Math.min(60,i*10)+Math.min(40,r*8);return u.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:16,animation:"fadeUp .4s ease"},children:[u.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14},children:[u.jsx(On,{mod:2,size:72,color:c.amber}),u.jsxs("div",{children:[u.jsx(gn,{label:"Módulo 2",color:c.amber}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:22,color:c.white,letterSpacing:2,marginTop:6},children:"MISSÃO FAMÍLIA"}),u.jsx("div",{style:{color:c.gray,fontSize:13,marginTop:4},children:"Selecione um familiar para informar os fatores de saúde dele"})]})]}),i>0&&u.jsxs("div",{style:{background:`${c.amber}11`,border:`1px solid ${c.amber}44`,borderRadius:12,padding:"10px 14px",display:"flex",alignItems:"center",gap:10},children:[u.jsx("span",{style:{fontSize:22},children:"✅"}),u.jsxs("div",{style:{flex:1},children:[u.jsxs("div",{style:{color:c.white,fontWeight:800,fontSize:14},children:[i," de ",Ri.length," familiares configurados"]}),u.jsx("div",{style:{color:c.gray,fontSize:12},children:"Pontuação atual de explorador"})]}),u.jsxs("span",{style:{fontFamily:"Impact,sans-serif",fontSize:20,color:c.yellow},children:["+",o," pts"]})]}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:Ri.map(s=>{const a=t.find(f=>f.id===s.id),l=(a==null?void 0:a.factors)&&a.factors.length>0,d=l?hc(a.factors,a.age||50):null;return u.jsxs("button",{onClick:()=>e(s.id),style:{display:"flex",alignItems:"center",gap:14,padding:"14px 16px",background:a!=null&&a.visited?`${c.amber}11`:c.surface,border:`2px solid ${a!=null&&a.visited?c.amber+"55":c.border}`,borderRadius:14,textAlign:"left",boxShadow:a!=null&&a.visited?`0 0 12px ${c.amber}22`:"none"},children:[u.jsx("span",{style:{fontSize:32,flexShrink:0},children:s.icon}),u.jsxs("div",{style:{flex:1,minWidth:0},children:[u.jsx("div",{style:{fontWeight:800,fontSize:16,color:c.white},children:s.label}),u.jsx("div",{style:{fontSize:12,color:c.gray,marginTop:2},children:l?u.jsxs("span",{style:{color:d.color},children:[d.label," risco · ",a.factors.length," fator",a.factors.length>1?"es":""]}):a!=null&&a.visited?"Sem fatores registrados":"Toque para configurar"})]}),l&&u.jsx(sa,{color:d.color,label:d.score+"%"}),u.jsx("span",{style:{color:c.amber,fontSize:20,flexShrink:0},children:a!=null&&a.visited?"✏️":"›"})]},s.id)})}),u.jsx(tt,{onClick:n,disabled:i===0,color:c.amber,size:"lg",style:{width:"100%",color:"#000"},children:"🏁 FINALIZAR MÓDULO 2"})]})}function JT({member:t,memberDef:e,onSave:n,onBack:i}){const[r,o]=he.useState(t.factors||[]),[s,a]=he.useState(t.age||""),[l,d]=he.useState(t.deceased||!1),f=g=>o(v=>v.includes(g)?v.filter(y=>y!==g):[...v,g]),m=hc(r,parseInt(s)||50),p=[{label:"🩺 Condições",ids:["hypertension","diabetes","dyslipidemia","kidneyDisease"]},{label:"💔 Eventos CV",ids:["heartAttack","stroke","heartFailure","earlyCAD"]},{label:"🚩 Comportamentais",ids:["smoking","obesity","sedentary","alcoholism"]}];return u.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:14,animation:"slideIn .35s ease"},children:[u.jsx("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:4},children:u.jsx("button",{onClick:i,style:{background:"transparent",border:`1px solid ${c.border}`,borderRadius:8,padding:"4px 10px",color:c.gray,fontSize:12},children:"← Voltar"})}),u.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[u.jsx("span",{style:{fontSize:44},children:e.icon}),u.jsxs("div",{children:[u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:22,color:c.white,letterSpacing:2},children:e.label.toUpperCase()}),u.jsxs("div",{style:{color:c.gray,fontSize:12},children:["Peso genético: ",u.jsxs("strong",{style:{color:c.amber},children:["×",e.gw]})]})]})]}),u.jsxs("div",{style:{display:"flex",gap:10},children:[u.jsxs("label",{style:{flex:1,color:c.gray,fontSize:13},children:["Idade",u.jsx("input",{type:"number",value:s,onChange:g=>a(g.target.value),placeholder:"Ex: 52",min:"1",max:"110",style:{display:"block",width:"100%",marginTop:5,padding:"9px 11px",background:c.surface,border:`1px solid ${c.borderHi}`,borderRadius:9,color:c.white,fontSize:15,outline:"none"}})]}),u.jsxs("div",{style:{flex:1},children:[u.jsx("div",{style:{color:c.gray,fontSize:13,marginBottom:5},children:"Status"}),u.jsx("button",{onClick:()=>d(g=>!g),style:{width:"100%",padding:"9px 11px",background:l?`${c.red}22`:c.surface,border:`1px solid ${l?c.red+"66":c.borderHi}`,borderRadius:9,color:l?c.red:c.gray,fontWeight:700,fontSize:13},children:l?"💀 Falecido":"❤️ Vivo"})]})]}),u.jsxs("div",{style:{background:`${m.color}11`,border:`1px solid ${m.color}33`,borderRadius:13,padding:"11px 14px",display:"flex",alignItems:"center",gap:12},children:[u.jsxs("div",{style:{textAlign:"center",flexShrink:0},children:[u.jsx("div",{style:{color:c.gray,fontSize:10,fontWeight:700},children:"RISCO CV"}),u.jsxs("div",{style:{fontFamily:"Impact,sans-serif",fontSize:28,color:m.color,filter:`drop-shadow(0 0 6px ${m.color})`},children:[m.score,"%"]}),u.jsx(sa,{color:m.color,label:m.label})]}),u.jsx("p",{style:{color:c.grayLt,fontSize:13,lineHeight:1.6,margin:0},children:r.length===0?"Marque os fatores para calcular.":`${r.length} fator${r.length>1?"es":""} identificado${r.length>1?"s":""}.`})]}),p.map(g=>u.jsxs("div",{children:[u.jsx("div",{style:{color:c.grayLt,fontSize:13,fontWeight:700,marginBottom:7},children:g.label}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:g.ids.map(v=>{const y=gp.find(h=>h.id===v),x=r.includes(v);return u.jsxs("button",{onClick:()=>f(v),style:{display:"flex",alignItems:"center",gap:11,padding:"9px 13px",background:x?`${c.redL}15`:c.surface,border:`1.5px solid ${x?c.redL+"66":c.border}`,borderRadius:10,textAlign:"left",boxShadow:x?`0 0 12px ${c.redL}22`:"none"},onMouseEnter:h=>{x||(h.currentTarget.style.border=`1.5px solid ${c.borderHi}`)},onMouseLeave:h=>{x||(h.currentTarget.style.border=`1.5px solid ${c.border}`)},children:[u.jsx("span",{style:{fontSize:18,flexShrink:0},children:y.icon}),u.jsx("span",{style:{color:x?c.white:c.grayLt,fontWeight:x?700:500,fontSize:14,flex:1},children:y.label}),u.jsxs("span",{style:{color:c.grayDk,fontSize:11},children:["+",y.weight]}),x&&u.jsx("span",{style:{color:c.redL,fontSize:14},children:"✓"})]},v)})})]},g.label)),u.jsx(tt,{onClick:()=>n({...t,factors:r,age:parseInt(s)||50,deceased:l,visited:!0}),color:m.level==="muito_alto"||m.level==="alto"?c.orange:c.green,size:"lg",style:{width:"100%",color:"#000"},children:"💾 SALVAR E VOLTAR À LISTA"})]})}function eA({members:t,onEdit:e,onFinish:n,playerRisk:i,extraMembers:r}){const o=t.filter(p=>p.visited),s=Vx(o),a=cf(o,(r||[]).length),l=s>60?c.red:s>40?c.orange:s>20?c.yellow:c.green,d=Math.min(100,Math.round(i*.5+s*.5)),f=d>50?c.red:d>30?c.orange:d>15?c.yellow:c.green,m={paterno:t.filter(p=>{var g;return((g=Ri.find(v=>v.id===p.id))==null?void 0:g.side)==="paterno"}),materno:t.filter(p=>{var g;return((g=Ri.find(v=>v.id===p.id))==null?void 0:g.side)==="materno"}),direto:t.filter(p=>{var g;return((g=Ri.find(v=>v.id===p.id))==null?void 0:g.side)==="direto"})};return u.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:16,animation:"fadeUp .4s ease"},children:[u.jsxs("div",{children:[u.jsx(gn,{label:"Árvore Familiar",color:c.amber}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:20,color:c.white,letterSpacing:2,marginTop:6},children:"MAPA CARDIOVASCULAR"})]}),u.jsxs("div",{style:{background:`${l}11`,border:`1px solid ${l}33`,borderRadius:16,padding:18,boxShadow:`0 0 24px ${l}15`},children:[u.jsx("div",{style:{color:c.gray,fontSize:11,fontWeight:700,letterSpacing:2,marginBottom:12},children:"RISCO GENÉTICO HERDADO"}),u.jsxs("div",{style:{display:"flex",alignItems:"center",gap:16,marginBottom:12},children:[u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:52,color:l,filter:`drop-shadow(0 0 10px ${l})`,flexShrink:0},children:u.jsx(gi,{target:s,suffix:"%"})}),u.jsxs("div",{style:{flex:1},children:[u.jsxs("div",{style:{color:c.grayLt,fontSize:12,marginBottom:4},children:["Risco pessoal: ",u.jsxs("strong",{style:{color:c.teal},children:[i,"%"]})]}),u.jsx(mi,{value:i,max:100,color:c.teal,h:5}),u.jsxs("div",{style:{color:c.grayLt,fontSize:12,margin:"8px 0 4px"},children:["Risco combinado: ",u.jsxs("strong",{style:{color:f},children:[d,"%"]})]}),u.jsx(mi,{value:d,max:100,color:f,h:7})]})]}),u.jsx("p",{style:{color:c.grayLt,fontSize:13,lineHeight:1.6,margin:0},children:s>60?"🚨 Alto risco genético. Consulte um médico para triagem precoce.":s>40?"⚠️ Risco familiar elevado. Monitoramento regular essencial.":s>20?"📊 Risco moderado. Hábitos saudáveis podem quebrar esse ciclo.":"✅ Bom perfil familiar! Continue monitorando."})]}),u.jsxs("div",{style:{background:c.surface,border:`1px solid ${c.yellow}33`,borderRadius:13,padding:"12px 14px",display:"flex",alignItems:"center",gap:12},children:[u.jsx("span",{style:{fontSize:28},children:"🏅"}),u.jsxs("div",{style:{flex:1},children:[u.jsx("div",{style:{color:c.white,fontWeight:800,fontSize:14},children:"Pontuação de Explorador"}),u.jsxs("div",{style:{color:c.gray,fontSize:12},children:[o.length+(r||[]).length," mapeados"]})]}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:28,color:c.yellow,filter:`drop-shadow(0 0 8px ${c.yellow})`},children:a})]}),[{key:"paterno",label:"👨 Lado Paterno",color:c.navy},{key:"materno",label:"👩 Lado Materno",color:c.purple},{key:"direto",label:"👫 1º Grau",color:c.teal}].map(({key:p,label:g,color:v})=>m[p].length>0&&u.jsxs("div",{children:[u.jsx("div",{style:{color:c.grayLt,fontSize:13,fontWeight:700,marginBottom:7},children:g}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:7},children:m[p].map(y=>{const x=Ri.find(S=>S.id===y.id),h=hc(y.factors,y.age||50),_=y.factors&&y.factors.length>0;return u.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,padding:"10px 13px",background:_?`${h.color}0d`:c.surface,border:`1px solid ${_?h.color+"44":c.border}`,borderRadius:11},children:[u.jsx("span",{style:{fontSize:24,flexShrink:0},children:x.icon}),u.jsxs("div",{style:{flex:1,minWidth:0},children:[u.jsxs("div",{style:{color:c.white,fontWeight:700,fontSize:13},children:[x.label," ",y.deceased?"💀":""," ",y.age?`· ${y.age}a`:""]}),u.jsx("div",{style:{color:c.gray,fontSize:11},children:_?y.factors.map(S=>{var M;return(M=gp.find(w=>w.id===S))==null?void 0:M.icon}).join(" "):"Sem fatores"})]}),_?u.jsx(sa,{color:h.color,label:h.label}):u.jsx(gn,{label:"Sem dados",color:c.grayDk}),u.jsx("button",{onClick:()=>e(y.id),style:{background:"transparent",border:`1px solid ${c.borderHi}`,borderRadius:7,padding:"3px 9px",color:c.gray,fontSize:12},children:"✏️"})]},y.id)})})]},p)),u.jsx(aa,{mod:3,icon:"🔓",title:"MÓDULO 3 DESBLOQUEADO!",body:"Hora de lutar contra a hipertensão! Prove que sabe como se prevenir.",color:c.green,children:u.jsx(tt,{onClick:n,color:c.green,size:"lg",style:{width:"100%",color:"#000"},children:"🛡️ BATALHA DA PREVENÇÃO →"})})]})}function tA({playerRisk:t,onStart:e}){return u.jsxs("div",{style:{padding:"20px 16px",display:"flex",flexDirection:"column",gap:20,animation:"fadeUp .4s ease"},children:[u.jsxs("div",{style:{textAlign:"center"},children:[u.jsx("div",{style:{display:"flex",justifyContent:"center",marginBottom:12,animation:"float 2s ease infinite"},children:u.jsx(On,{mod:3,size:160,color:c.green})}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:34,letterSpacing:4,background:`linear-gradient(135deg,${c.green},${c.teal})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",lineHeight:1},children:"BATALHA DA"}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:34,letterSpacing:4,color:c.white},children:"PREVENÇÃO"}),u.jsx("div",{style:{color:c.gray,fontSize:14,marginTop:8},children:"Módulo 3 · O mais desafiador"})]}),u.jsxs("div",{style:{background:`${c.green}11`,border:`1px solid ${c.green}33`,borderRadius:16,padding:18},children:[u.jsx("div",{style:{color:c.green,fontSize:13,fontWeight:800,letterSpacing:2,marginBottom:10},children:"⚔️ COMO FUNCIONA"}),[["🃏","Monte um plano com cartas","Escolha 1 ação, 1 frequência e 1 motivo. Sem precisar escrever."],["🎯","Cartas boas somam pontos","Quanto mais coerente o plano, maior a pontuação."],["⚡","Combos multiplicam pontos","Planos completos e fortes acumulam combo."],["🤝","Desbloqueie Aliados","Algumas cartas chamam aliados especiais para sua missão."]].map(([n,i,r])=>u.jsxs("div",{style:{display:"flex",gap:12,marginBottom:10,alignItems:"flex-start"},children:[u.jsx("span",{style:{fontSize:20,flexShrink:0,marginTop:1},children:n}),u.jsxs("div",{children:[u.jsx("div",{style:{color:c.white,fontWeight:700,fontSize:14},children:i}),u.jsx("div",{style:{color:c.gray,fontSize:12,lineHeight:1.5},children:r})]})]},i))]}),u.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10},children:[["🎯","7 Desafios","crescentes"],["🤝","6 Aliados","desbloqueáveis"],["🏆","200+ pts","possíveis"]].map(([n,i,r])=>u.jsxs("div",{style:{background:c.surface,border:`1px solid ${c.border}`,borderRadius:12,padding:"12px 8px",textAlign:"center"},children:[u.jsx("div",{style:{fontSize:22},children:n}),u.jsx("div",{style:{color:c.white,fontWeight:800,fontSize:14},children:i}),u.jsx("div",{style:{color:c.grayDk,fontSize:11},children:r})]},i))}),u.jsx(tt,{onClick:e,color:c.green,size:"lg",style:{width:"100%",color:"#000",fontSize:18},children:"⚔️ INICIAR BATALHA →"})]})}const Hm={1:{action:[{label:"Caminhar, dançar ou jogar esporte",detail:"Movimento aeróbico no dia a dia",ok:!0,bonus:!0},{label:"Fazer só alongamento sentado",detail:"Ajuda o corpo, mas não basta para pressão",ok:!1},{label:"Trocar toda atividade por descanso",detail:"Descanso é bom, sedentarismo não",ok:!1}],frequency:[{label:"30 min por dia, 5 dias/semana",detail:"Meta simples e forte",ok:!0,bonus:!0},{label:"1 vez por mês",detail:"Muito pouco para proteger vasos",ok:!1},{label:"Só quando lembrar",detail:"Sem rotina, efeito cai",ok:!1}],reason:[{label:"Ajuda coração, vasos e controle de peso",detail:"Prevenção completa",ok:!0,bonus:!0},{label:"Porque cansa menos que estudar",detail:"Motivo não conecta com saúde",ok:!1},{label:"Porque aumenta pressão para treinar melhor",detail:"Ideia perigosa",ok:!1}]},2:{action:[{label:"Comer mais frutas, verduras e comida de verdade",detail:"Base alimentar protetora",ok:!0,bonus:!0},{label:"Trocar água por refrigerante diet",detail:"Não resolve sódio nem hábito",ok:!1},{label:"Pular refeições para compensar",detail:"Pode piorar escolhas depois",ok:!1}],frequency:[{label:"Na maioria das refeições",detail:"Rotina vence exceção",ok:!0,bonus:!0},{label:"Só depois de passar mal",detail:"Prevenção vem antes",ok:!1},{label:"Uma semana por ano",detail:"Efeito não sustenta",ok:!1}],reason:[{label:"Menos sódio e mais potássio protegem vasos",detail:"Conexão direta com pressão",ok:!0,bonus:!0},{label:"Porque sal sempre dá energia",detail:"Sal em excesso aumenta risco",ok:!1},{label:"Porque ultraprocessado é sempre leve",detail:"Pode ter muito sódio escondido",ok:!1}]},3:{action:[{label:"Criar rotina de sono e reduzir tela à noite",detail:"Sono mais estável",ok:!0,bonus:!0},{label:"Virar noite para terminar tudo",detail:"Aumenta estresse fisiológico",ok:!1},{label:"Tomar energético para aguentar",detail:"Pode subir batimentos e pressão",ok:!1}],frequency:[{label:"Todo dia de escola",detail:"Consistência ajuda corpo",ok:!0,bonus:!0},{label:"Só no domingo à noite",detail:"Pouco para regular sono",ok:!1},{label:"Depois da meia-noite",detail:"Tarde demais para muita gente",ok:!1}],reason:[{label:"Menos estresse ajuda o corpo a regular pressão",detail:"Cortisol menor, vasos mais tranquilos",ok:!0,bonus:!0},{label:"Porque dormir pouco não muda nada",detail:"Sono ruim mexe com pressão",ok:!1},{label:"Porque ansiedade sempre passa sozinha",detail:"Às vezes precisa apoio e cuidado",ok:!1}]},4:{action:[{label:"Evitar cigarro, álcool, energético e anabolizante",detail:"Vilões cardiovasculares",ok:!0,bonus:!0},{label:"Usar estimulante para render mais",detail:"Pode acelerar coração e pressão",ok:!1},{label:"Fumar só quando estiver estressado",detail:"Cigarro contrai vasos",ok:!1}],frequency:[{label:"Evitar sempre que possível",detail:"Proteção contínua",ok:!0,bonus:!0},{label:"Só evitar antes de medir pressão",detail:"Risco acontece no dia a dia",ok:!1},{label:"Usar em semana de prova",detail:"Estresse + estimulante não combina",ok:!1}],reason:[{label:"Essas substâncias podem contrair vasos e subir pressão",detail:"Explicação correta",ok:!0,bonus:!0},{label:"Porque deixam a pressão mais saudável",detail:"Errado e perigoso",ok:!1},{label:"Porque só fazem mal em adultos",detail:"Adolescente também sofre efeito",ok:!1}]},5:{action:[{label:"Chamar família, médico, nutricionista e professor",detail:"Rede de apoio real",ok:!0,bonus:!0},{label:"Resolver tudo sozinho",detail:"Saúde precisa rede",ok:!1},{label:"Seguir dica aleatória da internet",detail:"Pode ter informação errada",ok:!1}],frequency:[{label:"Quando surgir dúvida ou risco",detail:"Pedir ajuda cedo",ok:!0,bonus:!0},{label:"Só em emergência grave",detail:"Prevenção precisa chegar antes",ok:!1},{label:"Nunca falar sobre isso",detail:"Silêncio atrasa cuidado",ok:!1}],reason:[{label:"Apoio torna mudança mais fácil e segura",detail:"Ninguém cuida sozinho",ok:!0,bonus:!0},{label:"Porque profissional complica tudo",detail:"Profissional orienta com segurança",ok:!1},{label:"Porque família não influencia hábitos",detail:"Casa influencia muito",ok:!1}]},6:{action:[{label:"Medir pressão e anotar resultado",detail:"Monitoramento simples",ok:!0,bonus:!0},{label:"Adivinhar pela dor de cabeça",detail:"Hipertensão pode não dar sintoma",ok:!1},{label:"Tomar remédio de outra pessoa",detail:"Perigoso sem orientação",ok:!1}],frequency:[{label:"Pelo menos 1x por ano ou quando houver alerta",detail:"Acompanhamento preventivo",ok:!0,bonus:!0},{label:"Só quando desmaiar",detail:"Tarde demais",ok:!1},{label:"Nunca, se estiver se sentindo bem",detail:"Pressão alta pode ser silenciosa",ok:!1}],reason:[{label:"Medir descobre risco antes de virar problema",detail:"Diagnóstico depende de medida",ok:!0,bonus:!0},{label:"Porque sintoma sempre avisa antes",detail:"Nem sempre avisa",ok:!1},{label:"Porque aparelho substitui consulta",detail:"Medição ajuda, consulta orienta",ok:!1}]},7:{action:[{label:"Explicar em casa, escola ou redes com fonte confiável",detail:"Informação vira proteção",ok:!0,bonus:!0},{label:"Assustar todo mundo com fake news",detail:"Medo não educa",ok:!1},{label:"Receitar remédio para amigos",detail:"Só profissional pode orientar remédio",ok:!1}],frequency:[{label:"Quando aprender algo útil ou ver risco",detail:"Compartilhar no momento certo",ok:!0,bonus:!0},{label:"Só depois de alguém passar mal",detail:"Prevenção chega antes",ok:!1},{label:"Nunca tocar no assunto",detail:"Silêncio mantém risco escondido",ok:!1}],reason:[{label:"Conhecimento ajuda pessoas a medir e buscar cuidado",detail:"Educação salva tempo",ok:!0,bonus:!0},{label:"Porque hipertensão é assunto só de idoso",detail:"Tema vale para família toda",ok:!1},{label:"Porque curtida importa mais que cuidado",detail:"Objetivo é saúde real",ok:!1}]}},ho=[{id:"action",title:"1. Ação",icon:"⚡"},{id:"frequency",title:"2. Frequência",icon:"⏱️"},{id:"reason",title:"3. Motivo",icon:"🧠"}];function nA(t){return Hm[t.id]||Hm[1]}function iA({challenge:t,onSubmit:e,challengeIndex:n,totalChallenges:i,unlockedAllies:r,combo:o}){const[s,a]=he.useState({}),[l,d]=he.useState(!1),[f,m]=he.useState(null),[p,g]=he.useState(!1),[v,y]=he.useState(""),x=nA(t),h=()=>{if(l)return;const S=ho.map(I=>s[I.id]).filter(Boolean);if(S.length<ho.length){y("Escolha 1 carta de cada linha para montar seu plano."),Je.wrong(),g(!0),setTimeout(()=>g(!1),600);return}const M=S.filter(I=>I.ok),w=S.filter(I=>I.bonus),A=M.length>=2;if(!A){y("Plano fraco. Troque cartas até ter pelo menos 2 escolhas que protegem a pressão."),Je.wrong(),g(!0),setTimeout(()=>g(!1),600);return}const R=`Eu faria: ${s.action.label}. Frequência: ${s.frequency.label}. Motivo: ${s.reason.label}.`,E=M.map(I=>I.label),P=w.length===ho.length?w.map(I=>I.label):[],N=VT(R),L=Math.round(t.points*(M.length/ho.length)),V=P.length>0?t.bonusPoints:0,Y=o>=3?1.5:o>=2?1.25:1,Z=Math.round((L+V)*Y);m({hit:A,found:E,bonus:P,newAllies:N,total:Z,basePoints:L,bonusPoints:V,comboMultiplier:Y,text:R,cards:S,correctCount:M.length}),Y>=1.5?Je.combo():Je.correct(),d(!0),y("")},_=ho.every(S=>s[S.id]);return u.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:14,animation:"slideIn .35s ease"},children:[u.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[u.jsx(gn,{label:t.category,color:t.categoryColor}),u.jsxs("span",{style:{color:c.gray,fontSize:13,marginLeft:"auto"},children:[n+1,"/",i]}),o>=2&&u.jsxs("span",{style:{background:`${c.orange}22`,color:c.orange,border:`1px solid ${c.orange}44`,borderRadius:20,padding:"2px 10px",fontSize:12,fontWeight:800,animation:"float 1s ease infinite"},children:["×",o," COMBO!"]})]}),u.jsx(mi,{value:n,max:i,color:t.categoryColor}),r.length>0&&u.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:r.map(S=>{const M=qr.find(w=>w.id===S);return M?u.jsxs("div",{style:{background:`${M.color}22`,border:`1px solid ${M.color}44`,borderRadius:10,padding:"5px 10px",display:"flex",alignItems:"center",gap:6,animation:"popIn .3s ease"},children:[u.jsx("span",{style:{fontSize:16},children:M.icon}),u.jsx("span",{style:{color:M.color,fontSize:12,fontWeight:700},children:M.name})]},S):null})}),u.jsxs("div",{style:{background:c.card,border:`1px solid ${t.categoryColor}33`,borderRadius:16,padding:18,boxShadow:`0 0 24px ${t.categoryColor}10`},children:[u.jsx("div",{style:{fontSize:40,marginBottom:8},children:t.icon}),u.jsx("p",{style:{color:c.white,fontSize:17,fontWeight:800,lineHeight:1.4,margin:"0 0 8px"},children:t.question}),u.jsx("p",{style:{color:c.gray,fontSize:13,margin:0,lineHeight:1.5},children:t.subtitle})]}),l?u.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12,animation:"popIn .4s ease"},children:[u.jsxs("div",{style:{background:f!=null&&f.hit?`${c.green}15`:`${c.red}15`,border:`2px solid ${f!=null&&f.hit?c.green:c.red}55`,borderRadius:16,padding:18},children:[u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:28,color:f!=null&&f.hit?c.green:c.red,marginBottom:8,filter:`drop-shadow(0 0 8px ${f!=null&&f.hit?c.green:c.red})`},children:f!=null&&f.hit?"✅ ACERTOU!":"❌ TENTE NOVAMENTE"}),(f==null?void 0:f.hit)&&u.jsxs(u.Fragment,{children:[u.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap",marginBottom:10},children:[f.found.map(S=>u.jsxs("span",{style:{background:`${c.green}22`,color:c.green,border:`1px solid ${c.green}55`,borderRadius:20,padding:"3px 10px",fontSize:12,fontWeight:700,animation:"popIn .3s ease"},children:["✓ ",S]},S)),f.bonus.length>0&&u.jsx("span",{style:{background:`${c.yellow}22`,color:c.yellow,border:`1px solid ${c.yellow}55`,borderRadius:20,padding:"3px 10px",fontSize:12,fontWeight:700,animation:"popIn .3s ease"},children:"⭐ plano perfeito"})]}),u.jsxs("div",{style:{background:c.surface,borderRadius:10,padding:"10px 12px",marginBottom:10},children:[u.jsx("div",{style:{color:c.gray,fontSize:11,fontWeight:800,letterSpacing:1,marginBottom:5},children:"SEU PLANO"}),u.jsx("p",{style:{color:c.grayLt,fontSize:13,lineHeight:1.6,margin:0},children:f.text})]}),u.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap",marginBottom:10},children:[u.jsxs("div",{style:{color:c.grayLt,fontSize:13},children:["Base: ",u.jsxs("strong",{style:{color:c.white},children:["+",f.basePoints]})]}),f.bonus.length>0&&u.jsxs("div",{style:{color:c.yellow,fontSize:13},children:["Bônus: ",u.jsxs("strong",{children:["+",f.bonusPoints]})]}),f.comboMultiplier>1&&u.jsxs("div",{style:{color:c.orange,fontSize:13},children:["Combo ×",f.comboMultiplier,": ",u.jsxs("strong",{children:["×",f.comboMultiplier]})]}),u.jsxs("div",{style:{fontFamily:"Impact,sans-serif",fontSize:18,color:c.yellow,marginLeft:"auto"},children:["= +",f.total," pts!"]})]}),f.newAllies.length>0&&u.jsx("div",{style:{borderTop:`1px solid ${c.border}`,paddingTop:10,marginTop:6},children:f.newAllies.map(S=>{const M=qr.find(w=>w.id===S);return M?u.jsxs("div",{style:{display:"flex",gap:10,alignItems:"center",animation:"popIn .4s ease"},children:[u.jsx("span",{style:{fontSize:28},children:M.icon}),u.jsxs("div",{children:[u.jsxs("div",{style:{color:M.color,fontWeight:800,fontSize:14},children:["🔓 ",M.name," desbloqueado!"]}),u.jsx("div",{style:{color:c.gray,fontSize:12},children:M.power})]})]},S):null})}),f.bonus.length>0&&u.jsx("p",{style:{color:c.yellow,fontSize:13,margin:"8px 0 0",fontWeight:700},children:t.perfect})]})]}),u.jsx("div",{style:{background:c.surface,borderLeft:`4px solid ${t.categoryColor}`,borderRadius:"0 12px 12px 0",padding:"12px 14px"},children:u.jsx("p",{style:{color:c.grayLt,fontSize:13,lineHeight:1.7,margin:0},children:t.tip})}),u.jsx(tt,{onClick:()=>e({text:(f==null?void 0:f.text)||"",found:(f==null?void 0:f.found)||[],bonus:(f==null?void 0:f.bonus)||[],newAllies:(f==null?void 0:f.newAllies)||[],total:(f==null?void 0:f.total)||0,hit:(f==null?void 0:f.hit)||!1}),color:t.categoryColor,size:"lg",style:{width:"100%",color:"#000"},children:n<i-1?"PRÓXIMA PERGUNTA →":"🏁 FINALIZAR MÓDULO 3"})]}):u.jsxs("div",{style:{animation:p?"shake .5s ease":"none"},children:[u.jsxs("div",{style:{color:c.gray,fontSize:12,marginBottom:10,display:"flex",justifyContent:"space-between",gap:10},children:[u.jsx("span",{children:"Monte seu plano: 1 ação + 1 frequência + 1 motivo"}),u.jsxs("span",{style:{color:_?c.green:c.grayDk},children:[Object.keys(s).length,"/3 cartas"]})]}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:ho.map(S=>u.jsxs("div",{style:{background:c.surface,border:`1px solid ${t.categoryColor}22`,borderRadius:14,padding:12},children:[u.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:9},children:[u.jsx("span",{style:{fontSize:17},children:S.icon}),u.jsx("span",{style:{color:t.categoryColor,fontWeight:900,fontSize:12,letterSpacing:1.5},children:S.title})]}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:x[S.id].map(M=>{var A;const w=((A=s[S.id])==null?void 0:A.label)===M.label;return u.jsxs("button",{onClick:()=>{Je.click(),a(R=>({...R,[S.id]:M})),y("")},style:{width:"100%",display:"flex",alignItems:"flex-start",gap:10,padding:"10px 11px",background:w?`${t.categoryColor}22`:c.card,border:`2px solid ${w?t.categoryColor:c.border}`,borderRadius:12,textAlign:"left",boxShadow:w?`0 0 14px ${t.categoryColor}33`:"none"},children:[u.jsx("span",{style:{width:24,height:24,borderRadius:7,background:w?t.categoryColor:`${t.categoryColor}18`,border:`1px solid ${t.categoryColor}66`,color:w?"#000":t.categoryColor,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,flexShrink:0},children:w?"✓":"+"}),u.jsxs("span",{children:[u.jsx("span",{style:{display:"block",color:w?c.white:c.grayLt,fontSize:13,fontWeight:800,lineHeight:1.35},children:M.label}),u.jsx("span",{style:{display:"block",color:c.gray,fontSize:11,lineHeight:1.35,marginTop:2},children:M.detail})]})]},M.label)})})]},S.id))}),v&&u.jsx("div",{style:{marginTop:10,background:`${c.red}12`,border:`1px solid ${c.red}44`,borderRadius:10,padding:"8px 10px",color:c.red,fontSize:12,fontWeight:800},children:v}),u.jsxs("div",{style:{display:"flex",gap:10,marginTop:10,alignItems:"center"},children:[u.jsx("div",{style:{flex:1,height:4,background:c.border,borderRadius:99,overflow:"hidden"},children:u.jsx("div",{style:{width:`${Object.keys(s).length/3*100}%`,height:"100%",background:_?t.categoryColor:c.grayDk,borderRadius:99,transition:"width .3s"}})}),u.jsx(tt,{onClick:h,disabled:!_,color:t.categoryColor,size:"lg",style:{color:"#000",minWidth:140},children:"MONTAR ⚡"})]})]})]})}function rA({responses:t,onBack:e}){const[n,i]=he.useState(null),r=[...new Set(t.flatMap(s=>s.found||[]))],o=[...new Set(t.flatMap(s=>s.newAllies||[]))];return u.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:16,animation:"fadeUp .4s ease"},children:[u.jsxs("div",{children:[u.jsx(gn,{label:"Compêndio",color:c.teal}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:20,color:c.white,letterSpacing:2,marginTop:6},children:"SUAS RESPOSTAS"})]}),u.jsxs("div",{style:{background:c.surface,border:`1px solid ${c.green}33`,borderRadius:14,padding:16},children:[u.jsxs("div",{style:{color:c.green,fontSize:12,fontWeight:800,letterSpacing:2,marginBottom:10},children:["🃏 CARTAS-CHAVE ESCOLHIDAS (",r.length,")"]}),u.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:7},children:r.length>0?r.map(s=>u.jsx("span",{style:{background:`${c.green}22`,color:c.green,border:`1px solid ${c.green}44`,borderRadius:20,padding:"3px 10px",fontSize:12,fontWeight:700},children:s},s)):u.jsx("span",{style:{color:c.grayDk,fontSize:13},children:"Nenhuma carta-chave registrada."})})]}),o.length>0&&u.jsxs("div",{style:{background:c.surface,border:`1px solid ${c.amber}33`,borderRadius:14,padding:16},children:[u.jsxs("div",{style:{color:c.amber,fontSize:12,fontWeight:800,letterSpacing:2,marginBottom:10},children:["🤝 ALIADOS DESBLOQUEADOS (",o.length,")"]}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:o.map(s=>{const a=qr.find(l=>l.id===s);return a?u.jsxs("div",{style:{display:"flex",gap:12,alignItems:"center",padding:"8px 12px",background:`${a.color}11`,border:`1px solid ${a.color}33`,borderRadius:10},children:[u.jsx("span",{style:{fontSize:24},children:a.icon}),u.jsxs("div",{children:[u.jsx("div",{style:{color:a.color,fontWeight:800,fontSize:14},children:a.name}),u.jsx("div",{style:{color:c.gray,fontSize:12},children:a.desc})]})]},s):null})})]}),li.map((s,a)=>{const l=t[a],d=l&&l.hit;return u.jsxs("div",{children:[u.jsxs("button",{onClick:()=>i(n===a?null:a),style:{width:"100%",display:"flex",alignItems:"center",gap:12,padding:"14px 16px",background:d?`${s.categoryColor}15`:c.surface,border:`1px solid ${d?s.categoryColor+"44":c.border}`,borderRadius:n===a?"14px 14px 0 0":14,textAlign:"left"},children:[u.jsx("span",{style:{fontSize:24},children:s.icon}),u.jsxs("div",{style:{flex:1},children:[u.jsx("div",{style:{color:d?c.white:c.grayLt,fontWeight:700,fontSize:14},children:s.category}),u.jsxs("div",{style:{color:c.gray,fontSize:12},children:[s.question.substring(0,55),"..."]})]}),d?u.jsx(gn,{label:`+${l.total} pts`,color:s.categoryColor}):u.jsx(gn,{label:"Não respondido",color:c.grayDk}),u.jsx("span",{style:{color:c.gray,fontSize:18},children:n===a?"−":"+"})]}),n===a&&u.jsxs("div",{style:{background:c.surface,border:`1px solid ${s.categoryColor}33`,borderTop:"none",borderRadius:"0 0 14px 14px",padding:"14px 16px"},children:[(l==null?void 0:l.text)&&u.jsxs("p",{style:{color:c.grayLt,fontSize:13,lineHeight:1.7,margin:"0 0 10px",fontStyle:"italic"},children:['"',l.text,'"']}),u.jsx("p",{style:{color:c.grayLt,fontSize:13,lineHeight:1.7,margin:0},children:s.tip})]})]},s.id)}),u.jsx(tt,{onClick:e,color:c.teal,outline:!0,size:"lg",style:{width:"100%"},children:"← VOLTAR AO RESULTADO"})]})}function oA({responses:t,score:e,prevScore:n,playerName:i,familyRisk:r,personalRisk:o,unlockedAllies:s,onRestart:a,onCompendium:l,onNext:d}){const[f,m]=he.useState(0);he.useEffect(()=>{Je.levelUp();const M=setTimeout(()=>m(1),800),w=setTimeout(()=>m(2),2e3);return()=>{clearTimeout(M),clearTimeout(w)}},[]);const p=t.filter(M=>M&&M.hit).reduce((M,w)=>M+(w.total||0),0),g=Math.min(300,n+p+e),v=t.filter(M=>M&&M.hit).length,y=[...new Set(t.flatMap(M=>(M==null?void 0:M.newAllies)||[]))],x=v>=6?"S":v>=5?"A":v>=4?"B":v>=3?"C":"D",h=x==="S"?c.green:x==="A"?c.teal:x==="B"?c.yellow:x==="C"?c.orange:c.red,_=[{name:"PreventMaster",pts:280,grade:"S",avatar:"🦸"},{name:"CardioHero",pts:255,grade:"S",avatar:"💪"},{name:"FitGuardian",pts:230,grade:"A",avatar:"⚔️"},{name:"HealthPro",pts:205,grade:"A",avatar:"🌟"},{name:"SportKing",pts:175,grade:"B",avatar:"🏋️"},{name:i||"Você",pts:g,grade:x,avatar:"⭐",isPlayer:!0}].sort((M,w)=>w.pts-M.pts),S=_.findIndex(M=>M.isPlayer)+1;return u.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:18,animation:"fadeUp .4s ease"},children:[u.jsxs("div",{style:{textAlign:"center",background:`${h}11`,border:`1px solid ${h}33`,borderRadius:20,padding:"24px 16px",boxShadow:`0 0 40px ${h}18`},children:[u.jsx("div",{style:{display:"flex",justifyContent:"center",marginBottom:10},children:u.jsx(On,{mod:3,size:110,color:c.green})}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:56,color:h,filter:`drop-shadow(0 0 14px ${h})`,lineHeight:1},children:x}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:20,color:c.white,letterSpacing:2,margin:"10px 0 6px"},children:v>=6?"MESTRE DA PREVENÇÃO":v>=4?"GUARDIÃO DA SAÚDE":v>=2?"APRENDIZ CONSCIENTE":"INICIANTE"}),u.jsxs("div",{style:{color:c.gray,fontSize:14},children:[v,"/",li.length," desafios acertados"]})]}),f>=1&&u.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,animation:"popIn .4s ease"},children:[u.jsxs("div",{style:{background:c.card,border:`1px solid ${c.yellow}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"},children:[u.jsx("div",{style:{color:c.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6},children:"PONTOS TOTAIS"}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:44,color:c.yellow,lineHeight:1,filter:`drop-shadow(0 0 8px ${c.yellow})`},children:u.jsx(gi,{target:g})}),u.jsx("div",{style:{color:c.gray,fontSize:12},children:"3 módulos"})]}),u.jsxs("div",{style:{background:c.card,border:`1px solid ${h}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"},children:[u.jsx("div",{style:{color:c.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6},children:"DESAFIOS"}),u.jsxs("div",{style:{fontFamily:"Impact,sans-serif",fontSize:44,color:h,lineHeight:1,filter:`drop-shadow(0 0 8px ${h})`},children:[u.jsx(gi,{target:v}),u.jsxs("span",{style:{fontSize:24,color:c.gray},children:["/",li.length]})]}),u.jsx("div",{style:{color:c.gray,fontSize:12},children:"acertados"})]})]}),f>=2&&u.jsxs(u.Fragment,{children:[y.length>0&&u.jsxs("div",{style:{background:c.surface,border:`1px solid ${c.amber}33`,borderRadius:14,padding:16,animation:"fadeUp .4s ease"},children:[u.jsxs("div",{style:{color:c.amber,fontSize:12,fontWeight:800,letterSpacing:2,marginBottom:10},children:["🤝 ALIADOS CONQUISTADOS (",y.length,"/",qr.length,")"]}),u.jsx("div",{style:{display:"flex",gap:10,flexWrap:"wrap"},children:qr.map(M=>{const w=y.includes(M.id);return u.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,padding:"6px 12px",background:w?`${M.color}22`:c.surface,border:`1px solid ${w?M.color+"55":c.border}`,borderRadius:10,opacity:w?1:.4},children:[u.jsx("span",{style:{fontSize:20},children:M.icon}),u.jsx("span",{style:{color:w?M.color:c.gray,fontWeight:700,fontSize:12},children:M.name})]},M.id)})})]}),u.jsxs("div",{style:{background:c.card,border:`1px solid ${c.border}`,borderRadius:14,padding:16,animation:"fadeUp .4s ease"},children:[u.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:12},children:[u.jsx("span",{style:{fontSize:22},children:"🏆"}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:18,color:c.yellow,letterSpacing:2},children:"RANKING FINAL"}),u.jsx(gn,{label:`#${S}`,color:c.yellow})]}),_.map((M,w)=>u.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,padding:"9px 11px",background:M.isPlayer?`${c.yellow}11`:"transparent",border:`1px solid ${M.isPlayer?c.yellow+"44":"transparent"}`,borderRadius:10,marginBottom:5},children:[u.jsx("span",{style:{width:26,textAlign:"center",fontSize:w<3?18:13,color:w>=3?c.grayDk:void 0},children:["🥇","🥈","🥉"][w]||`#${w+1}`}),u.jsx("span",{style:{fontSize:20},children:M.avatar}),u.jsxs("span",{style:{flex:1,color:M.isPlayer?c.white:c.grayLt,fontWeight:M.isPlayer?800:500,fontSize:14},children:[M.name,M.isPlayer?" 👈":""]}),u.jsx("span",{style:{fontFamily:"Impact,sans-serif",fontSize:20,color:c.yellow},children:M.pts}),u.jsx(sa,{color:M.grade==="S"?c.green:M.grade==="A"?c.teal:M.grade==="B"?c.yellow:c.orange,label:M.grade})]},M.name+w))]}),u.jsxs("div",{style:{background:c.surface,borderLeft:`4px solid ${c.teal}`,borderRadius:"0 14px 14px 0",padding:"14px 16px",animation:"fadeUp .4s ease"},children:[u.jsx("div",{style:{color:c.teal,fontSize:13,fontWeight:800,marginBottom:6},children:"💡 Conclusão clínica"}),u.jsxs("p",{style:{color:c.grayLt,fontSize:13,lineHeight:1.7,margin:0},children:["Prevenção da hipertensão começa nos hábitos — exercício, alimentação, sono e gestão do estresse. Seus aliados: médico, nutricionista, educador físico, família e ",u.jsx("strong",{style:{color:c.white},children:"você mesmo"}),". Com consciência e ação, o risco cardiovascular pode ser cortado pela metade."]})]}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:u.jsx(aa,{mod:4,icon:"🔓",title:"MÓDULO 4 DESBLOQUEADO!",body:"Agora caçe os sintomas reais da hipertensão severa.",color:c.red,children:u.jsx(tt,{onClick:d,color:c.red,size:"lg",style:{width:"100%"},children:"🔍 MÓDULO 4 — CAÇADOR DE SINTOMAS →"})})}),u.jsx("p",{style:{color:c.grayDk,fontSize:11,textAlign:"center"},children:"⚕️ SBC 2020 · AHA Pediatric Hypertension · WHO Prevention Guidelines"})]})]})}const mo=[{id:1,text:"Dor de cabeça intensa na nuca",emoji:"🤕",real:!0,tip:"Clássico da hipertensão severa — costuma piorar de manhã ao acordar"},{id:2,text:"Tontura e vertigem",emoji:"😵",real:!0,tip:"O fluxo sanguíneo elevado afeta o equilíbrio e o ouvido interno"},{id:3,text:"Visão turva ou embaçada",emoji:"👁️",real:!0,tip:"Os vasos da retina sofrem com a pressão — pode causar dano permanente"},{id:4,text:"Sangramento nasal",emoji:"🩸",real:!0,tip:"Vasos frágeis no nariz rompem facilmente sob pressão elevada"},{id:5,text:"Falta de ar repentina",emoji:"😮‍💨",real:!0,tip:"O coração sobrecarregado compromete a oxigenação do sangue"},{id:6,text:"Dor ou aperto no peito",emoji:"💔",real:!1,tip:"Aperto no peito é sinal cardíaco geral — isolado não indica hipertensão"},{id:7,text:"Zumbido no ouvido",emoji:"👂",real:!1,tip:"Pode ocorrer em outras condições; não é sinal específico de pressão alta"},{id:8,text:"Palpitações / coração acelerado",emoji:"💓",real:!1,tip:"Palpitações têm muitas causas — ansiedade, café, arritmia"},{id:9,text:"Cansaço e fadiga extrema",emoji:"😴",real:!1,tip:"Fadiga é inespecífica — pode ser anemia, estresse, má alimentação"},{id:10,text:"Rosto vermelho e quente",emoji:"🥵",real:!1,tip:"Pode ser calor, vergonha ou bebida — não é diagnóstico de pressão alta"},{id:11,text:"Tosse seca persistente",emoji:"🤧",real:!1,tip:"Típico de infecções respiratórias ou certos remédios — não da pressão"},{id:12,text:"Coceira intensa na pele",emoji:"🦟",real:!1,tip:"Relacionado a alergias ou condições dermatológicas, não cardiovascular"},{id:13,text:"Dor de garganta",emoji:"😤",real:!1,tip:"Sinal de infecção viral ou bacteriana — sem relação com pressão arterial"},{id:14,text:"Febre alta",emoji:"🌡️",real:!1,tip:"A hipertensão não causa febre — febre é sinal de infecção"},{id:15,text:"Dor forte nos joelhos",emoji:"🦵",real:!1,tip:"Articulações — área de ortopedia, não cardiologia"}];function sA(t){const e=[...t];for(let n=e.length-1;n>0;n--){const i=Math.floor(Math.random()*(n+1));[e[n],e[i]]=[e[i],e[n]]}return e}function aA({onStart:t}){return u.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:20,animation:"fadeUp .4s ease"},children:[u.jsxs("div",{style:{textAlign:"center",background:`${c.red}11`,border:`1px solid ${c.red}33`,borderRadius:20,padding:"28px 20px",boxShadow:`0 0 50px ${c.red}15`},children:[u.jsx("div",{style:{display:"flex",justifyContent:"center",marginBottom:14,animation:"float 3s ease infinite"},children:u.jsx(On,{mod:4,size:150,color:c.red})}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:13,letterSpacing:4,color:c.red,marginBottom:8},children:"MÓDULO 4"}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:32,color:c.white,lineHeight:1.1,marginBottom:12},children:"CAÇADOR DE SINTOMAS"}),u.jsxs("p",{style:{color:c.grayLt,fontSize:14,lineHeight:1.7},children:["A hipertensão é chamada de ",u.jsx("strong",{style:{color:c.yellow},children:'"assassina silenciosa"'})," — mas quando a pressão está ",u.jsx("em",{children:"muito"})," alta, o corpo dá sinais de socorro.",u.jsx("br",{}),u.jsx("br",{}),"Você consegue identificar quais são os verdadeiros sintomas?"]})]}),u.jsxs("div",{style:{background:c.card,borderRadius:14,padding:16,border:`1px solid ${c.border}`},children:[u.jsx("div",{style:{color:c.amber,fontSize:12,fontWeight:800,letterSpacing:2,marginBottom:12},children:"📋 COMO JOGAR"}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:[["🎯","Escolha exatamente 5 sintomas da hipertensão severa entre as 15 opções"],["✅","Acerte um sintoma real: +16 pontos"],["❌","Marque um que não é sintoma: −8 pontos"],["🏆","Acerte todos os 5 sem errar: badge especial!"]].map(([e,n])=>u.jsxs("div",{style:{display:"flex",alignItems:"flex-start",gap:10},children:[u.jsx("span",{style:{fontSize:18,flexShrink:0},children:e}),u.jsx("span",{style:{color:c.grayLt,fontSize:13,lineHeight:1.5},children:n})]},n))})]}),u.jsx(tt,{onClick:t,color:c.red,size:"lg",style:{width:"100%"},children:"🔍 COMEÇAR A CAÇADA"})]})}function lA({onFinish:t}){const e=he.useRef(sA(mo)).current,[n,i]=he.useState(new Set),[r,o]=he.useState(!1),s=5,a=y=>{r||i(x=>{const h=new Set(x);return h.has(y)?(h.delete(y),Je.click(),h):h.size>=s?x:(Je.click(),h.add(y),h)})},l=mo.filter(y=>y.real),d=r?l.filter(y=>n.has(y.id)).length:0,f=r?mo.filter(y=>!y.real&&n.has(y.id)).length:0,m=r?Math.max(0,d*16-f*8):0,p=d===5&&f===0,g=y=>{const x=n.has(y.id);return r?x&&y.real?{bg:`${c.green}22`,bd:`2px solid ${c.green}`,transform:"scale(1)",shadow:`0 0 12px ${c.green}30`}:x&&!y.real?{bg:`${c.red}22`,bd:`2px solid ${c.red}`,transform:"scale(1)",shadow:`0 0 12px ${c.red}30`}:!x&&y.real?{bg:`${c.yellow}11`,bd:`2px dashed ${c.yellow}66`,transform:"scale(1)",shadow:"none"}:{bg:c.card,bd:`2px solid ${c.border}`,transform:"scale(1)",shadow:"none"}:{bg:x?`${c.red}22`:c.card,bd:`2px solid ${x?c.red:c.border}`,transform:x?"scale(1.02)":"scale(1)",shadow:x?`0 0 16px ${c.red}40`:"none"}},v=r?mo.filter(y=>n.has(y.id)&&!y.real||!n.has(y.id)&&y.real).slice(0,8):[];return u.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:14,animation:"fadeUp .4s ease"},children:[u.jsxs("div",{style:{textAlign:"center"},children:[u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:22,color:c.red,letterSpacing:2},children:"🔍 CAÇADOR DE SINTOMAS"}),u.jsx("div",{style:{color:c.gray,fontSize:13,marginTop:4},children:r?`${d} de 5 sintomas encontrados · ${f} erro${f!==1?"s":""}`:`${n.size}/5 selecionados — escolha exatamente 5 sintomas da hipertensão severa`})]}),r&&u.jsxs("div",{style:{textAlign:"center",background:p?`${c.green}15`:`${c.amber}11`,border:`1px solid ${p?c.green:c.amber}44`,borderRadius:16,padding:"16px 12px",animation:"popIn .4s ease"},children:[u.jsx("div",{style:{fontSize:44,marginBottom:4},children:p?"🏆":d>=4?"🥇":d>=3?"🥈":"🥉"}),u.jsxs("div",{style:{fontFamily:"Impact,sans-serif",fontSize:40,color:p?c.green:c.amber,filter:`drop-shadow(0 0 10px ${p?c.green:c.amber})`},children:[m," ",u.jsx("span",{style:{fontSize:18,color:c.gray},children:"pts"})]}),p&&u.jsx("div",{style:{color:c.green,fontSize:13,fontWeight:700,marginTop:4},children:"🎉 PERFEITO! Todos os sintomas encontrados!"})]}),u.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9},children:e.map(y=>{const x=n.has(y.id),h=g(y);return u.jsxs("button",{onClick:()=>a(y.id),style:{background:h.bg,border:h.bd,transform:h.transform,boxShadow:h.shadow,borderRadius:14,padding:"12px 8px",display:"flex",flexDirection:"column",alignItems:"center",gap:5,cursor:r?"default":"pointer",transition:"all .18s",minHeight:86,color:c.white,animation:r&&x?y.real?"correctPop .42s ease":"wrongBuzz .42s ease":"none"},children:[u.jsx("span",{style:{fontSize:26},children:y.emoji}),u.jsx("span",{style:{fontSize:10,fontWeight:700,textAlign:"center",lineHeight:1.3},children:y.text}),r&&u.jsx("span",{style:{fontSize:9,fontWeight:800,color:x&&y.real?c.green:x&&!y.real?c.red:!x&&y.real?c.yellow:c.gray},children:x&&y.real?"✓ CERTO":x&&!y.real?"✗ ERRADO":!x&&y.real?"← PERDEU":""})]},y.id)})}),r&&v.length>0&&u.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8,animation:"fadeUp .4s ease"},children:[u.jsx("div",{style:{color:c.teal,fontSize:11,fontWeight:800,letterSpacing:2},children:"💡 APRENDA COM OS ERROS"}),v.map(y=>u.jsxs("div",{style:{background:c.card,borderLeft:`3px solid ${y.real?c.yellow:c.red}`,borderRadius:"0 10px 10px 0",padding:"10px 12px"},children:[u.jsxs("div",{style:{fontSize:11,fontWeight:700,color:y.real?c.yellow:c.red,marginBottom:3},children:[y.emoji," ",y.text," ",y.real?"(é sintoma)":"(não é sintoma)"]}),u.jsx("div",{style:{fontSize:12,color:c.grayLt},children:y.tip})]},y.id))]}),r?u.jsx(tt,{onClick:()=>t(m,p),color:c.green,size:"lg",style:{width:"100%",color:"#000"},children:"CONTINUAR → RESULTADO FINAL"}):u.jsxs(tt,{onClick:()=>{if(n.size===s){const y=mo.filter(h=>h.real&&n.has(h.id)).length,x=mo.filter(h=>!h.real&&n.has(h.id)).length;y===5&&x===0?Je.levelUp():y>x?Je.correct():Je.wrong(),o(!0)}},color:c.red,size:"lg",style:{width:"100%",opacity:n.size<s?.4:1},children:["⚡ VERIFICAR RESPOSTAS ",n.size<s?`(${s-n.size} restantes)`:"→"]})]})}function cA({score:t,perfect:e,totalScore:n,playerName:i,onNext:r,onRestart:o}){const[s,a]=he.useState(0);return he.useEffect(()=>{e?Je.combo():Je.levelUp();const l=setTimeout(()=>a(1),600),d=setTimeout(()=>a(2),1400);return()=>{clearTimeout(l),clearTimeout(d)}},[]),u.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:18,animation:"fadeUp .4s ease"},children:[u.jsxs("div",{style:{textAlign:"center",background:`${c.red}11`,border:`1px solid ${c.red}33`,borderRadius:20,padding:"28px 20px",boxShadow:`0 0 40px ${c.red}18`},children:[u.jsx("div",{style:{display:"flex",justifyContent:"center",marginBottom:10},children:u.jsx(On,{mod:4,size:110,color:c.red})}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:13,letterSpacing:4,color:c.red,marginBottom:6},children:"JORNADA COMPLETA"}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:28,color:c.white,lineHeight:1.1,marginBottom:8},children:e?"EXPERT EM SINTOMAS!":"INVESTIGAÇÃO CONCLUÍDA"}),u.jsxs("p",{style:{color:c.grayLt,fontSize:13,lineHeight:1.6},children:["Você completou todos os 4 módulos do ",u.jsx("strong",{style:{color:c.white},children:"Pressão Quest"}),"!",u.jsx("br",{}),"Agora você sabe identificar riscos, histórico familiar, hábitos de prevenção e sintomas da hipertensão."]})]}),s>=1&&u.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,animation:"popIn .4s ease"},children:[u.jsxs("div",{style:{background:c.card,border:`1px solid ${c.yellow}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"},children:[u.jsx("div",{style:{color:c.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6},children:"PONTUAÇÃO TOTAL"}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:40,color:c.yellow,lineHeight:1},children:u.jsx(gi,{target:n})}),u.jsx("div",{style:{color:c.gray,fontSize:12},children:"4 módulos"})]}),u.jsxs("div",{style:{background:c.card,border:`1px solid ${c.purple}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"},children:[u.jsx("div",{style:{color:c.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6},children:"MÓDULO 4"}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:40,color:c.purple,lineHeight:1},children:u.jsx(gi,{target:t})}),u.jsx("div",{style:{color:c.gray,fontSize:12},children:"pts sintomas"})]})]}),s>=2&&u.jsxs("div",{style:{background:c.surface,borderLeft:`4px solid ${c.red}`,borderRadius:"0 14px 14px 0",padding:"14px 16px",animation:"fadeUp .4s ease"},children:[u.jsx("div",{style:{color:c.red,fontSize:13,fontWeight:800,marginBottom:6},children:"⚕️ Mensagem final"}),u.jsxs("p",{style:{color:c.grayLt,fontSize:13,lineHeight:1.7,margin:0},children:["A hipertensão afeta ",u.jsx("strong",{style:{color:c.white},children:"1 em cada 3 adultos"})," no Brasil — e muitos não sabem que têm. Meça sua pressão regularmente e, se notar esses sintomas, ",u.jsx("strong",{style:{color:c.yellow},children:"procure ajuda imediatamente"}),"."]})]}),u.jsx(aa,{mod:5,icon:"🔓",title:"MÓDULO 5 DESBLOQUEADO!",body:"Três histórias reais. Suas decisões determinam o que acontece.",color:c.orange,children:u.jsx(tt,{onClick:r,color:c.orange,size:"lg",style:{width:"100%"},children:"⚠️ MÓDULO 5 — CONSEQUÊNCIAS →"})})]})}const uA=[{id:"avc",icon:"🧠",title:"AVC",color:c.red,intro:"João, 45 anos. Pressão 180/110 mmHg há meses sem tratamento. Hoje tudo muda.",steps:[{sit:"João acorda com fraqueza no lado direito do corpo e fala embaralhada.",choices:[{t:"Deitar e esperar passar",dmg:40,ok:!1,fb:"❌ Cada minuto sem atendimento destrói neurônios. João perdeu função permanentemente."},{t:"Tomar analgésico e observar",dmg:25,ok:!1,fb:"⚠️ Analgésico não trata AVC. O atraso agravou o dano cerebral."},{t:"Ligar SAMU (192) agora",dmg:0,ok:!0,fb:"✅ O SAMU iniciou tratamento no caminho. Neurônios foram salvos."}]},{sit:"No hospital, o médico pergunta quando os sintomas começaram exatamente.",choices:[{t:'"Não sei ao certo…"',dmg:30,ok:!1,fb:"❌ Sem horário exato, o trombolítico não pode ser usado. Tratamento limitado."},{t:'"Vi no relógio — faz 2 horas"',dmg:0,ok:!0,fb:"✅ O trombolítico age até 4,5h. Saber o horário salvou João da paralisia permanente."},{t:'"É desde ontem"',dmg:40,ok:!1,fb:"❌ Com mais de 4,5h, o trombolítico é perigoso. João ficou com sequelas graves."}]}],lesson:"A HAS é responsável por 70% dos AVCs no Brasil. Controlar a PA reduz o risco em 41%."},{id:"infarto",icon:"💔",title:"Infarto",color:c.red,intro:"Ana, 52 anos. Hipertensa sem controle há 10 anos. Sente dor intensa no peito irradiando para o braço.",steps:[{sit:"Ana sente dor no peito, suor frio e náusea. PA: 200/120 mmHg.",choices:[{t:'"É estresse, vou respirar fundo"',dmg:35,ok:!1,fb:"❌ Ignorar infarto pode ser fatal. A dor isquêmica não passa sozinha."},{t:"Pedir carona para o hospital",dmg:15,ok:!1,fb:"⚠️ Melhor que esperar, mas o SAMU tem desfibrilador e começa o tratamento antes."},{t:"Ligar 192 e mastigar AAS disponível",dmg:0,ok:!0,fb:"✅ AAS inibe o coágulo. SAMU reduz o tempo até reperfusão. Ana sobreviveu!"}]},{sit:"No hospital, a família precisa autorizar cateterismo de urgência.",choices:[{t:"Pedir segunda opinião antes",dmg:30,ok:!1,fb:"❌ Cada minuto = músculo cardíaco morto. 'Tempo é músculo'."},{t:"Autorizar imediatamente",dmg:0,ok:!0,fb:"✅ Cateterismo em < 90 minutos salvou o coração de Ana."},{t:"Aguardar médico de confiança chegar",dmg:40,ok:!1,fb:"❌ A espera custou músculo cardíaco permanente."}]}],lesson:"Hipertensos têm 3× mais risco de infarto. Controlar a PA reduz o risco em 25%."},{id:"renal",icon:"🫘",title:"Insuf. Renal",color:c.orange,intro:"Pedro, 38 anos. Hipertenso sem medicação regular por 15 anos. Creatinina: 4.2 mg/dL (normal: até 1.2).",steps:[{sit:"Pedro tem apenas 20% de função renal. Médico prescreveu medicação e dieta.",choices:[{t:"Tomar remédio só quando sentir mal",dmg:40,ok:!1,fb:"❌ HAS destrói os rins silenciosamente. Sem medicação contínua, o dano acelera."},{t:"Seguir medicação + dieta rigorosa",dmg:0,ok:!0,fb:"✅ Controle rigoroso pode estabilizar a função renal e adiar a diálise."},{t:"Beber mais água para 'lavar os rins'",dmg:20,ok:!1,fb:"❌ Com insuficiência avançada, mais água sobrecarrega os rins doentes."}]},{sit:"Médico sugere preparo de fístula (acesso preventivo para diálise). Pedro resiste.",choices:[{t:"Recusar — tenho certeza que não vou precisar",dmg:35,ok:!1,fb:"❌ Sem fístula pronta, diálise de emergência é mais arriscada."},{t:"Aceitar e manter tratamento rigoroso",dmg:0,ok:!0,fb:"✅ Preparar acesso não é desistir. É estar pronto. Decisão sábia."},{t:"Pesquisar remédios naturais online",dmg:30,ok:!1,fb:"❌ Sem evidência e potencialmente nefrotóxicos. Situação piorou."}]}],lesson:"HAS é a 2ª causa de insuficiência renal no Brasil. Controle precoce pode evitar a diálise."},{id:"jovem_hta",icon:"🧑‍⚕️",title:"Hipertensão Jovem",color:c.amber,intro:"Bia, 16 anos. Na triagem escolar, PA: 155/100 mmHg. O médico quer investigar. O pai acha exagero.",steps:[{sit:"Médico confirma hipertensão. Pai de Bia diz: 'é nervo, vai passar'. Bia precisa decidir.",choices:[{t:"Concordar com o pai e ignorar",dmg:40,ok:!1,fb:"❌ HAS juvenil ignorada danifica coração, rins e cérebro silenciosamente por anos."},{t:"Pedir segunda opinião e investigar a causa",dmg:0,ok:!0,fb:"✅ Bia descobriu doença renal leve causando HAS. Tratamento precoce impediu danos permanentes."},{t:"Tomar remédio 1 mês e parar",dmg:25,ok:!1,fb:"⚠️ Abandonar o tratamento fez a pressão voltar ainda mais alta."}]},{sit:"Com tratamento, médico orienta mudanças de estilo de vida. Bia escolhe o que vai fazer.",choices:[{t:"Só tomar o remédio, sem mudar hábitos",dmg:20,ok:!1,fb:"⚠️ Remédio ajuda, mas sem mudança de hábitos a dose aumenta progressivamente."},{t:"Mudar a alimentação E manter a medicação",dmg:0,ok:!0,fb:"✅ Bia normalizou a PA em 6 meses e reduziu a dose do remédio pela metade!"},{t:"Parar o remédio quando se sentir bem",dmg:35,ok:!1,fb:"❌ HAS não tem sintoma. Sentir-se bem não significa estar controlada. Crise horas depois."}]}],lesson:"HAS em adolescentes é subestimada — afeta 5% dos jovens no Brasil. Diagnóstico precoce muda tudo."},{id:"crise_familiar",icon:"👨‍👩‍👧",title:"Crise em Casa",color:c.orange,intro:"Lucas, 15 anos. São 23h. Sua mãe hipertensa acorda com PA 190/115, dor na nuca e visão embaçada. O pai não está.",steps:[{sit:"São 23h. Mãe com PA muito alta, sintomas neurológicos. Lucas está sozinho com ela.",choices:[{t:"Dar o remédio dela e colocar pra dormir",dmg:35,ok:!1,fb:"❌ Crise hipertensiva com visão embaçada é emergência. Remédio em casa não é suficiente."},{t:"Ligar para o SAMU (192) imediatamente",dmg:0,ok:!0,fb:"✅ Lucas agiu certo! A mãe foi atendida em 12 minutos. Sem sequelas."},{t:"Esperar o pai chegar para decidir",dmg:40,ok:!1,fb:"❌ Esperar 40 min com PA 190/115 e sintomas neurológicos causou dano vascular."}]},{sit:"No hospital, médico pergunta os remédios que a mãe usa. Lucas não sabe de cabeça.",choices:[{t:"Dizer que não sabe nada",dmg:15,ok:!1,fb:"⚠️ Sem saber os remédios, equipe perdeu tempo valioso buscando informações."},{t:"Voltar em casa buscar as caixas dos remédios",dmg:5,ok:!1,fb:"⚠️ Útil, mas Lucas poderia ter fotografado antes de sair de casa."},{t:"Mostrar fotos das caixas salvas no celular",dmg:0,ok:!0,fb:"✅ Lucas tinha fotos! O médico ajustou o tratamento em segundos."}]}],lesson:"Salve fotos dos remédios de quem você ama. Em emergência, essa informação salva minutos — e vidas."},{id:"obesidade",icon:"⚖️",title:"Peso e Pressão",color:c.yellow,intro:"Rodrigo, 17 anos, sobrepeso. Médico detecta PA 148/95. 'Pré-hipertensão grave. Seu peso está afetando a pressão.'",steps:[{sit:"Médico recomenda perda de peso antes de remédios. Rodrigo decide como agir.",choices:[{t:"Fazer dieta radical para emagrecer rápido",dmg:25,ok:!1,fb:"⚠️ Dietas radicais causam efeito sanfona e estresse metabólico. PA ficou instável."},{t:"Acompanhamento com nutricionista + caminhada",dmg:0,ok:!0,fb:"✅ Perda de 8kg em 4 meses normalizou a PA de Rodrigo sem precisar de remédio!"},{t:"Ignorar — pressão assim não mata jovem",dmg:40,ok:!1,fb:"❌ Em 2 anos sem controle, Rodrigo desenvolveu hipertrofia cardíaca. Dano permanente."}]},{sit:"Colegas oferecem termogênicos 'para secar'. Rodrigo está tentado.",choices:[{t:"Tomar — é natural, não faz mal",dmg:30,ok:!1,fb:"❌ Termogênicos e estimulantes elevam PA. Com pré-HAS, o risco de crise é real."},{t:"Consultar o médico antes de qualquer coisa",dmg:0,ok:!0,fb:"✅ Médico explicou que os suplementos eram contraindicados. Rodrigo evitou uma crise."},{t:"Tomar só nos dias de academia",dmg:20,ok:!1,fb:"⚠️ Efeito cumulativo. Mesmo uso esporádico elevou a PA nos dias seguintes."}]}],lesson:"Obesidade é a principal causa de HAS em jovens. Perda de 5–10% do peso pode normalizar a pressão sem remédios."},{id:"energetico",icon:"🥤",title:"Maratona de Estudos",color:c.purple,intro:"Nina, 16 anos, vai virar a noite estudando para prova. Ela tomou dois energéticos e agora sente palpitação e dor de cabeça.",steps:[{sit:"Nina sente o coração acelerado, tremor e pressão 160/100 depois dos energéticos.",choices:[{t:"Tomar mais energético para não dormir",dmg:40,ok:!1,fb:"❌ Mais estimulante pode piorar palpitação, ansiedade e pressão. A situação ficou perigosa."},{t:"Parar os estimulantes, beber água e avisar um adulto",dmg:0,ok:!0,fb:"✅ Ela interrompeu o gatilho e teve ajuda para monitorar a pressão com segurança."},{t:"Tomar remédio de pressão da avó",dmg:35,ok:!1,fb:"❌ Remédio de outra pessoa pode causar queda brusca ou mascarar algo grave."}]},{sit:"A prova é amanhã. Nina precisa decidir como se organizar depois do susto.",choices:[{t:"Dormir poucas horas e compensar no fim de semana",dmg:25,ok:!1,fb:"⚠️ Sono ruim mantém estresse alto e pode repetir o ciclo."},{t:"Planejar estudo em blocos e dormir 8h",dmg:0,ok:!0,fb:"✅ Rotina, sono e menos cafeína protegem cérebro, aprendizado e pressão."},{t:"Usar pré-treino para estudar",dmg:35,ok:!1,fb:"❌ Pré-treino é estimulante. Não é ferramenta de estudo e pode elevar a PA."}]}],lesson:"Energetico não é estratégia de estudo. Cafeína em excesso pode elevar batimentos, ansiedade e pressão arterial."},{id:"gamer",icon:"🎮",title:"Rankeada Sem Pausa",color:c.navy,intro:"Caio, 15 anos, passou 7 horas jogando sem levantar, com salgadinho e refrigerante. À noite sente tontura e dor de cabeça.",steps:[{sit:"Caio está tonto, irritado e não bebeu água direito. A mãe quer medir a pressão.",choices:[{t:"Recusar porque 'é coisa de velho'",dmg:30,ok:!1,fb:"❌ Jovem também pode ter pressão alta. Ignorar atrasa cuidado."},{t:"Medir a pressão e fazer pausa",dmg:0,ok:!0,fb:"✅ Medir trouxe informação. Pausa, água e descanso ajudaram a controlar o susto."},{t:"Continuar jogando para terminar a partida",dmg:25,ok:!1,fb:"⚠️ Mais estresse, tela e sedentarismo prolongaram os sintomas."}]},{sit:"No dia seguinte, Caio quer manter os games sem prejudicar a saúde.",choices:[{t:"Pausas a cada hora, água e lanche melhor",dmg:0,ok:!0,fb:"✅ Dá para jogar e cuidar da saúde. Pausas reduzem sedentarismo e tensão."},{t:"Trocar água por refrigerante zero",dmg:15,ok:!1,fb:"⚠️ Pode reduzir açúcar, mas não resolve hidratação, sono e sedentarismo."},{t:"Jogar só de madrugada para não ser interrompido",dmg:35,ok:!1,fb:"❌ Virar a noite prejudica sono, estresse e controle da pressão."}]}],lesson:"O problema não é jogar. É juntar muitas horas sentado, pouco sono, sal, açúcar e zero pausas."},{id:"bullying",icon:"😟",title:"Pressão Emocional",color:c.purple,intro:"Lara, 14 anos, sofre comentários sobre seu corpo na escola. Ela começou a comer escondido e dormir mal.",steps:[{sit:"Lara sente ansiedade antes da aula, dor de cabeça e evita Educação Física.",choices:[{t:"Guardar tudo e faltar às aulas",dmg:35,ok:!1,fb:"❌ Isolamento aumenta sofrimento, sedentarismo e piora a rotina."},{t:"Conversar com adulto de confiança e pedir ajuda",dmg:0,ok:!0,fb:"✅ Apoio reduz estresse e abre caminho para proteger saúde mental e física."},{t:"Fazer dieta extrema por conta própria",dmg:30,ok:!1,fb:"❌ Dieta radical pode causar efeito sanfona, culpa e piora do estresse."}]},{sit:"A escola chama Lara para montar um plano de cuidado.",choices:[{t:"Atividade física gradual e acompanhamento",dmg:0,ok:!0,fb:"✅ Movimento com acolhimento melhora autoestima, sono e risco cardiovascular."},{t:"Tomar remédio para emagrecer sem médico",dmg:40,ok:!1,fb:"❌ Remédios e estimulantes sem orientação podem elevar pressão e trazer riscos sérios."},{t:"Só ignorar os comentários e seguir sozinha",dmg:20,ok:!1,fb:"⚠️ Ignorar sem rede de apoio deixa Lara vulnerável ao estresse crônico."}]}],lesson:"Saúde cardiovascular também passa por saúde mental, acolhimento e ambiente seguro."},{id:"sal_oculto",icon:"🍜",title:"Sódio Escondido",color:c.amber,intro:"Vitor, 16 anos, acha que não come sal porque quase não usa saleiro. Mas vive de macarrão instantâneo, embutidos e molhos prontos.",steps:[{sit:"Na consulta, a pressão de Vitor deu 150/95. O médico pergunta sobre alimentos industrializados.",choices:[{t:"Dizer que não usa sal e encerrar assunto",dmg:25,ok:!1,fb:"⚠️ O sal oculto dos industrializados continuou fora do radar."},{t:"Mostrar a rotina real de lanches e rótulos",dmg:0,ok:!0,fb:"✅ O médico identificou sódio escondido e orientou trocas possíveis."},{t:"Cortar água para 'não reter líquido'",dmg:35,ok:!1,fb:"❌ Desidratação não trata pressão alta e pode causar outros problemas."}]},{sit:"Vitor precisa escolher uma mudança para começar esta semana.",choices:[{t:"Trocar temperos prontos por alho, cebola e ervas",dmg:0,ok:!0,fb:"✅ Uma troca realista reduziu sódio sem deixar a comida sem sabor."},{t:"Comer miojo sem o caldo, mas todo dia",dmg:18,ok:!1,fb:"⚠️ Ajuda um pouco, mas ainda mantém ultraprocessado como base da rotina."},{t:"Usar molho shoyu para substituir sal",dmg:30,ok:!1,fb:"❌ Shoyu costuma ter muito sódio. A troca pode piorar."}]}],lesson:"Muito sódio não vem só do saleiro. Ele aparece em temperos prontos, embutidos, salgadinhos e refeições instantâneas."}];function dA({onStart:t}){return u.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:20,animation:"fadeUp .4s ease"},children:[u.jsxs("div",{style:{textAlign:"center",background:`${c.orange}11`,border:`1px solid ${c.orange}33`,borderRadius:20,padding:"28px 20px",boxShadow:`0 0 50px ${c.orange}15`},children:[u.jsx("div",{style:{display:"flex",justifyContent:"center",marginBottom:14,animation:"float 3s ease infinite"},children:u.jsx(On,{mod:5,size:150,color:c.orange})}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:13,letterSpacing:4,color:c.orange,marginBottom:8},children:"MÓDULO 5"}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:30,color:c.white,lineHeight:1.1,marginBottom:12},children:"CONSEQUÊNCIAS REAIS"}),u.jsxs("p",{style:{color:c.grayLt,fontSize:14,lineHeight:1.7},children:["Três histórias reais. Suas decisões determinam o que acontece.",u.jsx("br",{}),u.jsx("br",{}),"Cada escolha errada acumula dano ao corpo. Você está pronto?"]})]}),u.jsxs("div",{style:{background:c.card,borderRadius:14,padding:16,border:`1px solid ${c.border}`},children:[u.jsx("div",{style:{color:c.amber,fontSize:12,fontWeight:800,letterSpacing:2,marginBottom:10},children:"📋 COMO FUNCIONA"}),[["🎭","Você toma decisões em situações de emergência"],["💀","Escolhas erradas acumulam '% de dano'"],["✅","Escolhas certas salvam vidas"],["📊","Relatório final mostra o impacto das suas decisões"]].map(([e,n])=>u.jsxs("div",{style:{display:"flex",alignItems:"flex-start",gap:10,marginBottom:8},children:[u.jsx("span",{style:{fontSize:18,flexShrink:0},children:e}),u.jsx("span",{style:{color:c.grayLt,fontSize:13,lineHeight:1.5},children:n})]},n))]}),u.jsx(tt,{onClick:t,color:c.red,size:"lg",style:{width:"100%"},children:"💀 ENTRAR NAS HISTÓRIAS"})]})}function fA({onFinish:t}){const[e]=he.useState(()=>lf([...uA]).slice(0,3)),[n,i]=he.useState(0),[r,o]=he.useState(0),[s,a]=he.useState(0),[l,d]=he.useState(null),[f,m]=he.useState(!1),[p,g]=he.useState("intro"),v=e[n],y=v==null?void 0:v.steps[r],x=S=>{if(f)return;const M=v.steps[r].choices[S];M.ok?Je.correct():Je.wrong(),d(S),m(!0),a(w=>w+M.dmg)},h=()=>{r<v.steps.length-1?(o(S=>S+1),d(null),m(!1)):g("lesson")},_=()=>{n<e.length-1?(i(S=>S+1),o(0),d(null),m(!1),g("intro")):t(Math.max(0,60-s),s)};return u.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:14,animation:"fadeUp .4s ease"},children:[u.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[u.jsx(gn,{label:`Caso ${n+1}/${e.length}`,color:v.color}),u.jsx("div",{style:{marginLeft:"auto",background:`${c.red}22`,border:`1px solid ${c.red}44`,borderRadius:8,padding:"4px 10px"},children:u.jsxs("span",{style:{color:c.red,fontWeight:800,fontSize:13},children:["💀 ",s,"% dano"]})})]}),u.jsx(mi,{value:n*2+r,max:e.length*2,color:v.color}),p==="intro"&&u.jsxs("div",{style:{animation:"fadeUp .4s ease"},children:[u.jsxs("div",{style:{background:`${v.color}11`,border:`2px solid ${v.color}33`,borderRadius:16,padding:"20px 16px",marginBottom:14},children:[u.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,marginBottom:12},children:[u.jsx("span",{style:{fontSize:40},children:v.icon}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:20,color:v.color},children:v.title})]}),u.jsx("p",{style:{color:c.white,fontSize:14,lineHeight:1.7,margin:0},children:v.intro})]}),u.jsx(tt,{onClick:()=>g("playing"),color:v.color,size:"lg",style:{width:"100%"},children:"🎭 ENTRAR NO CASO"})]}),p==="playing"&&y&&u.jsxs("div",{style:{animation:"slideIn .35s ease"},children:[u.jsxs("div",{style:{background:c.card,border:`1px solid ${v.color}44`,borderRadius:16,padding:"18px 16px",marginBottom:14},children:[u.jsx("div",{style:{color:c.gray,fontSize:11,fontWeight:700,letterSpacing:2,marginBottom:8},children:"SITUAÇÃO"}),u.jsx("p",{style:{color:c.white,fontSize:15,fontWeight:600,lineHeight:1.5,margin:0},children:y.sit})]}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:9},children:y.choices.map((S,M)=>{let w=c.surface,A=`2px solid ${c.border}`,R=c.grayLt;return f?M===l&&S.ok?(w=`${c.green}22`,A=`2px solid ${c.green}`,R=c.white):M===l&&!S.ok?(w=`${c.red}22`,A=`2px solid ${c.red}`,R=c.white):S.ok?(w=`${c.green}11`,A=`2px solid ${c.green}55`):A=`2px solid ${c.border}44`:l===M&&(w=`${v.color}22`,A=`2px solid ${v.color}`,R=c.white),u.jsxs("button",{onClick:()=>x(M),style:{display:"flex",alignItems:"flex-start",gap:12,padding:"13px 15px",background:w,border:A,borderRadius:13,textAlign:"left",width:"100%",cursor:f?"default":"pointer",animation:f&&M===l?S.ok?"correctPop .45s ease":"wrongBuzz .42s ease":"none"},children:[u.jsx("div",{style:{width:28,height:28,borderRadius:8,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:12,background:f&&M===l&&S.ok?c.green:f&&M===l&&!S.ok?c.red:`${v.color}22`,border:`2px solid ${f&&M===l&&S.ok?c.green:f&&M===l&&!S.ok?c.red:v.color}`,color:f&&M===l?"#000":v.color},children:f&&M===l?S.ok?"✓":"✗":String.fromCharCode(65+M)}),u.jsx("span",{style:{color:R,fontWeight:l===M||f?700:500,fontSize:14,lineHeight:1.4},children:S.t})]},M)})}),f&&u.jsxs("div",{style:{animation:"fadeUp .3s ease",marginTop:12},children:[u.jsxs("div",{style:{background:y.choices[l].ok?`${c.green}15`:`${c.red}15`,border:`1px solid ${y.choices[l].ok?c.green:c.red}44`,borderRadius:12,padding:"12px 14px",marginBottom:10},children:[u.jsx("p",{style:{color:c.grayLt,fontSize:13,lineHeight:1.6,margin:0},children:y.choices[l].fb}),y.choices[l].dmg>0&&u.jsxs("div",{style:{color:c.red,fontWeight:800,fontSize:12,marginTop:6},children:["💀 +",y.choices[l].dmg,"% dano acumulado"]})]}),u.jsx(tt,{onClick:h,color:v.color,size:"lg",style:{width:"100%"},children:r<v.steps.length-1?"PRÓXIMA SITUAÇÃO →":"VER LIÇÃO →"})]})]}),p==="lesson"&&u.jsxs("div",{style:{animation:"fadeUp .4s ease"},children:[u.jsxs("div",{style:{background:`${v.color}11`,border:`2px solid ${v.color}33`,borderRadius:16,padding:"20px 16px",marginBottom:14},children:[u.jsx("div",{style:{fontSize:40,marginBottom:8},children:v.icon}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:16,color:v.color,marginBottom:10},children:"LIÇÃO DO CASO"}),u.jsx("p",{style:{color:c.grayLt,fontSize:14,lineHeight:1.7,margin:0},children:v.lesson})]}),u.jsx(tt,{onClick:_,color:n<e.length-1?c.teal:c.green,size:"lg",style:{width:"100%",color:"#000"},children:n<e.length-1?`PRÓXIMO: ${e[n+1].title} →`:"📊 VER RELATÓRIO DE DANO →"})]})]})}function pA({score:t,totalDamage:e,totalScore:n,onNext:i}){const[r,o]=he.useState(0);he.useEffect(()=>{e===0?Je.combo():Je.levelUp();const l=setTimeout(()=>o(1),600);return()=>clearTimeout(l)},[]);const s=e===0?c.green:e<=40?c.yellow:e<=80?c.orange:c.red,a=e===0?"ZERO DANO — PERFEITO!":e<=40?"DANO LEVE":e<=80?"DANO MODERADO":"DANO GRAVE";return u.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:18,animation:"fadeUp .4s ease"},children:[u.jsxs("div",{style:{textAlign:"center",background:`${s}11`,border:`2px solid ${s}33`,borderRadius:20,padding:"28px 20px"},children:[u.jsx("div",{style:{display:"flex",justifyContent:"center",marginBottom:10},children:u.jsx(On,{mod:5,size:110,color:c.orange})}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:13,letterSpacing:4,color:s,marginBottom:6},children:"RELATÓRIO DE DANO"}),u.jsxs("div",{style:{fontFamily:"Impact,sans-serif",fontSize:48,color:s,lineHeight:1,marginBottom:4},children:[e,"%"]}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:16,color:s,marginBottom:12},children:a}),u.jsx("p",{style:{color:c.grayLt,fontSize:13,lineHeight:1.6},children:e===0?"Suas decisões foram perfeitas. Nenhuma vida foi comprometida.":e<=40?"Algumas escolhas atrasaram o atendimento, mas o impacto foi controlável.":e<=80?"Decisões erradas causaram dano significativo. Na vida real, isso muda o prognóstico.":"Acúmulo grave de decisões erradas. Cada minuto e cada escolha têm consequências reais."})]}),r>=1&&u.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,animation:"popIn .4s ease"},children:[u.jsxs("div",{style:{background:c.card,border:`1px solid ${c.yellow}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"},children:[u.jsx("div",{style:{color:c.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6},children:"PONTOS M5"}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:40,color:c.yellow,lineHeight:1},children:u.jsx(gi,{target:t})})]}),u.jsxs("div",{style:{background:c.card,border:`1px solid ${s}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"},children:[u.jsx("div",{style:{color:c.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6},children:"DANO ACUMULADO"}),u.jsxs("div",{style:{fontFamily:"Impact,sans-serif",fontSize:40,color:s,lineHeight:1},children:[e,"%"]})]})]}),u.jsx(aa,{mod:6,icon:"🔓",title:"MÓDULO 6 DESBLOQUEADO!",body:"Hora de agir: monte o plano de ação para ajudar sua família.",color:c.teal,children:u.jsx(tt,{onClick:i,color:c.teal,size:"lg",style:{width:"100%",color:"#000"},children:"🌍 MÓDULO 6 — AGIR NA FAMÍLIA →"})})]})}const Ps=[{id:1,icon:"🩺",title:"Ir ao posto de saúde",desc:"Leve sua família à UBS (Unidade Básica de Saúde) para medir a pressão arterial. O serviço é gratuito pelo SUS em todo o Brasil.",commitment:"Me comprometo a levar minha família à UBS este mês",color:c.teal},{id:2,icon:"🧂",title:"Cozinhar com menos sal",desc:"Proponha receitas com menos sódio em casa. Use temperos naturais como alho, cebola, orégano e limão no lugar do sal.",commitment:"Me comprometo a ajudar a cozinhar com menos sal",color:c.green},{id:3,icon:"🚶",title:"Caminhar junto em família",desc:"Convide seus familiares para caminhar 30 minutos, pelo menos 3 vezes por semana. A atividade física em grupo é mais fácil de manter.",commitment:"Me comprometo a caminhar com minha família 3x/semana",color:c.amber},{id:4,icon:"💬",title:"Conversar sobre o histórico",desc:"Pergunte aos seus pais e avós sobre doenças da família. Conhecer o histórico é o primeiro passo para a prevenção.",commitment:"Me comprometo a conversar com minha família sobre saúde",color:c.purple},{id:5,icon:"📱",title:"Compartilhar o que aprendi",desc:"Use suas redes sociais para conscientizar amigos e colegas sobre hipertensão. Você pode salvar vidas com informação!",commitment:"Me comprometo a compartilhar sobre hipertensão nas redes",color:c.navy},{id:6,icon:"💊",title:"Ajudar com a medicação",desc:"Se alguém na família usa remédio para pressão, ajude a lembrar de tomar. A adesão ao tratamento é um dos maiores desafios.",commitment:"Me comprometo a ajudar minha família com o tratamento",color:c.red}];function hA({onStart:t}){return u.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:20,animation:"fadeUp .4s ease"},children:[u.jsxs("div",{style:{textAlign:"center",background:`${c.teal}11`,border:`1px solid ${c.teal}33`,borderRadius:20,padding:"28px 20px",boxShadow:`0 0 50px ${c.teal}15`},children:[u.jsx("div",{style:{display:"flex",justifyContent:"center",marginBottom:14,animation:"float 3s ease infinite"},children:u.jsx(On,{mod:6,size:150,color:c.teal})}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:13,letterSpacing:4,color:c.teal,marginBottom:8},children:"MÓDULO 6"}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:30,color:c.white,lineHeight:1.1,marginBottom:12},children:"COMO AJUDAR MINHA FAMÍLIA"}),u.jsxs("p",{style:{color:c.grayLt,fontSize:14,lineHeight:1.7},children:["Você aprendeu sobre riscos, sintomas e consequências.",u.jsx("br",{}),u.jsx("br",{}),"Agora é hora de agir! Monte seu plano de ação familiar."]})]}),u.jsxs("div",{style:{background:c.card,borderRadius:14,padding:16,border:`1px solid ${c.border}`},children:[u.jsx("div",{style:{color:c.amber,fontSize:12,fontWeight:800,letterSpacing:2,marginBottom:10},children:"📋 COMO FUNCIONA"}),[["🤝","Veja 6 ações concretas que você pode fazer"],["✅","Clique em 'Me comprometo!' em cada uma"],["⭐","+15 pontos por compromisso assumido"],["🏆","Leve seu plano para a vida real!"]].map(([e,n])=>u.jsxs("div",{style:{display:"flex",alignItems:"flex-start",gap:10,marginBottom:8},children:[u.jsx("span",{style:{fontSize:18,flexShrink:0},children:e}),u.jsx("span",{style:{color:c.grayLt,fontSize:13,lineHeight:1.5},children:n})]},n))]}),u.jsx(tt,{onClick:t,color:c.teal,size:"lg",style:{width:"100%",color:"#000"},children:"🏥 VER MEU PLANO DE AÇÃO"})]})}function mA({onFinish:t}){const[e,n]=he.useState(new Set),i=e.size*15,r=e.size===Ps.length,o=s=>n(a=>{const l=new Set(a);return l.has(s)||(Je.correct(),l.add(s)),l});return u.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:14,animation:"fadeUp .4s ease"},children:[u.jsxs("div",{style:{textAlign:"center"},children:[u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:20,color:c.teal,letterSpacing:2},children:"🏥 PLANO DE AÇÃO FAMILIAR"}),u.jsxs("div",{style:{color:c.gray,fontSize:13,marginTop:4},children:[e.size," compromissos assumidos · ",i," pts"]})]}),u.jsx(mi,{value:e.size,max:Ps.length,color:c.teal}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:Ps.map(s=>{const a=e.has(s.id);return u.jsxs("div",{style:{background:a?`${s.color}11`:c.card,border:`2px solid ${a?s.color+"55":c.border}`,borderRadius:16,padding:"16px",transition:"all .3s",boxShadow:a?`0 0 14px ${s.color}22`:"none",animation:a?"correctPop .38s ease":"none"},children:[u.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,marginBottom:10},children:[u.jsx("span",{style:{fontSize:32},children:s.icon}),u.jsx("div",{style:{fontWeight:800,fontSize:15,color:a?s.color:c.white},children:s.title}),a&&u.jsx("span",{style:{marginLeft:"auto",color:s.color,fontSize:14,fontWeight:800},children:"✓ +15"})]}),u.jsx("p",{style:{color:c.grayLt,fontSize:13,lineHeight:1.6,margin:"0 0 12px"},children:s.desc}),a?u.jsxs("div",{style:{background:`${s.color}22`,border:`1px solid ${s.color}44`,borderRadius:10,padding:"10px 14px",color:s.color,fontWeight:700,fontSize:13,textAlign:"center"},children:["✅ ",s.commitment]}):u.jsxs(tt,{onClick:()=>o(s.id),color:s.color,style:{width:"100%",color:"#000",fontSize:13},children:["🤝 ",s.commitment]})]},s.id)})}),e.size>0&&u.jsx(tt,{onClick:()=>t(i,e.size),color:r?c.green:c.amber,size:"lg",style:{width:"100%",color:"#000",animation:"popIn .4s ease"},children:r?"🎯 QUIZ FINAL →":`🎯 CONTINUAR COM ${e.size} COMPROMISSO${e.size>1?"S":""} →`})]})}const gA=[{id:"m1a",module:"Módulo 1",moduleColor:c.red,icon:"❤️",q:"Qual desses hábitos aumenta MAIS o risco de hipertensão?",opts:["Comer pouca fruta","Fumar cigarro","Dormir 8 horas por dia","Praticar esportes"],correct:1,exp:"O cigarro contrai os vasos imediatamente, elevando a PA em 10–20 mmHg por 30 min após cada cigarro."},{id:"m1b",module:"Módulo 1",moduleColor:c.red,icon:"❤️",q:"Qual é o valor de pressão arterial considerado NORMAL para um adolescente saudável?",opts:["180/100 mmHg","140/90 mmHg","120/80 mmHg","100/60 mmHg"],correct:2,exp:"120/80 mmHg é o valor ideal. Acima de 130/80 já é considerado elevado — mesmo em adolescentes."},{id:"m1c",module:"Módulo 1",moduleColor:c.red,icon:"❤️",q:"Por que adolescentes com obesidade têm maior risco de hipertensão?",opts:["Porque não praticam esportes","Porque o tecido adiposo libera substâncias que elevam a PA","Porque dormem tarde","Porque ficam muito no celular"],correct:1,exp:"O tecido adiposo produz hormônios inflamatórios e ativa o sistema nervoso simpático, elevando diretamente a pressão arterial."},{id:"m1d",module:"Módulo 1",moduleColor:c.red,icon:"❤️",q:"Qual hábito ajuda a descobrir cedo se a pressão está alta?",opts:["Medir a pressão periodicamente","Evitar beber água","Tomar energético antes da escola","Comer mais sal no almoço"],correct:0,exp:"Medir a pressão de tempos em tempos é essencial porque a hipertensão pode não causar sintomas no começo."},{id:"m1e",module:"Módulo 1",moduleColor:c.red,icon:"❤️",q:"Qual combinação aumenta o risco de pressão alta em adolescentes?",opts:["Sono adequado e esporte","Ultraprocessados, sedentarismo e pouco sono","Frutas, água e caminhada","Consulta anual e alimentação equilibrada"],correct:1,exp:"Sódio em excesso, pouca atividade física e sono ruim somam risco cardiovascular desde a adolescência."},{id:"m1f",module:"Módulo 1",moduleColor:c.red,icon:"❤️",q:"Por que o consumo frequente de energéticos merece atenção?",opts:["Porque sempre hidrata melhor que água","Porque pode elevar frequência cardíaca e pressão","Porque reduz o sódio do corpo","Porque cura dor de cabeça"],correct:1,exp:"Energéticos têm cafeína e estimulantes que podem elevar os batimentos e a pressão, especialmente em excesso."},{id:"m1g",module:"Módulo 1",moduleColor:c.red,icon:"❤️",q:"Qual situação merece medir a pressão e contar para um adulto?",opts:["Dor de cabeça forte, tontura e palpitação","Vontade de ouvir música","Fome antes do almoço","Sono depois da aula"],correct:0,exp:"Sintomas fortes ou diferentes do normal merecem atenção, principalmente se vierem com histórico familiar ou hábitos de risco."},{id:"m1h",module:"Módulo 1",moduleColor:c.red,icon:"❤️",q:"Qual hábito diário protege mais contra pressão alta?",opts:["Adicionar mais sal antes de provar","Dormir bem, se movimentar e comer melhor","Ficar sentado para economizar energia","Tomar estimulante para render mais"],correct:1,exp:"Pressão saudável depende de rotina: sono, movimento, alimentação com menos sódio e acompanhamento quando necessário."},{id:"m2a",module:"Módulo 2",moduleColor:c.amber,icon:"🧬",q:"Se seu pai E sua mãe têm hipertensão, o que isso significa para você?",opts:["Nada — apenas hábitos importam","Risco aumentado por herança genética","Zero risco se fizer exercícios","Risco só se for obeso"],correct:1,exp:"Pais hipertensos conferem peso genético 1.4× maior. Histórico bilateral aumenta muito o risco herdado."},{id:"m2b",module:"Módulo 2",moduleColor:c.amber,icon:"🧬",q:"O que é a 'herança genética' no contexto da hipertensão?",opts:["Dívidas da família","Tendência de desenvolver HAS transmitida pelos genes","Dinheiro herdado","Histórico escolar dos pais"],correct:1,exp:"Genes que predispõem à HAS são transmitidos entre gerações. Conhecer o histórico familiar é o primeiro passo para a prevenção."},{id:"m2c",module:"Módulo 2",moduleColor:c.amber,icon:"🧬",q:"Além da genética, o que mais a família transmite que influencia a hipertensão?",opts:["Trauma de infância","Hábitos alimentares e de vida aprendidos em casa","Tipo sanguíneo","Cor dos olhos"],correct:1,exp:"Famílias compartilham ambiente, alimentação e hábitos. Esses comportamentos aprendidos têm tanto impacto quanto a genética."},{id:"m2d",module:"Módulo 2",moduleColor:c.amber,icon:"🧬",q:"Qual informação familiar é mais útil para prevenir hipertensão?",opts:["Histórico de pressão alta, AVC, infarto e diabetes","Marca de celular dos familiares","Time de futebol da família","Altura exata dos primos"],correct:0,exp:"Conhecer doenças cardiovasculares na família ajuda a identificar risco aumentado e agir mais cedo."},{id:"m2e",module:"Módulo 2",moduleColor:c.amber,icon:"🧬",q:"Se há hipertensão na família, qual atitude é melhor?",opts:["Ignorar porque é inevitável","Monitorar, melhorar hábitos e procurar orientação","Tomar remédio sem consulta","Parar todas as atividades físicas"],correct:1,exp:"Histórico familiar aumenta risco, mas hábitos saudáveis e acompanhamento reduzem muito a chance de complicações."},{id:"m2f",module:"Módulo 2",moduleColor:c.amber,icon:"🧬",q:"Por que conversar com avós e pais sobre saúde ajuda?",opts:["Porque substitui consulta médica","Porque revela padrões de risco que podem se repetir","Porque muda instantaneamente seus genes","Porque evita qualquer exame"],correct:1,exp:"A conversa familiar revela pistas importantes para prevenção, como hipertensão, AVC e doenças cardíacas precoces."},{id:"m2g",module:"Módulo 2",moduleColor:c.amber,icon:"🧬",q:"Qual pergunta é útil para mapear risco familiar?",opts:["Alguém mede pressão ou usa remédio para pressão?","Qual série todo mundo assiste?","Quem tem o celular mais novo?","Quem dorme mais tarde nas férias?"],correct:0,exp:"Perguntar sobre pressão, remédios, AVC, infarto e diabetes ajuda a entender o risco familiar."},{id:"m2h",module:"Módulo 2",moduleColor:c.amber,icon:"🧬",q:"Se a família tem muito caso de hipertensão, o que isso muda?",opts:["Nada, porque adolescente nunca tem risco","Mostra que vale prevenir e medir mais cedo","Obriga todos a tomar o mesmo remédio","Impede qualquer esporte"],correct:1,exp:"Histórico familiar não é sentença, mas é sinal para cuidar antes: medir, conversar com profissionais e melhorar hábitos."},{id:"m3a",module:"Módulo 3",moduleColor:c.green,icon:"🛡️",q:"Qual dieta foi criada especificamente para combater a hipertensão?",opts:["Dieta Keto","Dieta DASH","Dieta Paleolítica","Jejum Intermitente"],correct:1,exp:"A dieta DASH (Dietary Approaches to Stop Hypertension) reduz a PA em até 11 mmHg. Rica em frutas, vegetais e pobre em sódio."},{id:"m3b",module:"Módulo 3",moduleColor:c.green,icon:"🛡️",q:"Quantos minutos de exercício moderado por semana são recomendados para reduzir o risco de HAS?",opts:["30 minutos","60 minutos","150 minutos","500 minutos"],correct:2,exp:"A OMS recomenda 150 min/semana de atividade moderada — equivale a apenas 30 minutos, 5 dias por semana!"},{id:"m3c",module:"Módulo 3",moduleColor:c.green,icon:"🛡️",q:"Qual alimento protege ativamente contra a hipertensão por ser rico em potássio?",opts:["Salsicha","Banana","Refrigerante diet","Macarrão instantâneo"],correct:1,exp:"O potássio da banana relaxa os vasos e neutraliza parte do efeito do sódio. Banana diária = aliada do coração!"},{id:"m3d",module:"Módulo 3",moduleColor:c.green,icon:"🛡️",q:"Qual troca ajuda a reduzir o sódio no dia a dia?",opts:["Temperos naturais no lugar de temperos prontos","Mais salgadinho no lanche","Miojo com todo o sachê","Refrigerante no lugar de água"],correct:0,exp:"Temperos naturais como alho, cebola, limão e ervas dão sabor com menos sódio."},{id:"m3e",module:"Módulo 3",moduleColor:c.green,icon:"🛡️",q:"Qual prática ajuda sono e pressão ao mesmo tempo?",opts:["Usar celular até dormir","Criar rotina de sono e reduzir tela à noite","Virar a noite estudando sempre","Tomar energético de madrugada"],correct:1,exp:"Sono regular e menos tela à noite reduzem estresse fisiológico e ajudam no controle da pressão."},{id:"m3f",module:"Módulo 3",moduleColor:c.green,icon:"🛡️",q:"Qual é uma meta simples de movimento para começar?",opts:["Ficar sentado o dia todo","Caminhar 30 minutos em vários dias da semana","Fazer só um treino por ano","Evitar educação física"],correct:1,exp:"Caminhadas regulares já contam como atividade física e ajudam coração, vasos e controle de peso."},{id:"m3g",module:"Módulo 3",moduleColor:c.green,icon:"🛡️",q:"Qual escolha é melhor antes de dormir?",opts:["Energetico para estudar mais","Diminuir telas e manter rotina de sono","Salgadinho bem salgado","Virar a noite no celular"],correct:1,exp:"Sono regular reduz estresse fisiológico e ajuda o corpo a regular pressão, fome e energia."},{id:"m3h",module:"Módulo 3",moduleColor:c.green,icon:"🛡️",q:"Qual lanche combina melhor com prevenção?",opts:["Fruta e água","Salgadinho com refrigerante","Miojo com sachê completo","Embutido com molho pronto"],correct:0,exp:"Frutas, água e comida menos processada ajudam a reduzir açúcar, sódio e excesso de calorias."},{id:"m4a",module:"Módulo 4",moduleColor:c.red,icon:"🔍",q:"Qual é o sintoma mais clássico de uma crise hipertensiva severa?",opts:["Febre alta","Tosse seca intensa","Dor de cabeça forte na nuca","Coceira na pele"],correct:2,exp:"A cefaleia occipital (nuca) é o sintoma mais característico da hipertensão severa, especialmente ao acordar."},{id:"m4b",module:"Módulo 4",moduleColor:c.red,icon:"🔍",q:"Por que a hipertensão é chamada de 'assassina silenciosa'?",opts:["Porque mata à noite","Porque não tem sintomas na maioria dos casos","Porque é discreta nas consultas","Porque só aparece em idosos"],correct:1,exp:"Cerca de 75% dos hipertensos não sabem que têm a doença. Sem sintomas visíveis, a PA alta danifica órgãos silenciosamente por anos."},{id:"m4c",module:"Módulo 4",moduleColor:c.red,icon:"🔍",q:"Qual sintoma NÃO é associado à hipertensão severa?",opts:["Dor de cabeça na nuca","Visão embaçada","Tontura","Febre acima de 39°C"],correct:3,exp:"Febre não é sintoma de HAS. Os sinais de crise hipertensiva incluem cefaleia occipital, visão turva, tontura e sangramento nasal."},{id:"m4d",module:"Módulo 4",moduleColor:c.red,icon:"🔍",q:"O que torna a hipertensão perigosa mesmo sem sintomas?",opts:["Ela pode danificar vasos e órgãos lentamente","Ela muda a cor da pele","Ela sempre dá febre","Ela só aparece durante esportes"],correct:0,exp:"A pressão alta pode machucar coração, rins, cérebro e olhos por muito tempo antes de gerar sinais claros."},{id:"m4e",module:"Módulo 4",moduleColor:c.red,icon:"🔍",q:"Qual sinal pode aparecer em uma crise hipertensiva?",opts:["Visão embaçada ou dor forte na cabeça","Crescimento instantâneo","Cabelo ficando branco","Alergia a frutas"],correct:0,exp:"Visão embaçada, dor forte na cabeça, tontura e falta de ar podem indicar situação de alerta."},{id:"m4f",module:"Módulo 4",moduleColor:c.red,icon:"🔍",q:"Qual é a melhor forma de confirmar pressão alta?",opts:["Adivinhar pelos sintomas","Medir com aparelho adequado e repetir quando necessário","Olhar a cor dos olhos","Contar quantas horas usou celular"],correct:1,exp:"A confirmação depende de medidas corretas da pressão, idealmente com orientação de profissional de saúde."},{id:"m4g",module:"Módulo 4",moduleColor:c.red,icon:"🔍",q:"Qual frase sobre sintomas de hipertensão está correta?",opts:["Sempre dá sintoma forte","Pode não dar sintoma por muito tempo","Só dá coceira","Só aparece quando a pessoa corre"],correct:1,exp:"A hipertensão muitas vezes é silenciosa. Por isso medir a pressão é tão importante."},{id:"m4h",module:"Módulo 4",moduleColor:c.red,icon:"🔍",q:"Qual conjunto de sinais pede atenção urgente?",opts:["Dor no peito, falta de ar e confusão","Unha grande e cabelo seco","Fome e sono depois da escola","Vontade de jogar"],correct:0,exp:"Dor no peito, falta de ar, confusão, fraqueza em um lado do corpo ou visão alterada podem indicar emergência."},{id:"m5a",module:"Módulo 5",moduleColor:c.orange,icon:"⚠️",q:"Qual é a consequência mais grave da hipertensão não controlada no cérebro?",opts:["Dor de cabeça crônica","Perda de memória leve","AVC (derrame cerebral)","Alergia cerebral"],correct:2,exp:"O AVC é a consequência mais grave — a HAS é responsável por 70% dos AVCs no Brasil."},{id:"m5b",module:"Módulo 5",moduleColor:c.orange,icon:"⚠️",q:"Quantos AVCs no Brasil têm hipertensão como principal fator de risco?",opts:["20%","45%","70%","95%"],correct:2,exp:"70% dos AVCs têm HAS como principal causa. Controlar a PA sistólica em 10 mmHg reduz o risco em 41%."},{id:"m5c",module:"Módulo 5",moduleColor:c.orange,icon:"⚠️",q:"O que pode acontecer com os olhos de quem tem hipertensão severa sem controle?",opts:["Mudança de cor dos olhos","Danos na retina podendo causar cegueira","Necessidade de óculos mais fortes","Olhos permanentemente avermelhados"],correct:1,exp:"A retinopatia hipertensiva danifica os vasos da retina, podendo causar perda parcial ou total da visão. Uma das complicações mais graves da HAS."},{id:"m5d",module:"Módulo 5",moduleColor:c.orange,icon:"⚠️",q:"Qual órgão pode ser afetado pela hipertensão além do coração?",opts:["Rins","Cabelo","Unhas apenas","Dentes de leite"],correct:0,exp:"Os rins têm muitos vasos pequenos e podem ser danificados pela pressão alta persistente."},{id:"m5e",module:"Módulo 5",moduleColor:c.orange,icon:"⚠️",q:"Como a hipertensão prejudica o coração com o tempo?",opts:["Faz o coração trabalhar contra mais pressão","Faz o coração virar músculo do braço","Impede qualquer batimento","Sempre causa febre"],correct:0,exp:"Com pressão alta, o coração precisa fazer mais força para bombear sangue, o que pode causar sobrecarga."},{id:"m5f",module:"Módulo 5",moduleColor:c.orange,icon:"⚠️",q:"Qual é a melhor ideia sobre as consequências da hipertensão?",opts:["Só importam depois dos 80 anos","Podem ser prevenidas com controle e hábitos desde cedo","Não atingem adolescentes nunca","Desaparecem com refrigerante diet"],correct:1,exp:"Prevenção precoce reduz risco de AVC, infarto, doença renal e danos nos olhos ao longo da vida."},{id:"m5g",module:"Módulo 5",moduleColor:c.orange,icon:"⚠️",q:"Por que cuidar da pressão ainda jovem importa?",opts:["Porque dano nos vasos pode acumular com o tempo","Porque pressão alta melhora com mais sal","Porque só vale para atletas","Porque evita precisar dormir"],correct:0,exp:"Pressão alta repetida machuca vasos e órgãos aos poucos. Quanto antes cuidar, menor o risco futuro."},{id:"m5h",module:"Módulo 5",moduleColor:c.orange,icon:"⚠️",q:"Qual consequência pode aparecer quando a pressão fica alta por anos?",opts:["Rins sobrecarregados e coração mais exigido","Visão noturna de super-herói","Crescimento mais rápido","Imunidade perfeita"],correct:0,exp:"Hipertensão persistente pode afetar rins, coração, cérebro e olhos."},{id:"m6a",module:"Módulo 6",moduleColor:c.teal,icon:"🏥",q:"Onde você pode medir a pressão arterial GRATUITAMENTE no Brasil?",opts:["Só em hospitais particulares","Na UBS (Unidade Básica de Saúde)","Apenas com receita médica","Só em laboratórios especializados"],correct:1,exp:"As UBSs (postos de saúde do SUS) oferecem medição gratuita em todo o Brasil — sem precisar de receita."},{id:"m6b",module:"Módulo 6",moduleColor:c.teal,icon:"🏥",q:"Qual é o número correto para chamar o SAMU no Brasil?",opts:["190","192","193","197"],correct:1,exp:"192 é o número do SAMU. Funciona 24h, gratuitamente, em todo o Brasil. Salve agora no seu celular!"},{id:"m6c",module:"Módulo 6",moduleColor:c.teal,icon:"🏥",q:"Ao perceber que alguém está em crise hipertensiva, o que NÃO se deve fazer?",opts:["Manter a pessoa deitada e calma","Ligar para o SAMU (192)","Dar os remédios prescritos se consciente","Dar aspirina para 'diluir o sangue'"],correct:3,exp:"Aspirina não trata crise hipertensiva. O correto é manter calma, chamar o SAMU e dar apenas os remédios já prescritos para HAS."},{id:"m6d",module:"Módulo 6",moduleColor:c.teal,icon:"🏥",q:"Quem pode ajudar a acompanhar pressão alta na comunidade?",opts:["UBS, equipe de saúde e familiares","Apenas influenciadores","Só lojas de suplemento","Ninguém, deve ser segredo"],correct:0,exp:"UBS, profissionais de saúde e rede familiar ajudam no acompanhamento e na adesão aos cuidados."},{id:"m6e",module:"Módulo 6",moduleColor:c.teal,icon:"🏥",q:"Qual atitude é correta ao ajudar alguém com pressão alta?",opts:["Incentivar acompanhamento e hábitos saudáveis","Mandar parar remédio sozinho","Oferecer muito sal para animar","Esconder sintomas graves"],correct:0,exp:"Apoio prático, acompanhamento e hábitos saudáveis são formas seguras de ajudar."},{id:"m6f",module:"Módulo 6",moduleColor:c.teal,icon:"🏥",q:"Quando há dor no peito, falta de ar ou confusão mental junto com pressão muito alta, o que fazer?",opts:["Esperar passar jogando videogame","Procurar ajuda urgente ou chamar o SAMU 192","Tomar qualquer remédio de outra pessoa","Fazer exercício intenso"],correct:1,exp:"Sinais graves junto com pressão alta pedem atendimento urgente. No Brasil, o SAMU atende pelo 192."},{id:"m6g",module:"Módulo 6",moduleColor:c.teal,icon:"🏥",q:"Qual atitude ajuda sua família de forma segura?",opts:["Guardar foto dos remédios usados pelos familiares","Misturar remédios para fazer efeito rápido","Mandar parar tratamento quando melhorar","Trocar consulta por dicas de internet"],correct:0,exp:"Saber quais remédios a pessoa usa ajuda muito em emergências e consultas."},{id:"m6h",module:"Módulo 6",moduleColor:c.teal,icon:"🏥",q:"Qual é um bom jeito de virar multiplicador de saúde?",opts:["Compartilhar informação confiável e incentivar medição","Assustar todo mundo com fake news","Prometer cura rápida","Receitar remédio para amigos"],correct:0,exp:"Adolescente também pode ajudar: falar sobre prevenção, orientar a medir pressão e buscar serviços de saúde."}];function Mu(){return["Módulo 1","Módulo 2","Módulo 3","Módulo 4","Módulo 5","Módulo 6"].map(e=>{const n=gA.filter(i=>i.module===e);return n[Math.floor(Math.random()*n.length)]})}function xA({finalQuiz:t,onStart:e}){return u.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:20,animation:"fadeUp .4s ease"},children:[u.jsxs("div",{style:{textAlign:"center",background:`${c.purple}11`,border:`1px solid ${c.purple}33`,borderRadius:20,padding:"28px 20px",boxShadow:`0 0 50px ${c.purple}15`},children:[u.jsx("div",{style:{fontSize:64,marginBottom:12,animation:"hb 1.4s ease infinite"},children:"🎯"}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:13,letterSpacing:4,color:c.purple,marginBottom:8},children:"QUIZ FINAL"}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:30,color:c.white,lineHeight:1.1,marginBottom:12},children:"DESAFIO DO MESTRE"}),u.jsx("p",{style:{color:c.grayLt,fontSize:14,lineHeight:1.7},children:"Uma pergunta de cada módulo para testar tudo que você aprendeu. Você está pronto?"})]}),u.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8},children:t.map(n=>u.jsxs("div",{style:{background:c.surface,border:`1px solid ${n.moduleColor}33`,borderRadius:12,padding:"10px 8px",textAlign:"center"},children:[u.jsx("div",{style:{fontSize:20},children:n.icon}),u.jsx("div",{style:{color:n.moduleColor,fontWeight:800,fontSize:11},children:n.module})]},n.id))}),u.jsx("div",{style:{background:c.card,borderRadius:14,padding:14,border:`1px solid ${c.border}`},children:[["🎯","6 perguntas — uma de cada módulo"],["✅","Acerto: +20 pontos"],["❌","Erro: feedback educativo"],["🏆","Acerte tudo: título MESTRE DA SAÚDE"]].map(([n,i])=>u.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:8},children:[u.jsx("span",{style:{fontSize:16,flexShrink:0},children:n}),u.jsx("span",{style:{color:c.grayLt,fontSize:13},children:i})]},i))}),u.jsx(tt,{onClick:e,color:c.purple,size:"lg",style:{width:"100%"},children:"🎯 INICIAR QUIZ FINAL"})]})}function vA({finalQuiz:t,onFinish:e}){const[n,i]=he.useState(0),[r,o]=he.useState([]),[s,a]=he.useState(null),[l,d]=he.useState(!1),f=t[n],m=s===(f==null?void 0:f.correct),p=v=>{l||(v===f.correct?Je.correct():Je.wrong(),a(v),d(!0))},g=()=>{const v=[...r,{qi:n,sel:s,correct:s===f.correct}];if(o(v),n<t.length-1)i(y=>y+1),a(null),d(!1);else{const y=v.filter(x=>x.correct).length*20;e(y,v)}};return f?u.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:14,animation:"slideIn .35s ease"},children:[u.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[u.jsx(gn,{label:f.module,color:f.moduleColor}),u.jsxs("span",{style:{color:c.gray,fontSize:13,marginLeft:"auto"},children:[n+1,"/",t.length]})]}),u.jsx(mi,{value:n,max:t.length,color:f.moduleColor}),u.jsxs("div",{style:{background:c.card,border:`1px solid ${f.moduleColor}33`,borderRadius:16,padding:20,boxShadow:`0 0 24px ${f.moduleColor}10`},children:[u.jsx("div",{style:{fontSize:36,marginBottom:8},children:f.icon}),u.jsx("p",{style:{color:c.white,fontSize:17,fontWeight:800,lineHeight:1.4,margin:0},children:f.q})]}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:9},children:f.opts.map((v,y)=>{let x=c.surface,h=`2px solid ${c.border}`,_=c.grayLt;return l?y===f.correct?(x=`${c.green}22`,h=`2px solid ${c.green}`,_=c.white):y===s&&y!==f.correct?(x=`${c.red}22`,h=`2px solid ${c.red}`,_=c.white):h=`2px solid ${c.border}44`:s===y&&(x=`${f.moduleColor}22`,h=`2px solid ${f.moduleColor}`,_=c.white),u.jsxs("button",{onClick:()=>p(y),style:{display:"flex",alignItems:"center",gap:12,padding:"13px 15px",background:x,border:h,borderRadius:13,textAlign:"left",animation:l&&y===s?y===f.correct?"correctPop .45s ease":"wrongBuzz .42s ease":"none"},children:[u.jsx("div",{style:{width:28,height:28,borderRadius:8,flexShrink:0,background:l&&y===f.correct?c.green:l&&y===s&&y!==f.correct?c.red:`${f.moduleColor}22`,border:`2px solid ${l&&y===f.correct?c.green:l&&y===s&&y!==f.correct?c.red:f.moduleColor}`,display:"flex",alignItems:"center",justifyContent:"center",color:"#000",fontWeight:900,fontSize:12},children:l&&y===f.correct?"✓":l&&y===s&&y!==f.correct?"✗":String.fromCharCode(65+y)}),u.jsx("span",{style:{color:_,fontWeight:s===y||l?700:500,fontSize:14,lineHeight:1.4},children:v})]},y)})}),l&&u.jsxs("div",{style:{animation:"fadeUp .3s ease"},children:[u.jsxs("div",{style:{background:m?`${c.green}15`:`${c.red}15`,border:`1px solid ${m?c.green:c.red}44`,borderRadius:12,padding:"12px 14px",marginBottom:10},children:[u.jsx("div",{style:{fontWeight:800,color:m?c.green:c.red,fontSize:14,marginBottom:4},children:m?"✅ Correto! +20 pts":"❌ Não foi dessa vez..."}),u.jsx("p",{style:{color:c.grayLt,fontSize:13,lineHeight:1.6,margin:0},children:f.exp})]}),u.jsx(tt,{onClick:g,color:f.moduleColor,size:"lg",style:{width:"100%",color:"#000"},children:n<t.length-1?"PRÓXIMA PERGUNTA →":"🏆 VER RESULTADO FINAL"})]})]}):null}function _A(){try{const t=new(window.AudioContext||window.webkitAudioContext),e=()=>{[[523,0],[659,.14],[784,.28],[1047,.42]].forEach(([n,i])=>{const r=t.createOscillator(),o=t.createGain();r.connect(o),o.connect(t.destination),r.frequency.value=n,r.type="triangle";const s=t.currentTime+i;o.gain.setValueAtTime(0,s),o.gain.linearRampToValueAtTime(.28,s+.04),o.gain.linearRampToValueAtTime(0,s+.28),r.start(s),r.stop(s+.32)}),[523,659,784,1047].forEach(n=>{const i=t.createOscillator(),r=t.createGain();i.connect(r),r.connect(t.destination),i.frequency.value=n,i.type="sine";const o=t.currentTime+.65;r.gain.setValueAtTime(0,o),r.gain.linearRampToValueAtTime(.16,o+.06),r.gain.linearRampToValueAtTime(0,o+1.1),i.start(o),i.stop(o+1.2)}),[1319,1568,2093,1568,1319].forEach((n,i)=>{const r=t.createOscillator(),o=t.createGain();r.connect(o),o.connect(t.destination),r.frequency.value=n,r.type="sine";const s=t.currentTime+1.9+i*.09;o.gain.setValueAtTime(0,s),o.gain.linearRampToValueAtTime(.09,s+.02),o.gain.linearRampToValueAtTime(0,s+.12),r.start(s),r.stop(s+.15)})};t.state==="suspended"?t.resume().then(e):e()}catch{}}const Je={_ctx:null,muted:!1,setMuted(t){this.muted=t},_get(){return this._ctx||(this._ctx=new(window.AudioContext||window.webkitAudioContext)),this._ctx},_play(t){if(!this.muted)try{const e=this._get();e.state==="suspended"?e.resume().then(()=>t(e)):t(e)}catch{}},_tone(t,e,n=0,i=.16,r="sine",o=.14,s=t.destination){const a=t.createOscillator(),l=t.createGain();a.connect(l),l.connect(s),a.type=r,a.frequency.value=e;const d=t.currentTime+n;l.gain.setValueAtTime(0,d),l.gain.linearRampToValueAtTime(o,d+.02),l.gain.exponentialRampToValueAtTime(1e-4,d+i),a.start(d),a.stop(d+i+.02)},click(){this._play(t=>{this._tone(t,920,0,.07,"sine",.08)})},correct(){this._play(t=>{[[523,0],[659,.08],[784,.16],[1047,.25]].forEach(([e,n])=>this._tone(t,e,n,.22,"triangle",.17))})},wrong(){this._play(t=>{[[196,0],[164,.11],[130,.22]].forEach(([e,n])=>this._tone(t,e,n,.18,"sawtooth",.13))})},levelUp(){this._play(t=>{[[392,0],[523,.1],[659,.2],[784,.3],[1175,.45]].forEach(([e,n])=>this._tone(t,e,n,.25,"triangle",.18))})},combo(){this._play(t=>{[[784,0],[1047,.07],[1319,.14],[1760,.22],[2093,.3]].forEach(([e,n])=>this._tone(t,e,n,.14,"sine",.16))})},unlock(){this._play(t=>{[[330,0],[392,.08],[523,.17],[784,.32]].forEach(([e,n])=>this._tone(t,e,n,.28,"triangle",.16)),[1175,1568,1976].forEach((e,n)=>this._tone(t,e,.55+n*.06,.13,"sine",.08))})},heartbeat(){this._play(t=>{this._tone(t,72,0,.1,"sine",.09),this._tone(t,58,.16,.12,"sine",.07)})}},Vm=["#ffd166","#00f5a0","#e51b3f","#00c9ff","#a855f7","#ff8c42","#f0f4ff","#ff4d6d"];function yA(){const t=he.useRef(Array.from({length:48},(e,n)=>({id:n,x:Math.random()*100,color:Vm[n%Vm.length],size:6+Math.random()*8,delay:Math.random()*1.4,dur:2.2+Math.random()*1.8,shape:Math.random()>.5?"circle":"rect",rotate:Math.random()*360}))).current;return u.jsx("div",{style:{position:"fixed",inset:0,zIndex:10,pointerEvents:"none",overflow:"hidden"},children:t.map(e=>u.jsx("div",{style:{position:"absolute",top:-20,left:`${e.x}%`,width:e.size,height:e.size,background:e.color,borderRadius:e.shape==="circle"?"50%":"3px",opacity:0,animation:`confettiFall ${e.dur}s ${e.delay}s ease-in forwards`,transform:`rotate(${e.rotate}deg)`}},e.id))})}function SA({phase:t}){return u.jsxs("div",{style:{position:"relative",display:"inline-block",marginBottom:8,width:180,height:180,animation:t===0?"":"trophyIn .7s cubic-bezier(.34,1.56,.64,1) forwards, trophyGlow 2s 0.7s ease infinite",opacity:t===0?0:1},children:[t>=1&&[0,45,90,135,180,225,270,315].map(e=>u.jsx("div",{style:{position:"absolute",top:"50%",left:"50%",width:t>=2?90:50,height:3,background:`linear-gradient(90deg,${c.yellow},transparent)`,transformOrigin:"0 50%",transform:`translate(0,-50%) rotate(${e}deg)`,opacity:t>=2?.45:.2,transition:"all .6s ease",borderRadius:2,zIndex:0}},e)),u.jsx("div",{style:{position:"absolute",top:"50%",left:"50%",width:t>=1?160:0,height:t>=1?160:0,borderRadius:"50%",background:`radial-gradient(circle,${c.yellow}28,transparent 70%)`,transform:"translate(-50%,-50%)",transition:"all .5s ease",zIndex:0}}),u.jsx("video",{src:Xo.trophyVideo,poster:Xo.trophyStill,autoPlay:!0,muted:!0,loop:!0,playsInline:!0,style:{width:180,height:180,objectFit:"cover",borderRadius:20,display:"block",position:"relative",zIndex:1,boxShadow:`0 0 36px ${c.yellow}55`,background:c.bg}})]})}const uf={"🍔 Alimentação":{good:"Show! Você come bem 🥗",tip:"Ultraprocessado tem sódio escondido que estressa as artérias sem você perceber. Tenta trocar por comida de verdade!"},"🧂 Sal":{good:"Arrasou no sal! 💪",tip:"Sal em excesso deixa as artérias tensas. Tenta usar alho, limão e ervas no lugar — fica até mais gostoso!"},"🏃 Exercício":{good:"Corpo em movimento! 🏃",tip:"Ficar parado demais é um dos maiores riscos cardiovasculares. 30 min de movimento por dia já faz diferença real!"},"😴 Sono":{good:"Dormindo bem, coração feliz! 😴",tip:"Dormir mal eleva a pressão arterial. Apaga o celular antes de deitar — luz azul atrapalha muito o sono!"},"📱 Tela":{good:"Bom equilíbrio com as telas! 📱",tip:"Horas sentado olhando tela = sedentarismo puro. Levanta a cada 1h, dá uma volta, estica o corpo!"},"😤 Estresse":{good:"Você gerencia bem o estresse! 😤",tip:"Estresse constante libera cortisol, que sobe a pressão. Respiração, música, conversa — tudo isso ajuda!"},"⚖️ Peso":{good:"Peso saudável protege o coração! ⚖️",tip:"Excesso de peso é o principal fator de hipertensão em adolescentes. Pequenas mudanças de hábito somam muito!"},"🧬 Família":{good:"Bom conhecimento familiar! 🧬",tip:"Se tem HAS na família seu risco é maior — mas hábitos saudáveis podem quebrar esse ciclo geracional!"},"🥤 Bebidas":{good:"Ótimas escolhas de bebida! 🥤",tip:"Energético, refrigerante e álcool sobem a pressão. Água é o melhor drink pra saúde — sem discussão!"},"🩺 Saúde":{good:"Você cuida da sua saúde! 🩺",tip:"Medir pressão pelo menos 1x/ano é essencial — a hipertensão não dói, mas faz estrago silenciosamente."}},MA={"Módulo 1":{name:"Risco e hábitos",color:c.red,tip:"Você entendeu como rotina, sal, sono, tela, peso e saúde preventiva mexem com a pressão."},"Módulo 2":{name:"Família e genética",color:c.amber,tip:"Histórico familiar não é sentença. É aviso para medir mais cedo e cuidar melhor."},"Módulo 3":{name:"Prevenção",color:c.green,tip:"Prevenção funciona quando vira rotina pequena: movimento, comida menos salgada, sono e apoio."},"Módulo 4":{name:"Sintomas e alerta",color:c.red,tip:"Hipertensão pode ficar silenciosa. Sintoma grave junto com pressão alta pede ajuda rápida."},"Módulo 5":{name:"Consequências",color:c.orange,tip:"Pressão alta sem controle pode afetar cérebro, coração, rins e olhos. Controle cedo muda futuro."},"Módulo 6":{name:"Ação familiar",color:c.teal,tip:"Informação boa vira cuidado quando chega em casa: medir pressão, conversar e buscar UBS."}},EA={"🍔 Alimentação":"Escolha 1 lanche da semana para trocar por fruta, iogurte, sanduíche simples ou comida de verdade.","🧂 Sal":"Antes de colocar sal, prove. Em casa, teste alho, limão, cebola e ervas no lugar de tempero pronto.","🏃 Exercício":"Marque 30 minutos de movimento em 3 dias da semana. Caminhada, dança, bike ou esporte contam.","😴 Sono":"Escolha um horário para largar celular 30 minutos antes de dormir em dias de escola.","📱 Tela":"A cada 1 hora sentado, levante por 3 minutos. Parece pouco, mas quebra sedentarismo.","😤 Estresse":"Quando bater ansiedade, faça 5 respirações lentas ou fale com alguém de confiança antes de guardar tudo.","⚖️ Peso":"Foque em rotina, não em culpa: água, movimento e comida de verdade na maioria dos dias.","🧬 Família":"Pergunte em casa quem tem pressão alta, AVC, infarto, diabetes ou usa remédio contínuo.","🥤 Bebidas":"Troque refrigerante ou energético por água em pelo menos uma refeição por dia.","🩺 Saúde":"Descubra onde medir pressão perto de casa: UBS, farmácia ou ação de saúde da escola."};function Zi(t,e){return e>0?Math.max(0,Math.min(100,Math.round(t/e*100))):0}function go(t){return t>=80?c.green:t>=60?c.teal:t>=40?c.yellow:t>=25?c.orange:c.red}function bA(t){return t>=85?"muito forte":t>=70?"forte":t>=50?"em construção":t>=30?"precisa treinar":"ponto crítico"}function TA({m1Answers:t,m1Questions:e,m1Risk:n,quizAnswers:i,finalQuiz:r,m3Responses:o,m4Score:s,m4Perfect:a,m5Score:l,m6Score:d}){const f={};(e||[]).forEach((D,z)=>{f[D.cat]||(f[D.cat]=[]),f[D.cat].push({q:D,ans:t==null?void 0:t[z]})});const m=Object.entries(f).map(([D,z])=>{const K=z.reduce((Pe,{ans:Ie})=>Pe+((Ie==null?void 0:Ie.risk)||0),0),oe=z.reduce((Pe,{q:Ie})=>Pe+Math.max(...Ie.opts.map(Le=>Le.risk)),0),ue=z.length?z.reduce((Pe,{ans:Ie})=>Pe+((Ie==null?void 0:Ie.risk)||0),0)/z.length:0;return{cat:D,score:100-Zi(K,oe),riskPct:Zi(K,oe),avgChoice:ue,items:z}}).sort((D,z)=>D.score-z.score),p=(i||[]).map(D=>{var K,oe;const z=r==null?void 0:r[D.qi];return{...D,question:z,chosen:(K=z==null?void 0:z.opts)==null?void 0:K[D.sel],correctText:(oe=z==null?void 0:z.opts)==null?void 0:oe[z==null?void 0:z.correct]}}),g=p.filter(D=>D.correct).length,v=(r==null?void 0:r.length)||0,y=Zi(g,v||1),x=Object.entries(MA).map(([D,z])=>{const K=p.filter(Pe=>{var Ie;return((Ie=Pe.question)==null?void 0:Ie.module)===D}),oe=K.filter(Pe=>Pe.correct).length,ue=K.length?Zi(oe,K.length):0;return{module:D,...z,correct:oe,total:K.length,value:ue,questions:K}}),h=(o||[]).filter(D=>D==null?void 0:D.hit).length,_=(o||[]).reduce((D,z)=>D+((z==null?void 0:z.total)||0),0),S=li.reduce((D,z)=>D+z.points+z.bonusPoints,0),M=Zi(_,S),w=[...new Set((o||[]).flatMap(D=>[...(D==null?void 0:D.found)||[],...(D==null?void 0:D.bonus)||[]]))],A=[...new Set((o||[]).flatMap(D=>(D==null?void 0:D.newAllies)||[]))],R=Zi(s||0,80),E=Zi(l||0,60),P=Zi(d||0,Ps.length*15),N=100-(n||0),L=Math.round(N*.3+y*.25+M*.2+R*.1+E*.1+P*.05),V=[{id:"habits",label:"Hábitos de risco",value:N,color:go(N),note:`Risco pessoal estimado: ${n||0}%`},{id:"knowledge",label:"Conhecimento geral",value:y,color:go(y),note:`Quiz final: ${g}/${v||0}`},{id:"prevention",label:"Prevenção prática",value:M,color:go(M),note:`${h}/${li.length} respostas abertas completas`},{id:"symptoms",label:"Sinais de alerta",value:R,color:go(R),note:a?"Caçada perfeita":"Reconhecimento de sintomas severos"},{id:"consequences",label:"Decisão em crise",value:E,color:go(E),note:`Dano evitado: ${Math.max(0,l||0)}/60 pts`},{id:"action",label:"Ação familiar",value:P,color:go(P),note:`Compromissos assumidos: ${Math.round((d||0)/15)}/${Ps.length}`}],Y=[...m.filter(D=>D.score>=80).slice(-3).map(D=>{var z;return{title:D.cat,body:((z=uf[D.cat])==null?void 0:z.good)||"Bom desempenho nesse tema.",color:c.green}}),...x.filter(D=>D.value===100&&D.total>0).map(D=>({title:D.name,body:D.tip,color:D.color})),...M>=75?[{title:"Prevenção prática",body:`Você escolheu ${w.length} cartas-chave e conectou prevenção com vida real.`,color:c.green}]:[],...P>=80?[{title:"Influência positiva",body:"Você saiu do jogo com plano para ajudar família, não só com pontos.",color:c.teal}]:[]].slice(0,5),Z=m.filter(D=>D.riskPct>=25).slice(0,4),I=x.filter(D=>D.value<100&&D.total>0).slice(0,3),B=[...Z.map(D=>{var z;return{title:D.cat,body:((z=uf[D.cat])==null?void 0:z.tip)||"Tema merece atenção.",action:EA[D.cat]||"Escolha um hábito pequeno para mudar esta semana.",color:D.riskPct>=60?c.red:D.riskPct>=35?c.orange:c.yellow,value:D.riskPct}}),...I.map(D=>({title:D.name,body:D.tip,action:"Revise explicação do quiz final e tente explicar para alguém em voz alta.",color:D.color,value:100-D.value})),...M<60?[{title:"Prevenção em palavras próprias",body:"Suas respostas abertas ainda podem ficar mais completas.",action:"Use fórmula simples: hábito + frequência + motivo. Ex.: caminhar 30 min, 5 dias, porque ajuda vasos e coração.",color:c.yellow,value:100-M}]:[],...R<60?[{title:"Sintomas de alerta",body:"Confundir sintoma grave com sinal comum pode atrasar ajuda.",action:"Guarde tríade de alerta: dor forte, falta de ar, confusão/fraqueza ou visão alterada = buscar ajuda.",color:c.red,value:100-R}]:[]].sort((D,z)=>(z.value||0)-(D.value||0)).slice(0,6),k=L>=85?{title:"Leitor de sinais do coração",text:"Você juntou conhecimento, atitude e prevenção. Seu desafio agora é manter rotina e puxar sua família junto.",color:c.green}:L>=70?{title:"Guardião em evolução",text:"Você pegou bem a lógica da hipertensão. Alguns pontos ainda pedem treino, mas sua base está forte.",color:c.teal}:L>=50?{title:"Aprendiz consciente",text:"Você entendeu partes importantes, mas ainda tem buracos que podem confundir decisões na vida real.",color:c.yellow}:{title:"Começo de jornada",text:"Você começou. Agora precisa transformar informação solta em escolhas práticas e repetidas.",color:c.orange};return{catRisk:m,quizResults:p,quizCorrect:g,quizTotal:v,quizPct:y,moduleStats:x,preventionPct:M,preventionHits:h,preventionPoints:_,foundKeywords:w,allies:A,symptomPct:R,consequencePct:E,actionPct:P,smartScore:L,domains:V,strengths:Y,weaknesses:B,profile:k}}function AA({playerName:t,m1Answers:e,m1Questions:n,m1Risk:i,m1Score:r,quizAnswers:o,finalQuiz:s,totalScore:a,m3Responses:l,m4Score:d,m4Perfect:f,m5Score:m,m6Score:p,onBack:g}){const v=mp(i||0),y=i>50?c.red:i>30?c.orange:i>15?c.yellow:c.green,x=TA({m1Answers:e,m1Questions:n,m1Risk:i,quizAnswers:o,finalQuiz:s,m3Responses:l,m4Score:d,m4Perfect:f,m5Score:m,m6Score:p}),{catRisk:h,quizResults:_,quizCorrect:S,quizTotal:M,domains:w,strengths:A,weaknesses:R,profile:E,smartScore:P,moduleStats:N,preventionHits:L,foundKeywords:V,allies:Y}=x,Z=[{emoji:"❤️",title:"O que é hipertensão?",text:"É quando a pressão do sangue nas artérias fica alta de forma constante — tipo o coração trabalhando no limite o tempo todo. Parece nada no começo, mas a longo prazo danifica coração, rins, olhos e cérebro."},{emoji:"🤫",title:"Por que é 'assassina silenciosa'?",text:"Porque geralmente NÃO DÓI. A maioria das pessoas não sabe que tem pressão alta até acontecer algo sério, tipo um AVC ou infarto. Por isso medir a pressão periodicamente é tão importante!"},{emoji:"🧬",title:"Por que aprender isso jovem?",text:"Porque hipertensão é assunto de família, bairro e futuro. Você pode reconhecer risco em adultos ao seu redor e também criar hábitos que protegem seu coração por décadas."},{emoji:"🔄",title:"A boa notícia",text:"Muita coisa muda com atitudes simples: menos sódio, mais movimento, sono melhor, menos energético/refrigerante e medição regular. Pequeno no dia. Gigante no futuro."},{emoji:"📏",title:"Como medir?",text:"Na UBS (postinho), farmácias e em ações de saúde na escola — de graça! O ideal é medir pelo menos 1x por ano. 5 minutinhos que podem salvar sua vida."},{emoji:"🚀",title:"Seu próximo passo",text:"Compartilha o que aprendeu com sua família! Convida seus pais pra medir a pressão. Isso pode salvar uma vida — talvez a deles. E continue cuidando dos seus hábitos: você tem a chance de mudar a história da sua família! 💚"}];return u.jsxs("div",{"data-report":!0,style:{padding:"16px",display:"flex",flexDirection:"column",gap:20,animation:"fadeUp .4s ease"},children:[u.jsxs("div",{style:{textAlign:"center",background:`linear-gradient(135deg,${c.yellow}18,${c.green}10)`,border:`2px solid ${c.yellow}44`,borderRadius:20,padding:"24px 16px"},children:[u.jsx("div",{style:{fontSize:52},children:"📊"}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:26,letterSpacing:3,color:c.yellow,lineHeight:1.1},children:"SEU RELATÓRIO"}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:14,color:c.white,letterSpacing:2,marginTop:4},children:"DE SAÚDE CARDIOVASCULAR"}),u.jsxs("p",{style:{color:c.grayLt,fontSize:14,marginTop:10,marginBottom:0},children:["Ei, ",u.jsx("strong",{style:{color:c.white},children:t}),"! Seu relatório analisa escolhas, respostas e decisões do desafio. Sem sermão: só mapa claro do que você já manda bem e do que vale treinar."]})]}),u.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10},children:[{label:"RISCO HAS",val:`${i||0}%`,sub:"pessoal",color:y},{label:"ÍNDICE SMART",val:`${P}%`,sub:"análise",color:E.color},{label:"QUIZ FINAL",val:`${S}/${M||0}`,sub:"acertos",color:c.green}].map(({label:I,val:B,sub:k,color:D})=>u.jsxs("div",{style:{background:c.card,border:`1px solid ${D}44`,borderRadius:14,padding:"14px 8px",textAlign:"center"},children:[u.jsx("div",{style:{color:c.gray,fontSize:9,fontWeight:700,letterSpacing:1.5,marginBottom:4},children:I}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:28,color:D,lineHeight:1,filter:`drop-shadow(0 0 6px ${D})`},children:B}),u.jsx("div",{style:{color:c.gray,fontSize:10,marginTop:2},children:k})]},I))}),u.jsxs("div",{style:{background:`${E.color}12`,border:`1px solid ${E.color}44`,borderRadius:16,padding:16},children:[u.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,marginBottom:12},children:[u.jsx("span",{style:{fontSize:34,flexShrink:0},children:"🧭"}),u.jsxs("div",{children:[u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:17,color:E.color,letterSpacing:2},children:E.title}),u.jsx("p",{style:{color:c.grayLt,fontSize:13,margin:"4px 0 0",lineHeight:1.55},children:E.text})]})]}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:9},children:w.map(I=>u.jsxs("div",{children:[u.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4},children:[u.jsx("span",{style:{color:c.white,fontWeight:800,fontSize:12},children:I.label}),u.jsxs("span",{style:{color:I.color,fontWeight:900,fontSize:12},children:[I.value,"% · ",bA(I.value)]})]}),u.jsx(mi,{value:I.value,max:100,color:I.color,h:7}),u.jsx("div",{style:{color:c.gray,fontSize:11,marginTop:3},children:I.note})]},I.id))})]}),u.jsxs("div",{style:{background:`${v.color}12`,border:`1px solid ${v.color}44`,borderRadius:16,padding:16},children:[u.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[u.jsx("span",{style:{fontSize:36,flexShrink:0},children:v.emoji}),u.jsxs("div",{children:[u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:15,color:v.color,letterSpacing:2},children:v.title}),u.jsx("p",{style:{color:c.grayLt,fontSize:13,margin:"4px 0 0",lineHeight:1.5},children:v.desc})]})]}),u.jsxs("div",{style:{marginTop:10,background:`${v.color}18`,borderRadius:10,padding:"10px 12px"},children:[u.jsx("span",{style:{color:v.color,fontSize:12,fontWeight:700},children:"💡 Dica pra você: "}),u.jsx("span",{style:{color:c.grayLt,fontSize:13},children:v.tip})]})]}),u.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr",gap:12},children:[u.jsxs("div",{style:{background:c.card,border:`1px solid ${c.green}33`,borderRadius:16,padding:16},children:[u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:17,color:c.green,letterSpacing:2,marginBottom:10},children:"✅ PONTOS FORTES"}),(A.length?A:[{title:"Você completou o desafio",body:"Persistência conta. Agora dá para transformar jogo em ação real.",color:c.green}]).map((I,B)=>u.jsxs("div",{style:{background:`${I.color}10`,borderLeft:`3px solid ${I.color}`,borderRadius:"0 10px 10px 0",padding:"9px 11px",marginBottom:8},children:[u.jsx("div",{style:{color:I.color,fontWeight:900,fontSize:12},children:I.title}),u.jsx("div",{style:{color:c.grayLt,fontSize:12,lineHeight:1.5,marginTop:2},children:I.body})]},`${I.title}-${B}`))]}),u.jsxs("div",{style:{background:c.card,border:`1px solid ${c.orange}33`,borderRadius:16,padding:16},children:[u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:17,color:c.orange,letterSpacing:2,marginBottom:10},children:"🎯 PONTOS PARA EVOLUIR"}),(R.length?R:[{title:"Manutenção",body:"Você foi bem. Próximo nível é manter hábito fora do jogo.",action:"Escolha 1 pessoa da família para medir pressão com você esta semana.",color:c.teal}]).map((I,B)=>u.jsxs("div",{style:{background:`${I.color}10`,borderLeft:`3px solid ${I.color}`,borderRadius:"0 10px 10px 0",padding:"9px 11px",marginBottom:8},children:[u.jsx("div",{style:{color:I.color,fontWeight:900,fontSize:12},children:I.title}),u.jsx("div",{style:{color:c.grayLt,fontSize:12,lineHeight:1.5,marginTop:2},children:I.body}),u.jsxs("div",{style:{color:c.white,fontSize:12,lineHeight:1.5,marginTop:5},children:[u.jsx("strong",{style:{color:I.color},children:"Dica prática: "}),I.action]})]},`${I.title}-${B}`))]})]}),u.jsxs("div",{children:[u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:18,color:c.white,letterSpacing:3,marginBottom:4},children:"📈 ESTATÍSTICAS DO DESAFIO"}),u.jsxs("p",{style:{color:c.gray,fontSize:12,marginTop:0,marginBottom:14},children:["Pontuação total: ",a," pts · planos fortes: ",L,"/",li.length," · cartas-chave: ",V.length," · aliados: ",Y.length,"/",qr.length]}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:N.map(I=>u.jsxs("div",{style:{background:c.surface,border:`1px solid ${I.color}33`,borderRadius:12,padding:"10px 13px"},children:[u.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6},children:[u.jsx("span",{style:{color:c.white,fontWeight:800,fontSize:13},children:I.name}),u.jsx("span",{style:{color:I.color,fontWeight:900,fontSize:12},children:I.total?`${I.correct}/${I.total}`:"jogado"})]}),u.jsx(mi,{value:I.value,max:100,color:I.color,h:6}),u.jsx("p",{style:{color:c.grayLt,fontSize:12,margin:"7px 0 0",lineHeight:1.5},children:I.tip})]},I.module))})]}),h.length>0&&u.jsxs("div",{children:[u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:18,color:c.white,letterSpacing:3,marginBottom:4},children:"📋 QUIZ DE RISCO"}),u.jsx("p",{style:{color:c.gray,fontSize:12,marginTop:0,marginBottom:14},children:"Veja como foi sua pontuação em cada tema 👇"}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8,marginBottom:18},children:h.map(({cat:I,riskPct:B})=>{const k=B>60?c.red:B>35?c.orange:B>15?c.yellow:c.green,D=uf[I];return u.jsxs("div",{style:{background:c.card,border:`1px solid ${k}33`,borderRadius:12,padding:"10px 13px"},children:[u.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6},children:[u.jsx("span",{style:{color:c.white,fontWeight:700,fontSize:13},children:I}),u.jsx("span",{style:{color:k,fontWeight:800,fontSize:12},children:B>0?`⚠️ ${B}% risco`:"✅ Ótimo!"})]}),u.jsx("div",{style:{height:6,background:c.border,borderRadius:99,overflow:"hidden",marginBottom:B>15?8:0},children:u.jsx("div",{style:{width:`${B}%`,height:"100%",background:`linear-gradient(90deg,${k}88,${k})`,borderRadius:99}})}),B>15&&u.jsx("p",{style:{color:c.grayLt,fontSize:12,margin:0,lineHeight:1.5},children:(D==null?void 0:D.tip)||"Fique de olho nesse tema!"}),B===0&&u.jsx("p",{style:{color:c.green,fontSize:12,margin:0},children:(D==null?void 0:D.good)||"Continue assim!"})]},I)})}),u.jsx("div",{style:{fontWeight:700,fontSize:13,color:c.white,letterSpacing:1,marginBottom:10},children:"🔍 PERGUNTA A PERGUNTA"}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:(n||[]).map((I,B)=>{const k=e==null?void 0:e[B];if(!k)return null;const D=k.risk||0,z=D===0,K=D>15?c.red:D>5?c.yellow:c.green,oe=I.opts[0];return u.jsxs("div",{style:{background:c.surface,border:`1px solid ${K}33`,borderRadius:13,padding:"12px 14px"},children:[u.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",marginBottom:6,flexWrap:"wrap"},children:[u.jsx(gn,{label:I.cat.split(" ")[0],color:K}),u.jsx("span",{style:{marginLeft:"auto",color:K,fontWeight:800,fontSize:12},children:z?"✅ Boa escolha!":`⚠️ +${D}% risco`})]}),u.jsx("p",{style:{color:c.white,fontSize:13,fontWeight:700,margin:"0 0 4px",lineHeight:1.4},children:I.q}),u.jsx("p",{style:{color:c.gray,fontSize:11,margin:"0 0 8px"},children:I.sub}),u.jsxs("div",{style:{background:`${K}15`,borderRadius:8,padding:"7px 10px",fontSize:12,color:c.grayLt},children:[u.jsx("span",{style:{color:K,fontWeight:700},children:"Você respondeu: "}),k.t]}),!z&&u.jsxs("div",{style:{background:`${c.green}10`,borderRadius:8,padding:"7px 10px",fontSize:12,color:c.grayLt,marginTop:6,borderLeft:`3px solid ${c.green}`},children:[u.jsx("span",{style:{color:c.green,fontWeight:700},children:"Opção mais segura: "}),oe.t,u.jsx("p",{style:{margin:"4px 0 0",fontSize:11,color:c.gray},children:"Muda aos poucos — pequenos hábitos fazem diferença real! 💪"})]})]},I.id)})})]}),_.length>0&&u.jsxs("div",{children:[u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:18,color:c.white,letterSpacing:3,marginBottom:4},children:"🧠 QUIZ FINAL"}),u.jsxs("p",{style:{color:c.gray,fontSize:12,marginTop:0,marginBottom:14},children:["Acertou ",S," de ",M||0," 🎯"]}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:_.map((I,B)=>{if(!I.question)return null;const k=I.question;return u.jsxs("div",{style:{background:c.card,border:`1px solid ${I.correct?c.green:c.red}44`,borderRadius:14,padding:14},children:[u.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:8},children:[u.jsx("span",{style:{fontSize:20},children:k.icon}),u.jsx(gn,{label:k.module,color:k.moduleColor}),u.jsx("span",{style:{marginLeft:"auto",fontWeight:800,fontSize:13,color:I.correct?c.green:c.red},children:I.correct?"✅ Acertou!":"❌ Errou"})]}),u.jsx("p",{style:{color:c.white,fontSize:13,fontWeight:700,margin:"0 0 8px",lineHeight:1.4},children:k.q}),u.jsxs("div",{style:{background:`${I.correct?c.green:c.red}12`,borderRadius:8,padding:"7px 10px",fontSize:12,color:c.grayLt,marginBottom:I.correct?0:6},children:[u.jsx("span",{style:{color:I.correct?c.green:c.red,fontWeight:700},children:"Você respondeu: "}),I.chosen||"—"]}),!I.correct&&I.correctText&&u.jsxs("div",{style:{background:`${c.green}10`,borderRadius:8,padding:"7px 10px",fontSize:12,color:c.grayLt,marginBottom:6,borderLeft:`3px solid ${c.green}`},children:[u.jsx("span",{style:{color:c.green,fontWeight:700},children:"Resposta certa: "}),I.correctText]}),u.jsxs("div",{style:{background:c.surface,borderLeft:`3px solid ${k.moduleColor}`,borderRadius:"0 8px 8px 0",padding:"8px 10px",fontSize:12,color:c.grayLt,lineHeight:1.6},children:["💡 ",k.exp]})]},B)})})]}),u.jsxs("div",{style:{background:`linear-gradient(135deg,${c.teal}15,${c.purple}10)`,border:`1px solid ${c.teal}44`,borderRadius:18,padding:20},children:[u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:18,color:c.teal,letterSpacing:3,marginBottom:14},children:"🎓 O QUE VOCÊ PRECISA SABER"}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:14},children:Z.map(({emoji:I,title:B,text:k})=>u.jsxs("div",{style:{display:"flex",gap:12,alignItems:"flex-start"},children:[u.jsx("span",{style:{fontSize:22,flexShrink:0},children:I}),u.jsxs("div",{children:[u.jsx("div",{style:{color:c.white,fontWeight:800,fontSize:13,marginBottom:3},children:B}),u.jsx("p",{style:{color:c.grayLt,fontSize:13,margin:0,lineHeight:1.6},children:k})]})]},B))})]}),u.jsxs("div",{style:{background:c.surface,border:`1px solid ${c.border}`,borderRadius:13,padding:14,textAlign:"center"},children:[u.jsx("p",{style:{color:c.grayDk,fontSize:11,margin:"0 0 3px"},children:"⚕️ SBC 2020 · AHA Pediatric Hypertension · WHO Prevention Guidelines"}),u.jsx("p",{style:{color:c.grayDk,fontSize:11,margin:0},children:"Relatório educativo — não substitui diagnóstico ou orientação médica profissional."})]}),u.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:10},className:"no-print",children:[u.jsx(tt,{onClick:()=>window.print(),color:c.teal,size:"lg",style:{width:"100%"},children:"📄 SALVAR PDF / IMPRIMIR"}),u.jsx(tt,{onClick:g,color:c.gray,outline:!0,size:"lg",style:{width:"100%"},children:"← VOLTAR À VITÓRIA"})]})]})}function wA({totalScore:t,quizScore:e,quizAnswers:n,playerName:i,finalQuiz:r,onRestart:o,onShowReport:s}){const[a,l]=he.useState(0),d=he.useRef(!1);he.useEffect(()=>{const y=setTimeout(()=>{l(1),!d.current&&!Je.muted&&(_A(),d.current=!0)},300),x=setTimeout(()=>l(2),1e3),h=setTimeout(()=>l(3),1900),_=setTimeout(()=>l(4),2800);return()=>{clearTimeout(y),clearTimeout(x),clearTimeout(h),clearTimeout(_)}},[]);const f=n.filter(y=>y.correct).length,m=r.length||6,p=f===m,g=p?"MESTRE DA SAÚDE":f>=4?"GUARDIÃO CARDIOVASCULAR":f>=2?"APRENDIZ CONSCIENTE":"INICIANTE DA SAÚDE",v=[{ok:!0,icon:"❤️",title:"Explorador do Risco",color:c.red},{ok:t>=160,icon:"⭐",title:"Pontuação Alta",color:c.yellow},{ok:f>=4,icon:"🧠",title:"Memória Clínica",color:c.purple},{ok:p,icon:"🏆",title:"Mestre da Saúde",color:c.green}].filter(y=>y.ok);return u.jsxs(u.Fragment,{children:[a>=1&&u.jsx(yA,{}),u.jsxs("div",{"aria-hidden":!0,style:{position:"fixed",inset:0,zIndex:0,pointerEvents:"none",overflow:"hidden"},children:[u.jsx("video",{src:Xo.trophyVideo,poster:Xo.trophyStill,autoPlay:!0,muted:!0,loop:!0,playsInline:!0,style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",filter:"saturate(1.15) brightness(0.55)"}}),u.jsx("div",{style:{position:"absolute",inset:0,background:`linear-gradient(180deg,${c.bg}88 0%,${c.bg}bb 45%,${c.bg}f0 100%)`}}),u.jsx("div",{style:{position:"absolute",inset:0,background:`radial-gradient(ellipse at 50% 30%,${c.yellow}22 0%,transparent 60%)`}})]}),u.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:18,animation:"fadeUp .4s ease",position:"relative",zIndex:2},children:[u.jsxs("div",{style:{textAlign:"center",background:`linear-gradient(160deg,${c.yellow}22,${c.green}14,${c.purple}12)`,border:`2px solid ${c.yellow}55`,borderRadius:24,padding:"36px 20px 28px",boxShadow:`0 0 80px ${c.yellow}25`,position:"relative",overflow:"hidden",animation:"celebPulse 2.5s ease infinite",backdropFilter:"blur(8px)"},children:[a>=1&&["⭐","✨","🌟","✨","⭐"].map((y,x)=>u.jsx("span",{style:{position:"absolute",fontSize:18+x*4,opacity:.7,animation:`starPop .5s ${x*.12}s cubic-bezier(.34,1.56,.64,1) forwards`,top:`${10+x*12}%`,left:x%2===0?`${5+x*5}%`:`${75-x*4}%`,display:"inline-block",transform:"scale(0)",zIndex:1},children:y},x)),u.jsxs("div",{style:{position:"relative",zIndex:2},children:[u.jsx(SA,{phase:a}),a>=1&&u.jsxs(u.Fragment,{children:[u.jsxs("div",{style:{fontFamily:"Impact,sans-serif",fontSize:12,letterSpacing:5,color:c.yellow,marginBottom:6,animation:"textReveal .5s .1s ease forwards",opacity:0},children:["PARABÉNS, ",i.toUpperCase(),"!"]}),u.jsxs("div",{style:{fontFamily:"Impact,sans-serif",fontSize:30,color:c.white,lineHeight:1.1,marginBottom:10,animation:"textReveal .5s .25s ease forwards",opacity:0},children:["VOCÊ COMPLETOU",u.jsx("br",{}),"O DESAFIO!"]}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:16,color:c.yellow,letterSpacing:2,animation:"textReveal .5s .4s ease forwards",opacity:0},children:g})]})]})]}),a>=2&&u.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,animation:"popIn .45s ease"},children:[u.jsxs("div",{style:{background:c.card,border:`1px solid ${c.yellow}44`,borderRadius:16,padding:"18px 12px",textAlign:"center",boxShadow:`0 0 20px ${c.yellow}15`},children:[u.jsx("div",{style:{color:c.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6},children:"PONTUAÇÃO TOTAL"}),u.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:44,color:c.yellow,lineHeight:1,filter:`drop-shadow(0 0 10px ${c.yellow})`},children:u.jsx(gi,{target:t})}),u.jsx("div",{style:{color:c.gray,fontSize:12},children:"6 módulos + quiz"})]}),u.jsxs("div",{style:{background:c.card,border:`1px solid ${c.green}44`,borderRadius:16,padding:"18px 12px",textAlign:"center",boxShadow:`0 0 20px ${c.green}15`},children:[u.jsx("div",{style:{color:c.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6},children:"QUIZ FINAL"}),u.jsxs("div",{style:{fontFamily:"Impact,sans-serif",fontSize:44,color:c.green,lineHeight:1},children:[u.jsx(gi,{target:f}),u.jsxs("span",{style:{fontSize:22,color:c.gray},children:["/",m]})]}),u.jsx("div",{style:{color:c.gray,fontSize:12},children:"acertos"})]})]}),a>=3&&u.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,animation:"fadeUp .4s ease"},children:[[1,"M1",c.red],[2,"M2",c.amber],[3,"M3",c.green],[4,"M4",c.red],[5,"M5",c.orange],[6,"M6",c.teal]].map(([y,x,h],_)=>u.jsxs("div",{style:{background:`${h}15`,border:`1px solid ${h}55`,borderRadius:13,padding:"10px 6px",textAlign:"center",animation:`starPop .4s ${_*.07}s ease forwards`,opacity:0},children:[u.jsx(On,{mod:y,size:44,color:h,style:{margin:"0 auto 4px",borderRadius:10}}),u.jsx("div",{style:{color:h,fontWeight:800,fontSize:11,marginTop:2},children:x}),u.jsx("div",{style:{color:c.green,fontSize:18,fontWeight:900},children:"✓"})]},x))}),a>=3&&u.jsxs("div",{style:{background:c.card,border:`1px solid ${c.yellow}33`,borderRadius:16,padding:16,animation:"fadeUp .45s ease"},children:[u.jsx("div",{style:{color:c.yellow,fontSize:12,fontWeight:900,letterSpacing:2,marginBottom:12},children:"CONQUISTAS"}),u.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10},children:v.map((y,x)=>u.jsxs("div",{style:{background:`${y.color}14`,border:`1px solid ${y.color}55`,borderRadius:12,padding:"11px 10px",display:"flex",alignItems:"center",gap:9,animation:`badgeFlip .45s ${x*.08}s ease both`},children:[u.jsx("span",{style:{fontSize:22},children:y.icon}),u.jsx("span",{style:{color:y.color,fontSize:12,fontWeight:900,lineHeight:1.2},children:y.title})]},y.title))})]}),a>=4&&u.jsxs(u.Fragment,{children:[u.jsxs("div",{style:{background:c.surface,borderLeft:`4px solid ${c.teal}`,borderRadius:"0 14px 14px 0",padding:"14px 16px",animation:"fadeUp .4s ease"},children:[u.jsx("div",{style:{color:c.teal,fontSize:13,fontWeight:800,marginBottom:6},children:"💚 Sua missão agora"}),u.jsxs("p",{style:{color:c.grayLt,fontSize:13,lineHeight:1.7,margin:0},children:["Compartilhe o que aprendeu, leve sua família ao posto de saúde e lembre: ",u.jsx("strong",{style:{color:c.white},children:"controlar a pressão é cuidar da vida"}),"."]})]}),u.jsx(tt,{onClick:s,color:c.teal,size:"lg",style:{width:"100%",color:"#000"},children:"📊 VER MEU RELATÓRIO →"}),u.jsx(tt,{onClick:o,color:c.red,outline:!0,size:"lg",style:{width:"100%"},children:"🔄 JOGAR NOVAMENTE"}),u.jsx("p",{style:{color:c.grayDk,fontSize:11,textAlign:"center"},children:"⚕️ SBC 2020 · AHA Pediatric Hypertension · WHO Prevention Guidelines"})]})]})]})}function CA(){const[t,e]=he.useState("home"),[n,i]=he.useState(!0),[r,o]=he.useState("Jogador"),[s,a]=he.useState([]),[l,d]=he.useState([]),[f,m]=he.useState(0),[p,g]=he.useState(0),[v,y]=he.useState(Bm()),[x,h]=he.useState([]),[_,S]=he.useState([]),[M,w]=he.useState(0),[A,R]=he.useState(0),[E,P]=he.useState([]),[N,L]=he.useState(0),[V,Y]=he.useState([]),[Z,I]=he.useState(0),[B,k]=he.useState(!1),[D,z]=he.useState(0),[K,oe]=he.useState(!1),[ue,Pe]=he.useState(0),[Ie,Le]=he.useState(0),[Q,pe]=he.useState(()=>Mu()),[ae,Re]=he.useState(0),[Ue,De]=he.useState([]),it=f+cf(v.filter(X=>X.visited),x.length)+E.filter(X=>X==null?void 0:X.hit).reduce((X,ie)=>X+((ie==null?void 0:ie.total)||0),0)+D+ue+Ie+ae,He=["home","name","devpanel"].includes(t)?"1":["m2sel","m2detail","m2tree"].includes(t)?"2":["m4intro","m4game","m4result"].includes(t)?"4":["m5intro","m5game","m5result"].includes(t)?"5":["m6intro","m6game"].includes(t)?"6":["quizfinalintro","quizfinal","victory"].includes(t)?"Quiz":"3",nt={1:"Risco pessoal",2:"Família",3:"Prevenção",4:"Sintomas",5:"Consequências",6:"Ação familiar",Quiz:"Quiz final"}[He]||"Pressão Quest";he.useEffect(()=>{Je.setMuted(!n)},[n]);const ut=(X,ie)=>{const $=BT(X,ie),ee=zT(X,ie);a(X),d(ie),m($),g(ee),e("m1result")},je=X=>{const ie=v.map($=>$.id===X.id?{...$,...X}:$);y(ie),R(Vx(ie.filter($=>$.visited))),e("m2sel")},Et=X=>{const ie=_.indexOf(X);if(ie>=0)w(ie),e("m2detail");else{const $=[..._,X];S($),w($.length-1),e("m2detail")}},gt=()=>{Je.unlock(),P([]),L(0),Y([]),I(0),e("m3intro")},en=X=>{const ie=[...E];ie[N]=X,P(ie);const $=[...new Set([...V,...X.newAllies||[]])];Y($);const ee=X.hit?Z+1:0;I(ee),N<li.length-1?L(xe=>xe+1):e("m3result")},F=(X,ie)=>{z(X),oe(ie),e("m4result")},At=X=>{Pe(X),e("m5result")},Ge=()=>pe(Mu()),st=X=>{Je.unlock(),Le(X),Ge(),e("quizfinalintro")},me=(X,ie)=>{Re(X),De(ie),e("victory")},pt=()=>{e("home"),o("Jogador"),a([]),m(0),g(0),d([]),y(Bm()),h([]),S([]),w(0),R(0),P([]),L(0),Y([]),I(0),k(!1),z(0),oe(!1),Pe(0),Le(0),pe(Mu()),Re(0),De([])},C=X=>{o("DEV"),["m1result"].includes(X)&&(m(40),g(2),a([]),d(oa.slice(0,10))),["m2sel","m2detail","m2tree"].includes(X)&&g(2),["m3intro","m3challenge","m3result"].includes(X)&&(g(2),X==="m3result"?(P(li.map(()=>({hit:!0,total:10,newAllies:[]}))),L(0)):(P([]),L(0),Y([]),I(0))),X==="m4result"&&(z(80),oe(!0)),X==="m5result"&&Pe(60),["quizfinalintro","quizfinal","victory"].includes(X)&&Ge(),X==="victory"&&(Re(50),m(40),z(80),De([])),e(X)},b=Ri.find(X=>X.id===_[M]),H=v.find(X=>X.id===_[M]),ne={1:c.red,2:c.amber,3:c.green,4:c.red,5:c.orange,6:c.teal,Quiz:c.purple}[He]||c.red;return u.jsxs("div",{style:{minHeight:"100vh",background:c.bg,color:c.white,fontFamily:"'Segoe UI',system-ui,sans-serif",position:"relative"},children:[u.jsx("style",{children:FT}),u.jsx(qT,{moduleColor:ne}),u.jsx(GT,{color:ne,label:nt}),u.jsx(jT,{on:n,onToggle:()=>i(X=>!X)}),t!=="home"&&t!=="devpanel"&&u.jsx(WT,{module:He,score:it,onBack:void 0}),u.jsxs("div",{style:{maxWidth:440,margin:"0 auto",position:"relative",zIndex:1,animation:"screenEnter .32s cubic-bezier(.4,0,.2,1)"},children:[t==="home"&&u.jsx($T,{onStart:()=>e("name"),playerName:r,onDevUnlock:()=>e("devpanel")}),t==="devpanel"&&u.jsx(XT,{onJump:C,onClose:()=>e("home")}),t==="name"&&u.jsx(YT,{onConfirm:X=>{o(X),e("m1quiz")}}),t==="m1quiz"&&u.jsx(KT,{onFinish:ut}),t==="m1result"&&u.jsx(QT,{answers:s,score:f,risk:p,playerName:r,questions:l,onNext:()=>{Je.unlock(),e("m2sel")}}),t==="m2sel"&&u.jsx(ZT,{members:v,onEdit:Et,onFinish:()=>e("m2tree")}),t==="m2detail"&&H&&b&&u.jsx(JT,{member:H,memberDef:b,onSave:je,onBack:()=>e("m2sel"),totalMembers:_.length,currentIdx:M,onNext:()=>w(X=>Math.min(X+1,_.length-1)),onPrev:()=>w(X=>Math.max(X-1,0)),onFinish:()=>e("m2tree")}),t==="m2tree"&&u.jsx(eA,{members:v,onEdit:Et,onFinish:gt,playerRisk:p,extraMembers:x}),t==="m3intro"&&u.jsx(tA,{playerRisk:p,onStart:()=>e("m3challenge")}),t==="m3challenge"&&u.jsx(iA,{challenge:li[N],onSubmit:en,challengeIndex:N,totalChallenges:li.length,unlockedAllies:V,combo:Z},N),t==="m3result"&&!B&&u.jsx(oA,{responses:E,score:0,prevScore:f+cf(v.filter(X=>X.visited),x.length),playerName:r,familyRisk:A,personalRisk:p,unlockedAllies:V,onRestart:pt,onCompendium:()=>k(!0),onNext:()=>{Je.unlock(),e("m4intro")}}),t==="m3result"&&B&&u.jsx(rA,{responses:E,onBack:()=>k(!1)}),t==="m4intro"&&u.jsx(aA,{onStart:()=>e("m4game")}),t==="m4game"&&u.jsx(lA,{onFinish:F}),t==="m4result"&&u.jsx(cA,{score:D,perfect:K,totalScore:it,playerName:r,onNext:()=>{Je.unlock(),e("m5intro")},onRestart:pt}),t==="m5intro"&&u.jsx(dA,{onStart:()=>e("m5game")}),t==="m5game"&&u.jsx(fA,{onFinish:At}),t==="m5result"&&u.jsx(pA,{score:ue,totalScore:it,onNext:()=>{Je.unlock(),e("m6intro")}}),t==="m6intro"&&u.jsx(hA,{onStart:()=>e("m6game")}),t==="m6game"&&u.jsx(mA,{onFinish:st}),t==="quizfinalintro"&&u.jsx(xA,{finalQuiz:Q,onStart:()=>e("quizfinal")}),t==="quizfinal"&&u.jsx(vA,{finalQuiz:Q,onFinish:me}),t==="victory"&&u.jsx(wA,{totalScore:it,quizScore:ae,quizAnswers:Ue,playerName:r,finalQuiz:Q,onRestart:pt,onShowReport:()=>e("report")}),t==="report"&&u.jsx(AA,{playerName:r,m1Answers:s,m1Questions:l,m1Risk:p,m1Score:f,quizAnswers:Ue,finalQuiz:Q,totalScore:it,m3Responses:E,m4Score:D,m4Perfect:K,m5Score:ue,m6Score:Ie,onBack:()=>e("victory")})]},t)]})}tx(document.getElementById("root")).render(u.jsx(he.StrictMode,{children:u.jsx(CA,{})}));
