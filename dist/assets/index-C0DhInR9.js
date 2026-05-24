(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var Im={exports:{}},Bl={},Nm={exports:{}},Xe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wo=Symbol.for("react.element"),Hx=Symbol.for("react.portal"),Vx=Symbol.for("react.fragment"),Gx=Symbol.for("react.strict_mode"),Wx=Symbol.for("react.profiler"),jx=Symbol.for("react.provider"),Xx=Symbol.for("react.context"),$x=Symbol.for("react.forward_ref"),qx=Symbol.for("react.suspense"),Yx=Symbol.for("react.memo"),Kx=Symbol.for("react.lazy"),Mh=Symbol.iterator;function Zx(t){return t===null||typeof t!="object"?null:(t=Mh&&t[Mh]||t["@@iterator"],typeof t=="function"?t:null)}var Um={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Fm=Object.assign,Om={};function Gs(t,e,n){this.props=t,this.context=e,this.refs=Om,this.updater=n||Um}Gs.prototype.isReactComponent={};Gs.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Gs.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function km(){}km.prototype=Gs.prototype;function rf(t,e,n){this.props=t,this.context=e,this.refs=Om,this.updater=n||Um}var sf=rf.prototype=new km;sf.constructor=rf;Fm(sf,Gs.prototype);sf.isPureReactComponent=!0;var Eh=Array.isArray,zm=Object.prototype.hasOwnProperty,of={current:null},Bm={key:!0,ref:!0,__self:!0,__source:!0};function Hm(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)zm.call(e,i)&&!Bm.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Wo,type:t,key:s,ref:o,props:r,_owner:of.current}}function Qx(t,e){return{$$typeof:Wo,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function af(t){return typeof t=="object"&&t!==null&&t.$$typeof===Wo}function Jx(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Th=/\/+/g;function dc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Jx(""+t.key):e.toString(36)}function ja(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Wo:case Hx:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+dc(o,0):i,Eh(r)?(n="",t!=null&&(n=t.replace(Th,"$&/")+"/"),ja(r,e,n,"",function(c){return c})):r!=null&&(af(r)&&(r=Qx(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Th,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Eh(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+dc(s,a);o+=ja(s,e,n,l,r)}else if(l=Zx(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+dc(s,a++),o+=ja(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function na(t,e,n){if(t==null)return t;var i=[],r=0;return ja(t,i,"","",function(s){return e.call(n,s,r++)}),i}function ev(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var sn={current:null},Xa={transition:null},tv={ReactCurrentDispatcher:sn,ReactCurrentBatchConfig:Xa,ReactCurrentOwner:of};function Vm(){throw Error("act(...) is not supported in production builds of React.")}Xe.Children={map:na,forEach:function(t,e,n){na(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return na(t,function(){e++}),e},toArray:function(t){return na(t,function(e){return e})||[]},only:function(t){if(!af(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Xe.Component=Gs;Xe.Fragment=Vx;Xe.Profiler=Wx;Xe.PureComponent=rf;Xe.StrictMode=Gx;Xe.Suspense=qx;Xe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=tv;Xe.act=Vm;Xe.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=Fm({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=of.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)zm.call(e,l)&&!Bm.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:Wo,type:t.type,key:r,ref:s,props:i,_owner:o}};Xe.createContext=function(t){return t={$$typeof:Xx,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:jx,_context:t},t.Consumer=t};Xe.createElement=Hm;Xe.createFactory=function(t){var e=Hm.bind(null,t);return e.type=t,e};Xe.createRef=function(){return{current:null}};Xe.forwardRef=function(t){return{$$typeof:$x,render:t}};Xe.isValidElement=af;Xe.lazy=function(t){return{$$typeof:Kx,_payload:{_status:-1,_result:t},_init:ev}};Xe.memo=function(t,e){return{$$typeof:Yx,type:t,compare:e===void 0?null:e}};Xe.startTransition=function(t){var e=Xa.transition;Xa.transition={};try{t()}finally{Xa.transition=e}};Xe.unstable_act=Vm;Xe.useCallback=function(t,e){return sn.current.useCallback(t,e)};Xe.useContext=function(t){return sn.current.useContext(t)};Xe.useDebugValue=function(){};Xe.useDeferredValue=function(t){return sn.current.useDeferredValue(t)};Xe.useEffect=function(t,e){return sn.current.useEffect(t,e)};Xe.useId=function(){return sn.current.useId()};Xe.useImperativeHandle=function(t,e,n){return sn.current.useImperativeHandle(t,e,n)};Xe.useInsertionEffect=function(t,e){return sn.current.useInsertionEffect(t,e)};Xe.useLayoutEffect=function(t,e){return sn.current.useLayoutEffect(t,e)};Xe.useMemo=function(t,e){return sn.current.useMemo(t,e)};Xe.useReducer=function(t,e,n){return sn.current.useReducer(t,e,n)};Xe.useRef=function(t){return sn.current.useRef(t)};Xe.useState=function(t){return sn.current.useState(t)};Xe.useSyncExternalStore=function(t,e,n){return sn.current.useSyncExternalStore(t,e,n)};Xe.useTransition=function(){return sn.current.useTransition()};Xe.version="18.3.1";Nm.exports=Xe;var Se=Nm.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nv=Se,iv=Symbol.for("react.element"),rv=Symbol.for("react.fragment"),sv=Object.prototype.hasOwnProperty,ov=nv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,av={key:!0,ref:!0,__self:!0,__source:!0};function Gm(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)sv.call(e,i)&&!av.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:iv,type:t,key:s,ref:o,props:r,_owner:ov.current}}Bl.Fragment=rv;Bl.jsx=Gm;Bl.jsxs=Gm;Im.exports=Bl;var p=Im.exports,Wm={exports:{}},Mn={},jm={exports:{}},Xm={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(k,X){var J=k.length;k.push(X);e:for(;0<J;){var re=J-1>>>1,he=k[re];if(0<r(he,X))k[re]=X,k[J]=he,J=re;else break e}}function n(k){return k.length===0?null:k[0]}function i(k){if(k.length===0)return null;var X=k[0],J=k.pop();if(J!==X){k[0]=J;e:for(var re=0,he=k.length,ke=he>>>1;re<ke;){var We=2*(re+1)-1,De=k[We],Y=We+1,fe=k[Y];if(0>r(De,J))Y<he&&0>r(fe,De)?(k[re]=fe,k[Y]=J,re=Y):(k[re]=De,k[We]=J,re=We);else if(Y<he&&0>r(fe,J))k[re]=fe,k[Y]=J,re=Y;else break e}}return X}function r(k,X){var J=k.sortIndex-X.sortIndex;return J!==0?J:k.id-X.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],c=[],f=1,m=null,u=3,g=!1,x=!1,T=!1,_=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function S(k){for(var X=n(c);X!==null;){if(X.callback===null)i(c);else if(X.startTime<=k)i(c),X.sortIndex=X.expirationTime,e(l,X);else break;X=n(c)}}function E(k){if(T=!1,S(k),!x)if(n(l)!==null)x=!0,j(C);else{var X=n(c);X!==null&&z(E,X.startTime-k)}}function C(k,X){x=!1,T&&(T=!1,d(M),M=-1),g=!0;var J=u;try{for(S(X),m=n(l);m!==null&&(!(m.expirationTime>X)||k&&!D());){var re=m.callback;if(typeof re=="function"){m.callback=null,u=m.priorityLevel;var he=re(m.expirationTime<=X);X=t.unstable_now(),typeof he=="function"?m.callback=he:m===n(l)&&i(l),S(X)}else i(l);m=n(l)}if(m!==null)var ke=!0;else{var We=n(c);We!==null&&z(E,We.startTime-X),ke=!1}return ke}finally{m=null,u=J,g=!1}}var b=!1,R=null,M=-1,P=5,L=-1;function D(){return!(t.unstable_now()-L<P)}function B(){if(R!==null){var k=t.unstable_now();L=k;var X=!0;try{X=R(!0,k)}finally{X?$():(b=!1,R=null)}}else b=!1}var $;if(typeof v=="function")$=function(){v(B)};else if(typeof MessageChannel<"u"){var Q=new MessageChannel,F=Q.port2;Q.port1.onmessage=B,$=function(){F.postMessage(null)}}else $=function(){_(B,0)};function j(k){R=k,b||(b=!0,$())}function z(k,X){M=_(function(){k(t.unstable_now())},X)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(k){k.callback=null},t.unstable_continueExecution=function(){x||g||(x=!0,j(C))},t.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<k?Math.floor(1e3/k):5},t.unstable_getCurrentPriorityLevel=function(){return u},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(k){switch(u){case 1:case 2:case 3:var X=3;break;default:X=u}var J=u;u=X;try{return k()}finally{u=J}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(k,X){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var J=u;u=k;try{return X()}finally{u=J}},t.unstable_scheduleCallback=function(k,X,J){var re=t.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?re+J:re):J=re,k){case 1:var he=-1;break;case 2:he=250;break;case 5:he=1073741823;break;case 4:he=1e4;break;default:he=5e3}return he=J+he,k={id:f++,callback:X,priorityLevel:k,startTime:J,expirationTime:he,sortIndex:-1},J>re?(k.sortIndex=J,e(c,k),n(l)===null&&k===n(c)&&(T?(d(M),M=-1):T=!0,z(E,J-re))):(k.sortIndex=he,e(l,k),x||g||(x=!0,j(C))),k},t.unstable_shouldYield=D,t.unstable_wrapCallback=function(k){var X=u;return function(){var J=u;u=X;try{return k.apply(this,arguments)}finally{u=J}}}})(Xm);jm.exports=Xm;var lv=jm.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cv=Se,yn=lv;function ie(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var $m=new Set,Ao={};function Wr(t,e){Ds(t,e),Ds(t+"Capture",e)}function Ds(t,e){for(Ao[t]=e,t=0;t<e.length;t++)$m.add(e[t])}var Pi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),xu=Object.prototype.hasOwnProperty,uv=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Ah={},wh={};function dv(t){return xu.call(wh,t)?!0:xu.call(Ah,t)?!1:uv.test(t)?wh[t]=!0:(Ah[t]=!0,!1)}function fv(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function hv(t,e,n,i){if(e===null||typeof e>"u"||fv(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function on(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var Wt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Wt[t]=new on(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Wt[e]=new on(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Wt[t]=new on(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Wt[t]=new on(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Wt[t]=new on(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Wt[t]=new on(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Wt[t]=new on(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Wt[t]=new on(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Wt[t]=new on(t,5,!1,t.toLowerCase(),null,!1,!1)});var lf=/[\-:]([a-z])/g;function cf(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(lf,cf);Wt[e]=new on(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(lf,cf);Wt[e]=new on(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(lf,cf);Wt[e]=new on(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Wt[t]=new on(t,1,!1,t.toLowerCase(),null,!1,!1)});Wt.xlinkHref=new on("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Wt[t]=new on(t,1,!1,t.toLowerCase(),null,!0,!0)});function uf(t,e,n,i){var r=Wt.hasOwnProperty(e)?Wt[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(hv(e,n,r,i)&&(n=null),i||r===null?dv(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Oi=cv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ia=Symbol.for("react.element"),us=Symbol.for("react.portal"),ds=Symbol.for("react.fragment"),df=Symbol.for("react.strict_mode"),vu=Symbol.for("react.profiler"),qm=Symbol.for("react.provider"),Ym=Symbol.for("react.context"),ff=Symbol.for("react.forward_ref"),_u=Symbol.for("react.suspense"),Su=Symbol.for("react.suspense_list"),hf=Symbol.for("react.memo"),qi=Symbol.for("react.lazy"),Km=Symbol.for("react.offscreen"),bh=Symbol.iterator;function qs(t){return t===null||typeof t!="object"?null:(t=bh&&t[bh]||t["@@iterator"],typeof t=="function"?t:null)}var Mt=Object.assign,fc;function co(t){if(fc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);fc=e&&e[1]||""}return`
`+fc+t}var hc=!1;function pc(t,e){if(!t||hc)return"";hc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{hc=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?co(t):""}function pv(t){switch(t.tag){case 5:return co(t.type);case 16:return co("Lazy");case 13:return co("Suspense");case 19:return co("SuspenseList");case 0:case 2:case 15:return t=pc(t.type,!1),t;case 11:return t=pc(t.type.render,!1),t;case 1:return t=pc(t.type,!0),t;default:return""}}function yu(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ds:return"Fragment";case us:return"Portal";case vu:return"Profiler";case df:return"StrictMode";case _u:return"Suspense";case Su:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Ym:return(t.displayName||"Context")+".Consumer";case qm:return(t._context.displayName||"Context")+".Provider";case ff:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case hf:return e=t.displayName||null,e!==null?e:yu(t.type)||"Memo";case qi:e=t._payload,t=t._init;try{return yu(t(e))}catch{}}return null}function mv(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return yu(e);case 8:return e===df?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function dr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Zm(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function gv(t){var e=Zm(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function ra(t){t._valueTracker||(t._valueTracker=gv(t))}function Qm(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Zm(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function cl(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Mu(t,e){var n=e.checked;return Mt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Ch(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=dr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Jm(t,e){e=e.checked,e!=null&&uf(t,"checked",e,!1)}function Eu(t,e){Jm(t,e);var n=dr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Tu(t,e.type,n):e.hasOwnProperty("defaultValue")&&Tu(t,e.type,dr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Rh(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Tu(t,e,n){(e!=="number"||cl(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var uo=Array.isArray;function Ms(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+dr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Au(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ie(91));return Mt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Ph(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(ie(92));if(uo(n)){if(1<n.length)throw Error(ie(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:dr(n)}}function eg(t,e){var n=dr(e.value),i=dr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Dh(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function tg(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function wu(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?tg(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var sa,ng=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(sa=sa||document.createElement("div"),sa.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=sa.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function wo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var go={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},xv=["Webkit","ms","Moz","O"];Object.keys(go).forEach(function(t){xv.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),go[e]=go[t]})});function ig(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||go.hasOwnProperty(t)&&go[t]?(""+e).trim():e+"px"}function rg(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=ig(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var vv=Mt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function bu(t,e){if(e){if(vv[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ie(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ie(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ie(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ie(62))}}function Cu(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ru=null;function pf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Pu=null,Es=null,Ts=null;function Lh(t){if(t=$o(t)){if(typeof Pu!="function")throw Error(ie(280));var e=t.stateNode;e&&(e=jl(e),Pu(t.stateNode,t.type,e))}}function sg(t){Es?Ts?Ts.push(t):Ts=[t]:Es=t}function og(){if(Es){var t=Es,e=Ts;if(Ts=Es=null,Lh(t),e)for(t=0;t<e.length;t++)Lh(e[t])}}function ag(t,e){return t(e)}function lg(){}var mc=!1;function cg(t,e,n){if(mc)return t(e,n);mc=!0;try{return ag(t,e,n)}finally{mc=!1,(Es!==null||Ts!==null)&&(lg(),og())}}function bo(t,e){var n=t.stateNode;if(n===null)return null;var i=jl(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(ie(231,e,typeof n));return n}var Du=!1;if(Pi)try{var Ys={};Object.defineProperty(Ys,"passive",{get:function(){Du=!0}}),window.addEventListener("test",Ys,Ys),window.removeEventListener("test",Ys,Ys)}catch{Du=!1}function _v(t,e,n,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(f){this.onError(f)}}var xo=!1,ul=null,dl=!1,Lu=null,Sv={onError:function(t){xo=!0,ul=t}};function yv(t,e,n,i,r,s,o,a,l){xo=!1,ul=null,_v.apply(Sv,arguments)}function Mv(t,e,n,i,r,s,o,a,l){if(yv.apply(this,arguments),xo){if(xo){var c=ul;xo=!1,ul=null}else throw Error(ie(198));dl||(dl=!0,Lu=c)}}function jr(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function ug(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Ih(t){if(jr(t)!==t)throw Error(ie(188))}function Ev(t){var e=t.alternate;if(!e){if(e=jr(t),e===null)throw Error(ie(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Ih(r),t;if(s===i)return Ih(r),e;s=s.sibling}throw Error(ie(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(ie(189))}}if(n.alternate!==i)throw Error(ie(190))}if(n.tag!==3)throw Error(ie(188));return n.stateNode.current===n?t:e}function dg(t){return t=Ev(t),t!==null?fg(t):null}function fg(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=fg(t);if(e!==null)return e;t=t.sibling}return null}var hg=yn.unstable_scheduleCallback,Nh=yn.unstable_cancelCallback,Tv=yn.unstable_shouldYield,Av=yn.unstable_requestPaint,Rt=yn.unstable_now,wv=yn.unstable_getCurrentPriorityLevel,mf=yn.unstable_ImmediatePriority,pg=yn.unstable_UserBlockingPriority,fl=yn.unstable_NormalPriority,bv=yn.unstable_LowPriority,mg=yn.unstable_IdlePriority,Hl=null,oi=null;function Cv(t){if(oi&&typeof oi.onCommitFiberRoot=="function")try{oi.onCommitFiberRoot(Hl,t,void 0,(t.current.flags&128)===128)}catch{}}var Xn=Math.clz32?Math.clz32:Dv,Rv=Math.log,Pv=Math.LN2;function Dv(t){return t>>>=0,t===0?32:31-(Rv(t)/Pv|0)|0}var oa=64,aa=4194304;function fo(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function hl(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=fo(a):(s&=o,s!==0&&(i=fo(s)))}else o=n&~r,o!==0?i=fo(o):s!==0&&(i=fo(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Xn(e),r=1<<n,i|=t[n],e&=~r;return i}function Lv(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Iv(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-Xn(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=Lv(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function Iu(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function gg(){var t=oa;return oa<<=1,!(oa&4194240)&&(oa=64),t}function gc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function jo(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Xn(e),t[e]=n}function Nv(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Xn(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function gf(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Xn(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var it=0;function xg(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var vg,xf,_g,Sg,yg,Nu=!1,la=[],ir=null,rr=null,sr=null,Co=new Map,Ro=new Map,Ki=[],Uv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Uh(t,e){switch(t){case"focusin":case"focusout":ir=null;break;case"dragenter":case"dragleave":rr=null;break;case"mouseover":case"mouseout":sr=null;break;case"pointerover":case"pointerout":Co.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ro.delete(e.pointerId)}}function Ks(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=$o(e),e!==null&&xf(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function Fv(t,e,n,i,r){switch(e){case"focusin":return ir=Ks(ir,t,e,n,i,r),!0;case"dragenter":return rr=Ks(rr,t,e,n,i,r),!0;case"mouseover":return sr=Ks(sr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return Co.set(s,Ks(Co.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Ro.set(s,Ks(Ro.get(s)||null,t,e,n,i,r)),!0}return!1}function Mg(t){var e=Rr(t.target);if(e!==null){var n=jr(e);if(n!==null){if(e=n.tag,e===13){if(e=ug(n),e!==null){t.blockedOn=e,yg(t.priority,function(){_g(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function $a(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Uu(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Ru=i,n.target.dispatchEvent(i),Ru=null}else return e=$o(n),e!==null&&xf(e),t.blockedOn=n,!1;e.shift()}return!0}function Fh(t,e,n){$a(t)&&n.delete(e)}function Ov(){Nu=!1,ir!==null&&$a(ir)&&(ir=null),rr!==null&&$a(rr)&&(rr=null),sr!==null&&$a(sr)&&(sr=null),Co.forEach(Fh),Ro.forEach(Fh)}function Zs(t,e){t.blockedOn===e&&(t.blockedOn=null,Nu||(Nu=!0,yn.unstable_scheduleCallback(yn.unstable_NormalPriority,Ov)))}function Po(t){function e(r){return Zs(r,t)}if(0<la.length){Zs(la[0],t);for(var n=1;n<la.length;n++){var i=la[n];i.blockedOn===t&&(i.blockedOn=null)}}for(ir!==null&&Zs(ir,t),rr!==null&&Zs(rr,t),sr!==null&&Zs(sr,t),Co.forEach(e),Ro.forEach(e),n=0;n<Ki.length;n++)i=Ki[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Ki.length&&(n=Ki[0],n.blockedOn===null);)Mg(n),n.blockedOn===null&&Ki.shift()}var As=Oi.ReactCurrentBatchConfig,pl=!0;function kv(t,e,n,i){var r=it,s=As.transition;As.transition=null;try{it=1,vf(t,e,n,i)}finally{it=r,As.transition=s}}function zv(t,e,n,i){var r=it,s=As.transition;As.transition=null;try{it=4,vf(t,e,n,i)}finally{it=r,As.transition=s}}function vf(t,e,n,i){if(pl){var r=Uu(t,e,n,i);if(r===null)wc(t,e,i,ml,n),Uh(t,i);else if(Fv(r,t,e,n,i))i.stopPropagation();else if(Uh(t,i),e&4&&-1<Uv.indexOf(t)){for(;r!==null;){var s=$o(r);if(s!==null&&vg(s),s=Uu(t,e,n,i),s===null&&wc(t,e,i,ml,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else wc(t,e,i,null,n)}}var ml=null;function Uu(t,e,n,i){if(ml=null,t=pf(i),t=Rr(t),t!==null)if(e=jr(t),e===null)t=null;else if(n=e.tag,n===13){if(t=ug(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return ml=t,null}function Eg(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(wv()){case mf:return 1;case pg:return 4;case fl:case bv:return 16;case mg:return 536870912;default:return 16}default:return 16}}var er=null,_f=null,qa=null;function Tg(){if(qa)return qa;var t,e=_f,n=e.length,i,r="value"in er?er.value:er.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return qa=r.slice(t,1<i?1-i:void 0)}function Ya(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function ca(){return!0}function Oh(){return!1}function En(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?ca:Oh,this.isPropagationStopped=Oh,this}return Mt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ca)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ca)},persist:function(){},isPersistent:ca}),e}var Ws={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Sf=En(Ws),Xo=Mt({},Ws,{view:0,detail:0}),Bv=En(Xo),xc,vc,Qs,Vl=Mt({},Xo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:yf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Qs&&(Qs&&t.type==="mousemove"?(xc=t.screenX-Qs.screenX,vc=t.screenY-Qs.screenY):vc=xc=0,Qs=t),xc)},movementY:function(t){return"movementY"in t?t.movementY:vc}}),kh=En(Vl),Hv=Mt({},Vl,{dataTransfer:0}),Vv=En(Hv),Gv=Mt({},Xo,{relatedTarget:0}),_c=En(Gv),Wv=Mt({},Ws,{animationName:0,elapsedTime:0,pseudoElement:0}),jv=En(Wv),Xv=Mt({},Ws,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),$v=En(Xv),qv=Mt({},Ws,{data:0}),zh=En(qv),Yv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Kv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Zv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Qv(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Zv[t])?!!e[t]:!1}function yf(){return Qv}var Jv=Mt({},Xo,{key:function(t){if(t.key){var e=Yv[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Ya(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Kv[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:yf,charCode:function(t){return t.type==="keypress"?Ya(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ya(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),e_=En(Jv),t_=Mt({},Vl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Bh=En(t_),n_=Mt({},Xo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:yf}),i_=En(n_),r_=Mt({},Ws,{propertyName:0,elapsedTime:0,pseudoElement:0}),s_=En(r_),o_=Mt({},Vl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),a_=En(o_),l_=[9,13,27,32],Mf=Pi&&"CompositionEvent"in window,vo=null;Pi&&"documentMode"in document&&(vo=document.documentMode);var c_=Pi&&"TextEvent"in window&&!vo,Ag=Pi&&(!Mf||vo&&8<vo&&11>=vo),Hh=" ",Vh=!1;function wg(t,e){switch(t){case"keyup":return l_.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function bg(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var fs=!1;function u_(t,e){switch(t){case"compositionend":return bg(e);case"keypress":return e.which!==32?null:(Vh=!0,Hh);case"textInput":return t=e.data,t===Hh&&Vh?null:t;default:return null}}function d_(t,e){if(fs)return t==="compositionend"||!Mf&&wg(t,e)?(t=Tg(),qa=_f=er=null,fs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Ag&&e.locale!=="ko"?null:e.data;default:return null}}var f_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Gh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!f_[t.type]:e==="textarea"}function Cg(t,e,n,i){sg(i),e=gl(e,"onChange"),0<e.length&&(n=new Sf("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var _o=null,Do=null;function h_(t){zg(t,0)}function Gl(t){var e=ms(t);if(Qm(e))return t}function p_(t,e){if(t==="change")return e}var Rg=!1;if(Pi){var Sc;if(Pi){var yc="oninput"in document;if(!yc){var Wh=document.createElement("div");Wh.setAttribute("oninput","return;"),yc=typeof Wh.oninput=="function"}Sc=yc}else Sc=!1;Rg=Sc&&(!document.documentMode||9<document.documentMode)}function jh(){_o&&(_o.detachEvent("onpropertychange",Pg),Do=_o=null)}function Pg(t){if(t.propertyName==="value"&&Gl(Do)){var e=[];Cg(e,Do,t,pf(t)),cg(h_,e)}}function m_(t,e,n){t==="focusin"?(jh(),_o=e,Do=n,_o.attachEvent("onpropertychange",Pg)):t==="focusout"&&jh()}function g_(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Gl(Do)}function x_(t,e){if(t==="click")return Gl(e)}function v_(t,e){if(t==="input"||t==="change")return Gl(e)}function __(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var qn=typeof Object.is=="function"?Object.is:__;function Lo(t,e){if(qn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!xu.call(e,r)||!qn(t[r],e[r]))return!1}return!0}function Xh(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function $h(t,e){var n=Xh(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Xh(n)}}function Dg(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Dg(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Lg(){for(var t=window,e=cl();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=cl(t.document)}return e}function Ef(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function S_(t){var e=Lg(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Dg(n.ownerDocument.documentElement,n)){if(i!==null&&Ef(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=$h(n,s);var o=$h(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var y_=Pi&&"documentMode"in document&&11>=document.documentMode,hs=null,Fu=null,So=null,Ou=!1;function qh(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ou||hs==null||hs!==cl(i)||(i=hs,"selectionStart"in i&&Ef(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),So&&Lo(So,i)||(So=i,i=gl(Fu,"onSelect"),0<i.length&&(e=new Sf("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=hs)))}function ua(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var ps={animationend:ua("Animation","AnimationEnd"),animationiteration:ua("Animation","AnimationIteration"),animationstart:ua("Animation","AnimationStart"),transitionend:ua("Transition","TransitionEnd")},Mc={},Ig={};Pi&&(Ig=document.createElement("div").style,"AnimationEvent"in window||(delete ps.animationend.animation,delete ps.animationiteration.animation,delete ps.animationstart.animation),"TransitionEvent"in window||delete ps.transitionend.transition);function Wl(t){if(Mc[t])return Mc[t];if(!ps[t])return t;var e=ps[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Ig)return Mc[t]=e[n];return t}var Ng=Wl("animationend"),Ug=Wl("animationiteration"),Fg=Wl("animationstart"),Og=Wl("transitionend"),kg=new Map,Yh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function mr(t,e){kg.set(t,e),Wr(e,[t])}for(var Ec=0;Ec<Yh.length;Ec++){var Tc=Yh[Ec],M_=Tc.toLowerCase(),E_=Tc[0].toUpperCase()+Tc.slice(1);mr(M_,"on"+E_)}mr(Ng,"onAnimationEnd");mr(Ug,"onAnimationIteration");mr(Fg,"onAnimationStart");mr("dblclick","onDoubleClick");mr("focusin","onFocus");mr("focusout","onBlur");mr(Og,"onTransitionEnd");Ds("onMouseEnter",["mouseout","mouseover"]);Ds("onMouseLeave",["mouseout","mouseover"]);Ds("onPointerEnter",["pointerout","pointerover"]);Ds("onPointerLeave",["pointerout","pointerover"]);Wr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Wr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Wr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Wr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Wr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Wr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ho="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),T_=new Set("cancel close invalid load scroll toggle".split(" ").concat(ho));function Kh(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,Mv(i,e,void 0,t),t.currentTarget=null}function zg(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Kh(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Kh(r,a,c),s=l}}}if(dl)throw t=Lu,dl=!1,Lu=null,t}function mt(t,e){var n=e[Vu];n===void 0&&(n=e[Vu]=new Set);var i=t+"__bubble";n.has(i)||(Bg(e,t,2,!1),n.add(i))}function Ac(t,e,n){var i=0;e&&(i|=4),Bg(n,t,i,e)}var da="_reactListening"+Math.random().toString(36).slice(2);function Io(t){if(!t[da]){t[da]=!0,$m.forEach(function(n){n!=="selectionchange"&&(T_.has(n)||Ac(n,!1,t),Ac(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[da]||(e[da]=!0,Ac("selectionchange",!1,e))}}function Bg(t,e,n,i){switch(Eg(e)){case 1:var r=kv;break;case 4:r=zv;break;default:r=vf}n=r.bind(null,e,n,t),r=void 0,!Du||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function wc(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Rr(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}cg(function(){var c=s,f=pf(n),m=[];e:{var u=kg.get(t);if(u!==void 0){var g=Sf,x=t;switch(t){case"keypress":if(Ya(n)===0)break e;case"keydown":case"keyup":g=e_;break;case"focusin":x="focus",g=_c;break;case"focusout":x="blur",g=_c;break;case"beforeblur":case"afterblur":g=_c;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=kh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=Vv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=i_;break;case Ng:case Ug:case Fg:g=jv;break;case Og:g=s_;break;case"scroll":g=Bv;break;case"wheel":g=a_;break;case"copy":case"cut":case"paste":g=$v;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=Bh}var T=(e&4)!==0,_=!T&&t==="scroll",d=T?u!==null?u+"Capture":null:u;T=[];for(var v=c,S;v!==null;){S=v;var E=S.stateNode;if(S.tag===5&&E!==null&&(S=E,d!==null&&(E=bo(v,d),E!=null&&T.push(No(v,E,S)))),_)break;v=v.return}0<T.length&&(u=new g(u,x,null,n,f),m.push({event:u,listeners:T}))}}if(!(e&7)){e:{if(u=t==="mouseover"||t==="pointerover",g=t==="mouseout"||t==="pointerout",u&&n!==Ru&&(x=n.relatedTarget||n.fromElement)&&(Rr(x)||x[Di]))break e;if((g||u)&&(u=f.window===f?f:(u=f.ownerDocument)?u.defaultView||u.parentWindow:window,g?(x=n.relatedTarget||n.toElement,g=c,x=x?Rr(x):null,x!==null&&(_=jr(x),x!==_||x.tag!==5&&x.tag!==6)&&(x=null)):(g=null,x=c),g!==x)){if(T=kh,E="onMouseLeave",d="onMouseEnter",v="mouse",(t==="pointerout"||t==="pointerover")&&(T=Bh,E="onPointerLeave",d="onPointerEnter",v="pointer"),_=g==null?u:ms(g),S=x==null?u:ms(x),u=new T(E,v+"leave",g,n,f),u.target=_,u.relatedTarget=S,E=null,Rr(f)===c&&(T=new T(d,v+"enter",x,n,f),T.target=S,T.relatedTarget=_,E=T),_=E,g&&x)t:{for(T=g,d=x,v=0,S=T;S;S=Yr(S))v++;for(S=0,E=d;E;E=Yr(E))S++;for(;0<v-S;)T=Yr(T),v--;for(;0<S-v;)d=Yr(d),S--;for(;v--;){if(T===d||d!==null&&T===d.alternate)break t;T=Yr(T),d=Yr(d)}T=null}else T=null;g!==null&&Zh(m,u,g,T,!1),x!==null&&_!==null&&Zh(m,_,x,T,!0)}}e:{if(u=c?ms(c):window,g=u.nodeName&&u.nodeName.toLowerCase(),g==="select"||g==="input"&&u.type==="file")var C=p_;else if(Gh(u))if(Rg)C=v_;else{C=g_;var b=m_}else(g=u.nodeName)&&g.toLowerCase()==="input"&&(u.type==="checkbox"||u.type==="radio")&&(C=x_);if(C&&(C=C(t,c))){Cg(m,C,n,f);break e}b&&b(t,u,c),t==="focusout"&&(b=u._wrapperState)&&b.controlled&&u.type==="number"&&Tu(u,"number",u.value)}switch(b=c?ms(c):window,t){case"focusin":(Gh(b)||b.contentEditable==="true")&&(hs=b,Fu=c,So=null);break;case"focusout":So=Fu=hs=null;break;case"mousedown":Ou=!0;break;case"contextmenu":case"mouseup":case"dragend":Ou=!1,qh(m,n,f);break;case"selectionchange":if(y_)break;case"keydown":case"keyup":qh(m,n,f)}var R;if(Mf)e:{switch(t){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else fs?wg(t,n)&&(M="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(M="onCompositionStart");M&&(Ag&&n.locale!=="ko"&&(fs||M!=="onCompositionStart"?M==="onCompositionEnd"&&fs&&(R=Tg()):(er=f,_f="value"in er?er.value:er.textContent,fs=!0)),b=gl(c,M),0<b.length&&(M=new zh(M,t,null,n,f),m.push({event:M,listeners:b}),R?M.data=R:(R=bg(n),R!==null&&(M.data=R)))),(R=c_?u_(t,n):d_(t,n))&&(c=gl(c,"onBeforeInput"),0<c.length&&(f=new zh("onBeforeInput","beforeinput",null,n,f),m.push({event:f,listeners:c}),f.data=R))}zg(m,e)})}function No(t,e,n){return{instance:t,listener:e,currentTarget:n}}function gl(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=bo(t,n),s!=null&&i.unshift(No(t,s,r)),s=bo(t,e),s!=null&&i.push(No(t,s,r))),t=t.return}return i}function Yr(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Zh(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=bo(n,s),l!=null&&o.unshift(No(n,l,a))):r||(l=bo(n,s),l!=null&&o.push(No(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var A_=/\r\n?/g,w_=/\u0000|\uFFFD/g;function Qh(t){return(typeof t=="string"?t:""+t).replace(A_,`
`).replace(w_,"")}function fa(t,e,n){if(e=Qh(e),Qh(t)!==e&&n)throw Error(ie(425))}function xl(){}var ku=null,zu=null;function Bu(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Hu=typeof setTimeout=="function"?setTimeout:void 0,b_=typeof clearTimeout=="function"?clearTimeout:void 0,Jh=typeof Promise=="function"?Promise:void 0,C_=typeof queueMicrotask=="function"?queueMicrotask:typeof Jh<"u"?function(t){return Jh.resolve(null).then(t).catch(R_)}:Hu;function R_(t){setTimeout(function(){throw t})}function bc(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Po(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Po(e)}function or(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function ep(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var js=Math.random().toString(36).slice(2),ii="__reactFiber$"+js,Uo="__reactProps$"+js,Di="__reactContainer$"+js,Vu="__reactEvents$"+js,P_="__reactListeners$"+js,D_="__reactHandles$"+js;function Rr(t){var e=t[ii];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Di]||n[ii]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=ep(t);t!==null;){if(n=t[ii])return n;t=ep(t)}return e}t=n,n=t.parentNode}return null}function $o(t){return t=t[ii]||t[Di],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ms(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(ie(33))}function jl(t){return t[Uo]||null}var Gu=[],gs=-1;function gr(t){return{current:t}}function gt(t){0>gs||(t.current=Gu[gs],Gu[gs]=null,gs--)}function dt(t,e){gs++,Gu[gs]=t.current,t.current=e}var fr={},Qt=gr(fr),un=gr(!1),Fr=fr;function Ls(t,e){var n=t.type.contextTypes;if(!n)return fr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function dn(t){return t=t.childContextTypes,t!=null}function vl(){gt(un),gt(Qt)}function tp(t,e,n){if(Qt.current!==fr)throw Error(ie(168));dt(Qt,e),dt(un,n)}function Hg(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ie(108,mv(t)||"Unknown",r));return Mt({},n,i)}function _l(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||fr,Fr=Qt.current,dt(Qt,t),dt(un,un.current),!0}function np(t,e,n){var i=t.stateNode;if(!i)throw Error(ie(169));n?(t=Hg(t,e,Fr),i.__reactInternalMemoizedMergedChildContext=t,gt(un),gt(Qt),dt(Qt,t)):gt(un),dt(un,n)}var Si=null,Xl=!1,Cc=!1;function Vg(t){Si===null?Si=[t]:Si.push(t)}function L_(t){Xl=!0,Vg(t)}function xr(){if(!Cc&&Si!==null){Cc=!0;var t=0,e=it;try{var n=Si;for(it=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Si=null,Xl=!1}catch(r){throw Si!==null&&(Si=Si.slice(t+1)),hg(mf,xr),r}finally{it=e,Cc=!1}}return null}var xs=[],vs=0,Sl=null,yl=0,bn=[],Cn=0,Or=null,Mi=1,Ei="";function Tr(t,e){xs[vs++]=yl,xs[vs++]=Sl,Sl=t,yl=e}function Gg(t,e,n){bn[Cn++]=Mi,bn[Cn++]=Ei,bn[Cn++]=Or,Or=t;var i=Mi;t=Ei;var r=32-Xn(i)-1;i&=~(1<<r),n+=1;var s=32-Xn(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Mi=1<<32-Xn(e)+r|n<<r|i,Ei=s+t}else Mi=1<<s|n<<r|i,Ei=t}function Tf(t){t.return!==null&&(Tr(t,1),Gg(t,1,0))}function Af(t){for(;t===Sl;)Sl=xs[--vs],xs[vs]=null,yl=xs[--vs],xs[vs]=null;for(;t===Or;)Or=bn[--Cn],bn[Cn]=null,Ei=bn[--Cn],bn[Cn]=null,Mi=bn[--Cn],bn[Cn]=null}var Sn=null,_n=null,vt=!1,Gn=null;function Wg(t,e){var n=Dn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function ip(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Sn=t,_n=or(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Sn=t,_n=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Or!==null?{id:Mi,overflow:Ei}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Dn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Sn=t,_n=null,!0):!1;default:return!1}}function Wu(t){return(t.mode&1)!==0&&(t.flags&128)===0}function ju(t){if(vt){var e=_n;if(e){var n=e;if(!ip(t,e)){if(Wu(t))throw Error(ie(418));e=or(n.nextSibling);var i=Sn;e&&ip(t,e)?Wg(i,n):(t.flags=t.flags&-4097|2,vt=!1,Sn=t)}}else{if(Wu(t))throw Error(ie(418));t.flags=t.flags&-4097|2,vt=!1,Sn=t}}}function rp(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Sn=t}function ha(t){if(t!==Sn)return!1;if(!vt)return rp(t),vt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Bu(t.type,t.memoizedProps)),e&&(e=_n)){if(Wu(t))throw jg(),Error(ie(418));for(;e;)Wg(t,e),e=or(e.nextSibling)}if(rp(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ie(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){_n=or(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}_n=null}}else _n=Sn?or(t.stateNode.nextSibling):null;return!0}function jg(){for(var t=_n;t;)t=or(t.nextSibling)}function Is(){_n=Sn=null,vt=!1}function wf(t){Gn===null?Gn=[t]:Gn.push(t)}var I_=Oi.ReactCurrentBatchConfig;function Js(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(ie(309));var i=n.stateNode}if(!i)throw Error(ie(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(ie(284));if(!n._owner)throw Error(ie(290,t))}return t}function pa(t,e){throw t=Object.prototype.toString.call(e),Error(ie(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function sp(t){var e=t._init;return e(t._payload)}function Xg(t){function e(d,v){if(t){var S=d.deletions;S===null?(d.deletions=[v],d.flags|=16):S.push(v)}}function n(d,v){if(!t)return null;for(;v!==null;)e(d,v),v=v.sibling;return null}function i(d,v){for(d=new Map;v!==null;)v.key!==null?d.set(v.key,v):d.set(v.index,v),v=v.sibling;return d}function r(d,v){return d=ur(d,v),d.index=0,d.sibling=null,d}function s(d,v,S){return d.index=S,t?(S=d.alternate,S!==null?(S=S.index,S<v?(d.flags|=2,v):S):(d.flags|=2,v)):(d.flags|=1048576,v)}function o(d){return t&&d.alternate===null&&(d.flags|=2),d}function a(d,v,S,E){return v===null||v.tag!==6?(v=Uc(S,d.mode,E),v.return=d,v):(v=r(v,S),v.return=d,v)}function l(d,v,S,E){var C=S.type;return C===ds?f(d,v,S.props.children,E,S.key):v!==null&&(v.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===qi&&sp(C)===v.type)?(E=r(v,S.props),E.ref=Js(d,v,S),E.return=d,E):(E=nl(S.type,S.key,S.props,null,d.mode,E),E.ref=Js(d,v,S),E.return=d,E)}function c(d,v,S,E){return v===null||v.tag!==4||v.stateNode.containerInfo!==S.containerInfo||v.stateNode.implementation!==S.implementation?(v=Fc(S,d.mode,E),v.return=d,v):(v=r(v,S.children||[]),v.return=d,v)}function f(d,v,S,E,C){return v===null||v.tag!==7?(v=Ur(S,d.mode,E,C),v.return=d,v):(v=r(v,S),v.return=d,v)}function m(d,v,S){if(typeof v=="string"&&v!==""||typeof v=="number")return v=Uc(""+v,d.mode,S),v.return=d,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case ia:return S=nl(v.type,v.key,v.props,null,d.mode,S),S.ref=Js(d,null,v),S.return=d,S;case us:return v=Fc(v,d.mode,S),v.return=d,v;case qi:var E=v._init;return m(d,E(v._payload),S)}if(uo(v)||qs(v))return v=Ur(v,d.mode,S,null),v.return=d,v;pa(d,v)}return null}function u(d,v,S,E){var C=v!==null?v.key:null;if(typeof S=="string"&&S!==""||typeof S=="number")return C!==null?null:a(d,v,""+S,E);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case ia:return S.key===C?l(d,v,S,E):null;case us:return S.key===C?c(d,v,S,E):null;case qi:return C=S._init,u(d,v,C(S._payload),E)}if(uo(S)||qs(S))return C!==null?null:f(d,v,S,E,null);pa(d,S)}return null}function g(d,v,S,E,C){if(typeof E=="string"&&E!==""||typeof E=="number")return d=d.get(S)||null,a(v,d,""+E,C);if(typeof E=="object"&&E!==null){switch(E.$$typeof){case ia:return d=d.get(E.key===null?S:E.key)||null,l(v,d,E,C);case us:return d=d.get(E.key===null?S:E.key)||null,c(v,d,E,C);case qi:var b=E._init;return g(d,v,S,b(E._payload),C)}if(uo(E)||qs(E))return d=d.get(S)||null,f(v,d,E,C,null);pa(v,E)}return null}function x(d,v,S,E){for(var C=null,b=null,R=v,M=v=0,P=null;R!==null&&M<S.length;M++){R.index>M?(P=R,R=null):P=R.sibling;var L=u(d,R,S[M],E);if(L===null){R===null&&(R=P);break}t&&R&&L.alternate===null&&e(d,R),v=s(L,v,M),b===null?C=L:b.sibling=L,b=L,R=P}if(M===S.length)return n(d,R),vt&&Tr(d,M),C;if(R===null){for(;M<S.length;M++)R=m(d,S[M],E),R!==null&&(v=s(R,v,M),b===null?C=R:b.sibling=R,b=R);return vt&&Tr(d,M),C}for(R=i(d,R);M<S.length;M++)P=g(R,d,M,S[M],E),P!==null&&(t&&P.alternate!==null&&R.delete(P.key===null?M:P.key),v=s(P,v,M),b===null?C=P:b.sibling=P,b=P);return t&&R.forEach(function(D){return e(d,D)}),vt&&Tr(d,M),C}function T(d,v,S,E){var C=qs(S);if(typeof C!="function")throw Error(ie(150));if(S=C.call(S),S==null)throw Error(ie(151));for(var b=C=null,R=v,M=v=0,P=null,L=S.next();R!==null&&!L.done;M++,L=S.next()){R.index>M?(P=R,R=null):P=R.sibling;var D=u(d,R,L.value,E);if(D===null){R===null&&(R=P);break}t&&R&&D.alternate===null&&e(d,R),v=s(D,v,M),b===null?C=D:b.sibling=D,b=D,R=P}if(L.done)return n(d,R),vt&&Tr(d,M),C;if(R===null){for(;!L.done;M++,L=S.next())L=m(d,L.value,E),L!==null&&(v=s(L,v,M),b===null?C=L:b.sibling=L,b=L);return vt&&Tr(d,M),C}for(R=i(d,R);!L.done;M++,L=S.next())L=g(R,d,M,L.value,E),L!==null&&(t&&L.alternate!==null&&R.delete(L.key===null?M:L.key),v=s(L,v,M),b===null?C=L:b.sibling=L,b=L);return t&&R.forEach(function(B){return e(d,B)}),vt&&Tr(d,M),C}function _(d,v,S,E){if(typeof S=="object"&&S!==null&&S.type===ds&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case ia:e:{for(var C=S.key,b=v;b!==null;){if(b.key===C){if(C=S.type,C===ds){if(b.tag===7){n(d,b.sibling),v=r(b,S.props.children),v.return=d,d=v;break e}}else if(b.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===qi&&sp(C)===b.type){n(d,b.sibling),v=r(b,S.props),v.ref=Js(d,b,S),v.return=d,d=v;break e}n(d,b);break}else e(d,b);b=b.sibling}S.type===ds?(v=Ur(S.props.children,d.mode,E,S.key),v.return=d,d=v):(E=nl(S.type,S.key,S.props,null,d.mode,E),E.ref=Js(d,v,S),E.return=d,d=E)}return o(d);case us:e:{for(b=S.key;v!==null;){if(v.key===b)if(v.tag===4&&v.stateNode.containerInfo===S.containerInfo&&v.stateNode.implementation===S.implementation){n(d,v.sibling),v=r(v,S.children||[]),v.return=d,d=v;break e}else{n(d,v);break}else e(d,v);v=v.sibling}v=Fc(S,d.mode,E),v.return=d,d=v}return o(d);case qi:return b=S._init,_(d,v,b(S._payload),E)}if(uo(S))return x(d,v,S,E);if(qs(S))return T(d,v,S,E);pa(d,S)}return typeof S=="string"&&S!==""||typeof S=="number"?(S=""+S,v!==null&&v.tag===6?(n(d,v.sibling),v=r(v,S),v.return=d,d=v):(n(d,v),v=Uc(S,d.mode,E),v.return=d,d=v),o(d)):n(d,v)}return _}var Ns=Xg(!0),$g=Xg(!1),Ml=gr(null),El=null,_s=null,bf=null;function Cf(){bf=_s=El=null}function Rf(t){var e=Ml.current;gt(Ml),t._currentValue=e}function Xu(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function ws(t,e){El=t,bf=_s=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(cn=!0),t.firstContext=null)}function Un(t){var e=t._currentValue;if(bf!==t)if(t={context:t,memoizedValue:e,next:null},_s===null){if(El===null)throw Error(ie(308));_s=t,El.dependencies={lanes:0,firstContext:t}}else _s=_s.next=t;return e}var Pr=null;function Pf(t){Pr===null?Pr=[t]:Pr.push(t)}function qg(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Pf(e)):(n.next=r.next,r.next=n),e.interleaved=n,Li(t,i)}function Li(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Yi=!1;function Df(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Yg(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function wi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function ar(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,Ze&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Li(t,n)}return r=i.interleaved,r===null?(e.next=e,Pf(i)):(e.next=r.next,r.next=e),i.interleaved=e,Li(t,n)}function Ka(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,gf(t,n)}}function op(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Tl(t,e,n,i){var r=t.updateQueue;Yi=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var f=t.alternate;f!==null&&(f=f.updateQueue,a=f.lastBaseUpdate,a!==o&&(a===null?f.firstBaseUpdate=c:a.next=c,f.lastBaseUpdate=l))}if(s!==null){var m=r.baseState;o=0,f=c=l=null,a=s;do{var u=a.lane,g=a.eventTime;if((i&u)===u){f!==null&&(f=f.next={eventTime:g,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var x=t,T=a;switch(u=e,g=n,T.tag){case 1:if(x=T.payload,typeof x=="function"){m=x.call(g,m,u);break e}m=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=T.payload,u=typeof x=="function"?x.call(g,m,u):x,u==null)break e;m=Mt({},m,u);break e;case 2:Yi=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,u=r.effects,u===null?r.effects=[a]:u.push(a))}else g={eventTime:g,lane:u,tag:a.tag,payload:a.payload,callback:a.callback,next:null},f===null?(c=f=g,l=m):f=f.next=g,o|=u;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;u=a,a=u.next,u.next=null,r.lastBaseUpdate=u,r.shared.pending=null}}while(!0);if(f===null&&(l=m),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=f,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);zr|=o,t.lanes=o,t.memoizedState=m}}function ap(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(ie(191,r));r.call(i)}}}var qo={},ai=gr(qo),Fo=gr(qo),Oo=gr(qo);function Dr(t){if(t===qo)throw Error(ie(174));return t}function Lf(t,e){switch(dt(Oo,e),dt(Fo,t),dt(ai,qo),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:wu(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=wu(e,t)}gt(ai),dt(ai,e)}function Us(){gt(ai),gt(Fo),gt(Oo)}function Kg(t){Dr(Oo.current);var e=Dr(ai.current),n=wu(e,t.type);e!==n&&(dt(Fo,t),dt(ai,n))}function If(t){Fo.current===t&&(gt(ai),gt(Fo))}var St=gr(0);function Al(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Rc=[];function Nf(){for(var t=0;t<Rc.length;t++)Rc[t]._workInProgressVersionPrimary=null;Rc.length=0}var Za=Oi.ReactCurrentDispatcher,Pc=Oi.ReactCurrentBatchConfig,kr=0,yt=null,Nt=null,zt=null,wl=!1,yo=!1,ko=0,N_=0;function Xt(){throw Error(ie(321))}function Uf(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!qn(t[n],e[n]))return!1;return!0}function Ff(t,e,n,i,r,s){if(kr=s,yt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Za.current=t===null||t.memoizedState===null?k_:z_,t=n(i,r),yo){s=0;do{if(yo=!1,ko=0,25<=s)throw Error(ie(301));s+=1,zt=Nt=null,e.updateQueue=null,Za.current=B_,t=n(i,r)}while(yo)}if(Za.current=bl,e=Nt!==null&&Nt.next!==null,kr=0,zt=Nt=yt=null,wl=!1,e)throw Error(ie(300));return t}function Of(){var t=ko!==0;return ko=0,t}function ti(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return zt===null?yt.memoizedState=zt=t:zt=zt.next=t,zt}function Fn(){if(Nt===null){var t=yt.alternate;t=t!==null?t.memoizedState:null}else t=Nt.next;var e=zt===null?yt.memoizedState:zt.next;if(e!==null)zt=e,Nt=t;else{if(t===null)throw Error(ie(310));Nt=t,t={memoizedState:Nt.memoizedState,baseState:Nt.baseState,baseQueue:Nt.baseQueue,queue:Nt.queue,next:null},zt===null?yt.memoizedState=zt=t:zt=zt.next=t}return zt}function zo(t,e){return typeof e=="function"?e(t):e}function Dc(t){var e=Fn(),n=e.queue;if(n===null)throw Error(ie(311));n.lastRenderedReducer=t;var i=Nt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var f=c.lane;if((kr&f)===f)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var m={lane:f,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=m,o=i):l=l.next=m,yt.lanes|=f,zr|=f}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,qn(i,e.memoizedState)||(cn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,yt.lanes|=s,zr|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Lc(t){var e=Fn(),n=e.queue;if(n===null)throw Error(ie(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);qn(s,e.memoizedState)||(cn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function Zg(){}function Qg(t,e){var n=yt,i=Fn(),r=e(),s=!qn(i.memoizedState,r);if(s&&(i.memoizedState=r,cn=!0),i=i.queue,kf(t0.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||zt!==null&&zt.memoizedState.tag&1){if(n.flags|=2048,Bo(9,e0.bind(null,n,i,r,e),void 0,null),Bt===null)throw Error(ie(349));kr&30||Jg(n,e,r)}return r}function Jg(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=yt.updateQueue,e===null?(e={lastEffect:null,stores:null},yt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function e0(t,e,n,i){e.value=n,e.getSnapshot=i,n0(e)&&i0(t)}function t0(t,e,n){return n(function(){n0(e)&&i0(t)})}function n0(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!qn(t,n)}catch{return!0}}function i0(t){var e=Li(t,1);e!==null&&$n(e,t,1,-1)}function lp(t){var e=ti();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:zo,lastRenderedState:t},e.queue=t,t=t.dispatch=O_.bind(null,yt,t),[e.memoizedState,t]}function Bo(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=yt.updateQueue,e===null?(e={lastEffect:null,stores:null},yt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function r0(){return Fn().memoizedState}function Qa(t,e,n,i){var r=ti();yt.flags|=t,r.memoizedState=Bo(1|e,n,void 0,i===void 0?null:i)}function $l(t,e,n,i){var r=Fn();i=i===void 0?null:i;var s=void 0;if(Nt!==null){var o=Nt.memoizedState;if(s=o.destroy,i!==null&&Uf(i,o.deps)){r.memoizedState=Bo(e,n,s,i);return}}yt.flags|=t,r.memoizedState=Bo(1|e,n,s,i)}function cp(t,e){return Qa(8390656,8,t,e)}function kf(t,e){return $l(2048,8,t,e)}function s0(t,e){return $l(4,2,t,e)}function o0(t,e){return $l(4,4,t,e)}function a0(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function l0(t,e,n){return n=n!=null?n.concat([t]):null,$l(4,4,a0.bind(null,e,t),n)}function zf(){}function c0(t,e){var n=Fn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Uf(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function u0(t,e){var n=Fn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Uf(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function d0(t,e,n){return kr&21?(qn(n,e)||(n=gg(),yt.lanes|=n,zr|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,cn=!0),t.memoizedState=n)}function U_(t,e){var n=it;it=n!==0&&4>n?n:4,t(!0);var i=Pc.transition;Pc.transition={};try{t(!1),e()}finally{it=n,Pc.transition=i}}function f0(){return Fn().memoizedState}function F_(t,e,n){var i=cr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},h0(t))p0(e,n);else if(n=qg(t,e,n,i),n!==null){var r=nn();$n(n,t,i,r),m0(n,e,i)}}function O_(t,e,n){var i=cr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(h0(t))p0(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,qn(a,o)){var l=e.interleaved;l===null?(r.next=r,Pf(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=qg(t,e,r,i),n!==null&&(r=nn(),$n(n,t,i,r),m0(n,e,i))}}function h0(t){var e=t.alternate;return t===yt||e!==null&&e===yt}function p0(t,e){yo=wl=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function m0(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,gf(t,n)}}var bl={readContext:Un,useCallback:Xt,useContext:Xt,useEffect:Xt,useImperativeHandle:Xt,useInsertionEffect:Xt,useLayoutEffect:Xt,useMemo:Xt,useReducer:Xt,useRef:Xt,useState:Xt,useDebugValue:Xt,useDeferredValue:Xt,useTransition:Xt,useMutableSource:Xt,useSyncExternalStore:Xt,useId:Xt,unstable_isNewReconciler:!1},k_={readContext:Un,useCallback:function(t,e){return ti().memoizedState=[t,e===void 0?null:e],t},useContext:Un,useEffect:cp,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Qa(4194308,4,a0.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Qa(4194308,4,t,e)},useInsertionEffect:function(t,e){return Qa(4,2,t,e)},useMemo:function(t,e){var n=ti();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=ti();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=F_.bind(null,yt,t),[i.memoizedState,t]},useRef:function(t){var e=ti();return t={current:t},e.memoizedState=t},useState:lp,useDebugValue:zf,useDeferredValue:function(t){return ti().memoizedState=t},useTransition:function(){var t=lp(!1),e=t[0];return t=U_.bind(null,t[1]),ti().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=yt,r=ti();if(vt){if(n===void 0)throw Error(ie(407));n=n()}else{if(n=e(),Bt===null)throw Error(ie(349));kr&30||Jg(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,cp(t0.bind(null,i,s,t),[t]),i.flags|=2048,Bo(9,e0.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=ti(),e=Bt.identifierPrefix;if(vt){var n=Ei,i=Mi;n=(i&~(1<<32-Xn(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=ko++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=N_++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},z_={readContext:Un,useCallback:c0,useContext:Un,useEffect:kf,useImperativeHandle:l0,useInsertionEffect:s0,useLayoutEffect:o0,useMemo:u0,useReducer:Dc,useRef:r0,useState:function(){return Dc(zo)},useDebugValue:zf,useDeferredValue:function(t){var e=Fn();return d0(e,Nt.memoizedState,t)},useTransition:function(){var t=Dc(zo)[0],e=Fn().memoizedState;return[t,e]},useMutableSource:Zg,useSyncExternalStore:Qg,useId:f0,unstable_isNewReconciler:!1},B_={readContext:Un,useCallback:c0,useContext:Un,useEffect:kf,useImperativeHandle:l0,useInsertionEffect:s0,useLayoutEffect:o0,useMemo:u0,useReducer:Lc,useRef:r0,useState:function(){return Lc(zo)},useDebugValue:zf,useDeferredValue:function(t){var e=Fn();return Nt===null?e.memoizedState=t:d0(e,Nt.memoizedState,t)},useTransition:function(){var t=Lc(zo)[0],e=Fn().memoizedState;return[t,e]},useMutableSource:Zg,useSyncExternalStore:Qg,useId:f0,unstable_isNewReconciler:!1};function Hn(t,e){if(t&&t.defaultProps){e=Mt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function $u(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Mt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var ql={isMounted:function(t){return(t=t._reactInternals)?jr(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=nn(),r=cr(t),s=wi(i,r);s.payload=e,n!=null&&(s.callback=n),e=ar(t,s,r),e!==null&&($n(e,t,r,i),Ka(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=nn(),r=cr(t),s=wi(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=ar(t,s,r),e!==null&&($n(e,t,r,i),Ka(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=nn(),i=cr(t),r=wi(n,i);r.tag=2,e!=null&&(r.callback=e),e=ar(t,r,i),e!==null&&($n(e,t,i,n),Ka(e,t,i))}};function up(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Lo(n,i)||!Lo(r,s):!0}function g0(t,e,n){var i=!1,r=fr,s=e.contextType;return typeof s=="object"&&s!==null?s=Un(s):(r=dn(e)?Fr:Qt.current,i=e.contextTypes,s=(i=i!=null)?Ls(t,r):fr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=ql,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function dp(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&ql.enqueueReplaceState(e,e.state,null)}function qu(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Df(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Un(s):(s=dn(e)?Fr:Qt.current,r.context=Ls(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&($u(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&ql.enqueueReplaceState(r,r.state,null),Tl(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function Fs(t,e){try{var n="",i=e;do n+=pv(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Ic(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Yu(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var H_=typeof WeakMap=="function"?WeakMap:Map;function x0(t,e,n){n=wi(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Rl||(Rl=!0,sd=i),Yu(t,e)},n}function v0(t,e,n){n=wi(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Yu(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Yu(t,e),typeof i!="function"&&(lr===null?lr=new Set([this]):lr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function fp(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new H_;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=tS.bind(null,t,e,n),e.then(t,t))}function hp(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function pp(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=wi(-1,1),e.tag=2,ar(n,e,1))),n.lanes|=1),t)}var V_=Oi.ReactCurrentOwner,cn=!1;function tn(t,e,n,i){e.child=t===null?$g(e,null,n,i):Ns(e,t.child,n,i)}function mp(t,e,n,i,r){n=n.render;var s=e.ref;return ws(e,r),i=Ff(t,e,n,i,s,r),n=Of(),t!==null&&!cn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ii(t,e,r)):(vt&&n&&Tf(e),e.flags|=1,tn(t,e,i,r),e.child)}function gp(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!$f(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,_0(t,e,s,i,r)):(t=nl(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:Lo,n(o,i)&&t.ref===e.ref)return Ii(t,e,r)}return e.flags|=1,t=ur(s,i),t.ref=e.ref,t.return=e,e.child=t}function _0(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(Lo(s,i)&&t.ref===e.ref)if(cn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(cn=!0);else return e.lanes=t.lanes,Ii(t,e,r)}return Ku(t,e,n,i,r)}function S0(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},dt(ys,vn),vn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,dt(ys,vn),vn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,dt(ys,vn),vn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,dt(ys,vn),vn|=i;return tn(t,e,r,n),e.child}function y0(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Ku(t,e,n,i,r){var s=dn(n)?Fr:Qt.current;return s=Ls(e,s),ws(e,r),n=Ff(t,e,n,i,s,r),i=Of(),t!==null&&!cn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ii(t,e,r)):(vt&&i&&Tf(e),e.flags|=1,tn(t,e,n,r),e.child)}function xp(t,e,n,i,r){if(dn(n)){var s=!0;_l(e)}else s=!1;if(ws(e,r),e.stateNode===null)Ja(t,e),g0(e,n,i),qu(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=n.contextType;typeof c=="object"&&c!==null?c=Un(c):(c=dn(n)?Fr:Qt.current,c=Ls(e,c));var f=n.getDerivedStateFromProps,m=typeof f=="function"||typeof o.getSnapshotBeforeUpdate=="function";m||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&dp(e,o,i,c),Yi=!1;var u=e.memoizedState;o.state=u,Tl(e,i,o,r),l=e.memoizedState,a!==i||u!==l||un.current||Yi?(typeof f=="function"&&($u(e,n,f,i),l=e.memoizedState),(a=Yi||up(e,n,a,i,u,l,c))?(m||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,Yg(t,e),a=e.memoizedProps,c=e.type===e.elementType?a:Hn(e.type,a),o.props=c,m=e.pendingProps,u=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=Un(l):(l=dn(n)?Fr:Qt.current,l=Ls(e,l));var g=n.getDerivedStateFromProps;(f=typeof g=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==m||u!==l)&&dp(e,o,i,l),Yi=!1,u=e.memoizedState,o.state=u,Tl(e,i,o,r);var x=e.memoizedState;a!==m||u!==x||un.current||Yi?(typeof g=="function"&&($u(e,n,g,i),x=e.memoizedState),(c=Yi||up(e,n,c,i,u,x,l)||!1)?(f||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,x,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,x,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=x),o.props=i,o.state=x,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),i=!1)}return Zu(t,e,n,i,s,r)}function Zu(t,e,n,i,r,s){y0(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&np(e,n,!1),Ii(t,e,s);i=e.stateNode,V_.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=Ns(e,t.child,null,s),e.child=Ns(e,null,a,s)):tn(t,e,a,s),e.memoizedState=i.state,r&&np(e,n,!0),e.child}function M0(t){var e=t.stateNode;e.pendingContext?tp(t,e.pendingContext,e.pendingContext!==e.context):e.context&&tp(t,e.context,!1),Lf(t,e.containerInfo)}function vp(t,e,n,i,r){return Is(),wf(r),e.flags|=256,tn(t,e,n,i),e.child}var Qu={dehydrated:null,treeContext:null,retryLane:0};function Ju(t){return{baseLanes:t,cachePool:null,transitions:null}}function E0(t,e,n){var i=e.pendingProps,r=St.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),dt(St,r&1),t===null)return ju(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Zl(o,i,0,null),t=Ur(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Ju(n),e.memoizedState=Qu,t):Bf(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return G_(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=ur(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=ur(a,s):(s=Ur(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?Ju(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=Qu,i}return s=t.child,t=s.sibling,i=ur(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Bf(t,e){return e=Zl({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function ma(t,e,n,i){return i!==null&&wf(i),Ns(e,t.child,null,n),t=Bf(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function G_(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=Ic(Error(ie(422))),ma(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Zl({mode:"visible",children:i.children},r,0,null),s=Ur(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Ns(e,t.child,null,o),e.child.memoizedState=Ju(o),e.memoizedState=Qu,s);if(!(e.mode&1))return ma(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(ie(419)),i=Ic(s,i,void 0),ma(t,e,o,i)}if(a=(o&t.childLanes)!==0,cn||a){if(i=Bt,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Li(t,r),$n(i,t,r,-1))}return Xf(),i=Ic(Error(ie(421))),ma(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=nS.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,_n=or(r.nextSibling),Sn=e,vt=!0,Gn=null,t!==null&&(bn[Cn++]=Mi,bn[Cn++]=Ei,bn[Cn++]=Or,Mi=t.id,Ei=t.overflow,Or=e),e=Bf(e,i.children),e.flags|=4096,e)}function _p(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Xu(t.return,e,n)}function Nc(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function T0(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(tn(t,e,i.children,n),i=St.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&_p(t,n,e);else if(t.tag===19)_p(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(dt(St,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Al(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Nc(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Al(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Nc(e,!0,n,null,s);break;case"together":Nc(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Ja(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Ii(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),zr|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(ie(153));if(e.child!==null){for(t=e.child,n=ur(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=ur(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function W_(t,e,n){switch(e.tag){case 3:M0(e),Is();break;case 5:Kg(e);break;case 1:dn(e.type)&&_l(e);break;case 4:Lf(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;dt(Ml,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(dt(St,St.current&1),e.flags|=128,null):n&e.child.childLanes?E0(t,e,n):(dt(St,St.current&1),t=Ii(t,e,n),t!==null?t.sibling:null);dt(St,St.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return T0(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),dt(St,St.current),i)break;return null;case 22:case 23:return e.lanes=0,S0(t,e,n)}return Ii(t,e,n)}var A0,ed,w0,b0;A0=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};ed=function(){};w0=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,Dr(ai.current);var s=null;switch(n){case"input":r=Mu(t,r),i=Mu(t,i),s=[];break;case"select":r=Mt({},r,{value:void 0}),i=Mt({},i,{value:void 0}),s=[];break;case"textarea":r=Au(t,r),i=Au(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=xl)}bu(n,i);var o;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Ao.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Ao.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&mt("scroll",t),s||a===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};b0=function(t,e,n,i){n!==i&&(e.flags|=4)};function eo(t,e){if(!vt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function $t(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function j_(t,e,n){var i=e.pendingProps;switch(Af(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $t(e),null;case 1:return dn(e.type)&&vl(),$t(e),null;case 3:return i=e.stateNode,Us(),gt(un),gt(Qt),Nf(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(ha(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Gn!==null&&(ld(Gn),Gn=null))),ed(t,e),$t(e),null;case 5:If(e);var r=Dr(Oo.current);if(n=e.type,t!==null&&e.stateNode!=null)w0(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ie(166));return $t(e),null}if(t=Dr(ai.current),ha(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[ii]=e,i[Uo]=s,t=(e.mode&1)!==0,n){case"dialog":mt("cancel",i),mt("close",i);break;case"iframe":case"object":case"embed":mt("load",i);break;case"video":case"audio":for(r=0;r<ho.length;r++)mt(ho[r],i);break;case"source":mt("error",i);break;case"img":case"image":case"link":mt("error",i),mt("load",i);break;case"details":mt("toggle",i);break;case"input":Ch(i,s),mt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},mt("invalid",i);break;case"textarea":Ph(i,s),mt("invalid",i)}bu(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&fa(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&fa(i.textContent,a,t),r=["children",""+a]):Ao.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&mt("scroll",i)}switch(n){case"input":ra(i),Rh(i,s,!0);break;case"textarea":ra(i),Dh(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=xl)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=tg(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[ii]=e,t[Uo]=i,A0(t,e,!1,!1),e.stateNode=t;e:{switch(o=Cu(n,i),n){case"dialog":mt("cancel",t),mt("close",t),r=i;break;case"iframe":case"object":case"embed":mt("load",t),r=i;break;case"video":case"audio":for(r=0;r<ho.length;r++)mt(ho[r],t);r=i;break;case"source":mt("error",t),r=i;break;case"img":case"image":case"link":mt("error",t),mt("load",t),r=i;break;case"details":mt("toggle",t),r=i;break;case"input":Ch(t,i),r=Mu(t,i),mt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Mt({},i,{value:void 0}),mt("invalid",t);break;case"textarea":Ph(t,i),r=Au(t,i),mt("invalid",t);break;default:r=i}bu(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?rg(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&ng(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&wo(t,l):typeof l=="number"&&wo(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Ao.hasOwnProperty(s)?l!=null&&s==="onScroll"&&mt("scroll",t):l!=null&&uf(t,s,l,o))}switch(n){case"input":ra(t),Rh(t,i,!1);break;case"textarea":ra(t),Dh(t);break;case"option":i.value!=null&&t.setAttribute("value",""+dr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Ms(t,!!i.multiple,s,!1):i.defaultValue!=null&&Ms(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=xl)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return $t(e),null;case 6:if(t&&e.stateNode!=null)b0(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ie(166));if(n=Dr(Oo.current),Dr(ai.current),ha(e)){if(i=e.stateNode,n=e.memoizedProps,i[ii]=e,(s=i.nodeValue!==n)&&(t=Sn,t!==null))switch(t.tag){case 3:fa(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&fa(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[ii]=e,e.stateNode=i}return $t(e),null;case 13:if(gt(St),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(vt&&_n!==null&&e.mode&1&&!(e.flags&128))jg(),Is(),e.flags|=98560,s=!1;else if(s=ha(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(ie(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ie(317));s[ii]=e}else Is(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;$t(e),s=!1}else Gn!==null&&(ld(Gn),Gn=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||St.current&1?Ut===0&&(Ut=3):Xf())),e.updateQueue!==null&&(e.flags|=4),$t(e),null);case 4:return Us(),ed(t,e),t===null&&Io(e.stateNode.containerInfo),$t(e),null;case 10:return Rf(e.type._context),$t(e),null;case 17:return dn(e.type)&&vl(),$t(e),null;case 19:if(gt(St),s=e.memoizedState,s===null)return $t(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)eo(s,!1);else{if(Ut!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=Al(t),o!==null){for(e.flags|=128,eo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return dt(St,St.current&1|2),e.child}t=t.sibling}s.tail!==null&&Rt()>Os&&(e.flags|=128,i=!0,eo(s,!1),e.lanes=4194304)}else{if(!i)if(t=Al(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),eo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!vt)return $t(e),null}else 2*Rt()-s.renderingStartTime>Os&&n!==1073741824&&(e.flags|=128,i=!0,eo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Rt(),e.sibling=null,n=St.current,dt(St,i?n&1|2:n&1),e):($t(e),null);case 22:case 23:return jf(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?vn&1073741824&&($t(e),e.subtreeFlags&6&&(e.flags|=8192)):$t(e),null;case 24:return null;case 25:return null}throw Error(ie(156,e.tag))}function X_(t,e){switch(Af(e),e.tag){case 1:return dn(e.type)&&vl(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Us(),gt(un),gt(Qt),Nf(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return If(e),null;case 13:if(gt(St),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ie(340));Is()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return gt(St),null;case 4:return Us(),null;case 10:return Rf(e.type._context),null;case 22:case 23:return jf(),null;case 24:return null;default:return null}}var ga=!1,Kt=!1,$_=typeof WeakSet=="function"?WeakSet:Set,Te=null;function Ss(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Tt(t,e,i)}else n.current=null}function td(t,e,n){try{n()}catch(i){Tt(t,e,i)}}var Sp=!1;function q_(t,e){if(ku=pl,t=Lg(),Ef(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,c=0,f=0,m=t,u=null;t:for(;;){for(var g;m!==n||r!==0&&m.nodeType!==3||(a=o+r),m!==s||i!==0&&m.nodeType!==3||(l=o+i),m.nodeType===3&&(o+=m.nodeValue.length),(g=m.firstChild)!==null;)u=m,m=g;for(;;){if(m===t)break t;if(u===n&&++c===r&&(a=o),u===s&&++f===i&&(l=o),(g=m.nextSibling)!==null)break;m=u,u=m.parentNode}m=g}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(zu={focusedElem:t,selectionRange:n},pl=!1,Te=e;Te!==null;)if(e=Te,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Te=t;else for(;Te!==null;){e=Te;try{var x=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(x!==null){var T=x.memoizedProps,_=x.memoizedState,d=e.stateNode,v=d.getSnapshotBeforeUpdate(e.elementType===e.type?T:Hn(e.type,T),_);d.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var S=e.stateNode.containerInfo;S.nodeType===1?S.textContent="":S.nodeType===9&&S.documentElement&&S.removeChild(S.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ie(163))}}catch(E){Tt(e,e.return,E)}if(t=e.sibling,t!==null){t.return=e.return,Te=t;break}Te=e.return}return x=Sp,Sp=!1,x}function Mo(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&td(e,n,s)}r=r.next}while(r!==i)}}function Yl(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function nd(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function C0(t){var e=t.alternate;e!==null&&(t.alternate=null,C0(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[ii],delete e[Uo],delete e[Vu],delete e[P_],delete e[D_])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function R0(t){return t.tag===5||t.tag===3||t.tag===4}function yp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||R0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function id(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=xl));else if(i!==4&&(t=t.child,t!==null))for(id(t,e,n),t=t.sibling;t!==null;)id(t,e,n),t=t.sibling}function rd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(rd(t,e,n),t=t.sibling;t!==null;)rd(t,e,n),t=t.sibling}var Ht=null,Vn=!1;function Hi(t,e,n){for(n=n.child;n!==null;)P0(t,e,n),n=n.sibling}function P0(t,e,n){if(oi&&typeof oi.onCommitFiberUnmount=="function")try{oi.onCommitFiberUnmount(Hl,n)}catch{}switch(n.tag){case 5:Kt||Ss(n,e);case 6:var i=Ht,r=Vn;Ht=null,Hi(t,e,n),Ht=i,Vn=r,Ht!==null&&(Vn?(t=Ht,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Ht.removeChild(n.stateNode));break;case 18:Ht!==null&&(Vn?(t=Ht,n=n.stateNode,t.nodeType===8?bc(t.parentNode,n):t.nodeType===1&&bc(t,n),Po(t)):bc(Ht,n.stateNode));break;case 4:i=Ht,r=Vn,Ht=n.stateNode.containerInfo,Vn=!0,Hi(t,e,n),Ht=i,Vn=r;break;case 0:case 11:case 14:case 15:if(!Kt&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&td(n,e,o),r=r.next}while(r!==i)}Hi(t,e,n);break;case 1:if(!Kt&&(Ss(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){Tt(n,e,a)}Hi(t,e,n);break;case 21:Hi(t,e,n);break;case 22:n.mode&1?(Kt=(i=Kt)||n.memoizedState!==null,Hi(t,e,n),Kt=i):Hi(t,e,n);break;default:Hi(t,e,n)}}function Mp(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new $_),e.forEach(function(i){var r=iS.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function On(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:Ht=a.stateNode,Vn=!1;break e;case 3:Ht=a.stateNode.containerInfo,Vn=!0;break e;case 4:Ht=a.stateNode.containerInfo,Vn=!0;break e}a=a.return}if(Ht===null)throw Error(ie(160));P0(s,o,r),Ht=null,Vn=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Tt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)D0(e,t),e=e.sibling}function D0(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(On(e,t),Qn(t),i&4){try{Mo(3,t,t.return),Yl(3,t)}catch(T){Tt(t,t.return,T)}try{Mo(5,t,t.return)}catch(T){Tt(t,t.return,T)}}break;case 1:On(e,t),Qn(t),i&512&&n!==null&&Ss(n,n.return);break;case 5:if(On(e,t),Qn(t),i&512&&n!==null&&Ss(n,n.return),t.flags&32){var r=t.stateNode;try{wo(r,"")}catch(T){Tt(t,t.return,T)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Jm(r,s),Cu(a,o);var c=Cu(a,s);for(o=0;o<l.length;o+=2){var f=l[o],m=l[o+1];f==="style"?rg(r,m):f==="dangerouslySetInnerHTML"?ng(r,m):f==="children"?wo(r,m):uf(r,f,m,c)}switch(a){case"input":Eu(r,s);break;case"textarea":eg(r,s);break;case"select":var u=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var g=s.value;g!=null?Ms(r,!!s.multiple,g,!1):u!==!!s.multiple&&(s.defaultValue!=null?Ms(r,!!s.multiple,s.defaultValue,!0):Ms(r,!!s.multiple,s.multiple?[]:"",!1))}r[Uo]=s}catch(T){Tt(t,t.return,T)}}break;case 6:if(On(e,t),Qn(t),i&4){if(t.stateNode===null)throw Error(ie(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(T){Tt(t,t.return,T)}}break;case 3:if(On(e,t),Qn(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Po(e.containerInfo)}catch(T){Tt(t,t.return,T)}break;case 4:On(e,t),Qn(t);break;case 13:On(e,t),Qn(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Gf=Rt())),i&4&&Mp(t);break;case 22:if(f=n!==null&&n.memoizedState!==null,t.mode&1?(Kt=(c=Kt)||f,On(e,t),Kt=c):On(e,t),Qn(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!f&&t.mode&1)for(Te=t,f=t.child;f!==null;){for(m=Te=f;Te!==null;){switch(u=Te,g=u.child,u.tag){case 0:case 11:case 14:case 15:Mo(4,u,u.return);break;case 1:Ss(u,u.return);var x=u.stateNode;if(typeof x.componentWillUnmount=="function"){i=u,n=u.return;try{e=i,x.props=e.memoizedProps,x.state=e.memoizedState,x.componentWillUnmount()}catch(T){Tt(i,n,T)}}break;case 5:Ss(u,u.return);break;case 22:if(u.memoizedState!==null){Tp(m);continue}}g!==null?(g.return=u,Te=g):Tp(m)}f=f.sibling}e:for(f=null,m=t;;){if(m.tag===5){if(f===null){f=m;try{r=m.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=m.stateNode,l=m.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=ig("display",o))}catch(T){Tt(t,t.return,T)}}}else if(m.tag===6){if(f===null)try{m.stateNode.nodeValue=c?"":m.memoizedProps}catch(T){Tt(t,t.return,T)}}else if((m.tag!==22&&m.tag!==23||m.memoizedState===null||m===t)&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===t)break e;for(;m.sibling===null;){if(m.return===null||m.return===t)break e;f===m&&(f=null),m=m.return}f===m&&(f=null),m.sibling.return=m.return,m=m.sibling}}break;case 19:On(e,t),Qn(t),i&4&&Mp(t);break;case 21:break;default:On(e,t),Qn(t)}}function Qn(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(R0(n)){var i=n;break e}n=n.return}throw Error(ie(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(wo(r,""),i.flags&=-33);var s=yp(t);rd(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=yp(t);id(t,a,o);break;default:throw Error(ie(161))}}catch(l){Tt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function Y_(t,e,n){Te=t,L0(t)}function L0(t,e,n){for(var i=(t.mode&1)!==0;Te!==null;){var r=Te,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||ga;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Kt;a=ga;var c=Kt;if(ga=o,(Kt=l)&&!c)for(Te=r;Te!==null;)o=Te,l=o.child,o.tag===22&&o.memoizedState!==null?Ap(r):l!==null?(l.return=o,Te=l):Ap(r);for(;s!==null;)Te=s,L0(s),s=s.sibling;Te=r,ga=a,Kt=c}Ep(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Te=s):Ep(t)}}function Ep(t){for(;Te!==null;){var e=Te;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Kt||Yl(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Kt)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:Hn(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&ap(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}ap(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var f=c.memoizedState;if(f!==null){var m=f.dehydrated;m!==null&&Po(m)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ie(163))}Kt||e.flags&512&&nd(e)}catch(u){Tt(e,e.return,u)}}if(e===t){Te=null;break}if(n=e.sibling,n!==null){n.return=e.return,Te=n;break}Te=e.return}}function Tp(t){for(;Te!==null;){var e=Te;if(e===t){Te=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Te=n;break}Te=e.return}}function Ap(t){for(;Te!==null;){var e=Te;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Yl(4,e)}catch(l){Tt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Tt(e,r,l)}}var s=e.return;try{nd(e)}catch(l){Tt(e,s,l)}break;case 5:var o=e.return;try{nd(e)}catch(l){Tt(e,o,l)}}}catch(l){Tt(e,e.return,l)}if(e===t){Te=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Te=a;break}Te=e.return}}var K_=Math.ceil,Cl=Oi.ReactCurrentDispatcher,Hf=Oi.ReactCurrentOwner,Ln=Oi.ReactCurrentBatchConfig,Ze=0,Bt=null,Lt=null,Gt=0,vn=0,ys=gr(0),Ut=0,Ho=null,zr=0,Kl=0,Vf=0,Eo=null,ln=null,Gf=0,Os=1/0,_i=null,Rl=!1,sd=null,lr=null,xa=!1,tr=null,Pl=0,To=0,od=null,el=-1,tl=0;function nn(){return Ze&6?Rt():el!==-1?el:el=Rt()}function cr(t){return t.mode&1?Ze&2&&Gt!==0?Gt&-Gt:I_.transition!==null?(tl===0&&(tl=gg()),tl):(t=it,t!==0||(t=window.event,t=t===void 0?16:Eg(t.type)),t):1}function $n(t,e,n,i){if(50<To)throw To=0,od=null,Error(ie(185));jo(t,n,i),(!(Ze&2)||t!==Bt)&&(t===Bt&&(!(Ze&2)&&(Kl|=n),Ut===4&&Zi(t,Gt)),fn(t,i),n===1&&Ze===0&&!(e.mode&1)&&(Os=Rt()+500,Xl&&xr()))}function fn(t,e){var n=t.callbackNode;Iv(t,e);var i=hl(t,t===Bt?Gt:0);if(i===0)n!==null&&Nh(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Nh(n),e===1)t.tag===0?L_(wp.bind(null,t)):Vg(wp.bind(null,t)),C_(function(){!(Ze&6)&&xr()}),n=null;else{switch(xg(i)){case 1:n=mf;break;case 4:n=pg;break;case 16:n=fl;break;case 536870912:n=mg;break;default:n=fl}n=B0(n,I0.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function I0(t,e){if(el=-1,tl=0,Ze&6)throw Error(ie(327));var n=t.callbackNode;if(bs()&&t.callbackNode!==n)return null;var i=hl(t,t===Bt?Gt:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Dl(t,i);else{e=i;var r=Ze;Ze|=2;var s=U0();(Bt!==t||Gt!==e)&&(_i=null,Os=Rt()+500,Nr(t,e));do try{J_();break}catch(a){N0(t,a)}while(!0);Cf(),Cl.current=s,Ze=r,Lt!==null?e=0:(Bt=null,Gt=0,e=Ut)}if(e!==0){if(e===2&&(r=Iu(t),r!==0&&(i=r,e=ad(t,r))),e===1)throw n=Ho,Nr(t,0),Zi(t,i),fn(t,Rt()),n;if(e===6)Zi(t,i);else{if(r=t.current.alternate,!(i&30)&&!Z_(r)&&(e=Dl(t,i),e===2&&(s=Iu(t),s!==0&&(i=s,e=ad(t,s))),e===1))throw n=Ho,Nr(t,0),Zi(t,i),fn(t,Rt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(ie(345));case 2:Ar(t,ln,_i);break;case 3:if(Zi(t,i),(i&130023424)===i&&(e=Gf+500-Rt(),10<e)){if(hl(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){nn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Hu(Ar.bind(null,t,ln,_i),e);break}Ar(t,ln,_i);break;case 4:if(Zi(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-Xn(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Rt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*K_(i/1960))-i,10<i){t.timeoutHandle=Hu(Ar.bind(null,t,ln,_i),i);break}Ar(t,ln,_i);break;case 5:Ar(t,ln,_i);break;default:throw Error(ie(329))}}}return fn(t,Rt()),t.callbackNode===n?I0.bind(null,t):null}function ad(t,e){var n=Eo;return t.current.memoizedState.isDehydrated&&(Nr(t,e).flags|=256),t=Dl(t,e),t!==2&&(e=ln,ln=n,e!==null&&ld(e)),t}function ld(t){ln===null?ln=t:ln.push.apply(ln,t)}function Z_(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!qn(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Zi(t,e){for(e&=~Vf,e&=~Kl,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Xn(e),i=1<<n;t[n]=-1,e&=~i}}function wp(t){if(Ze&6)throw Error(ie(327));bs();var e=hl(t,0);if(!(e&1))return fn(t,Rt()),null;var n=Dl(t,e);if(t.tag!==0&&n===2){var i=Iu(t);i!==0&&(e=i,n=ad(t,i))}if(n===1)throw n=Ho,Nr(t,0),Zi(t,e),fn(t,Rt()),n;if(n===6)throw Error(ie(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Ar(t,ln,_i),fn(t,Rt()),null}function Wf(t,e){var n=Ze;Ze|=1;try{return t(e)}finally{Ze=n,Ze===0&&(Os=Rt()+500,Xl&&xr())}}function Br(t){tr!==null&&tr.tag===0&&!(Ze&6)&&bs();var e=Ze;Ze|=1;var n=Ln.transition,i=it;try{if(Ln.transition=null,it=1,t)return t()}finally{it=i,Ln.transition=n,Ze=e,!(Ze&6)&&xr()}}function jf(){vn=ys.current,gt(ys)}function Nr(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,b_(n)),Lt!==null)for(n=Lt.return;n!==null;){var i=n;switch(Af(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&vl();break;case 3:Us(),gt(un),gt(Qt),Nf();break;case 5:If(i);break;case 4:Us();break;case 13:gt(St);break;case 19:gt(St);break;case 10:Rf(i.type._context);break;case 22:case 23:jf()}n=n.return}if(Bt=t,Lt=t=ur(t.current,null),Gt=vn=e,Ut=0,Ho=null,Vf=Kl=zr=0,ln=Eo=null,Pr!==null){for(e=0;e<Pr.length;e++)if(n=Pr[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}Pr=null}return t}function N0(t,e){do{var n=Lt;try{if(Cf(),Za.current=bl,wl){for(var i=yt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}wl=!1}if(kr=0,zt=Nt=yt=null,yo=!1,ko=0,Hf.current=null,n===null||n.return===null){Ut=1,Ho=e,Lt=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=Gt,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,f=a,m=f.tag;if(!(f.mode&1)&&(m===0||m===11||m===15)){var u=f.alternate;u?(f.updateQueue=u.updateQueue,f.memoizedState=u.memoizedState,f.lanes=u.lanes):(f.updateQueue=null,f.memoizedState=null)}var g=hp(o);if(g!==null){g.flags&=-257,pp(g,o,a,s,e),g.mode&1&&fp(s,c,e),e=g,l=c;var x=e.updateQueue;if(x===null){var T=new Set;T.add(l),e.updateQueue=T}else x.add(l);break e}else{if(!(e&1)){fp(s,c,e),Xf();break e}l=Error(ie(426))}}else if(vt&&a.mode&1){var _=hp(o);if(_!==null){!(_.flags&65536)&&(_.flags|=256),pp(_,o,a,s,e),wf(Fs(l,a));break e}}s=l=Fs(l,a),Ut!==4&&(Ut=2),Eo===null?Eo=[s]:Eo.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=x0(s,l,e);op(s,d);break e;case 1:a=l;var v=s.type,S=s.stateNode;if(!(s.flags&128)&&(typeof v.getDerivedStateFromError=="function"||S!==null&&typeof S.componentDidCatch=="function"&&(lr===null||!lr.has(S)))){s.flags|=65536,e&=-e,s.lanes|=e;var E=v0(s,a,e);op(s,E);break e}}s=s.return}while(s!==null)}O0(n)}catch(C){e=C,Lt===n&&n!==null&&(Lt=n=n.return);continue}break}while(!0)}function U0(){var t=Cl.current;return Cl.current=bl,t===null?bl:t}function Xf(){(Ut===0||Ut===3||Ut===2)&&(Ut=4),Bt===null||!(zr&268435455)&&!(Kl&268435455)||Zi(Bt,Gt)}function Dl(t,e){var n=Ze;Ze|=2;var i=U0();(Bt!==t||Gt!==e)&&(_i=null,Nr(t,e));do try{Q_();break}catch(r){N0(t,r)}while(!0);if(Cf(),Ze=n,Cl.current=i,Lt!==null)throw Error(ie(261));return Bt=null,Gt=0,Ut}function Q_(){for(;Lt!==null;)F0(Lt)}function J_(){for(;Lt!==null&&!Tv();)F0(Lt)}function F0(t){var e=z0(t.alternate,t,vn);t.memoizedProps=t.pendingProps,e===null?O0(t):Lt=e,Hf.current=null}function O0(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=X_(n,e),n!==null){n.flags&=32767,Lt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Ut=6,Lt=null;return}}else if(n=j_(n,e,vn),n!==null){Lt=n;return}if(e=e.sibling,e!==null){Lt=e;return}Lt=e=t}while(e!==null);Ut===0&&(Ut=5)}function Ar(t,e,n){var i=it,r=Ln.transition;try{Ln.transition=null,it=1,eS(t,e,n,i)}finally{Ln.transition=r,it=i}return null}function eS(t,e,n,i){do bs();while(tr!==null);if(Ze&6)throw Error(ie(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(ie(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(Nv(t,s),t===Bt&&(Lt=Bt=null,Gt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||xa||(xa=!0,B0(fl,function(){return bs(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=Ln.transition,Ln.transition=null;var o=it;it=1;var a=Ze;Ze|=4,Hf.current=null,q_(t,n),D0(n,t),S_(zu),pl=!!ku,zu=ku=null,t.current=n,Y_(n),Av(),Ze=a,it=o,Ln.transition=s}else t.current=n;if(xa&&(xa=!1,tr=t,Pl=r),s=t.pendingLanes,s===0&&(lr=null),Cv(n.stateNode),fn(t,Rt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Rl)throw Rl=!1,t=sd,sd=null,t;return Pl&1&&t.tag!==0&&bs(),s=t.pendingLanes,s&1?t===od?To++:(To=0,od=t):To=0,xr(),null}function bs(){if(tr!==null){var t=xg(Pl),e=Ln.transition,n=it;try{if(Ln.transition=null,it=16>t?16:t,tr===null)var i=!1;else{if(t=tr,tr=null,Pl=0,Ze&6)throw Error(ie(331));var r=Ze;for(Ze|=4,Te=t.current;Te!==null;){var s=Te,o=s.child;if(Te.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(Te=c;Te!==null;){var f=Te;switch(f.tag){case 0:case 11:case 15:Mo(8,f,s)}var m=f.child;if(m!==null)m.return=f,Te=m;else for(;Te!==null;){f=Te;var u=f.sibling,g=f.return;if(C0(f),f===c){Te=null;break}if(u!==null){u.return=g,Te=u;break}Te=g}}}var x=s.alternate;if(x!==null){var T=x.child;if(T!==null){x.child=null;do{var _=T.sibling;T.sibling=null,T=_}while(T!==null)}}Te=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Te=o;else e:for(;Te!==null;){if(s=Te,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Mo(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,Te=d;break e}Te=s.return}}var v=t.current;for(Te=v;Te!==null;){o=Te;var S=o.child;if(o.subtreeFlags&2064&&S!==null)S.return=o,Te=S;else e:for(o=v;Te!==null;){if(a=Te,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Yl(9,a)}}catch(C){Tt(a,a.return,C)}if(a===o){Te=null;break e}var E=a.sibling;if(E!==null){E.return=a.return,Te=E;break e}Te=a.return}}if(Ze=r,xr(),oi&&typeof oi.onPostCommitFiberRoot=="function")try{oi.onPostCommitFiberRoot(Hl,t)}catch{}i=!0}return i}finally{it=n,Ln.transition=e}}return!1}function bp(t,e,n){e=Fs(n,e),e=x0(t,e,1),t=ar(t,e,1),e=nn(),t!==null&&(jo(t,1,e),fn(t,e))}function Tt(t,e,n){if(t.tag===3)bp(t,t,n);else for(;e!==null;){if(e.tag===3){bp(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(lr===null||!lr.has(i))){t=Fs(n,t),t=v0(e,t,1),e=ar(e,t,1),t=nn(),e!==null&&(jo(e,1,t),fn(e,t));break}}e=e.return}}function tS(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=nn(),t.pingedLanes|=t.suspendedLanes&n,Bt===t&&(Gt&n)===n&&(Ut===4||Ut===3&&(Gt&130023424)===Gt&&500>Rt()-Gf?Nr(t,0):Vf|=n),fn(t,e)}function k0(t,e){e===0&&(t.mode&1?(e=aa,aa<<=1,!(aa&130023424)&&(aa=4194304)):e=1);var n=nn();t=Li(t,e),t!==null&&(jo(t,e,n),fn(t,n))}function nS(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),k0(t,n)}function iS(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(ie(314))}i!==null&&i.delete(e),k0(t,n)}var z0;z0=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||un.current)cn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return cn=!1,W_(t,e,n);cn=!!(t.flags&131072)}else cn=!1,vt&&e.flags&1048576&&Gg(e,yl,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Ja(t,e),t=e.pendingProps;var r=Ls(e,Qt.current);ws(e,n),r=Ff(null,e,i,t,r,n);var s=Of();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,dn(i)?(s=!0,_l(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Df(e),r.updater=ql,e.stateNode=r,r._reactInternals=e,qu(e,i,t,n),e=Zu(null,e,i,!0,s,n)):(e.tag=0,vt&&s&&Tf(e),tn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Ja(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=sS(i),t=Hn(i,t),r){case 0:e=Ku(null,e,i,t,n);break e;case 1:e=xp(null,e,i,t,n);break e;case 11:e=mp(null,e,i,t,n);break e;case 14:e=gp(null,e,i,Hn(i.type,t),n);break e}throw Error(ie(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Hn(i,r),Ku(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Hn(i,r),xp(t,e,i,r,n);case 3:e:{if(M0(e),t===null)throw Error(ie(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Yg(t,e),Tl(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Fs(Error(ie(423)),e),e=vp(t,e,i,n,r);break e}else if(i!==r){r=Fs(Error(ie(424)),e),e=vp(t,e,i,n,r);break e}else for(_n=or(e.stateNode.containerInfo.firstChild),Sn=e,vt=!0,Gn=null,n=$g(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Is(),i===r){e=Ii(t,e,n);break e}tn(t,e,i,n)}e=e.child}return e;case 5:return Kg(e),t===null&&ju(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Bu(i,r)?o=null:s!==null&&Bu(i,s)&&(e.flags|=32),y0(t,e),tn(t,e,o,n),e.child;case 6:return t===null&&ju(e),null;case 13:return E0(t,e,n);case 4:return Lf(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Ns(e,null,i,n):tn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Hn(i,r),mp(t,e,i,r,n);case 7:return tn(t,e,e.pendingProps,n),e.child;case 8:return tn(t,e,e.pendingProps.children,n),e.child;case 12:return tn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,dt(Ml,i._currentValue),i._currentValue=o,s!==null)if(qn(s.value,o)){if(s.children===r.children&&!un.current){e=Ii(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=wi(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var f=c.pending;f===null?l.next=l:(l.next=f.next,f.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Xu(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(ie(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Xu(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}tn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,ws(e,n),r=Un(r),i=i(r),e.flags|=1,tn(t,e,i,n),e.child;case 14:return i=e.type,r=Hn(i,e.pendingProps),r=Hn(i.type,r),gp(t,e,i,r,n);case 15:return _0(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Hn(i,r),Ja(t,e),e.tag=1,dn(i)?(t=!0,_l(e)):t=!1,ws(e,n),g0(e,i,r),qu(e,i,r,n),Zu(null,e,i,!0,t,n);case 19:return T0(t,e,n);case 22:return S0(t,e,n)}throw Error(ie(156,e.tag))};function B0(t,e){return hg(t,e)}function rS(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Dn(t,e,n,i){return new rS(t,e,n,i)}function $f(t){return t=t.prototype,!(!t||!t.isReactComponent)}function sS(t){if(typeof t=="function")return $f(t)?1:0;if(t!=null){if(t=t.$$typeof,t===ff)return 11;if(t===hf)return 14}return 2}function ur(t,e){var n=t.alternate;return n===null?(n=Dn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function nl(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")$f(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case ds:return Ur(n.children,r,s,e);case df:o=8,r|=8;break;case vu:return t=Dn(12,n,e,r|2),t.elementType=vu,t.lanes=s,t;case _u:return t=Dn(13,n,e,r),t.elementType=_u,t.lanes=s,t;case Su:return t=Dn(19,n,e,r),t.elementType=Su,t.lanes=s,t;case Km:return Zl(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case qm:o=10;break e;case Ym:o=9;break e;case ff:o=11;break e;case hf:o=14;break e;case qi:o=16,i=null;break e}throw Error(ie(130,t==null?t:typeof t,""))}return e=Dn(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Ur(t,e,n,i){return t=Dn(7,t,i,e),t.lanes=n,t}function Zl(t,e,n,i){return t=Dn(22,t,i,e),t.elementType=Km,t.lanes=n,t.stateNode={isHidden:!1},t}function Uc(t,e,n){return t=Dn(6,t,null,e),t.lanes=n,t}function Fc(t,e,n){return e=Dn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function oS(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=gc(0),this.expirationTimes=gc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=gc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function qf(t,e,n,i,r,s,o,a,l){return t=new oS(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Dn(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Df(s),t}function aS(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:us,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function H0(t){if(!t)return fr;t=t._reactInternals;e:{if(jr(t)!==t||t.tag!==1)throw Error(ie(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(dn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ie(171))}if(t.tag===1){var n=t.type;if(dn(n))return Hg(t,n,e)}return e}function V0(t,e,n,i,r,s,o,a,l){return t=qf(n,i,!0,t,r,s,o,a,l),t.context=H0(null),n=t.current,i=nn(),r=cr(n),s=wi(i,r),s.callback=e??null,ar(n,s,r),t.current.lanes=r,jo(t,r,i),fn(t,i),t}function Ql(t,e,n,i){var r=e.current,s=nn(),o=cr(r);return n=H0(n),e.context===null?e.context=n:e.pendingContext=n,e=wi(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=ar(r,e,o),t!==null&&($n(t,r,o,s),Ka(t,r,o)),o}function Ll(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Cp(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Yf(t,e){Cp(t,e),(t=t.alternate)&&Cp(t,e)}function lS(){return null}var G0=typeof reportError=="function"?reportError:function(t){console.error(t)};function Kf(t){this._internalRoot=t}Jl.prototype.render=Kf.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ie(409));Ql(t,e,null,null)};Jl.prototype.unmount=Kf.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Br(function(){Ql(null,t,null,null)}),e[Di]=null}};function Jl(t){this._internalRoot=t}Jl.prototype.unstable_scheduleHydration=function(t){if(t){var e=Sg();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Ki.length&&e!==0&&e<Ki[n].priority;n++);Ki.splice(n,0,t),n===0&&Mg(t)}};function Zf(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function ec(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Rp(){}function cS(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Ll(o);s.call(c)}}var o=V0(e,i,t,0,null,!1,!1,"",Rp);return t._reactRootContainer=o,t[Di]=o.current,Io(t.nodeType===8?t.parentNode:t),Br(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=Ll(l);a.call(c)}}var l=qf(t,0,!1,null,null,!1,!1,"",Rp);return t._reactRootContainer=l,t[Di]=l.current,Io(t.nodeType===8?t.parentNode:t),Br(function(){Ql(e,l,n,i)}),l}function tc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Ll(o);a.call(l)}}Ql(e,o,t,r)}else o=cS(n,e,t,r,i);return Ll(o)}vg=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=fo(e.pendingLanes);n!==0&&(gf(e,n|1),fn(e,Rt()),!(Ze&6)&&(Os=Rt()+500,xr()))}break;case 13:Br(function(){var i=Li(t,1);if(i!==null){var r=nn();$n(i,t,1,r)}}),Yf(t,1)}};xf=function(t){if(t.tag===13){var e=Li(t,134217728);if(e!==null){var n=nn();$n(e,t,134217728,n)}Yf(t,134217728)}};_g=function(t){if(t.tag===13){var e=cr(t),n=Li(t,e);if(n!==null){var i=nn();$n(n,t,e,i)}Yf(t,e)}};Sg=function(){return it};yg=function(t,e){var n=it;try{return it=t,e()}finally{it=n}};Pu=function(t,e,n){switch(e){case"input":if(Eu(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=jl(i);if(!r)throw Error(ie(90));Qm(i),Eu(i,r)}}}break;case"textarea":eg(t,n);break;case"select":e=n.value,e!=null&&Ms(t,!!n.multiple,e,!1)}};ag=Wf;lg=Br;var uS={usingClientEntryPoint:!1,Events:[$o,ms,jl,sg,og,Wf]},to={findFiberByHostInstance:Rr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},dS={bundleType:to.bundleType,version:to.version,rendererPackageName:to.rendererPackageName,rendererConfig:to.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Oi.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=dg(t),t===null?null:t.stateNode},findFiberByHostInstance:to.findFiberByHostInstance||lS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var va=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!va.isDisabled&&va.supportsFiber)try{Hl=va.inject(dS),oi=va}catch{}}Mn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=uS;Mn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Zf(e))throw Error(ie(200));return aS(t,e,null,n)};Mn.createRoot=function(t,e){if(!Zf(t))throw Error(ie(299));var n=!1,i="",r=G0;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=qf(t,1,!1,null,null,n,!1,i,r),t[Di]=e.current,Io(t.nodeType===8?t.parentNode:t),new Kf(e)};Mn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ie(188)):(t=Object.keys(t).join(","),Error(ie(268,t)));return t=dg(e),t=t===null?null:t.stateNode,t};Mn.flushSync=function(t){return Br(t)};Mn.hydrate=function(t,e,n){if(!ec(e))throw Error(ie(200));return tc(null,t,e,!0,n)};Mn.hydrateRoot=function(t,e,n){if(!Zf(t))throw Error(ie(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=G0;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=V0(e,null,t,1,n??null,r,!1,s,o),t[Di]=e.current,Io(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Jl(e)};Mn.render=function(t,e,n){if(!ec(e))throw Error(ie(200));return tc(null,t,e,!1,n)};Mn.unmountComponentAtNode=function(t){if(!ec(t))throw Error(ie(40));return t._reactRootContainer?(Br(function(){tc(null,null,t,!1,function(){t._reactRootContainer=null,t[Di]=null})}),!0):!1};Mn.unstable_batchedUpdates=Wf;Mn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!ec(n))throw Error(ie(200));if(t==null||t._reactInternals===void 0)throw Error(ie(38));return tc(t,e,n,!1,i)};Mn.version="18.3.1-next-f1338f8080-20240426";function W0(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(W0)}catch(t){console.error(t)}}W0(),Wm.exports=Mn;var fS=Wm.exports,j0,Pp=fS;j0=Pp.createRoot,Pp.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Qf="184",hS=0,Dp=1,pS=2,il=1,mS=2,po=3,hr=0,hn=1,yi=2,bi=0,Cs=1,Lp=2,Ip=3,Np=4,gS=5,br=100,xS=101,vS=102,_S=103,SS=104,yS=200,MS=201,ES=202,TS=203,cd=204,ud=205,AS=206,wS=207,bS=208,CS=209,RS=210,PS=211,DS=212,LS=213,IS=214,dd=0,fd=1,hd=2,ks=3,pd=4,md=5,gd=6,xd=7,X0=0,NS=1,US=2,li=0,$0=1,q0=2,Y0=3,K0=4,Z0=5,Q0=6,J0=7,ex=300,Hr=301,zs=302,Oc=303,kc=304,nc=306,vd=1e3,Ti=1001,_d=1002,Vt=1003,FS=1004,_a=1005,Zt=1006,zc=1007,Lr=1008,Pn=1009,tx=1010,nx=1011,Vo=1012,Jf=1013,ui=1014,ri=1015,Ni=1016,eh=1017,th=1018,Go=1020,ix=35902,rx=35899,sx=1021,ox=1022,jn=1023,Ui=1026,Ir=1027,ax=1028,nh=1029,Vr=1030,ih=1031,rh=1033,rl=33776,sl=33777,ol=33778,al=33779,Sd=35840,yd=35841,Md=35842,Ed=35843,Td=36196,Ad=37492,wd=37496,bd=37488,Cd=37489,Il=37490,Rd=37491,Pd=37808,Dd=37809,Ld=37810,Id=37811,Nd=37812,Ud=37813,Fd=37814,Od=37815,kd=37816,zd=37817,Bd=37818,Hd=37819,Vd=37820,Gd=37821,Wd=36492,jd=36494,Xd=36495,$d=36283,qd=36284,Nl=36285,Yd=36286,OS=3200,Up=0,kS=1,Qi="",wn="srgb",Ul="srgb-linear",Fl="linear",nt="srgb",Kr=7680,Fp=519,zS=512,BS=513,HS=514,sh=515,VS=516,GS=517,oh=518,WS=519,Op=35044,kp="300 es",si=2e3,Ol=2001;function jS(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function kl(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function XS(){const t=kl("canvas");return t.style.display="block",t}const zp={};function Bp(...t){const e="THREE."+t.shift();console.log(e,...t)}function lx(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Le(...t){t=lx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function Ke(...t){t=lx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Kd(...t){const e=t.join(" ");e in zp||(zp[e]=!0,Le(...t))}function $S(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const qS={[dd]:fd,[hd]:gd,[pd]:xd,[ks]:md,[fd]:dd,[gd]:hd,[xd]:pd,[md]:ks};class Xr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bc=Math.PI/180,Zd=180/Math.PI;function Yo(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qt[t&255]+qt[t>>8&255]+qt[t>>16&255]+qt[t>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[n&63|128]+qt[n>>8&255]+"-"+qt[n>>16&255]+qt[n>>24&255]+qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]).toLowerCase()}function qe(t,e,n){return Math.max(e,Math.min(n,t))}function YS(t,e){return(t%e+e)%e}function Hc(t,e,n){return(1-n)*t+n*e}function no(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function an(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const ch=class ch{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=qe(this.x,e.x,n.x),this.y=qe(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=qe(this.x,e,n),this.y=qe(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ch.prototype.isVector2=!0;let ot=ch;class Xs{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],f=i[r+2],m=i[r+3],u=s[o+0],g=s[o+1],x=s[o+2],T=s[o+3];if(m!==T||l!==u||c!==g||f!==x){let _=l*u+c*g+f*x+m*T;_<0&&(u=-u,g=-g,x=-x,T=-T,_=-_);let d=1-a;if(_<.9995){const v=Math.acos(_),S=Math.sin(v);d=Math.sin(d*v)/S,a=Math.sin(a*v)/S,l=l*d+u*a,c=c*d+g*a,f=f*d+x*a,m=m*d+T*a}else{l=l*d+u*a,c=c*d+g*a,f=f*d+x*a,m=m*d+T*a;const v=1/Math.sqrt(l*l+c*c+f*f+m*m);l*=v,c*=v,f*=v,m*=v}}e[n]=l,e[n+1]=c,e[n+2]=f,e[n+3]=m}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],f=i[r+3],m=s[o],u=s[o+1],g=s[o+2],x=s[o+3];return e[n]=a*x+f*m+l*g-c*u,e[n+1]=l*x+f*u+c*m-a*g,e[n+2]=c*x+f*g+a*u-l*m,e[n+3]=f*x-a*m-l*u-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(r/2),m=a(s/2),u=l(i/2),g=l(r/2),x=l(s/2);switch(o){case"XYZ":this._x=u*f*m+c*g*x,this._y=c*g*m-u*f*x,this._z=c*f*x+u*g*m,this._w=c*f*m-u*g*x;break;case"YXZ":this._x=u*f*m+c*g*x,this._y=c*g*m-u*f*x,this._z=c*f*x-u*g*m,this._w=c*f*m+u*g*x;break;case"ZXY":this._x=u*f*m-c*g*x,this._y=c*g*m+u*f*x,this._z=c*f*x+u*g*m,this._w=c*f*m-u*g*x;break;case"ZYX":this._x=u*f*m-c*g*x,this._y=c*g*m+u*f*x,this._z=c*f*x-u*g*m,this._w=c*f*m+u*g*x;break;case"YZX":this._x=u*f*m+c*g*x,this._y=c*g*m+u*f*x,this._z=c*f*x-u*g*m,this._w=c*f*m-u*g*x;break;case"XZY":this._x=u*f*m-c*g*x,this._y=c*g*m-u*f*x,this._z=c*f*x+u*g*m,this._w=c*f*m+u*g*x;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],f=n[6],m=n[10],u=i+a+m;if(u>0){const g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(f-l)*g,this._y=(s-c)*g,this._z=(o-r)*g}else if(i>a&&i>m){const g=2*Math.sqrt(1+i-a-m);this._w=(f-l)/g,this._x=.25*g,this._y=(r+o)/g,this._z=(s+c)/g}else if(a>m){const g=2*Math.sqrt(1+a-i-m);this._w=(s-c)/g,this._x=(r+o)/g,this._y=.25*g,this._z=(l+f)/g}else{const g=2*Math.sqrt(1+m-i-a);this._w=(o-r)/g,this._x=(s+c)/g,this._y=(l+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+o*a+r*c-s*l,this._y=r*f+o*l+s*a-i*c,this._z=s*f+o*c+i*l-r*a,this._w=o*f-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-n;if(a<.9995){const c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,n=Math.sin(n*c)/f,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const uh=class uh{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Hp.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Hp.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),f=2*(a*n-s*r),m=2*(s*i-o*n);return this.x=n+l*c+o*m-a*f,this.y=i+l*f+a*c-s*m,this.z=r+l*m+s*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=qe(this.x,e.x,n.x),this.y=qe(this.y,e.y,n.y),this.z=qe(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=qe(this.x,e,n),this.y=qe(this.y,e,n),this.z=qe(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Vc.copy(this).projectOnVector(e),this.sub(Vc)}reflect(e){return this.sub(Vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};uh.prototype.isVector3=!0;let G=uh;const Vc=new G,Hp=new Xs,dh=class dh{constructor(e,n,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=n,f[4]=s,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],m=i[7],u=i[2],g=i[5],x=i[8],T=r[0],_=r[3],d=r[6],v=r[1],S=r[4],E=r[7],C=r[2],b=r[5],R=r[8];return s[0]=o*T+a*v+l*C,s[3]=o*_+a*S+l*b,s[6]=o*d+a*E+l*R,s[1]=c*T+f*v+m*C,s[4]=c*_+f*S+m*b,s[7]=c*d+f*E+m*R,s[2]=u*T+g*v+x*C,s[5]=u*_+g*S+x*b,s[8]=u*d+g*E+x*R,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return n*o*f-n*a*c-i*s*f+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],m=f*o-a*c,u=a*l-f*s,g=c*s-o*l,x=n*m+i*u+r*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/x;return e[0]=m*T,e[1]=(r*c-f*i)*T,e[2]=(a*i-r*o)*T,e[3]=u*T,e[4]=(f*n-r*l)*T,e[5]=(r*s-a*n)*T,e[6]=g*T,e[7]=(i*l-c*n)*T,e[8]=(o*n-i*s)*T,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(Gc.makeScale(e,n)),this}rotate(e){return this.premultiply(Gc.makeRotation(-e)),this}translate(e,n){return this.premultiply(Gc.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};dh.prototype.isMatrix3=!0;let Ue=dh;const Gc=new Ue,Vp=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gp=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function KS(){const t={enabled:!0,workingColorSpace:Ul,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===nt&&(r.r=Ci(r.r),r.g=Ci(r.g),r.b=Ci(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===nt&&(r.r=Rs(r.r),r.g=Rs(r.g),r.b=Rs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Qi?Fl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Kd("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Kd("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Ul]:{primaries:e,whitePoint:i,transfer:Fl,toXYZ:Vp,fromXYZ:Gp,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:e,whitePoint:i,transfer:nt,toXYZ:Vp,fromXYZ:Gp,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),t}const $e=KS();function Ci(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Rs(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Zr;class ZS{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Zr===void 0&&(Zr=kl("canvas")),Zr.width=e.width,Zr.height=e.height;const r=Zr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Zr}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=kl("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ci(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ci(n[i]/255)*255):n[i]=Ci(n[i]);return{data:n,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let QS=0;class ah{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:QS++}),this.uuid=Yo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Wc(r[o].image)):s.push(Wc(r[o]))}else s=Wc(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Wc(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?ZS.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}let JS=0;const jc=new G;class rn extends Xr{constructor(e=rn.DEFAULT_IMAGE,n=rn.DEFAULT_MAPPING,i=Ti,r=Ti,s=Zt,o=Lr,a=jn,l=Pn,c=rn.DEFAULT_ANISOTROPY,f=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:JS++}),this.uuid=Yo(),this.name="",this.source=new ah(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Le(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Le(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ex)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vd:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case _d:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vd:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case _d:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=ex;rn.DEFAULT_ANISOTROPY=1;const fh=class fh{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],f=l[4],m=l[8],u=l[1],g=l[5],x=l[9],T=l[2],_=l[6],d=l[10];if(Math.abs(f-u)<.01&&Math.abs(m-T)<.01&&Math.abs(x-_)<.01){if(Math.abs(f+u)<.1&&Math.abs(m+T)<.1&&Math.abs(x+_)<.1&&Math.abs(c+g+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const S=(c+1)/2,E=(g+1)/2,C=(d+1)/2,b=(f+u)/4,R=(m+T)/4,M=(x+_)/4;return S>E&&S>C?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=b/i,s=R/i):E>C?E<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),i=b/r,s=M/r):C<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),i=R/s,r=M/s),this.set(i,r,s,n),this}let v=Math.sqrt((_-x)*(_-x)+(m-T)*(m-T)+(u-f)*(u-f));return Math.abs(v)<.001&&(v=1),this.x=(_-x)/v,this.y=(m-T)/v,this.z=(u-f)/v,this.w=Math.acos((c+g+d-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=qe(this.x,e.x,n.x),this.y=qe(this.y,e.y,n.y),this.z=qe(this.z,e.z,n.z),this.w=qe(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=qe(this.x,e,n),this.y=qe(this.y,e,n),this.z=qe(this.z,e,n),this.w=qe(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fh.prototype.isVector4=!0;let Pt=fh;class ey extends Xr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Pt(0,0,e,n),this.scissorTest=!1,this.viewport=new Pt(0,0,e,n),this.textures=[];const r={width:e,height:n,depth:i.depth},s=new rn(r),o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const n={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new ah(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ci extends ey{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class cx extends rn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ty extends rn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const zl=class zl{constructor(e,n,i,r,s,o,a,l,c,f,m,u,g,x,T,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,f,m,u,g,x,T,_)}set(e,n,i,r,s,o,a,l,c,f,m,u,g,x,T,_){const d=this.elements;return d[0]=e,d[4]=n,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=f,d[10]=m,d[14]=u,d[3]=g,d[7]=x,d[11]=T,d[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zl().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinant()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Qr.setFromMatrixColumn(e,0).length(),s=1/Qr.setFromMatrixColumn(e,1).length(),o=1/Qr.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),m=Math.sin(s);if(e.order==="XYZ"){const u=o*f,g=o*m,x=a*f,T=a*m;n[0]=l*f,n[4]=-l*m,n[8]=c,n[1]=g+x*c,n[5]=u-T*c,n[9]=-a*l,n[2]=T-u*c,n[6]=x+g*c,n[10]=o*l}else if(e.order==="YXZ"){const u=l*f,g=l*m,x=c*f,T=c*m;n[0]=u+T*a,n[4]=x*a-g,n[8]=o*c,n[1]=o*m,n[5]=o*f,n[9]=-a,n[2]=g*a-x,n[6]=T+u*a,n[10]=o*l}else if(e.order==="ZXY"){const u=l*f,g=l*m,x=c*f,T=c*m;n[0]=u-T*a,n[4]=-o*m,n[8]=x+g*a,n[1]=g+x*a,n[5]=o*f,n[9]=T-u*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const u=o*f,g=o*m,x=a*f,T=a*m;n[0]=l*f,n[4]=x*c-g,n[8]=u*c+T,n[1]=l*m,n[5]=T*c+u,n[9]=g*c-x,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const u=o*l,g=o*c,x=a*l,T=a*c;n[0]=l*f,n[4]=T-u*m,n[8]=x*m+g,n[1]=m,n[5]=o*f,n[9]=-a*f,n[2]=-c*f,n[6]=g*m+x,n[10]=u-T*m}else if(e.order==="XZY"){const u=o*l,g=o*c,x=a*l,T=a*c;n[0]=l*f,n[4]=-m,n[8]=c*f,n[1]=u*m+T,n[5]=o*f,n[9]=g*m-x,n[2]=x*m-g,n[6]=a*f,n[10]=T*m+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ny,e,iy)}lookAt(e,n,i){const r=this.elements;return gn.subVectors(e,n),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Vi.crossVectors(i,gn),Vi.lengthSq()===0&&(Math.abs(i.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Vi.crossVectors(i,gn)),Vi.normalize(),Sa.crossVectors(gn,Vi),r[0]=Vi.x,r[4]=Sa.x,r[8]=gn.x,r[1]=Vi.y,r[5]=Sa.y,r[9]=gn.y,r[2]=Vi.z,r[6]=Sa.z,r[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],m=i[5],u=i[9],g=i[13],x=i[2],T=i[6],_=i[10],d=i[14],v=i[3],S=i[7],E=i[11],C=i[15],b=r[0],R=r[4],M=r[8],P=r[12],L=r[1],D=r[5],B=r[9],$=r[13],Q=r[2],F=r[6],j=r[10],z=r[14],k=r[3],X=r[7],J=r[11],re=r[15];return s[0]=o*b+a*L+l*Q+c*k,s[4]=o*R+a*D+l*F+c*X,s[8]=o*M+a*B+l*j+c*J,s[12]=o*P+a*$+l*z+c*re,s[1]=f*b+m*L+u*Q+g*k,s[5]=f*R+m*D+u*F+g*X,s[9]=f*M+m*B+u*j+g*J,s[13]=f*P+m*$+u*z+g*re,s[2]=x*b+T*L+_*Q+d*k,s[6]=x*R+T*D+_*F+d*X,s[10]=x*M+T*B+_*j+d*J,s[14]=x*P+T*$+_*z+d*re,s[3]=v*b+S*L+E*Q+C*k,s[7]=v*R+S*D+E*F+C*X,s[11]=v*M+S*B+E*j+C*J,s[15]=v*P+S*$+E*z+C*re,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],m=e[6],u=e[10],g=e[14],x=e[3],T=e[7],_=e[11],d=e[15],v=l*g-c*u,S=a*g-c*m,E=a*u-l*m,C=o*g-c*f,b=o*u-l*f,R=o*m-a*f;return n*(T*v-_*S+d*E)-i*(x*v-_*C+d*b)+r*(x*S-T*C+d*R)-s*(x*E-T*b+_*R)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],m=e[9],u=e[10],g=e[11],x=e[12],T=e[13],_=e[14],d=e[15],v=n*a-i*o,S=n*l-r*o,E=n*c-s*o,C=i*l-r*a,b=i*c-s*a,R=r*c-s*l,M=f*T-m*x,P=f*_-u*x,L=f*d-g*x,D=m*_-u*T,B=m*d-g*T,$=u*d-g*_,Q=v*$-S*B+E*D+C*L-b*P+R*M;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/Q;return e[0]=(a*$-l*B+c*D)*F,e[1]=(r*B-i*$-s*D)*F,e[2]=(T*R-_*b+d*C)*F,e[3]=(u*b-m*R-g*C)*F,e[4]=(l*L-o*$-c*P)*F,e[5]=(n*$-r*L+s*P)*F,e[6]=(_*E-x*R-d*S)*F,e[7]=(f*R-u*E+g*S)*F,e[8]=(o*B-a*L+c*M)*F,e[9]=(i*L-n*B-s*M)*F,e[10]=(x*b-T*E+d*v)*F,e[11]=(m*E-f*b-g*v)*F,e[12]=(a*P-o*D-l*M)*F,e[13]=(n*D-i*P+r*M)*F,e[14]=(T*S-x*C-_*v)*F,e[15]=(f*C-m*S+u*v)*F,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,f=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,f*a+i,f*l-r*o,0,c*l-r*a,f*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,f=o+o,m=a+a,u=s*c,g=s*f,x=s*m,T=o*f,_=o*m,d=a*m,v=l*c,S=l*f,E=l*m,C=i.x,b=i.y,R=i.z;return r[0]=(1-(T+d))*C,r[1]=(g+E)*C,r[2]=(x-S)*C,r[3]=0,r[4]=(g-E)*b,r[5]=(1-(u+d))*b,r[6]=(_+v)*b,r[7]=0,r[8]=(x+S)*R,r[9]=(_-v)*R,r[10]=(1-(u+T))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinant();if(s===0)return i.set(1,1,1),n.identity(),this;let o=Qr.set(r[0],r[1],r[2]).length();const a=Qr.set(r[4],r[5],r[6]).length(),l=Qr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),kn.copy(this);const c=1/o,f=1/a,m=1/l;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=f,kn.elements[5]*=f,kn.elements[6]*=f,kn.elements[8]*=m,kn.elements[9]*=m,kn.elements[10]*=m,n.setFromRotationMatrix(kn),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,o,a=si,l=!1){const c=this.elements,f=2*s/(n-e),m=2*s/(i-r),u=(n+e)/(n-e),g=(i+r)/(i-r);let x,T;if(l)x=s/(o-s),T=o*s/(o-s);else if(a===si)x=-(o+s)/(o-s),T=-2*o*s/(o-s);else if(a===Ol)x=-o/(o-s),T=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=m,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=T,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=si,l=!1){const c=this.elements,f=2/(n-e),m=2/(i-r),u=-(n+e)/(n-e),g=-(i+r)/(i-r);let x,T;if(l)x=1/(o-s),T=o/(o-s);else if(a===si)x=-2/(o-s),T=-(o+s)/(o-s);else if(a===Ol)x=-1/(o-s),T=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=m,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=x,c[14]=T,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};zl.prototype.isMatrix4=!0;let It=zl;const Qr=new G,kn=new It,ny=new G(0,0,0),iy=new G(1,1,1),Vi=new G,Sa=new G,gn=new G,Wp=new It,jp=new Xs;class Gr{constructor(e=0,n=0,i=0,r=Gr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],f=r[9],m=r[2],u=r[6],g=r[10];switch(n){case"XYZ":this._y=Math.asin(qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-qe(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,g),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Wp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wp,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return jp.setFromEuler(this),this.setFromQuaternion(jp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gr.DEFAULT_ORDER="XYZ";class ux{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ry=0;const Xp=new G,Jr=new Xs,pi=new It,ya=new G,io=new G,sy=new G,oy=new Xs,$p=new G(1,0,0),qp=new G(0,1,0),Yp=new G(0,0,1),Kp={type:"added"},ay={type:"removed"},es={type:"childadded",child:null},Xc={type:"childremoved",child:null};class pn extends Xr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ry++}),this.uuid=Yo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pn.DEFAULT_UP.clone();const e=new G,n=new Gr,i=new Xs,r=new G(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new It},normalMatrix:{value:new Ue}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=pn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ux,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Jr.setFromAxisAngle(e,n),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(e,n){return Jr.setFromAxisAngle(e,n),this.quaternion.premultiply(Jr),this}rotateX(e){return this.rotateOnAxis($p,e)}rotateY(e){return this.rotateOnAxis(qp,e)}rotateZ(e){return this.rotateOnAxis(Yp,e)}translateOnAxis(e,n){return Xp.copy(e).applyQuaternion(this.quaternion),this.position.add(Xp.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis($p,e)}translateY(e){return this.translateOnAxis(qp,e)}translateZ(e){return this.translateOnAxis(Yp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?ya.copy(e):ya.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(io,ya,this.up):pi.lookAt(ya,io,this.up),this.quaternion.setFromRotationMatrix(pi),r&&(pi.extractRotation(r.matrixWorld),Jr.setFromRotationMatrix(pi),this.quaternion.premultiply(Jr.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kp),es.child=e,this.dispatchEvent(es),es.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(ay),Xc.child=e,this.dispatchEvent(Xc),Xc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kp),es.child=e,this.dispatchEvent(es),es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,e,sy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,oy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const m=l[c];s(e.shapes,m)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),m=o(e.shapes),u=o(e.skeletons),g=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),m.length>0&&(i.shapes=m),u.length>0&&(i.skeletons=u),g.length>0&&(i.animations=g),x.length>0&&(i.nodes=x)}return i.object=r,i;function o(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}pn.DEFAULT_UP=new G(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ma extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ly={type:"move"};class $c{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ma,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ma,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ma,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const T of e.hand.values()){const _=n.getJointPose(T,i),d=this._getHandJoint(c,T);_!==null&&(d.matrix.fromArray(_.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=_.radius),d.visible=_!==null}const f=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],u=f.position.distanceTo(m.position),g=.02,x=.005;c.inputState.pinching&&u>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ly)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Ma;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const dx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function qc(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Je{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=$e.workingColorSpace){return this.r=e,this.g=n,this.b=i,$e.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=$e.workingColorSpace){if(e=YS(e,1),n=qe(n,0,1),i=qe(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=qc(o,s,e+1/3),this.g=qc(o,s,e),this.b=qc(o,s,e-1/3)}return $e.colorSpaceToWorking(this,r),this}setStyle(e,n=wn){function i(s){s!==void 0&&parseFloat(s)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Le("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=wn){const i=dx[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return $e.workingToColorSpace(Yt.copy(this),e),Math.round(qe(Yt.r*255,0,255))*65536+Math.round(qe(Yt.g*255,0,255))*256+Math.round(qe(Yt.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=$e.workingColorSpace){$e.workingToColorSpace(Yt.copy(this),n);const i=Yt.r,r=Yt.g,s=Yt.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const f=(a+o)/2;if(a===o)l=0,c=0;else{const m=o-a;switch(c=f<=.5?m/(o+a):m/(2-o-a),o){case i:l=(r-s)/m+(r<s?6:0);break;case r:l=(s-i)/m+2;break;case s:l=(i-r)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,n=$e.workingColorSpace){return $e.workingToColorSpace(Yt.copy(this),n),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=wn){$e.workingToColorSpace(Yt.copy(this),e);const n=Yt.r,i=Yt.g,r=Yt.b;return e!==wn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+n,Gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Gi),e.getHSL(Ea);const i=Hc(Gi.h,Ea.h,n),r=Hc(Gi.s,Ea.s,n),s=Hc(Gi.l,Ea.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Yt=new Je;Je.NAMES=dx;class cy extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gr,this.environmentIntensity=1,this.environmentRotation=new Gr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}const zn=new G,mi=new G,Yc=new G,gi=new G,ts=new G,ns=new G,Zp=new G,Kc=new G,Zc=new G,Qc=new G,Jc=new Pt,eu=new Pt,tu=new Pt;class Wn{constructor(e=new G,n=new G,i=new G){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),zn.subVectors(e,n),r.cross(zn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){zn.subVectors(r,n),mi.subVectors(i,n),Yc.subVectors(e,n);const o=zn.dot(zn),a=zn.dot(mi),l=zn.dot(Yc),c=mi.dot(mi),f=mi.dot(Yc),m=o*c-a*a;if(m===0)return s.set(0,0,0),null;const u=1/m,g=(c*l-a*f)*u,x=(o*f-a*l)*u;return s.set(1-g-x,x,g)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,gi.x),l.addScaledVector(o,gi.y),l.addScaledVector(a,gi.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return Jc.setScalar(0),eu.setScalar(0),tu.setScalar(0),Jc.fromBufferAttribute(e,n),eu.fromBufferAttribute(e,i),tu.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Jc,s.x),o.addScaledVector(eu,s.y),o.addScaledVector(tu,s.z),o}static isFrontFacing(e,n,i,r){return zn.subVectors(i,n),mi.subVectors(e,n),zn.cross(mi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),zn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Wn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Wn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Wn.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Wn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Wn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;ts.subVectors(r,i),ns.subVectors(s,i),Kc.subVectors(e,i);const l=ts.dot(Kc),c=ns.dot(Kc);if(l<=0&&c<=0)return n.copy(i);Zc.subVectors(e,r);const f=ts.dot(Zc),m=ns.dot(Zc);if(f>=0&&m<=f)return n.copy(r);const u=l*m-f*c;if(u<=0&&l>=0&&f<=0)return o=l/(l-f),n.copy(i).addScaledVector(ts,o);Qc.subVectors(e,s);const g=ts.dot(Qc),x=ns.dot(Qc);if(x>=0&&g<=x)return n.copy(s);const T=g*c-l*x;if(T<=0&&c>=0&&x<=0)return a=c/(c-x),n.copy(i).addScaledVector(ns,a);const _=f*x-g*m;if(_<=0&&m-f>=0&&g-x>=0)return Zp.subVectors(s,r),a=(m-f)/(m-f+(g-x)),n.copy(r).addScaledVector(Zp,a);const d=1/(_+T+u);return o=T*d,a=u*d,n.copy(i).addScaledVector(ts,o).addScaledVector(ns,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ko{constructor(e=new G(1/0,1/0,1/0),n=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Bn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Bn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Bn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bn):Bn.fromBufferAttribute(s,o),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ta.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ta.copy(i.boundingBox)),Ta.applyMatrix4(e.matrixWorld),this.union(Ta)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ro),Aa.subVectors(this.max,ro),is.subVectors(e.a,ro),rs.subVectors(e.b,ro),ss.subVectors(e.c,ro),Wi.subVectors(rs,is),ji.subVectors(ss,rs),_r.subVectors(is,ss);let n=[0,-Wi.z,Wi.y,0,-ji.z,ji.y,0,-_r.z,_r.y,Wi.z,0,-Wi.x,ji.z,0,-ji.x,_r.z,0,-_r.x,-Wi.y,Wi.x,0,-ji.y,ji.x,0,-_r.y,_r.x,0];return!nu(n,is,rs,ss,Aa)||(n=[1,0,0,0,1,0,0,0,1],!nu(n,is,rs,ss,Aa))?!1:(wa.crossVectors(Wi,ji),n=[wa.x,wa.y,wa.z],nu(n,is,rs,ss,Aa))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const xi=[new G,new G,new G,new G,new G,new G,new G,new G],Bn=new G,Ta=new Ko,is=new G,rs=new G,ss=new G,Wi=new G,ji=new G,_r=new G,ro=new G,Aa=new G,wa=new G,Sr=new G;function nu(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){Sr.fromArray(t,s);const a=r.x*Math.abs(Sr.x)+r.y*Math.abs(Sr.y)+r.z*Math.abs(Sr.z),l=e.dot(Sr),c=n.dot(Sr),f=i.dot(Sr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const Dt=new G,ba=new ot;let uy=0;class In extends Xr{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uy++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Op,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ba.fromBufferAttribute(this,n),ba.applyMatrix3(e),this.setXY(n,ba.x,ba.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Dt.fromBufferAttribute(this,n),Dt.applyMatrix3(e),this.setXYZ(n,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Dt.fromBufferAttribute(this,n),Dt.applyMatrix4(e),this.setXYZ(n,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Dt.fromBufferAttribute(this,n),Dt.applyNormalMatrix(e),this.setXYZ(n,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Dt.fromBufferAttribute(this,n),Dt.transformDirection(e),this.setXYZ(n,Dt.x,Dt.y,Dt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=no(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=an(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=no(n,this.array)),n}setX(e,n){return this.normalized&&(n=an(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=no(n,this.array)),n}setY(e,n){return this.normalized&&(n=an(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=no(n,this.array)),n}setZ(e,n){return this.normalized&&(n=an(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=no(n,this.array)),n}setW(e,n){return this.normalized&&(n=an(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=an(n,this.array),i=an(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=an(n,this.array),i=an(i,this.array),r=an(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=an(n,this.array),i=an(i,this.array),r=an(r,this.array),s=an(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Op&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class fx extends In{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class hx extends In{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Ri extends In{constructor(e,n,i){super(new Float32Array(e),n,i)}}const dy=new Ko,so=new G,iu=new G;class ic{constructor(e=new G,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):dy.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;so.subVectors(e,this.center);const n=so.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(so,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(iu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(so.copy(e.center).add(iu)),this.expandByPoint(so.copy(e.center).sub(iu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let fy=0;const An=new It,ru=new pn,os=new G,xn=new Ko,oo=new Ko,kt=new G;class Yn extends Xr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fy++}),this.uuid=Yo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jS(e)?hx:fx)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ue().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,n,i){return An.makeTranslation(e,n,i),this.applyMatrix4(An),this}scale(e,n,i){return An.makeScale(e,n,i),this.applyMatrix4(An),this}lookAt(e){return ru.lookAt(e),ru.updateMatrix(),this.applyMatrix4(ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ri(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ko);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];xn.setFromBufferAttribute(s),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ic);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const i=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];oo.setFromBufferAttribute(a),this.morphTargetsRelative?(kt.addVectors(xn.min,oo.min),xn.expandByPoint(kt),kt.addVectors(xn.max,oo.max),xn.expandByPoint(kt)):(xn.expandByPoint(oo.min),xn.expandByPoint(oo.max))}xn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)kt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(kt));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)kt.fromBufferAttribute(a,c),l&&(os.fromBufferAttribute(e,c),kt.add(os)),r=Math.max(r,i.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new In(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let M=0;M<i.count;M++)a[M]=new G,l[M]=new G;const c=new G,f=new G,m=new G,u=new ot,g=new ot,x=new ot,T=new G,_=new G;function d(M,P,L){c.fromBufferAttribute(i,M),f.fromBufferAttribute(i,P),m.fromBufferAttribute(i,L),u.fromBufferAttribute(s,M),g.fromBufferAttribute(s,P),x.fromBufferAttribute(s,L),f.sub(c),m.sub(c),g.sub(u),x.sub(u);const D=1/(g.x*x.y-x.x*g.y);isFinite(D)&&(T.copy(f).multiplyScalar(x.y).addScaledVector(m,-g.y).multiplyScalar(D),_.copy(m).multiplyScalar(g.x).addScaledVector(f,-x.x).multiplyScalar(D),a[M].add(T),a[P].add(T),a[L].add(T),l[M].add(_),l[P].add(_),l[L].add(_))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let M=0,P=v.length;M<P;++M){const L=v[M],D=L.start,B=L.count;for(let $=D,Q=D+B;$<Q;$+=3)d(e.getX($+0),e.getX($+1),e.getX($+2))}const S=new G,E=new G,C=new G,b=new G;function R(M){C.fromBufferAttribute(r,M),b.copy(C);const P=a[M];S.copy(P),S.sub(C.multiplyScalar(C.dot(P))).normalize(),E.crossVectors(b,P);const D=E.dot(l[M])<0?-1:1;o.setXYZW(M,S.x,S.y,S.z,D)}for(let M=0,P=v.length;M<P;++M){const L=v[M],D=L.start,B=L.count;for(let $=D,Q=D+B;$<Q;$+=3)R(e.getX($+0)),R(e.getX($+1)),R(e.getX($+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new In(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,g=i.count;u<g;u++)i.setXYZ(u,0,0,0);const r=new G,s=new G,o=new G,a=new G,l=new G,c=new G,f=new G,m=new G;if(e)for(let u=0,g=e.count;u<g;u+=3){const x=e.getX(u+0),T=e.getX(u+1),_=e.getX(u+2);r.fromBufferAttribute(n,x),s.fromBufferAttribute(n,T),o.fromBufferAttribute(n,_),f.subVectors(o,s),m.subVectors(r,s),f.cross(m),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,T),c.fromBufferAttribute(i,_),a.add(f),l.add(f),c.add(f),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(T,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let u=0,g=n.count;u<g;u+=3)r.fromBufferAttribute(n,u+0),s.fromBufferAttribute(n,u+1),o.fromBufferAttribute(n,u+2),f.subVectors(o,s),m.subVectors(r,s),f.cross(m),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)kt.fromBufferAttribute(e,n),kt.normalize(),e.setXYZ(n,kt.x,kt.y,kt.z)}toNonIndexed(){function e(a,l){const c=a.array,f=a.itemSize,m=a.normalized,u=new c.constructor(l.length*f);let g=0,x=0;for(let T=0,_=l.length;T<_;T++){a.isInterleavedBufferAttribute?g=l[T]*a.data.stride+a.offset:g=l[T]*f;for(let d=0;d<f;d++)u[x++]=c[g++]}return new In(u,f,m)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Yn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);n.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let f=0,m=c.length;f<m;f++){const u=c[f],g=e(u,i);l.push(g)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let m=0,u=c.length;m<u;m++){const g=c[m];f.push(g.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const f=r[c];this.setAttribute(c,f.clone(n))}const s=e.morphAttributes;for(const c in s){const f=[],m=s[c];for(let u=0,g=m.length;u<g;u++)f.push(m[u].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,f=o.length;c<f;c++){const m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let hy=0;class Zo extends Xr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hy++}),this.uuid=Yo(),this.name="",this.type="Material",this.blending=Cs,this.side=hr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cd,this.blendDst=ud,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kr,this.stencilZFail=Kr,this.stencilZPass=Kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Le(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Le(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(i.blending=this.blending),this.side!==hr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==cd&&(i.blendSrc=this.blendSrc),this.blendDst!==ud&&(i.blendDst=this.blendDst),this.blendEquation!==br&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ks&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Kr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Kr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const vi=new G,su=new G,Ca=new G,Xi=new G,ou=new G,Ra=new G,au=new G;class px{constructor(e=new G,n=new G(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=vi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,n),vi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){su.copy(e).add(n).multiplyScalar(.5),Ca.copy(n).sub(e).normalize(),Xi.copy(this.origin).sub(su);const s=e.distanceTo(n)*.5,o=-this.direction.dot(Ca),a=Xi.dot(this.direction),l=-Xi.dot(Ca),c=Xi.lengthSq(),f=Math.abs(1-o*o);let m,u,g,x;if(f>0)if(m=o*l-a,u=o*a-l,x=s*f,m>=0)if(u>=-x)if(u<=x){const T=1/f;m*=T,u*=T,g=m*(m+o*u+2*a)+u*(o*m+u+2*l)+c}else u=s,m=Math.max(0,-(o*u+a)),g=-m*m+u*(u+2*l)+c;else u=-s,m=Math.max(0,-(o*u+a)),g=-m*m+u*(u+2*l)+c;else u<=-x?(m=Math.max(0,-(-o*s+a)),u=m>0?-s:Math.min(Math.max(-s,-l),s),g=-m*m+u*(u+2*l)+c):u<=x?(m=0,u=Math.min(Math.max(-s,-l),s),g=u*(u+2*l)+c):(m=Math.max(0,-(o*s+a)),u=m>0?s:Math.min(Math.max(-s,-l),s),g=-m*m+u*(u+2*l)+c);else u=o>0?-s:s,m=Math.max(0,-(o*u+a)),g=-m*m+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(su).addScaledVector(Ca,u),g}intersectSphere(e,n){vi.subVectors(e.center,this.origin);const i=vi.dot(this.direction),r=vi.dot(vi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const c=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),f>=0?(s=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),m>=0?(a=(e.min.z-u.z)*m,l=(e.max.z-u.z)*m):(a=(e.max.z-u.z)*m,l=(e.min.z-u.z)*m),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,n,i,r,s){ou.subVectors(n,e),Ra.subVectors(i,e),au.crossVectors(ou,Ra);let o=this.direction.dot(au),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xi.subVectors(this.origin,e);const l=a*this.direction.dot(Ra.crossVectors(Xi,Ra));if(l<0)return null;const c=a*this.direction.dot(ou.cross(Xi));if(c<0||l+c>o)return null;const f=-a*Xi.dot(au);return f<0?null:this.at(f/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class mx extends Zo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gr,this.combine=X0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Qp=new It,yr=new px,Pa=new ic,Jp=new G,Da=new G,La=new G,Ia=new G,lu=new G,Na=new G,em=new G,Ua=new G;class Fi extends pn{constructor(e=new Yn,n=new mx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Na.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const f=a[l],m=s[l];f!==0&&(lu.fromBufferAttribute(m,e),o?Na.addScaledVector(lu,f):Na.addScaledVector(lu.sub(n),f))}n.add(Na)}return n}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pa.copy(i.boundingSphere),Pa.applyMatrix4(s),yr.copy(e.ray).recast(e.near),!(Pa.containsPoint(yr.origin)===!1&&(yr.intersectSphere(Pa,Jp)===null||yr.origin.distanceToSquared(Jp)>(e.far-e.near)**2))&&(Qp.copy(s).invert(),yr.copy(e.ray).applyMatrix4(Qp),!(i.boundingBox!==null&&yr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,yr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,m=s.attributes.normal,u=s.groups,g=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,T=u.length;x<T;x++){const _=u[x],d=o[_.materialIndex],v=Math.max(_.start,g.start),S=Math.min(a.count,Math.min(_.start+_.count,g.start+g.count));for(let E=v,C=S;E<C;E+=3){const b=a.getX(E),R=a.getX(E+1),M=a.getX(E+2);r=Fa(this,d,e,i,c,f,m,b,R,M),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=_.materialIndex,n.push(r))}}else{const x=Math.max(0,g.start),T=Math.min(a.count,g.start+g.count);for(let _=x,d=T;_<d;_+=3){const v=a.getX(_),S=a.getX(_+1),E=a.getX(_+2);r=Fa(this,o,e,i,c,f,m,v,S,E),r&&(r.faceIndex=Math.floor(_/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,T=u.length;x<T;x++){const _=u[x],d=o[_.materialIndex],v=Math.max(_.start,g.start),S=Math.min(l.count,Math.min(_.start+_.count,g.start+g.count));for(let E=v,C=S;E<C;E+=3){const b=E,R=E+1,M=E+2;r=Fa(this,d,e,i,c,f,m,b,R,M),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=_.materialIndex,n.push(r))}}else{const x=Math.max(0,g.start),T=Math.min(l.count,g.start+g.count);for(let _=x,d=T;_<d;_+=3){const v=_,S=_+1,E=_+2;r=Fa(this,o,e,i,c,f,m,v,S,E),r&&(r.faceIndex=Math.floor(_/3),n.push(r))}}}}function py(t,e,n,i,r,s,o,a){let l;if(e.side===hn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===hr,a),l===null)return null;Ua.copy(a),Ua.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Ua);return c<n.near||c>n.far?null:{distance:c,point:Ua.clone(),object:t}}function Fa(t,e,n,i,r,s,o,a,l,c){t.getVertexPosition(a,Da),t.getVertexPosition(l,La),t.getVertexPosition(c,Ia);const f=py(t,e,n,i,Da,La,Ia,em);if(f){const m=new G;Wn.getBarycoord(em,Da,La,Ia,m),r&&(f.uv=Wn.getInterpolatedAttribute(r,a,l,c,m,new ot)),s&&(f.uv1=Wn.getInterpolatedAttribute(s,a,l,c,m,new ot)),o&&(f.normal=Wn.getInterpolatedAttribute(o,a,l,c,m,new G),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new G,materialIndex:0};Wn.getNormal(Da,La,Ia,u.normal),f.face=u,f.barycoord=m}return f}class my extends rn{constructor(e=null,n=1,i=1,r,s,o,a,l,c=Vt,f=Vt,m,u){super(null,o,a,l,c,f,r,s,m,u),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const cu=new G,gy=new G,xy=new Ue;class wr{constructor(e=new G(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=cu.subVectors(i,n).cross(gy.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(cu),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||xy.getNormalMatrix(e),r=this.coplanarPoint(cu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mr=new ic,vy=new ot(.5,.5),Oa=new G;class gx{constructor(e=new wr,n=new wr,i=new wr,r=new wr,s=new wr,o=new wr){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=si,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],f=s[4],m=s[5],u=s[6],g=s[7],x=s[8],T=s[9],_=s[10],d=s[11],v=s[12],S=s[13],E=s[14],C=s[15];if(r[0].setComponents(c-o,g-f,d-x,C-v).normalize(),r[1].setComponents(c+o,g+f,d+x,C+v).normalize(),r[2].setComponents(c+a,g+m,d+T,C+S).normalize(),r[3].setComponents(c-a,g-m,d-T,C-S).normalize(),i)r[4].setComponents(l,u,_,E).normalize(),r[5].setComponents(c-l,g-u,d-_,C-E).normalize();else if(r[4].setComponents(c-l,g-u,d-_,C-E).normalize(),n===si)r[5].setComponents(c+l,g+u,d+_,C+E).normalize();else if(n===Ol)r[5].setComponents(l,u,_,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mr)}intersectsSprite(e){Mr.center.set(0,0,0);const n=vy.distanceTo(e.center);return Mr.radius=.7071067811865476+n,Mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Oa.x=r.normal.x>0?e.max.x:e.min.x,Oa.y=r.normal.y>0?e.max.y:e.min.y,Oa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Oa)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class xx extends Zo{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const tm=new It,Qd=new px,ka=new ic,za=new G;class _y extends pn{constructor(e=new Yn,n=new xx){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ka.copy(i.boundingSphere),ka.applyMatrix4(r),ka.radius+=s,e.ray.intersectsSphere(ka)===!1)return;tm.copy(r).invert(),Qd.copy(e.ray).applyMatrix4(tm);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,m=i.attributes.position;if(c!==null){const u=Math.max(0,o.start),g=Math.min(c.count,o.start+o.count);for(let x=u,T=g;x<T;x++){const _=c.getX(x);za.fromBufferAttribute(m,_),nm(za,_,l,r,e,n,this)}}else{const u=Math.max(0,o.start),g=Math.min(m.count,o.start+o.count);for(let x=u,T=g;x<T;x++)za.fromBufferAttribute(m,x),nm(za,x,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function nm(t,e,n,i,r,s,o){const a=Qd.distanceSqToPoint(t);if(a<n){const l=new G;Qd.closestPointToPoint(t,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class vx extends rn{constructor(e=[],n=Hr,i,r,s,o,a,l,c,f){super(e,n,i,r,s,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Bs extends rn{constructor(e,n,i=ui,r,s,o,a=Vt,l=Vt,c,f=Ui,m=1){if(f!==Ui&&f!==Ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:n,depth:m};super(u,r,s,o,a,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ah(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class Sy extends Bs{constructor(e,n=ui,i=Hr,r,s,o=Vt,a=Vt,l,c=Ui){const f={width:e,height:e,depth:1},m=[f,f,f,f,f,f];super(e,e,n,i,r,s,o,a,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class _x extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Qo extends Yn{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],f=[],m=[];let u=0,g=0;x("z","y","x",-1,-1,i,n,e,o,s,0),x("z","y","x",1,-1,i,n,-e,o,s,1),x("x","z","y",1,1,e,i,n,r,o,2),x("x","z","y",1,-1,e,i,-n,r,o,3),x("x","y","z",1,-1,e,n,i,r,s,4),x("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ri(c,3)),this.setAttribute("normal",new Ri(f,3)),this.setAttribute("uv",new Ri(m,2));function x(T,_,d,v,S,E,C,b,R,M,P){const L=E/R,D=C/M,B=E/2,$=C/2,Q=b/2,F=R+1,j=M+1;let z=0,k=0;const X=new G;for(let J=0;J<j;J++){const re=J*D-$;for(let he=0;he<F;he++){const ke=he*L-B;X[T]=ke*v,X[_]=re*S,X[d]=Q,c.push(X.x,X.y,X.z),X[T]=0,X[_]=0,X[d]=b>0?1:-1,f.push(X.x,X.y,X.z),m.push(he/R),m.push(1-J/M),z+=1}}for(let J=0;J<M;J++)for(let re=0;re<R;re++){const he=u+re+F*J,ke=u+re+F*(J+1),We=u+(re+1)+F*(J+1),De=u+(re+1)+F*J;l.push(he,ke,De),l.push(ke,We,De),k+=6}a.addGroup(g,k,P),g+=k,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class rc extends Yn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,f=l+1,m=e/a,u=n/l,g=[],x=[],T=[],_=[];for(let d=0;d<f;d++){const v=d*u-o;for(let S=0;S<c;S++){const E=S*m-s;x.push(E,-v,0),T.push(0,0,1),_.push(S/a),_.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<a;v++){const S=v+c*d,E=v+c*(d+1),C=v+1+c*(d+1),b=v+1+c*d;g.push(S,E,b),g.push(E,C,b)}this.setIndex(g),this.setAttribute("position",new Ri(x,3)),this.setAttribute("normal",new Ri(T,3)),this.setAttribute("uv",new Ri(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rc(e.width,e.height,e.widthSegments,e.heightSegments)}}function Hs(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(im(r))r.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(im(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function en(t){const e={};for(let n=0;n<t.length;n++){const i=Hs(t[n]);for(const r in i)e[r]=i[r]}return e}function im(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function yy(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Sx(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}const My={clone:Hs,merge:en};var Ey=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ty=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class di extends Zo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ey,this.fragmentShader=Ty,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hs(e.uniforms),this.uniformsGroups=yy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class Ay extends di{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class wy extends Zo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=OS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class by extends Zo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ba=new G,Ha=new Xs,Jn=new G;class yx extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ba,Ha,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,Ha,Jn.set(1,1,1)).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorld.decompose(Ba,Ha,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,Ha,Jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const $i=new G,rm=new ot,sm=new ot;class Rn extends yx{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Zd*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Bc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zd*2*Math.atan(Math.tan(Bc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,n){return this.getViewBounds(e,rm,sm),n.subVectors(sm,rm)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Bc*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class Mx extends yx{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const as=-90,ls=1;class Cy extends pn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Rn(as,ls,e,n);r.layers=this.layers,this.add(r);const s=new Rn(as,ls,e,n);s.layers=this.layers,this.add(s);const o=new Rn(as,ls,e,n);o.layers=this.layers,this.add(o);const a=new Rn(as,ls,e,n);a.layers=this.layers,this.add(a);const l=new Rn(as,ls,e,n);l.layers=this.layers,this.add(l);const c=new Rn(as,ls,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const c of n)this.remove(c);if(e===si)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ol)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,f]=this.children,m=e.getRenderTarget(),u=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const T=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.generateMipmaps=T,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,f),e.setRenderTarget(m,u,g),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class Ry extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const hh=class hh{constructor(e,n,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,n,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,n=0){for(let i=0;i<4;i++)this.elements[i]=e[i+n];return this}set(e,n,i,r){const s=this.elements;return s[0]=e,s[2]=n,s[1]=i,s[3]=r,this}};hh.prototype.isMatrix2=!0;let om=hh;function am(t,e,n,i){const r=Py(i);switch(n){case sx:return t*e;case ax:return t*e/r.components*r.byteLength;case nh:return t*e/r.components*r.byteLength;case Vr:return t*e*2/r.components*r.byteLength;case ih:return t*e*2/r.components*r.byteLength;case ox:return t*e*3/r.components*r.byteLength;case jn:return t*e*4/r.components*r.byteLength;case rh:return t*e*4/r.components*r.byteLength;case rl:case sl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case ol:case al:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case yd:case Ed:return Math.max(t,16)*Math.max(e,8)/4;case Sd:case Md:return Math.max(t,8)*Math.max(e,8)/2;case Td:case Ad:case bd:case Cd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case wd:case Il:case Rd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Pd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Dd:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Ld:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Id:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Nd:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Ud:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Fd:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Od:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case kd:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case zd:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Bd:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Hd:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Vd:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Gd:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Wd:case jd:case Xd:return Math.ceil(t/4)*Math.ceil(e/4)*16;case $d:case qd:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Nl:case Yd:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Py(t){switch(t){case Pn:case tx:return{byteLength:1,components:1};case Vo:case nx:case Ni:return{byteLength:2,components:1};case eh:case th:return{byteLength:2,components:4};case ui:case Jf:case ri:return{byteLength:4,components:1};case ix:case rx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qf}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qf);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ex(){let t=null,e=!1,n=null,i=null;function r(s,o){n(s,o),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function Dy(t){const e=new WeakMap;function n(a,l){const c=a.array,f=a.usage,m=c.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,c,f),a.onUploadCallback();let g;if(c instanceof Float32Array)g=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=t.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?g=t.HALF_FLOAT:g=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=t.SHORT;else if(c instanceof Uint32Array)g=t.UNSIGNED_INT;else if(c instanceof Int32Array)g=t.INT;else if(c instanceof Int8Array)g=t.BYTE;else if(c instanceof Uint8Array)g=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:m}}function i(a,l,c){const f=l.array,m=l.updateRanges;if(t.bindBuffer(c,a),m.length===0)t.bufferSubData(c,0,f);else{m.sort((g,x)=>g.start-x.start);let u=0;for(let g=1;g<m.length;g++){const x=m[u],T=m[g];T.start<=x.start+x.count+1?x.count=Math.max(x.count,T.start+T.count-x.start):(++u,m[u]=T)}m.length=u+1;for(let g=0,x=m.length;g<x;g++){const T=m[g];t.bufferSubData(c,T.start*f.BYTES_PER_ELEMENT,f,T.start,T.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Ly=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Iy=`#ifdef USE_ALPHAHASH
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
#endif`,Ny=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Oy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ky=`#ifdef USE_AOMAP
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
#endif`,zy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,By=`#ifdef USE_BATCHING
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
#endif`,Hy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jy=`#ifdef USE_IRIDESCENCE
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
#endif`,Xy=`#ifdef USE_BUMPMAP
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
#endif`,$y=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ky=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,e1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,t1=`#define PI 3.141592653589793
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
} // validated`,n1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,i1=`vec3 transformedNormal = objectNormal;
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
#endif`,r1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,s1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l1="gl_FragColor = linearToOutputTexel( gl_FragColor );",c1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u1=`#ifdef USE_ENVMAP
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
#endif`,d1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,f1=`#ifdef USE_ENVMAP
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
#endif`,h1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p1=`#ifdef USE_ENVMAP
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
#endif`,m1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_1=`#ifdef USE_GRADIENTMAP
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
}`,S1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,y1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,T1=`#ifdef USE_ENVMAP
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
#endif`,A1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R1=`PhysicalMaterial material;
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
#endif`,P1=`uniform sampler2D dfgLUT;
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
}`,D1=`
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
#endif`,L1=`#if defined( RE_IndirectDiffuse )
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
#endif`,I1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N1=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,U1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,B1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V1=`#if defined( USE_POINTS_UV )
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
#endif`,G1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q1=`#ifdef USE_MORPHTARGETS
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
#endif`,Y1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Z1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tM=`#ifdef USE_NORMALMAP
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
#endif`,nM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,iM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,oM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,aM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xM=`float getShadowMask() {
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
}`,vM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_M=`#ifdef USE_SKINNING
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
#endif`,SM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yM=`#ifdef USE_SKINNING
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
#endif`,MM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,EM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,TM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,AM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wM=`#ifdef USE_TRANSMISSION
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
#endif`,bM=`#ifdef USE_TRANSMISSION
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
#endif`,CM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const LM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,IM=`uniform sampler2D t2D;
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
}`,NM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,UM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,FM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,OM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kM=`#include <common>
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
}`,zM=`#if DEPTH_PACKING == 3200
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
}`,BM=`#define DISTANCE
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
}`,HM=`#define DISTANCE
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
}`,VM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,GM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,WM=`uniform float scale;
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
}`,jM=`uniform vec3 diffuse;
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
}`,XM=`#include <common>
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
}`,$M=`uniform vec3 diffuse;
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
}`,qM=`#define LAMBERT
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
}`,YM=`#define LAMBERT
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
}`,KM=`#define MATCAP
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
}`,ZM=`#define MATCAP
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
}`,QM=`#define NORMAL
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
}`,JM=`#define NORMAL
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
}`,eE=`#define PHONG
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
}`,tE=`#define PHONG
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
}`,nE=`#define STANDARD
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
}`,iE=`#define STANDARD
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
}`,rE=`#define TOON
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
}`,sE=`#define TOON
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
}`,oE=`uniform float size;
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
}`,aE=`uniform vec3 diffuse;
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
}`,lE=`#include <common>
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
}`,cE=`uniform vec3 color;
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
}`,uE=`uniform float rotation;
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
}`,dE=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:Ly,alphahash_pars_fragment:Iy,alphamap_fragment:Ny,alphamap_pars_fragment:Uy,alphatest_fragment:Fy,alphatest_pars_fragment:Oy,aomap_fragment:ky,aomap_pars_fragment:zy,batching_pars_vertex:By,batching_vertex:Hy,begin_vertex:Vy,beginnormal_vertex:Gy,bsdfs:Wy,iridescence_fragment:jy,bumpmap_pars_fragment:Xy,clipping_planes_fragment:$y,clipping_planes_pars_fragment:qy,clipping_planes_pars_vertex:Yy,clipping_planes_vertex:Ky,color_fragment:Zy,color_pars_fragment:Qy,color_pars_vertex:Jy,color_vertex:e1,common:t1,cube_uv_reflection_fragment:n1,defaultnormal_vertex:i1,displacementmap_pars_vertex:r1,displacementmap_vertex:s1,emissivemap_fragment:o1,emissivemap_pars_fragment:a1,colorspace_fragment:l1,colorspace_pars_fragment:c1,envmap_fragment:u1,envmap_common_pars_fragment:d1,envmap_pars_fragment:f1,envmap_pars_vertex:h1,envmap_physical_pars_fragment:T1,envmap_vertex:p1,fog_vertex:m1,fog_pars_vertex:g1,fog_fragment:x1,fog_pars_fragment:v1,gradientmap_pars_fragment:_1,lightmap_pars_fragment:S1,lights_lambert_fragment:y1,lights_lambert_pars_fragment:M1,lights_pars_begin:E1,lights_toon_fragment:A1,lights_toon_pars_fragment:w1,lights_phong_fragment:b1,lights_phong_pars_fragment:C1,lights_physical_fragment:R1,lights_physical_pars_fragment:P1,lights_fragment_begin:D1,lights_fragment_maps:L1,lights_fragment_end:I1,lightprobes_pars_fragment:N1,logdepthbuf_fragment:U1,logdepthbuf_pars_fragment:F1,logdepthbuf_pars_vertex:O1,logdepthbuf_vertex:k1,map_fragment:z1,map_pars_fragment:B1,map_particle_fragment:H1,map_particle_pars_fragment:V1,metalnessmap_fragment:G1,metalnessmap_pars_fragment:W1,morphinstance_vertex:j1,morphcolor_vertex:X1,morphnormal_vertex:$1,morphtarget_pars_vertex:q1,morphtarget_vertex:Y1,normal_fragment_begin:K1,normal_fragment_maps:Z1,normal_pars_fragment:Q1,normal_pars_vertex:J1,normal_vertex:eM,normalmap_pars_fragment:tM,clearcoat_normal_fragment_begin:nM,clearcoat_normal_fragment_maps:iM,clearcoat_pars_fragment:rM,iridescence_pars_fragment:sM,opaque_fragment:oM,packing:aM,premultiplied_alpha_fragment:lM,project_vertex:cM,dithering_fragment:uM,dithering_pars_fragment:dM,roughnessmap_fragment:fM,roughnessmap_pars_fragment:hM,shadowmap_pars_fragment:pM,shadowmap_pars_vertex:mM,shadowmap_vertex:gM,shadowmask_pars_fragment:xM,skinbase_vertex:vM,skinning_pars_vertex:_M,skinning_vertex:SM,skinnormal_vertex:yM,specularmap_fragment:MM,specularmap_pars_fragment:EM,tonemapping_fragment:TM,tonemapping_pars_fragment:AM,transmission_fragment:wM,transmission_pars_fragment:bM,uv_pars_fragment:CM,uv_pars_vertex:RM,uv_vertex:PM,worldpos_vertex:DM,background_vert:LM,background_frag:IM,backgroundCube_vert:NM,backgroundCube_frag:UM,cube_vert:FM,cube_frag:OM,depth_vert:kM,depth_frag:zM,distance_vert:BM,distance_frag:HM,equirect_vert:VM,equirect_frag:GM,linedashed_vert:WM,linedashed_frag:jM,meshbasic_vert:XM,meshbasic_frag:$M,meshlambert_vert:qM,meshlambert_frag:YM,meshmatcap_vert:KM,meshmatcap_frag:ZM,meshnormal_vert:QM,meshnormal_frag:JM,meshphong_vert:eE,meshphong_frag:tE,meshphysical_vert:nE,meshphysical_frag:iE,meshtoon_vert:rE,meshtoon_frag:sE,points_vert:oE,points_frag:aE,shadow_vert:lE,shadow_frag:cE,sprite_vert:uE,sprite_frag:dE},me={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new G},probesMax:{value:new G},probesResolution:{value:new G}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},ni={basic:{uniforms:en([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:en([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:en([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:en([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:en([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Je(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:en([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:en([me.points,me.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:en([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:en([me.common,me.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:en([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:en([me.sprite,me.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distance:{uniforms:en([me.common,me.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distance_vert,fragmentShader:Be.distance_frag},shadow:{uniforms:en([me.lights,me.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};ni.physical={uniforms:en([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};const Va={r:0,b:0,g:0},fE=new It,Tx=new Ue;Tx.set(-1,0,0,0,1,0,0,0,1);function hE(t,e,n,i,r,s){const o=new Je(0);let a=r===!0?0:1,l,c,f=null,m=0,u=null;function g(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){const E=v.backgroundBlurriness>0;S=e.get(S,E)}return S}function x(v){let S=!1;const E=g(v);E===null?_(o,a):E&&E.isColor&&(_(E,1),S=!0);const C=t.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,s):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function T(v,S){const E=g(S);E&&(E.isCubeTexture||E.mapping===nc)?(c===void 0&&(c=new Fi(new Qo(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:Hs(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,b,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fE.makeRotationFromEuler(S.backgroundRotation)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Tx),c.material.toneMapped=$e.getTransfer(E.colorSpace)!==nt,(f!==E||m!==E.version||u!==t.toneMapping)&&(c.material.needsUpdate=!0,f=E,m=E.version,u=t.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Fi(new rc(2,2),new di({name:"BackgroundMaterial",uniforms:Hs(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:hr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=$e.getTransfer(E.colorSpace)!==nt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||m!==E.version||u!==t.toneMapping)&&(l.material.needsUpdate=!0,f=E,m=E.version,u=t.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function _(v,S){v.getRGB(Va,Sx(t)),n.buffers.color.setClear(Va.r,Va.g,Va.b,S,s)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,S=1){o.set(v),a=S,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,_(o,a)},render:x,addToRenderList:T,dispose:d}}function pE(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=u(null);let s=r,o=!1;function a(D,B,$,Q,F){let j=!1;const z=m(D,Q,$,B);s!==z&&(s=z,c(s.object)),j=g(D,Q,$,F),j&&x(D,Q,$,F),F!==null&&e.update(F,t.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,E(D,B,$,Q),F!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return t.createVertexArray()}function c(D){return t.bindVertexArray(D)}function f(D){return t.deleteVertexArray(D)}function m(D,B,$,Q){const F=Q.wireframe===!0;let j=i[B.id];j===void 0&&(j={},i[B.id]=j);const z=D.isInstancedMesh===!0?D.id:0;let k=j[z];k===void 0&&(k={},j[z]=k);let X=k[$.id];X===void 0&&(X={},k[$.id]=X);let J=X[F];return J===void 0&&(J=u(l()),X[F]=J),J}function u(D){const B=[],$=[],Q=[];for(let F=0;F<n;F++)B[F]=0,$[F]=0,Q[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:$,attributeDivisors:Q,object:D,attributes:{},index:null}}function g(D,B,$,Q){const F=s.attributes,j=B.attributes;let z=0;const k=$.getAttributes();for(const X in k)if(k[X].location>=0){const re=F[X];let he=j[X];if(he===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(he=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(he=D.instanceColor)),re===void 0||re.attribute!==he||he&&re.data!==he.data)return!0;z++}return s.attributesNum!==z||s.index!==Q}function x(D,B,$,Q){const F={},j=B.attributes;let z=0;const k=$.getAttributes();for(const X in k)if(k[X].location>=0){let re=j[X];re===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(re=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(re=D.instanceColor));const he={};he.attribute=re,re&&re.data&&(he.data=re.data),F[X]=he,z++}s.attributes=F,s.attributesNum=z,s.index=Q}function T(){const D=s.newAttributes;for(let B=0,$=D.length;B<$;B++)D[B]=0}function _(D){d(D,0)}function d(D,B){const $=s.newAttributes,Q=s.enabledAttributes,F=s.attributeDivisors;$[D]=1,Q[D]===0&&(t.enableVertexAttribArray(D),Q[D]=1),F[D]!==B&&(t.vertexAttribDivisor(D,B),F[D]=B)}function v(){const D=s.newAttributes,B=s.enabledAttributes;for(let $=0,Q=B.length;$<Q;$++)B[$]!==D[$]&&(t.disableVertexAttribArray($),B[$]=0)}function S(D,B,$,Q,F,j,z){z===!0?t.vertexAttribIPointer(D,B,$,F,j):t.vertexAttribPointer(D,B,$,Q,F,j)}function E(D,B,$,Q){T();const F=Q.attributes,j=$.getAttributes(),z=B.defaultAttributeValues;for(const k in j){const X=j[k];if(X.location>=0){let J=F[k];if(J===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(J=D.instanceColor)),J!==void 0){const re=J.normalized,he=J.itemSize,ke=e.get(J);if(ke===void 0)continue;const We=ke.buffer,De=ke.type,Y=ke.bytesPerElement,fe=De===t.INT||De===t.UNSIGNED_INT||J.gpuType===Jf;if(J.isInterleavedBufferAttribute){const le=J.data,Re=le.stride,Ie=J.offset;if(le.isInstancedInterleavedBuffer){for(let Pe=0;Pe<X.locationSize;Pe++)d(X.location+Pe,le.meshPerAttribute);D.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Pe=0;Pe<X.locationSize;Pe++)_(X.location+Pe);t.bindBuffer(t.ARRAY_BUFFER,We);for(let Pe=0;Pe<X.locationSize;Pe++)S(X.location+Pe,he/X.locationSize,De,re,Re*Y,(Ie+he/X.locationSize*Pe)*Y,fe)}else{if(J.isInstancedBufferAttribute){for(let le=0;le<X.locationSize;le++)d(X.location+le,J.meshPerAttribute);D.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let le=0;le<X.locationSize;le++)_(X.location+le);t.bindBuffer(t.ARRAY_BUFFER,We);for(let le=0;le<X.locationSize;le++)S(X.location+le,he/X.locationSize,De,re,he*Y,he/X.locationSize*le*Y,fe)}}else if(z!==void 0){const re=z[k];if(re!==void 0)switch(re.length){case 2:t.vertexAttrib2fv(X.location,re);break;case 3:t.vertexAttrib3fv(X.location,re);break;case 4:t.vertexAttrib4fv(X.location,re);break;default:t.vertexAttrib1fv(X.location,re)}}}}v()}function C(){P();for(const D in i){const B=i[D];for(const $ in B){const Q=B[$];for(const F in Q){const j=Q[F];for(const z in j)f(j[z].object),delete j[z];delete Q[F]}}delete i[D]}}function b(D){if(i[D.id]===void 0)return;const B=i[D.id];for(const $ in B){const Q=B[$];for(const F in Q){const j=Q[F];for(const z in j)f(j[z].object),delete j[z];delete Q[F]}}delete i[D.id]}function R(D){for(const B in i){const $=i[B];for(const Q in $){const F=$[Q];if(F[D.id]===void 0)continue;const j=F[D.id];for(const z in j)f(j[z].object),delete j[z];delete F[D.id]}}}function M(D){for(const B in i){const $=i[B],Q=D.isInstancedMesh===!0?D.id:0,F=$[Q];if(F!==void 0){for(const j in F){const z=F[j];for(const k in z)f(z[k].object),delete z[k];delete F[j]}delete $[Q],Object.keys($).length===0&&delete i[B]}}}function P(){L(),o=!0,s!==r&&(s=r,c(s.object))}function L(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:L,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:R,initAttributes:T,enableAttribute:_,disableUnusedAttributes:v}}function mE(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,f){f!==0&&(t.drawArraysInstanced(i,l,c,f),n.update(c,i,f))}function a(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let g=0;g<f;g++)u+=c[g];n.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function gE(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==jn&&i.convert(R)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const M=R===Ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Pn&&i.convert(R)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ri&&!M)}function l(R){if(R==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const f=l(c);f!==c&&(Le("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const m=n.logarithmicDepthBuffer===!0,u=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control");n.reversedDepthBuffer===!0&&u===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const g=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=t.getParameter(t.MAX_TEXTURE_SIZE),_=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),d=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),S=t.getParameter(t.MAX_VARYING_VECTORS),E=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),C=t.getParameter(t.MAX_SAMPLES),b=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:x,maxTextureSize:T,maxCubemapSize:_,maxAttributes:d,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:E,maxSamples:C,samples:b}}function xE(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new wr,a=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){const g=m.length!==0||u||i!==0||r;return r=u,i=m.length,g},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,u){n=f(m,u,0)},this.setState=function(m,u,g){const x=m.clippingPlanes,T=m.clipIntersection,_=m.clipShadows,d=t.get(m);if(!r||x===null||x.length===0||s&&!_)s?f(null):c();else{const v=s?0:i,S=v*4;let E=d.clippingState||null;l.value=E,E=f(x,u,S,g);for(let C=0;C!==S;++C)E[C]=n[C];d.clippingState=E,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(m,u,g,x){const T=m!==null?m.length:0;let _=null;if(T!==0){if(_=l.value,x!==!0||_===null){const d=g+T*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(_===null||_.length<d)&&(_=new Float32Array(d));for(let S=0,E=g;S!==T;++S,E+=4)o.copy(m[S]).applyMatrix4(v,a),o.normal.toArray(_,E),_[E+3]=o.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,_}}const nr=4,lm=[.125,.215,.35,.446,.526,.582],Cr=20,vE=256,ao=new Mx,cm=new Je;let uu=null,du=0,fu=0,hu=!1;const _E=new G;class um{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=_E}=s;uu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),hu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(uu,du,fu),this._renderer.xr.enabled=hu,e.scissorTest=!1,cs(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Hr||e.mapping===zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),hu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Zt,minFilter:Zt,generateMipmaps:!1,type:Ni,format:jn,colorSpace:Ul,depthBuffer:!1},r=dm(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dm(e,n,i);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=SE(s)),this._blurMaterial=ME(s,e,n),this._ggxMaterial=yE(s,e,n)}return r}_compileMaterial(e){const n=new Fi(new Yn,e);this._renderer.compile(n,ao)}_sceneToCubeUV(e,n,i,r,s){const l=new Rn(90,1,n,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],m=this._renderer,u=m.autoClear,g=m.toneMapping;m.getClearColor(cm),m.toneMapping=li,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(r),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Fi(new Qo,new mx({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1})));const T=this._backgroundBox,_=T.material;let d=!1;const v=e.background;v?v.isColor&&(_.color.copy(v),e.background=null,d=!0):(_.color.copy(cm),d=!0);for(let S=0;S<6;S++){const E=S%3;E===0?(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+f[S],s.y,s.z)):E===1?(l.up.set(0,0,c[S]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+f[S],s.z)):(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+f[S]));const C=this._cubeSize;cs(r,E*C,S>2?C:0,C,C),m.setRenderTarget(r),d&&m.render(T,l),m.render(e,l)}m.toneMapping=g,m.autoClear=u,e.background=v}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===Hr||e.mapping===zs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=hm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fm());const s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;const a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;cs(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,ao)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);n.autoClear=i}_applyGGXFilter(e,n,i){const r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;const l=o.uniforms,c=i/(this._lodMeshes.length-1),f=n/(this._lodMeshes.length-1),m=Math.sqrt(c*c-f*f),u=0+c*1.25,g=m*u,{_lodMax:x}=this,T=this._sizeLods[i],_=3*T*(i>x-nr?i-x+nr:0),d=4*(this._cubeSize-T);l.envMap.value=e.texture,l.roughness.value=g,l.mipInt.value=x-n,cs(s,_,d,3*T,2*T),r.setRenderTarget(s),r.render(a,ao),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=x-i,cs(e,_,d,3*T,2*T),r.setRenderTarget(e),r.render(a,ao)}_blur(e,n,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&Ke("blur direction must be either latitudinal or longitudinal!");const f=3,m=this._lodMeshes[r];m.material=c;const u=c.uniforms,g=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*g):2*Math.PI/(2*Cr-1),T=s/x,_=isFinite(s)?1+Math.floor(f*T):Cr;_>Cr&&Le(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Cr}`);const d=[];let v=0;for(let R=0;R<Cr;++R){const M=R/T,P=Math.exp(-M*M/2);d.push(P),R===0?v+=P:R<_&&(v+=2*P)}for(let R=0;R<d.length;R++)d[R]=d[R]/v;u.envMap.value=e.texture,u.samples.value=_,u.weights.value=d,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:S}=this;u.dTheta.value=x,u.mipInt.value=S-i;const E=this._sizeLods[r],C=3*E*(r>S-nr?r-S+nr:0),b=4*(this._cubeSize-E);cs(n,C,b,3*E,2*E),l.setRenderTarget(n),l.render(m,ao)}}function SE(t){const e=[],n=[],i=[];let r=t;const s=t-nr+1+lm.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let l=1/a;o>t-nr?l=lm[o-t+nr-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),f=-c,m=1+c,u=[f,f,m,f,m,m,f,f,m,m,f,m],g=6,x=6,T=3,_=2,d=1,v=new Float32Array(T*x*g),S=new Float32Array(_*x*g),E=new Float32Array(d*x*g);for(let b=0;b<g;b++){const R=b%3*2/3-1,M=b>2?0:-1,P=[R,M,0,R+2/3,M,0,R+2/3,M+1,0,R,M,0,R+2/3,M+1,0,R,M+1,0];v.set(P,T*x*b),S.set(u,_*x*b);const L=[b,b,b,b,b,b];E.set(L,d*x*b)}const C=new Yn;C.setAttribute("position",new In(v,T)),C.setAttribute("uv",new In(S,_)),C.setAttribute("faceIndex",new In(E,d)),i.push(new Fi(C,null)),r>nr&&r--}return{lodMeshes:i,sizeLods:e,sigmas:n}}function dm(t,e,n){const i=new ci(t,e,n);return i.texture.mapping=nc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function cs(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function yE(t,e,n){return new di({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:vE,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:sc(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function ME(t,e,n){const i=new Float32Array(Cr),r=new G(0,1,0);return new di({name:"SphericalGaussianBlur",defines:{n:Cr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:sc(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function fm(){return new di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sc(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function hm(){return new di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function sc(){return`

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
	`}class Ax extends ci{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new vx(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Qo(5,5,5),s=new di({name:"CubemapFromEquirect",uniforms:Hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:bi});s.uniforms.tEquirect.value=n;const o=new Fi(r,s),a=n.minFilter;return n.minFilter===Lr&&(n.minFilter=Zt),new Cy(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}function EE(t){let e=new WeakMap,n=new WeakMap,i=null;function r(u,g=!1){return u==null?null:g?o(u):s(u)}function s(u){if(u&&u.isTexture){const g=u.mapping;if(g===Oc||g===kc)if(e.has(u)){const x=e.get(u).texture;return a(x,u.mapping)}else{const x=u.image;if(x&&x.height>0){const T=new Ax(x.height);return T.fromEquirectangularTexture(t,u),e.set(u,T),u.addEventListener("dispose",c),a(T.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){const g=u.mapping,x=g===Oc||g===kc,T=g===Hr||g===zs;if(x||T){let _=n.get(u);const d=_!==void 0?_.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return i===null&&(i=new um(t)),_=x?i.fromEquirectangular(u,_):i.fromCubemap(u,_),_.texture.pmremVersion=u.pmremVersion,n.set(u,_),_.texture;if(_!==void 0)return _.texture;{const v=u.image;return x&&v&&v.height>0||T&&v&&l(v)?(i===null&&(i=new um(t)),_=x?i.fromEquirectangular(u):i.fromCubemap(u),_.texture.pmremVersion=u.pmremVersion,n.set(u,_),u.addEventListener("dispose",f),_.texture):null}}}return u}function a(u,g){return g===Oc?u.mapping=Hr:g===kc&&(u.mapping=zs),u}function l(u){let g=0;const x=6;for(let T=0;T<x;T++)u[T]!==void 0&&g++;return g===x}function c(u){const g=u.target;g.removeEventListener("dispose",c);const x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function f(u){const g=u.target;g.removeEventListener("dispose",f);const x=n.get(g);x!==void 0&&(n.delete(g),x.dispose())}function m(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:m}}function TE(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Kd("WebGLRenderer: "+i+" extension not supported."),r}}}function AE(t,e,n,i){const r={},s=new WeakMap;function o(m){const u=m.target;u.index!==null&&e.remove(u.index);for(const x in u.attributes)e.remove(u.attributes[x]);u.removeEventListener("dispose",o),delete r[u.id];const g=s.get(u);g&&(e.remove(g),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,n.memory.geometries--}function a(m,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,n.memory.geometries++),u}function l(m){const u=m.attributes;for(const g in u)e.update(u[g],t.ARRAY_BUFFER)}function c(m){const u=[],g=m.index,x=m.attributes.position;let T=0;if(x===void 0)return;if(g!==null){const v=g.array;T=g.version;for(let S=0,E=v.length;S<E;S+=3){const C=v[S+0],b=v[S+1],R=v[S+2];u.push(C,b,b,R,R,C)}}else{const v=x.array;T=x.version;for(let S=0,E=v.length/3-1;S<E;S+=3){const C=S+0,b=S+1,R=S+2;u.push(C,b,b,R,R,C)}}const _=new(x.count>=65535?hx:fx)(u,1);_.version=T;const d=s.get(m);d&&e.remove(d),s.set(m,_)}function f(m){const u=s.get(m);if(u){const g=m.index;g!==null&&u.version<g.version&&c(m)}else c(m);return s.get(m)}return{get:a,update:l,getWireframeAttribute:f}}function wE(t,e,n){let i;function r(m){i=m}let s,o;function a(m){s=m.type,o=m.bytesPerElement}function l(m,u){t.drawElements(i,u,s,m*o),n.update(u,i,1)}function c(m,u,g){g!==0&&(t.drawElementsInstanced(i,u,s,m*o,g),n.update(u,i,g))}function f(m,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,m,0,g);let T=0;for(let _=0;_<g;_++)T+=u[_];n.update(T,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function bE(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:Ke("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function CE(t,e,n){const i=new WeakMap,r=new Pt;function s(o,a,l){const c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=f!==void 0?f.length:0;let u=i.get(a);if(u===void 0||u.count!==m){let L=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",L)};var g=L;u!==void 0&&u.texture.dispose();const x=a.morphAttributes.position!==void 0,T=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let E=0;x===!0&&(E=1),T===!0&&(E=2),_===!0&&(E=3);let C=a.attributes.position.count*E,b=1;C>e.maxTextureSize&&(b=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const R=new Float32Array(C*b*4*m),M=new cx(R,C,b,m);M.type=ri,M.needsUpdate=!0;const P=E*4;for(let D=0;D<m;D++){const B=d[D],$=v[D],Q=S[D],F=C*b*4*D;for(let j=0;j<B.count;j++){const z=j*P;x===!0&&(r.fromBufferAttribute(B,j),R[F+z+0]=r.x,R[F+z+1]=r.y,R[F+z+2]=r.z,R[F+z+3]=0),T===!0&&(r.fromBufferAttribute($,j),R[F+z+4]=r.x,R[F+z+5]=r.y,R[F+z+6]=r.z,R[F+z+7]=0),_===!0&&(r.fromBufferAttribute(Q,j),R[F+z+8]=r.x,R[F+z+9]=r.y,R[F+z+10]=r.z,R[F+z+11]=Q.itemSize===4?r.w:1)}}u={count:m,texture:M,size:new ot(C,b)},i.set(a,u),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let x=0;for(let _=0;_<c.length;_++)x+=c[_];const T=a.morphTargetsRelative?1:1-x;l.getUniforms().setValue(t,"morphTargetBaseInfluence",T),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:s}}function RE(t,e,n,i,r){let s=new WeakMap;function o(c){const f=r.render.frame,m=c.geometry,u=e.get(c,m);if(s.get(u)!==f&&(e.update(u),s.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==f&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){const g=c.skeleton;s.get(g)!==f&&(g.update(),s.set(g,f))}return u}function a(){s=new WeakMap}function l(c){const f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:o,dispose:a}}const PE={[$0]:"LINEAR_TONE_MAPPING",[q0]:"REINHARD_TONE_MAPPING",[Y0]:"CINEON_TONE_MAPPING",[K0]:"ACES_FILMIC_TONE_MAPPING",[Q0]:"AGX_TONE_MAPPING",[J0]:"NEUTRAL_TONE_MAPPING",[Z0]:"CUSTOM_TONE_MAPPING"};function DE(t,e,n,i,r){const s=new ci(e,n,{type:t,depthBuffer:i,stencilBuffer:r,depthTexture:i?new Bs(e,n):void 0}),o=new ci(e,n,{type:Ni,depthBuffer:!1,stencilBuffer:!1}),a=new Yn;a.setAttribute("position",new Ri([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new Ri([0,2,0,0,2,0],2));const l=new Ay({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Fi(a,l),f=new Mx(-1,1,1,-1,0,1);let m=null,u=null,g=!1,x,T=null,_=[],d=!1;this.setSize=function(v,S){s.setSize(v,S),o.setSize(v,S);for(let E=0;E<_.length;E++){const C=_[E];C.setSize&&C.setSize(v,S)}},this.setEffects=function(v){_=v,d=_.length>0&&_[0].isRenderPass===!0;const S=s.width,E=s.height;for(let C=0;C<_.length;C++){const b=_[C];b.setSize&&b.setSize(S,E)}},this.begin=function(v,S){if(g||v.toneMapping===li&&_.length===0)return!1;if(T=S,S!==null){const E=S.width,C=S.height;(s.width!==E||s.height!==C)&&this.setSize(E,C)}return d===!1&&v.setRenderTarget(s),x=v.toneMapping,v.toneMapping=li,!0},this.hasRenderPass=function(){return d},this.end=function(v,S){v.toneMapping=x,g=!0;let E=s,C=o;for(let b=0;b<_.length;b++){const R=_[b];if(R.enabled!==!1&&(R.render(v,C,E,S),R.needsSwap!==!1)){const M=E;E=C,C=M}}if(m!==v.outputColorSpace||u!==v.toneMapping){m=v.outputColorSpace,u=v.toneMapping,l.defines={},$e.getTransfer(m)===nt&&(l.defines.SRGB_TRANSFER="");const b=PE[u];b&&(l.defines[b]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=E.texture,v.setRenderTarget(T),v.render(c,f),T=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.depthTexture&&s.depthTexture.dispose(),s.dispose(),o.dispose(),a.dispose(),l.dispose()}}const wx=new rn,Jd=new Bs(1,1),bx=new cx,Cx=new ty,Rx=new vx,pm=[],mm=[],gm=new Float32Array(16),xm=new Float32Array(9),vm=new Float32Array(4);function $s(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=pm[r];if(s===void 0&&(s=new Float32Array(r),pm[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function Ft(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Ot(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function oc(t,e){let n=mm[e];n===void 0&&(n=new Int32Array(e),mm[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function LE(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function IE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ft(n,e))return;t.uniform2fv(this.addr,e),Ot(n,e)}}function NE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Ft(n,e))return;t.uniform3fv(this.addr,e),Ot(n,e)}}function UE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ft(n,e))return;t.uniform4fv(this.addr,e),Ot(n,e)}}function FE(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ft(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ot(n,e)}else{if(Ft(n,i))return;vm.set(i),t.uniformMatrix2fv(this.addr,!1,vm),Ot(n,i)}}function OE(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ft(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ot(n,e)}else{if(Ft(n,i))return;xm.set(i),t.uniformMatrix3fv(this.addr,!1,xm),Ot(n,i)}}function kE(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ft(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ot(n,e)}else{if(Ft(n,i))return;gm.set(i),t.uniformMatrix4fv(this.addr,!1,gm),Ot(n,i)}}function zE(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function BE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ft(n,e))return;t.uniform2iv(this.addr,e),Ot(n,e)}}function HE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ft(n,e))return;t.uniform3iv(this.addr,e),Ot(n,e)}}function VE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ft(n,e))return;t.uniform4iv(this.addr,e),Ot(n,e)}}function GE(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function WE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ft(n,e))return;t.uniform2uiv(this.addr,e),Ot(n,e)}}function jE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ft(n,e))return;t.uniform3uiv(this.addr,e),Ot(n,e)}}function XE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ft(n,e))return;t.uniform4uiv(this.addr,e),Ot(n,e)}}function $E(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?(Jd.compareFunction=n.isReversedDepthBuffer()?oh:sh,s=Jd):s=wx,n.setTexture2D(e||s,r)}function qE(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Cx,r)}function YE(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||Rx,r)}function KE(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||bx,r)}function ZE(t){switch(t){case 5126:return LE;case 35664:return IE;case 35665:return NE;case 35666:return UE;case 35674:return FE;case 35675:return OE;case 35676:return kE;case 5124:case 35670:return zE;case 35667:case 35671:return BE;case 35668:case 35672:return HE;case 35669:case 35673:return VE;case 5125:return GE;case 36294:return WE;case 36295:return jE;case 36296:return XE;case 35678:case 36198:case 36298:case 36306:case 35682:return $E;case 35679:case 36299:case 36307:return qE;case 35680:case 36300:case 36308:case 36293:return YE;case 36289:case 36303:case 36311:case 36292:return KE}}function QE(t,e){t.uniform1fv(this.addr,e)}function JE(t,e){const n=$s(e,this.size,2);t.uniform2fv(this.addr,n)}function eT(t,e){const n=$s(e,this.size,3);t.uniform3fv(this.addr,n)}function tT(t,e){const n=$s(e,this.size,4);t.uniform4fv(this.addr,n)}function nT(t,e){const n=$s(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function iT(t,e){const n=$s(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function rT(t,e){const n=$s(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function sT(t,e){t.uniform1iv(this.addr,e)}function oT(t,e){t.uniform2iv(this.addr,e)}function aT(t,e){t.uniform3iv(this.addr,e)}function lT(t,e){t.uniform4iv(this.addr,e)}function cT(t,e){t.uniform1uiv(this.addr,e)}function uT(t,e){t.uniform2uiv(this.addr,e)}function dT(t,e){t.uniform3uiv(this.addr,e)}function fT(t,e){t.uniform4uiv(this.addr,e)}function hT(t,e,n){const i=this.cache,r=e.length,s=oc(n,r);Ft(i,s)||(t.uniform1iv(this.addr,s),Ot(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=Jd:o=wx;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||o,s[a])}function pT(t,e,n){const i=this.cache,r=e.length,s=oc(n,r);Ft(i,s)||(t.uniform1iv(this.addr,s),Ot(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||Cx,s[o])}function mT(t,e,n){const i=this.cache,r=e.length,s=oc(n,r);Ft(i,s)||(t.uniform1iv(this.addr,s),Ot(i,s));for(let o=0;o!==r;++o)n.setTextureCube(e[o]||Rx,s[o])}function gT(t,e,n){const i=this.cache,r=e.length,s=oc(n,r);Ft(i,s)||(t.uniform1iv(this.addr,s),Ot(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||bx,s[o])}function xT(t){switch(t){case 5126:return QE;case 35664:return JE;case 35665:return eT;case 35666:return tT;case 35674:return nT;case 35675:return iT;case 35676:return rT;case 5124:case 35670:return sT;case 35667:case 35671:return oT;case 35668:case 35672:return aT;case 35669:case 35673:return lT;case 5125:return cT;case 36294:return uT;case 36295:return dT;case 36296:return fT;case 35678:case 36198:case 36298:case 36306:case 35682:return hT;case 35679:case 36299:case 36307:return pT;case 35680:case 36300:case 36308:case 36293:return mT;case 36289:case 36303:case 36311:case 36292:return gT}}class vT{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=ZE(n.type)}}class _T{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=xT(n.type)}}class ST{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const pu=/(\w+)(\])?(\[|\.)?/g;function _m(t,e){t.seq.push(e),t.map[e.id]=e}function yT(t,e,n){const i=t.name,r=i.length;for(pu.lastIndex=0;;){const s=pu.exec(i),o=pu.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){_m(n,c===void 0?new vT(a,t,e):new _T(a,t,e));break}else{let m=n.map[a];m===void 0&&(m=new ST(a),_m(n,m)),n=m}}}class ll{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);yT(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function Sm(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const MT=37297;let ET=0;function TT(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const ym=new Ue;function AT(t){$e._getMatrix(ym,$e.workingColorSpace,t);const e=`mat3( ${ym.elements.map(n=>n.toFixed(4))} )`;switch($e.getTransfer(t)){case Fl:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Mm(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+TT(t.getShaderSource(e),a)}else return s}function wT(t,e){const n=AT(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}const bT={[$0]:"Linear",[q0]:"Reinhard",[Y0]:"Cineon",[K0]:"ACESFilmic",[Q0]:"AgX",[J0]:"Neutral",[Z0]:"Custom"};function CT(t,e){const n=bT[e];return n===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Ga=new G;function RT(){$e.getLuminanceCoefficients(Ga);const t=Ga.x.toFixed(4),e=Ga.y.toFixed(4),n=Ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function PT(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function DT(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function LT(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function mo(t){return t!==""}function Em(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Tm(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const IT=/^[ \t]*#include +<([\w\d./]+)>/gm;function ef(t){return t.replace(IT,UT)}const NT=new Map;function UT(t,e){let n=Be[e];if(n===void 0){const i=NT.get(e);if(i!==void 0)n=Be[i],Le('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ef(n)}const FT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Am(t){return t.replace(FT,OT)}function OT(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function wm(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const kT={[il]:"SHADOWMAP_TYPE_PCF",[po]:"SHADOWMAP_TYPE_VSM"};function zT(t){return kT[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const BT={[Hr]:"ENVMAP_TYPE_CUBE",[zs]:"ENVMAP_TYPE_CUBE",[nc]:"ENVMAP_TYPE_CUBE_UV"};function HT(t){return t.envMap===!1?"ENVMAP_TYPE_CUBE":BT[t.envMapMode]||"ENVMAP_TYPE_CUBE"}const VT={[zs]:"ENVMAP_MODE_REFRACTION"};function GT(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":VT[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const WT={[X0]:"ENVMAP_BLENDING_MULTIPLY",[NS]:"ENVMAP_BLENDING_MIX",[US]:"ENVMAP_BLENDING_ADD"};function jT(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":WT[t.combine]||"ENVMAP_BLENDING_NONE"}function XT(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function $T(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=zT(n),c=HT(n),f=GT(n),m=jT(n),u=XT(n),g=PT(n),x=DT(s),T=r.createProgram();let _,d,v=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(mo).join(`
`),_.length>0&&(_+=`
`),d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(mo).join(`
`),d.length>0&&(d+=`
`)):(_=[wm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),d=[wm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+m:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==li?"#define TONE_MAPPING":"",n.toneMapping!==li?Be.tonemapping_pars_fragment:"",n.toneMapping!==li?CT("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,wT("linearToOutputTexel",n.outputColorSpace),RT(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(mo).join(`
`)),o=ef(o),o=Em(o,n),o=Tm(o,n),a=ef(a),a=Em(a,n),a=Tm(a,n),o=Am(o),a=Am(a),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,_=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,d=["#define varying in",n.glslVersion===kp?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===kp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const S=v+_+o,E=v+d+a,C=Sm(r,r.VERTEX_SHADER,S),b=Sm(r,r.FRAGMENT_SHADER,E);r.attachShader(T,C),r.attachShader(T,b),n.index0AttributeName!==void 0?r.bindAttribLocation(T,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(T,0,"position"),r.linkProgram(T);function R(D){if(t.debug.checkShaderErrors){const B=r.getProgramInfoLog(T)||"",$=r.getShaderInfoLog(C)||"",Q=r.getShaderInfoLog(b)||"",F=B.trim(),j=$.trim(),z=Q.trim();let k=!0,X=!0;if(r.getProgramParameter(T,r.LINK_STATUS)===!1)if(k=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,T,C,b);else{const J=Mm(r,C,"vertex"),re=Mm(r,b,"fragment");Ke("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(T,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+F+`
`+J+`
`+re)}else F!==""?Le("WebGLProgram: Program Info Log:",F):(j===""||z==="")&&(X=!1);X&&(D.diagnostics={runnable:k,programLog:F,vertexShader:{log:j,prefix:_},fragmentShader:{log:z,prefix:d}})}r.deleteShader(C),r.deleteShader(b),M=new ll(r,T),P=LT(r,T)}let M;this.getUniforms=function(){return M===void 0&&R(this),M};let P;this.getAttributes=function(){return P===void 0&&R(this),P};let L=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(T,MT)),L},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(T),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ET++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=C,this.fragmentShader=b,this}let qT=0;class YT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new KT(e),n.set(e,i)),i}}class KT{constructor(e){this.id=qT++,this.code=e,this.usedTimes=0}}function ZT(t){return t===Vr||t===Il||t===Nl}function QT(t,e,n,i,r,s){const o=new ux,a=new YT,l=new Set,c=[],f=new Map,m=i.logarithmicDepthBuffer;let u=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function T(M,P,L,D,B,$){const Q=D.fog,F=B.geometry,j=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?D.environment:null,z=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,k=e.get(M.envMap||j,z),X=k&&k.mapping===nc?k.image.height:null,J=g[M.type];M.precision!==null&&(u=i.getMaxPrecision(M.precision),u!==M.precision&&Le("WebGLProgram.getParameters:",M.precision,"not supported, using",u,"instead."));const re=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,he=re!==void 0?re.length:0;let ke=0;F.morphAttributes.position!==void 0&&(ke=1),F.morphAttributes.normal!==void 0&&(ke=2),F.morphAttributes.color!==void 0&&(ke=3);let We,De,Y,fe;if(J){const Fe=ni[J];We=Fe.vertexShader,De=Fe.fragmentShader}else We=M.vertexShader,De=M.fragmentShader,a.update(M),Y=a.getVertexShaderID(M),fe=a.getFragmentShaderID(M);const le=t.getRenderTarget(),Re=t.state.buffers.depth.getReversed(),Ie=B.isInstancedMesh===!0,Pe=B.isBatchedMesh===!0,ht=!!M.map,je=!!M.matcap,et=!!k,at=!!M.aoMap,He=!!M.lightMap,At=!!M.bumpMap,pt=!!M.normalMap,Jt=!!M.displacementMap,N=!!M.emissiveMap,_t=!!M.metalnessMap,Ve=!!M.roughnessMap,tt=M.anisotropy>0,pe=M.clearcoat>0,xt=M.dispersion>0,w=M.iridescence>0,y=M.sheen>0,U=M.transmission>0,K=tt&&!!M.anisotropyMap,te=pe&&!!M.clearcoatMap,se=pe&&!!M.clearcoatNormalMap,de=pe&&!!M.clearcoatRoughnessMap,q=w&&!!M.iridescenceMap,ee=w&&!!M.iridescenceThicknessMap,ve=y&&!!M.sheenColorMap,Me=y&&!!M.sheenRoughnessMap,ce=!!M.specularMap,oe=!!M.specularColorMap,Ne=!!M.specularIntensityMap,ze=U&&!!M.transmissionMap,Qe=U&&!!M.thicknessMap,I=!!M.gradientMap,ae=!!M.alphaMap,Z=M.alphaTest>0,_e=!!M.alphaHash,ue=!!M.extensions;let ne=li;M.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(ne=t.toneMapping);const we={shaderID:J,shaderType:M.type,shaderName:M.name,vertexShader:We,fragmentShader:De,defines:M.defines,customVertexShaderID:Y,customFragmentShaderID:fe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:u,batching:Pe,batchingColor:Pe&&B._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&B.instanceColor!==null,instancingMorph:Ie&&B.morphTexture!==null,outputColorSpace:le===null?t.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:ht,matcap:je,envMap:et,envMapMode:et&&k.mapping,envMapCubeUVHeight:X,aoMap:at,lightMap:He,bumpMap:At,normalMap:pt,displacementMap:Jt,emissiveMap:N,normalMapObjectSpace:pt&&M.normalMapType===kS,normalMapTangentSpace:pt&&M.normalMapType===Up,packedNormalMap:pt&&M.normalMapType===Up&&ZT(M.normalMap.format),metalnessMap:_t,roughnessMap:Ve,anisotropy:tt,anisotropyMap:K,clearcoat:pe,clearcoatMap:te,clearcoatNormalMap:se,clearcoatRoughnessMap:de,dispersion:xt,iridescence:w,iridescenceMap:q,iridescenceThicknessMap:ee,sheen:y,sheenColorMap:ve,sheenRoughnessMap:Me,specularMap:ce,specularColorMap:oe,specularIntensityMap:Ne,transmission:U,transmissionMap:ze,thicknessMap:Qe,gradientMap:I,opaque:M.transparent===!1&&M.blending===Cs&&M.alphaToCoverage===!1,alphaMap:ae,alphaTest:Z,alphaHash:_e,combine:M.combine,mapUv:ht&&x(M.map.channel),aoMapUv:at&&x(M.aoMap.channel),lightMapUv:He&&x(M.lightMap.channel),bumpMapUv:At&&x(M.bumpMap.channel),normalMapUv:pt&&x(M.normalMap.channel),displacementMapUv:Jt&&x(M.displacementMap.channel),emissiveMapUv:N&&x(M.emissiveMap.channel),metalnessMapUv:_t&&x(M.metalnessMap.channel),roughnessMapUv:Ve&&x(M.roughnessMap.channel),anisotropyMapUv:K&&x(M.anisotropyMap.channel),clearcoatMapUv:te&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:se&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:q&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Me&&x(M.sheenRoughnessMap.channel),specularMapUv:ce&&x(M.specularMap.channel),specularColorMapUv:oe&&x(M.specularColorMap.channel),specularIntensityMapUv:Ne&&x(M.specularIntensityMap.channel),transmissionMapUv:ze&&x(M.transmissionMap.channel),thicknessMapUv:Qe&&x(M.thicknessMap.channel),alphaMapUv:ae&&x(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(pt||tt),vertexNormals:!!F.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!F.attributes.uv&&(ht||ae),fog:!!Q,useFog:M.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||F.attributes.normal===void 0&&pt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Re,skinning:B.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:ke,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:$.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:t.shadowMap.enabled&&L.length>0,shadowMapType:t.shadowMap.type,toneMapping:ne,decodeVideoTexture:ht&&M.map.isVideoTexture===!0&&$e.getTransfer(M.map.colorSpace)===nt,decodeVideoTextureEmissive:N&&M.emissiveMap.isVideoTexture===!0&&$e.getTransfer(M.emissiveMap.colorSpace)===nt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===yi,flipSided:M.side===hn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ue&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&M.extensions.multiDraw===!0||Pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return we.vertexUv1s=l.has(1),we.vertexUv2s=l.has(2),we.vertexUv3s=l.has(3),l.clear(),we}function _(M){const P=[];if(M.shaderID?P.push(M.shaderID):(P.push(M.customVertexShaderID),P.push(M.customFragmentShaderID)),M.defines!==void 0)for(const L in M.defines)P.push(L),P.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(d(P,M),v(P,M),P.push(t.outputColorSpace)),P.push(M.customProgramCacheKey),P.join()}function d(M,P){M.push(P.precision),M.push(P.outputColorSpace),M.push(P.envMapMode),M.push(P.envMapCubeUVHeight),M.push(P.mapUv),M.push(P.alphaMapUv),M.push(P.lightMapUv),M.push(P.aoMapUv),M.push(P.bumpMapUv),M.push(P.normalMapUv),M.push(P.displacementMapUv),M.push(P.emissiveMapUv),M.push(P.metalnessMapUv),M.push(P.roughnessMapUv),M.push(P.anisotropyMapUv),M.push(P.clearcoatMapUv),M.push(P.clearcoatNormalMapUv),M.push(P.clearcoatRoughnessMapUv),M.push(P.iridescenceMapUv),M.push(P.iridescenceThicknessMapUv),M.push(P.sheenColorMapUv),M.push(P.sheenRoughnessMapUv),M.push(P.specularMapUv),M.push(P.specularColorMapUv),M.push(P.specularIntensityMapUv),M.push(P.transmissionMapUv),M.push(P.thicknessMapUv),M.push(P.combine),M.push(P.fogExp2),M.push(P.sizeAttenuation),M.push(P.morphTargetsCount),M.push(P.morphAttributeCount),M.push(P.numDirLights),M.push(P.numPointLights),M.push(P.numSpotLights),M.push(P.numSpotLightMaps),M.push(P.numHemiLights),M.push(P.numRectAreaLights),M.push(P.numDirLightShadows),M.push(P.numPointLightShadows),M.push(P.numSpotLightShadows),M.push(P.numSpotLightShadowsWithMaps),M.push(P.numLightProbes),M.push(P.shadowMapType),M.push(P.toneMapping),M.push(P.numClippingPlanes),M.push(P.numClipIntersection),M.push(P.depthPacking)}function v(M,P){o.disableAll(),P.instancing&&o.enable(0),P.instancingColor&&o.enable(1),P.instancingMorph&&o.enable(2),P.matcap&&o.enable(3),P.envMap&&o.enable(4),P.normalMapObjectSpace&&o.enable(5),P.normalMapTangentSpace&&o.enable(6),P.clearcoat&&o.enable(7),P.iridescence&&o.enable(8),P.alphaTest&&o.enable(9),P.vertexColors&&o.enable(10),P.vertexAlphas&&o.enable(11),P.vertexUv1s&&o.enable(12),P.vertexUv2s&&o.enable(13),P.vertexUv3s&&o.enable(14),P.vertexTangents&&o.enable(15),P.anisotropy&&o.enable(16),P.alphaHash&&o.enable(17),P.batching&&o.enable(18),P.dispersion&&o.enable(19),P.batchingColor&&o.enable(20),P.gradientMap&&o.enable(21),P.packedNormalMap&&o.enable(22),P.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),P.fog&&o.enable(0),P.useFog&&o.enable(1),P.flatShading&&o.enable(2),P.logarithmicDepthBuffer&&o.enable(3),P.reversedDepthBuffer&&o.enable(4),P.skinning&&o.enable(5),P.morphTargets&&o.enable(6),P.morphNormals&&o.enable(7),P.morphColors&&o.enable(8),P.premultipliedAlpha&&o.enable(9),P.shadowMapEnabled&&o.enable(10),P.doubleSided&&o.enable(11),P.flipSided&&o.enable(12),P.useDepthPacking&&o.enable(13),P.dithering&&o.enable(14),P.transmission&&o.enable(15),P.sheen&&o.enable(16),P.opaque&&o.enable(17),P.pointsUvs&&o.enable(18),P.decodeVideoTexture&&o.enable(19),P.decodeVideoTextureEmissive&&o.enable(20),P.alphaToCoverage&&o.enable(21),P.numLightProbeGrids>0&&o.enable(22),M.push(o.mask)}function S(M){const P=g[M.type];let L;if(P){const D=ni[P];L=My.clone(D.uniforms)}else L=M.uniforms;return L}function E(M,P){let L=f.get(P);return L!==void 0?++L.usedTimes:(L=new $T(t,P,M,r),c.push(L),f.set(P,L)),L}function C(M){if(--M.usedTimes===0){const P=c.indexOf(M);c[P]=c[c.length-1],c.pop(),f.delete(M.cacheKey),M.destroy()}}function b(M){a.remove(M)}function R(){a.dispose()}return{getParameters:T,getProgramCacheKey:_,getUniforms:S,acquireProgram:E,releaseProgram:C,releaseShaderCache:b,programs:c,dispose:R}}function JT(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function eA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function bm(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Cm(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function a(u,g,x,T,_,d){let v=t[e];return v===void 0?(v={id:u.id,object:u,geometry:g,material:x,materialVariant:o(u),groupOrder:T,renderOrder:u.renderOrder,z:_,group:d},t[e]=v):(v.id=u.id,v.object=u,v.geometry=g,v.material=x,v.materialVariant=o(u),v.groupOrder=T,v.renderOrder=u.renderOrder,v.z=_,v.group=d),e++,v}function l(u,g,x,T,_,d){const v=a(u,g,x,T,_,d);x.transmission>0?i.push(v):x.transparent===!0?r.push(v):n.push(v)}function c(u,g,x,T,_,d){const v=a(u,g,x,T,_,d);x.transmission>0?i.unshift(v):x.transparent===!0?r.unshift(v):n.unshift(v)}function f(u,g){n.length>1&&n.sort(u||eA),i.length>1&&i.sort(g||bm),r.length>1&&r.sort(g||bm)}function m(){for(let u=e,g=t.length;u<g;u++){const x=t[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:m,sort:f}}function tA(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new Cm,t.set(i,[o])):r>=s.length?(o=new Cm,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function nA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new G,color:new Je};break;case"SpotLight":n={position:new G,direction:new G,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new G,color:new Je,distance:0,decay:0};break;case"HemisphereLight":n={direction:new G,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":n={color:new Je,position:new G,halfWidth:new G,halfHeight:new G};break}return t[e.id]=n,n}}}function iA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let rA=0;function sA(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function oA(t){const e=new nA,n=iA(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);const r=new G,s=new It,o=new It;function a(c){let f=0,m=0,u=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let g=0,x=0,T=0,_=0,d=0,v=0,S=0,E=0,C=0,b=0,R=0;c.sort(sA);for(let P=0,L=c.length;P<L;P++){const D=c[P],B=D.color,$=D.intensity,Q=D.distance;let F=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Vr?F=D.shadow.map.texture:F=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)f+=B.r*$,m+=B.g*$,u+=B.b*$;else if(D.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(D.sh.coefficients[j],$);R++}else if(D.isDirectionalLight){const j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const z=D.shadow,k=n.get(D);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize=z.mapSize,i.directionalShadow[g]=k,i.directionalShadowMap[g]=F,i.directionalShadowMatrix[g]=D.shadow.matrix,v++}i.directional[g]=j,g++}else if(D.isSpotLight){const j=e.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(B).multiplyScalar($),j.distance=Q,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,i.spot[T]=j;const z=D.shadow;if(D.map&&(i.spotLightMap[C]=D.map,C++,z.updateMatrices(D),D.castShadow&&b++),i.spotLightMatrix[T]=z.matrix,D.castShadow){const k=n.get(D);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize=z.mapSize,i.spotShadow[T]=k,i.spotShadowMap[T]=F,E++}T++}else if(D.isRectAreaLight){const j=e.get(D);j.color.copy(B).multiplyScalar($),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),i.rectArea[_]=j,_++}else if(D.isPointLight){const j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){const z=D.shadow,k=n.get(D);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize=z.mapSize,k.shadowCameraNear=z.camera.near,k.shadowCameraFar=z.camera.far,i.pointShadow[x]=k,i.pointShadowMap[x]=F,i.pointShadowMatrix[x]=D.shadow.matrix,S++}i.point[x]=j,x++}else if(D.isHemisphereLight){const j=e.get(D);j.skyColor.copy(D.color).multiplyScalar($),j.groundColor.copy(D.groundColor).multiplyScalar($),i.hemi[d]=j,d++}}_>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=m,i.ambient[2]=u;const M=i.hash;(M.directionalLength!==g||M.pointLength!==x||M.spotLength!==T||M.rectAreaLength!==_||M.hemiLength!==d||M.numDirectionalShadows!==v||M.numPointShadows!==S||M.numSpotShadows!==E||M.numSpotMaps!==C||M.numLightProbes!==R)&&(i.directional.length=g,i.spot.length=T,i.rectArea.length=_,i.point.length=x,i.hemi.length=d,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=E+C-b,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=R,M.directionalLength=g,M.pointLength=x,M.spotLength=T,M.rectAreaLength=_,M.hemiLength=d,M.numDirectionalShadows=v,M.numPointShadows=S,M.numSpotShadows=E,M.numSpotMaps=C,M.numLightProbes=R,i.version=rA++)}function l(c,f){let m=0,u=0,g=0,x=0,T=0;const _=f.matrixWorldInverse;for(let d=0,v=c.length;d<v;d++){const S=c[d];if(S.isDirectionalLight){const E=i.directional[m];E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(_),m++}else if(S.isSpotLight){const E=i.spot[g];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(_),E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(_),g++}else if(S.isRectAreaLight){const E=i.rectArea[x];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(_),o.identity(),s.copy(S.matrixWorld),s.premultiply(_),o.extractRotation(s),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){const E=i.point[u];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(_),u++}else if(S.isHemisphereLight){const E=i.hemi[T];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(_),T++}}}return{setup:a,setupView:l,state:i}}function Rm(t){const e=new oA(t),n=[],i=[],r=[];function s(u){m.camera=u,n.length=0,i.length=0,r.length=0}function o(u){n.push(u)}function a(u){i.push(u)}function l(u){r.push(u)}function c(){e.setup(n)}function f(u){e.setupView(n,u)}const m={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:m,setupLights:c,setupLightsView:f,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function aA(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Rm(t),e.set(r,[a])):s>=o.length?(a=new Rm(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const lA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cA=`uniform sampler2D shadow_pass;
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
}`,uA=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],dA=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Pm=new It,lo=new G,mu=new G;function fA(t,e,n){let i=new gx;const r=new ot,s=new ot,o=new Pt,a=new wy,l=new by,c={},f=n.maxTextureSize,m={[hr]:hn,[hn]:hr,[yi]:yi},u=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:lA,fragmentShader:cA}),g=u.clone();g.defines.HORIZONTAL_PASS=1;const x=new Yn;x.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Fi(x,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=il;let d=this.type;this.render=function(b,R,M){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||b.length===0)return;this.type===mS&&(Le("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=il);const P=t.getRenderTarget(),L=t.getActiveCubeFace(),D=t.getActiveMipmapLevel(),B=t.state;B.setBlending(bi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const $=d!==this.type;$&&R.traverse(function(Q){Q.material&&(Array.isArray(Q.material)?Q.material.forEach(F=>F.needsUpdate=!0):Q.material.needsUpdate=!0)});for(let Q=0,F=b.length;Q<F;Q++){const j=b[Q],z=j.shadow;if(z===void 0){Le("WebGLShadowMap:",j,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const k=z.getFrameExtents();r.multiply(k),s.copy(z.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/k.x),r.x=s.x*k.x,z.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/k.y),r.y=s.y*k.y,z.mapSize.y=s.y));const X=t.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||$===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===po){if(j.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ci(r.x,r.y,{format:Vr,type:Ni,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),z.map.texture.name=j.name+".shadowMap",z.map.depthTexture=new Bs(r.x,r.y,ri),z.map.depthTexture.name=j.name+".shadowMapDepth",z.map.depthTexture.format=Ui,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Vt,z.map.depthTexture.magFilter=Vt}else j.isPointLight?(z.map=new Ax(r.x),z.map.depthTexture=new Sy(r.x,ui)):(z.map=new ci(r.x,r.y),z.map.depthTexture=new Bs(r.x,r.y,ui)),z.map.depthTexture.name=j.name+".shadowMap",z.map.depthTexture.format=Ui,this.type===il?(z.map.depthTexture.compareFunction=X?oh:sh,z.map.depthTexture.minFilter=Zt,z.map.depthTexture.magFilter=Zt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Vt,z.map.depthTexture.magFilter=Vt);z.camera.updateProjectionMatrix()}const J=z.map.isWebGLCubeRenderTarget?6:1;for(let re=0;re<J;re++){if(z.map.isWebGLCubeRenderTarget)t.setRenderTarget(z.map,re),t.clear();else{re===0&&(t.setRenderTarget(z.map),t.clear());const he=z.getViewport(re);o.set(s.x*he.x,s.y*he.y,s.x*he.z,s.y*he.w),B.viewport(o)}if(j.isPointLight){const he=z.camera,ke=z.matrix,We=j.distance||he.far;We!==he.far&&(he.far=We,he.updateProjectionMatrix()),lo.setFromMatrixPosition(j.matrixWorld),he.position.copy(lo),mu.copy(he.position),mu.add(uA[re]),he.up.copy(dA[re]),he.lookAt(mu),he.updateMatrixWorld(),ke.makeTranslation(-lo.x,-lo.y,-lo.z),Pm.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Pm,he.coordinateSystem,he.reversedDepth)}else z.updateMatrices(j);i=z.getFrustum(),E(R,M,z.camera,j,this.type)}z.isPointLightShadow!==!0&&this.type===po&&v(z,M),z.needsUpdate=!1}d=this.type,_.needsUpdate=!1,t.setRenderTarget(P,L,D)};function v(b,R){const M=e.update(T);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,g.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ci(r.x,r.y,{format:Vr,type:Ni})),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,t.setRenderTarget(b.mapPass),t.clear(),t.renderBufferDirect(R,null,M,u,T,null),g.uniforms.shadow_pass.value=b.mapPass.texture,g.uniforms.resolution.value=b.mapSize,g.uniforms.radius.value=b.radius,t.setRenderTarget(b.map),t.clear(),t.renderBufferDirect(R,null,M,g,T,null)}function S(b,R,M,P){let L=null;const D=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)L=D;else if(L=M.isPointLight===!0?l:a,t.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const B=L.uuid,$=R.uuid;let Q=c[B];Q===void 0&&(Q={},c[B]=Q);let F=Q[$];F===void 0&&(F=L.clone(),Q[$]=F,R.addEventListener("dispose",C)),L=F}if(L.visible=R.visible,L.wireframe=R.wireframe,P===po?L.side=R.shadowSide!==null?R.shadowSide:R.side:L.side=R.shadowSide!==null?R.shadowSide:m[R.side],L.alphaMap=R.alphaMap,L.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,L.map=R.map,L.clipShadows=R.clipShadows,L.clippingPlanes=R.clippingPlanes,L.clipIntersection=R.clipIntersection,L.displacementMap=R.displacementMap,L.displacementScale=R.displacementScale,L.displacementBias=R.displacementBias,L.wireframeLinewidth=R.wireframeLinewidth,L.linewidth=R.linewidth,M.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const B=t.properties.get(L);B.light=M}return L}function E(b,R,M,P,L){if(b.visible===!1)return;if(b.layers.test(R.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===po)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);const $=e.update(b),Q=b.material;if(Array.isArray(Q)){const F=$.groups;for(let j=0,z=F.length;j<z;j++){const k=F[j],X=Q[k.materialIndex];if(X&&X.visible){const J=S(b,X,P,L);b.onBeforeShadow(t,b,R,M,$,J,k),t.renderBufferDirect(M,null,$,J,b,k),b.onAfterShadow(t,b,R,M,$,J,k)}}}else if(Q.visible){const F=S(b,Q,P,L);b.onBeforeShadow(t,b,R,M,$,F,null),t.renderBufferDirect(M,null,$,F,b,null),b.onAfterShadow(t,b,R,M,$,F,null)}}const B=b.children;for(let $=0,Q=B.length;$<Q;$++)E(B[$],R,M,P,L)}function C(b){b.target.removeEventListener("dispose",C);for(const M in c){const P=c[M],L=b.target.uuid;L in P&&(P[L].dispose(),delete P[L])}}}function hA(t,e){function n(){let I=!1;const ae=new Pt;let Z=null;const _e=new Pt(0,0,0,0);return{setMask:function(ue){Z!==ue&&!I&&(t.colorMask(ue,ue,ue,ue),Z=ue)},setLocked:function(ue){I=ue},setClear:function(ue,ne,we,Fe,wt){wt===!0&&(ue*=Fe,ne*=Fe,we*=Fe),ae.set(ue,ne,we,Fe),_e.equals(ae)===!1&&(t.clearColor(ue,ne,we,Fe),_e.copy(ae))},reset:function(){I=!1,Z=null,_e.set(-1,0,0,0)}}}function i(){let I=!1,ae=!1,Z=null,_e=null,ue=null;return{setReversed:function(ne){if(ae!==ne){const we=e.get("EXT_clip_control");ne?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),ae=ne;const Fe=ue;ue=null,this.setClear(Fe)}},getReversed:function(){return ae},setTest:function(ne){ne?le(t.DEPTH_TEST):Re(t.DEPTH_TEST)},setMask:function(ne){Z!==ne&&!I&&(t.depthMask(ne),Z=ne)},setFunc:function(ne){if(ae&&(ne=qS[ne]),_e!==ne){switch(ne){case dd:t.depthFunc(t.NEVER);break;case fd:t.depthFunc(t.ALWAYS);break;case hd:t.depthFunc(t.LESS);break;case ks:t.depthFunc(t.LEQUAL);break;case pd:t.depthFunc(t.EQUAL);break;case md:t.depthFunc(t.GEQUAL);break;case gd:t.depthFunc(t.GREATER);break;case xd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}_e=ne}},setLocked:function(ne){I=ne},setClear:function(ne){ue!==ne&&(ue=ne,ae&&(ne=1-ne),t.clearDepth(ne))},reset:function(){I=!1,Z=null,_e=null,ue=null,ae=!1}}}function r(){let I=!1,ae=null,Z=null,_e=null,ue=null,ne=null,we=null,Fe=null,wt=null;return{setTest:function(rt){I||(rt?le(t.STENCIL_TEST):Re(t.STENCIL_TEST))},setMask:function(rt){ae!==rt&&!I&&(t.stencilMask(rt),ae=rt)},setFunc:function(rt,hi,Kn){(Z!==rt||_e!==hi||ue!==Kn)&&(t.stencilFunc(rt,hi,Kn),Z=rt,_e=hi,ue=Kn)},setOp:function(rt,hi,Kn){(ne!==rt||we!==hi||Fe!==Kn)&&(t.stencilOp(rt,hi,Kn),ne=rt,we=hi,Fe=Kn)},setLocked:function(rt){I=rt},setClear:function(rt){wt!==rt&&(t.clearStencil(rt),wt=rt)},reset:function(){I=!1,ae=null,Z=null,_e=null,ue=null,ne=null,we=null,Fe=null,wt=null}}}const s=new n,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let f={},m={},u={},g=new WeakMap,x=[],T=null,_=!1,d=null,v=null,S=null,E=null,C=null,b=null,R=null,M=new Je(0,0,0),P=0,L=!1,D=null,B=null,$=null,Q=null,F=null;const j=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,k=0;const X=t.getParameter(t.VERSION);X.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=k>=1):X.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=k>=2);let J=null,re={};const he=t.getParameter(t.SCISSOR_BOX),ke=t.getParameter(t.VIEWPORT),We=new Pt().fromArray(he),De=new Pt().fromArray(ke);function Y(I,ae,Z,_e){const ue=new Uint8Array(4),ne=t.createTexture();t.bindTexture(I,ne),t.texParameteri(I,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(I,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let we=0;we<Z;we++)I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY?t.texImage3D(ae,0,t.RGBA,1,1,_e,0,t.RGBA,t.UNSIGNED_BYTE,ue):t.texImage2D(ae+we,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ue);return ne}const fe={};fe[t.TEXTURE_2D]=Y(t.TEXTURE_2D,t.TEXTURE_2D,1),fe[t.TEXTURE_CUBE_MAP]=Y(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[t.TEXTURE_2D_ARRAY]=Y(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),fe[t.TEXTURE_3D]=Y(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(t.DEPTH_TEST),o.setFunc(ks),At(!1),pt(Dp),le(t.CULL_FACE),at(bi);function le(I){f[I]!==!0&&(t.enable(I),f[I]=!0)}function Re(I){f[I]!==!1&&(t.disable(I),f[I]=!1)}function Ie(I,ae){return u[I]!==ae?(t.bindFramebuffer(I,ae),u[I]=ae,I===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=ae),I===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=ae),!0):!1}function Pe(I,ae){let Z=x,_e=!1;if(I){Z=g.get(ae),Z===void 0&&(Z=[],g.set(ae,Z));const ue=I.textures;if(Z.length!==ue.length||Z[0]!==t.COLOR_ATTACHMENT0){for(let ne=0,we=ue.length;ne<we;ne++)Z[ne]=t.COLOR_ATTACHMENT0+ne;Z.length=ue.length,_e=!0}}else Z[0]!==t.BACK&&(Z[0]=t.BACK,_e=!0);_e&&t.drawBuffers(Z)}function ht(I){return T!==I?(t.useProgram(I),T=I,!0):!1}const je={[br]:t.FUNC_ADD,[xS]:t.FUNC_SUBTRACT,[vS]:t.FUNC_REVERSE_SUBTRACT};je[_S]=t.MIN,je[SS]=t.MAX;const et={[yS]:t.ZERO,[MS]:t.ONE,[ES]:t.SRC_COLOR,[cd]:t.SRC_ALPHA,[RS]:t.SRC_ALPHA_SATURATE,[bS]:t.DST_COLOR,[AS]:t.DST_ALPHA,[TS]:t.ONE_MINUS_SRC_COLOR,[ud]:t.ONE_MINUS_SRC_ALPHA,[CS]:t.ONE_MINUS_DST_COLOR,[wS]:t.ONE_MINUS_DST_ALPHA,[PS]:t.CONSTANT_COLOR,[DS]:t.ONE_MINUS_CONSTANT_COLOR,[LS]:t.CONSTANT_ALPHA,[IS]:t.ONE_MINUS_CONSTANT_ALPHA};function at(I,ae,Z,_e,ue,ne,we,Fe,wt,rt){if(I===bi){_===!0&&(Re(t.BLEND),_=!1);return}if(_===!1&&(le(t.BLEND),_=!0),I!==gS){if(I!==d||rt!==L){if((v!==br||C!==br)&&(t.blendEquation(t.FUNC_ADD),v=br,C=br),rt)switch(I){case Cs:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Lp:t.blendFunc(t.ONE,t.ONE);break;case Ip:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Np:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Ke("WebGLState: Invalid blending: ",I);break}else switch(I){case Cs:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Lp:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Ip:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Np:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",I);break}S=null,E=null,b=null,R=null,M.set(0,0,0),P=0,d=I,L=rt}return}ue=ue||ae,ne=ne||Z,we=we||_e,(ae!==v||ue!==C)&&(t.blendEquationSeparate(je[ae],je[ue]),v=ae,C=ue),(Z!==S||_e!==E||ne!==b||we!==R)&&(t.blendFuncSeparate(et[Z],et[_e],et[ne],et[we]),S=Z,E=_e,b=ne,R=we),(Fe.equals(M)===!1||wt!==P)&&(t.blendColor(Fe.r,Fe.g,Fe.b,wt),M.copy(Fe),P=wt),d=I,L=!1}function He(I,ae){I.side===yi?Re(t.CULL_FACE):le(t.CULL_FACE);let Z=I.side===hn;ae&&(Z=!Z),At(Z),I.blending===Cs&&I.transparent===!1?at(bi):at(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),s.setMask(I.colorWrite);const _e=I.stencilWrite;a.setTest(_e),_e&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),N(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?le(t.SAMPLE_ALPHA_TO_COVERAGE):Re(t.SAMPLE_ALPHA_TO_COVERAGE)}function At(I){D!==I&&(I?t.frontFace(t.CW):t.frontFace(t.CCW),D=I)}function pt(I){I!==hS?(le(t.CULL_FACE),I!==B&&(I===Dp?t.cullFace(t.BACK):I===pS?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Re(t.CULL_FACE),B=I}function Jt(I){I!==$&&(z&&t.lineWidth(I),$=I)}function N(I,ae,Z){I?(le(t.POLYGON_OFFSET_FILL),(Q!==ae||F!==Z)&&(Q=ae,F=Z,o.getReversed()&&(ae=-ae),t.polygonOffset(ae,Z))):Re(t.POLYGON_OFFSET_FILL)}function _t(I){I?le(t.SCISSOR_TEST):Re(t.SCISSOR_TEST)}function Ve(I){I===void 0&&(I=t.TEXTURE0+j-1),J!==I&&(t.activeTexture(I),J=I)}function tt(I,ae,Z){Z===void 0&&(J===null?Z=t.TEXTURE0+j-1:Z=J);let _e=re[Z];_e===void 0&&(_e={type:void 0,texture:void 0},re[Z]=_e),(_e.type!==I||_e.texture!==ae)&&(J!==Z&&(t.activeTexture(Z),J=Z),t.bindTexture(I,ae||fe[I]),_e.type=I,_e.texture=ae)}function pe(){const I=re[J];I!==void 0&&I.type!==void 0&&(t.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function xt(){try{t.compressedTexImage2D(...arguments)}catch(I){Ke("WebGLState:",I)}}function w(){try{t.compressedTexImage3D(...arguments)}catch(I){Ke("WebGLState:",I)}}function y(){try{t.texSubImage2D(...arguments)}catch(I){Ke("WebGLState:",I)}}function U(){try{t.texSubImage3D(...arguments)}catch(I){Ke("WebGLState:",I)}}function K(){try{t.compressedTexSubImage2D(...arguments)}catch(I){Ke("WebGLState:",I)}}function te(){try{t.compressedTexSubImage3D(...arguments)}catch(I){Ke("WebGLState:",I)}}function se(){try{t.texStorage2D(...arguments)}catch(I){Ke("WebGLState:",I)}}function de(){try{t.texStorage3D(...arguments)}catch(I){Ke("WebGLState:",I)}}function q(){try{t.texImage2D(...arguments)}catch(I){Ke("WebGLState:",I)}}function ee(){try{t.texImage3D(...arguments)}catch(I){Ke("WebGLState:",I)}}function ve(I){return m[I]!==void 0?m[I]:t.getParameter(I)}function Me(I,ae){m[I]!==ae&&(t.pixelStorei(I,ae),m[I]=ae)}function ce(I){We.equals(I)===!1&&(t.scissor(I.x,I.y,I.z,I.w),We.copy(I))}function oe(I){De.equals(I)===!1&&(t.viewport(I.x,I.y,I.z,I.w),De.copy(I))}function Ne(I,ae){let Z=c.get(ae);Z===void 0&&(Z=new WeakMap,c.set(ae,Z));let _e=Z.get(I);_e===void 0&&(_e=t.getUniformBlockIndex(ae,I.name),Z.set(I,_e))}function ze(I,ae){const _e=c.get(ae).get(I);l.get(ae)!==_e&&(t.uniformBlockBinding(ae,_e,I.__bindingPointIndex),l.set(ae,_e))}function Qe(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),f={},m={},J=null,re={},u={},g=new WeakMap,x=[],T=null,_=!1,d=null,v=null,S=null,E=null,C=null,b=null,R=null,M=new Je(0,0,0),P=0,L=!1,D=null,B=null,$=null,Q=null,F=null,We.set(0,0,t.canvas.width,t.canvas.height),De.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:le,disable:Re,bindFramebuffer:Ie,drawBuffers:Pe,useProgram:ht,setBlending:at,setMaterial:He,setFlipSided:At,setCullFace:pt,setLineWidth:Jt,setPolygonOffset:N,setScissorTest:_t,activeTexture:Ve,bindTexture:tt,unbindTexture:pe,compressedTexImage2D:xt,compressedTexImage3D:w,texImage2D:q,texImage3D:ee,pixelStorei:Me,getParameter:ve,updateUBOMapping:Ne,uniformBlockBinding:ze,texStorage2D:se,texStorage3D:de,texSubImage2D:y,texSubImage3D:U,compressedTexSubImage2D:K,compressedTexSubImage3D:te,scissor:ce,viewport:oe,reset:Qe}}function pA(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,f=new WeakMap,m=new Set;let u;const g=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(w,y){return x?new OffscreenCanvas(w,y):kl("canvas")}function _(w,y,U){let K=1;const te=xt(w);if((te.width>U||te.height>U)&&(K=U/Math.max(te.width,te.height)),K<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const se=Math.floor(K*te.width),de=Math.floor(K*te.height);u===void 0&&(u=T(se,de));const q=y?T(se,de):u;return q.width=se,q.height=de,q.getContext("2d").drawImage(w,0,0,se,de),Le("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+se+"x"+de+")."),q}else return"data"in w&&Le("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),w;return w}function d(w){return w.generateMipmaps}function v(w){t.generateMipmap(w)}function S(w){return w.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?t.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function E(w,y,U,K,te,se=!1){if(w!==null){if(t[w]!==void 0)return t[w];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let de;K&&(de=e.get("EXT_texture_norm16"),de||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=y;if(y===t.RED&&(U===t.FLOAT&&(q=t.R32F),U===t.HALF_FLOAT&&(q=t.R16F),U===t.UNSIGNED_BYTE&&(q=t.R8),U===t.UNSIGNED_SHORT&&de&&(q=de.R16_EXT),U===t.SHORT&&de&&(q=de.R16_SNORM_EXT)),y===t.RED_INTEGER&&(U===t.UNSIGNED_BYTE&&(q=t.R8UI),U===t.UNSIGNED_SHORT&&(q=t.R16UI),U===t.UNSIGNED_INT&&(q=t.R32UI),U===t.BYTE&&(q=t.R8I),U===t.SHORT&&(q=t.R16I),U===t.INT&&(q=t.R32I)),y===t.RG&&(U===t.FLOAT&&(q=t.RG32F),U===t.HALF_FLOAT&&(q=t.RG16F),U===t.UNSIGNED_BYTE&&(q=t.RG8),U===t.UNSIGNED_SHORT&&de&&(q=de.RG16_EXT),U===t.SHORT&&de&&(q=de.RG16_SNORM_EXT)),y===t.RG_INTEGER&&(U===t.UNSIGNED_BYTE&&(q=t.RG8UI),U===t.UNSIGNED_SHORT&&(q=t.RG16UI),U===t.UNSIGNED_INT&&(q=t.RG32UI),U===t.BYTE&&(q=t.RG8I),U===t.SHORT&&(q=t.RG16I),U===t.INT&&(q=t.RG32I)),y===t.RGB_INTEGER&&(U===t.UNSIGNED_BYTE&&(q=t.RGB8UI),U===t.UNSIGNED_SHORT&&(q=t.RGB16UI),U===t.UNSIGNED_INT&&(q=t.RGB32UI),U===t.BYTE&&(q=t.RGB8I),U===t.SHORT&&(q=t.RGB16I),U===t.INT&&(q=t.RGB32I)),y===t.RGBA_INTEGER&&(U===t.UNSIGNED_BYTE&&(q=t.RGBA8UI),U===t.UNSIGNED_SHORT&&(q=t.RGBA16UI),U===t.UNSIGNED_INT&&(q=t.RGBA32UI),U===t.BYTE&&(q=t.RGBA8I),U===t.SHORT&&(q=t.RGBA16I),U===t.INT&&(q=t.RGBA32I)),y===t.RGB&&(U===t.UNSIGNED_SHORT&&de&&(q=de.RGB16_EXT),U===t.SHORT&&de&&(q=de.RGB16_SNORM_EXT),U===t.UNSIGNED_INT_5_9_9_9_REV&&(q=t.RGB9_E5),U===t.UNSIGNED_INT_10F_11F_11F_REV&&(q=t.R11F_G11F_B10F)),y===t.RGBA){const ee=se?Fl:$e.getTransfer(te);U===t.FLOAT&&(q=t.RGBA32F),U===t.HALF_FLOAT&&(q=t.RGBA16F),U===t.UNSIGNED_BYTE&&(q=ee===nt?t.SRGB8_ALPHA8:t.RGBA8),U===t.UNSIGNED_SHORT&&de&&(q=de.RGBA16_EXT),U===t.SHORT&&de&&(q=de.RGBA16_SNORM_EXT),U===t.UNSIGNED_SHORT_4_4_4_4&&(q=t.RGBA4),U===t.UNSIGNED_SHORT_5_5_5_1&&(q=t.RGB5_A1)}return(q===t.R16F||q===t.R32F||q===t.RG16F||q===t.RG32F||q===t.RGBA16F||q===t.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function C(w,y){let U;return w?y===null||y===ui||y===Go?U=t.DEPTH24_STENCIL8:y===ri?U=t.DEPTH32F_STENCIL8:y===Vo&&(U=t.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ui||y===Go?U=t.DEPTH_COMPONENT24:y===ri?U=t.DEPTH_COMPONENT32F:y===Vo&&(U=t.DEPTH_COMPONENT16),U}function b(w,y){return d(w)===!0||w.isFramebufferTexture&&w.minFilter!==Vt&&w.minFilter!==Zt?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function R(w){const y=w.target;y.removeEventListener("dispose",R),P(y),y.isVideoTexture&&f.delete(y),y.isHTMLTexture&&m.delete(y)}function M(w){const y=w.target;y.removeEventListener("dispose",M),D(y)}function P(w){const y=i.get(w);if(y.__webglInit===void 0)return;const U=w.source,K=g.get(U);if(K){const te=K[y.__cacheKey];te.usedTimes--,te.usedTimes===0&&L(w),Object.keys(K).length===0&&g.delete(U)}i.remove(w)}function L(w){const y=i.get(w);t.deleteTexture(y.__webglTexture);const U=w.source,K=g.get(U);delete K[y.__cacheKey],o.memory.textures--}function D(w){const y=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let te=0;te<y.__webglFramebuffer[K].length;te++)t.deleteFramebuffer(y.__webglFramebuffer[K][te]);else t.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&t.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)t.deleteFramebuffer(y.__webglFramebuffer[K]);else t.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&t.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&t.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&t.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&t.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const U=w.textures;for(let K=0,te=U.length;K<te;K++){const se=i.get(U[K]);se.__webglTexture&&(t.deleteTexture(se.__webglTexture),o.memory.textures--),i.remove(U[K])}i.remove(w)}let B=0;function $(){B=0}function Q(){return B}function F(w){B=w}function j(){const w=B;return w>=r.maxTextures&&Le("WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),B+=1,w}function z(w){const y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function k(w,y){const U=i.get(w);if(w.isVideoTexture&&tt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&U.__version!==w.version){const K=w.image;if(K===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(U,w,y);return}}else w.isExternalTexture&&(U.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,U.__webglTexture,t.TEXTURE0+y)}function X(w,y){const U=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version){Re(U,w,y);return}else w.isExternalTexture&&(U.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,U.__webglTexture,t.TEXTURE0+y)}function J(w,y){const U=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version){Re(U,w,y);return}n.bindTexture(t.TEXTURE_3D,U.__webglTexture,t.TEXTURE0+y)}function re(w,y){const U=i.get(w);if(w.isCubeDepthTexture!==!0&&w.version>0&&U.__version!==w.version){Ie(U,w,y);return}n.bindTexture(t.TEXTURE_CUBE_MAP,U.__webglTexture,t.TEXTURE0+y)}const he={[vd]:t.REPEAT,[Ti]:t.CLAMP_TO_EDGE,[_d]:t.MIRRORED_REPEAT},ke={[Vt]:t.NEAREST,[FS]:t.NEAREST_MIPMAP_NEAREST,[_a]:t.NEAREST_MIPMAP_LINEAR,[Zt]:t.LINEAR,[zc]:t.LINEAR_MIPMAP_NEAREST,[Lr]:t.LINEAR_MIPMAP_LINEAR},We={[zS]:t.NEVER,[WS]:t.ALWAYS,[BS]:t.LESS,[sh]:t.LEQUAL,[HS]:t.EQUAL,[oh]:t.GEQUAL,[VS]:t.GREATER,[GS]:t.NOTEQUAL};function De(w,y){if(y.type===ri&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Zt||y.magFilter===zc||y.magFilter===_a||y.magFilter===Lr||y.minFilter===Zt||y.minFilter===zc||y.minFilter===_a||y.minFilter===Lr)&&Le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(w,t.TEXTURE_WRAP_S,he[y.wrapS]),t.texParameteri(w,t.TEXTURE_WRAP_T,he[y.wrapT]),(w===t.TEXTURE_3D||w===t.TEXTURE_2D_ARRAY)&&t.texParameteri(w,t.TEXTURE_WRAP_R,he[y.wrapR]),t.texParameteri(w,t.TEXTURE_MAG_FILTER,ke[y.magFilter]),t.texParameteri(w,t.TEXTURE_MIN_FILTER,ke[y.minFilter]),y.compareFunction&&(t.texParameteri(w,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(w,t.TEXTURE_COMPARE_FUNC,We[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Vt||y.minFilter!==_a&&y.minFilter!==Lr||y.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const U=e.get("EXT_texture_filter_anisotropic");t.texParameterf(w,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Y(w,y){let U=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",R));const K=y.source;let te=g.get(K);te===void 0&&(te={},g.set(K,te));const se=z(y);if(se!==w.__cacheKey){te[se]===void 0&&(te[se]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,U=!0),te[se].usedTimes++;const de=te[w.__cacheKey];de!==void 0&&(te[w.__cacheKey].usedTimes--,de.usedTimes===0&&L(y)),w.__cacheKey=se,w.__webglTexture=te[se].texture}return U}function fe(w,y,U){return Math.floor(Math.floor(w/U)/y)}function le(w,y,U,K){const se=w.updateRanges;if(se.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,y.width,y.height,U,K,y.data);else{se.sort((Me,ce)=>Me.start-ce.start);let de=0;for(let Me=1;Me<se.length;Me++){const ce=se[de],oe=se[Me],Ne=ce.start+ce.count,ze=fe(oe.start,y.width,4),Qe=fe(ce.start,y.width,4);oe.start<=Ne+1&&ze===Qe&&fe(oe.start+oe.count-1,y.width,4)===ze?ce.count=Math.max(ce.count,oe.start+oe.count-ce.start):(++de,se[de]=oe)}se.length=de+1;const q=n.getParameter(t.UNPACK_ROW_LENGTH),ee=n.getParameter(t.UNPACK_SKIP_PIXELS),ve=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,y.width);for(let Me=0,ce=se.length;Me<ce;Me++){const oe=se[Me],Ne=Math.floor(oe.start/4),ze=Math.ceil(oe.count/4),Qe=Ne%y.width,I=Math.floor(Ne/y.width),ae=ze,Z=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Qe),n.pixelStorei(t.UNPACK_SKIP_ROWS,I),n.texSubImage2D(t.TEXTURE_2D,0,Qe,I,ae,Z,U,K,y.data)}w.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,q),n.pixelStorei(t.UNPACK_SKIP_PIXELS,ee),n.pixelStorei(t.UNPACK_SKIP_ROWS,ve)}}function Re(w,y,U){let K=t.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(K=t.TEXTURE_2D_ARRAY),y.isData3DTexture&&(K=t.TEXTURE_3D);const te=Y(w,y),se=y.source;n.bindTexture(K,w.__webglTexture,t.TEXTURE0+U);const de=i.get(se);if(se.version!==de.__version||te===!0){if(n.activeTexture(t.TEXTURE0+U),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const Z=$e.getPrimaries($e.workingColorSpace),_e=y.colorSpace===Qi?null:$e.getPrimaries(y.colorSpace),ue=y.colorSpace===Qi||Z===_e?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue)}n.pixelStorei(t.UNPACK_ALIGNMENT,y.unpackAlignment);let ee=_(y.image,!1,r.maxTextureSize);ee=pe(y,ee);const ve=s.convert(y.format,y.colorSpace),Me=s.convert(y.type);let ce=E(y.internalFormat,ve,Me,y.normalized,y.colorSpace,y.isVideoTexture);De(K,y);let oe;const Ne=y.mipmaps,ze=y.isVideoTexture!==!0,Qe=de.__version===void 0||te===!0,I=se.dataReady,ae=b(y,ee);if(y.isDepthTexture)ce=C(y.format===Ir,y.type),Qe&&(ze?n.texStorage2D(t.TEXTURE_2D,1,ce,ee.width,ee.height):n.texImage2D(t.TEXTURE_2D,0,ce,ee.width,ee.height,0,ve,Me,null));else if(y.isDataTexture)if(Ne.length>0){ze&&Qe&&n.texStorage2D(t.TEXTURE_2D,ae,ce,Ne[0].width,Ne[0].height);for(let Z=0,_e=Ne.length;Z<_e;Z++)oe=Ne[Z],ze?I&&n.texSubImage2D(t.TEXTURE_2D,Z,0,0,oe.width,oe.height,ve,Me,oe.data):n.texImage2D(t.TEXTURE_2D,Z,ce,oe.width,oe.height,0,ve,Me,oe.data);y.generateMipmaps=!1}else ze?(Qe&&n.texStorage2D(t.TEXTURE_2D,ae,ce,ee.width,ee.height),I&&le(y,ee,ve,Me)):n.texImage2D(t.TEXTURE_2D,0,ce,ee.width,ee.height,0,ve,Me,ee.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ze&&Qe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ae,ce,Ne[0].width,Ne[0].height,ee.depth);for(let Z=0,_e=Ne.length;Z<_e;Z++)if(oe=Ne[Z],y.format!==jn)if(ve!==null)if(ze){if(I)if(y.layerUpdates.size>0){const ue=am(oe.width,oe.height,y.format,y.type);for(const ne of y.layerUpdates){const we=oe.data.subarray(ne*ue/oe.data.BYTES_PER_ELEMENT,(ne+1)*ue/oe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Z,0,0,ne,oe.width,oe.height,1,ve,we)}y.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Z,0,0,0,oe.width,oe.height,ee.depth,ve,oe.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,Z,ce,oe.width,oe.height,ee.depth,0,oe.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?I&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,Z,0,0,0,oe.width,oe.height,ee.depth,ve,Me,oe.data):n.texImage3D(t.TEXTURE_2D_ARRAY,Z,ce,oe.width,oe.height,ee.depth,0,ve,Me,oe.data)}else{ze&&Qe&&n.texStorage2D(t.TEXTURE_2D,ae,ce,Ne[0].width,Ne[0].height);for(let Z=0,_e=Ne.length;Z<_e;Z++)oe=Ne[Z],y.format!==jn?ve!==null?ze?I&&n.compressedTexSubImage2D(t.TEXTURE_2D,Z,0,0,oe.width,oe.height,ve,oe.data):n.compressedTexImage2D(t.TEXTURE_2D,Z,ce,oe.width,oe.height,0,oe.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?I&&n.texSubImage2D(t.TEXTURE_2D,Z,0,0,oe.width,oe.height,ve,Me,oe.data):n.texImage2D(t.TEXTURE_2D,Z,ce,oe.width,oe.height,0,ve,Me,oe.data)}else if(y.isDataArrayTexture)if(ze){if(Qe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ae,ce,ee.width,ee.height,ee.depth),I)if(y.layerUpdates.size>0){const Z=am(ee.width,ee.height,y.format,y.type);for(const _e of y.layerUpdates){const ue=ee.data.subarray(_e*Z/ee.data.BYTES_PER_ELEMENT,(_e+1)*Z/ee.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,_e,ee.width,ee.height,1,ve,Me,ue)}y.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ve,Me,ee.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,ce,ee.width,ee.height,ee.depth,0,ve,Me,ee.data);else if(y.isData3DTexture)ze?(Qe&&n.texStorage3D(t.TEXTURE_3D,ae,ce,ee.width,ee.height,ee.depth),I&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ve,Me,ee.data)):n.texImage3D(t.TEXTURE_3D,0,ce,ee.width,ee.height,ee.depth,0,ve,Me,ee.data);else if(y.isFramebufferTexture){if(Qe)if(ze)n.texStorage2D(t.TEXTURE_2D,ae,ce,ee.width,ee.height);else{let Z=ee.width,_e=ee.height;for(let ue=0;ue<ae;ue++)n.texImage2D(t.TEXTURE_2D,ue,ce,Z,_e,0,ve,Me,null),Z>>=1,_e>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in t){const Z=t.canvas;if(Z.hasAttribute("layoutsubtree")||Z.setAttribute("layoutsubtree","true"),ee.parentNode!==Z){Z.appendChild(ee),m.add(y),Z.onpaint=Fe=>{const wt=Fe.changedElements;for(const rt of m)wt.includes(rt.image)&&(rt.needsUpdate=!0)},Z.requestPaint();return}const _e=0,ue=t.RGBA,ne=t.RGBA,we=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,_e,ue,ne,we,ee),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(Ne.length>0){if(ze&&Qe){const Z=xt(Ne[0]);n.texStorage2D(t.TEXTURE_2D,ae,ce,Z.width,Z.height)}for(let Z=0,_e=Ne.length;Z<_e;Z++)oe=Ne[Z],ze?I&&n.texSubImage2D(t.TEXTURE_2D,Z,0,0,ve,Me,oe):n.texImage2D(t.TEXTURE_2D,Z,ce,ve,Me,oe);y.generateMipmaps=!1}else if(ze){if(Qe){const Z=xt(ee);n.texStorage2D(t.TEXTURE_2D,ae,ce,Z.width,Z.height)}I&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ve,Me,ee)}else n.texImage2D(t.TEXTURE_2D,0,ce,ve,Me,ee);d(y)&&v(K),de.__version=se.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function Ie(w,y,U){if(y.image.length!==6)return;const K=Y(w,y),te=y.source;n.bindTexture(t.TEXTURE_CUBE_MAP,w.__webglTexture,t.TEXTURE0+U);const se=i.get(te);if(te.version!==se.__version||K===!0){n.activeTexture(t.TEXTURE0+U);const de=$e.getPrimaries($e.workingColorSpace),q=y.colorSpace===Qi?null:$e.getPrimaries(y.colorSpace),ee=y.colorSpace===Qi||de===q?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const ve=y.isCompressedTexture||y.image[0].isCompressedTexture,Me=y.image[0]&&y.image[0].isDataTexture,ce=[];for(let ne=0;ne<6;ne++)!ve&&!Me?ce[ne]=_(y.image[ne],!0,r.maxCubemapSize):ce[ne]=Me?y.image[ne].image:y.image[ne],ce[ne]=pe(y,ce[ne]);const oe=ce[0],Ne=s.convert(y.format,y.colorSpace),ze=s.convert(y.type),Qe=E(y.internalFormat,Ne,ze,y.normalized,y.colorSpace),I=y.isVideoTexture!==!0,ae=se.__version===void 0||K===!0,Z=te.dataReady;let _e=b(y,oe);De(t.TEXTURE_CUBE_MAP,y);let ue;if(ve){I&&ae&&n.texStorage2D(t.TEXTURE_CUBE_MAP,_e,Qe,oe.width,oe.height);for(let ne=0;ne<6;ne++){ue=ce[ne].mipmaps;for(let we=0;we<ue.length;we++){const Fe=ue[we];y.format!==jn?Ne!==null?I?Z&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we,0,0,Fe.width,Fe.height,Ne,Fe.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we,Qe,Fe.width,Fe.height,0,Fe.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?Z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we,0,0,Fe.width,Fe.height,Ne,ze,Fe.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we,Qe,Fe.width,Fe.height,0,Ne,ze,Fe.data)}}}else{if(ue=y.mipmaps,I&&ae){ue.length>0&&_e++;const ne=xt(ce[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,_e,Qe,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(Me){I?Z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ce[ne].width,ce[ne].height,Ne,ze,ce[ne].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Qe,ce[ne].width,ce[ne].height,0,Ne,ze,ce[ne].data);for(let we=0;we<ue.length;we++){const wt=ue[we].image[ne].image;I?Z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we+1,0,0,wt.width,wt.height,Ne,ze,wt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we+1,Qe,wt.width,wt.height,0,Ne,ze,wt.data)}}else{I?Z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ne,ze,ce[ne]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Qe,Ne,ze,ce[ne]);for(let we=0;we<ue.length;we++){const Fe=ue[we];I?Z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we+1,0,0,Ne,ze,Fe.image[ne]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we+1,Qe,Ne,ze,Fe.image[ne])}}}d(y)&&v(t.TEXTURE_CUBE_MAP),se.__version=te.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function Pe(w,y,U,K,te,se){const de=s.convert(U.format,U.colorSpace),q=s.convert(U.type),ee=E(U.internalFormat,de,q,U.normalized,U.colorSpace),ve=i.get(y),Me=i.get(U);if(Me.__renderTarget=y,!ve.__hasExternalTextures){const ce=Math.max(1,y.width>>se),oe=Math.max(1,y.height>>se);te===t.TEXTURE_3D||te===t.TEXTURE_2D_ARRAY?n.texImage3D(te,se,ee,ce,oe,y.depth,0,de,q,null):n.texImage2D(te,se,ee,ce,oe,0,de,q,null)}n.bindFramebuffer(t.FRAMEBUFFER,w),Ve(y)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,K,te,Me.__webglTexture,0,_t(y)):(te===t.TEXTURE_2D||te>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,K,te,Me.__webglTexture,se),n.bindFramebuffer(t.FRAMEBUFFER,null)}function ht(w,y,U){if(t.bindRenderbuffer(t.RENDERBUFFER,w),y.depthBuffer){const K=y.depthTexture,te=K&&K.isDepthTexture?K.type:null,se=C(y.stencilBuffer,te),de=y.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;Ve(y)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_t(y),se,y.width,y.height):U?t.renderbufferStorageMultisample(t.RENDERBUFFER,_t(y),se,y.width,y.height):t.renderbufferStorage(t.RENDERBUFFER,se,y.width,y.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,de,t.RENDERBUFFER,w)}else{const K=y.textures;for(let te=0;te<K.length;te++){const se=K[te],de=s.convert(se.format,se.colorSpace),q=s.convert(se.type),ee=E(se.internalFormat,de,q,se.normalized,se.colorSpace);Ve(y)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_t(y),ee,y.width,y.height):U?t.renderbufferStorageMultisample(t.RENDERBUFFER,_t(y),ee,y.width,y.height):t.renderbufferStorage(t.RENDERBUFFER,ee,y.width,y.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function je(w,y,U){const K=y.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=i.get(y.depthTexture);if(te.__renderTarget=y,(!te.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),K){if(te.__webglInit===void 0&&(te.__webglInit=!0,y.depthTexture.addEventListener("dispose",R)),te.__webglTexture===void 0){te.__webglTexture=t.createTexture(),n.bindTexture(t.TEXTURE_CUBE_MAP,te.__webglTexture),De(t.TEXTURE_CUBE_MAP,y.depthTexture);const ve=s.convert(y.depthTexture.format),Me=s.convert(y.depthTexture.type);let ce;y.depthTexture.format===Ui?ce=t.DEPTH_COMPONENT24:y.depthTexture.format===Ir&&(ce=t.DEPTH24_STENCIL8);for(let oe=0;oe<6;oe++)t.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ce,y.width,y.height,0,ve,Me,null)}}else k(y.depthTexture,0);const se=te.__webglTexture,de=_t(y),q=K?t.TEXTURE_CUBE_MAP_POSITIVE_X+U:t.TEXTURE_2D,ee=y.depthTexture.format===Ir?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(y.depthTexture.format===Ui)Ve(y)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ee,q,se,0,de):t.framebufferTexture2D(t.FRAMEBUFFER,ee,q,se,0);else if(y.depthTexture.format===Ir)Ve(y)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ee,q,se,0,de):t.framebufferTexture2D(t.FRAMEBUFFER,ee,q,se,0);else throw new Error("Unknown depthTexture format")}function et(w){const y=i.get(w),U=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){const K=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),K){const te=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,K.removeEventListener("dispose",te)};K.addEventListener("dispose",te),y.__depthDisposeCallback=te}y.__boundDepthTexture=K}if(w.depthTexture&&!y.__autoAllocateDepthBuffer)if(U)for(let K=0;K<6;K++)je(y.__webglFramebuffer[K],w,K);else{const K=w.texture.mipmaps;K&&K.length>0?je(y.__webglFramebuffer[0],w,0):je(y.__webglFramebuffer,w,0)}else if(U){y.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer[K]),y.__webglDepthbuffer[K]===void 0)y.__webglDepthbuffer[K]=t.createRenderbuffer(),ht(y.__webglDepthbuffer[K],w,!1);else{const te=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,se=y.__webglDepthbuffer[K];t.bindRenderbuffer(t.RENDERBUFFER,se),t.framebufferRenderbuffer(t.FRAMEBUFFER,te,t.RENDERBUFFER,se)}}else{const K=w.texture.mipmaps;if(K&&K.length>0?n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=t.createRenderbuffer(),ht(y.__webglDepthbuffer,w,!1);else{const te=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,se=y.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,se),t.framebufferRenderbuffer(t.FRAMEBUFFER,te,t.RENDERBUFFER,se)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function at(w,y,U){const K=i.get(w);y!==void 0&&Pe(K.__webglFramebuffer,w,w.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),U!==void 0&&et(w)}function He(w){const y=w.texture,U=i.get(w),K=i.get(y);w.addEventListener("dispose",M);const te=w.textures,se=w.isWebGLCubeRenderTarget===!0,de=te.length>1;if(de||(K.__webglTexture===void 0&&(K.__webglTexture=t.createTexture()),K.__version=y.version,o.memory.textures++),se){U.__webglFramebuffer=[];for(let q=0;q<6;q++)if(y.mipmaps&&y.mipmaps.length>0){U.__webglFramebuffer[q]=[];for(let ee=0;ee<y.mipmaps.length;ee++)U.__webglFramebuffer[q][ee]=t.createFramebuffer()}else U.__webglFramebuffer[q]=t.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){U.__webglFramebuffer=[];for(let q=0;q<y.mipmaps.length;q++)U.__webglFramebuffer[q]=t.createFramebuffer()}else U.__webglFramebuffer=t.createFramebuffer();if(de)for(let q=0,ee=te.length;q<ee;q++){const ve=i.get(te[q]);ve.__webglTexture===void 0&&(ve.__webglTexture=t.createTexture(),o.memory.textures++)}if(w.samples>0&&Ve(w)===!1){U.__webglMultisampledFramebuffer=t.createFramebuffer(),U.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let q=0;q<te.length;q++){const ee=te[q];U.__webglColorRenderbuffer[q]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,U.__webglColorRenderbuffer[q]);const ve=s.convert(ee.format,ee.colorSpace),Me=s.convert(ee.type),ce=E(ee.internalFormat,ve,Me,ee.normalized,ee.colorSpace,w.isXRRenderTarget===!0),oe=_t(w);t.renderbufferStorageMultisample(t.RENDERBUFFER,oe,ce,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+q,t.RENDERBUFFER,U.__webglColorRenderbuffer[q])}t.bindRenderbuffer(t.RENDERBUFFER,null),w.depthBuffer&&(U.__webglDepthRenderbuffer=t.createRenderbuffer(),ht(U.__webglDepthRenderbuffer,w,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(se){n.bindTexture(t.TEXTURE_CUBE_MAP,K.__webglTexture),De(t.TEXTURE_CUBE_MAP,y);for(let q=0;q<6;q++)if(y.mipmaps&&y.mipmaps.length>0)for(let ee=0;ee<y.mipmaps.length;ee++)Pe(U.__webglFramebuffer[q][ee],w,y,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+q,ee);else Pe(U.__webglFramebuffer[q],w,y,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);d(y)&&v(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(de){for(let q=0,ee=te.length;q<ee;q++){const ve=te[q],Me=i.get(ve);let ce=t.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ce=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ce,Me.__webglTexture),De(ce,ve),Pe(U.__webglFramebuffer,w,ve,t.COLOR_ATTACHMENT0+q,ce,0),d(ve)&&v(ce)}n.unbindTexture()}else{let q=t.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(q=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(q,K.__webglTexture),De(q,y),y.mipmaps&&y.mipmaps.length>0)for(let ee=0;ee<y.mipmaps.length;ee++)Pe(U.__webglFramebuffer[ee],w,y,t.COLOR_ATTACHMENT0,q,ee);else Pe(U.__webglFramebuffer,w,y,t.COLOR_ATTACHMENT0,q,0);d(y)&&v(q),n.unbindTexture()}w.depthBuffer&&et(w)}function At(w){const y=w.textures;for(let U=0,K=y.length;U<K;U++){const te=y[U];if(d(te)){const se=S(w),de=i.get(te).__webglTexture;n.bindTexture(se,de),v(se),n.unbindTexture()}}}const pt=[],Jt=[];function N(w){if(w.samples>0){if(Ve(w)===!1){const y=w.textures,U=w.width,K=w.height;let te=t.COLOR_BUFFER_BIT;const se=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,de=i.get(w),q=y.length>1;if(q)for(let ve=0;ve<y.length;ve++)n.bindFramebuffer(t.FRAMEBUFFER,de.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,de.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer);const ee=w.texture.mipmaps;ee&&ee.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ve=0;ve<y.length;ve++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(te|=t.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(te|=t.STENCIL_BUFFER_BIT)),q){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,de.__webglColorRenderbuffer[ve]);const Me=i.get(y[ve]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Me,0)}t.blitFramebuffer(0,0,U,K,0,0,U,K,te,t.NEAREST),l===!0&&(pt.length=0,Jt.length=0,pt.push(t.COLOR_ATTACHMENT0+ve),w.depthBuffer&&w.resolveDepthBuffer===!1&&(pt.push(se),Jt.push(se),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Jt)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,pt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),q)for(let ve=0;ve<y.length;ve++){n.bindFramebuffer(t.FRAMEBUFFER,de.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.RENDERBUFFER,de.__webglColorRenderbuffer[ve]);const Me=i.get(y[ve]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,de.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.TEXTURE_2D,Me,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const y=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[y])}}}function _t(w){return Math.min(r.maxSamples,w.samples)}function Ve(w){const y=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function tt(w){const y=o.render.frame;f.get(w)!==y&&(f.set(w,y),w.update())}function pe(w,y){const U=w.colorSpace,K=w.format,te=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||U!==Ul&&U!==Qi&&($e.getTransfer(U)===nt?(K!==jn||te!==Pn)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",U)),y}function xt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=$,this.getTextureUnits=Q,this.setTextureUnits=F,this.setTexture2D=k,this.setTexture2DArray=X,this.setTexture3D=J,this.setTextureCube=re,this.rebindTextures=at,this.setupRenderTarget=He,this.updateRenderTargetMipmap=At,this.updateMultisampleRenderTarget=N,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=Ve,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function mA(t,e){function n(i,r=Qi){let s;const o=$e.getTransfer(r);if(i===Pn)return t.UNSIGNED_BYTE;if(i===eh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===th)return t.UNSIGNED_SHORT_5_5_5_1;if(i===ix)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===rx)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===tx)return t.BYTE;if(i===nx)return t.SHORT;if(i===Vo)return t.UNSIGNED_SHORT;if(i===Jf)return t.INT;if(i===ui)return t.UNSIGNED_INT;if(i===ri)return t.FLOAT;if(i===Ni)return t.HALF_FLOAT;if(i===sx)return t.ALPHA;if(i===ox)return t.RGB;if(i===jn)return t.RGBA;if(i===Ui)return t.DEPTH_COMPONENT;if(i===Ir)return t.DEPTH_STENCIL;if(i===ax)return t.RED;if(i===nh)return t.RED_INTEGER;if(i===Vr)return t.RG;if(i===ih)return t.RG_INTEGER;if(i===rh)return t.RGBA_INTEGER;if(i===rl||i===sl||i===ol||i===al)if(o===nt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===rl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===sl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ol)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===al)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===rl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===sl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ol)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===al)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sd||i===yd||i===Md||i===Ed)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Sd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Md)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ed)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Td||i===Ad||i===wd||i===bd||i===Cd||i===Il||i===Rd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Td||i===Ad)return o===nt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===wd)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===bd)return s.COMPRESSED_R11_EAC;if(i===Cd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Il)return s.COMPRESSED_RG11_EAC;if(i===Rd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Pd||i===Dd||i===Ld||i===Id||i===Nd||i===Ud||i===Fd||i===Od||i===kd||i===zd||i===Bd||i===Hd||i===Vd||i===Gd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Pd)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dd)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ld)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Id)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nd)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ud)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fd)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Od)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kd)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zd)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bd)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hd)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vd)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gd)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wd||i===jd||i===Xd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Wd)return o===nt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$d||i===qd||i===Nl||i===Yd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===$d)return s.COMPRESSED_RED_RGTC1_EXT;if(i===qd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Go?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const gA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xA=`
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

}`;class vA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new _x(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new di({vertexShader:gA,fragmentShader:xA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Fi(new rc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _A extends Xr{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,f=null,m=null,u=null,g=null,x=null;const T=typeof XRWebGLBinding<"u",_=new vA,d={},v=n.getContextAttributes();let S=null,E=null;const C=[],b=[],R=new ot;let M=null;const P=new Rn;P.viewport=new Pt;const L=new Rn;L.viewport=new Pt;const D=[P,L],B=new Ry;let $=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let fe=C[Y];return fe===void 0&&(fe=new $c,C[Y]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(Y){let fe=C[Y];return fe===void 0&&(fe=new $c,C[Y]=fe),fe.getGripSpace()},this.getHand=function(Y){let fe=C[Y];return fe===void 0&&(fe=new $c,C[Y]=fe),fe.getHandSpace()};function F(Y){const fe=b.indexOf(Y.inputSource);if(fe===-1)return;const le=C[fe];le!==void 0&&(le.update(Y.inputSource,Y.frame,c||o),le.dispatchEvent({type:Y.type,data:Y.inputSource}))}function j(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",j),r.removeEventListener("inputsourceschange",z);for(let Y=0;Y<C.length;Y++){const fe=b[Y];fe!==null&&(b[Y]=null,C[Y].disconnect(fe))}$=null,Q=null,_.reset();for(const Y in d)delete d[Y];e.setRenderTarget(S),g=null,u=null,m=null,r=null,E=null,De.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return m===null&&T&&(m=new XRWebGLBinding(r,n)),m},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",j),r.addEventListener("inputsourceschange",z),v.xrCompatible!==!0&&await n.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(R),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,Re=null,Ie=null;v.depth&&(Ie=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,le=v.stencil?Ir:Ui,Re=v.stencil?Go:ui);const Pe={colorFormat:n.RGBA8,depthFormat:Ie,scaleFactor:s};m=this.getBinding(),u=m.createProjectionLayer(Pe),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new ci(u.textureWidth,u.textureHeight,{format:jn,type:Pn,depthTexture:new Bs(u.textureWidth,u.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const le={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,n,le),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),E=new ci(g.framebufferWidth,g.framebufferHeight,{format:jn,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),De.setContext(r),De.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function z(Y){for(let fe=0;fe<Y.removed.length;fe++){const le=Y.removed[fe],Re=b.indexOf(le);Re>=0&&(b[Re]=null,C[Re].disconnect(le))}for(let fe=0;fe<Y.added.length;fe++){const le=Y.added[fe];let Re=b.indexOf(le);if(Re===-1){for(let Pe=0;Pe<C.length;Pe++)if(Pe>=b.length){b.push(le),Re=Pe;break}else if(b[Pe]===null){b[Pe]=le,Re=Pe;break}if(Re===-1)break}const Ie=C[Re];Ie&&Ie.connect(le)}}const k=new G,X=new G;function J(Y,fe,le){k.setFromMatrixPosition(fe.matrixWorld),X.setFromMatrixPosition(le.matrixWorld);const Re=k.distanceTo(X),Ie=fe.projectionMatrix.elements,Pe=le.projectionMatrix.elements,ht=Ie[14]/(Ie[10]-1),je=Ie[14]/(Ie[10]+1),et=(Ie[9]+1)/Ie[5],at=(Ie[9]-1)/Ie[5],He=(Ie[8]-1)/Ie[0],At=(Pe[8]+1)/Pe[0],pt=ht*He,Jt=ht*At,N=Re/(-He+At),_t=N*-He;if(fe.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(_t),Y.translateZ(N),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ie[10]===-1)Y.projectionMatrix.copy(fe.projectionMatrix),Y.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const Ve=ht+N,tt=je+N,pe=pt-_t,xt=Jt+(Re-_t),w=et*je/tt*Ve,y=at*je/tt*Ve;Y.projectionMatrix.makePerspective(pe,xt,w,y,Ve,tt),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function re(Y,fe){fe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(fe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let fe=Y.near,le=Y.far;_.texture!==null&&(_.depthNear>0&&(fe=_.depthNear),_.depthFar>0&&(le=_.depthFar)),B.near=L.near=P.near=fe,B.far=L.far=P.far=le,($!==B.near||Q!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),$=B.near,Q=B.far),B.layers.mask=Y.layers.mask|6,P.layers.mask=B.layers.mask&-5,L.layers.mask=B.layers.mask&-3;const Re=Y.parent,Ie=B.cameras;re(B,Re);for(let Pe=0;Pe<Ie.length;Pe++)re(Ie[Pe],Re);Ie.length===2?J(B,P,L):B.projectionMatrix.copy(P.projectionMatrix),he(Y,B,Re)};function he(Y,fe,le){le===null?Y.matrix.copy(fe.matrixWorld):(Y.matrix.copy(le.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(fe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(fe.projectionMatrix),Y.projectionMatrixInverse.copy(fe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Zd*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(B)},this.getCameraTexture=function(Y){return d[Y]};let ke=null;function We(Y,fe){if(f=fe.getViewerPose(c||o),x=fe,f!==null){const le=f.views;g!==null&&(e.setRenderTargetFramebuffer(E,g.framebuffer),e.setRenderTarget(E));let Re=!1;le.length!==B.cameras.length&&(B.cameras.length=0,Re=!0);for(let je=0;je<le.length;je++){const et=le[je];let at=null;if(g!==null)at=g.getViewport(et);else{const At=m.getViewSubImage(u,et);at=At.viewport,je===0&&(e.setRenderTargetTextures(E,At.colorTexture,At.depthStencilTexture),e.setRenderTarget(E))}let He=D[je];He===void 0&&(He=new Rn,He.layers.enable(je),He.viewport=new Pt,D[je]=He),He.matrix.fromArray(et.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(et.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(at.x,at.y,at.width,at.height),je===0&&(B.matrix.copy(He.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Re===!0&&B.cameras.push(He)}const Ie=r.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&T){m=i.getBinding();const je=m.getDepthInformation(le[0]);je&&je.isValid&&je.texture&&_.init(je,r.renderState)}if(Ie&&Ie.includes("camera-access")&&T){e.state.unbindTexture(),m=i.getBinding();for(let je=0;je<le.length;je++){const et=le[je].camera;if(et){let at=d[et];at||(at=new _x,d[et]=at);const He=m.getCameraImage(et);at.sourceTexture=He}}}}for(let le=0;le<C.length;le++){const Re=b[le],Ie=C[le];Re!==null&&Ie!==void 0&&Ie.update(Re,fe,c||o)}ke&&ke(Y,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),x=null}const De=new Ex;De.setAnimationLoop(We),this.setAnimationLoop=function(Y){ke=Y},this.dispose=function(){}}}const SA=new It,Px=new Ue;Px.set(-1,0,0,0,1,0,0,0,1);function yA(t,e){function n(_,d){_.matrixAutoUpdate===!0&&_.updateMatrix(),d.value.copy(_.matrix)}function i(_,d){d.color.getRGB(_.fogColor.value,Sx(t)),d.isFog?(_.fogNear.value=d.near,_.fogFar.value=d.far):d.isFogExp2&&(_.fogDensity.value=d.density)}function r(_,d,v,S,E){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(_,d):d.isMeshLambertMaterial?(s(_,d),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(_,d),m(_,d)):d.isMeshPhongMaterial?(s(_,d),f(_,d),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(_,d),u(_,d),d.isMeshPhysicalMaterial&&g(_,d,E)):d.isMeshMatcapMaterial?(s(_,d),x(_,d)):d.isMeshDepthMaterial?s(_,d):d.isMeshDistanceMaterial?(s(_,d),T(_,d)):d.isMeshNormalMaterial?s(_,d):d.isLineBasicMaterial?(o(_,d),d.isLineDashedMaterial&&a(_,d)):d.isPointsMaterial?l(_,d,v,S):d.isSpriteMaterial?c(_,d):d.isShadowMaterial?(_.color.value.copy(d.color),_.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(_,d){_.opacity.value=d.opacity,d.color&&_.diffuse.value.copy(d.color),d.emissive&&_.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(_.map.value=d.map,n(d.map,_.mapTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,n(d.alphaMap,_.alphaMapTransform)),d.bumpMap&&(_.bumpMap.value=d.bumpMap,n(d.bumpMap,_.bumpMapTransform),_.bumpScale.value=d.bumpScale,d.side===hn&&(_.bumpScale.value*=-1)),d.normalMap&&(_.normalMap.value=d.normalMap,n(d.normalMap,_.normalMapTransform),_.normalScale.value.copy(d.normalScale),d.side===hn&&_.normalScale.value.negate()),d.displacementMap&&(_.displacementMap.value=d.displacementMap,n(d.displacementMap,_.displacementMapTransform),_.displacementScale.value=d.displacementScale,_.displacementBias.value=d.displacementBias),d.emissiveMap&&(_.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,_.emissiveMapTransform)),d.specularMap&&(_.specularMap.value=d.specularMap,n(d.specularMap,_.specularMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest);const v=e.get(d),S=v.envMap,E=v.envMapRotation;S&&(_.envMap.value=S,_.envMapRotation.value.setFromMatrix4(SA.makeRotationFromEuler(E)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Px),_.reflectivity.value=d.reflectivity,_.ior.value=d.ior,_.refractionRatio.value=d.refractionRatio),d.lightMap&&(_.lightMap.value=d.lightMap,_.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,_.lightMapTransform)),d.aoMap&&(_.aoMap.value=d.aoMap,_.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,_.aoMapTransform))}function o(_,d){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,d.map&&(_.map.value=d.map,n(d.map,_.mapTransform))}function a(_,d){_.dashSize.value=d.dashSize,_.totalSize.value=d.dashSize+d.gapSize,_.scale.value=d.scale}function l(_,d,v,S){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,_.size.value=d.size*v,_.scale.value=S*.5,d.map&&(_.map.value=d.map,n(d.map,_.uvTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,n(d.alphaMap,_.alphaMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest)}function c(_,d){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,_.rotation.value=d.rotation,d.map&&(_.map.value=d.map,n(d.map,_.mapTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,n(d.alphaMap,_.alphaMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest)}function f(_,d){_.specular.value.copy(d.specular),_.shininess.value=Math.max(d.shininess,1e-4)}function m(_,d){d.gradientMap&&(_.gradientMap.value=d.gradientMap)}function u(_,d){_.metalness.value=d.metalness,d.metalnessMap&&(_.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,_.metalnessMapTransform)),_.roughness.value=d.roughness,d.roughnessMap&&(_.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,_.roughnessMapTransform)),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)}function g(_,d,v){_.ior.value=d.ior,d.sheen>0&&(_.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),_.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(_.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,_.sheenColorMapTransform)),d.sheenRoughnessMap&&(_.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,_.sheenRoughnessMapTransform))),d.clearcoat>0&&(_.clearcoat.value=d.clearcoat,_.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(_.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,_.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(_.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===hn&&_.clearcoatNormalScale.value.negate())),d.dispersion>0&&(_.dispersion.value=d.dispersion),d.iridescence>0&&(_.iridescence.value=d.iridescence,_.iridescenceIOR.value=d.iridescenceIOR,_.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(_.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,_.iridescenceMapTransform)),d.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),d.transmission>0&&(_.transmission.value=d.transmission,_.transmissionSamplerMap.value=v.texture,_.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(_.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,_.transmissionMapTransform)),_.thickness.value=d.thickness,d.thicknessMap&&(_.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=d.attenuationDistance,_.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(_.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(_.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=d.specularIntensity,_.specularColor.value.copy(d.specularColor),d.specularColorMap&&(_.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,_.specularColorMapTransform)),d.specularIntensityMap&&(_.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,_.specularIntensityMapTransform))}function x(_,d){d.matcap&&(_.matcap.value=d.matcap)}function T(_,d){const v=e.get(d).light;_.referencePosition.value.setFromMatrixPosition(v.matrixWorld),_.nearDistance.value=v.shadow.camera.near,_.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function MA(t,e,n,i){let r={},s={},o=[];const a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,S){const E=S.program;i.uniformBlockBinding(v,E)}function c(v,S){let E=r[v.id];E===void 0&&(x(v),E=f(v),r[v.id]=E,v.addEventListener("dispose",_));const C=S.program;i.updateUBOMapping(v,C);const b=e.render.frame;s[v.id]!==b&&(u(v),s[v.id]=b)}function f(v){const S=m();v.__bindingPointIndex=S;const E=t.createBuffer(),C=v.__size,b=v.usage;return t.bindBuffer(t.UNIFORM_BUFFER,E),t.bufferData(t.UNIFORM_BUFFER,C,b),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,S,E),E}function m(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return Ke("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const S=r[v.id],E=v.uniforms,C=v.__cache;t.bindBuffer(t.UNIFORM_BUFFER,S);for(let b=0,R=E.length;b<R;b++){const M=Array.isArray(E[b])?E[b]:[E[b]];for(let P=0,L=M.length;P<L;P++){const D=M[P];if(g(D,b,P,C)===!0){const B=D.__offset,$=Array.isArray(D.value)?D.value:[D.value];let Q=0;for(let F=0;F<$.length;F++){const j=$[F],z=T(j);typeof j=="number"||typeof j=="boolean"?(D.__data[0]=j,t.bufferSubData(t.UNIFORM_BUFFER,B+Q,D.__data)):j.isMatrix3?(D.__data[0]=j.elements[0],D.__data[1]=j.elements[1],D.__data[2]=j.elements[2],D.__data[3]=0,D.__data[4]=j.elements[3],D.__data[5]=j.elements[4],D.__data[6]=j.elements[5],D.__data[7]=0,D.__data[8]=j.elements[6],D.__data[9]=j.elements[7],D.__data[10]=j.elements[8],D.__data[11]=0):ArrayBuffer.isView(j)?D.__data.set(new j.constructor(j.buffer,j.byteOffset,D.__data.length)):(j.toArray(D.__data,Q),Q+=z.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,B,D.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function g(v,S,E,C){const b=v.value,R=S+"_"+E;if(C[R]===void 0)return typeof b=="number"||typeof b=="boolean"?C[R]=b:ArrayBuffer.isView(b)?C[R]=b.slice():C[R]=b.clone(),!0;{const M=C[R];if(typeof b=="number"||typeof b=="boolean"){if(M!==b)return C[R]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(M.equals(b)===!1)return M.copy(b),!0}}return!1}function x(v){const S=v.uniforms;let E=0;const C=16;for(let R=0,M=S.length;R<M;R++){const P=Array.isArray(S[R])?S[R]:[S[R]];for(let L=0,D=P.length;L<D;L++){const B=P[L],$=Array.isArray(B.value)?B.value:[B.value];for(let Q=0,F=$.length;Q<F;Q++){const j=$[Q],z=T(j),k=E%C,X=k%z.boundary,J=k+X;E+=X,J!==0&&C-J<z.storage&&(E+=C-J),B.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=E,E+=z.storage}}}const b=E%C;return b>0&&(E+=C-b),v.__size=E,v.__cache={},this}function T(v){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",v),S}function _(v){const S=v.target;S.removeEventListener("dispose",_);const E=o.indexOf(S.__bindingPointIndex);o.splice(E,1),t.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function d(){for(const v in r)t.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:l,update:c,dispose:d}}const EA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ei=null;function TA(){return ei===null&&(ei=new my(EA,16,16,Vr,Ni),ei.name="DFG_LUT",ei.minFilter=Zt,ei.magFilter=Zt,ei.wrapS=Ti,ei.wrapT=Ti,ei.generateMipmaps=!1,ei.needsUpdate=!0),ei}class AA{constructor(e={}){const{canvas:n=XS(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:g=Pn}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;const T=g,_=new Set([rh,ih,nh]),d=new Set([Pn,ui,Vo,Go,eh,th]),v=new Uint32Array(4),S=new Int32Array(4),E=new G;let C=null,b=null;const R=[],M=[];let P=null;this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let D=!1,B=null;this._outputColorSpace=wn;let $=0,Q=0,F=null,j=-1,z=null;const k=new Pt,X=new Pt;let J=null;const re=new Je(0);let he=0,ke=n.width,We=n.height,De=1,Y=null,fe=null;const le=new Pt(0,0,ke,We),Re=new Pt(0,0,ke,We);let Ie=!1;const Pe=new gx;let ht=!1,je=!1;const et=new It,at=new G,He=new Pt,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pt=!1;function Jt(){return F===null?De:1}let N=i;function _t(A,O){return n.getContext(A,O)}try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Qf}`),n.addEventListener("webglcontextlost",ne,!1),n.addEventListener("webglcontextrestored",we,!1),n.addEventListener("webglcontextcreationerror",Fe,!1),N===null){const O="webgl2";if(N=_t(O,A),N===null)throw _t(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw Ke("WebGLRenderer: "+A.message),A}let Ve,tt,pe,xt,w,y,U,K,te,se,de,q,ee,ve,Me,ce,oe,Ne,ze,Qe,I,ae,Z;function _e(){Ve=new TE(N),Ve.init(),I=new mA(N,Ve),tt=new gE(N,Ve,e,I),pe=new hA(N,Ve),tt.reversedDepthBuffer&&u&&pe.buffers.depth.setReversed(!0),xt=new bE(N),w=new JT,y=new pA(N,Ve,pe,w,tt,I,xt),U=new EE(L),K=new Dy(N),ae=new pE(N,K),te=new AE(N,K,xt,ae),se=new RE(N,te,K,ae,xt),Ne=new CE(N,tt,y),Me=new xE(w),de=new QT(L,U,Ve,tt,ae,Me),q=new yA(L,w),ee=new tA,ve=new aA(Ve),oe=new hE(L,U,pe,se,x,l),ce=new fA(L,se,tt),Z=new MA(N,xt,tt,pe),ze=new mE(N,Ve,xt),Qe=new wE(N,Ve,xt),xt.programs=de.programs,L.capabilities=tt,L.extensions=Ve,L.properties=w,L.renderLists=ee,L.shadowMap=ce,L.state=pe,L.info=xt}_e(),T!==Pn&&(P=new DE(T,n.width,n.height,r,s));const ue=new _A(L,N);this.xr=ue,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const A=Ve.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Ve.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return De},this.setPixelRatio=function(A){A!==void 0&&(De=A,this.setSize(ke,We,!1))},this.getSize=function(A){return A.set(ke,We)},this.setSize=function(A,O,W=!0){if(ue.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}ke=A,We=O,n.width=Math.floor(A*De),n.height=Math.floor(O*De),W===!0&&(n.style.width=A+"px",n.style.height=O+"px"),P!==null&&P.setSize(n.width,n.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(ke*De,We*De).floor()},this.setDrawingBufferSize=function(A,O,W){ke=A,We=O,De=W,n.width=Math.floor(A*W),n.height=Math.floor(O*W),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(T===Pn){Ke("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){Le("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(k)},this.getViewport=function(A){return A.copy(le)},this.setViewport=function(A,O,W,H){A.isVector4?le.set(A.x,A.y,A.z,A.w):le.set(A,O,W,H),pe.viewport(k.copy(le).multiplyScalar(De).round())},this.getScissor=function(A){return A.copy(Re)},this.setScissor=function(A,O,W,H){A.isVector4?Re.set(A.x,A.y,A.z,A.w):Re.set(A,O,W,H),pe.scissor(X.copy(Re).multiplyScalar(De).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(A){pe.setScissorTest(Ie=A)},this.setOpaqueSort=function(A){Y=A},this.setTransparentSort=function(A){fe=A},this.getClearColor=function(A){return A.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor(...arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,W=!0){let H=0;if(A){let V=!1;if(F!==null){const xe=F.texture.format;V=_.has(xe)}if(V){const xe=F.texture.type,Ee=d.has(xe),ge=oe.getClearColor(),Ae=oe.getClearAlpha(),be=ge.r,Oe=ge.g,Ge=ge.b;Ee?(v[0]=be,v[1]=Oe,v[2]=Ge,v[3]=Ae,N.clearBufferuiv(N.COLOR,0,v)):(S[0]=be,S[1]=Oe,S[2]=Ge,S[3]=Ae,N.clearBufferiv(N.COLOR,0,S))}else H|=N.COLOR_BUFFER_BIT}O&&(H|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),B=A},this.dispose=function(){n.removeEventListener("webglcontextlost",ne,!1),n.removeEventListener("webglcontextrestored",we,!1),n.removeEventListener("webglcontextcreationerror",Fe,!1),oe.dispose(),ee.dispose(),ve.dispose(),w.dispose(),U.dispose(),se.dispose(),ae.dispose(),Z.dispose(),de.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",ph),ue.removeEventListener("sessionend",mh),vr.stop()};function ne(A){A.preventDefault(),Bp("WebGLRenderer: Context Lost."),D=!0}function we(){Bp("WebGLRenderer: Context Restored."),D=!1;const A=xt.autoReset,O=ce.enabled,W=ce.autoUpdate,H=ce.needsUpdate,V=ce.type;_e(),xt.autoReset=A,ce.enabled=O,ce.autoUpdate=W,ce.needsUpdate=H,ce.type=V}function Fe(A){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function wt(A){const O=A.target;O.removeEventListener("dispose",wt),rt(O)}function rt(A){hi(A),w.remove(A)}function hi(A){const O=w.get(A).programs;O!==void 0&&(O.forEach(function(W){de.releaseProgram(W)}),A.isShaderMaterial&&de.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,W,H,V,xe){O===null&&(O=At);const Ee=V.isMesh&&V.matrixWorld.determinant()<0,ge=Ux(A,O,W,H,V);pe.setMaterial(H,Ee);let Ae=W.index,be=1;if(H.wireframe===!0){if(Ae=te.getWireframeAttribute(W),Ae===void 0)return;be=2}const Oe=W.drawRange,Ge=W.attributes.position;let Ce=Oe.start*be,st=(Oe.start+Oe.count)*be;xe!==null&&(Ce=Math.max(Ce,xe.start*be),st=Math.min(st,(xe.start+xe.count)*be)),Ae!==null?(Ce=Math.max(Ce,0),st=Math.min(st,Ae.count)):Ge!=null&&(Ce=Math.max(Ce,0),st=Math.min(st,Ge.count));const bt=st-Ce;if(bt<0||bt===1/0)return;ae.setup(V,H,ge,W,Ae);let Et,lt=ze;if(Ae!==null&&(Et=K.get(Ae),lt=Qe,lt.setIndex(Et)),V.isMesh)H.wireframe===!0?(pe.setLineWidth(H.wireframeLinewidth*Jt()),lt.setMode(N.LINES)):lt.setMode(N.TRIANGLES);else if(V.isLine){let jt=H.linewidth;jt===void 0&&(jt=1),pe.setLineWidth(jt*Jt()),V.isLineSegments?lt.setMode(N.LINES):V.isLineLoop?lt.setMode(N.LINE_LOOP):lt.setMode(N.LINE_STRIP)}else V.isPoints?lt.setMode(N.POINTS):V.isSprite&&lt.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(Ve.get("WEBGL_multi_draw"))lt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const jt=V._multiDrawStarts,ye=V._multiDrawCounts,mn=V._multiDrawCount,Ye=Ae?K.get(Ae).bytesPerElement:1,Tn=w.get(H).currentProgram.getUniforms();for(let Zn=0;Zn<mn;Zn++)Tn.setValue(N,"_gl_DrawID",Zn),lt.render(jt[Zn]/Ye,ye[Zn])}else if(V.isInstancedMesh)lt.renderInstances(Ce,bt,V.count);else if(W.isInstancedBufferGeometry){const jt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ye=Math.min(W.instanceCount,jt);lt.renderInstances(Ce,bt,ye)}else lt.render(Ce,bt)};function Kn(A,O,W){A.transparent===!0&&A.side===yi&&A.forceSinglePass===!1?(A.side=hn,A.needsUpdate=!0,ta(A,O,W),A.side=hr,A.needsUpdate=!0,ta(A,O,W),A.side=yi):ta(A,O,W)}this.compile=function(A,O,W=null){W===null&&(W=A),b=ve.get(W),b.init(O),M.push(b),W.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),A!==W&&A.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),b.setupLights();const H=new Set;return A.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const xe=V.material;if(xe)if(Array.isArray(xe))for(let Ee=0;Ee<xe.length;Ee++){const ge=xe[Ee];Kn(ge,W,V),H.add(ge)}else Kn(xe,W,V),H.add(xe)}),b=M.pop(),H},this.compileAsync=function(A,O,W=null){const H=this.compile(A,O,W);return new Promise(V=>{function xe(){if(H.forEach(function(Ee){w.get(Ee).currentProgram.isReady()&&H.delete(Ee)}),H.size===0){V(A);return}setTimeout(xe,10)}Ve.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let cc=null;function Ix(A){cc&&cc(A)}function ph(){vr.stop()}function mh(){vr.start()}const vr=new Ex;vr.setAnimationLoop(Ix),typeof self<"u"&&vr.setContext(self),this.setAnimationLoop=function(A){cc=A,ue.setAnimationLoop(A),A===null?vr.stop():vr.start()},ue.addEventListener("sessionstart",ph),ue.addEventListener("sessionend",mh),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;B!==null&&B.renderStart(A,O);const W=ue.enabled===!0&&ue.isPresenting===!0,H=P!==null&&(F===null||W)&&P.begin(L,F);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(O),O=ue.getCamera()),A.isScene===!0&&A.onBeforeRender(L,A,O,F),b=ve.get(A,M.length),b.init(O),b.state.textureUnits=y.getTextureUnits(),M.push(b),et.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Pe.setFromProjectionMatrix(et,si,O.reversedDepth),je=this.localClippingEnabled,ht=Me.init(this.clippingPlanes,je),C=ee.get(A,R.length),C.init(),R.push(C),ue.enabled===!0&&ue.isPresenting===!0){const Ee=L.xr.getDepthSensingMesh();Ee!==null&&uc(Ee,O,-1/0,L.sortObjects)}uc(A,O,0,L.sortObjects),C.finish(),L.sortObjects===!0&&C.sort(Y,fe),pt=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,pt&&oe.addToRenderList(C,A),this.info.render.frame++,ht===!0&&Me.beginShadows();const V=b.state.shadowsArray;if(ce.render(V,A,O),ht===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset(),(H&&P.hasRenderPass())===!1){const Ee=C.opaque,ge=C.transmissive;if(b.setupLights(),O.isArrayCamera){const Ae=O.cameras;if(ge.length>0)for(let be=0,Oe=Ae.length;be<Oe;be++){const Ge=Ae[be];xh(Ee,ge,A,Ge)}pt&&oe.render(A);for(let be=0,Oe=Ae.length;be<Oe;be++){const Ge=Ae[be];gh(C,A,Ge,Ge.viewport)}}else ge.length>0&&xh(Ee,ge,A,O),pt&&oe.render(A),gh(C,A,O)}F!==null&&Q===0&&(y.updateMultisampleRenderTarget(F),y.updateRenderTargetMipmap(F)),H&&P.end(L),A.isScene===!0&&A.onAfterRender(L,A,O),ae.resetDefaultState(),j=-1,z=null,M.pop(),M.length>0?(b=M[M.length-1],y.setTextureUnits(b.state.textureUnits),ht===!0&&Me.setGlobalState(L.clippingPlanes,b.state.camera)):b=null,R.pop(),R.length>0?C=R[R.length-1]:C=null,B!==null&&B.renderEnd()};function uc(A,O,W,H){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLightProbeGrid)b.pushLightProbeGrid(A);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Pe.intersectsSprite(A)){H&&He.setFromMatrixPosition(A.matrixWorld).applyMatrix4(et);const Ee=se.update(A),ge=A.material;ge.visible&&C.push(A,Ee,ge,W,He.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Pe.intersectsObject(A))){const Ee=se.update(A),ge=A.material;if(H&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),He.copy(A.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),He.copy(Ee.boundingSphere.center)),He.applyMatrix4(A.matrixWorld).applyMatrix4(et)),Array.isArray(ge)){const Ae=Ee.groups;for(let be=0,Oe=Ae.length;be<Oe;be++){const Ge=Ae[be],Ce=ge[Ge.materialIndex];Ce&&Ce.visible&&C.push(A,Ee,Ce,W,He.z,Ge)}}else ge.visible&&C.push(A,Ee,ge,W,He.z,null)}}const xe=A.children;for(let Ee=0,ge=xe.length;Ee<ge;Ee++)uc(xe[Ee],O,W,H)}function gh(A,O,W,H){const{opaque:V,transmissive:xe,transparent:Ee}=A;b.setupLightsView(W),ht===!0&&Me.setGlobalState(L.clippingPlanes,W),H&&pe.viewport(k.copy(H)),V.length>0&&ea(V,O,W),xe.length>0&&ea(xe,O,W),Ee.length>0&&ea(Ee,O,W),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function xh(A,O,W,H){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[H.id]===void 0){const Ce=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[H.id]=new ci(1,1,{generateMipmaps:!0,type:Ce?Ni:Pn,minFilter:Lr,samples:Math.max(4,tt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace})}const xe=b.state.transmissionRenderTarget[H.id],Ee=H.viewport||k;xe.setSize(Ee.z*L.transmissionResolutionScale,Ee.w*L.transmissionResolutionScale);const ge=L.getRenderTarget(),Ae=L.getActiveCubeFace(),be=L.getActiveMipmapLevel();L.setRenderTarget(xe),L.getClearColor(re),he=L.getClearAlpha(),he<1&&L.setClearColor(16777215,.5),L.clear(),pt&&oe.render(W);const Oe=L.toneMapping;L.toneMapping=li;const Ge=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),b.setupLightsView(H),ht===!0&&Me.setGlobalState(L.clippingPlanes,H),ea(A,W,H),y.updateMultisampleRenderTarget(xe),y.updateRenderTargetMipmap(xe),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let st=0,bt=O.length;st<bt;st++){const Et=O[st],{object:lt,geometry:jt,material:ye,group:mn}=Et;if(ye.side===yi&&lt.layers.test(H.layers)){const Ye=ye.side;ye.side=hn,ye.needsUpdate=!0,vh(lt,W,H,jt,ye,mn),ye.side=Ye,ye.needsUpdate=!0,Ce=!0}}Ce===!0&&(y.updateMultisampleRenderTarget(xe),y.updateRenderTargetMipmap(xe))}L.setRenderTarget(ge,Ae,be),L.setClearColor(re,he),Ge!==void 0&&(H.viewport=Ge),L.toneMapping=Oe}function ea(A,O,W){const H=O.isScene===!0?O.overrideMaterial:null;for(let V=0,xe=A.length;V<xe;V++){const Ee=A[V],{object:ge,geometry:Ae,group:be}=Ee;let Oe=Ee.material;Oe.allowOverride===!0&&H!==null&&(Oe=H),ge.layers.test(W.layers)&&vh(ge,O,W,Ae,Oe,be)}}function vh(A,O,W,H,V,xe){A.onBeforeRender(L,O,W,H,V,xe),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),V.onBeforeRender(L,O,W,H,A,xe),V.transparent===!0&&V.side===yi&&V.forceSinglePass===!1?(V.side=hn,V.needsUpdate=!0,L.renderBufferDirect(W,O,H,V,A,xe),V.side=hr,V.needsUpdate=!0,L.renderBufferDirect(W,O,H,V,A,xe),V.side=yi):L.renderBufferDirect(W,O,H,V,A,xe),A.onAfterRender(L,O,W,H,V,xe)}function ta(A,O,W){O.isScene!==!0&&(O=At);const H=w.get(A),V=b.state.lights,xe=b.state.shadowsArray,Ee=V.state.version,ge=de.getParameters(A,V.state,xe,O,W,b.state.lightProbeGridArray),Ae=de.getProgramCacheKey(ge);let be=H.programs;H.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,H.fog=O.fog;const Oe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;H.envMap=U.get(A.envMap||H.environment,Oe),H.envMapRotation=H.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,be===void 0&&(A.addEventListener("dispose",wt),be=new Map,H.programs=be);let Ge=be.get(Ae);if(Ge!==void 0){if(H.currentProgram===Ge&&H.lightsStateVersion===Ee)return Sh(A,ge),Ge}else ge.uniforms=de.getUniforms(A),B!==null&&A.isNodeMaterial&&B.build(A,W,ge),A.onBeforeCompile(ge,L),Ge=de.acquireProgram(ge,Ae),be.set(Ae,Ge),H.uniforms=ge.uniforms;const Ce=H.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ce.clippingPlanes=Me.uniform),Sh(A,ge),H.needsLights=Ox(A),H.lightsStateVersion=Ee,H.needsLights&&(Ce.ambientLightColor.value=V.state.ambient,Ce.lightProbe.value=V.state.probe,Ce.directionalLights.value=V.state.directional,Ce.directionalLightShadows.value=V.state.directionalShadow,Ce.spotLights.value=V.state.spot,Ce.spotLightShadows.value=V.state.spotShadow,Ce.rectAreaLights.value=V.state.rectArea,Ce.ltc_1.value=V.state.rectAreaLTC1,Ce.ltc_2.value=V.state.rectAreaLTC2,Ce.pointLights.value=V.state.point,Ce.pointLightShadows.value=V.state.pointShadow,Ce.hemisphereLights.value=V.state.hemi,Ce.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ce.spotLightMatrix.value=V.state.spotLightMatrix,Ce.spotLightMap.value=V.state.spotLightMap,Ce.pointShadowMatrix.value=V.state.pointShadowMatrix),H.lightProbeGrid=b.state.lightProbeGridArray.length>0,H.currentProgram=Ge,H.uniformsList=null,Ge}function _h(A){if(A.uniformsList===null){const O=A.currentProgram.getUniforms();A.uniformsList=ll.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function Sh(A,O){const W=w.get(A);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function Nx(A,O){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;E.setFromMatrixPosition(O.matrixWorld);for(let W=0,H=A.length;W<H;W++){const V=A[W];if(V.texture!==null&&V.boundingBox.containsPoint(E))return V}return null}function Ux(A,O,W,H,V){O.isScene!==!0&&(O=At),y.resetTextureUnits();const xe=O.fog,Ee=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?O.environment:null,ge=F===null?L.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:$e.workingColorSpace,Ae=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,be=U.get(H.envMap||Ee,Ae),Oe=H.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ge=!!W.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ce=!!W.morphAttributes.position,st=!!W.morphAttributes.normal,bt=!!W.morphAttributes.color;let Et=li;H.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Et=L.toneMapping);const lt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,jt=lt!==void 0?lt.length:0,ye=w.get(H),mn=b.state.lights;if(ht===!0&&(je===!0||A!==z)){const ut=A===z&&H.id===j;Me.setState(H,A,ut)}let Ye=!1;H.version===ye.__version?(ye.needsLights&&ye.lightsStateVersion!==mn.state.version||ye.outputColorSpace!==ge||V.isBatchedMesh&&ye.batching===!1||!V.isBatchedMesh&&ye.batching===!0||V.isBatchedMesh&&ye.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&ye.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&ye.instancing===!1||!V.isInstancedMesh&&ye.instancing===!0||V.isSkinnedMesh&&ye.skinning===!1||!V.isSkinnedMesh&&ye.skinning===!0||V.isInstancedMesh&&ye.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&ye.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&ye.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&ye.instancingMorph===!1&&V.morphTexture!==null||ye.envMap!==be||H.fog===!0&&ye.fog!==xe||ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==Me.numPlanes||ye.numIntersection!==Me.numIntersection)||ye.vertexAlphas!==Oe||ye.vertexTangents!==Ge||ye.morphTargets!==Ce||ye.morphNormals!==st||ye.morphColors!==bt||ye.toneMapping!==Et||ye.morphTargetsCount!==jt||!!ye.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(Ye=!0):(Ye=!0,ye.__version=H.version);let Tn=ye.currentProgram;Ye===!0&&(Tn=ta(H,O,V),B&&H.isNodeMaterial&&B.onUpdateProgram(H,Tn,ye));let Zn=!1,ki=!1,$r=!1;const ct=Tn.getUniforms(),Ct=ye.uniforms;if(pe.useProgram(Tn.program)&&(Zn=!0,ki=!0,$r=!0),H.id!==j&&(j=H.id,ki=!0),ye.needsLights){const ut=Nx(b.state.lightProbeGridArray,V);ye.lightProbeGrid!==ut&&(ye.lightProbeGrid=ut,ki=!0)}if(Zn||z!==A){pe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ct.setValue(N,"projectionMatrix",A.projectionMatrix),ct.setValue(N,"viewMatrix",A.matrixWorldInverse);const Bi=ct.map.cameraPosition;Bi!==void 0&&Bi.setValue(N,at.setFromMatrixPosition(A.matrixWorld)),tt.logarithmicDepthBuffer&&ct.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ct.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),z!==A&&(z=A,ki=!0,$r=!0)}if(ye.needsLights&&(mn.state.directionalShadowMap.length>0&&ct.setValue(N,"directionalShadowMap",mn.state.directionalShadowMap,y),mn.state.spotShadowMap.length>0&&ct.setValue(N,"spotShadowMap",mn.state.spotShadowMap,y),mn.state.pointShadowMap.length>0&&ct.setValue(N,"pointShadowMap",mn.state.pointShadowMap,y)),V.isSkinnedMesh){ct.setOptional(N,V,"bindMatrix"),ct.setOptional(N,V,"bindMatrixInverse");const ut=V.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),ct.setValue(N,"boneTexture",ut.boneTexture,y))}V.isBatchedMesh&&(ct.setOptional(N,V,"batchingTexture"),ct.setValue(N,"batchingTexture",V._matricesTexture,y),ct.setOptional(N,V,"batchingIdTexture"),ct.setValue(N,"batchingIdTexture",V._indirectTexture,y),ct.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&ct.setValue(N,"batchingColorTexture",V._colorsTexture,y));const zi=W.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&Ne.update(V,W,Tn),(ki||ye.receiveShadow!==V.receiveShadow)&&(ye.receiveShadow=V.receiveShadow,ct.setValue(N,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&O.environment!==null&&(Ct.envMapIntensity.value=O.environmentIntensity),Ct.dfgLUT!==void 0&&(Ct.dfgLUT.value=TA()),ki){if(ct.setValue(N,"toneMappingExposure",L.toneMappingExposure),ye.needsLights&&Fx(Ct,$r),xe&&H.fog===!0&&q.refreshFogUniforms(Ct,xe),q.refreshMaterialUniforms(Ct,H,De,We,b.state.transmissionRenderTarget[A.id]),ye.needsLights&&ye.lightProbeGrid){const ut=ye.lightProbeGrid;Ct.probesSH.value=ut.texture,Ct.probesMin.value.copy(ut.boundingBox.min),Ct.probesMax.value.copy(ut.boundingBox.max),Ct.probesResolution.value.copy(ut.resolution)}ll.upload(N,_h(ye),Ct,y)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ll.upload(N,_h(ye),Ct,y),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ct.setValue(N,"center",V.center),ct.setValue(N,"modelViewMatrix",V.modelViewMatrix),ct.setValue(N,"normalMatrix",V.normalMatrix),ct.setValue(N,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){const ut=H.uniformsGroups;for(let Bi=0,qr=ut.length;Bi<qr;Bi++){const yh=ut[Bi];Z.update(yh,Tn),Z.bind(yh,Tn)}}return Tn}function Fx(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function Ox(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(A,O,W){const H=w.get(A);H.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),w.get(A.texture).__webglTexture=O,w.get(A.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:W,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){const W=w.get(A);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0};const kx=N.createFramebuffer();this.setRenderTarget=function(A,O=0,W=0){F=A,$=O,Q=W;let H=null,V=!1,xe=!1;if(A){const ge=w.get(A);if(ge.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(N.FRAMEBUFFER,ge.__webglFramebuffer),k.copy(A.viewport),X.copy(A.scissor),J=A.scissorTest,pe.viewport(k),pe.scissor(X),pe.setScissorTest(J),j=-1;return}else if(ge.__webglFramebuffer===void 0)y.setupRenderTarget(A);else if(ge.__hasExternalTextures)y.rebindTextures(A,w.get(A.texture).__webglTexture,w.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Oe=A.depthTexture;if(ge.__boundDepthTexture!==Oe){if(Oe!==null&&w.has(Oe)&&(A.width!==Oe.image.width||A.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");y.setupDepthRenderbuffer(A)}}const Ae=A.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(xe=!0);const be=w.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(be[O])?H=be[O][W]:H=be[O],V=!0):A.samples>0&&y.useMultisampledRTT(A)===!1?H=w.get(A).__webglMultisampledFramebuffer:Array.isArray(be)?H=be[W]:H=be,k.copy(A.viewport),X.copy(A.scissor),J=A.scissorTest}else k.copy(le).multiplyScalar(De).floor(),X.copy(Re).multiplyScalar(De).floor(),J=Ie;if(W!==0&&(H=kx),pe.bindFramebuffer(N.FRAMEBUFFER,H)&&pe.drawBuffers(A,H),pe.viewport(k),pe.scissor(X),pe.setScissorTest(J),V){const ge=w.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+O,ge.__webglTexture,W)}else if(xe){const ge=O;for(let Ae=0;Ae<A.textures.length;Ae++){const be=w.get(A.textures[Ae]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ae,be.__webglTexture,W,ge)}}else if(A!==null&&W!==0){const ge=w.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ge.__webglTexture,W)}j=-1},this.readRenderTargetPixels=function(A,O,W,H,V,xe,Ee,ge=0){if(!(A&&A.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=w.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ae=Ae[Ee]),Ae){pe.bindFramebuffer(N.FRAMEBUFFER,Ae);try{const be=A.textures[ge],Oe=be.format,Ge=be.type;if(A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ge),!tt.textureFormatReadable(Oe)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Ge)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-H&&W>=0&&W<=A.height-V&&N.readPixels(O,W,H,V,I.convert(Oe),I.convert(Ge),xe)}finally{const be=F!==null?w.get(F).__webglFramebuffer:null;pe.bindFramebuffer(N.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(A,O,W,H,V,xe,Ee,ge=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=w.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ae=Ae[Ee]),Ae)if(O>=0&&O<=A.width-H&&W>=0&&W<=A.height-V){pe.bindFramebuffer(N.FRAMEBUFFER,Ae);const be=A.textures[ge],Oe=be.format,Ge=be.type;if(A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ge),!tt.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ce=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ce),N.bufferData(N.PIXEL_PACK_BUFFER,xe.byteLength,N.STREAM_READ),N.readPixels(O,W,H,V,I.convert(Oe),I.convert(Ge),0);const st=F!==null?w.get(F).__webglFramebuffer:null;pe.bindFramebuffer(N.FRAMEBUFFER,st);const bt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await $S(N,bt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ce),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,xe),N.deleteBuffer(Ce),N.deleteSync(bt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,W=0){const H=Math.pow(2,-W),V=Math.floor(A.image.width*H),xe=Math.floor(A.image.height*H),Ee=O!==null?O.x:0,ge=O!==null?O.y:0;y.setTexture2D(A,0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,Ee,ge,V,xe),pe.unbindTexture()};const zx=N.createFramebuffer(),Bx=N.createFramebuffer();this.copyTextureToTexture=function(A,O,W=null,H=null,V=0,xe=0){let Ee,ge,Ae,be,Oe,Ge,Ce,st,bt;const Et=A.isCompressedTexture?A.mipmaps[xe]:A.image;if(W!==null)Ee=W.max.x-W.min.x,ge=W.max.y-W.min.y,Ae=W.isBox3?W.max.z-W.min.z:1,be=W.min.x,Oe=W.min.y,Ge=W.isBox3?W.min.z:0;else{const Ct=Math.pow(2,-V);Ee=Math.floor(Et.width*Ct),ge=Math.floor(Et.height*Ct),A.isDataArrayTexture?Ae=Et.depth:A.isData3DTexture?Ae=Math.floor(Et.depth*Ct):Ae=1,be=0,Oe=0,Ge=0}H!==null?(Ce=H.x,st=H.y,bt=H.z):(Ce=0,st=0,bt=0);const lt=I.convert(O.format),jt=I.convert(O.type);let ye;O.isData3DTexture?(y.setTexture3D(O,0),ye=N.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(y.setTexture2DArray(O,0),ye=N.TEXTURE_2D_ARRAY):(y.setTexture2D(O,0),ye=N.TEXTURE_2D),pe.activeTexture(N.TEXTURE0),pe.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,O.flipY),pe.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),pe.pixelStorei(N.UNPACK_ALIGNMENT,O.unpackAlignment);const mn=pe.getParameter(N.UNPACK_ROW_LENGTH),Ye=pe.getParameter(N.UNPACK_IMAGE_HEIGHT),Tn=pe.getParameter(N.UNPACK_SKIP_PIXELS),Zn=pe.getParameter(N.UNPACK_SKIP_ROWS),ki=pe.getParameter(N.UNPACK_SKIP_IMAGES);pe.pixelStorei(N.UNPACK_ROW_LENGTH,Et.width),pe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Et.height),pe.pixelStorei(N.UNPACK_SKIP_PIXELS,be),pe.pixelStorei(N.UNPACK_SKIP_ROWS,Oe),pe.pixelStorei(N.UNPACK_SKIP_IMAGES,Ge);const $r=A.isDataArrayTexture||A.isData3DTexture,ct=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){const Ct=w.get(A),zi=w.get(O),ut=w.get(Ct.__renderTarget),Bi=w.get(zi.__renderTarget);pe.bindFramebuffer(N.READ_FRAMEBUFFER,ut.__webglFramebuffer),pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Bi.__webglFramebuffer);for(let qr=0;qr<Ae;qr++)$r&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,w.get(A).__webglTexture,V,Ge+qr),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,w.get(O).__webglTexture,xe,bt+qr)),N.blitFramebuffer(be,Oe,Ee,ge,Ce,st,Ee,ge,N.DEPTH_BUFFER_BIT,N.NEAREST);pe.bindFramebuffer(N.READ_FRAMEBUFFER,null),pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||A.isRenderTargetTexture||w.has(A)){const Ct=w.get(A),zi=w.get(O);pe.bindFramebuffer(N.READ_FRAMEBUFFER,zx),pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Bx);for(let ut=0;ut<Ae;ut++)$r?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ct.__webglTexture,V,Ge+ut):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ct.__webglTexture,V),ct?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,zi.__webglTexture,xe,bt+ut):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,zi.__webglTexture,xe),V!==0?N.blitFramebuffer(be,Oe,Ee,ge,Ce,st,Ee,ge,N.COLOR_BUFFER_BIT,N.NEAREST):ct?N.copyTexSubImage3D(ye,xe,Ce,st,bt+ut,be,Oe,Ee,ge):N.copyTexSubImage2D(ye,xe,Ce,st,be,Oe,Ee,ge);pe.bindFramebuffer(N.READ_FRAMEBUFFER,null),pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ct?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(ye,xe,Ce,st,bt,Ee,ge,Ae,lt,jt,Et.data):O.isCompressedArrayTexture?N.compressedTexSubImage3D(ye,xe,Ce,st,bt,Ee,ge,Ae,lt,Et.data):N.texSubImage3D(ye,xe,Ce,st,bt,Ee,ge,Ae,lt,jt,Et):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,xe,Ce,st,Ee,ge,lt,jt,Et.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,xe,Ce,st,Et.width,Et.height,lt,Et.data):N.texSubImage2D(N.TEXTURE_2D,xe,Ce,st,Ee,ge,lt,jt,Et);pe.pixelStorei(N.UNPACK_ROW_LENGTH,mn),pe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ye),pe.pixelStorei(N.UNPACK_SKIP_PIXELS,Tn),pe.pixelStorei(N.UNPACK_SKIP_ROWS,Zn),pe.pixelStorei(N.UNPACK_SKIP_IMAGES,ki),xe===0&&O.generateMipmaps&&N.generateMipmap(ye),pe.unbindTexture()},this.initRenderTarget=function(A){w.get(A).__webglFramebuffer===void 0&&y.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?y.setTextureCube(A,0):A.isData3DTexture?y.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?y.setTexture2DArray(A,0):y.setTexture2D(A,0),pe.unbindTexture()},this.resetState=function(){$=0,Q=0,F=null,pe.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),n.unpackColorSpace=$e._getUnpackColorSpace()}}const h={bg:"#07090f",surface:"#0d1320",card:"#111827",border:"#1a2540",borderHi:"#2a3a5a",red:"#e51b3f",redL:"#ff4d6d",orange:"#ff8c42",yellow:"#ffd166",green:"#00f5a0",teal:"#00c9ff",purple:"#a855f7",amber:"#f59e0b",navy:"#3b82f6",white:"#f0f4ff",gray:"#64748b",grayDk:"#334155",grayLt:"#94a3b8"},wA=`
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
  button{transition:all .18s cubic-bezier(.4,0,.2,1);cursor:pointer}
  button:active{transform:scale(.97)!important}
  input,textarea{transition:border-color .2s}
  ::-webkit-scrollbar{width:3px}::-webkit-scrollbar-track{background:transparent}
  ::-webkit-scrollbar-thumb{background:${h.borderHi};border-radius:99px}
`,ac=[{id:1,cat:"🍔 Alimentação",q:"Com que frequência você come ultraprocessados?",sub:"(salgadinhos, fast food, macarrão instantâneo)",opts:[{t:"Raramente ou nunca",pts:0,risk:0},{t:"1–2x por semana",pts:10,risk:5},{t:"Quase todo dia",pts:20,risk:15},{t:"Todo dia, várias vezes",pts:30,risk:25}]},{id:2,cat:"🧂 Sal",q:"Como você usa o sal nas refeições?",sub:"Incluindo sal de mesa e temperos prontos",opts:[{t:"Nunca adiciono sal extra",pts:0,risk:0},{t:"Às vezes coloco um pouco",pts:8,risk:5},{t:"Sempre coloco antes de provar",pts:20,risk:12},{t:"Adoro comida bem salgada",pts:30,risk:20}]},{id:3,cat:"🏃 Exercício",q:"Quantos dias por semana você faz atividade física?",sub:"(caminhada rápida, esporte, academia, dança...)",opts:[{t:"5 dias ou mais",pts:0,risk:0},{t:"3–4 dias",pts:5,risk:3},{t:"1–2 dias",pts:15,risk:10},{t:"Não faço atividade física",pts:25,risk:20}]},{id:4,cat:"😴 Sono",q:"Quantas horas você dorme por noite?",sub:"Adolescentes precisam de 8–10h",opts:[{t:"8–10 horas",pts:0,risk:0},{t:"7–8 horas",pts:5,risk:3},{t:"5–7 horas",pts:15,risk:12},{t:"Menos de 5 horas",pts:25,risk:20}]},{id:5,cat:"📱 Tela",q:"Quantas horas parado usando telas por dia?",sub:"(celular, computador, TV — somando tudo)",opts:[{t:"Menos de 2 horas",pts:0,risk:0},{t:"2–4 horas",pts:8,risk:5},{t:"4–8 horas",pts:18,risk:12},{t:"Mais de 8 horas",pts:28,risk:18}]},{id:6,cat:"😤 Estresse",q:"Seu nível de estresse e ansiedade:",sub:"Cortisol elevado = vasoconstrição = pressão alta",opts:[{t:"Tranquilo, raramente estresso",pts:0,risk:0},{t:"Estresso às vezes, passa logo",pts:8,risk:5},{t:"Estressado frequentemente",pts:20,risk:15},{t:"Ansiedade constante",pts:30,risk:22}]},{id:7,cat:"⚖️ Peso",q:"Como está seu peso corporal?",sub:"Obesidade é o principal fator de HAS em adolescentes",opts:[{t:"Peso adequado",pts:0,risk:0},{t:"Levemente acima do ideal",pts:10,risk:8},{t:"Sobrepeso (médico comentou)",pts:22,risk:18},{t:"Obesidade diagnosticada",pts:35,risk:30}]},{id:8,cat:"🧬 Família",q:"Alguém na família tem hipertensão?",sub:"Pai, mãe, avós, tios",opts:[{t:"Ninguém que eu saiba",pts:0,risk:0},{t:"Avós ou tios distantes",pts:10,risk:8},{t:"Pai ou mãe tem hipertensão",pts:20,risk:15},{t:"Pai E mãe têm hipertensão",pts:30,risk:25}]},{id:9,cat:"🥤 Bebidas",q:"Frequência de energéticos ou refrigerantes?",sub:"Cafeína e açúcar em excesso elevam a pressão",opts:[{t:"Nunca ou raramente",pts:0,risk:0},{t:"Finais de semana",pts:8,risk:5},{t:"Várias vezes por semana",pts:18,risk:12},{t:"Todo dia",pts:28,risk:18}]},{id:10,cat:"🩺 Saúde",q:"Você já mediu sua pressão arterial?",sub:"75% dos adolescentes hipertensos não sabem",opts:[{t:"Sim, regularmente — normal",pts:0,risk:0},{t:"Medi uma vez, estava normal",pts:5,risk:3},{t:"Nunca medi na vida",pts:15,risk:10},{t:"Sim, e já tive valores altos",pts:35,risk:30}]}],Dm=[{min:0,max:15,title:"HERÓI CARDIOVASCULAR",emoji:"🦸",color:h.green,rank:"S",rankColor:"#ffd700",desc:"Seus hábitos são um escudo pro seu coração!",tip:"Monitore a pressão 1x/ano. Você é o exemplo!"},{min:16,max:30,title:"GUARDIÃO DA PRESSÃO",emoji:"⚔️",color:h.teal,rank:"A",rankColor:h.teal,desc:"Você está bem, mas alguns hábitos podem melhorar.",tip:"Foco nos pontos que pesaram mais. Pequenas mudanças = grande diferença."},{min:31,max:50,title:"GUERREIRO EM RISCO",emoji:"⚠️",color:h.yellow,rank:"B",rankColor:h.yellow,desc:"Zona de atenção. Seus hábitos constroem risco silencioso.",tip:"Meça sua pressão esta semana. Mude o que marcou mais pontos."},{min:51,max:70,title:"PRESSÃO NO LIMITE",emoji:"🔴",color:h.orange,rank:"C",rankColor:h.orange,desc:"Múltiplos fatores de risco se acumulando.",tip:"Procure um médico para medir sua pressão. Ação agora!"},{min:71,max:100,title:"ZONA DE PERIGO",emoji:"💀",color:h.red,rank:"D",rankColor:h.red,desc:"Combinação de alto risco. Atenção urgente.",tip:"Marque consulta médica esta semana."}],bA=[{name:"Pedro_RS",score:95,risk:8,avatar:"🦸"},{name:"Ana_Fit",score:92,risk:10,avatar:"💪"},{name:"Gabs2k",score:88,risk:14,avatar:"🎮"},{name:"Ju_Saúde",score:85,risk:17,avatar:"🌟"},{name:"Breno_SP",score:80,risk:22,avatar:"🏋️"},{name:"Carol_RJ",score:74,risk:28,avatar:"🎯"},{name:"Leo_MG",score:68,risk:34,avatar:"🔥"},{name:"Malu_BA",score:62,risk:40,avatar:"⚡"}];function Dx(t){return Dm.find(e=>t>=e.min&&t<=e.max)||Dm[0]}function CA(t){const e=t.reduce((i,r)=>i+((r==null?void 0:r.risk)||0),0),n=ac.reduce((i,r)=>i+Math.max(...r.opts.map(s=>s.risk)),0);return Math.min(100,Math.round(e/n*100))}function RA(t){const e=t.reduce((i,r)=>i+((r==null?void 0:r.pts)||0),0),n=ac.reduce((i,r)=>i+Math.max(...r.opts.map(s=>s.pts)),0);return Math.max(0,Math.round(100-e/n*100))}const lh=[{id:"hypertension",label:"Hipertensão arterial",icon:"💉",weight:15},{id:"diabetes",label:"Diabetes mellitus",icon:"🩸",weight:12},{id:"dyslipidemia",label:"Colesterol alto",icon:"🫀",weight:10},{id:"smoking",label:"Fumante / ex-fumante",icon:"🚬",weight:14},{id:"obesity",label:"Obesidade",icon:"⚖️",weight:10},{id:"sedentary",label:"Sedentarismo",icon:"🛋️",weight:8},{id:"heartAttack",label:"Infarto do miocárdio",icon:"💔",weight:20},{id:"stroke",label:"AVC / derrame",icon:"🧠",weight:18},{id:"heartFailure",label:"Insuf. cardíaca",icon:"🫁",weight:15},{id:"earlyCAD",label:"Doença cardíaca < 55a",icon:"⚡",weight:22},{id:"alcoholism",label:"Álcool excessivo",icon:"🍺",weight:8},{id:"kidneyDisease",label:"Doença renal",icon:"🫘",weight:10}],Ai=[{id:"father",label:"Pai",icon:"👨",gw:1.4},{id:"mother",label:"Mãe",icon:"👩",gw:1.4},{id:"grandpa",label:"Avô",icon:"👴",gw:.8},{id:"grandma",label:"Avó",icon:"👵",gw:.8},{id:"brother",label:"Irmão",icon:"👦",gw:1.2},{id:"sister",label:"Irmã",icon:"👧",gw:1.2}];function lc(t,e){if(!t||!t.length)return{level:"baixo",color:h.green,label:"Baixo",score:0};const n=t.reduce((s,o)=>{const a=lh.find(l=>l.id===o);return s+(a?a.weight:0)},0),i=e>=60?1.3:e>=45?1.1:1,r=Math.min(100,Math.round(n*i));return r>=60?{level:"muito_alto",color:h.red,label:"Muito Alto",score:r}:r>=40?{level:"alto",color:h.orange,label:"Alto",score:r}:r>=20?{level:"moderado",color:h.yellow,label:"Moderado",score:r}:{level:"baixo",color:h.green,label:"Baixo",score:r}}function Lx(t){let e=0,n=0;return t.forEach(i=>{const r=Ai.find(o=>o.id===i.id);if(!r||!i.factors||!i.factors.length)return;const{score:s}=lc(i.factors,i.age||50);e+=s*r.gw,n+=100*r.gw}),n?Math.min(100,Math.round(e/n*100)):0}function tf(t,e=0){const n=t.filter(r=>r.added).length,i=t.filter(r=>r.added&&r.factors&&r.factors.length>0).length;return Math.min(60,n*10)+Math.min(40,i*8)+Math.min(40,e*10)}const Ps=[{id:1,type:"open",icon:"🏃",category:"Exercício",categoryColor:h.green,question:"Como você evitaria pressão alta através da atividade física?",subtitle:"Descreva o que faria no dia a dia para se mover mais.",hint:"Pense em frequência, tipo de exercício e quanto tempo...",keywords:["exercício","exercício físico","atividade física","caminhar","caminhada","correr","corrida","esporte","academia","nadar","natação","dançar","dança","pedalar","bicicleta","ginástica","30 minutos","150 minutos","aeróbico","treinar","treino","musculação","futebol","vôlei","basquete","handebol","tênis","yoga","pilates","movimento"],minKeywords:1,points:25,bonusKeywords:["150 minutos","aeróbico","30 minutos","5 dias","atividade física","exercício físico"],bonusPoints:10,tip:"💡 A OMS recomenda 150 min/semana de atividade aeróbica. Isso equivale a 30 min por dia, 5 dias na semana!",perfect:"🏆 Resposta clínica! Exatamente o que os guidelines recomendam."},{id:2,type:"open",icon:"🥗",category:"Alimentação",categoryColor:h.yellow,question:"Que mudanças na alimentação ajudam a prevenir hipertensão?",subtitle:"O que você cortaria ou adicionaria no prato?",hint:"Pense em sal, frutas, vegetais, ultraprocessados...",keywords:["sal","sódio","fruta","frutas","vegetal","vegetais","verdura","verduras","dieta","alimentação","saudável","ultraprocessado","ultraprocessados","processado","refrigerante","açúcar","potássio","banana","feijão","grão","integral","fibra","fibras","menos sal","pouco sal","sem sal","tempero natural","DASH","mediterrânea","legumes","proteína","peixe","ômega"],minKeywords:1,points:25,bonusKeywords:["sódio","potássio","DASH","ultraprocessado","menos sal","sem sal","sódio"],bonusPoints:10,tip:"💡 A dieta DASH (Dietary Approaches to Stop Hypertension) reduz a PA em até 11 mmHg. Rica em frutas, vegetais e pobre em sódio.",perfect:"🏆 Você mencionou os pilares da dieta anti-hipertensiva!"},{id:3,type:"open",icon:"😴",category:"Sono & Estresse",categoryColor:h.teal,question:"Como o sono e o controle do estresse protegem seu coração?",subtitle:"O que você faria para dormir melhor e se estressar menos?",hint:"Pense em rotina, tempo de tela, técnicas de relaxamento...",keywords:["dormir","sono","descanso","horas de sono","8 horas","relaxar","relaxamento","meditação","meditar","respiração","ansiedade","estresse","stress","desligar","celular","tela","rotina","hora de dormir","descansar","calma","yoga","mindfulness","conversar","psicólogo","terapia","natureza","lazer","hobby","música","pausas","descompressão"],minKeywords:1,points:25,bonusKeywords:["8 horas","meditação","mindfulness","estresse","ansiedade","respiração","rotina"],bonusPoints:10,tip:"💡 Cada hora de sono a menos aumenta a PA sistólica em ~2 mmHg. Dormir 8h reduz o risco cardiovascular em 34%.",perfect:"🏆 Perfeito! Sono e gestão do estresse são pilares da saúde cardiovascular."},{id:4,type:"open",icon:"🚭",category:"Hábitos Tóxicos",categoryColor:h.orange,question:"Quais substâncias ou hábitos você evitaria para proteger sua pressão?",subtitle:"O que faz mal ao coração e às artérias?",hint:"Pense em cigarro, álcool, energéticos, drogas...",keywords:["cigarro","fumar","fumo","tabaco","álcool","bebida","beber","energético","energéticos","cafeína","droga","drogas","substância","vício","cocaína","anfetamina","corticoide","anabolizante","sal","sódio","gordura","trans","açúcar","refrigerante","tóxico","prejudicial","fazer mal","evitar","parar de fumar","não fumar","não beber"],minKeywords:1,points:25,bonusKeywords:["tabaco","cigarro","álcool","energético","anabolizante","não fumar","parar de fumar"],bonusPoints:10,tip:"💡 Fumar aumenta imediatamente a PA em 10–20 mmHg. Cada cigarro = artérias contraídas por 30 minutos.",perfect:"🏆 Você conhece os vilões cardiovasculares!"},{id:5,type:"open",icon:"👥",category:"Aliados",categoryColor:h.purple,question:"Quem são seus ALIADOS nessa batalha contra a hipertensão?",subtitle:"Cite pessoas, profissionais e recursos que podem te ajudar.",hint:"Pense em pessoas ao redor, profissionais de saúde, ambientes...",keywords:["médico","cardiologista","pediatra","enfermeiro","enfermeira","nutricionista","psicólogo","professor","educador físico","personal","família","pais","mãe","pai","amigos","amigo","equipe","escola","posto de saúde","UBS","SUS","academia","time","parceiro","parceira","apoio","parceria","rede","comunidade","app","tecnologia","PressãoCheck","farmacêutico"],minKeywords:1,points:30,bonusKeywords:["médico","cardiologista","nutricionista","educador físico","família","psicólogo","UBS","SUS"],bonusPoints:15,tip:"💡 Aliados-chave: médico/pediatra (triagem), nutricionista (dieta), educador físico (exercício), família (ambiente saudável) e você mesmo!",perfect:"🏆 Excelente! Saúde é trabalho de equipe."},{id:6,type:"open",icon:"📊",category:"Monitoramento",categoryColor:h.amber,question:"Como você monitoraria sua pressão e saberia se está em risco?",subtitle:"Quais ferramentas ou atitudes usaria para se monitorar?",hint:"Pense em medição regular, sinais de alerta, check-up...",keywords:["medir","medição","medir pressão","esfigmomanômetro","aparelho","MRPA","monitorar","acompanhar","check-up","consulta","médico","exame","sangue","colesterol","glicemia","diagnóstico","sinais","sintoma","dor de cabeça","tontura","visão","borrada","app","aplicativo","tecnologia","wearable","smartwatch","regularmente","anual","semestral","frequente","histórico","registro","anotar"],minKeywords:1,points:30,bonusKeywords:["MRPA","esfigmomanômetro","medir pressão","check-up","monitorar","regularmente","app"],bonusPoints:15,tip:"💡 O MRPA (Monitorização Residencial) é o padrão-ouro para adolescentes: 3 medições manhã e noite por 5 dias.",perfect:"🏆 Você domina o monitoramento cardiovascular!"},{id:7,type:"open",icon:"🧠",category:"Educação",categoryColor:h.navy,question:"Como você ensinaria outras pessoas sobre hipertensão?",subtitle:"Como espalharia essa informação? O que contaria?",hint:"Pense em redes sociais, conversas, escola, família...",keywords:["redes sociais","instagram","tiktok","youtube","compartilhar","postar","falar","conversar","ensinar","explicar","escola","aula","família","amigos","palestra","vídeo","conteúdo","educação","informar","conscientizar","campanha","post","história","story","viral","prevenção","consciência","alertar","divulgar","blog","podcast"],minKeywords:1,points:20,bonusKeywords:["instagram","tiktok","redes sociais","escola","conscientizar","campanha","prevenção"],bonusPoints:10,tip:"💡 Conteúdo educativo nas redes sociais é uma das formas mais eficazes de prevenção em saúde para adolescentes!",perfect:"🏆 Agente de saúde em ação!"}],Vs=[{id:"medic",name:"Dr. Coração",icon:"👨‍⚕️",color:h.teal,power:"Reduz risco herdado em 20%",unlockWords:["médico","cardiologista","pediatra","clínico"],desc:"O médico é a âncora. Ele diagnostica, trata e acompanha."},{id:"nutri",name:"Nutricionista",icon:"🥗",color:h.green,power:"Bônus +15 pts na alimentação",unlockWords:["nutricionista","dieta","alimentação","DASH","nutrição"],desc:"A dieta certa é remédio. O nutricionista é seu aliado alimentar."},{id:"prof",name:"Prof. Educação Física",icon:"🏋️",color:h.orange,power:"Bônus +15 pts no exercício",unlockWords:["educador físico","personal","professor","academia","treino","esporte"],desc:"Movimento é medicina. Prescrição de exercício é clínica."},{id:"psico",name:"Psicólogo",icon:"🧠",color:h.purple,power:"Reduz pontuação de estresse",unlockWords:["psicólogo","terapia","saúde mental","ansiedade","mindfulness","meditação"],desc:"Estresse crônico mata silenciosamente. Cuidado mental = cuidado cardiovascular."},{id:"family",name:"Família Saudável",icon:"👨‍👩‍👧",color:h.amber,power:"Bônus +20 pts no total",unlockWords:["família","pais","mãe","pai","apoio","casa","lar"],desc:"Ambiente familiar saudável é o maior protetor cardiovascular."},{id:"school",name:"Escola Aliada",icon:"🏫",color:h.navy,power:"Multiplica pontos ×1.5",unlockWords:["escola","professor","aula","educação","UBS","posto","comunidade"],desc:"A escola como espaço terapêutico: onde prevenção escala."}];function nf(t,e){const n=t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""),i=[];return e.forEach(r=>{const s=r.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");n.includes(s)&&i.push(r)}),i}function PA(t){const e=[];return Vs.forEach(n=>{nf(t,n.unlockWords).length>0&&e.push(n.id)}),e}function ft({children:t,onClick:e,color:n=h.teal,outline:i,disabled:r,style:s={},size:o="md"}){const a=o==="sm"?"6px 12px":o==="lg"?"16px 24px":"10px 18px",l=o==="sm"?12:o==="lg"?17:14,c=f=>{if(r)return;const m=f.currentTarget,u=document.createElement("span"),g=m.getBoundingClientRect(),x=Math.max(g.width,g.height)*2;u.style.cssText=`position:absolute;width:${x}px;height:${x}px;border-radius:50%;background:${i?n+"55":"#ffffff44"};left:${f.clientX-g.left-x/2}px;top:${f.clientY-g.top-x/2}px;animation:ripple .55s ease forwards;pointer-events:none;z-index:0`,m.appendChild(u),setTimeout(()=>u.remove(),560),e&&e(f)};return p.jsx("button",{onClick:c,disabled:r,style:{padding:a,fontSize:l,fontWeight:800,letterSpacing:.5,background:i?"transparent":n,color:i?n:"#000",border:`2px solid ${n}`,borderRadius:11,opacity:r?.45:1,boxShadow:i?"none":`0 0 16px ${n}44`,position:"relative",overflow:"hidden",...s},onMouseEnter:f=>{r||(f.currentTarget.style.transform="scale(1.04)",f.currentTarget.style.boxShadow=`0 0 28px ${n}77`)},onMouseLeave:f=>{f.currentTarget.style.transform="scale(1)",f.currentTarget.style.boxShadow=i?"none":`0 0 16px ${n}44`},children:t})}function Nn({label:t,color:e}){return p.jsx("span",{style:{background:`${e}22`,color:e,border:`1px solid ${e}55`,borderRadius:20,padding:"2px 10px",fontSize:11,fontWeight:800,letterSpacing:1.5,textTransform:"uppercase"},children:t})}function Jo({color:t,label:e}){return p.jsx("div",{style:{background:`${t}22`,border:`2px solid ${t}`,borderRadius:8,padding:"3px 10px",color:t,fontSize:12,fontWeight:900,boxShadow:`0 0 10px ${t}44`,whiteSpace:"nowrap"},children:e})}function pr({value:t,max:e=100,color:n,h:i=6}){return p.jsx("div",{style:{width:"100%",height:i,background:h.border,borderRadius:99,overflow:"hidden"},children:p.jsx("div",{style:{width:`${Math.min(100,t/e*100)}%`,height:"100%",background:`linear-gradient(90deg,${n}bb,${n},${n}bb)`,backgroundSize:"200% 100%",borderRadius:99,transition:"width .7s cubic-bezier(.4,0,.2,1)",boxShadow:`0 0 10px ${n}99`,animation:"shimmer 1.8s linear infinite"}})})}function fi({target:t,suffix:e="",duration:n=1200}){const[i,r]=Se.useState(0);return Se.useEffect(()=>{let s=null;const o=a=>{s||(s=a);const l=Math.min((a-s)/n,1);r(Math.round((1-Math.pow(1-l,3))*t)),l<1&&requestAnimationFrame(o)};requestAnimationFrame(o)},[t]),p.jsxs(p.Fragment,{children:[i,e]})}function DA({module:t,score:e,onBack:n}){const i={1:h.red,2:h.amber,3:h.green,4:h.red,5:h.orange,6:h.teal,quiz:h.purple},r={1:"❤️",2:"🧬",3:"🛡️",4:"🔍",5:"⚠️",6:"🏥",quiz:"🎯"},s={1:"Pressão Quest",2:"Missão Família",3:"Batalha da Prevenção",4:"Caçador de Sintomas",5:"Consequências",6:"Como Ajudar",quiz:"Quiz Final"},o=i[t]||h.white;return p.jsxs("div",{style:{position:"sticky",top:0,zIndex:200,background:`${h.bg}ee`,backdropFilter:"blur(20px)",borderBottom:`1px solid ${h.border}`,padding:"11px 14px",display:"flex",alignItems:"center",gap:10},children:[n&&p.jsx("button",{onClick:n,style:{background:"transparent",border:`1px solid ${h.border}`,borderRadius:8,padding:"4px 10px",color:h.gray,fontSize:12},children:"←"}),p.jsx("span",{style:{fontSize:18},children:r[t]}),p.jsx("span",{style:{fontFamily:"Impact,sans-serif",fontSize:16,letterSpacing:3,background:`linear-gradient(135deg,${o},${o}aa)`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"},children:s[t]}),p.jsxs("span",{style:{marginLeft:"auto",color:h.yellow,fontWeight:800,fontSize:14},children:["⭐ ",e]})]})}function LA({moduleColor:t}){const e=Se.useRef(null),n=Se.useRef(null);return Se.useEffect(()=>{const i=e.current;if(!i)return;const r=new cy,s=new Rn(60,window.innerWidth/window.innerHeight,.1,100);s.position.z=10;const o=new AA({canvas:i,alpha:!0,antialias:!1});o.setSize(window.innerWidth,window.innerHeight),o.setPixelRatio(Math.min(window.devicePixelRatio,2));const a=420,l=new Float32Array(a*3),c=new Float32Array(a*3),f=new Float32Array(a),m=new Float32Array(a),u=new Float32Array(a),g=new Je(t||"#e51b3f"),x=g.clone();for(let b=0;b<a;b++)l[b*3]=(Math.random()-.5)*22,l[b*3+1]=(Math.random()-.5)*22,l[b*3+2]=-1+Math.random()*-9,f[b]=.008+Math.random()*.022,m[b]=Math.random()*Math.PI*2,u[b]=.12+Math.random()*.88,c[b*3]=g.r*u[b],c[b*3+1]=g.g*u[b],c[b*3+2]=g.b*u[b];const T=new Yn;T.setAttribute("position",new In(l,3)),T.setAttribute("color",new In(c,3));const _=new xx({size:.18,vertexColors:!0,transparent:!0,opacity:.75,sizeAttenuation:!0}),d=new _y(T,_);r.add(d),n.current={scene:r,camera:s,renderer:o,geo:T,mat:_,positions:l,colors:c,velY:f,phases:m,brightnesses:u,COUNT:a,currentCol:x};let v,S=0;const E=()=>{v=requestAnimationFrame(E),S++;const b=T.attributes.position.array;for(let R=0;R<a;R++)b[R*3+1]+=f[R],b[R*3]+=Math.sin(S*.012+m[R])*.003,b[R*3+1]>12&&(b[R*3+1]=-12,b[R*3]=(Math.random()-.5)*22);T.attributes.position.needsUpdate=!0,o.render(r,s)};E();const C=()=>{s.aspect=window.innerWidth/window.innerHeight,s.updateProjectionMatrix(),o.setSize(window.innerWidth,window.innerHeight)};return window.addEventListener("resize",C),()=>{cancelAnimationFrame(v),window.removeEventListener("resize",C),T.dispose(),_.dispose(),o.dispose()}},[]),Se.useEffect(()=>{const i=n.current;if(!i)return;const r=new Je(t||"#e51b3f"),{currentCol:s,colors:o,brightnesses:a,COUNT:l,geo:c}=i;let f,m=0;const u=()=>{s.r+=(r.r-s.r)*.045,s.g+=(r.g-s.g)*.045,s.b+=(r.b-s.b)*.045;for(let g=0;g<l;g++)o[g*3]=s.r*a[g],o[g*3+1]=s.g*a[g],o[g*3+2]=s.b*a[g];c.attributes.color.needsUpdate=!0,++m<90&&(f=requestAnimationFrame(u))};return f=requestAnimationFrame(u),()=>cancelAnimationFrame(f)},[t]),p.jsx("canvas",{ref:e,style:{position:"fixed",top:0,left:0,width:"100%",height:"100%",zIndex:0,pointerEvents:"none"}})}function IA({onStart:t,playerName:e}){return p.jsxs("div",{style:{padding:"20px 16px",display:"flex",flexDirection:"column",gap:20,animation:"fadeUp .4s ease"},children:[p.jsxs("div",{style:{textAlign:"center"},children:[p.jsx("div",{style:{fontSize:80,animation:"hb 1.4s ease infinite"},children:"❤️"}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:44,letterSpacing:4,background:`linear-gradient(135deg,${h.red},${h.orange})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",lineHeight:1},children:"PRESSÃO"}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:28,letterSpacing:8,color:h.gray,marginBottom:8},children:"QUEST"}),p.jsx(Nn,{label:"6 Módulos",color:h.red})]}),p.jsx("div",{style:{background:h.card,border:`1px solid ${h.borderHi}`,borderRadius:16,padding:18},children:p.jsxs("p",{style:{color:h.grayLt,fontSize:14,lineHeight:1.8,margin:0},children:["Um game completo sobre hipertensão em ",p.jsx("strong",{style:{color:h.white},children:"6 módulos"}),": descubra seu risco, mapeie sua família, aprenda a prevenir, identifique sintomas e muito mais!"]})}),p.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8},children:[["❤️","Módulo 1","Quiz de Risco",h.red],["🧬","Módulo 2","Família",h.amber],["🛡️","Módulo 3","Prevenção",h.green],["🔍","Módulo 4","Sintomas",h.red],["⚠️","Módulo 5","Consequências",h.orange],["🏥","Módulo 6","Como Ajudar",h.teal]].map(([n,i,r,s])=>p.jsxs("div",{style:{background:h.surface,border:`1px solid ${s}22`,borderRadius:12,padding:"10px 6px",textAlign:"center"},children:[p.jsx("div",{style:{fontSize:22},children:n}),p.jsx("div",{style:{color:s,fontWeight:800,fontSize:11},children:i}),p.jsx("div",{style:{color:h.grayDk,fontSize:10},children:r})]},i))}),p.jsxs("div",{style:{background:h.surface,border:`1px solid ${h.border}`,borderRadius:14,padding:14},children:[p.jsx("div",{style:{color:h.gray,fontSize:11,fontWeight:700,letterSpacing:2,marginBottom:10},children:"🏅 TOP JOGADORES"}),bA.slice(0,4).map((n,i)=>{const r=Dx(n.risk);return p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,padding:"6px 0",borderBottom:i<3?`1px solid ${h.border}`:"none"},children:[p.jsx("span",{style:{fontSize:16,width:24,textAlign:"center"},children:["🥇","🥈","🥉","#4"][i]}),p.jsx("span",{style:{fontSize:16},children:n.avatar}),p.jsx("span",{style:{flex:1,color:h.grayLt,fontSize:13,fontWeight:600},children:n.name}),p.jsx("span",{style:{color:n.score>=80?h.green:n.score>=60?h.yellow:h.red,fontFamily:"Impact,sans-serif",fontSize:16},children:n.score}),p.jsx(Jo,{color:r.rankColor,label:r.rank})]},n.name)})]}),p.jsx(ft,{onClick:t,color:h.red,size:"lg",style:{width:"100%"},children:"INICIAR QUEST ▶"}),p.jsx("p",{style:{color:h.grayDk,fontSize:11,textAlign:"center"},children:"⚕️ Ferramenta educativa — não substitui diagnóstico médico"})]})}function NA({onConfirm:t}){const[e,n]=Se.useState("");return p.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",padding:"48px 16px",gap:20,animation:"fadeUp .4s ease"},children:[p.jsx("div",{style:{fontSize:60},children:"🎮"}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:26,letterSpacing:4,color:h.white,textAlign:"center"},children:"COMO TE CHAMAS?"}),p.jsx("input",{type:"text",value:e,onChange:i=>n(i.target.value),placeholder:"Nickname...",maxLength:16,style:{width:"100%",maxWidth:320,padding:"13px 16px",background:h.surface,border:`2px solid ${h.borderHi}`,borderRadius:13,color:h.white,fontSize:18,textAlign:"center",outline:"none",fontFamily:"Impact,sans-serif",letterSpacing:2},onFocus:i=>i.target.style.borderColor=h.red,onBlur:i=>i.target.style.borderColor=h.borderHi,onKeyDown:i=>i.key==="Enter"&&t(e||"Anônimo")}),p.jsx(ft,{onClick:()=>t(e||"Anônimo"),color:h.red,size:"lg",style:{width:"100%",maxWidth:320},children:"ENTRAR →"}),p.jsx("button",{onClick:()=>t("Anônimo"),style:{background:"transparent",border:"none",color:h.grayDk,fontSize:13},children:"Jogar anônimo"})]})}function UA({questions:t,onFinish:e}){const[n,i]=Se.useState(0),[r,s]=Se.useState(Array(t.length).fill(null)),[o,a]=Se.useState(null),l={"🍔 Alimentação":h.orange,"🧂 Sal":h.yellow,"🏃 Exercício":h.green,"😴 Sono":h.teal,"📱 Tela":h.purple,"😤 Estresse":h.red,"⚖️ Peso":h.orange,"🧬 Família":h.teal,"🥤 Bebidas":h.yellow,"🩺 Saúde":h.green},c=t[n],f=l[c.cat]||h.white,m=(u,g)=>{const x=[...r];x[n]=g,s(x),a(u),setTimeout(()=>{n<t.length-1?(i(T=>T+1),a(null)):e(x)},600)};return p.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:14,animation:"slideIn .35s ease"},children:[p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[p.jsx(Nn,{label:c.cat,color:f}),p.jsxs("span",{style:{color:h.gray,fontSize:13,marginLeft:"auto"},children:[n+1,"/",t.length]})]}),p.jsx(pr,{value:n,max:t.length,color:f}),p.jsxs("div",{style:{background:h.card,border:`1px solid ${f}33`,borderRadius:16,padding:18,boxShadow:`0 0 20px ${f}12`},children:[p.jsx("p",{style:{color:h.white,fontSize:17,fontWeight:800,lineHeight:1.4,margin:"0 0 8px"},children:c.q}),p.jsx("p",{style:{color:h.gray,fontSize:13,margin:0,lineHeight:1.5},children:c.sub})]}),p.jsx("div",{style:{display:"flex",flexDirection:"column",gap:9},children:c.opts.map((u,g)=>{const x=o===g,T=[h.green,h.teal,h.yellow,h.red][g];return p.jsxs("button",{onClick:()=>m(g,u),style:{display:"flex",alignItems:"center",gap:12,padding:"13px 15px",background:x?`${T}22`:h.surface,border:`2px solid ${x?T:h.border}`,borderRadius:13,textAlign:"left",boxShadow:x?`0 0 18px ${T}44`:"none"},onMouseEnter:_=>{x||(_.currentTarget.style.border=`2px solid ${T}55`,_.currentTarget.style.background=`${T}0d`)},onMouseLeave:_=>{x||(_.currentTarget.style.border=`2px solid ${h.border}`,_.currentTarget.style.background=h.surface)},children:[p.jsx("div",{style:{width:30,height:30,borderRadius:8,flexShrink:0,background:x?T:`${T}22`,border:`2px solid ${T}`,display:"flex",alignItems:"center",justifyContent:"center",color:x?"#000":T,fontWeight:900,fontSize:13},children:x?"✓":String.fromCharCode(65+g)}),p.jsx("span",{style:{color:x?h.white:h.grayLt,fontWeight:x?700:500,fontSize:14,lineHeight:1.4},children:u.t}),x&&p.jsx("span",{style:{marginLeft:"auto",color:T,fontSize:11,fontWeight:700,flexShrink:0},children:u.risk===0?"✅ seguro":`⚠️ +${u.risk}%`})]},g)})})]})}function FA({answers:t,score:e,risk:n,playerName:i,onNext:r}){const s=Dx(n),[o,a]=Se.useState(0);Se.useEffect(()=>{const c=setTimeout(()=>a(1),800),f=setTimeout(()=>a(2),2e3);return()=>{clearTimeout(c),clearTimeout(f)}},[]);const l=t.map((c,f)=>({q:ac[f],a:c,risk:(c==null?void 0:c.risk)||0})).sort((c,f)=>f.risk-c.risk).slice(0,3);return p.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:18,animation:"fadeUp .4s ease"},children:[p.jsxs("div",{style:{textAlign:"center",background:`${s.color}11`,border:`1px solid ${s.color}33`,borderRadius:20,padding:"24px 16px",boxShadow:`0 0 40px ${s.color}18`},children:[p.jsx("div",{style:{fontSize:64,marginBottom:8},children:s.emoji}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:44,color:s.rankColor,filter:`drop-shadow(0 0 12px ${s.rankColor})`,lineHeight:1},children:s.rank}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:20,color:s.color,letterSpacing:2,margin:"8px 0"},children:s.title}),p.jsx("p",{style:{color:h.grayLt,fontSize:14,lineHeight:1.6,margin:0},children:s.desc})]}),o>=1&&p.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,animation:"popIn .4s ease"},children:[p.jsxs("div",{style:{background:h.card,border:`1px solid ${h.green}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"},children:[p.jsx("div",{style:{color:h.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6},children:"PONTUAÇÃO"}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:48,color:e>=70?h.green:e>=50?h.yellow:h.red,lineHeight:1,filter:`drop-shadow(0 0 8px ${e>=70?h.green:e>=50?h.yellow:h.red})`},children:p.jsx(fi,{target:e})}),p.jsx("div",{style:{color:h.gray,fontSize:12},children:"de 100 pts"})]}),p.jsxs("div",{style:{background:h.card,border:`1px solid ${s.color}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"},children:[p.jsx("div",{style:{color:h.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6},children:"RISCO DE HAS"}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:48,color:s.color,lineHeight:1,filter:`drop-shadow(0 0 8px ${s.color})`},children:p.jsx(fi,{target:n,suffix:"%"})}),p.jsx("div",{style:{color:h.gray,fontSize:12},children:"probabilidade"})]})]}),o>=2&&p.jsxs(p.Fragment,{children:[p.jsxs("div",{style:{background:h.surface,border:`1px solid ${h.border}`,borderRadius:14,padding:16,animation:"fadeUp .4s ease"},children:[p.jsx("div",{style:{color:h.gray,fontSize:11,fontWeight:700,letterSpacing:2,marginBottom:12},children:"📊 MAIORES RISCOS"}),l.map(({q:c,a:f,risk:m})=>p.jsxs("div",{style:{marginBottom:10},children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:4},children:[p.jsx("span",{style:{color:h.grayLt,fontSize:13},children:c.cat}),p.jsxs("span",{style:{color:m>15?h.red:h.yellow,fontWeight:700,fontSize:13},children:["+",m,"%"]})]}),p.jsx(pr,{value:m,max:30,color:m>15?h.red:h.yellow})]},c.id))]}),p.jsxs("div",{style:{background:`${s.color}11`,border:`1px solid ${s.color}33`,borderRadius:14,padding:14},children:[p.jsx("div",{style:{color:s.color,fontWeight:800,fontSize:13,marginBottom:6},children:"💡 O que fazer agora:"}),p.jsx("p",{style:{color:h.grayLt,fontSize:14,margin:0,lineHeight:1.6},children:s.tip})]}),p.jsxs("div",{style:{background:`linear-gradient(135deg,${h.amber}11,${h.teal}11)`,border:`1px solid ${h.amber}44`,borderRadius:18,padding:20,textAlign:"center"},children:[p.jsx("div",{style:{fontSize:40,marginBottom:8,animation:"float 2s ease infinite"},children:"🔓"}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:16,letterSpacing:4,color:h.amber,marginBottom:6},children:"MÓDULO 2 DESBLOQUEADO!"}),p.jsx("p",{style:{color:h.grayLt,fontSize:14,lineHeight:1.6,margin:"0 0 14px"},children:"Agora mapeie sua família e descubra o risco genético que você carrega!"}),p.jsx(ft,{onClick:r,color:h.amber,size:"lg",style:{width:"100%",color:"#000"},children:"🧬 MISSÃO FAMÍLIA →"})]})]})]})}function Lm(){return Ai.map(t=>({id:t.id,factors:[],age:null,deceased:!1,visited:!1}))}function OA({members:t,onEdit:e,onFinish:n}){const i=t.filter(o=>o.visited).length,r=t.filter(o=>o.factors&&o.factors.length>0).length,s=Math.min(60,i*10)+Math.min(40,r*8);return p.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:16,animation:"fadeUp .4s ease"},children:[p.jsxs("div",{children:[p.jsx(Nn,{label:"Módulo 2",color:h.amber}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:22,color:h.white,letterSpacing:2,marginTop:6},children:"MISSÃO FAMÍLIA"}),p.jsx("div",{style:{color:h.gray,fontSize:13,marginTop:4},children:"Selecione um familiar para informar os fatores de saúde dele"})]}),i>0&&p.jsxs("div",{style:{background:`${h.amber}11`,border:`1px solid ${h.amber}44`,borderRadius:12,padding:"10px 14px",display:"flex",alignItems:"center",gap:10},children:[p.jsx("span",{style:{fontSize:22},children:"✅"}),p.jsxs("div",{style:{flex:1},children:[p.jsxs("div",{style:{color:h.white,fontWeight:800,fontSize:14},children:[i," de ",Ai.length," familiares configurados"]}),p.jsx("div",{style:{color:h.gray,fontSize:12},children:"Pontuação atual de explorador"})]}),p.jsxs("span",{style:{fontFamily:"Impact,sans-serif",fontSize:20,color:h.yellow},children:["+",s," pts"]})]}),p.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:Ai.map(o=>{const a=t.find(f=>f.id===o.id),l=(a==null?void 0:a.factors)&&a.factors.length>0,c=l?lc(a.factors,a.age||50):null;return p.jsxs("button",{onClick:()=>e(o.id),style:{display:"flex",alignItems:"center",gap:14,padding:"14px 16px",background:a!=null&&a.visited?`${h.amber}11`:h.surface,border:`2px solid ${a!=null&&a.visited?h.amber+"55":h.border}`,borderRadius:14,textAlign:"left",boxShadow:a!=null&&a.visited?`0 0 12px ${h.amber}22`:"none"},children:[p.jsx("span",{style:{fontSize:32,flexShrink:0},children:o.icon}),p.jsxs("div",{style:{flex:1,minWidth:0},children:[p.jsx("div",{style:{fontWeight:800,fontSize:16,color:h.white},children:o.label}),p.jsx("div",{style:{fontSize:12,color:h.gray,marginTop:2},children:l?p.jsxs("span",{style:{color:c.color},children:[c.label," risco · ",a.factors.length," fator",a.factors.length>1?"es":""]}):a!=null&&a.visited?"Sem fatores registrados":"Toque para configurar"})]}),l&&p.jsx(Jo,{color:c.color,label:c.score+"%"}),p.jsx("span",{style:{color:h.amber,fontSize:20,flexShrink:0},children:a!=null&&a.visited?"✏️":"›"})]},o.id)})}),p.jsx(ft,{onClick:n,disabled:i===0,color:h.amber,size:"lg",style:{width:"100%",color:"#000"},children:"🏁 FINALIZAR MÓDULO 2"})]})}function kA({member:t,memberDef:e,onSave:n,onBack:i}){const[r,s]=Se.useState(t.factors||[]),[o,a]=Se.useState(t.age||""),[l,c]=Se.useState(t.deceased||!1),f=g=>s(x=>x.includes(g)?x.filter(T=>T!==g):[...x,g]),m=lc(r,parseInt(o)||50),u=[{label:"🩺 Condições",ids:["hypertension","diabetes","dyslipidemia","kidneyDisease"]},{label:"💔 Eventos CV",ids:["heartAttack","stroke","heartFailure","earlyCAD"]},{label:"🚩 Comportamentais",ids:["smoking","obesity","sedentary","alcoholism"]}];return p.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:14,animation:"slideIn .35s ease"},children:[p.jsx("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:4},children:p.jsx("button",{onClick:i,style:{background:"transparent",border:`1px solid ${h.border}`,borderRadius:8,padding:"4px 10px",color:h.gray,fontSize:12},children:"← Voltar"})}),p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[p.jsx("span",{style:{fontSize:44},children:e.icon}),p.jsxs("div",{children:[p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:22,color:h.white,letterSpacing:2},children:e.label.toUpperCase()}),p.jsxs("div",{style:{color:h.gray,fontSize:12},children:["Peso genético: ",p.jsxs("strong",{style:{color:h.amber},children:["×",e.gw]})]})]})]}),p.jsxs("div",{style:{display:"flex",gap:10},children:[p.jsxs("label",{style:{flex:1,color:h.gray,fontSize:13},children:["Idade",p.jsx("input",{type:"number",value:o,onChange:g=>a(g.target.value),placeholder:"Ex: 52",min:"1",max:"110",style:{display:"block",width:"100%",marginTop:5,padding:"9px 11px",background:h.surface,border:`1px solid ${h.borderHi}`,borderRadius:9,color:h.white,fontSize:15,outline:"none"}})]}),p.jsxs("div",{style:{flex:1},children:[p.jsx("div",{style:{color:h.gray,fontSize:13,marginBottom:5},children:"Status"}),p.jsx("button",{onClick:()=>c(g=>!g),style:{width:"100%",padding:"9px 11px",background:l?`${h.red}22`:h.surface,border:`1px solid ${l?h.red+"66":h.borderHi}`,borderRadius:9,color:l?h.red:h.gray,fontWeight:700,fontSize:13},children:l?"💀 Falecido":"❤️ Vivo"})]})]}),p.jsxs("div",{style:{background:`${m.color}11`,border:`1px solid ${m.color}33`,borderRadius:13,padding:"11px 14px",display:"flex",alignItems:"center",gap:12},children:[p.jsxs("div",{style:{textAlign:"center",flexShrink:0},children:[p.jsx("div",{style:{color:h.gray,fontSize:10,fontWeight:700},children:"RISCO CV"}),p.jsxs("div",{style:{fontFamily:"Impact,sans-serif",fontSize:28,color:m.color,filter:`drop-shadow(0 0 6px ${m.color})`},children:[m.score,"%"]}),p.jsx(Jo,{color:m.color,label:m.label})]}),p.jsx("p",{style:{color:h.grayLt,fontSize:13,lineHeight:1.6,margin:0},children:r.length===0?"Marque os fatores para calcular.":`${r.length} fator${r.length>1?"es":""} identificado${r.length>1?"s":""}.`})]}),u.map(g=>p.jsxs("div",{children:[p.jsx("div",{style:{color:h.grayLt,fontSize:13,fontWeight:700,marginBottom:7},children:g.label}),p.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:g.ids.map(x=>{const T=lh.find(d=>d.id===x),_=r.includes(x);return p.jsxs("button",{onClick:()=>f(x),style:{display:"flex",alignItems:"center",gap:11,padding:"9px 13px",background:_?`${h.redL}15`:h.surface,border:`1.5px solid ${_?h.redL+"66":h.border}`,borderRadius:10,textAlign:"left",boxShadow:_?`0 0 12px ${h.redL}22`:"none"},onMouseEnter:d=>{_||(d.currentTarget.style.border=`1.5px solid ${h.borderHi}`)},onMouseLeave:d=>{_||(d.currentTarget.style.border=`1.5px solid ${h.border}`)},children:[p.jsx("span",{style:{fontSize:18,flexShrink:0},children:T.icon}),p.jsx("span",{style:{color:_?h.white:h.grayLt,fontWeight:_?700:500,fontSize:14,flex:1},children:T.label}),p.jsxs("span",{style:{color:h.grayDk,fontSize:11},children:["+",T.weight]}),_&&p.jsx("span",{style:{color:h.redL,fontSize:14},children:"✓"})]},x)})})]},g.label)),p.jsx(ft,{onClick:()=>n({...t,factors:r,age:parseInt(o)||50,deceased:l,visited:!0}),color:m.level==="muito_alto"||m.level==="alto"?h.orange:h.green,size:"lg",style:{width:"100%",color:"#000"},children:"💾 SALVAR E VOLTAR À LISTA"})]})}function zA({members:t,onEdit:e,onFinish:n,playerRisk:i,extraMembers:r}){const s=t.filter(u=>u.added),o=Lx(s),a=tf(s,(r||[]).length),l=o>60?h.red:o>40?h.orange:o>20?h.yellow:h.green,c=Math.min(100,Math.round(i*.5+o*.5)),f=c>50?h.red:c>30?h.orange:c>15?h.yellow:h.green,m={paterno:s.filter(u=>{var g;return((g=Ai.find(x=>x.id===u.id))==null?void 0:g.side)==="paterno"}),materno:s.filter(u=>{var g;return((g=Ai.find(x=>x.id===u.id))==null?void 0:g.side)==="materno"}),direto:s.filter(u=>{var g;return((g=Ai.find(x=>x.id===u.id))==null?void 0:g.side)==="direto"})};return p.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:16,animation:"fadeUp .4s ease"},children:[p.jsxs("div",{children:[p.jsx(Nn,{label:"Árvore Familiar",color:h.amber}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:20,color:h.white,letterSpacing:2,marginTop:6},children:"MAPA CARDIOVASCULAR"})]}),p.jsxs("div",{style:{background:`${l}11`,border:`1px solid ${l}33`,borderRadius:16,padding:18,boxShadow:`0 0 24px ${l}15`},children:[p.jsx("div",{style:{color:h.gray,fontSize:11,fontWeight:700,letterSpacing:2,marginBottom:12},children:"RISCO GENÉTICO HERDADO"}),p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:16,marginBottom:12},children:[p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:52,color:l,filter:`drop-shadow(0 0 10px ${l})`,flexShrink:0},children:p.jsx(fi,{target:o,suffix:"%"})}),p.jsxs("div",{style:{flex:1},children:[p.jsxs("div",{style:{color:h.grayLt,fontSize:12,marginBottom:4},children:["Risco pessoal: ",p.jsxs("strong",{style:{color:h.teal},children:[i,"%"]})]}),p.jsx(pr,{value:i,max:100,color:h.teal,h:5}),p.jsxs("div",{style:{color:h.grayLt,fontSize:12,margin:"8px 0 4px"},children:["Risco combinado: ",p.jsxs("strong",{style:{color:f},children:[c,"%"]})]}),p.jsx(pr,{value:c,max:100,color:f,h:7})]})]}),p.jsx("p",{style:{color:h.grayLt,fontSize:13,lineHeight:1.6,margin:0},children:o>60?"🚨 Alto risco genético. Consulte um médico para triagem precoce.":o>40?"⚠️ Risco familiar elevado. Monitoramento regular essencial.":o>20?"📊 Risco moderado. Hábitos saudáveis podem quebrar esse ciclo.":"✅ Bom perfil familiar! Continue monitorando."})]}),p.jsxs("div",{style:{background:h.surface,border:`1px solid ${h.yellow}33`,borderRadius:13,padding:"12px 14px",display:"flex",alignItems:"center",gap:12},children:[p.jsx("span",{style:{fontSize:28},children:"🏅"}),p.jsxs("div",{style:{flex:1},children:[p.jsx("div",{style:{color:h.white,fontWeight:800,fontSize:14},children:"Pontuação de Explorador"}),p.jsxs("div",{style:{color:h.gray,fontSize:12},children:[s.length+(r||[]).length," mapeados"]})]}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:28,color:h.yellow,filter:`drop-shadow(0 0 8px ${h.yellow})`},children:a})]}),[{key:"paterno",label:"👨 Lado Paterno",color:h.navy},{key:"materno",label:"👩 Lado Materno",color:h.purple},{key:"direto",label:"👫 1º Grau",color:h.teal}].map(({key:u,label:g,color:x})=>m[u].length>0&&p.jsxs("div",{children:[p.jsx("div",{style:{color:h.grayLt,fontSize:13,fontWeight:700,marginBottom:7},children:g}),p.jsx("div",{style:{display:"flex",flexDirection:"column",gap:7},children:m[u].map(T=>{const _=Ai.find(S=>S.id===T.id),d=lc(T.factors,T.age||50),v=T.factors&&T.factors.length>0;return p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,padding:"10px 13px",background:v?`${d.color}0d`:h.surface,border:`1px solid ${v?d.color+"44":h.border}`,borderRadius:11},children:[p.jsx("span",{style:{fontSize:24,flexShrink:0},children:_.icon}),p.jsxs("div",{style:{flex:1,minWidth:0},children:[p.jsxs("div",{style:{color:h.white,fontWeight:700,fontSize:13},children:[_.label," ",T.deceased?"💀":""," ",T.age?`· ${T.age}a`:""]}),p.jsx("div",{style:{color:h.gray,fontSize:11},children:v?T.factors.map(S=>{var E;return(E=lh.find(C=>C.id===S))==null?void 0:E.icon}).join(" "):"Sem fatores"})]}),v?p.jsx(Jo,{color:d.color,label:d.label}):p.jsx(Nn,{label:"Sem dados",color:h.grayDk}),p.jsx("button",{onClick:()=>e(T.id),style:{background:"transparent",border:`1px solid ${h.borderHi}`,borderRadius:7,padding:"3px 9px",color:h.gray,fontSize:12},children:"✏️"})]},T.id)})})]},u)),p.jsxs("div",{style:{background:`linear-gradient(135deg,${h.green}11,${h.teal}11)`,border:`1px solid ${h.green}44`,borderRadius:18,padding:20,textAlign:"center"},children:[p.jsx("div",{style:{fontSize:40,marginBottom:8,animation:"float 2s ease infinite"},children:"🔓"}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:16,letterSpacing:4,color:h.green,marginBottom:6},children:"MÓDULO 3 DESBLOQUEADO!"}),p.jsx("p",{style:{color:h.grayLt,fontSize:14,lineHeight:1.6,margin:"0 0 14px"},children:"Hora de lutar contra a hipertensão! Prove que sabe como se prevenir."}),p.jsx(ft,{onClick:n,color:h.green,size:"lg",style:{width:"100%",color:"#000"},children:"🛡️ BATALHA DA PREVENÇÃO →"})]})]})}function BA({playerRisk:t,onStart:e}){return p.jsxs("div",{style:{padding:"20px 16px",display:"flex",flexDirection:"column",gap:20,animation:"fadeUp .4s ease"},children:[p.jsxs("div",{style:{textAlign:"center"},children:[p.jsx("div",{style:{fontSize:72,animation:"float 2s ease infinite"},children:"🛡️"}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:34,letterSpacing:4,background:`linear-gradient(135deg,${h.green},${h.teal})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",lineHeight:1},children:"BATALHA DA"}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:34,letterSpacing:4,color:h.white},children:"PREVENÇÃO"}),p.jsx("div",{style:{color:h.gray,fontSize:14,marginTop:8},children:"Módulo 3 · O mais desafiador"})]}),p.jsxs("div",{style:{background:`${h.green}11`,border:`1px solid ${h.green}33`,borderRadius:16,padding:18},children:[p.jsx("div",{style:{color:h.green,fontSize:13,fontWeight:800,letterSpacing:2,marginBottom:10},children:"⚔️ COMO FUNCIONA"}),[["✍️","Escreva com suas palavras","Cada pergunta tem uma caixa de texto livre — responda naturalmente."],["🔑","Palavras-chave desbloqueiam pontos","O sistema reconhece as respostas certas automaticamente."],["⚡","Combos multiplicam pontos","Palavras bônus valem mais. Acumule combos!"],["🤝","Desbloqueie Aliados","Mencione os aliados certos para ganhar cartas especiais."]].map(([n,i,r])=>p.jsxs("div",{style:{display:"flex",gap:12,marginBottom:10,alignItems:"flex-start"},children:[p.jsx("span",{style:{fontSize:20,flexShrink:0,marginTop:1},children:n}),p.jsxs("div",{children:[p.jsx("div",{style:{color:h.white,fontWeight:700,fontSize:14},children:i}),p.jsx("div",{style:{color:h.gray,fontSize:12,lineHeight:1.5},children:r})]})]},i))]}),p.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10},children:[["🎯","7 Desafios","crescentes"],["🤝","6 Aliados","desbloqueáveis"],["🏆","200+ pts","possíveis"]].map(([n,i,r])=>p.jsxs("div",{style:{background:h.surface,border:`1px solid ${h.border}`,borderRadius:12,padding:"12px 8px",textAlign:"center"},children:[p.jsx("div",{style:{fontSize:22},children:n}),p.jsx("div",{style:{color:h.white,fontWeight:800,fontSize:14},children:i}),p.jsx("div",{style:{color:h.grayDk,fontSize:11},children:r})]},i))}),p.jsx(ft,{onClick:e,color:h.green,size:"lg",style:{width:"100%",color:"#000",fontSize:18},children:"⚔️ INICIAR BATALHA →"})]})}function HA({challenge:t,onSubmit:e,challengeIndex:n,totalChallenges:i,unlockedAllies:r,combo:s}){const[o,a]=Se.useState(""),[l,c]=Se.useState(!1),[f,m]=Se.useState(null),[u,g]=Se.useState(!1),[x,T]=Se.useState(null),_=Se.useRef(null),d=()=>{if(!o.trim()||l)return;const S=nf(o,t.keywords),E=nf(o,t.bonusKeywords),C=PA(o),b=S.length>=t.minKeywords;if(!b){g(!0),setTimeout(()=>g(!1),600);return}const R=b?t.points:0,M=E.length>0?t.bonusPoints:0,P=s>=3?1.5:s>=2?1.25:1,L=Math.round((R+M)*P);m({hit:b,found:S,bonus:E,newAllies:C,total:L,basePoints:R,bonusPoints:M,comboMultiplier:P}),c(!0),T(L)},v=o.trim().split(/\s+/).filter(Boolean).length;return o.length,p.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:14,animation:"slideIn .35s ease"},children:[p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[p.jsx(Nn,{label:t.category,color:t.categoryColor}),p.jsxs("span",{style:{color:h.gray,fontSize:13,marginLeft:"auto"},children:[n+1,"/",i]}),s>=2&&p.jsxs("span",{style:{background:`${h.orange}22`,color:h.orange,border:`1px solid ${h.orange}44`,borderRadius:20,padding:"2px 10px",fontSize:12,fontWeight:800,animation:"float 1s ease infinite"},children:["×",s," COMBO!"]})]}),p.jsx(pr,{value:n,max:i,color:t.categoryColor}),r.length>0&&p.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:r.map(S=>{const E=Vs.find(C=>C.id===S);return E?p.jsxs("div",{style:{background:`${E.color}22`,border:`1px solid ${E.color}44`,borderRadius:10,padding:"5px 10px",display:"flex",alignItems:"center",gap:6,animation:"popIn .3s ease"},children:[p.jsx("span",{style:{fontSize:16},children:E.icon}),p.jsx("span",{style:{color:E.color,fontSize:12,fontWeight:700},children:E.name})]},S):null})}),p.jsxs("div",{style:{background:h.card,border:`1px solid ${t.categoryColor}33`,borderRadius:16,padding:18,boxShadow:`0 0 24px ${t.categoryColor}10`},children:[p.jsx("div",{style:{fontSize:40,marginBottom:8},children:t.icon}),p.jsx("p",{style:{color:h.white,fontSize:17,fontWeight:800,lineHeight:1.4,margin:"0 0 8px"},children:t.question}),p.jsx("p",{style:{color:h.gray,fontSize:13,margin:0,lineHeight:1.5},children:t.subtitle})]}),l?p.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12,animation:"popIn .4s ease"},children:[p.jsxs("div",{style:{background:f!=null&&f.hit?`${h.green}15`:`${h.red}15`,border:`2px solid ${f!=null&&f.hit?h.green:h.red}55`,borderRadius:16,padding:18},children:[p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:28,color:f!=null&&f.hit?h.green:h.red,marginBottom:8,filter:`drop-shadow(0 0 8px ${f!=null&&f.hit?h.green:h.red})`},children:f!=null&&f.hit?"✅ ACERTOU!":"❌ TENTE NOVAMENTE"}),(f==null?void 0:f.hit)&&p.jsxs(p.Fragment,{children:[p.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap",marginBottom:10},children:[f.found.map(S=>p.jsxs("span",{style:{background:`${h.green}22`,color:h.green,border:`1px solid ${h.green}55`,borderRadius:20,padding:"3px 10px",fontSize:12,fontWeight:700,animation:"popIn .3s ease"},children:["✓ ",S]},S)),f.bonus.map(S=>p.jsxs("span",{style:{background:`${h.yellow}22`,color:h.yellow,border:`1px solid ${h.yellow}55`,borderRadius:20,padding:"3px 10px",fontSize:12,fontWeight:700,animation:"popIn .3s ease"},children:["⭐ ",S]},S))]}),p.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap",marginBottom:10},children:[p.jsxs("div",{style:{color:h.grayLt,fontSize:13},children:["Base: ",p.jsxs("strong",{style:{color:h.white},children:["+",f.basePoints]})]}),f.bonus.length>0&&p.jsxs("div",{style:{color:h.yellow,fontSize:13},children:["Bônus: ",p.jsxs("strong",{children:["+",f.bonusPoints]})]}),f.comboMultiplier>1&&p.jsxs("div",{style:{color:h.orange,fontSize:13},children:["Combo ×",f.comboMultiplier,": ",p.jsxs("strong",{children:["×",f.comboMultiplier]})]}),p.jsxs("div",{style:{fontFamily:"Impact,sans-serif",fontSize:18,color:h.yellow,marginLeft:"auto"},children:["= +",f.total," pts!"]})]}),f.newAllies.length>0&&p.jsx("div",{style:{borderTop:`1px solid ${h.border}`,paddingTop:10,marginTop:6},children:f.newAllies.map(S=>{const E=Vs.find(C=>C.id===S);return E?p.jsxs("div",{style:{display:"flex",gap:10,alignItems:"center",animation:"popIn .4s ease"},children:[p.jsx("span",{style:{fontSize:28},children:E.icon}),p.jsxs("div",{children:[p.jsxs("div",{style:{color:E.color,fontWeight:800,fontSize:14},children:["🔓 ",E.name," desbloqueado!"]}),p.jsx("div",{style:{color:h.gray,fontSize:12},children:E.power})]})]},S):null})}),f.bonus.length>0&&p.jsx("p",{style:{color:h.yellow,fontSize:13,margin:"8px 0 0",fontWeight:700},children:t.perfect})]})]}),p.jsx("div",{style:{background:h.surface,borderLeft:`4px solid ${t.categoryColor}`,borderRadius:"0 12px 12px 0",padding:"12px 14px"},children:p.jsx("p",{style:{color:h.grayLt,fontSize:13,lineHeight:1.7,margin:0},children:t.tip})}),p.jsx(ft,{onClick:()=>e({text:o,found:(f==null?void 0:f.found)||[],bonus:(f==null?void 0:f.bonus)||[],newAllies:(f==null?void 0:f.newAllies)||[],total:(f==null?void 0:f.total)||0,hit:(f==null?void 0:f.hit)||!1}),color:t.categoryColor,size:"lg",style:{width:"100%",color:"#000"},children:n<i-1?"PRÓXIMA PERGUNTA →":"🏁 FINALIZAR MÓDULO 3"})]}):p.jsxs("div",{style:{animation:u?"shake .5s ease":"none"},children:[p.jsxs("div",{style:{color:h.gray,fontSize:12,marginBottom:8,display:"flex",justifyContent:"space-between"},children:[p.jsx("span",{children:"✍️ Escreva sua resposta (mínimo 3 palavras)"}),p.jsxs("span",{style:{color:v>=3?h.green:h.grayDk},children:[v," pal."]})]}),p.jsx("textarea",{value:o,onChange:S=>a(S.target.value),ref:_,placeholder:t.hint,rows:4,style:{width:"100%",padding:"13px 15px",background:h.surface,border:`2px solid ${o.length>10?t.categoryColor+"55":h.borderHi}`,borderRadius:14,color:h.white,fontSize:15,lineHeight:1.6,resize:"vertical",outline:"none",fontFamily:"inherit",boxShadow:o.length>10?`0 0 16px ${t.categoryColor}22`:"none"},onFocus:S=>S.target.style.borderColor=t.categoryColor+"88",onBlur:S=>S.target.style.borderColor=o.length>10?t.categoryColor+"55":h.borderHi}),p.jsxs("div",{style:{display:"flex",gap:10,marginTop:10,alignItems:"center"},children:[p.jsx("div",{style:{flex:1,height:4,background:h.border,borderRadius:99,overflow:"hidden"},children:p.jsx("div",{style:{width:`${Math.min(100,v/8*100)}%`,height:"100%",background:v>=3?t.categoryColor:h.grayDk,borderRadius:99,transition:"width .3s"}})}),p.jsx(ft,{onClick:d,disabled:v<2,color:t.categoryColor,size:"lg",style:{color:"#000",minWidth:120},children:"ENVIAR ⚡"})]})]})]})}function VA({responses:t,onBack:e}){const[n,i]=Se.useState(null),r=[...new Set(t.flatMap(o=>o.found||[]))],s=[...new Set(t.flatMap(o=>o.newAllies||[]))];return p.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:16,animation:"fadeUp .4s ease"},children:[p.jsxs("div",{children:[p.jsx(Nn,{label:"Compêndio",color:h.teal}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:20,color:h.white,letterSpacing:2,marginTop:6},children:"SUAS RESPOSTAS"})]}),p.jsxs("div",{style:{background:h.surface,border:`1px solid ${h.green}33`,borderRadius:14,padding:16},children:[p.jsxs("div",{style:{color:h.green,fontSize:12,fontWeight:800,letterSpacing:2,marginBottom:10},children:["🔑 PALAVRAS-CHAVE ENCONTRADAS (",r.length,")"]}),p.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:7},children:r.length>0?r.map(o=>p.jsx("span",{style:{background:`${h.green}22`,color:h.green,border:`1px solid ${h.green}44`,borderRadius:20,padding:"3px 10px",fontSize:12,fontWeight:700},children:o},o)):p.jsx("span",{style:{color:h.grayDk,fontSize:13},children:"Nenhuma palavra-chave registrada."})})]}),s.length>0&&p.jsxs("div",{style:{background:h.surface,border:`1px solid ${h.amber}33`,borderRadius:14,padding:16},children:[p.jsxs("div",{style:{color:h.amber,fontSize:12,fontWeight:800,letterSpacing:2,marginBottom:10},children:["🤝 ALIADOS DESBLOQUEADOS (",s.length,")"]}),p.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:s.map(o=>{const a=Vs.find(l=>l.id===o);return a?p.jsxs("div",{style:{display:"flex",gap:12,alignItems:"center",padding:"8px 12px",background:`${a.color}11`,border:`1px solid ${a.color}33`,borderRadius:10},children:[p.jsx("span",{style:{fontSize:24},children:a.icon}),p.jsxs("div",{children:[p.jsx("div",{style:{color:a.color,fontWeight:800,fontSize:14},children:a.name}),p.jsx("div",{style:{color:h.gray,fontSize:12},children:a.desc})]})]},o):null})})]}),Ps.map((o,a)=>{const l=t[a],c=l&&l.hit;return p.jsxs("div",{children:[p.jsxs("button",{onClick:()=>i(n===a?null:a),style:{width:"100%",display:"flex",alignItems:"center",gap:12,padding:"14px 16px",background:c?`${o.categoryColor}15`:h.surface,border:`1px solid ${c?o.categoryColor+"44":h.border}`,borderRadius:n===a?"14px 14px 0 0":14,textAlign:"left"},children:[p.jsx("span",{style:{fontSize:24},children:o.icon}),p.jsxs("div",{style:{flex:1},children:[p.jsx("div",{style:{color:c?h.white:h.grayLt,fontWeight:700,fontSize:14},children:o.category}),p.jsxs("div",{style:{color:h.gray,fontSize:12},children:[o.question.substring(0,55),"..."]})]}),c?p.jsx(Nn,{label:`+${l.total} pts`,color:o.categoryColor}):p.jsx(Nn,{label:"Não respondido",color:h.grayDk}),p.jsx("span",{style:{color:h.gray,fontSize:18},children:n===a?"−":"+"})]}),n===a&&p.jsxs("div",{style:{background:h.surface,border:`1px solid ${o.categoryColor}33`,borderTop:"none",borderRadius:"0 0 14px 14px",padding:"14px 16px"},children:[(l==null?void 0:l.text)&&p.jsxs("p",{style:{color:h.grayLt,fontSize:13,lineHeight:1.7,margin:"0 0 10px",fontStyle:"italic"},children:['"',l.text,'"']}),p.jsx("p",{style:{color:h.grayLt,fontSize:13,lineHeight:1.7,margin:0},children:o.tip})]})]},o.id)}),p.jsx(ft,{onClick:e,color:h.teal,outline:!0,size:"lg",style:{width:"100%"},children:"← VOLTAR AO RESULTADO"})]})}function GA({responses:t,score:e,prevScore:n,playerName:i,familyRisk:r,personalRisk:s,unlockedAllies:o,onRestart:a,onCompendium:l,onNext:c}){const[f,m]=Se.useState(0);Se.useEffect(()=>{const E=setTimeout(()=>m(1),800),C=setTimeout(()=>m(2),2e3);return()=>{clearTimeout(E),clearTimeout(C)}},[]);const u=t.filter(E=>E&&E.hit).reduce((E,C)=>E+(C.total||0),0),g=Math.min(300,n+u+e),x=t.filter(E=>E&&E.hit).length,T=[...new Set(t.flatMap(E=>(E==null?void 0:E.newAllies)||[]))],_=x>=6?"S":x>=5?"A":x>=4?"B":x>=3?"C":"D",d=_==="S"?h.green:_==="A"?h.teal:_==="B"?h.yellow:_==="C"?h.orange:h.red,v=[{name:"PreventMaster",pts:280,grade:"S",avatar:"🦸"},{name:"CardioHero",pts:255,grade:"S",avatar:"💪"},{name:"FitGuardian",pts:230,grade:"A",avatar:"⚔️"},{name:"HealthPro",pts:205,grade:"A",avatar:"🌟"},{name:"SportKing",pts:175,grade:"B",avatar:"🏋️"},{name:i||"Você",pts:g,grade:_,avatar:"⭐",isPlayer:!0}].sort((E,C)=>C.pts-E.pts),S=v.findIndex(E=>E.isPlayer)+1;return p.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:18,animation:"fadeUp .4s ease"},children:[p.jsxs("div",{style:{textAlign:"center",background:`${d}11`,border:`1px solid ${d}33`,borderRadius:20,padding:"24px 16px",boxShadow:`0 0 40px ${d}18`},children:[p.jsx("div",{style:{fontSize:64,marginBottom:8},children:x>=6?"🏆":x>=4?"🛡️":x>=2?"⚔️":"💪"}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:56,color:d,filter:`drop-shadow(0 0 14px ${d})`,lineHeight:1},children:_}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:20,color:h.white,letterSpacing:2,margin:"10px 0 6px"},children:x>=6?"MESTRE DA PREVENÇÃO":x>=4?"GUARDIÃO DA SAÚDE":x>=2?"APRENDIZ CONSCIENTE":"INICIANTE"}),p.jsxs("div",{style:{color:h.gray,fontSize:14},children:[x,"/",Ps.length," desafios acertados"]})]}),f>=1&&p.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,animation:"popIn .4s ease"},children:[p.jsxs("div",{style:{background:h.card,border:`1px solid ${h.yellow}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"},children:[p.jsx("div",{style:{color:h.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6},children:"PONTOS TOTAIS"}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:44,color:h.yellow,lineHeight:1,filter:`drop-shadow(0 0 8px ${h.yellow})`},children:p.jsx(fi,{target:g})}),p.jsx("div",{style:{color:h.gray,fontSize:12},children:"3 módulos"})]}),p.jsxs("div",{style:{background:h.card,border:`1px solid ${d}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"},children:[p.jsx("div",{style:{color:h.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6},children:"DESAFIOS"}),p.jsxs("div",{style:{fontFamily:"Impact,sans-serif",fontSize:44,color:d,lineHeight:1,filter:`drop-shadow(0 0 8px ${d})`},children:[p.jsx(fi,{target:x}),p.jsxs("span",{style:{fontSize:24,color:h.gray},children:["/",Ps.length]})]}),p.jsx("div",{style:{color:h.gray,fontSize:12},children:"acertados"})]})]}),f>=2&&p.jsxs(p.Fragment,{children:[T.length>0&&p.jsxs("div",{style:{background:h.surface,border:`1px solid ${h.amber}33`,borderRadius:14,padding:16,animation:"fadeUp .4s ease"},children:[p.jsxs("div",{style:{color:h.amber,fontSize:12,fontWeight:800,letterSpacing:2,marginBottom:10},children:["🤝 ALIADOS CONQUISTADOS (",T.length,"/",Vs.length,")"]}),p.jsx("div",{style:{display:"flex",gap:10,flexWrap:"wrap"},children:Vs.map(E=>{const C=T.includes(E.id);return p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,padding:"6px 12px",background:C?`${E.color}22`:h.surface,border:`1px solid ${C?E.color+"55":h.border}`,borderRadius:10,opacity:C?1:.4},children:[p.jsx("span",{style:{fontSize:20},children:E.icon}),p.jsx("span",{style:{color:C?E.color:h.gray,fontWeight:700,fontSize:12},children:E.name})]},E.id)})})]}),p.jsxs("div",{style:{background:h.card,border:`1px solid ${h.border}`,borderRadius:14,padding:16,animation:"fadeUp .4s ease"},children:[p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:12},children:[p.jsx("span",{style:{fontSize:22},children:"🏆"}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:18,color:h.yellow,letterSpacing:2},children:"RANKING FINAL"}),p.jsx(Nn,{label:`#${S}`,color:h.yellow})]}),v.map((E,C)=>p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,padding:"9px 11px",background:E.isPlayer?`${h.yellow}11`:"transparent",border:`1px solid ${E.isPlayer?h.yellow+"44":"transparent"}`,borderRadius:10,marginBottom:5},children:[p.jsx("span",{style:{width:26,textAlign:"center",fontSize:C<3?18:13,color:C>=3?h.grayDk:void 0},children:["🥇","🥈","🥉"][C]||`#${C+1}`}),p.jsx("span",{style:{fontSize:20},children:E.avatar}),p.jsxs("span",{style:{flex:1,color:E.isPlayer?h.white:h.grayLt,fontWeight:E.isPlayer?800:500,fontSize:14},children:[E.name,E.isPlayer?" 👈":""]}),p.jsx("span",{style:{fontFamily:"Impact,sans-serif",fontSize:20,color:h.yellow},children:E.pts}),p.jsx(Jo,{color:E.grade==="S"?h.green:E.grade==="A"?h.teal:E.grade==="B"?h.yellow:h.orange,label:E.grade})]},E.name+C))]}),p.jsxs("div",{style:{background:h.surface,borderLeft:`4px solid ${h.teal}`,borderRadius:"0 14px 14px 0",padding:"14px 16px",animation:"fadeUp .4s ease"},children:[p.jsx("div",{style:{color:h.teal,fontSize:13,fontWeight:800,marginBottom:6},children:"💡 Conclusão clínica"}),p.jsxs("p",{style:{color:h.grayLt,fontSize:13,lineHeight:1.7,margin:0},children:["Prevenção da hipertensão começa nos hábitos — exercício, alimentação, sono e gestão do estresse. Seus aliados: médico, nutricionista, educador físico, família e ",p.jsx("strong",{style:{color:h.white},children:"você mesmo"}),". Com consciência e ação, o risco cardiovascular pode ser cortado pela metade."]})]}),p.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:p.jsx(ft,{onClick:c,color:h.purple,size:"lg",style:{width:"100%"},children:"🔍 MÓDULO 4 — CAÇADOR DE SINTOMAS →"})}),p.jsx("p",{style:{color:h.grayDk,fontSize:11,textAlign:"center"},children:"⚕️ SBC 2020 · AHA Pediatric Hypertension · WHO Prevention Guidelines"})]})]})}const Wa=[{id:1,text:"Dor de cabeça intensa na nuca",emoji:"🤕",real:!0,tip:"Clássico da hipertensão severa — costuma piorar de manhã ao acordar"},{id:2,text:"Tontura e vertigem",emoji:"😵",real:!0,tip:"O fluxo sanguíneo elevado afeta o equilíbrio e o ouvido interno"},{id:3,text:"Visão turva ou embaçada",emoji:"👁️",real:!0,tip:"Os vasos da retina sofrem com a pressão — pode causar dano permanente"},{id:4,text:"Sangramento nasal",emoji:"🩸",real:!0,tip:"Vasos frágeis no nariz rompem facilmente sob pressão elevada"},{id:5,text:"Falta de ar repentina",emoji:"😮‍💨",real:!0,tip:"O coração sobrecarregado compromete a oxigenação do sangue"},{id:6,text:"Dor ou aperto no peito",emoji:"💔",real:!0,tip:"Sinal de alerta cardíaco sério — procure emergência imediatamente"},{id:7,text:"Zumbido no ouvido",emoji:"👂",real:!0,tip:"A pressão alta ressoa nos vasos do ouvido interno (acúfeno)"},{id:8,text:"Palpitações / coração acelerado",emoji:"💓",real:!0,tip:"O coração compensa a resistência dos vasos com batimentos mais fortes"},{id:9,text:"Cansaço e fadiga extrema",emoji:"😴",real:!0,tip:"O esforço extra do coração drena a energia do corpo"},{id:10,text:"Rosto vermelho e quente",emoji:"🥵",real:!0,tip:"Vasodilatação facial causada pela pressão elevada"},{id:11,text:"Náusea e enjoo",emoji:"🤢",real:!0,tip:"Em crises hipertensivas severas, o sistema nervoso reage com náusea"},{id:12,text:"Sensação de peso na cabeça",emoji:"🧠",real:!0,tip:"Pressão intracraniana aumentada — sinal de que algo está errado"},{id:13,text:"Tosse seca persistente",emoji:"🤧",real:!1,tip:"Típico de infecções respiratórias ou certos remédios — não da pressão"},{id:14,text:"Coceira intensa na pele",emoji:"🦟",real:!1,tip:"Relacionado a alergias ou condições dermatológicas, não cardiovascular"},{id:15,text:"Dor de garganta",emoji:"😤",real:!1,tip:"Sinal de infecção viral ou bacteriana — sem relação com pressão arterial"},{id:16,text:"Diarreia frequente",emoji:"🚽",real:!1,tip:"Gastrointestinal — pode ser intoxicação, vírus ou ansiedade"},{id:17,text:"Febre alta",emoji:"🌡️",real:!1,tip:"A hipertensão não causa febre — febre é sinal de infecção"},{id:18,text:"Manchas vermelhas na pele",emoji:"🌸",real:!1,tip:"Típico de reações alérgicas ou doenças como sarampo e rubéola"},{id:19,text:"Espirros frequentes",emoji:"🤧",real:!1,tip:"Sinal de rinite alérgica, gripe ou poeira — não hipertensão"},{id:20,text:"Dor forte nos joelhos",emoji:"🦵",real:!1,tip:"Articulações — área de ortopedia, não cardiologia"}];function WA(t){const e=[...t];for(let n=e.length-1;n>0;n--){const i=Math.floor(Math.random()*(n+1));[e[n],e[i]]=[e[i],e[n]]}return e}function jA({onStart:t}){return p.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:20,animation:"fadeUp .4s ease"},children:[p.jsxs("div",{style:{textAlign:"center",background:`${h.red}11`,border:`1px solid ${h.red}33`,borderRadius:20,padding:"28px 20px",boxShadow:`0 0 50px ${h.red}15`},children:[p.jsx("div",{style:{fontSize:64,marginBottom:12,animation:"float 3s ease infinite"},children:"🔍"}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:13,letterSpacing:4,color:h.red,marginBottom:8},children:"MÓDULO 4"}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:32,color:h.white,lineHeight:1.1,marginBottom:12},children:"CAÇADOR DE SINTOMAS"}),p.jsxs("p",{style:{color:h.grayLt,fontSize:14,lineHeight:1.7},children:["A hipertensão é chamada de ",p.jsx("strong",{style:{color:h.yellow},children:'"assassina silenciosa"'})," — mas quando a pressão está ",p.jsx("em",{children:"muito"})," alta, o corpo dá sinais de socorro.",p.jsx("br",{}),p.jsx("br",{}),"Você consegue identificar quais são os verdadeiros sintomas?"]})]}),p.jsxs("div",{style:{background:h.card,borderRadius:14,padding:16,border:`1px solid ${h.border}`},children:[p.jsx("div",{style:{color:h.amber,fontSize:12,fontWeight:800,letterSpacing:2,marginBottom:12},children:"📋 COMO JOGAR"}),p.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:[["🎯","Selecione todos os sintomas que pertencem à hipertensão severa"],["✅","Acerte um sintoma real: +8 pontos"],["❌","Marque um que não é sintoma: −4 pontos"],["🏆","Encontre todos os 12 sem errar: badge especial!"]].map(([e,n])=>p.jsxs("div",{style:{display:"flex",alignItems:"flex-start",gap:10},children:[p.jsx("span",{style:{fontSize:18,flexShrink:0},children:e}),p.jsx("span",{style:{color:h.grayLt,fontSize:13,lineHeight:1.5},children:n})]},n))})]}),p.jsx(ft,{onClick:t,color:h.red,size:"lg",style:{width:"100%"},children:"🔍 COMEÇAR A CAÇADA"})]})}function XA({onFinish:t}){const e=Se.useRef(WA(Wa)).current,[n,i]=Se.useState(new Set),[r,s]=Se.useState(!1),o=x=>{r||i(T=>{const _=new Set(T);return _.has(x)?_.delete(x):_.add(x),_})},a=Wa.filter(x=>x.real),l=r?a.filter(x=>n.has(x.id)).length:0,c=r?Wa.filter(x=>!x.real&&n.has(x.id)).length:0,f=r?Math.max(0,l*8-c*4):0,m=l===12&&c===0,u=x=>{const T=n.has(x.id);return r?T&&x.real?{bg:`${h.green}22`,bd:`2px solid ${h.green}`,transform:"scale(1)",shadow:`0 0 12px ${h.green}30`}:T&&!x.real?{bg:`${h.red}22`,bd:`2px solid ${h.red}`,transform:"scale(1)",shadow:`0 0 12px ${h.red}30`}:!T&&x.real?{bg:`${h.yellow}11`,bd:`2px dashed ${h.yellow}66`,transform:"scale(1)",shadow:"none"}:{bg:h.card,bd:`2px solid ${h.border}`,transform:"scale(1)",shadow:"none"}:{bg:T?`${h.red}22`:h.card,bd:`2px solid ${T?h.red:h.border}`,transform:T?"scale(1.02)":"scale(1)",shadow:T?`0 0 16px ${h.red}40`:"none"}},g=r?Wa.filter(x=>n.has(x.id)&&!x.real||!n.has(x.id)&&x.real).slice(0,8):[];return p.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:14,animation:"fadeUp .4s ease"},children:[p.jsxs("div",{style:{textAlign:"center"},children:[p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:22,color:h.red,letterSpacing:2},children:"🔍 CAÇADOR DE SINTOMAS"}),p.jsx("div",{style:{color:h.gray,fontSize:13,marginTop:4},children:r?`${l} de 12 sintomas encontrados · ${c} erro${c!==1?"s":""}`:`${n.size} selecionados — marque todos os sintomas da hipertensão severa`})]}),r&&p.jsxs("div",{style:{textAlign:"center",background:m?`${h.green}15`:`${h.amber}11`,border:`1px solid ${m?h.green:h.amber}44`,borderRadius:16,padding:"16px 12px",animation:"popIn .4s ease"},children:[p.jsx("div",{style:{fontSize:44,marginBottom:4},children:m?"🏆":l>=9?"🥇":l>=6?"🥈":"🥉"}),p.jsxs("div",{style:{fontFamily:"Impact,sans-serif",fontSize:40,color:m?h.green:h.amber,filter:`drop-shadow(0 0 10px ${m?h.green:h.amber})`},children:[f," ",p.jsx("span",{style:{fontSize:18,color:h.gray},children:"pts"})]}),m&&p.jsx("div",{style:{color:h.green,fontSize:13,fontWeight:700,marginTop:4},children:"🎉 PERFEITO! Todos os sintomas encontrados!"})]}),p.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9},children:e.map(x=>{const T=n.has(x.id),_=u(x);return p.jsxs("button",{onClick:()=>o(x.id),style:{background:_.bg,border:_.bd,transform:_.transform,boxShadow:_.shadow,borderRadius:14,padding:"12px 8px",display:"flex",flexDirection:"column",alignItems:"center",gap:5,cursor:r?"default":"pointer",transition:"all .18s",minHeight:86,color:h.white},children:[p.jsx("span",{style:{fontSize:26},children:x.emoji}),p.jsx("span",{style:{fontSize:10,fontWeight:700,textAlign:"center",lineHeight:1.3},children:x.text}),r&&p.jsx("span",{style:{fontSize:9,fontWeight:800,color:T&&x.real?h.green:T&&!x.real?h.red:!T&&x.real?h.yellow:h.gray},children:T&&x.real?"✓ CERTO":T&&!x.real?"✗ ERRADO":!T&&x.real?"← PERDEU":""})]},x.id)})}),r&&g.length>0&&p.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8,animation:"fadeUp .4s ease"},children:[p.jsx("div",{style:{color:h.teal,fontSize:11,fontWeight:800,letterSpacing:2},children:"💡 APRENDA COM OS ERROS"}),g.map(x=>p.jsxs("div",{style:{background:h.card,borderLeft:`3px solid ${x.real?h.yellow:h.red}`,borderRadius:"0 10px 10px 0",padding:"10px 12px"},children:[p.jsxs("div",{style:{fontSize:11,fontWeight:700,color:x.real?h.yellow:h.red,marginBottom:3},children:[x.emoji," ",x.text," ",x.real?"(é sintoma)":"(não é sintoma)"]}),p.jsx("div",{style:{fontSize:12,color:h.grayLt},children:x.tip})]},x.id))]}),r?p.jsx(ft,{onClick:()=>t(f,m),color:h.green,size:"lg",style:{width:"100%",color:"#000"},children:"CONTINUAR → RESULTADO FINAL"}):p.jsxs(ft,{onClick:()=>n.size>0&&s(!0),color:h.red,size:"lg",style:{width:"100%",opacity:n.size===0?.4:1},children:["⚡ VERIFICAR RESPOSTAS (",n.size," selecionados)"]})]})}function $A({score:t,perfect:e,totalScore:n,playerName:i,onNext:r,onRestart:s}){const[o,a]=Se.useState(0);return Se.useEffect(()=>{const l=setTimeout(()=>a(1),600),c=setTimeout(()=>a(2),1400);return()=>{clearTimeout(l),clearTimeout(c)}},[]),p.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:18,animation:"fadeUp .4s ease"},children:[p.jsxs("div",{style:{textAlign:"center",background:`${h.purple}11`,border:`1px solid ${h.purple}33`,borderRadius:20,padding:"28px 20px",boxShadow:`0 0 40px ${h.purple}18`},children:[p.jsx("div",{style:{fontSize:64,marginBottom:8},children:e?"🏆":"🔍"}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:13,letterSpacing:4,color:h.purple,marginBottom:6},children:"JORNADA COMPLETA"}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:28,color:h.white,lineHeight:1.1,marginBottom:8},children:e?"EXPERT EM SINTOMAS!":"INVESTIGAÇÃO CONCLUÍDA"}),p.jsxs("p",{style:{color:h.grayLt,fontSize:13,lineHeight:1.6},children:["Você completou todos os 4 módulos do ",p.jsx("strong",{style:{color:h.white},children:"Pressão Quest"}),"!",p.jsx("br",{}),"Agora você sabe identificar riscos, histórico familiar, hábitos de prevenção e sintomas da hipertensão."]})]}),o>=1&&p.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,animation:"popIn .4s ease"},children:[p.jsxs("div",{style:{background:h.card,border:`1px solid ${h.yellow}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"},children:[p.jsx("div",{style:{color:h.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6},children:"PONTUAÇÃO TOTAL"}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:40,color:h.yellow,lineHeight:1},children:p.jsx(fi,{target:n})}),p.jsx("div",{style:{color:h.gray,fontSize:12},children:"4 módulos"})]}),p.jsxs("div",{style:{background:h.card,border:`1px solid ${h.purple}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"},children:[p.jsx("div",{style:{color:h.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6},children:"MÓDULO 4"}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:40,color:h.purple,lineHeight:1},children:p.jsx(fi,{target:t})}),p.jsx("div",{style:{color:h.gray,fontSize:12},children:"pts sintomas"})]})]}),o>=2&&p.jsxs("div",{style:{background:h.surface,borderLeft:`4px solid ${h.red}`,borderRadius:"0 14px 14px 0",padding:"14px 16px",animation:"fadeUp .4s ease"},children:[p.jsx("div",{style:{color:h.red,fontSize:13,fontWeight:800,marginBottom:6},children:"⚕️ Mensagem final"}),p.jsxs("p",{style:{color:h.grayLt,fontSize:13,lineHeight:1.7,margin:0},children:["A hipertensão afeta ",p.jsx("strong",{style:{color:h.white},children:"1 em cada 3 adultos"})," no Brasil — e muitos não sabem que têm. Meça sua pressão regularmente e, se notar esses sintomas, ",p.jsx("strong",{style:{color:h.yellow},children:"procure ajuda imediatamente"}),"."]})]}),p.jsx(ft,{onClick:r,color:h.orange,size:"lg",style:{width:"100%"},children:"⚠️ MÓDULO 5 — CONSEQUÊNCIAS →"})]})}const Er=[{id:"avc",icon:"🧠",title:"AVC",color:h.red,intro:"João, 45 anos. Pressão 180/110 mmHg há meses sem tratamento. Hoje tudo muda.",steps:[{sit:"João acorda com fraqueza no lado direito do corpo e fala embaralhada.",choices:[{t:"Deitar e esperar passar",dmg:40,ok:!1,fb:"❌ Cada minuto sem atendimento destrói neurônios. João perdeu função permanentemente."},{t:"Tomar analgésico e observar",dmg:25,ok:!1,fb:"⚠️ Analgésico não trata AVC. O atraso agravou o dano cerebral."},{t:"Ligar SAMU (192) agora",dmg:0,ok:!0,fb:"✅ O SAMU iniciou tratamento no caminho. Neurônios foram salvos."}]},{sit:"No hospital, o médico pergunta quando os sintomas começaram exatamente.",choices:[{t:'"Não sei ao certo…"',dmg:30,ok:!1,fb:"❌ Sem horário exato, o trombolítico não pode ser usado. Tratamento limitado."},{t:'"Vi no relógio — faz 2 horas"',dmg:0,ok:!0,fb:"✅ O trombolítico age até 4,5h. Saber o horário salvou João da paralisia permanente."},{t:'"É desde ontem"',dmg:40,ok:!1,fb:"❌ Com mais de 4,5h, o trombolítico é perigoso. João ficou com sequelas graves."}]}],lesson:"A HAS é responsável por 70% dos AVCs no Brasil. Controlar a PA reduz o risco em 41%."},{id:"infarto",icon:"💔",title:"Infarto",color:h.red,intro:"Ana, 52 anos. Hipertensa sem controle há 10 anos. Sente dor intensa no peito irradiando para o braço.",steps:[{sit:"Ana sente dor no peito, suor frio e náusea. PA: 200/120 mmHg.",choices:[{t:'"É estresse, vou respirar fundo"',dmg:35,ok:!1,fb:"❌ Ignorar infarto pode ser fatal. A dor isquêmica não passa sozinha."},{t:"Pedir carona para o hospital",dmg:15,ok:!1,fb:"⚠️ Melhor que esperar, mas o SAMU tem desfibrilador e começa o tratamento antes."},{t:"Ligar 192 e mastigar AAS disponível",dmg:0,ok:!0,fb:"✅ AAS inibe o coágulo. SAMU reduz o tempo até reperfusão. Ana sobreviveu!"}]},{sit:"No hospital, a família precisa autorizar cateterismo de urgência.",choices:[{t:"Pedir segunda opinião antes",dmg:30,ok:!1,fb:"❌ Cada minuto = músculo cardíaco morto. 'Tempo é músculo'."},{t:"Autorizar imediatamente",dmg:0,ok:!0,fb:"✅ Cateterismo em < 90 minutos salvou o coração de Ana."},{t:"Aguardar médico de confiança chegar",dmg:40,ok:!1,fb:"❌ A espera custou músculo cardíaco permanente."}]}],lesson:"Hipertensos têm 3× mais risco de infarto. Controlar a PA reduz o risco em 25%."},{id:"renal",icon:"🫘",title:"Insuf. Renal",color:h.orange,intro:"Pedro, 38 anos. Hipertenso sem medicação regular por 15 anos. Creatinina: 4.2 mg/dL (normal: até 1.2).",steps:[{sit:"Pedro tem apenas 20% de função renal. Médico prescreveu medicação e dieta.",choices:[{t:"Tomar remédio só quando sentir mal",dmg:40,ok:!1,fb:"❌ HAS destrói os rins silenciosamente. Sem medicação contínua, o dano acelera."},{t:"Seguir medicação + dieta rigorosa",dmg:0,ok:!0,fb:"✅ Controle rigoroso pode estabilizar a função renal e adiar a diálise."},{t:"Beber mais água para 'lavar os rins'",dmg:20,ok:!1,fb:"❌ Com insuficiência avançada, mais água sobrecarrega os rins doentes."}]},{sit:"Médico sugere preparo de fístula (acesso preventivo para diálise). Pedro resiste.",choices:[{t:"Recusar — tenho certeza que não vou precisar",dmg:35,ok:!1,fb:"❌ Sem fístula pronta, diálise de emergência é mais arriscada."},{t:"Aceitar e manter tratamento rigoroso",dmg:0,ok:!0,fb:"✅ Preparar acesso não é desistir. É estar pronto. Decisão sábia."},{t:"Pesquisar remédios naturais online",dmg:30,ok:!1,fb:"❌ Sem evidência e potencialmente nefrotóxicos. Situação piorou."}]}],lesson:"HAS é a 2ª causa de insuficiência renal no Brasil. Controle precoce pode evitar a diálise."}];function qA({onStart:t}){return p.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:20,animation:"fadeUp .4s ease"},children:[p.jsxs("div",{style:{textAlign:"center",background:`${h.red}11`,border:`1px solid ${h.red}33`,borderRadius:20,padding:"28px 20px",boxShadow:`0 0 50px ${h.red}15`},children:[p.jsx("div",{style:{fontSize:64,marginBottom:12,animation:"float 3s ease infinite"},children:"💀"}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:13,letterSpacing:4,color:h.red,marginBottom:8},children:"MÓDULO 5"}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:30,color:h.white,lineHeight:1.1,marginBottom:12},children:"CONSEQUÊNCIAS REAIS"}),p.jsxs("p",{style:{color:h.grayLt,fontSize:14,lineHeight:1.7},children:["Três histórias reais. Suas decisões determinam o que acontece.",p.jsx("br",{}),p.jsx("br",{}),"Cada escolha errada acumula dano ao corpo. Você está pronto?"]})]}),p.jsxs("div",{style:{background:h.card,borderRadius:14,padding:16,border:`1px solid ${h.border}`},children:[p.jsx("div",{style:{color:h.amber,fontSize:12,fontWeight:800,letterSpacing:2,marginBottom:10},children:"📋 COMO FUNCIONA"}),[["🎭","Você toma decisões em situações de emergência"],["💀","Escolhas erradas acumulam '% de dano'"],["✅","Escolhas certas salvam vidas"],["📊","Relatório final mostra o impacto das suas decisões"]].map(([e,n])=>p.jsxs("div",{style:{display:"flex",alignItems:"flex-start",gap:10,marginBottom:8},children:[p.jsx("span",{style:{fontSize:18,flexShrink:0},children:e}),p.jsx("span",{style:{color:h.grayLt,fontSize:13,lineHeight:1.5},children:n})]},n))]}),p.jsx(ft,{onClick:t,color:h.red,size:"lg",style:{width:"100%"},children:"💀 ENTRAR NAS HISTÓRIAS"})]})}function YA({onFinish:t}){const[e,n]=Se.useState(0),[i,r]=Se.useState(0),[s,o]=Se.useState(0),[a,l]=Se.useState(null),[c,f]=Se.useState(!1),[m,u]=Se.useState("intro"),g=Er[e],x=g==null?void 0:g.steps[i],T=v=>{c||(l(v),f(!0),o(S=>S+g.steps[i].choices[v].dmg))},_=()=>{i<g.steps.length-1?(r(v=>v+1),l(null),f(!1)):u("lesson")},d=()=>{e<Er.length-1?(n(v=>v+1),r(0),l(null),f(!1),u("intro")):t(Math.max(0,60-s),s)};return p.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:14,animation:"fadeUp .4s ease"},children:[p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[p.jsx(Nn,{label:`Caso ${e+1}/${Er.length}`,color:g.color}),p.jsx("div",{style:{marginLeft:"auto",background:`${h.red}22`,border:`1px solid ${h.red}44`,borderRadius:8,padding:"4px 10px"},children:p.jsxs("span",{style:{color:h.red,fontWeight:800,fontSize:13},children:["💀 ",s,"% dano"]})})]}),p.jsx(pr,{value:e*2+i,max:Er.length*2,color:g.color}),m==="intro"&&p.jsxs("div",{style:{animation:"fadeUp .4s ease"},children:[p.jsxs("div",{style:{background:`${g.color}11`,border:`2px solid ${g.color}33`,borderRadius:16,padding:"20px 16px",marginBottom:14},children:[p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,marginBottom:12},children:[p.jsx("span",{style:{fontSize:40},children:g.icon}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:20,color:g.color},children:g.title})]}),p.jsx("p",{style:{color:h.white,fontSize:14,lineHeight:1.7,margin:0},children:g.intro})]}),p.jsx(ft,{onClick:()=>u("playing"),color:g.color,size:"lg",style:{width:"100%"},children:"🎭 ENTRAR NO CASO"})]}),m==="playing"&&x&&p.jsxs("div",{style:{animation:"slideIn .35s ease"},children:[p.jsxs("div",{style:{background:h.card,border:`1px solid ${g.color}44`,borderRadius:16,padding:"18px 16px",marginBottom:14},children:[p.jsx("div",{style:{color:h.gray,fontSize:11,fontWeight:700,letterSpacing:2,marginBottom:8},children:"SITUAÇÃO"}),p.jsx("p",{style:{color:h.white,fontSize:15,fontWeight:600,lineHeight:1.5,margin:0},children:x.sit})]}),p.jsx("div",{style:{display:"flex",flexDirection:"column",gap:9},children:x.choices.map((v,S)=>{let E=h.surface,C=`2px solid ${h.border}`,b=h.grayLt;return c?S===a&&v.ok?(E=`${h.green}22`,C=`2px solid ${h.green}`,b=h.white):S===a&&!v.ok?(E=`${h.red}22`,C=`2px solid ${h.red}`,b=h.white):v.ok?(E=`${h.green}11`,C=`2px solid ${h.green}55`):C=`2px solid ${h.border}44`:a===S&&(E=`${g.color}22`,C=`2px solid ${g.color}`,b=h.white),p.jsxs("button",{onClick:()=>T(S),style:{display:"flex",alignItems:"flex-start",gap:12,padding:"13px 15px",background:E,border:C,borderRadius:13,textAlign:"left",width:"100%",cursor:c?"default":"pointer"},children:[p.jsx("div",{style:{width:28,height:28,borderRadius:8,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:12,background:c&&S===a&&v.ok?h.green:c&&S===a&&!v.ok?h.red:`${g.color}22`,border:`2px solid ${c&&S===a&&v.ok?h.green:c&&S===a&&!v.ok?h.red:g.color}`,color:c&&S===a?"#000":g.color},children:c&&S===a?v.ok?"✓":"✗":String.fromCharCode(65+S)}),p.jsx("span",{style:{color:b,fontWeight:a===S||c?700:500,fontSize:14,lineHeight:1.4},children:v.t})]},S)})}),c&&p.jsxs("div",{style:{animation:"fadeUp .3s ease",marginTop:12},children:[p.jsxs("div",{style:{background:x.choices[a].ok?`${h.green}15`:`${h.red}15`,border:`1px solid ${x.choices[a].ok?h.green:h.red}44`,borderRadius:12,padding:"12px 14px",marginBottom:10},children:[p.jsx("p",{style:{color:h.grayLt,fontSize:13,lineHeight:1.6,margin:0},children:x.choices[a].fb}),x.choices[a].dmg>0&&p.jsxs("div",{style:{color:h.red,fontWeight:800,fontSize:12,marginTop:6},children:["💀 +",x.choices[a].dmg,"% dano acumulado"]})]}),p.jsx(ft,{onClick:_,color:g.color,size:"lg",style:{width:"100%"},children:i<g.steps.length-1?"PRÓXIMA SITUAÇÃO →":"VER LIÇÃO →"})]})]}),m==="lesson"&&p.jsxs("div",{style:{animation:"fadeUp .4s ease"},children:[p.jsxs("div",{style:{background:`${g.color}11`,border:`2px solid ${g.color}33`,borderRadius:16,padding:"20px 16px",marginBottom:14},children:[p.jsx("div",{style:{fontSize:40,marginBottom:8},children:g.icon}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:16,color:g.color,marginBottom:10},children:"LIÇÃO DO CASO"}),p.jsx("p",{style:{color:h.grayLt,fontSize:14,lineHeight:1.7,margin:0},children:g.lesson})]}),p.jsx(ft,{onClick:d,color:e<Er.length-1?h.teal:h.green,size:"lg",style:{width:"100%",color:"#000"},children:e<Er.length-1?`PRÓXIMO: ${Er[e+1].title} →`:"📊 VER RELATÓRIO DE DANO →"})]})]})}function KA({score:t,totalDamage:e,totalScore:n,onNext:i}){const[r,s]=Se.useState(0);Se.useEffect(()=>{const l=setTimeout(()=>s(1),600);return()=>clearTimeout(l)},[]);const o=e===0?h.green:e<=40?h.yellow:e<=80?h.orange:h.red,a=e===0?"ZERO DANO — PERFEITO!":e<=40?"DANO LEVE":e<=80?"DANO MODERADO":"DANO GRAVE";return p.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:18,animation:"fadeUp .4s ease"},children:[p.jsxs("div",{style:{textAlign:"center",background:`${o}11`,border:`2px solid ${o}33`,borderRadius:20,padding:"28px 20px"},children:[p.jsx("div",{style:{fontSize:56,marginBottom:8},children:"💀"}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:13,letterSpacing:4,color:o,marginBottom:6},children:"RELATÓRIO DE DANO"}),p.jsxs("div",{style:{fontFamily:"Impact,sans-serif",fontSize:48,color:o,lineHeight:1,marginBottom:4},children:[e,"%"]}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:16,color:o,marginBottom:12},children:a}),p.jsx("p",{style:{color:h.grayLt,fontSize:13,lineHeight:1.6},children:e===0?"Suas decisões foram perfeitas. Nenhuma vida foi comprometida.":e<=40?"Algumas escolhas atrasaram o atendimento, mas o impacto foi controlável.":e<=80?"Decisões erradas causaram dano significativo. Na vida real, isso muda o prognóstico.":"Acúmulo grave de decisões erradas. Cada minuto e cada escolha têm consequências reais."})]}),r>=1&&p.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,animation:"popIn .4s ease"},children:[p.jsxs("div",{style:{background:h.card,border:`1px solid ${h.yellow}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"},children:[p.jsx("div",{style:{color:h.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6},children:"PONTOS M5"}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:40,color:h.yellow,lineHeight:1},children:p.jsx(fi,{target:t})})]}),p.jsxs("div",{style:{background:h.card,border:`1px solid ${o}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"},children:[p.jsx("div",{style:{color:h.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6},children:"DANO ACUMULADO"}),p.jsxs("div",{style:{fontFamily:"Impact,sans-serif",fontSize:40,color:o,lineHeight:1},children:[e,"%"]})]})]}),p.jsx(ft,{onClick:i,color:h.teal,size:"lg",style:{width:"100%",color:"#000"},children:"🌍 MÓDULO 6 — AGIR NA FAMÍLIA →"})]})}const gu=[{id:1,icon:"🩺",title:"Ir ao posto de saúde",desc:"Leve sua família à UBS (Unidade Básica de Saúde) para medir a pressão arterial. O serviço é gratuito pelo SUS em todo o Brasil.",commitment:"Me comprometo a levar minha família à UBS este mês",color:h.teal},{id:2,icon:"🧂",title:"Cozinhar com menos sal",desc:"Proponha receitas com menos sódio em casa. Use temperos naturais como alho, cebola, orégano e limão no lugar do sal.",commitment:"Me comprometo a ajudar a cozinhar com menos sal",color:h.green},{id:3,icon:"🚶",title:"Caminhar junto em família",desc:"Convide seus familiares para caminhar 30 minutos, pelo menos 3 vezes por semana. A atividade física em grupo é mais fácil de manter.",commitment:"Me comprometo a caminhar com minha família 3x/semana",color:h.amber},{id:4,icon:"💬",title:"Conversar sobre o histórico",desc:"Pergunte aos seus pais e avós sobre doenças da família. Conhecer o histórico é o primeiro passo para a prevenção.",commitment:"Me comprometo a conversar com minha família sobre saúde",color:h.purple},{id:5,icon:"📱",title:"Compartilhar o que aprendi",desc:"Use suas redes sociais para conscientizar amigos e colegas sobre hipertensão. Você pode salvar vidas com informação!",commitment:"Me comprometo a compartilhar sobre hipertensão nas redes",color:h.navy},{id:6,icon:"💊",title:"Ajudar com a medicação",desc:"Se alguém na família usa remédio para pressão, ajude a lembrar de tomar. A adesão ao tratamento é um dos maiores desafios.",commitment:"Me comprometo a ajudar minha família com o tratamento",color:h.red}];function ZA({onStart:t}){return p.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:20,animation:"fadeUp .4s ease"},children:[p.jsxs("div",{style:{textAlign:"center",background:`${h.teal}11`,border:`1px solid ${h.teal}33`,borderRadius:20,padding:"28px 20px",boxShadow:`0 0 50px ${h.teal}15`},children:[p.jsx("div",{style:{fontSize:64,marginBottom:12,animation:"float 3s ease infinite"},children:"🏥"}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:13,letterSpacing:4,color:h.teal,marginBottom:8},children:"MÓDULO 6"}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:30,color:h.white,lineHeight:1.1,marginBottom:12},children:"COMO AJUDAR MINHA FAMÍLIA"}),p.jsxs("p",{style:{color:h.grayLt,fontSize:14,lineHeight:1.7},children:["Você aprendeu sobre riscos, sintomas e consequências.",p.jsx("br",{}),p.jsx("br",{}),"Agora é hora de agir! Monte seu plano de ação familiar."]})]}),p.jsxs("div",{style:{background:h.card,borderRadius:14,padding:16,border:`1px solid ${h.border}`},children:[p.jsx("div",{style:{color:h.amber,fontSize:12,fontWeight:800,letterSpacing:2,marginBottom:10},children:"📋 COMO FUNCIONA"}),[["🤝","Veja 6 ações concretas que você pode fazer"],["✅","Clique em 'Me comprometo!' em cada uma"],["⭐","+15 pontos por compromisso assumido"],["🏆","Leve seu plano para a vida real!"]].map(([e,n])=>p.jsxs("div",{style:{display:"flex",alignItems:"flex-start",gap:10,marginBottom:8},children:[p.jsx("span",{style:{fontSize:18,flexShrink:0},children:e}),p.jsx("span",{style:{color:h.grayLt,fontSize:13,lineHeight:1.5},children:n})]},n))]}),p.jsx(ft,{onClick:t,color:h.teal,size:"lg",style:{width:"100%",color:"#000"},children:"🏥 VER MEU PLANO DE AÇÃO"})]})}function QA({onFinish:t}){const[e,n]=Se.useState(new Set),i=e.size*15,r=e.size===gu.length,s=o=>n(a=>{const l=new Set(a);return l.add(o),l});return p.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:14,animation:"fadeUp .4s ease"},children:[p.jsxs("div",{style:{textAlign:"center"},children:[p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:20,color:h.teal,letterSpacing:2},children:"🏥 PLANO DE AÇÃO FAMILIAR"}),p.jsxs("div",{style:{color:h.gray,fontSize:13,marginTop:4},children:[e.size," compromissos assumidos · ",i," pts"]})]}),p.jsx(pr,{value:e.size,max:gu.length,color:h.teal}),p.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:gu.map(o=>{const a=e.has(o.id);return p.jsxs("div",{style:{background:a?`${o.color}11`:h.card,border:`2px solid ${a?o.color+"55":h.border}`,borderRadius:16,padding:"16px",transition:"all .3s",boxShadow:a?`0 0 14px ${o.color}22`:"none"},children:[p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,marginBottom:10},children:[p.jsx("span",{style:{fontSize:32},children:o.icon}),p.jsx("div",{style:{fontWeight:800,fontSize:15,color:a?o.color:h.white},children:o.title}),a&&p.jsx("span",{style:{marginLeft:"auto",color:o.color,fontSize:14,fontWeight:800},children:"✓ +15"})]}),p.jsx("p",{style:{color:h.grayLt,fontSize:13,lineHeight:1.6,margin:"0 0 12px"},children:o.desc}),a?p.jsxs("div",{style:{background:`${o.color}22`,border:`1px solid ${o.color}44`,borderRadius:10,padding:"10px 14px",color:o.color,fontWeight:700,fontSize:13,textAlign:"center"},children:["✅ ",o.commitment]}):p.jsxs(ft,{onClick:()=>s(o.id),color:o.color,style:{width:"100%",color:"#000",fontSize:13},children:["🤝 ",o.commitment]})]},o.id)})}),e.size>0&&p.jsx(ft,{onClick:()=>t(i,e.size),color:r?h.green:h.amber,size:"lg",style:{width:"100%",color:"#000",animation:"popIn .4s ease"},children:r?"🎯 QUIZ FINAL →":`🎯 CONTINUAR COM ${e.size} COMPROMISSO${e.size>1?"S":""} →`})]})}const Ji=[{id:1,module:"Módulo 1",moduleColor:h.red,icon:"❤️",q:"Qual desses hábitos aumenta MAIS o risco de hipertensão?",opts:["Comer pouca fruta","Fumar cigarro","Dormir 8 horas por dia","Praticar esportes"],correct:1,exp:"O cigarro contrai imediatamente os vasos, elevando a PA em 10-20 mmHg por 30 minutos após cada cigarro."},{id:2,module:"Módulo 2",moduleColor:h.amber,icon:"🧬",q:"Se seu pai E sua mãe têm hipertensão, o que isso significa para você?",opts:["Nada — apenas hábitos importam","Risco dobrado por herança genética","Zero risco se você fizer exercícios","Somente risco se for obeso"],correct:1,exp:"Pais hipertensos conferem peso genético 1.4× maior. Histórico bilateral aumenta muito o risco herdado."},{id:3,module:"Módulo 3",moduleColor:h.green,icon:"🛡️",q:"Qual dieta foi criada especificamente para combater a hipertensão?",opts:["Dieta Keto","Dieta DASH","Dieta Paleolítica","Jejum Intermitente"],correct:1,exp:"A dieta DASH (Dietary Approaches to Stop Hypertension) reduz a PA sistólica em até 11 mmHg. Rica em frutas, vegetais e pobre em sódio."},{id:4,module:"Módulo 4",moduleColor:h.red,icon:"🔍",q:"Qual é o sintoma mais clássico de uma crise hipertensiva severa?",opts:["Febre alta","Tosse seca intensa","Dor de cabeça forte na nuca","Coceira na pele"],correct:2,exp:"A cefaleia occipital (nuca) é o sintoma mais característico da hipertensão severa, especialmente ao acordar."},{id:5,module:"Módulo 5",moduleColor:h.orange,icon:"⚠️",q:"Qual é a consequência mais grave da hipertensão não controlada no cérebro?",opts:["Dor de cabeça crônica","Perda de memória leve","AVC (derrame cerebral)","Alergia cerebral"],correct:2,exp:"O AVC é a consequência mais grave — a HAS é responsável por 70% dos AVCs no Brasil."},{id:6,module:"Módulo 6",moduleColor:h.teal,icon:"🏥",q:"Onde você pode medir a pressão arterial GRATUITAMENTE no Brasil?",opts:["Só em hospitais particulares","Na UBS (Unidade Básica de Saúde)","Apenas com receita médica","Só em laboratórios especializados"],correct:1,exp:"As UBSs (postos de saúde do SUS) oferecem medição gratuita da PA em todo o Brasil — sem precisar de receita."}];function JA({onStart:t}){return p.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:20,animation:"fadeUp .4s ease"},children:[p.jsxs("div",{style:{textAlign:"center",background:`${h.purple}11`,border:`1px solid ${h.purple}33`,borderRadius:20,padding:"28px 20px",boxShadow:`0 0 50px ${h.purple}15`},children:[p.jsx("div",{style:{fontSize:64,marginBottom:12,animation:"hb 1.4s ease infinite"},children:"🎯"}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:13,letterSpacing:4,color:h.purple,marginBottom:8},children:"QUIZ FINAL"}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:30,color:h.white,lineHeight:1.1,marginBottom:12},children:"DESAFIO DO MESTRE"}),p.jsx("p",{style:{color:h.grayLt,fontSize:14,lineHeight:1.7},children:"Uma pergunta de cada módulo para testar tudo que você aprendeu. Você está pronto?"})]}),p.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8},children:Ji.map(e=>p.jsxs("div",{style:{background:h.surface,border:`1px solid ${e.moduleColor}33`,borderRadius:12,padding:"10px 8px",textAlign:"center"},children:[p.jsx("div",{style:{fontSize:20},children:e.icon}),p.jsx("div",{style:{color:e.moduleColor,fontWeight:800,fontSize:11},children:e.module})]},e.id))}),p.jsx("div",{style:{background:h.card,borderRadius:14,padding:14,border:`1px solid ${h.border}`},children:[["🎯","6 perguntas — uma de cada módulo"],["✅","Acerto: +20 pontos"],["❌","Erro: feedback educativo"],["🏆","Acerte tudo: título MESTRE DA SAÚDE"]].map(([e,n])=>p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:8},children:[p.jsx("span",{style:{fontSize:16,flexShrink:0},children:e}),p.jsx("span",{style:{color:h.grayLt,fontSize:13},children:n})]},n))}),p.jsx(ft,{onClick:t,color:h.purple,size:"lg",style:{width:"100%"},children:"🎯 INICIAR QUIZ FINAL"})]})}function ew({onFinish:t}){const[e,n]=Se.useState(0),[i,r]=Se.useState([]),[s,o]=Se.useState(null),[a,l]=Se.useState(!1),c=Ji[e],f=s===(c==null?void 0:c.correct),m=g=>{a||(o(g),l(!0))},u=()=>{const g=[...i,{qi:e,sel:s,correct:s===c.correct}];if(r(g),e<Ji.length-1)n(x=>x+1),o(null),l(!1);else{const x=g.filter(T=>T.correct).length*20;t(x,g)}};return c?p.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:14,animation:"slideIn .35s ease"},children:[p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[p.jsx(Nn,{label:c.module,color:c.moduleColor}),p.jsxs("span",{style:{color:h.gray,fontSize:13,marginLeft:"auto"},children:[e+1,"/",Ji.length]})]}),p.jsx(pr,{value:e,max:Ji.length,color:c.moduleColor}),p.jsxs("div",{style:{background:h.card,border:`1px solid ${c.moduleColor}33`,borderRadius:16,padding:20,boxShadow:`0 0 24px ${c.moduleColor}10`},children:[p.jsx("div",{style:{fontSize:36,marginBottom:8},children:c.icon}),p.jsx("p",{style:{color:h.white,fontSize:17,fontWeight:800,lineHeight:1.4,margin:0},children:c.q})]}),p.jsx("div",{style:{display:"flex",flexDirection:"column",gap:9},children:c.opts.map((g,x)=>{let T=h.surface,_=`2px solid ${h.border}`,d=h.grayLt;return a?x===c.correct?(T=`${h.green}22`,_=`2px solid ${h.green}`,d=h.white):x===s&&x!==c.correct?(T=`${h.red}22`,_=`2px solid ${h.red}`,d=h.white):_=`2px solid ${h.border}44`:s===x&&(T=`${c.moduleColor}22`,_=`2px solid ${c.moduleColor}`,d=h.white),p.jsxs("button",{onClick:()=>m(x),style:{display:"flex",alignItems:"center",gap:12,padding:"13px 15px",background:T,border:_,borderRadius:13,textAlign:"left"},children:[p.jsx("div",{style:{width:28,height:28,borderRadius:8,flexShrink:0,background:a&&x===c.correct?h.green:a&&x===s&&x!==c.correct?h.red:`${c.moduleColor}22`,border:`2px solid ${a&&x===c.correct?h.green:a&&x===s&&x!==c.correct?h.red:c.moduleColor}`,display:"flex",alignItems:"center",justifyContent:"center",color:"#000",fontWeight:900,fontSize:12},children:a&&x===c.correct?"✓":a&&x===s&&x!==c.correct?"✗":String.fromCharCode(65+x)}),p.jsx("span",{style:{color:d,fontWeight:s===x||a?700:500,fontSize:14,lineHeight:1.4},children:g})]},x)})}),a&&p.jsxs("div",{style:{animation:"fadeUp .3s ease"},children:[p.jsxs("div",{style:{background:f?`${h.green}15`:`${h.red}15`,border:`1px solid ${f?h.green:h.red}44`,borderRadius:12,padding:"12px 14px",marginBottom:10},children:[p.jsx("div",{style:{fontWeight:800,color:f?h.green:h.red,fontSize:14,marginBottom:4},children:f?"✅ Correto! +20 pts":"❌ Não foi dessa vez..."}),p.jsx("p",{style:{color:h.grayLt,fontSize:13,lineHeight:1.6,margin:0},children:c.exp})]}),p.jsx(ft,{onClick:u,color:c.moduleColor,size:"lg",style:{width:"100%",color:"#000"},children:e<Ji.length-1?"PRÓXIMA PERGUNTA →":"🏆 VER RESULTADO FINAL"})]})]}):null}function tw({totalScore:t,quizScore:e,quizAnswers:n,playerName:i,onRestart:r}){const[s,o]=Se.useState(0);Se.useEffect(()=>{const f=setTimeout(()=>o(1),600),m=setTimeout(()=>o(2),1400),u=setTimeout(()=>o(3),2200);return()=>{clearTimeout(f),clearTimeout(m),clearTimeout(u)}},[]);const a=n.filter(f=>f.correct).length,c=a===Ji.length?"MESTRE DA SAÚDE":a>=4?"GUARDIÃO CARDIOVASCULAR":a>=2?"APRENDIZ CONSCIENTE":"INICIANTE DA SAÚDE";return p.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:18,animation:"fadeUp .4s ease"},children:[p.jsxs("div",{style:{textAlign:"center",background:`linear-gradient(135deg,${h.yellow}11,${h.green}11)`,border:`2px solid ${h.yellow}44`,borderRadius:20,padding:"32px 20px",boxShadow:`0 0 60px ${h.yellow}20`},children:[p.jsx("div",{style:{fontSize:80,marginBottom:10,animation:"hb 1.2s ease infinite"},children:"🏆"}),p.jsxs("div",{style:{fontFamily:"Impact,sans-serif",fontSize:13,letterSpacing:4,color:h.yellow,marginBottom:8},children:["PARABÉNS, ",i.toUpperCase(),"!"]}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:28,color:h.white,lineHeight:1.1,marginBottom:12},children:c}),p.jsxs("p",{style:{color:h.grayLt,fontSize:14,lineHeight:1.7},children:["Você completou o ",p.jsx("strong",{style:{color:h.white},children:"Pressão Quest"}),"!",p.jsx("br",{}),"Agora você tem o conhecimento para proteger sua saúde e ajudar sua família."]})]}),s>=1&&p.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,animation:"popIn .4s ease"},children:[p.jsxs("div",{style:{background:h.card,border:`1px solid ${h.yellow}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"},children:[p.jsx("div",{style:{color:h.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6},children:"PONTUAÇÃO TOTAL"}),p.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:44,color:h.yellow,lineHeight:1,filter:`drop-shadow(0 0 10px ${h.yellow})`},children:p.jsx(fi,{target:t})}),p.jsx("div",{style:{color:h.gray,fontSize:12},children:"6 módulos + quiz"})]}),p.jsxs("div",{style:{background:h.card,border:`1px solid ${h.green}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"},children:[p.jsx("div",{style:{color:h.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6},children:"QUIZ FINAL"}),p.jsxs("div",{style:{fontFamily:"Impact,sans-serif",fontSize:44,color:h.green,lineHeight:1},children:[p.jsx(fi,{target:a}),p.jsxs("span",{style:{fontSize:22,color:h.gray},children:["/",Ji.length]})]}),p.jsx("div",{style:{color:h.gray,fontSize:12},children:"acertos"})]})]}),s>=2&&p.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,animation:"fadeUp .4s ease"},children:[["❤️","M1",h.red],["🧬","M2",h.amber],["🛡️","M3",h.green],["🔍","M4",h.red],["⚠️","M5",h.orange],["🏥","M6",h.teal]].map(([f,m,u])=>p.jsxs("div",{style:{background:`${u}11`,border:`1px solid ${u}44`,borderRadius:12,padding:"12px 6px",textAlign:"center"},children:[p.jsx("div",{style:{fontSize:24},children:f}),p.jsx("div",{style:{color:u,fontWeight:800,fontSize:12},children:m}),p.jsx("div",{style:{color:h.green,fontSize:16},children:"✓"})]},m))}),s>=3&&p.jsxs(p.Fragment,{children:[p.jsxs("div",{style:{background:h.surface,borderLeft:`4px solid ${h.teal}`,borderRadius:"0 14px 14px 0",padding:"14px 16px",animation:"fadeUp .4s ease"},children:[p.jsx("div",{style:{color:h.teal,fontSize:13,fontWeight:800,marginBottom:6},children:"💚 Sua missão agora"}),p.jsxs("p",{style:{color:h.grayLt,fontSize:13,lineHeight:1.7,margin:0},children:["Compartilhe o que aprendeu, leve sua família ao posto de saúde e lembre: ",p.jsx("strong",{style:{color:h.white},children:"controlar a pressão é cuidar da vida"}),"."]})]}),p.jsx(ft,{onClick:r,color:h.red,outline:!0,size:"lg",style:{width:"100%"},children:"🔄 JOGAR NOVAMENTE"}),p.jsx("p",{style:{color:h.grayDk,fontSize:11,textAlign:"center"},children:"⚕️ SBC 2020 · AHA Pediatric Hypertension · WHO Prevention Guidelines"})]})]})}function nw(){const[t,e]=Se.useState("home"),[n,i]=Se.useState("Jogador"),[r,s]=Se.useState([]),[o,a]=Se.useState(0),[l,c]=Se.useState(0),[f,m]=Se.useState(Lm()),[u,g]=Se.useState([]),[x,T]=Se.useState([]),[_,d]=Se.useState(0),[v,S]=Se.useState(0),[E,C]=Se.useState([]),[b,R]=Se.useState(0),[M,P]=Se.useState([]),[L,D]=Se.useState(0),[B,$]=Se.useState(!1),[Q,F]=Se.useState(0),[j,z]=Se.useState(!1),[k,X]=Se.useState(0),[J,re]=Se.useState(0),[he,ke]=Se.useState(0),[We,De]=Se.useState([]),Y=o+tf(f.filter(w=>w.added),u.length)+E.filter(w=>w==null?void 0:w.hit).reduce((w,y)=>w+((y==null?void 0:y.total)||0),0)+Q+k+J+he,fe=["home","name"].includes(t)?"1":["m2sel","m2detail","m2tree"].includes(t)?"2":["m4intro","m4game","m4result"].includes(t)?"4":["m5intro","m5game","m5result"].includes(t)?"5":["m6intro","m6game"].includes(t)?"6":["quizfinalintro","quizfinal","victory"].includes(t)?"Quiz":"3",le=w=>{const y=RA(w),U=CA(w);s(w),a(y),c(U),e("m1result")},Re=w=>m(y=>y.map(U=>U.id===w?{...U,added:!U.added}:U)),Ie=w=>g(y=>[...y,{id:Date.now(),label:w}]),Pe=w=>g(y=>y.filter(U=>U.id!==w)),ht=()=>{const w=f.filter(y=>y.added).map(y=>y.id);T(w),d(0),e("m2detail")},je=w=>{m(U=>U.map(K=>K.id===w.id?{...K,...w}:K));const y=f.map(U=>U.id===w.id?{...U,...w}:U).filter(U=>U.added);S(Lx(y))},et=w=>{const y=x.indexOf(w);if(y>=0)d(y),e("m2detail");else{const U=[...x,w];T(U),d(U.length-1),e("m2detail")}},at=()=>{C([]),R(0),P([]),D(0),e("m3intro")},He=w=>{const y=[...E];y[b]=w,C(y);const U=[...new Set([...M,...w.newAllies||[]])];P(U);const K=w.hit?L+1:0;D(K),b<Ps.length-1?R(te=>te+1):e("m3result")},At=(w,y)=>{F(w),z(y),e("m4result")},pt=w=>{X(w),e("m5result")},Jt=w=>{re(w),e("quizfinalintro")},N=(w,y)=>{ke(w),De(y),e("victory")},_t=()=>{e("home"),i("Jogador"),s([]),a(0),c(0),m(Lm()),g([]),T([]),d(0),S(0),C([]),R(0),P([]),D(0),$(!1),F(0),z(!1),X(0),re(0),ke(0),De([])},Ve=Ai.find(w=>w.id===x[_]),tt=f.find(w=>w.id===x[_]),xt={1:h.red,2:h.amber,3:h.green,4:h.red,5:h.orange,6:h.teal,Quiz:h.purple}[fe]||h.red;return p.jsxs("div",{style:{minHeight:"100vh",background:h.bg,color:h.white,fontFamily:"'Segoe UI',system-ui,sans-serif",position:"relative"},children:[p.jsx("style",{children:wA}),p.jsx(LA,{moduleColor:xt}),t!=="home"&&p.jsx(DA,{module:fe,score:Y,onBack:void 0}),p.jsxs("div",{style:{maxWidth:440,margin:"0 auto",position:"relative",zIndex:1,animation:"screenEnter .32s cubic-bezier(.4,0,.2,1)"},children:[t==="home"&&p.jsx(IA,{onStart:()=>e("name"),playerName:n}),t==="name"&&p.jsx(NA,{onConfirm:w=>{i(w),e("m1quiz")}}),t==="m1quiz"&&p.jsx(UA,{questions:ac,onFinish:le}),t==="m1result"&&p.jsx(FA,{answers:r,score:o,risk:l,playerName:n,onNext:()=>e("m2sel")}),t==="m2sel"&&p.jsx(OA,{members:f,onToggle:Re,onNext:ht,extraMembers:u,onAddExtra:Ie,onRemoveExtra:Pe}),t==="m2detail"&&tt&&Ve&&p.jsx(kA,{member:tt,memberDef:Ve,onSave:je,onBack:()=>e("m2sel"),totalMembers:x.length,currentIdx:_,onNext:()=>d(w=>Math.min(w+1,x.length-1)),onPrev:()=>d(w=>Math.max(w-1,0)),onFinish:()=>e("m2tree")}),t==="m2tree"&&p.jsx(zA,{members:f,onEdit:et,onFinish:at,playerRisk:l,extraMembers:u}),t==="m3intro"&&p.jsx(BA,{playerRisk:l,onStart:()=>e("m3challenge")}),t==="m3challenge"&&p.jsx(HA,{challenge:Ps[b],onSubmit:He,challengeIndex:b,totalChallenges:Ps.length,unlockedAllies:M,combo:L},b),t==="m3result"&&!B&&p.jsx(GA,{responses:E,score:0,prevScore:o+tf(f.filter(w=>w.added),u.length),playerName:n,familyRisk:v,personalRisk:l,unlockedAllies:M,onRestart:_t,onCompendium:()=>$(!0),onNext:()=>e("m4intro")}),t==="m3result"&&B&&p.jsx(VA,{responses:E,onBack:()=>$(!1)}),t==="m4intro"&&p.jsx(jA,{onStart:()=>e("m4game")}),t==="m4game"&&p.jsx(XA,{onFinish:At}),t==="m4result"&&p.jsx($A,{score:Q,perfect:j,totalScore:Y,playerName:n,onNext:()=>e("m5intro"),onRestart:_t}),t==="m5intro"&&p.jsx(qA,{onStart:()=>e("m5game")}),t==="m5game"&&p.jsx(YA,{onFinish:pt}),t==="m5result"&&p.jsx(KA,{score:k,totalScore:Y,onNext:()=>e("m6intro")}),t==="m6intro"&&p.jsx(ZA,{onStart:()=>e("m6game")}),t==="m6game"&&p.jsx(QA,{onFinish:Jt}),t==="quizfinalintro"&&p.jsx(JA,{onStart:()=>e("quizfinal")}),t==="quizfinal"&&p.jsx(ew,{onFinish:N}),t==="victory"&&p.jsx(tw,{totalScore:Y,quizScore:he,quizAnswers:We,playerName:n,onRestart:_t})]},t)]})}j0(document.getElementById("root")).render(p.jsx(Se.StrictMode,{children:p.jsx(nw,{})}));
