(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function n(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(r){if(r.ep)return;r.ep=!0;const o=n(r);fetch(r.href,o)}})();var Fm={exports:{}},Bl={},km={exports:{}},qe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var js=Symbol.for("react.element"),jx=Symbol.for("react.portal"),Wx=Symbol.for("react.fragment"),qx=Symbol.for("react.strict_mode"),Xx=Symbol.for("react.profiler"),$x=Symbol.for("react.provider"),Yx=Symbol.for("react.context"),Kx=Symbol.for("react.forward_ref"),Qx=Symbol.for("react.suspense"),Zx=Symbol.for("react.memo"),Jx=Symbol.for("react.lazy"),bp=Symbol.iterator;function ev(t){return t===null||typeof t!="object"?null:(t=bp&&t[bp]||t["@@iterator"],typeof t=="function"?t:null)}var Om={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},zm=Object.assign,Bm={};function jo(t,e,n){this.props=t,this.context=e,this.refs=Bm,this.updater=n||Om}jo.prototype.isReactComponent={};jo.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};jo.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Hm(){}Hm.prototype=jo.prototype;function of(t,e,n){this.props=t,this.context=e,this.refs=Bm,this.updater=n||Om}var sf=of.prototype=new Hm;sf.constructor=of;zm(sf,jo.prototype);sf.isPureReactComponent=!0;var Tp=Array.isArray,Vm=Object.prototype.hasOwnProperty,af={current:null},Gm={key:!0,ref:!0,__self:!0,__source:!0};function jm(t,e,n){var i,r={},o=null,s=null;if(e!=null)for(i in e.ref!==void 0&&(s=e.ref),e.key!==void 0&&(o=""+e.key),e)Vm.call(e,i)&&!Gm.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:js,type:t,key:o,ref:s,props:r,_owner:af.current}}function tv(t,e){return{$$typeof:js,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function lf(t){return typeof t=="object"&&t!==null&&t.$$typeof===js}function nv(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Ap=/\/+/g;function uc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?nv(""+t.key):e.toString(36)}function Wa(t,e,n,i,r){var o=typeof t;(o==="undefined"||o==="boolean")&&(t=null);var s=!1;if(t===null)s=!0;else switch(o){case"string":case"number":s=!0;break;case"object":switch(t.$$typeof){case js:case jx:s=!0}}if(s)return s=t,r=r(s),t=i===""?"."+uc(s,0):i,Tp(r)?(n="",t!=null&&(n=t.replace(Ap,"$&/")+"/"),Wa(r,e,n,"",function(c){return c})):r!=null&&(lf(r)&&(r=tv(r,n+(!r.key||s&&s.key===r.key?"":(""+r.key).replace(Ap,"$&/")+"/")+t)),e.push(r)),1;if(s=0,i=i===""?".":i+":",Tp(t))for(var a=0;a<t.length;a++){o=t[a];var l=i+uc(o,a);s+=Wa(o,e,n,l,r)}else if(l=ev(t),typeof l=="function")for(t=l.call(t),a=0;!(o=t.next()).done;)o=o.value,l=i+uc(o,a++),s+=Wa(o,e,n,l,r);else if(o==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return s}function ia(t,e,n){if(t==null)return t;var i=[],r=0;return Wa(t,i,"","",function(o){return e.call(n,o,r++)}),i}function iv(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var sn={current:null},qa={transition:null},rv={ReactCurrentDispatcher:sn,ReactCurrentBatchConfig:qa,ReactCurrentOwner:af};function Wm(){throw Error("act(...) is not supported in production builds of React.")}qe.Children={map:ia,forEach:function(t,e,n){ia(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return ia(t,function(){e++}),e},toArray:function(t){return ia(t,function(e){return e})||[]},only:function(t){if(!lf(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};qe.Component=jo;qe.Fragment=Wx;qe.Profiler=Xx;qe.PureComponent=of;qe.StrictMode=qx;qe.Suspense=Qx;qe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=rv;qe.act=Wm;qe.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=zm({},t.props),r=t.key,o=t.ref,s=t._owner;if(e!=null){if(e.ref!==void 0&&(o=e.ref,s=af.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)Vm.call(e,l)&&!Gm.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:js,type:t.type,key:r,ref:o,props:i,_owner:s}};qe.createContext=function(t){return t={$$typeof:Yx,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:$x,_context:t},t.Consumer=t};qe.createElement=jm;qe.createFactory=function(t){var e=jm.bind(null,t);return e.type=t,e};qe.createRef=function(){return{current:null}};qe.forwardRef=function(t){return{$$typeof:Kx,render:t}};qe.isValidElement=lf;qe.lazy=function(t){return{$$typeof:Jx,_payload:{_status:-1,_result:t},_init:iv}};qe.memo=function(t,e){return{$$typeof:Zx,type:t,compare:e===void 0?null:e}};qe.startTransition=function(t){var e=qa.transition;qa.transition={};try{t()}finally{qa.transition=e}};qe.unstable_act=Wm;qe.useCallback=function(t,e){return sn.current.useCallback(t,e)};qe.useContext=function(t){return sn.current.useContext(t)};qe.useDebugValue=function(){};qe.useDeferredValue=function(t){return sn.current.useDeferredValue(t)};qe.useEffect=function(t,e){return sn.current.useEffect(t,e)};qe.useId=function(){return sn.current.useId()};qe.useImperativeHandle=function(t,e,n){return sn.current.useImperativeHandle(t,e,n)};qe.useInsertionEffect=function(t,e){return sn.current.useInsertionEffect(t,e)};qe.useLayoutEffect=function(t,e){return sn.current.useLayoutEffect(t,e)};qe.useMemo=function(t,e){return sn.current.useMemo(t,e)};qe.useReducer=function(t,e,n){return sn.current.useReducer(t,e,n)};qe.useRef=function(t){return sn.current.useRef(t)};qe.useState=function(t){return sn.current.useState(t)};qe.useSyncExternalStore=function(t,e,n){return sn.current.useSyncExternalStore(t,e,n)};qe.useTransition=function(){return sn.current.useTransition()};qe.version="18.3.1";km.exports=qe;var pe=km.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ov=pe,sv=Symbol.for("react.element"),av=Symbol.for("react.fragment"),lv=Object.prototype.hasOwnProperty,cv=ov.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,uv={key:!0,ref:!0,__self:!0,__source:!0};function qm(t,e,n){var i,r={},o=null,s=null;n!==void 0&&(o=""+n),e.key!==void 0&&(o=""+e.key),e.ref!==void 0&&(s=e.ref);for(i in e)lv.call(e,i)&&!uv.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:sv,type:t,key:o,ref:s,props:r,_owner:cv.current}}Bl.Fragment=av;Bl.jsx=qm;Bl.jsxs=qm;Fm.exports=Bl;var d=Fm.exports,Xm={exports:{}},bn={},$m={exports:{}},Ym={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(O,$){var te=O.length;O.push($);e:for(;0<te;){var se=te-1>>>1,he=O[se];if(0<r(he,$))O[se]=$,O[te]=he,te=se;else break e}}function n(O){return O.length===0?null:O[0]}function i(O){if(O.length===0)return null;var $=O[0],te=O.pop();if(te!==$){O[0]=te;e:for(var se=0,he=O.length,Fe=he>>>1;se<Fe;){var We=2*(se+1)-1,Ie=O[We],K=We+1,fe=O[K];if(0>r(Ie,te))K<he&&0>r(fe,Ie)?(O[se]=fe,O[K]=te,se=K):(O[se]=Ie,O[We]=te,se=We);else if(K<he&&0>r(fe,te))O[se]=fe,O[K]=te,se=K;else break e}}return $}function r(O,$){var te=O.sortIndex-$.sortIndex;return te!==0?te:O.id-$.id}if(typeof performance=="object"&&typeof performance.now=="function"){var o=performance;t.unstable_now=function(){return o.now()}}else{var s=Date,a=s.now();t.unstable_now=function(){return s.now()-a}}var l=[],c=[],h=1,m=null,p=3,x=!1,_=!1,y=!1,g=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function S(O){for(var $=n(c);$!==null;){if($.callback===null)i(c);else if($.startTime<=O)i(c),$.sortIndex=$.expirationTime,e(l,$);else break;$=n(c)}}function M(O){if(y=!1,S(O),!_)if(n(l)!==null)_=!0,W(w);else{var $=n(c);$!==null&&z(M,$.startTime-O)}}function w(O,$){_=!1,y&&(y=!1,f(b),b=-1),x=!0;var te=p;try{for(S($),m=n(l);m!==null&&(!(m.expirationTime>$)||O&&!I());){var se=m.callback;if(typeof se=="function"){m.callback=null,p=m.priorityLevel;var he=se(m.expirationTime<=$);$=t.unstable_now(),typeof he=="function"?m.callback=he:m===n(l)&&i(l),S($)}else i(l);m=n(l)}if(m!==null)var Fe=!0;else{var We=n(c);We!==null&&z(M,We.startTime-$),Fe=!1}return Fe}finally{m=null,p=te,x=!1}}var A=!1,R=null,b=-1,P=5,D=-1;function I(){return!(t.unstable_now()-D<P)}function B(){if(R!==null){var O=t.unstable_now();D=O;var $=!0;try{$=R(!0,O)}finally{$?Y():(A=!1,R=null)}}else A=!1}var Y;if(typeof v=="function")Y=function(){v(B)};else if(typeof MessageChannel<"u"){var ee=new MessageChannel,U=ee.port2;ee.port1.onmessage=B,Y=function(){U.postMessage(null)}}else Y=function(){g(B,0)};function W(O){R=O,A||(A=!0,Y())}function z(O,$){b=g(function(){O(t.unstable_now())},$)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(O){O.callback=null},t.unstable_continueExecution=function(){_||x||(_=!0,W(w))},t.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<O?Math.floor(1e3/O):5},t.unstable_getCurrentPriorityLevel=function(){return p},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(O){switch(p){case 1:case 2:case 3:var $=3;break;default:$=p}var te=p;p=$;try{return O()}finally{p=te}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(O,$){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var te=p;p=O;try{return $()}finally{p=te}},t.unstable_scheduleCallback=function(O,$,te){var se=t.unstable_now();switch(typeof te=="object"&&te!==null?(te=te.delay,te=typeof te=="number"&&0<te?se+te:se):te=se,O){case 1:var he=-1;break;case 2:he=250;break;case 5:he=1073741823;break;case 4:he=1e4;break;default:he=5e3}return he=te+he,O={id:h++,callback:$,priorityLevel:O,startTime:te,expirationTime:he,sortIndex:-1},te>se?(O.sortIndex=te,e(c,O),n(l)===null&&O===n(c)&&(y?(f(b),b=-1):y=!0,z(M,te-se))):(O.sortIndex=he,e(l,O),_||x||(_=!0,W(w))),O},t.unstable_shouldYield=I,t.unstable_wrapCallback=function(O){var $=p;return function(){var te=p;p=$;try{return O.apply(this,arguments)}finally{p=te}}}})(Ym);$m.exports=Ym;var dv=$m.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fv=pe,En=dv;function oe(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Km=new Set,Ts={};function jr(t,e){Do(t,e),Do(t+"Capture",e)}function Do(t,e){for(Ts[t]=e,t=0;t<e.length;t++)Km.add(e[t])}var Ii=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),xu=Object.prototype.hasOwnProperty,pv=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,wp={},Cp={};function hv(t){return xu.call(Cp,t)?!0:xu.call(wp,t)?!1:pv.test(t)?Cp[t]=!0:(wp[t]=!0,!1)}function mv(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function gv(t,e,n,i){if(e===null||typeof e>"u"||mv(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function an(t,e,n,i,r,o,s){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=o,this.removeEmptyString=s}var Wt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Wt[t]=new an(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Wt[e]=new an(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Wt[t]=new an(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Wt[t]=new an(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Wt[t]=new an(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Wt[t]=new an(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Wt[t]=new an(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Wt[t]=new an(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Wt[t]=new an(t,5,!1,t.toLowerCase(),null,!1,!1)});var cf=/[\-:]([a-z])/g;function uf(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(cf,uf);Wt[e]=new an(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(cf,uf);Wt[e]=new an(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(cf,uf);Wt[e]=new an(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Wt[t]=new an(t,1,!1,t.toLowerCase(),null,!1,!1)});Wt.xlinkHref=new an("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Wt[t]=new an(t,1,!1,t.toLowerCase(),null,!0,!0)});function df(t,e,n,i){var r=Wt.hasOwnProperty(e)?Wt[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(gv(e,n,r,i)&&(n=null),i||r===null?hv(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Oi=fv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ra=Symbol.for("react.element"),fo=Symbol.for("react.portal"),po=Symbol.for("react.fragment"),ff=Symbol.for("react.strict_mode"),vu=Symbol.for("react.profiler"),Qm=Symbol.for("react.provider"),Zm=Symbol.for("react.context"),pf=Symbol.for("react.forward_ref"),_u=Symbol.for("react.suspense"),yu=Symbol.for("react.suspense_list"),hf=Symbol.for("react.memo"),Yi=Symbol.for("react.lazy"),Jm=Symbol.for("react.offscreen"),Rp=Symbol.iterator;function Yo(t){return t===null||typeof t!="object"?null:(t=Rp&&t[Rp]||t["@@iterator"],typeof t=="function"?t:null)}var Mt=Object.assign,dc;function us(t){if(dc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);dc=e&&e[1]||""}return`
`+dc+t}var fc=!1;function pc(t,e){if(!t||fc)return"";fc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),o=i.stack.split(`
`),s=r.length-1,a=o.length-1;1<=s&&0<=a&&r[s]!==o[a];)a--;for(;1<=s&&0<=a;s--,a--)if(r[s]!==o[a]){if(s!==1||a!==1)do if(s--,a--,0>a||r[s]!==o[a]){var l=`
`+r[s].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=s&&0<=a);break}}}finally{fc=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?us(t):""}function xv(t){switch(t.tag){case 5:return us(t.type);case 16:return us("Lazy");case 13:return us("Suspense");case 19:return us("SuspenseList");case 0:case 2:case 15:return t=pc(t.type,!1),t;case 11:return t=pc(t.type.render,!1),t;case 1:return t=pc(t.type,!0),t;default:return""}}function Su(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case po:return"Fragment";case fo:return"Portal";case vu:return"Profiler";case ff:return"StrictMode";case _u:return"Suspense";case yu:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Zm:return(t.displayName||"Context")+".Consumer";case Qm:return(t._context.displayName||"Context")+".Provider";case pf:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case hf:return e=t.displayName||null,e!==null?e:Su(t.type)||"Memo";case Yi:e=t._payload,t=t._init;try{return Su(t(e))}catch{}}return null}function vv(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Su(e);case 8:return e===ff?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function dr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function eg(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function _v(t){var e=eg(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,o=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(s){i=""+s,o.call(this,s)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(s){i=""+s},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function oa(t){t._valueTracker||(t._valueTracker=_v(t))}function tg(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=eg(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function cl(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Mu(t,e){var n=e.checked;return Mt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Pp(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=dr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function ng(t,e){e=e.checked,e!=null&&df(t,"checked",e,!1)}function Eu(t,e){ng(t,e);var n=dr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?bu(t,e.type,n):e.hasOwnProperty("defaultValue")&&bu(t,e.type,dr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Ip(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function bu(t,e,n){(e!=="number"||cl(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var ds=Array.isArray;function bo(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+dr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Tu(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(oe(91));return Mt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Dp(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(oe(92));if(ds(n)){if(1<n.length)throw Error(oe(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:dr(n)}}function ig(t,e){var n=dr(e.value),i=dr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Lp(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function rg(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Au(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?rg(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var sa,og=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(sa=sa||document.createElement("div"),sa.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=sa.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function As(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var gs={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},yv=["Webkit","ms","Moz","O"];Object.keys(gs).forEach(function(t){yv.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),gs[e]=gs[t]})});function sg(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||gs.hasOwnProperty(t)&&gs[t]?(""+e).trim():e+"px"}function ag(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=sg(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var Sv=Mt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function wu(t,e){if(e){if(Sv[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(oe(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(oe(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(oe(61))}if(e.style!=null&&typeof e.style!="object")throw Error(oe(62))}}function Cu(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ru=null;function mf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Pu=null,To=null,Ao=null;function Np(t){if(t=Xs(t)){if(typeof Pu!="function")throw Error(oe(280));var e=t.stateNode;e&&(e=Wl(e),Pu(t.stateNode,t.type,e))}}function lg(t){To?Ao?Ao.push(t):Ao=[t]:To=t}function cg(){if(To){var t=To,e=Ao;if(Ao=To=null,Np(t),e)for(t=0;t<e.length;t++)Np(e[t])}}function ug(t,e){return t(e)}function dg(){}var hc=!1;function fg(t,e,n){if(hc)return t(e,n);hc=!0;try{return ug(t,e,n)}finally{hc=!1,(To!==null||Ao!==null)&&(dg(),cg())}}function ws(t,e){var n=t.stateNode;if(n===null)return null;var i=Wl(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(oe(231,e,typeof n));return n}var Iu=!1;if(Ii)try{var Ko={};Object.defineProperty(Ko,"passive",{get:function(){Iu=!0}}),window.addEventListener("test",Ko,Ko),window.removeEventListener("test",Ko,Ko)}catch{Iu=!1}function Mv(t,e,n,i,r,o,s,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(h){this.onError(h)}}var xs=!1,ul=null,dl=!1,Du=null,Ev={onError:function(t){xs=!0,ul=t}};function bv(t,e,n,i,r,o,s,a,l){xs=!1,ul=null,Mv.apply(Ev,arguments)}function Tv(t,e,n,i,r,o,s,a,l){if(bv.apply(this,arguments),xs){if(xs){var c=ul;xs=!1,ul=null}else throw Error(oe(198));dl||(dl=!0,Du=c)}}function Wr(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function pg(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Up(t){if(Wr(t)!==t)throw Error(oe(188))}function Av(t){var e=t.alternate;if(!e){if(e=Wr(t),e===null)throw Error(oe(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var o=r.alternate;if(o===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===o.child){for(o=r.child;o;){if(o===n)return Up(r),t;if(o===i)return Up(r),e;o=o.sibling}throw Error(oe(188))}if(n.return!==i.return)n=r,i=o;else{for(var s=!1,a=r.child;a;){if(a===n){s=!0,n=r,i=o;break}if(a===i){s=!0,i=r,n=o;break}a=a.sibling}if(!s){for(a=o.child;a;){if(a===n){s=!0,n=o,i=r;break}if(a===i){s=!0,i=o,n=r;break}a=a.sibling}if(!s)throw Error(oe(189))}}if(n.alternate!==i)throw Error(oe(190))}if(n.tag!==3)throw Error(oe(188));return n.stateNode.current===n?t:e}function hg(t){return t=Av(t),t!==null?mg(t):null}function mg(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=mg(t);if(e!==null)return e;t=t.sibling}return null}var gg=En.unstable_scheduleCallback,Fp=En.unstable_cancelCallback,wv=En.unstable_shouldYield,Cv=En.unstable_requestPaint,Pt=En.unstable_now,Rv=En.unstable_getCurrentPriorityLevel,gf=En.unstable_ImmediatePriority,xg=En.unstable_UserBlockingPriority,fl=En.unstable_NormalPriority,Pv=En.unstable_LowPriority,vg=En.unstable_IdlePriority,Hl=null,ai=null;function Iv(t){if(ai&&typeof ai.onCommitFiberRoot=="function")try{ai.onCommitFiberRoot(Hl,t,void 0,(t.current.flags&128)===128)}catch{}}var Xn=Math.clz32?Math.clz32:Nv,Dv=Math.log,Lv=Math.LN2;function Nv(t){return t>>>=0,t===0?32:31-(Dv(t)/Lv|0)|0}var aa=64,la=4194304;function fs(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function pl(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,o=t.pingedLanes,s=n&268435455;if(s!==0){var a=s&~r;a!==0?i=fs(a):(o&=s,o!==0&&(i=fs(o)))}else s=n&~r,s!==0?i=fs(s):o!==0&&(i=fs(o));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,o=e&-e,r>=o||r===16&&(o&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Xn(e),r=1<<n,i|=t[n],e&=~r;return i}function Uv(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Fv(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,o=t.pendingLanes;0<o;){var s=31-Xn(o),a=1<<s,l=r[s];l===-1?(!(a&n)||a&i)&&(r[s]=Uv(a,e)):l<=e&&(t.expiredLanes|=a),o&=~a}}function Lu(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function _g(){var t=aa;return aa<<=1,!(aa&4194240)&&(aa=64),t}function mc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Ws(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Xn(e),t[e]=n}function kv(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Xn(n),o=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~o}}function xf(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Xn(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var ot=0;function yg(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Sg,vf,Mg,Eg,bg,Nu=!1,ca=[],ir=null,rr=null,or=null,Cs=new Map,Rs=new Map,Qi=[],Ov="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function kp(t,e){switch(t){case"focusin":case"focusout":ir=null;break;case"dragenter":case"dragleave":rr=null;break;case"mouseover":case"mouseout":or=null;break;case"pointerover":case"pointerout":Cs.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Rs.delete(e.pointerId)}}function Qo(t,e,n,i,r,o){return t===null||t.nativeEvent!==o?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:o,targetContainers:[r]},e!==null&&(e=Xs(e),e!==null&&vf(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function zv(t,e,n,i,r){switch(e){case"focusin":return ir=Qo(ir,t,e,n,i,r),!0;case"dragenter":return rr=Qo(rr,t,e,n,i,r),!0;case"mouseover":return or=Qo(or,t,e,n,i,r),!0;case"pointerover":var o=r.pointerId;return Cs.set(o,Qo(Cs.get(o)||null,t,e,n,i,r)),!0;case"gotpointercapture":return o=r.pointerId,Rs.set(o,Qo(Rs.get(o)||null,t,e,n,i,r)),!0}return!1}function Tg(t){var e=Cr(t.target);if(e!==null){var n=Wr(e);if(n!==null){if(e=n.tag,e===13){if(e=pg(n),e!==null){t.blockedOn=e,bg(t.priority,function(){Mg(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Xa(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Uu(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Ru=i,n.target.dispatchEvent(i),Ru=null}else return e=Xs(n),e!==null&&vf(e),t.blockedOn=n,!1;e.shift()}return!0}function Op(t,e,n){Xa(t)&&n.delete(e)}function Bv(){Nu=!1,ir!==null&&Xa(ir)&&(ir=null),rr!==null&&Xa(rr)&&(rr=null),or!==null&&Xa(or)&&(or=null),Cs.forEach(Op),Rs.forEach(Op)}function Zo(t,e){t.blockedOn===e&&(t.blockedOn=null,Nu||(Nu=!0,En.unstable_scheduleCallback(En.unstable_NormalPriority,Bv)))}function Ps(t){function e(r){return Zo(r,t)}if(0<ca.length){Zo(ca[0],t);for(var n=1;n<ca.length;n++){var i=ca[n];i.blockedOn===t&&(i.blockedOn=null)}}for(ir!==null&&Zo(ir,t),rr!==null&&Zo(rr,t),or!==null&&Zo(or,t),Cs.forEach(e),Rs.forEach(e),n=0;n<Qi.length;n++)i=Qi[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Qi.length&&(n=Qi[0],n.blockedOn===null);)Tg(n),n.blockedOn===null&&Qi.shift()}var wo=Oi.ReactCurrentBatchConfig,hl=!0;function Hv(t,e,n,i){var r=ot,o=wo.transition;wo.transition=null;try{ot=1,_f(t,e,n,i)}finally{ot=r,wo.transition=o}}function Vv(t,e,n,i){var r=ot,o=wo.transition;wo.transition=null;try{ot=4,_f(t,e,n,i)}finally{ot=r,wo.transition=o}}function _f(t,e,n,i){if(hl){var r=Uu(t,e,n,i);if(r===null)Tc(t,e,i,ml,n),kp(t,i);else if(zv(r,t,e,n,i))i.stopPropagation();else if(kp(t,i),e&4&&-1<Ov.indexOf(t)){for(;r!==null;){var o=Xs(r);if(o!==null&&Sg(o),o=Uu(t,e,n,i),o===null&&Tc(t,e,i,ml,n),o===r)break;r=o}r!==null&&i.stopPropagation()}else Tc(t,e,i,null,n)}}var ml=null;function Uu(t,e,n,i){if(ml=null,t=mf(i),t=Cr(t),t!==null)if(e=Wr(t),e===null)t=null;else if(n=e.tag,n===13){if(t=pg(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return ml=t,null}function Ag(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Rv()){case gf:return 1;case xg:return 4;case fl:case Pv:return 16;case vg:return 536870912;default:return 16}default:return 16}}var er=null,yf=null,$a=null;function wg(){if($a)return $a;var t,e=yf,n=e.length,i,r="value"in er?er.value:er.textContent,o=r.length;for(t=0;t<n&&e[t]===r[t];t++);var s=n-t;for(i=1;i<=s&&e[n-i]===r[o-i];i++);return $a=r.slice(t,1<i?1-i:void 0)}function Ya(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function ua(){return!0}function zp(){return!1}function Tn(t){function e(n,i,r,o,s){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=o,this.target=s,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(o):o[a]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?ua:zp,this.isPropagationStopped=zp,this}return Mt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ua)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ua)},persist:function(){},isPersistent:ua}),e}var Wo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Sf=Tn(Wo),qs=Mt({},Wo,{view:0,detail:0}),Gv=Tn(qs),gc,xc,Jo,Vl=Mt({},qs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Mf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Jo&&(Jo&&t.type==="mousemove"?(gc=t.screenX-Jo.screenX,xc=t.screenY-Jo.screenY):xc=gc=0,Jo=t),gc)},movementY:function(t){return"movementY"in t?t.movementY:xc}}),Bp=Tn(Vl),jv=Mt({},Vl,{dataTransfer:0}),Wv=Tn(jv),qv=Mt({},qs,{relatedTarget:0}),vc=Tn(qv),Xv=Mt({},Wo,{animationName:0,elapsedTime:0,pseudoElement:0}),$v=Tn(Xv),Yv=Mt({},Wo,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Kv=Tn(Yv),Qv=Mt({},Wo,{data:0}),Hp=Tn(Qv),Zv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Jv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},e_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function t_(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=e_[t])?!!e[t]:!1}function Mf(){return t_}var n_=Mt({},qs,{key:function(t){if(t.key){var e=Zv[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Ya(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Jv[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Mf,charCode:function(t){return t.type==="keypress"?Ya(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ya(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),i_=Tn(n_),r_=Mt({},Vl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Vp=Tn(r_),o_=Mt({},qs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Mf}),s_=Tn(o_),a_=Mt({},Wo,{propertyName:0,elapsedTime:0,pseudoElement:0}),l_=Tn(a_),c_=Mt({},Vl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),u_=Tn(c_),d_=[9,13,27,32],Ef=Ii&&"CompositionEvent"in window,vs=null;Ii&&"documentMode"in document&&(vs=document.documentMode);var f_=Ii&&"TextEvent"in window&&!vs,Cg=Ii&&(!Ef||vs&&8<vs&&11>=vs),Gp=" ",jp=!1;function Rg(t,e){switch(t){case"keyup":return d_.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Pg(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ho=!1;function p_(t,e){switch(t){case"compositionend":return Pg(e);case"keypress":return e.which!==32?null:(jp=!0,Gp);case"textInput":return t=e.data,t===Gp&&jp?null:t;default:return null}}function h_(t,e){if(ho)return t==="compositionend"||!Ef&&Rg(t,e)?(t=wg(),$a=yf=er=null,ho=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Cg&&e.locale!=="ko"?null:e.data;default:return null}}var m_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Wp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!m_[t.type]:e==="textarea"}function Ig(t,e,n,i){lg(i),e=gl(e,"onChange"),0<e.length&&(n=new Sf("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var _s=null,Is=null;function g_(t){Vg(t,0)}function Gl(t){var e=xo(t);if(tg(e))return t}function x_(t,e){if(t==="change")return e}var Dg=!1;if(Ii){var _c;if(Ii){var yc="oninput"in document;if(!yc){var qp=document.createElement("div");qp.setAttribute("oninput","return;"),yc=typeof qp.oninput=="function"}_c=yc}else _c=!1;Dg=_c&&(!document.documentMode||9<document.documentMode)}function Xp(){_s&&(_s.detachEvent("onpropertychange",Lg),Is=_s=null)}function Lg(t){if(t.propertyName==="value"&&Gl(Is)){var e=[];Ig(e,Is,t,mf(t)),fg(g_,e)}}function v_(t,e,n){t==="focusin"?(Xp(),_s=e,Is=n,_s.attachEvent("onpropertychange",Lg)):t==="focusout"&&Xp()}function __(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Gl(Is)}function y_(t,e){if(t==="click")return Gl(e)}function S_(t,e){if(t==="input"||t==="change")return Gl(e)}function M_(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Yn=typeof Object.is=="function"?Object.is:M_;function Ds(t,e){if(Yn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!xu.call(e,r)||!Yn(t[r],e[r]))return!1}return!0}function $p(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Yp(t,e){var n=$p(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=$p(n)}}function Ng(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Ng(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Ug(){for(var t=window,e=cl();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=cl(t.document)}return e}function bf(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function E_(t){var e=Ug(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Ng(n.ownerDocument.documentElement,n)){if(i!==null&&bf(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,o=Math.min(i.start,r);i=i.end===void 0?o:Math.min(i.end,r),!t.extend&&o>i&&(r=i,i=o,o=r),r=Yp(n,o);var s=Yp(n,i);r&&s&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==s.node||t.focusOffset!==s.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),o>i?(t.addRange(e),t.extend(s.node,s.offset)):(e.setEnd(s.node,s.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var b_=Ii&&"documentMode"in document&&11>=document.documentMode,mo=null,Fu=null,ys=null,ku=!1;function Kp(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ku||mo==null||mo!==cl(i)||(i=mo,"selectionStart"in i&&bf(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ys&&Ds(ys,i)||(ys=i,i=gl(Fu,"onSelect"),0<i.length&&(e=new Sf("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=mo)))}function da(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var go={animationend:da("Animation","AnimationEnd"),animationiteration:da("Animation","AnimationIteration"),animationstart:da("Animation","AnimationStart"),transitionend:da("Transition","TransitionEnd")},Sc={},Fg={};Ii&&(Fg=document.createElement("div").style,"AnimationEvent"in window||(delete go.animationend.animation,delete go.animationiteration.animation,delete go.animationstart.animation),"TransitionEvent"in window||delete go.transitionend.transition);function jl(t){if(Sc[t])return Sc[t];if(!go[t])return t;var e=go[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Fg)return Sc[t]=e[n];return t}var kg=jl("animationend"),Og=jl("animationiteration"),zg=jl("animationstart"),Bg=jl("transitionend"),Hg=new Map,Qp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function mr(t,e){Hg.set(t,e),jr(e,[t])}for(var Mc=0;Mc<Qp.length;Mc++){var Ec=Qp[Mc],T_=Ec.toLowerCase(),A_=Ec[0].toUpperCase()+Ec.slice(1);mr(T_,"on"+A_)}mr(kg,"onAnimationEnd");mr(Og,"onAnimationIteration");mr(zg,"onAnimationStart");mr("dblclick","onDoubleClick");mr("focusin","onFocus");mr("focusout","onBlur");mr(Bg,"onTransitionEnd");Do("onMouseEnter",["mouseout","mouseover"]);Do("onMouseLeave",["mouseout","mouseover"]);Do("onPointerEnter",["pointerout","pointerover"]);Do("onPointerLeave",["pointerout","pointerover"]);jr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));jr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));jr("onBeforeInput",["compositionend","keypress","textInput","paste"]);jr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));jr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));jr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ps="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),w_=new Set("cancel close invalid load scroll toggle".split(" ").concat(ps));function Zp(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,Tv(i,e,void 0,t),t.currentTarget=null}function Vg(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var o=void 0;if(e)for(var s=i.length-1;0<=s;s--){var a=i[s],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==o&&r.isPropagationStopped())break e;Zp(r,a,c),o=l}else for(s=0;s<i.length;s++){if(a=i[s],l=a.instance,c=a.currentTarget,a=a.listener,l!==o&&r.isPropagationStopped())break e;Zp(r,a,c),o=l}}}if(dl)throw t=Du,dl=!1,Du=null,t}function xt(t,e){var n=e[Vu];n===void 0&&(n=e[Vu]=new Set);var i=t+"__bubble";n.has(i)||(Gg(e,t,2,!1),n.add(i))}function bc(t,e,n){var i=0;e&&(i|=4),Gg(n,t,i,e)}var fa="_reactListening"+Math.random().toString(36).slice(2);function Ls(t){if(!t[fa]){t[fa]=!0,Km.forEach(function(n){n!=="selectionchange"&&(w_.has(n)||bc(n,!1,t),bc(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[fa]||(e[fa]=!0,bc("selectionchange",!1,e))}}function Gg(t,e,n,i){switch(Ag(e)){case 1:var r=Hv;break;case 4:r=Vv;break;default:r=_f}n=r.bind(null,e,n,t),r=void 0,!Iu||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Tc(t,e,n,i,r){var o=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var s=i.tag;if(s===3||s===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(s===4)for(s=i.return;s!==null;){var l=s.tag;if((l===3||l===4)&&(l=s.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;s=s.return}for(;a!==null;){if(s=Cr(a),s===null)return;if(l=s.tag,l===5||l===6){i=o=s;continue e}a=a.parentNode}}i=i.return}fg(function(){var c=o,h=mf(n),m=[];e:{var p=Hg.get(t);if(p!==void 0){var x=Sf,_=t;switch(t){case"keypress":if(Ya(n)===0)break e;case"keydown":case"keyup":x=i_;break;case"focusin":_="focus",x=vc;break;case"focusout":_="blur",x=vc;break;case"beforeblur":case"afterblur":x=vc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":x=Bp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":x=Wv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":x=s_;break;case kg:case Og:case zg:x=$v;break;case Bg:x=l_;break;case"scroll":x=Gv;break;case"wheel":x=u_;break;case"copy":case"cut":case"paste":x=Kv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":x=Vp}var y=(e&4)!==0,g=!y&&t==="scroll",f=y?p!==null?p+"Capture":null:p;y=[];for(var v=c,S;v!==null;){S=v;var M=S.stateNode;if(S.tag===5&&M!==null&&(S=M,f!==null&&(M=ws(v,f),M!=null&&y.push(Ns(v,M,S)))),g)break;v=v.return}0<y.length&&(p=new x(p,_,null,n,h),m.push({event:p,listeners:y}))}}if(!(e&7)){e:{if(p=t==="mouseover"||t==="pointerover",x=t==="mouseout"||t==="pointerout",p&&n!==Ru&&(_=n.relatedTarget||n.fromElement)&&(Cr(_)||_[Di]))break e;if((x||p)&&(p=h.window===h?h:(p=h.ownerDocument)?p.defaultView||p.parentWindow:window,x?(_=n.relatedTarget||n.toElement,x=c,_=_?Cr(_):null,_!==null&&(g=Wr(_),_!==g||_.tag!==5&&_.tag!==6)&&(_=null)):(x=null,_=c),x!==_)){if(y=Bp,M="onMouseLeave",f="onMouseEnter",v="mouse",(t==="pointerout"||t==="pointerover")&&(y=Vp,M="onPointerLeave",f="onPointerEnter",v="pointer"),g=x==null?p:xo(x),S=_==null?p:xo(_),p=new y(M,v+"leave",x,n,h),p.target=g,p.relatedTarget=S,M=null,Cr(h)===c&&(y=new y(f,v+"enter",_,n,h),y.target=S,y.relatedTarget=g,M=y),g=M,x&&_)t:{for(y=x,f=_,v=0,S=y;S;S=Yr(S))v++;for(S=0,M=f;M;M=Yr(M))S++;for(;0<v-S;)y=Yr(y),v--;for(;0<S-v;)f=Yr(f),S--;for(;v--;){if(y===f||f!==null&&y===f.alternate)break t;y=Yr(y),f=Yr(f)}y=null}else y=null;x!==null&&Jp(m,p,x,y,!1),_!==null&&g!==null&&Jp(m,g,_,y,!0)}}e:{if(p=c?xo(c):window,x=p.nodeName&&p.nodeName.toLowerCase(),x==="select"||x==="input"&&p.type==="file")var w=x_;else if(Wp(p))if(Dg)w=S_;else{w=__;var A=v_}else(x=p.nodeName)&&x.toLowerCase()==="input"&&(p.type==="checkbox"||p.type==="radio")&&(w=y_);if(w&&(w=w(t,c))){Ig(m,w,n,h);break e}A&&A(t,p,c),t==="focusout"&&(A=p._wrapperState)&&A.controlled&&p.type==="number"&&bu(p,"number",p.value)}switch(A=c?xo(c):window,t){case"focusin":(Wp(A)||A.contentEditable==="true")&&(mo=A,Fu=c,ys=null);break;case"focusout":ys=Fu=mo=null;break;case"mousedown":ku=!0;break;case"contextmenu":case"mouseup":case"dragend":ku=!1,Kp(m,n,h);break;case"selectionchange":if(b_)break;case"keydown":case"keyup":Kp(m,n,h)}var R;if(Ef)e:{switch(t){case"compositionstart":var b="onCompositionStart";break e;case"compositionend":b="onCompositionEnd";break e;case"compositionupdate":b="onCompositionUpdate";break e}b=void 0}else ho?Rg(t,n)&&(b="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(b="onCompositionStart");b&&(Cg&&n.locale!=="ko"&&(ho||b!=="onCompositionStart"?b==="onCompositionEnd"&&ho&&(R=wg()):(er=h,yf="value"in er?er.value:er.textContent,ho=!0)),A=gl(c,b),0<A.length&&(b=new Hp(b,t,null,n,h),m.push({event:b,listeners:A}),R?b.data=R:(R=Pg(n),R!==null&&(b.data=R)))),(R=f_?p_(t,n):h_(t,n))&&(c=gl(c,"onBeforeInput"),0<c.length&&(h=new Hp("onBeforeInput","beforeinput",null,n,h),m.push({event:h,listeners:c}),h.data=R))}Vg(m,e)})}function Ns(t,e,n){return{instance:t,listener:e,currentTarget:n}}function gl(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,o=r.stateNode;r.tag===5&&o!==null&&(r=o,o=ws(t,n),o!=null&&i.unshift(Ns(t,o,r)),o=ws(t,e),o!=null&&i.push(Ns(t,o,r))),t=t.return}return i}function Yr(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Jp(t,e,n,i,r){for(var o=e._reactName,s=[];n!==null&&n!==i;){var a=n,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=ws(n,o),l!=null&&s.unshift(Ns(n,l,a))):r||(l=ws(n,o),l!=null&&s.push(Ns(n,l,a)))),n=n.return}s.length!==0&&t.push({event:e,listeners:s})}var C_=/\r\n?/g,R_=/\u0000|\uFFFD/g;function eh(t){return(typeof t=="string"?t:""+t).replace(C_,`
`).replace(R_,"")}function pa(t,e,n){if(e=eh(e),eh(t)!==e&&n)throw Error(oe(425))}function xl(){}var Ou=null,zu=null;function Bu(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Hu=typeof setTimeout=="function"?setTimeout:void 0,P_=typeof clearTimeout=="function"?clearTimeout:void 0,th=typeof Promise=="function"?Promise:void 0,I_=typeof queueMicrotask=="function"?queueMicrotask:typeof th<"u"?function(t){return th.resolve(null).then(t).catch(D_)}:Hu;function D_(t){setTimeout(function(){throw t})}function Ac(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Ps(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Ps(e)}function sr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function nh(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var qo=Math.random().toString(36).slice(2),ri="__reactFiber$"+qo,Us="__reactProps$"+qo,Di="__reactContainer$"+qo,Vu="__reactEvents$"+qo,L_="__reactListeners$"+qo,N_="__reactHandles$"+qo;function Cr(t){var e=t[ri];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Di]||n[ri]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=nh(t);t!==null;){if(n=t[ri])return n;t=nh(t)}return e}t=n,n=t.parentNode}return null}function Xs(t){return t=t[ri]||t[Di],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function xo(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(oe(33))}function Wl(t){return t[Us]||null}var Gu=[],vo=-1;function gr(t){return{current:t}}function vt(t){0>vo||(t.current=Gu[vo],Gu[vo]=null,vo--)}function mt(t,e){vo++,Gu[vo]=t.current,t.current=e}var fr={},Jt=gr(fr),dn=gr(!1),Fr=fr;function Lo(t,e){var n=t.type.contextTypes;if(!n)return fr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},o;for(o in n)r[o]=e[o];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function fn(t){return t=t.childContextTypes,t!=null}function vl(){vt(dn),vt(Jt)}function ih(t,e,n){if(Jt.current!==fr)throw Error(oe(168));mt(Jt,e),mt(dn,n)}function jg(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(oe(108,vv(t)||"Unknown",r));return Mt({},n,i)}function _l(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||fr,Fr=Jt.current,mt(Jt,t),mt(dn,dn.current),!0}function rh(t,e,n){var i=t.stateNode;if(!i)throw Error(oe(169));n?(t=jg(t,e,Fr),i.__reactInternalMemoizedMergedChildContext=t,vt(dn),vt(Jt),mt(Jt,t)):vt(dn),mt(dn,n)}var Si=null,ql=!1,wc=!1;function Wg(t){Si===null?Si=[t]:Si.push(t)}function U_(t){ql=!0,Wg(t)}function xr(){if(!wc&&Si!==null){wc=!0;var t=0,e=ot;try{var n=Si;for(ot=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Si=null,ql=!1}catch(r){throw Si!==null&&(Si=Si.slice(t+1)),gg(gf,xr),r}finally{ot=e,wc=!1}}return null}var _o=[],yo=0,yl=null,Sl=0,Rn=[],Pn=0,kr=null,Ei=1,bi="";function Er(t,e){_o[yo++]=Sl,_o[yo++]=yl,yl=t,Sl=e}function qg(t,e,n){Rn[Pn++]=Ei,Rn[Pn++]=bi,Rn[Pn++]=kr,kr=t;var i=Ei;t=bi;var r=32-Xn(i)-1;i&=~(1<<r),n+=1;var o=32-Xn(e)+r;if(30<o){var s=r-r%5;o=(i&(1<<s)-1).toString(32),i>>=s,r-=s,Ei=1<<32-Xn(e)+r|n<<r|i,bi=o+t}else Ei=1<<o|n<<r|i,bi=t}function Tf(t){t.return!==null&&(Er(t,1),qg(t,1,0))}function Af(t){for(;t===yl;)yl=_o[--yo],_o[yo]=null,Sl=_o[--yo],_o[yo]=null;for(;t===kr;)kr=Rn[--Pn],Rn[Pn]=null,bi=Rn[--Pn],Rn[Pn]=null,Ei=Rn[--Pn],Rn[Pn]=null}var Mn=null,Sn=null,_t=!1,jn=null;function Xg(t,e){var n=Ln(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function oh(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Mn=t,Sn=sr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Mn=t,Sn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=kr!==null?{id:Ei,overflow:bi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Ln(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Mn=t,Sn=null,!0):!1;default:return!1}}function ju(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Wu(t){if(_t){var e=Sn;if(e){var n=e;if(!oh(t,e)){if(ju(t))throw Error(oe(418));e=sr(n.nextSibling);var i=Mn;e&&oh(t,e)?Xg(i,n):(t.flags=t.flags&-4097|2,_t=!1,Mn=t)}}else{if(ju(t))throw Error(oe(418));t.flags=t.flags&-4097|2,_t=!1,Mn=t}}}function sh(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Mn=t}function ha(t){if(t!==Mn)return!1;if(!_t)return sh(t),_t=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Bu(t.type,t.memoizedProps)),e&&(e=Sn)){if(ju(t))throw $g(),Error(oe(418));for(;e;)Xg(t,e),e=sr(e.nextSibling)}if(sh(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(oe(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Sn=sr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Sn=null}}else Sn=Mn?sr(t.stateNode.nextSibling):null;return!0}function $g(){for(var t=Sn;t;)t=sr(t.nextSibling)}function No(){Sn=Mn=null,_t=!1}function wf(t){jn===null?jn=[t]:jn.push(t)}var F_=Oi.ReactCurrentBatchConfig;function es(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(oe(309));var i=n.stateNode}if(!i)throw Error(oe(147,t));var r=i,o=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===o?e.ref:(e=function(s){var a=r.refs;s===null?delete a[o]:a[o]=s},e._stringRef=o,e)}if(typeof t!="string")throw Error(oe(284));if(!n._owner)throw Error(oe(290,t))}return t}function ma(t,e){throw t=Object.prototype.toString.call(e),Error(oe(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function ah(t){var e=t._init;return e(t._payload)}function Yg(t){function e(f,v){if(t){var S=f.deletions;S===null?(f.deletions=[v],f.flags|=16):S.push(v)}}function n(f,v){if(!t)return null;for(;v!==null;)e(f,v),v=v.sibling;return null}function i(f,v){for(f=new Map;v!==null;)v.key!==null?f.set(v.key,v):f.set(v.index,v),v=v.sibling;return f}function r(f,v){return f=ur(f,v),f.index=0,f.sibling=null,f}function o(f,v,S){return f.index=S,t?(S=f.alternate,S!==null?(S=S.index,S<v?(f.flags|=2,v):S):(f.flags|=2,v)):(f.flags|=1048576,v)}function s(f){return t&&f.alternate===null&&(f.flags|=2),f}function a(f,v,S,M){return v===null||v.tag!==6?(v=Nc(S,f.mode,M),v.return=f,v):(v=r(v,S),v.return=f,v)}function l(f,v,S,M){var w=S.type;return w===po?h(f,v,S.props.children,M,S.key):v!==null&&(v.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Yi&&ah(w)===v.type)?(M=r(v,S.props),M.ref=es(f,v,S),M.return=f,M):(M=nl(S.type,S.key,S.props,null,f.mode,M),M.ref=es(f,v,S),M.return=f,M)}function c(f,v,S,M){return v===null||v.tag!==4||v.stateNode.containerInfo!==S.containerInfo||v.stateNode.implementation!==S.implementation?(v=Uc(S,f.mode,M),v.return=f,v):(v=r(v,S.children||[]),v.return=f,v)}function h(f,v,S,M,w){return v===null||v.tag!==7?(v=Ur(S,f.mode,M,w),v.return=f,v):(v=r(v,S),v.return=f,v)}function m(f,v,S){if(typeof v=="string"&&v!==""||typeof v=="number")return v=Nc(""+v,f.mode,S),v.return=f,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case ra:return S=nl(v.type,v.key,v.props,null,f.mode,S),S.ref=es(f,null,v),S.return=f,S;case fo:return v=Uc(v,f.mode,S),v.return=f,v;case Yi:var M=v._init;return m(f,M(v._payload),S)}if(ds(v)||Yo(v))return v=Ur(v,f.mode,S,null),v.return=f,v;ma(f,v)}return null}function p(f,v,S,M){var w=v!==null?v.key:null;if(typeof S=="string"&&S!==""||typeof S=="number")return w!==null?null:a(f,v,""+S,M);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case ra:return S.key===w?l(f,v,S,M):null;case fo:return S.key===w?c(f,v,S,M):null;case Yi:return w=S._init,p(f,v,w(S._payload),M)}if(ds(S)||Yo(S))return w!==null?null:h(f,v,S,M,null);ma(f,S)}return null}function x(f,v,S,M,w){if(typeof M=="string"&&M!==""||typeof M=="number")return f=f.get(S)||null,a(v,f,""+M,w);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case ra:return f=f.get(M.key===null?S:M.key)||null,l(v,f,M,w);case fo:return f=f.get(M.key===null?S:M.key)||null,c(v,f,M,w);case Yi:var A=M._init;return x(f,v,S,A(M._payload),w)}if(ds(M)||Yo(M))return f=f.get(S)||null,h(v,f,M,w,null);ma(v,M)}return null}function _(f,v,S,M){for(var w=null,A=null,R=v,b=v=0,P=null;R!==null&&b<S.length;b++){R.index>b?(P=R,R=null):P=R.sibling;var D=p(f,R,S[b],M);if(D===null){R===null&&(R=P);break}t&&R&&D.alternate===null&&e(f,R),v=o(D,v,b),A===null?w=D:A.sibling=D,A=D,R=P}if(b===S.length)return n(f,R),_t&&Er(f,b),w;if(R===null){for(;b<S.length;b++)R=m(f,S[b],M),R!==null&&(v=o(R,v,b),A===null?w=R:A.sibling=R,A=R);return _t&&Er(f,b),w}for(R=i(f,R);b<S.length;b++)P=x(R,f,b,S[b],M),P!==null&&(t&&P.alternate!==null&&R.delete(P.key===null?b:P.key),v=o(P,v,b),A===null?w=P:A.sibling=P,A=P);return t&&R.forEach(function(I){return e(f,I)}),_t&&Er(f,b),w}function y(f,v,S,M){var w=Yo(S);if(typeof w!="function")throw Error(oe(150));if(S=w.call(S),S==null)throw Error(oe(151));for(var A=w=null,R=v,b=v=0,P=null,D=S.next();R!==null&&!D.done;b++,D=S.next()){R.index>b?(P=R,R=null):P=R.sibling;var I=p(f,R,D.value,M);if(I===null){R===null&&(R=P);break}t&&R&&I.alternate===null&&e(f,R),v=o(I,v,b),A===null?w=I:A.sibling=I,A=I,R=P}if(D.done)return n(f,R),_t&&Er(f,b),w;if(R===null){for(;!D.done;b++,D=S.next())D=m(f,D.value,M),D!==null&&(v=o(D,v,b),A===null?w=D:A.sibling=D,A=D);return _t&&Er(f,b),w}for(R=i(f,R);!D.done;b++,D=S.next())D=x(R,f,b,D.value,M),D!==null&&(t&&D.alternate!==null&&R.delete(D.key===null?b:D.key),v=o(D,v,b),A===null?w=D:A.sibling=D,A=D);return t&&R.forEach(function(B){return e(f,B)}),_t&&Er(f,b),w}function g(f,v,S,M){if(typeof S=="object"&&S!==null&&S.type===po&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case ra:e:{for(var w=S.key,A=v;A!==null;){if(A.key===w){if(w=S.type,w===po){if(A.tag===7){n(f,A.sibling),v=r(A,S.props.children),v.return=f,f=v;break e}}else if(A.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Yi&&ah(w)===A.type){n(f,A.sibling),v=r(A,S.props),v.ref=es(f,A,S),v.return=f,f=v;break e}n(f,A);break}else e(f,A);A=A.sibling}S.type===po?(v=Ur(S.props.children,f.mode,M,S.key),v.return=f,f=v):(M=nl(S.type,S.key,S.props,null,f.mode,M),M.ref=es(f,v,S),M.return=f,f=M)}return s(f);case fo:e:{for(A=S.key;v!==null;){if(v.key===A)if(v.tag===4&&v.stateNode.containerInfo===S.containerInfo&&v.stateNode.implementation===S.implementation){n(f,v.sibling),v=r(v,S.children||[]),v.return=f,f=v;break e}else{n(f,v);break}else e(f,v);v=v.sibling}v=Uc(S,f.mode,M),v.return=f,f=v}return s(f);case Yi:return A=S._init,g(f,v,A(S._payload),M)}if(ds(S))return _(f,v,S,M);if(Yo(S))return y(f,v,S,M);ma(f,S)}return typeof S=="string"&&S!==""||typeof S=="number"?(S=""+S,v!==null&&v.tag===6?(n(f,v.sibling),v=r(v,S),v.return=f,f=v):(n(f,v),v=Nc(S,f.mode,M),v.return=f,f=v),s(f)):n(f,v)}return g}var Uo=Yg(!0),Kg=Yg(!1),Ml=gr(null),El=null,So=null,Cf=null;function Rf(){Cf=So=El=null}function Pf(t){var e=Ml.current;vt(Ml),t._currentValue=e}function qu(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Co(t,e){El=t,Cf=So=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(un=!0),t.firstContext=null)}function Fn(t){var e=t._currentValue;if(Cf!==t)if(t={context:t,memoizedValue:e,next:null},So===null){if(El===null)throw Error(oe(308));So=t,El.dependencies={lanes:0,firstContext:t}}else So=So.next=t;return e}var Rr=null;function If(t){Rr===null?Rr=[t]:Rr.push(t)}function Qg(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,If(e)):(n.next=r.next,r.next=n),e.interleaved=n,Li(t,i)}function Li(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Ki=!1;function Df(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Zg(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function wi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function ar(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,Qe&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Li(t,n)}return r=i.interleaved,r===null?(e.next=e,If(i)):(e.next=r.next,r.next=e),i.interleaved=e,Li(t,n)}function Ka(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,xf(t,n)}}function lh(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var s={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?r=o=s:o=o.next=s,n=n.next}while(n!==null);o===null?r=o=e:o=o.next=e}else r=o=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:o,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function bl(t,e,n,i){var r=t.updateQueue;Ki=!1;var o=r.firstBaseUpdate,s=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,s===null?o=c:s.next=c,s=l;var h=t.alternate;h!==null&&(h=h.updateQueue,a=h.lastBaseUpdate,a!==s&&(a===null?h.firstBaseUpdate=c:a.next=c,h.lastBaseUpdate=l))}if(o!==null){var m=r.baseState;s=0,h=c=l=null,a=o;do{var p=a.lane,x=a.eventTime;if((i&p)===p){h!==null&&(h=h.next={eventTime:x,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var _=t,y=a;switch(p=e,x=n,y.tag){case 1:if(_=y.payload,typeof _=="function"){m=_.call(x,m,p);break e}m=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=y.payload,p=typeof _=="function"?_.call(x,m,p):_,p==null)break e;m=Mt({},m,p);break e;case 2:Ki=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,p=r.effects,p===null?r.effects=[a]:p.push(a))}else x={eventTime:x,lane:p,tag:a.tag,payload:a.payload,callback:a.callback,next:null},h===null?(c=h=x,l=m):h=h.next=x,s|=p;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;p=a,a=p.next,p.next=null,r.lastBaseUpdate=p,r.shared.pending=null}}while(!0);if(h===null&&(l=m),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=h,e=r.shared.interleaved,e!==null){r=e;do s|=r.lane,r=r.next;while(r!==e)}else o===null&&(r.shared.lanes=0);zr|=s,t.lanes=s,t.memoizedState=m}}function ch(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(oe(191,r));r.call(i)}}}var $s={},li=gr($s),Fs=gr($s),ks=gr($s);function Pr(t){if(t===$s)throw Error(oe(174));return t}function Lf(t,e){switch(mt(ks,e),mt(Fs,t),mt(li,$s),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Au(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Au(e,t)}vt(li),mt(li,e)}function Fo(){vt(li),vt(Fs),vt(ks)}function Jg(t){Pr(ks.current);var e=Pr(li.current),n=Au(e,t.type);e!==n&&(mt(Fs,t),mt(li,n))}function Nf(t){Fs.current===t&&(vt(li),vt(Fs))}var yt=gr(0);function Tl(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Cc=[];function Uf(){for(var t=0;t<Cc.length;t++)Cc[t]._workInProgressVersionPrimary=null;Cc.length=0}var Qa=Oi.ReactCurrentDispatcher,Rc=Oi.ReactCurrentBatchConfig,Or=0,St=null,Ut=null,Bt=null,Al=!1,Ss=!1,Os=0,k_=0;function Xt(){throw Error(oe(321))}function Ff(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Yn(t[n],e[n]))return!1;return!0}function kf(t,e,n,i,r,o){if(Or=o,St=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Qa.current=t===null||t.memoizedState===null?H_:V_,t=n(i,r),Ss){o=0;do{if(Ss=!1,Os=0,25<=o)throw Error(oe(301));o+=1,Bt=Ut=null,e.updateQueue=null,Qa.current=G_,t=n(i,r)}while(Ss)}if(Qa.current=wl,e=Ut!==null&&Ut.next!==null,Or=0,Bt=Ut=St=null,Al=!1,e)throw Error(oe(300));return t}function Of(){var t=Os!==0;return Os=0,t}function ni(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Bt===null?St.memoizedState=Bt=t:Bt=Bt.next=t,Bt}function kn(){if(Ut===null){var t=St.alternate;t=t!==null?t.memoizedState:null}else t=Ut.next;var e=Bt===null?St.memoizedState:Bt.next;if(e!==null)Bt=e,Ut=t;else{if(t===null)throw Error(oe(310));Ut=t,t={memoizedState:Ut.memoizedState,baseState:Ut.baseState,baseQueue:Ut.baseQueue,queue:Ut.queue,next:null},Bt===null?St.memoizedState=Bt=t:Bt=Bt.next=t}return Bt}function zs(t,e){return typeof e=="function"?e(t):e}function Pc(t){var e=kn(),n=e.queue;if(n===null)throw Error(oe(311));n.lastRenderedReducer=t;var i=Ut,r=i.baseQueue,o=n.pending;if(o!==null){if(r!==null){var s=r.next;r.next=o.next,o.next=s}i.baseQueue=r=o,n.pending=null}if(r!==null){o=r.next,i=i.baseState;var a=s=null,l=null,c=o;do{var h=c.lane;if((Or&h)===h)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var m={lane:h,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=m,s=i):l=l.next=m,St.lanes|=h,zr|=h}c=c.next}while(c!==null&&c!==o);l===null?s=i:l.next=a,Yn(i,e.memoizedState)||(un=!0),e.memoizedState=i,e.baseState=s,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do o=r.lane,St.lanes|=o,zr|=o,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Ic(t){var e=kn(),n=e.queue;if(n===null)throw Error(oe(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,o=e.memoizedState;if(r!==null){n.pending=null;var s=r=r.next;do o=t(o,s.action),s=s.next;while(s!==r);Yn(o,e.memoizedState)||(un=!0),e.memoizedState=o,e.baseQueue===null&&(e.baseState=o),n.lastRenderedState=o}return[o,i]}function e0(){}function t0(t,e){var n=St,i=kn(),r=e(),o=!Yn(i.memoizedState,r);if(o&&(i.memoizedState=r,un=!0),i=i.queue,zf(r0.bind(null,n,i,t),[t]),i.getSnapshot!==e||o||Bt!==null&&Bt.memoizedState.tag&1){if(n.flags|=2048,Bs(9,i0.bind(null,n,i,r,e),void 0,null),Ht===null)throw Error(oe(349));Or&30||n0(n,e,r)}return r}function n0(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=St.updateQueue,e===null?(e={lastEffect:null,stores:null},St.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function i0(t,e,n,i){e.value=n,e.getSnapshot=i,o0(e)&&s0(t)}function r0(t,e,n){return n(function(){o0(e)&&s0(t)})}function o0(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Yn(t,n)}catch{return!0}}function s0(t){var e=Li(t,1);e!==null&&$n(e,t,1,-1)}function uh(t){var e=ni();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:zs,lastRenderedState:t},e.queue=t,t=t.dispatch=B_.bind(null,St,t),[e.memoizedState,t]}function Bs(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=St.updateQueue,e===null?(e={lastEffect:null,stores:null},St.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function a0(){return kn().memoizedState}function Za(t,e,n,i){var r=ni();St.flags|=t,r.memoizedState=Bs(1|e,n,void 0,i===void 0?null:i)}function Xl(t,e,n,i){var r=kn();i=i===void 0?null:i;var o=void 0;if(Ut!==null){var s=Ut.memoizedState;if(o=s.destroy,i!==null&&Ff(i,s.deps)){r.memoizedState=Bs(e,n,o,i);return}}St.flags|=t,r.memoizedState=Bs(1|e,n,o,i)}function dh(t,e){return Za(8390656,8,t,e)}function zf(t,e){return Xl(2048,8,t,e)}function l0(t,e){return Xl(4,2,t,e)}function c0(t,e){return Xl(4,4,t,e)}function u0(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function d0(t,e,n){return n=n!=null?n.concat([t]):null,Xl(4,4,u0.bind(null,e,t),n)}function Bf(){}function f0(t,e){var n=kn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Ff(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function p0(t,e){var n=kn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Ff(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function h0(t,e,n){return Or&21?(Yn(n,e)||(n=_g(),St.lanes|=n,zr|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,un=!0),t.memoizedState=n)}function O_(t,e){var n=ot;ot=n!==0&&4>n?n:4,t(!0);var i=Rc.transition;Rc.transition={};try{t(!1),e()}finally{ot=n,Rc.transition=i}}function m0(){return kn().memoizedState}function z_(t,e,n){var i=cr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},g0(t))x0(e,n);else if(n=Qg(t,e,n,i),n!==null){var r=rn();$n(n,t,i,r),v0(n,e,i)}}function B_(t,e,n){var i=cr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(g0(t))x0(e,r);else{var o=t.alternate;if(t.lanes===0&&(o===null||o.lanes===0)&&(o=e.lastRenderedReducer,o!==null))try{var s=e.lastRenderedState,a=o(s,n);if(r.hasEagerState=!0,r.eagerState=a,Yn(a,s)){var l=e.interleaved;l===null?(r.next=r,If(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=Qg(t,e,r,i),n!==null&&(r=rn(),$n(n,t,i,r),v0(n,e,i))}}function g0(t){var e=t.alternate;return t===St||e!==null&&e===St}function x0(t,e){Ss=Al=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function v0(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,xf(t,n)}}var wl={readContext:Fn,useCallback:Xt,useContext:Xt,useEffect:Xt,useImperativeHandle:Xt,useInsertionEffect:Xt,useLayoutEffect:Xt,useMemo:Xt,useReducer:Xt,useRef:Xt,useState:Xt,useDebugValue:Xt,useDeferredValue:Xt,useTransition:Xt,useMutableSource:Xt,useSyncExternalStore:Xt,useId:Xt,unstable_isNewReconciler:!1},H_={readContext:Fn,useCallback:function(t,e){return ni().memoizedState=[t,e===void 0?null:e],t},useContext:Fn,useEffect:dh,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Za(4194308,4,u0.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Za(4194308,4,t,e)},useInsertionEffect:function(t,e){return Za(4,2,t,e)},useMemo:function(t,e){var n=ni();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=ni();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=z_.bind(null,St,t),[i.memoizedState,t]},useRef:function(t){var e=ni();return t={current:t},e.memoizedState=t},useState:uh,useDebugValue:Bf,useDeferredValue:function(t){return ni().memoizedState=t},useTransition:function(){var t=uh(!1),e=t[0];return t=O_.bind(null,t[1]),ni().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=St,r=ni();if(_t){if(n===void 0)throw Error(oe(407));n=n()}else{if(n=e(),Ht===null)throw Error(oe(349));Or&30||n0(i,e,n)}r.memoizedState=n;var o={value:n,getSnapshot:e};return r.queue=o,dh(r0.bind(null,i,o,t),[t]),i.flags|=2048,Bs(9,i0.bind(null,i,o,n,e),void 0,null),n},useId:function(){var t=ni(),e=Ht.identifierPrefix;if(_t){var n=bi,i=Ei;n=(i&~(1<<32-Xn(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Os++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=k_++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},V_={readContext:Fn,useCallback:f0,useContext:Fn,useEffect:zf,useImperativeHandle:d0,useInsertionEffect:l0,useLayoutEffect:c0,useMemo:p0,useReducer:Pc,useRef:a0,useState:function(){return Pc(zs)},useDebugValue:Bf,useDeferredValue:function(t){var e=kn();return h0(e,Ut.memoizedState,t)},useTransition:function(){var t=Pc(zs)[0],e=kn().memoizedState;return[t,e]},useMutableSource:e0,useSyncExternalStore:t0,useId:m0,unstable_isNewReconciler:!1},G_={readContext:Fn,useCallback:f0,useContext:Fn,useEffect:zf,useImperativeHandle:d0,useInsertionEffect:l0,useLayoutEffect:c0,useMemo:p0,useReducer:Ic,useRef:a0,useState:function(){return Ic(zs)},useDebugValue:Bf,useDeferredValue:function(t){var e=kn();return Ut===null?e.memoizedState=t:h0(e,Ut.memoizedState,t)},useTransition:function(){var t=Ic(zs)[0],e=kn().memoizedState;return[t,e]},useMutableSource:e0,useSyncExternalStore:t0,useId:m0,unstable_isNewReconciler:!1};function Vn(t,e){if(t&&t.defaultProps){e=Mt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Xu(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Mt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var $l={isMounted:function(t){return(t=t._reactInternals)?Wr(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=rn(),r=cr(t),o=wi(i,r);o.payload=e,n!=null&&(o.callback=n),e=ar(t,o,r),e!==null&&($n(e,t,r,i),Ka(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=rn(),r=cr(t),o=wi(i,r);o.tag=1,o.payload=e,n!=null&&(o.callback=n),e=ar(t,o,r),e!==null&&($n(e,t,r,i),Ka(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=rn(),i=cr(t),r=wi(n,i);r.tag=2,e!=null&&(r.callback=e),e=ar(t,r,i),e!==null&&($n(e,t,i,n),Ka(e,t,i))}};function fh(t,e,n,i,r,o,s){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,o,s):e.prototype&&e.prototype.isPureReactComponent?!Ds(n,i)||!Ds(r,o):!0}function _0(t,e,n){var i=!1,r=fr,o=e.contextType;return typeof o=="object"&&o!==null?o=Fn(o):(r=fn(e)?Fr:Jt.current,i=e.contextTypes,o=(i=i!=null)?Lo(t,r):fr),e=new e(n,o),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=$l,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=o),e}function ph(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&$l.enqueueReplaceState(e,e.state,null)}function $u(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Df(t);var o=e.contextType;typeof o=="object"&&o!==null?r.context=Fn(o):(o=fn(e)?Fr:Jt.current,r.context=Lo(t,o)),r.state=t.memoizedState,o=e.getDerivedStateFromProps,typeof o=="function"&&(Xu(t,e,o,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&$l.enqueueReplaceState(r,r.state,null),bl(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function ko(t,e){try{var n="",i=e;do n+=xv(i),i=i.return;while(i);var r=n}catch(o){r=`
Error generating stack: `+o.message+`
`+o.stack}return{value:t,source:e,stack:r,digest:null}}function Dc(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Yu(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var j_=typeof WeakMap=="function"?WeakMap:Map;function y0(t,e,n){n=wi(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Rl||(Rl=!0,od=i),Yu(t,e)},n}function S0(t,e,n){n=wi(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Yu(t,e)}}var o=t.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){Yu(t,e),typeof i!="function"&&(lr===null?lr=new Set([this]):lr.add(this));var s=e.stack;this.componentDidCatch(e.value,{componentStack:s!==null?s:""})}),n}function hh(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new j_;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=ry.bind(null,t,e,n),e.then(t,t))}function mh(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function gh(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=wi(-1,1),e.tag=2,ar(n,e,1))),n.lanes|=1),t)}var W_=Oi.ReactCurrentOwner,un=!1;function nn(t,e,n,i){e.child=t===null?Kg(e,null,n,i):Uo(e,t.child,n,i)}function xh(t,e,n,i,r){n=n.render;var o=e.ref;return Co(e,r),i=kf(t,e,n,i,o,r),n=Of(),t!==null&&!un?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ni(t,e,r)):(_t&&n&&Tf(e),e.flags|=1,nn(t,e,i,r),e.child)}function vh(t,e,n,i,r){if(t===null){var o=n.type;return typeof o=="function"&&!$f(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=o,M0(t,e,o,i,r)):(t=nl(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(o=t.child,!(t.lanes&r)){var s=o.memoizedProps;if(n=n.compare,n=n!==null?n:Ds,n(s,i)&&t.ref===e.ref)return Ni(t,e,r)}return e.flags|=1,t=ur(o,i),t.ref=e.ref,t.return=e,e.child=t}function M0(t,e,n,i,r){if(t!==null){var o=t.memoizedProps;if(Ds(o,i)&&t.ref===e.ref)if(un=!1,e.pendingProps=i=o,(t.lanes&r)!==0)t.flags&131072&&(un=!0);else return e.lanes=t.lanes,Ni(t,e,r)}return Ku(t,e,n,i,r)}function E0(t,e,n){var i=e.pendingProps,r=i.children,o=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},mt(Eo,yn),yn|=n;else{if(!(n&1073741824))return t=o!==null?o.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,mt(Eo,yn),yn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=o!==null?o.baseLanes:n,mt(Eo,yn),yn|=i}else o!==null?(i=o.baseLanes|n,e.memoizedState=null):i=n,mt(Eo,yn),yn|=i;return nn(t,e,r,n),e.child}function b0(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Ku(t,e,n,i,r){var o=fn(n)?Fr:Jt.current;return o=Lo(e,o),Co(e,r),n=kf(t,e,n,i,o,r),i=Of(),t!==null&&!un?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ni(t,e,r)):(_t&&i&&Tf(e),e.flags|=1,nn(t,e,n,r),e.child)}function _h(t,e,n,i,r){if(fn(n)){var o=!0;_l(e)}else o=!1;if(Co(e,r),e.stateNode===null)Ja(t,e),_0(e,n,i),$u(e,n,i,r),i=!0;else if(t===null){var s=e.stateNode,a=e.memoizedProps;s.props=a;var l=s.context,c=n.contextType;typeof c=="object"&&c!==null?c=Fn(c):(c=fn(n)?Fr:Jt.current,c=Lo(e,c));var h=n.getDerivedStateFromProps,m=typeof h=="function"||typeof s.getSnapshotBeforeUpdate=="function";m||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(a!==i||l!==c)&&ph(e,s,i,c),Ki=!1;var p=e.memoizedState;s.state=p,bl(e,i,s,r),l=e.memoizedState,a!==i||p!==l||dn.current||Ki?(typeof h=="function"&&(Xu(e,n,h,i),l=e.memoizedState),(a=Ki||fh(e,n,a,i,p,l,c))?(m||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),s.props=i,s.state=l,s.context=c,i=a):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{s=e.stateNode,Zg(t,e),a=e.memoizedProps,c=e.type===e.elementType?a:Vn(e.type,a),s.props=c,m=e.pendingProps,p=s.context,l=n.contextType,typeof l=="object"&&l!==null?l=Fn(l):(l=fn(n)?Fr:Jt.current,l=Lo(e,l));var x=n.getDerivedStateFromProps;(h=typeof x=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(a!==m||p!==l)&&ph(e,s,i,l),Ki=!1,p=e.memoizedState,s.state=p,bl(e,i,s,r);var _=e.memoizedState;a!==m||p!==_||dn.current||Ki?(typeof x=="function"&&(Xu(e,n,x,i),_=e.memoizedState),(c=Ki||fh(e,n,c,i,p,_,l)||!1)?(h||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(i,_,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(i,_,l)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||a===t.memoizedProps&&p===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&p===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=_),s.props=i,s.state=_,s.context=l,i=c):(typeof s.componentDidUpdate!="function"||a===t.memoizedProps&&p===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&p===t.memoizedState||(e.flags|=1024),i=!1)}return Qu(t,e,n,i,o,r)}function Qu(t,e,n,i,r,o){b0(t,e);var s=(e.flags&128)!==0;if(!i&&!s)return r&&rh(e,n,!1),Ni(t,e,o);i=e.stateNode,W_.current=e;var a=s&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&s?(e.child=Uo(e,t.child,null,o),e.child=Uo(e,null,a,o)):nn(t,e,a,o),e.memoizedState=i.state,r&&rh(e,n,!0),e.child}function T0(t){var e=t.stateNode;e.pendingContext?ih(t,e.pendingContext,e.pendingContext!==e.context):e.context&&ih(t,e.context,!1),Lf(t,e.containerInfo)}function yh(t,e,n,i,r){return No(),wf(r),e.flags|=256,nn(t,e,n,i),e.child}var Zu={dehydrated:null,treeContext:null,retryLane:0};function Ju(t){return{baseLanes:t,cachePool:null,transitions:null}}function A0(t,e,n){var i=e.pendingProps,r=yt.current,o=!1,s=(e.flags&128)!==0,a;if((a=s)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(o=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),mt(yt,r&1),t===null)return Wu(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(s=i.children,t=i.fallback,o?(i=e.mode,o=e.child,s={mode:"hidden",children:s},!(i&1)&&o!==null?(o.childLanes=0,o.pendingProps=s):o=Ql(s,i,0,null),t=Ur(t,i,n,null),o.return=e,t.return=e,o.sibling=t,e.child=o,e.child.memoizedState=Ju(n),e.memoizedState=Zu,t):Hf(e,s));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return q_(t,e,s,i,a,r,n);if(o){o=i.fallback,s=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(s&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=ur(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?o=ur(a,o):(o=Ur(o,s,n,null),o.flags|=2),o.return=e,i.return=e,i.sibling=o,e.child=i,i=o,o=e.child,s=t.child.memoizedState,s=s===null?Ju(n):{baseLanes:s.baseLanes|n,cachePool:null,transitions:s.transitions},o.memoizedState=s,o.childLanes=t.childLanes&~n,e.memoizedState=Zu,i}return o=t.child,t=o.sibling,i=ur(o,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Hf(t,e){return e=Ql({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function ga(t,e,n,i){return i!==null&&wf(i),Uo(e,t.child,null,n),t=Hf(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function q_(t,e,n,i,r,o,s){if(n)return e.flags&256?(e.flags&=-257,i=Dc(Error(oe(422))),ga(t,e,s,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(o=i.fallback,r=e.mode,i=Ql({mode:"visible",children:i.children},r,0,null),o=Ur(o,r,s,null),o.flags|=2,i.return=e,o.return=e,i.sibling=o,e.child=i,e.mode&1&&Uo(e,t.child,null,s),e.child.memoizedState=Ju(s),e.memoizedState=Zu,o);if(!(e.mode&1))return ga(t,e,s,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,o=Error(oe(419)),i=Dc(o,i,void 0),ga(t,e,s,i)}if(a=(s&t.childLanes)!==0,un||a){if(i=Ht,i!==null){switch(s&-s){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|s)?0:r,r!==0&&r!==o.retryLane&&(o.retryLane=r,Li(t,r),$n(i,t,r,-1))}return Xf(),i=Dc(Error(oe(421))),ga(t,e,s,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=oy.bind(null,t),r._reactRetry=e,null):(t=o.treeContext,Sn=sr(r.nextSibling),Mn=e,_t=!0,jn=null,t!==null&&(Rn[Pn++]=Ei,Rn[Pn++]=bi,Rn[Pn++]=kr,Ei=t.id,bi=t.overflow,kr=e),e=Hf(e,i.children),e.flags|=4096,e)}function Sh(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),qu(t.return,e,n)}function Lc(t,e,n,i,r){var o=t.memoizedState;o===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(o.isBackwards=e,o.rendering=null,o.renderingStartTime=0,o.last=i,o.tail=n,o.tailMode=r)}function w0(t,e,n){var i=e.pendingProps,r=i.revealOrder,o=i.tail;if(nn(t,e,i.children,n),i=yt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Sh(t,n,e);else if(t.tag===19)Sh(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(mt(yt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Tl(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Lc(e,!1,r,n,o);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Tl(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Lc(e,!0,n,null,o);break;case"together":Lc(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Ja(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Ni(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),zr|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(oe(153));if(e.child!==null){for(t=e.child,n=ur(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=ur(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function X_(t,e,n){switch(e.tag){case 3:T0(e),No();break;case 5:Jg(e);break;case 1:fn(e.type)&&_l(e);break;case 4:Lf(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;mt(Ml,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(mt(yt,yt.current&1),e.flags|=128,null):n&e.child.childLanes?A0(t,e,n):(mt(yt,yt.current&1),t=Ni(t,e,n),t!==null?t.sibling:null);mt(yt,yt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return w0(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),mt(yt,yt.current),i)break;return null;case 22:case 23:return e.lanes=0,E0(t,e,n)}return Ni(t,e,n)}var C0,ed,R0,P0;C0=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};ed=function(){};R0=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,Pr(li.current);var o=null;switch(n){case"input":r=Mu(t,r),i=Mu(t,i),o=[];break;case"select":r=Mt({},r,{value:void 0}),i=Mt({},i,{value:void 0}),o=[];break;case"textarea":r=Tu(t,r),i=Tu(t,i),o=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=xl)}wu(n,i);var s;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(s in a)a.hasOwnProperty(s)&&(n||(n={}),n[s]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Ts.hasOwnProperty(c)?o||(o=[]):(o=o||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(s in a)!a.hasOwnProperty(s)||l&&l.hasOwnProperty(s)||(n||(n={}),n[s]="");for(s in l)l.hasOwnProperty(s)&&a[s]!==l[s]&&(n||(n={}),n[s]=l[s])}else n||(o||(o=[]),o.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(o=o||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(o=o||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Ts.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&xt("scroll",t),o||a===l||(o=[])):(o=o||[]).push(c,l))}n&&(o=o||[]).push("style",n);var c=o;(e.updateQueue=c)&&(e.flags|=4)}};P0=function(t,e,n,i){n!==i&&(e.flags|=4)};function ts(t,e){if(!_t)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function $t(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function $_(t,e,n){var i=e.pendingProps;switch(Af(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $t(e),null;case 1:return fn(e.type)&&vl(),$t(e),null;case 3:return i=e.stateNode,Fo(),vt(dn),vt(Jt),Uf(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(ha(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,jn!==null&&(ld(jn),jn=null))),ed(t,e),$t(e),null;case 5:Nf(e);var r=Pr(ks.current);if(n=e.type,t!==null&&e.stateNode!=null)R0(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(oe(166));return $t(e),null}if(t=Pr(li.current),ha(e)){i=e.stateNode,n=e.type;var o=e.memoizedProps;switch(i[ri]=e,i[Us]=o,t=(e.mode&1)!==0,n){case"dialog":xt("cancel",i),xt("close",i);break;case"iframe":case"object":case"embed":xt("load",i);break;case"video":case"audio":for(r=0;r<ps.length;r++)xt(ps[r],i);break;case"source":xt("error",i);break;case"img":case"image":case"link":xt("error",i),xt("load",i);break;case"details":xt("toggle",i);break;case"input":Pp(i,o),xt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!o.multiple},xt("invalid",i);break;case"textarea":Dp(i,o),xt("invalid",i)}wu(n,o),r=null;for(var s in o)if(o.hasOwnProperty(s)){var a=o[s];s==="children"?typeof a=="string"?i.textContent!==a&&(o.suppressHydrationWarning!==!0&&pa(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(o.suppressHydrationWarning!==!0&&pa(i.textContent,a,t),r=["children",""+a]):Ts.hasOwnProperty(s)&&a!=null&&s==="onScroll"&&xt("scroll",i)}switch(n){case"input":oa(i),Ip(i,o,!0);break;case"textarea":oa(i),Lp(i);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(i.onclick=xl)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{s=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=rg(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=s.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=s.createElement(n,{is:i.is}):(t=s.createElement(n),n==="select"&&(s=t,i.multiple?s.multiple=!0:i.size&&(s.size=i.size))):t=s.createElementNS(t,n),t[ri]=e,t[Us]=i,C0(t,e,!1,!1),e.stateNode=t;e:{switch(s=Cu(n,i),n){case"dialog":xt("cancel",t),xt("close",t),r=i;break;case"iframe":case"object":case"embed":xt("load",t),r=i;break;case"video":case"audio":for(r=0;r<ps.length;r++)xt(ps[r],t);r=i;break;case"source":xt("error",t),r=i;break;case"img":case"image":case"link":xt("error",t),xt("load",t),r=i;break;case"details":xt("toggle",t),r=i;break;case"input":Pp(t,i),r=Mu(t,i),xt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Mt({},i,{value:void 0}),xt("invalid",t);break;case"textarea":Dp(t,i),r=Tu(t,i),xt("invalid",t);break;default:r=i}wu(n,r),a=r;for(o in a)if(a.hasOwnProperty(o)){var l=a[o];o==="style"?ag(t,l):o==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&og(t,l)):o==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&As(t,l):typeof l=="number"&&As(t,""+l):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(Ts.hasOwnProperty(o)?l!=null&&o==="onScroll"&&xt("scroll",t):l!=null&&df(t,o,l,s))}switch(n){case"input":oa(t),Ip(t,i,!1);break;case"textarea":oa(t),Lp(t);break;case"option":i.value!=null&&t.setAttribute("value",""+dr(i.value));break;case"select":t.multiple=!!i.multiple,o=i.value,o!=null?bo(t,!!i.multiple,o,!1):i.defaultValue!=null&&bo(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=xl)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return $t(e),null;case 6:if(t&&e.stateNode!=null)P0(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(oe(166));if(n=Pr(ks.current),Pr(li.current),ha(e)){if(i=e.stateNode,n=e.memoizedProps,i[ri]=e,(o=i.nodeValue!==n)&&(t=Mn,t!==null))switch(t.tag){case 3:pa(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&pa(i.nodeValue,n,(t.mode&1)!==0)}o&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[ri]=e,e.stateNode=i}return $t(e),null;case 13:if(vt(yt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(_t&&Sn!==null&&e.mode&1&&!(e.flags&128))$g(),No(),e.flags|=98560,o=!1;else if(o=ha(e),i!==null&&i.dehydrated!==null){if(t===null){if(!o)throw Error(oe(318));if(o=e.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(oe(317));o[ri]=e}else No(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;$t(e),o=!1}else jn!==null&&(ld(jn),jn=null),o=!0;if(!o)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||yt.current&1?Ft===0&&(Ft=3):Xf())),e.updateQueue!==null&&(e.flags|=4),$t(e),null);case 4:return Fo(),ed(t,e),t===null&&Ls(e.stateNode.containerInfo),$t(e),null;case 10:return Pf(e.type._context),$t(e),null;case 17:return fn(e.type)&&vl(),$t(e),null;case 19:if(vt(yt),o=e.memoizedState,o===null)return $t(e),null;if(i=(e.flags&128)!==0,s=o.rendering,s===null)if(i)ts(o,!1);else{if(Ft!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(s=Tl(t),s!==null){for(e.flags|=128,ts(o,!1),i=s.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)o=n,t=i,o.flags&=14680066,s=o.alternate,s===null?(o.childLanes=0,o.lanes=t,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=s.childLanes,o.lanes=s.lanes,o.child=s.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=s.memoizedProps,o.memoizedState=s.memoizedState,o.updateQueue=s.updateQueue,o.type=s.type,t=s.dependencies,o.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return mt(yt,yt.current&1|2),e.child}t=t.sibling}o.tail!==null&&Pt()>Oo&&(e.flags|=128,i=!0,ts(o,!1),e.lanes=4194304)}else{if(!i)if(t=Tl(s),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),ts(o,!0),o.tail===null&&o.tailMode==="hidden"&&!s.alternate&&!_t)return $t(e),null}else 2*Pt()-o.renderingStartTime>Oo&&n!==1073741824&&(e.flags|=128,i=!0,ts(o,!1),e.lanes=4194304);o.isBackwards?(s.sibling=e.child,e.child=s):(n=o.last,n!==null?n.sibling=s:e.child=s,o.last=s)}return o.tail!==null?(e=o.tail,o.rendering=e,o.tail=e.sibling,o.renderingStartTime=Pt(),e.sibling=null,n=yt.current,mt(yt,i?n&1|2:n&1),e):($t(e),null);case 22:case 23:return qf(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?yn&1073741824&&($t(e),e.subtreeFlags&6&&(e.flags|=8192)):$t(e),null;case 24:return null;case 25:return null}throw Error(oe(156,e.tag))}function Y_(t,e){switch(Af(e),e.tag){case 1:return fn(e.type)&&vl(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Fo(),vt(dn),vt(Jt),Uf(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Nf(e),null;case 13:if(vt(yt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(oe(340));No()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return vt(yt),null;case 4:return Fo(),null;case 10:return Pf(e.type._context),null;case 22:case 23:return qf(),null;case 24:return null;default:return null}}var xa=!1,Qt=!1,K_=typeof WeakSet=="function"?WeakSet:Set,be=null;function Mo(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Tt(t,e,i)}else n.current=null}function td(t,e,n){try{n()}catch(i){Tt(t,e,i)}}var Mh=!1;function Q_(t,e){if(Ou=hl,t=Ug(),bf(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var s=0,a=-1,l=-1,c=0,h=0,m=t,p=null;t:for(;;){for(var x;m!==n||r!==0&&m.nodeType!==3||(a=s+r),m!==o||i!==0&&m.nodeType!==3||(l=s+i),m.nodeType===3&&(s+=m.nodeValue.length),(x=m.firstChild)!==null;)p=m,m=x;for(;;){if(m===t)break t;if(p===n&&++c===r&&(a=s),p===o&&++h===i&&(l=s),(x=m.nextSibling)!==null)break;m=p,p=m.parentNode}m=x}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(zu={focusedElem:t,selectionRange:n},hl=!1,be=e;be!==null;)if(e=be,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,be=t;else for(;be!==null;){e=be;try{var _=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var y=_.memoizedProps,g=_.memoizedState,f=e.stateNode,v=f.getSnapshotBeforeUpdate(e.elementType===e.type?y:Vn(e.type,y),g);f.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var S=e.stateNode.containerInfo;S.nodeType===1?S.textContent="":S.nodeType===9&&S.documentElement&&S.removeChild(S.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(oe(163))}}catch(M){Tt(e,e.return,M)}if(t=e.sibling,t!==null){t.return=e.return,be=t;break}be=e.return}return _=Mh,Mh=!1,_}function Ms(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var o=r.destroy;r.destroy=void 0,o!==void 0&&td(e,n,o)}r=r.next}while(r!==i)}}function Yl(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function nd(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function I0(t){var e=t.alternate;e!==null&&(t.alternate=null,I0(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[ri],delete e[Us],delete e[Vu],delete e[L_],delete e[N_])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function D0(t){return t.tag===5||t.tag===3||t.tag===4}function Eh(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||D0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function id(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=xl));else if(i!==4&&(t=t.child,t!==null))for(id(t,e,n),t=t.sibling;t!==null;)id(t,e,n),t=t.sibling}function rd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(rd(t,e,n),t=t.sibling;t!==null;)rd(t,e,n),t=t.sibling}var Vt=null,Gn=!1;function Vi(t,e,n){for(n=n.child;n!==null;)L0(t,e,n),n=n.sibling}function L0(t,e,n){if(ai&&typeof ai.onCommitFiberUnmount=="function")try{ai.onCommitFiberUnmount(Hl,n)}catch{}switch(n.tag){case 5:Qt||Mo(n,e);case 6:var i=Vt,r=Gn;Vt=null,Vi(t,e,n),Vt=i,Gn=r,Vt!==null&&(Gn?(t=Vt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Vt.removeChild(n.stateNode));break;case 18:Vt!==null&&(Gn?(t=Vt,n=n.stateNode,t.nodeType===8?Ac(t.parentNode,n):t.nodeType===1&&Ac(t,n),Ps(t)):Ac(Vt,n.stateNode));break;case 4:i=Vt,r=Gn,Vt=n.stateNode.containerInfo,Gn=!0,Vi(t,e,n),Vt=i,Gn=r;break;case 0:case 11:case 14:case 15:if(!Qt&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var o=r,s=o.destroy;o=o.tag,s!==void 0&&(o&2||o&4)&&td(n,e,s),r=r.next}while(r!==i)}Vi(t,e,n);break;case 1:if(!Qt&&(Mo(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){Tt(n,e,a)}Vi(t,e,n);break;case 21:Vi(t,e,n);break;case 22:n.mode&1?(Qt=(i=Qt)||n.memoizedState!==null,Vi(t,e,n),Qt=i):Vi(t,e,n);break;default:Vi(t,e,n)}}function bh(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new K_),e.forEach(function(i){var r=sy.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function On(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var o=t,s=e,a=s;e:for(;a!==null;){switch(a.tag){case 5:Vt=a.stateNode,Gn=!1;break e;case 3:Vt=a.stateNode.containerInfo,Gn=!0;break e;case 4:Vt=a.stateNode.containerInfo,Gn=!0;break e}a=a.return}if(Vt===null)throw Error(oe(160));L0(o,s,r),Vt=null,Gn=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Tt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)N0(e,t),e=e.sibling}function N0(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(On(e,t),Jn(t),i&4){try{Ms(3,t,t.return),Yl(3,t)}catch(y){Tt(t,t.return,y)}try{Ms(5,t,t.return)}catch(y){Tt(t,t.return,y)}}break;case 1:On(e,t),Jn(t),i&512&&n!==null&&Mo(n,n.return);break;case 5:if(On(e,t),Jn(t),i&512&&n!==null&&Mo(n,n.return),t.flags&32){var r=t.stateNode;try{As(r,"")}catch(y){Tt(t,t.return,y)}}if(i&4&&(r=t.stateNode,r!=null)){var o=t.memoizedProps,s=n!==null?n.memoizedProps:o,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&o.type==="radio"&&o.name!=null&&ng(r,o),Cu(a,s);var c=Cu(a,o);for(s=0;s<l.length;s+=2){var h=l[s],m=l[s+1];h==="style"?ag(r,m):h==="dangerouslySetInnerHTML"?og(r,m):h==="children"?As(r,m):df(r,h,m,c)}switch(a){case"input":Eu(r,o);break;case"textarea":ig(r,o);break;case"select":var p=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!o.multiple;var x=o.value;x!=null?bo(r,!!o.multiple,x,!1):p!==!!o.multiple&&(o.defaultValue!=null?bo(r,!!o.multiple,o.defaultValue,!0):bo(r,!!o.multiple,o.multiple?[]:"",!1))}r[Us]=o}catch(y){Tt(t,t.return,y)}}break;case 6:if(On(e,t),Jn(t),i&4){if(t.stateNode===null)throw Error(oe(162));r=t.stateNode,o=t.memoizedProps;try{r.nodeValue=o}catch(y){Tt(t,t.return,y)}}break;case 3:if(On(e,t),Jn(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Ps(e.containerInfo)}catch(y){Tt(t,t.return,y)}break;case 4:On(e,t),Jn(t);break;case 13:On(e,t),Jn(t),r=t.child,r.flags&8192&&(o=r.memoizedState!==null,r.stateNode.isHidden=o,!o||r.alternate!==null&&r.alternate.memoizedState!==null||(jf=Pt())),i&4&&bh(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(Qt=(c=Qt)||h,On(e,t),Qt=c):On(e,t),Jn(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!h&&t.mode&1)for(be=t,h=t.child;h!==null;){for(m=be=h;be!==null;){switch(p=be,x=p.child,p.tag){case 0:case 11:case 14:case 15:Ms(4,p,p.return);break;case 1:Mo(p,p.return);var _=p.stateNode;if(typeof _.componentWillUnmount=="function"){i=p,n=p.return;try{e=i,_.props=e.memoizedProps,_.state=e.memoizedState,_.componentWillUnmount()}catch(y){Tt(i,n,y)}}break;case 5:Mo(p,p.return);break;case 22:if(p.memoizedState!==null){Ah(m);continue}}x!==null?(x.return=p,be=x):Ah(m)}h=h.sibling}e:for(h=null,m=t;;){if(m.tag===5){if(h===null){h=m;try{r=m.stateNode,c?(o=r.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(a=m.stateNode,l=m.memoizedProps.style,s=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=sg("display",s))}catch(y){Tt(t,t.return,y)}}}else if(m.tag===6){if(h===null)try{m.stateNode.nodeValue=c?"":m.memoizedProps}catch(y){Tt(t,t.return,y)}}else if((m.tag!==22&&m.tag!==23||m.memoizedState===null||m===t)&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===t)break e;for(;m.sibling===null;){if(m.return===null||m.return===t)break e;h===m&&(h=null),m=m.return}h===m&&(h=null),m.sibling.return=m.return,m=m.sibling}}break;case 19:On(e,t),Jn(t),i&4&&bh(t);break;case 21:break;default:On(e,t),Jn(t)}}function Jn(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(D0(n)){var i=n;break e}n=n.return}throw Error(oe(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(As(r,""),i.flags&=-33);var o=Eh(t);rd(t,o,r);break;case 3:case 4:var s=i.stateNode.containerInfo,a=Eh(t);id(t,a,s);break;default:throw Error(oe(161))}}catch(l){Tt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function Z_(t,e,n){be=t,U0(t)}function U0(t,e,n){for(var i=(t.mode&1)!==0;be!==null;){var r=be,o=r.child;if(r.tag===22&&i){var s=r.memoizedState!==null||xa;if(!s){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Qt;a=xa;var c=Qt;if(xa=s,(Qt=l)&&!c)for(be=r;be!==null;)s=be,l=s.child,s.tag===22&&s.memoizedState!==null?wh(r):l!==null?(l.return=s,be=l):wh(r);for(;o!==null;)be=o,U0(o),o=o.sibling;be=r,xa=a,Qt=c}Th(t)}else r.subtreeFlags&8772&&o!==null?(o.return=r,be=o):Th(t)}}function Th(t){for(;be!==null;){var e=be;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Qt||Yl(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Qt)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:Vn(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var o=e.updateQueue;o!==null&&ch(e,o,i);break;case 3:var s=e.updateQueue;if(s!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}ch(e,s,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var h=c.memoizedState;if(h!==null){var m=h.dehydrated;m!==null&&Ps(m)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(oe(163))}Qt||e.flags&512&&nd(e)}catch(p){Tt(e,e.return,p)}}if(e===t){be=null;break}if(n=e.sibling,n!==null){n.return=e.return,be=n;break}be=e.return}}function Ah(t){for(;be!==null;){var e=be;if(e===t){be=null;break}var n=e.sibling;if(n!==null){n.return=e.return,be=n;break}be=e.return}}function wh(t){for(;be!==null;){var e=be;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Yl(4,e)}catch(l){Tt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Tt(e,r,l)}}var o=e.return;try{nd(e)}catch(l){Tt(e,o,l)}break;case 5:var s=e.return;try{nd(e)}catch(l){Tt(e,s,l)}}}catch(l){Tt(e,e.return,l)}if(e===t){be=null;break}var a=e.sibling;if(a!==null){a.return=e.return,be=a;break}be=e.return}}var J_=Math.ceil,Cl=Oi.ReactCurrentDispatcher,Vf=Oi.ReactCurrentOwner,Nn=Oi.ReactCurrentBatchConfig,Qe=0,Ht=null,Lt=null,jt=0,yn=0,Eo=gr(0),Ft=0,Hs=null,zr=0,Kl=0,Gf=0,Es=null,cn=null,jf=0,Oo=1/0,yi=null,Rl=!1,od=null,lr=null,va=!1,tr=null,Pl=0,bs=0,sd=null,el=-1,tl=0;function rn(){return Qe&6?Pt():el!==-1?el:el=Pt()}function cr(t){return t.mode&1?Qe&2&&jt!==0?jt&-jt:F_.transition!==null?(tl===0&&(tl=_g()),tl):(t=ot,t!==0||(t=window.event,t=t===void 0?16:Ag(t.type)),t):1}function $n(t,e,n,i){if(50<bs)throw bs=0,sd=null,Error(oe(185));Ws(t,n,i),(!(Qe&2)||t!==Ht)&&(t===Ht&&(!(Qe&2)&&(Kl|=n),Ft===4&&Zi(t,jt)),pn(t,i),n===1&&Qe===0&&!(e.mode&1)&&(Oo=Pt()+500,ql&&xr()))}function pn(t,e){var n=t.callbackNode;Fv(t,e);var i=pl(t,t===Ht?jt:0);if(i===0)n!==null&&Fp(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Fp(n),e===1)t.tag===0?U_(Ch.bind(null,t)):Wg(Ch.bind(null,t)),I_(function(){!(Qe&6)&&xr()}),n=null;else{switch(yg(i)){case 1:n=gf;break;case 4:n=xg;break;case 16:n=fl;break;case 536870912:n=vg;break;default:n=fl}n=G0(n,F0.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function F0(t,e){if(el=-1,tl=0,Qe&6)throw Error(oe(327));var n=t.callbackNode;if(Ro()&&t.callbackNode!==n)return null;var i=pl(t,t===Ht?jt:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Il(t,i);else{e=i;var r=Qe;Qe|=2;var o=O0();(Ht!==t||jt!==e)&&(yi=null,Oo=Pt()+500,Nr(t,e));do try{ny();break}catch(a){k0(t,a)}while(!0);Rf(),Cl.current=o,Qe=r,Lt!==null?e=0:(Ht=null,jt=0,e=Ft)}if(e!==0){if(e===2&&(r=Lu(t),r!==0&&(i=r,e=ad(t,r))),e===1)throw n=Hs,Nr(t,0),Zi(t,i),pn(t,Pt()),n;if(e===6)Zi(t,i);else{if(r=t.current.alternate,!(i&30)&&!ey(r)&&(e=Il(t,i),e===2&&(o=Lu(t),o!==0&&(i=o,e=ad(t,o))),e===1))throw n=Hs,Nr(t,0),Zi(t,i),pn(t,Pt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(oe(345));case 2:br(t,cn,yi);break;case 3:if(Zi(t,i),(i&130023424)===i&&(e=jf+500-Pt(),10<e)){if(pl(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){rn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Hu(br.bind(null,t,cn,yi),e);break}br(t,cn,yi);break;case 4:if(Zi(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var s=31-Xn(i);o=1<<s,s=e[s],s>r&&(r=s),i&=~o}if(i=r,i=Pt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*J_(i/1960))-i,10<i){t.timeoutHandle=Hu(br.bind(null,t,cn,yi),i);break}br(t,cn,yi);break;case 5:br(t,cn,yi);break;default:throw Error(oe(329))}}}return pn(t,Pt()),t.callbackNode===n?F0.bind(null,t):null}function ad(t,e){var n=Es;return t.current.memoizedState.isDehydrated&&(Nr(t,e).flags|=256),t=Il(t,e),t!==2&&(e=cn,cn=n,e!==null&&ld(e)),t}function ld(t){cn===null?cn=t:cn.push.apply(cn,t)}function ey(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],o=r.getSnapshot;r=r.value;try{if(!Yn(o(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Zi(t,e){for(e&=~Gf,e&=~Kl,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Xn(e),i=1<<n;t[n]=-1,e&=~i}}function Ch(t){if(Qe&6)throw Error(oe(327));Ro();var e=pl(t,0);if(!(e&1))return pn(t,Pt()),null;var n=Il(t,e);if(t.tag!==0&&n===2){var i=Lu(t);i!==0&&(e=i,n=ad(t,i))}if(n===1)throw n=Hs,Nr(t,0),Zi(t,e),pn(t,Pt()),n;if(n===6)throw Error(oe(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,br(t,cn,yi),pn(t,Pt()),null}function Wf(t,e){var n=Qe;Qe|=1;try{return t(e)}finally{Qe=n,Qe===0&&(Oo=Pt()+500,ql&&xr())}}function Br(t){tr!==null&&tr.tag===0&&!(Qe&6)&&Ro();var e=Qe;Qe|=1;var n=Nn.transition,i=ot;try{if(Nn.transition=null,ot=1,t)return t()}finally{ot=i,Nn.transition=n,Qe=e,!(Qe&6)&&xr()}}function qf(){yn=Eo.current,vt(Eo)}function Nr(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,P_(n)),Lt!==null)for(n=Lt.return;n!==null;){var i=n;switch(Af(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&vl();break;case 3:Fo(),vt(dn),vt(Jt),Uf();break;case 5:Nf(i);break;case 4:Fo();break;case 13:vt(yt);break;case 19:vt(yt);break;case 10:Pf(i.type._context);break;case 22:case 23:qf()}n=n.return}if(Ht=t,Lt=t=ur(t.current,null),jt=yn=e,Ft=0,Hs=null,Gf=Kl=zr=0,cn=Es=null,Rr!==null){for(e=0;e<Rr.length;e++)if(n=Rr[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,o=n.pending;if(o!==null){var s=o.next;o.next=r,i.next=s}n.pending=i}Rr=null}return t}function k0(t,e){do{var n=Lt;try{if(Rf(),Qa.current=wl,Al){for(var i=St.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Al=!1}if(Or=0,Bt=Ut=St=null,Ss=!1,Os=0,Vf.current=null,n===null||n.return===null){Ft=1,Hs=e,Lt=null;break}e:{var o=t,s=n.return,a=n,l=e;if(e=jt,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,h=a,m=h.tag;if(!(h.mode&1)&&(m===0||m===11||m===15)){var p=h.alternate;p?(h.updateQueue=p.updateQueue,h.memoizedState=p.memoizedState,h.lanes=p.lanes):(h.updateQueue=null,h.memoizedState=null)}var x=mh(s);if(x!==null){x.flags&=-257,gh(x,s,a,o,e),x.mode&1&&hh(o,c,e),e=x,l=c;var _=e.updateQueue;if(_===null){var y=new Set;y.add(l),e.updateQueue=y}else _.add(l);break e}else{if(!(e&1)){hh(o,c,e),Xf();break e}l=Error(oe(426))}}else if(_t&&a.mode&1){var g=mh(s);if(g!==null){!(g.flags&65536)&&(g.flags|=256),gh(g,s,a,o,e),wf(ko(l,a));break e}}o=l=ko(l,a),Ft!==4&&(Ft=2),Es===null?Es=[o]:Es.push(o),o=s;do{switch(o.tag){case 3:o.flags|=65536,e&=-e,o.lanes|=e;var f=y0(o,l,e);lh(o,f);break e;case 1:a=l;var v=o.type,S=o.stateNode;if(!(o.flags&128)&&(typeof v.getDerivedStateFromError=="function"||S!==null&&typeof S.componentDidCatch=="function"&&(lr===null||!lr.has(S)))){o.flags|=65536,e&=-e,o.lanes|=e;var M=S0(o,a,e);lh(o,M);break e}}o=o.return}while(o!==null)}B0(n)}catch(w){e=w,Lt===n&&n!==null&&(Lt=n=n.return);continue}break}while(!0)}function O0(){var t=Cl.current;return Cl.current=wl,t===null?wl:t}function Xf(){(Ft===0||Ft===3||Ft===2)&&(Ft=4),Ht===null||!(zr&268435455)&&!(Kl&268435455)||Zi(Ht,jt)}function Il(t,e){var n=Qe;Qe|=2;var i=O0();(Ht!==t||jt!==e)&&(yi=null,Nr(t,e));do try{ty();break}catch(r){k0(t,r)}while(!0);if(Rf(),Qe=n,Cl.current=i,Lt!==null)throw Error(oe(261));return Ht=null,jt=0,Ft}function ty(){for(;Lt!==null;)z0(Lt)}function ny(){for(;Lt!==null&&!wv();)z0(Lt)}function z0(t){var e=V0(t.alternate,t,yn);t.memoizedProps=t.pendingProps,e===null?B0(t):Lt=e,Vf.current=null}function B0(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=Y_(n,e),n!==null){n.flags&=32767,Lt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Ft=6,Lt=null;return}}else if(n=$_(n,e,yn),n!==null){Lt=n;return}if(e=e.sibling,e!==null){Lt=e;return}Lt=e=t}while(e!==null);Ft===0&&(Ft=5)}function br(t,e,n){var i=ot,r=Nn.transition;try{Nn.transition=null,ot=1,iy(t,e,n,i)}finally{Nn.transition=r,ot=i}return null}function iy(t,e,n,i){do Ro();while(tr!==null);if(Qe&6)throw Error(oe(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(oe(177));t.callbackNode=null,t.callbackPriority=0;var o=n.lanes|n.childLanes;if(kv(t,o),t===Ht&&(Lt=Ht=null,jt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||va||(va=!0,G0(fl,function(){return Ro(),null})),o=(n.flags&15990)!==0,n.subtreeFlags&15990||o){o=Nn.transition,Nn.transition=null;var s=ot;ot=1;var a=Qe;Qe|=4,Vf.current=null,Q_(t,n),N0(n,t),E_(zu),hl=!!Ou,zu=Ou=null,t.current=n,Z_(n),Cv(),Qe=a,ot=s,Nn.transition=o}else t.current=n;if(va&&(va=!1,tr=t,Pl=r),o=t.pendingLanes,o===0&&(lr=null),Iv(n.stateNode),pn(t,Pt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Rl)throw Rl=!1,t=od,od=null,t;return Pl&1&&t.tag!==0&&Ro(),o=t.pendingLanes,o&1?t===sd?bs++:(bs=0,sd=t):bs=0,xr(),null}function Ro(){if(tr!==null){var t=yg(Pl),e=Nn.transition,n=ot;try{if(Nn.transition=null,ot=16>t?16:t,tr===null)var i=!1;else{if(t=tr,tr=null,Pl=0,Qe&6)throw Error(oe(331));var r=Qe;for(Qe|=4,be=t.current;be!==null;){var o=be,s=o.child;if(be.flags&16){var a=o.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(be=c;be!==null;){var h=be;switch(h.tag){case 0:case 11:case 15:Ms(8,h,o)}var m=h.child;if(m!==null)m.return=h,be=m;else for(;be!==null;){h=be;var p=h.sibling,x=h.return;if(I0(h),h===c){be=null;break}if(p!==null){p.return=x,be=p;break}be=x}}}var _=o.alternate;if(_!==null){var y=_.child;if(y!==null){_.child=null;do{var g=y.sibling;y.sibling=null,y=g}while(y!==null)}}be=o}}if(o.subtreeFlags&2064&&s!==null)s.return=o,be=s;else e:for(;be!==null;){if(o=be,o.flags&2048)switch(o.tag){case 0:case 11:case 15:Ms(9,o,o.return)}var f=o.sibling;if(f!==null){f.return=o.return,be=f;break e}be=o.return}}var v=t.current;for(be=v;be!==null;){s=be;var S=s.child;if(s.subtreeFlags&2064&&S!==null)S.return=s,be=S;else e:for(s=v;be!==null;){if(a=be,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Yl(9,a)}}catch(w){Tt(a,a.return,w)}if(a===s){be=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,be=M;break e}be=a.return}}if(Qe=r,xr(),ai&&typeof ai.onPostCommitFiberRoot=="function")try{ai.onPostCommitFiberRoot(Hl,t)}catch{}i=!0}return i}finally{ot=n,Nn.transition=e}}return!1}function Rh(t,e,n){e=ko(n,e),e=y0(t,e,1),t=ar(t,e,1),e=rn(),t!==null&&(Ws(t,1,e),pn(t,e))}function Tt(t,e,n){if(t.tag===3)Rh(t,t,n);else for(;e!==null;){if(e.tag===3){Rh(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(lr===null||!lr.has(i))){t=ko(n,t),t=S0(e,t,1),e=ar(e,t,1),t=rn(),e!==null&&(Ws(e,1,t),pn(e,t));break}}e=e.return}}function ry(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=rn(),t.pingedLanes|=t.suspendedLanes&n,Ht===t&&(jt&n)===n&&(Ft===4||Ft===3&&(jt&130023424)===jt&&500>Pt()-jf?Nr(t,0):Gf|=n),pn(t,e)}function H0(t,e){e===0&&(t.mode&1?(e=la,la<<=1,!(la&130023424)&&(la=4194304)):e=1);var n=rn();t=Li(t,e),t!==null&&(Ws(t,e,n),pn(t,n))}function oy(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),H0(t,n)}function sy(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(oe(314))}i!==null&&i.delete(e),H0(t,n)}var V0;V0=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||dn.current)un=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return un=!1,X_(t,e,n);un=!!(t.flags&131072)}else un=!1,_t&&e.flags&1048576&&qg(e,Sl,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Ja(t,e),t=e.pendingProps;var r=Lo(e,Jt.current);Co(e,n),r=kf(null,e,i,t,r,n);var o=Of();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,fn(i)?(o=!0,_l(e)):o=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Df(e),r.updater=$l,e.stateNode=r,r._reactInternals=e,$u(e,i,t,n),e=Qu(null,e,i,!0,o,n)):(e.tag=0,_t&&o&&Tf(e),nn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Ja(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=ly(i),t=Vn(i,t),r){case 0:e=Ku(null,e,i,t,n);break e;case 1:e=_h(null,e,i,t,n);break e;case 11:e=xh(null,e,i,t,n);break e;case 14:e=vh(null,e,i,Vn(i.type,t),n);break e}throw Error(oe(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Vn(i,r),Ku(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Vn(i,r),_h(t,e,i,r,n);case 3:e:{if(T0(e),t===null)throw Error(oe(387));i=e.pendingProps,o=e.memoizedState,r=o.element,Zg(t,e),bl(e,i,null,n);var s=e.memoizedState;if(i=s.element,o.isDehydrated)if(o={element:i,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},e.updateQueue.baseState=o,e.memoizedState=o,e.flags&256){r=ko(Error(oe(423)),e),e=yh(t,e,i,n,r);break e}else if(i!==r){r=ko(Error(oe(424)),e),e=yh(t,e,i,n,r);break e}else for(Sn=sr(e.stateNode.containerInfo.firstChild),Mn=e,_t=!0,jn=null,n=Kg(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(No(),i===r){e=Ni(t,e,n);break e}nn(t,e,i,n)}e=e.child}return e;case 5:return Jg(e),t===null&&Wu(e),i=e.type,r=e.pendingProps,o=t!==null?t.memoizedProps:null,s=r.children,Bu(i,r)?s=null:o!==null&&Bu(i,o)&&(e.flags|=32),b0(t,e),nn(t,e,s,n),e.child;case 6:return t===null&&Wu(e),null;case 13:return A0(t,e,n);case 4:return Lf(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Uo(e,null,i,n):nn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Vn(i,r),xh(t,e,i,r,n);case 7:return nn(t,e,e.pendingProps,n),e.child;case 8:return nn(t,e,e.pendingProps.children,n),e.child;case 12:return nn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,o=e.memoizedProps,s=r.value,mt(Ml,i._currentValue),i._currentValue=s,o!==null)if(Yn(o.value,s)){if(o.children===r.children&&!dn.current){e=Ni(t,e,n);break e}}else for(o=e.child,o!==null&&(o.return=e);o!==null;){var a=o.dependencies;if(a!==null){s=o.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(o.tag===1){l=wi(-1,n&-n),l.tag=2;var c=o.updateQueue;if(c!==null){c=c.shared;var h=c.pending;h===null?l.next=l:(l.next=h.next,h.next=l),c.pending=l}}o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),qu(o.return,n,e),a.lanes|=n;break}l=l.next}}else if(o.tag===10)s=o.type===e.type?null:o.child;else if(o.tag===18){if(s=o.return,s===null)throw Error(oe(341));s.lanes|=n,a=s.alternate,a!==null&&(a.lanes|=n),qu(s,n,e),s=o.sibling}else s=o.child;if(s!==null)s.return=o;else for(s=o;s!==null;){if(s===e){s=null;break}if(o=s.sibling,o!==null){o.return=s.return,s=o;break}s=s.return}o=s}nn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Co(e,n),r=Fn(r),i=i(r),e.flags|=1,nn(t,e,i,n),e.child;case 14:return i=e.type,r=Vn(i,e.pendingProps),r=Vn(i.type,r),vh(t,e,i,r,n);case 15:return M0(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Vn(i,r),Ja(t,e),e.tag=1,fn(i)?(t=!0,_l(e)):t=!1,Co(e,n),_0(e,i,r),$u(e,i,r,n),Qu(null,e,i,!0,t,n);case 19:return w0(t,e,n);case 22:return E0(t,e,n)}throw Error(oe(156,e.tag))};function G0(t,e){return gg(t,e)}function ay(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ln(t,e,n,i){return new ay(t,e,n,i)}function $f(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ly(t){if(typeof t=="function")return $f(t)?1:0;if(t!=null){if(t=t.$$typeof,t===pf)return 11;if(t===hf)return 14}return 2}function ur(t,e){var n=t.alternate;return n===null?(n=Ln(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function nl(t,e,n,i,r,o){var s=2;if(i=t,typeof t=="function")$f(t)&&(s=1);else if(typeof t=="string")s=5;else e:switch(t){case po:return Ur(n.children,r,o,e);case ff:s=8,r|=8;break;case vu:return t=Ln(12,n,e,r|2),t.elementType=vu,t.lanes=o,t;case _u:return t=Ln(13,n,e,r),t.elementType=_u,t.lanes=o,t;case yu:return t=Ln(19,n,e,r),t.elementType=yu,t.lanes=o,t;case Jm:return Ql(n,r,o,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Qm:s=10;break e;case Zm:s=9;break e;case pf:s=11;break e;case hf:s=14;break e;case Yi:s=16,i=null;break e}throw Error(oe(130,t==null?t:typeof t,""))}return e=Ln(s,n,e,r),e.elementType=t,e.type=i,e.lanes=o,e}function Ur(t,e,n,i){return t=Ln(7,t,i,e),t.lanes=n,t}function Ql(t,e,n,i){return t=Ln(22,t,i,e),t.elementType=Jm,t.lanes=n,t.stateNode={isHidden:!1},t}function Nc(t,e,n){return t=Ln(6,t,null,e),t.lanes=n,t}function Uc(t,e,n){return e=Ln(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function cy(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=mc(0),this.expirationTimes=mc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=mc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Yf(t,e,n,i,r,o,s,a,l){return t=new cy(t,e,n,a,l),e===1?(e=1,o===!0&&(e|=8)):e=0,o=Ln(3,null,null,e),t.current=o,o.stateNode=t,o.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Df(o),t}function uy(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:fo,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function j0(t){if(!t)return fr;t=t._reactInternals;e:{if(Wr(t)!==t||t.tag!==1)throw Error(oe(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(fn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(oe(171))}if(t.tag===1){var n=t.type;if(fn(n))return jg(t,n,e)}return e}function W0(t,e,n,i,r,o,s,a,l){return t=Yf(n,i,!0,t,r,o,s,a,l),t.context=j0(null),n=t.current,i=rn(),r=cr(n),o=wi(i,r),o.callback=e??null,ar(n,o,r),t.current.lanes=r,Ws(t,r,i),pn(t,i),t}function Zl(t,e,n,i){var r=e.current,o=rn(),s=cr(r);return n=j0(n),e.context===null?e.context=n:e.pendingContext=n,e=wi(o,s),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=ar(r,e,s),t!==null&&($n(t,r,s,o),Ka(t,r,s)),s}function Dl(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Ph(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Kf(t,e){Ph(t,e),(t=t.alternate)&&Ph(t,e)}function dy(){return null}var q0=typeof reportError=="function"?reportError:function(t){console.error(t)};function Qf(t){this._internalRoot=t}Jl.prototype.render=Qf.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(oe(409));Zl(t,e,null,null)};Jl.prototype.unmount=Qf.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Br(function(){Zl(null,t,null,null)}),e[Di]=null}};function Jl(t){this._internalRoot=t}Jl.prototype.unstable_scheduleHydration=function(t){if(t){var e=Eg();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Qi.length&&e!==0&&e<Qi[n].priority;n++);Qi.splice(n,0,t),n===0&&Tg(t)}};function Zf(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function ec(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Ih(){}function fy(t,e,n,i,r){if(r){if(typeof i=="function"){var o=i;i=function(){var c=Dl(s);o.call(c)}}var s=W0(e,i,t,0,null,!1,!1,"",Ih);return t._reactRootContainer=s,t[Di]=s.current,Ls(t.nodeType===8?t.parentNode:t),Br(),s}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=Dl(l);a.call(c)}}var l=Yf(t,0,!1,null,null,!1,!1,"",Ih);return t._reactRootContainer=l,t[Di]=l.current,Ls(t.nodeType===8?t.parentNode:t),Br(function(){Zl(e,l,n,i)}),l}function tc(t,e,n,i,r){var o=n._reactRootContainer;if(o){var s=o;if(typeof r=="function"){var a=r;r=function(){var l=Dl(s);a.call(l)}}Zl(e,s,t,r)}else s=fy(n,e,t,r,i);return Dl(s)}Sg=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=fs(e.pendingLanes);n!==0&&(xf(e,n|1),pn(e,Pt()),!(Qe&6)&&(Oo=Pt()+500,xr()))}break;case 13:Br(function(){var i=Li(t,1);if(i!==null){var r=rn();$n(i,t,1,r)}}),Kf(t,1)}};vf=function(t){if(t.tag===13){var e=Li(t,134217728);if(e!==null){var n=rn();$n(e,t,134217728,n)}Kf(t,134217728)}};Mg=function(t){if(t.tag===13){var e=cr(t),n=Li(t,e);if(n!==null){var i=rn();$n(n,t,e,i)}Kf(t,e)}};Eg=function(){return ot};bg=function(t,e){var n=ot;try{return ot=t,e()}finally{ot=n}};Pu=function(t,e,n){switch(e){case"input":if(Eu(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Wl(i);if(!r)throw Error(oe(90));tg(i),Eu(i,r)}}}break;case"textarea":ig(t,n);break;case"select":e=n.value,e!=null&&bo(t,!!n.multiple,e,!1)}};ug=Wf;dg=Br;var py={usingClientEntryPoint:!1,Events:[Xs,xo,Wl,lg,cg,Wf]},ns={findFiberByHostInstance:Cr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},hy={bundleType:ns.bundleType,version:ns.version,rendererPackageName:ns.rendererPackageName,rendererConfig:ns.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Oi.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=hg(t),t===null?null:t.stateNode},findFiberByHostInstance:ns.findFiberByHostInstance||dy,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var _a=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!_a.isDisabled&&_a.supportsFiber)try{Hl=_a.inject(hy),ai=_a}catch{}}bn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=py;bn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Zf(e))throw Error(oe(200));return uy(t,e,null,n)};bn.createRoot=function(t,e){if(!Zf(t))throw Error(oe(299));var n=!1,i="",r=q0;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Yf(t,1,!1,null,null,n,!1,i,r),t[Di]=e.current,Ls(t.nodeType===8?t.parentNode:t),new Qf(e)};bn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(oe(188)):(t=Object.keys(t).join(","),Error(oe(268,t)));return t=hg(e),t=t===null?null:t.stateNode,t};bn.flushSync=function(t){return Br(t)};bn.hydrate=function(t,e,n){if(!ec(e))throw Error(oe(200));return tc(null,t,e,!0,n)};bn.hydrateRoot=function(t,e,n){if(!Zf(t))throw Error(oe(405));var i=n!=null&&n.hydratedSources||null,r=!1,o="",s=q0;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),e=W0(e,null,t,1,n??null,r,!1,o,s),t[Di]=e.current,Ls(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Jl(e)};bn.render=function(t,e,n){if(!ec(e))throw Error(oe(200));return tc(null,t,e,!1,n)};bn.unmountComponentAtNode=function(t){if(!ec(t))throw Error(oe(40));return t._reactRootContainer?(Br(function(){tc(null,null,t,!1,function(){t._reactRootContainer=null,t[Di]=null})}),!0):!1};bn.unstable_batchedUpdates=Wf;bn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!ec(n))throw Error(oe(200));if(t==null||t._reactInternals===void 0)throw Error(oe(38));return tc(t,e,n,!1,i)};bn.version="18.3.1-next-f1338f8080-20240426";function X0(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(X0)}catch(t){console.error(t)}}X0(),Xm.exports=bn;var my=Xm.exports,$0,Dh=my;$0=Dh.createRoot,Dh.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Jf="184",gy=0,Lh=1,xy=2,il=1,vy=2,hs=3,pr=0,hn=1,Mi=2,Ci=0,Po=1,Nh=2,Uh=3,Fh=4,_y=5,Ar=100,yy=101,Sy=102,My=103,Ey=104,by=200,Ty=201,Ay=202,wy=203,cd=204,ud=205,Cy=206,Ry=207,Py=208,Iy=209,Dy=210,Ly=211,Ny=212,Uy=213,Fy=214,dd=0,fd=1,pd=2,zo=3,hd=4,md=5,gd=6,xd=7,Y0=0,ky=1,Oy=2,ci=0,K0=1,Q0=2,Z0=3,J0=4,ex=5,tx=6,nx=7,ix=300,Hr=301,Bo=302,Fc=303,kc=304,nc=306,vd=1e3,Ti=1001,_d=1002,Gt=1003,zy=1004,ya=1005,Zt=1006,Oc=1007,Ir=1008,Dn=1009,rx=1010,ox=1011,Vs=1012,ep=1013,di=1014,oi=1015,Ui=1016,tp=1017,np=1018,Gs=1020,sx=35902,ax=35899,lx=1021,cx=1022,qn=1023,Fi=1026,Dr=1027,ux=1028,ip=1029,Vr=1030,rp=1031,op=1033,rl=33776,ol=33777,sl=33778,al=33779,yd=35840,Sd=35841,Md=35842,Ed=35843,bd=36196,Td=37492,Ad=37496,wd=37488,Cd=37489,Ll=37490,Rd=37491,Pd=37808,Id=37809,Dd=37810,Ld=37811,Nd=37812,Ud=37813,Fd=37814,kd=37815,Od=37816,zd=37817,Bd=37818,Hd=37819,Vd=37820,Gd=37821,jd=36492,Wd=36494,qd=36495,Xd=36283,$d=36284,Nl=36285,Yd=36286,By=3200,kh=0,Hy=1,Ji="",Cn="srgb",Ul="srgb-linear",Fl="linear",it="srgb",Kr=7680,Oh=519,Vy=512,Gy=513,jy=514,sp=515,Wy=516,qy=517,ap=518,Xy=519,zh=35044,Bh="300 es",si=2e3,kl=2001;function $y(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Ol(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Yy(){const t=Ol("canvas");return t.style.display="block",t}const Hh={};function Vh(...t){const e="THREE."+t.shift();console.log(e,...t)}function dx(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function De(...t){t=dx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function Ke(...t){t=dx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Kd(...t){const e=t.join(" ");e in Hh||(Hh[e]=!0,De(...t))}function Ky(t,e,n){return new Promise(function(i,r){function o(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(o,n);break;default:i()}}setTimeout(o,n)})}const Qy={[dd]:fd,[pd]:gd,[hd]:xd,[zo]:md,[fd]:dd,[gd]:pd,[xd]:hd,[md]:zo};class qr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const o=r.indexOf(n);o!==-1&&r.splice(o,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let o=0,s=r.length;o<s;o++)r[o].call(this,e);e.target=null}}}const Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zc=Math.PI/180,Qd=180/Math.PI;function Ys(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yt[t&255]+Yt[t>>8&255]+Yt[t>>16&255]+Yt[t>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[n&63|128]+Yt[n>>8&255]+"-"+Yt[n>>16&255]+Yt[n>>24&255]+Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]).toLowerCase()}function $e(t,e,n){return Math.max(e,Math.min(n,t))}function Zy(t,e){return(t%e+e)%e}function Bc(t,e,n){return(1-n)*t+n*e}function is(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function ln(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const dp=class dp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=$e(this.x,e.x,n.x),this.y=$e(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=$e(this.x,e,n),this.y=$e(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),o=this.x-e.x,s=this.y-e.y;return this.x=o*i-s*r+e.x,this.y=o*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dp.prototype.isVector2=!0;let ct=dp;class Xo{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,o,s,a){let l=i[r+0],c=i[r+1],h=i[r+2],m=i[r+3],p=o[s+0],x=o[s+1],_=o[s+2],y=o[s+3];if(m!==y||l!==p||c!==x||h!==_){let g=l*p+c*x+h*_+m*y;g<0&&(p=-p,x=-x,_=-_,y=-y,g=-g);let f=1-a;if(g<.9995){const v=Math.acos(g),S=Math.sin(v);f=Math.sin(f*v)/S,a=Math.sin(a*v)/S,l=l*f+p*a,c=c*f+x*a,h=h*f+_*a,m=m*f+y*a}else{l=l*f+p*a,c=c*f+x*a,h=h*f+_*a,m=m*f+y*a;const v=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=v,c*=v,h*=v,m*=v}}e[n]=l,e[n+1]=c,e[n+2]=h,e[n+3]=m}static multiplyQuaternionsFlat(e,n,i,r,o,s){const a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],m=o[s],p=o[s+1],x=o[s+2],_=o[s+3];return e[n]=a*_+h*m+l*x-c*p,e[n+1]=l*_+h*p+c*m-a*x,e[n+2]=c*_+h*x+a*p-l*m,e[n+3]=h*_-a*m-l*p-c*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,o=e._z,s=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),m=a(o/2),p=l(i/2),x=l(r/2),_=l(o/2);switch(s){case"XYZ":this._x=p*h*m+c*x*_,this._y=c*x*m-p*h*_,this._z=c*h*_+p*x*m,this._w=c*h*m-p*x*_;break;case"YXZ":this._x=p*h*m+c*x*_,this._y=c*x*m-p*h*_,this._z=c*h*_-p*x*m,this._w=c*h*m+p*x*_;break;case"ZXY":this._x=p*h*m-c*x*_,this._y=c*x*m+p*h*_,this._z=c*h*_+p*x*m,this._w=c*h*m-p*x*_;break;case"ZYX":this._x=p*h*m-c*x*_,this._y=c*x*m+p*h*_,this._z=c*h*_-p*x*m,this._w=c*h*m+p*x*_;break;case"YZX":this._x=p*h*m+c*x*_,this._y=c*x*m+p*h*_,this._z=c*h*_-p*x*m,this._w=c*h*m-p*x*_;break;case"XZY":this._x=p*h*m-c*x*_,this._y=c*x*m-p*h*_,this._z=c*h*_+p*x*m,this._w=c*h*m+p*x*_;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],o=n[8],s=n[1],a=n[5],l=n[9],c=n[2],h=n[6],m=n[10],p=i+a+m;if(p>0){const x=.5/Math.sqrt(p+1);this._w=.25/x,this._x=(h-l)*x,this._y=(o-c)*x,this._z=(s-r)*x}else if(i>a&&i>m){const x=2*Math.sqrt(1+i-a-m);this._w=(h-l)/x,this._x=.25*x,this._y=(r+s)/x,this._z=(o+c)/x}else if(a>m){const x=2*Math.sqrt(1+a-i-m);this._w=(o-c)/x,this._x=(r+s)/x,this._y=.25*x,this._z=(l+h)/x}else{const x=2*Math.sqrt(1+m-i-a);this._w=(s-r)/x,this._x=(o+c)/x,this._y=(l+h)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,o=e._z,s=e._w,a=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+s*a+r*c-o*l,this._y=r*h+s*l+o*a-i*c,this._z=o*h+s*c+i*l-r*a,this._w=s*h-i*a-r*l-o*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,o=e._z,s=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,o=-o,s=-s,a=-a);let l=1-n;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,n=Math.sin(n*c)/h,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+o*n,this._w=this._w*l+s*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+o*n,this._w=this._w*l+s*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),o*Math.sin(n),o*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const fp=class fp{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Gh.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Gh.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*n+o[3]*i+o[6]*r,this.y=o[1]*n+o[4]*i+o[7]*r,this.z=o[2]*n+o[5]*i+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,o=e.elements,s=1/(o[3]*n+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*n+o[4]*i+o[8]*r+o[12])*s,this.y=(o[1]*n+o[5]*i+o[9]*r+o[13])*s,this.z=(o[2]*n+o[6]*i+o[10]*r+o[14])*s,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,o=e.x,s=e.y,a=e.z,l=e.w,c=2*(s*r-a*i),h=2*(a*n-o*r),m=2*(o*i-s*n);return this.x=n+l*c+s*m-a*h,this.y=i+l*h+a*c-o*m,this.z=r+l*m+o*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r,this.y=o[1]*n+o[5]*i+o[9]*r,this.z=o[2]*n+o[6]*i+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=$e(this.x,e.x,n.x),this.y=$e(this.y,e.y,n.y),this.z=$e(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=$e(this.x,e,n),this.y=$e(this.y,e,n),this.z=$e(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,o=e.z,s=n.x,a=n.y,l=n.z;return this.x=r*l-o*a,this.y=o*s-i*l,this.z=i*a-r*s,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Hc.copy(this).projectOnVector(e),this.sub(Hc)}reflect(e){return this.sub(Hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fp.prototype.isVector3=!0;let G=fp;const Hc=new G,Gh=new Xo,pp=class pp{constructor(e,n,i,r,o,s,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,o,s,a,l,c)}set(e,n,i,r,o,s,a,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=n,h[4]=o,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,o=this.elements,s=i[0],a=i[3],l=i[6],c=i[1],h=i[4],m=i[7],p=i[2],x=i[5],_=i[8],y=r[0],g=r[3],f=r[6],v=r[1],S=r[4],M=r[7],w=r[2],A=r[5],R=r[8];return o[0]=s*y+a*v+l*w,o[3]=s*g+a*S+l*A,o[6]=s*f+a*M+l*R,o[1]=c*y+h*v+m*w,o[4]=c*g+h*S+m*A,o[7]=c*f+h*M+m*R,o[2]=p*y+x*v+_*w,o[5]=p*g+x*S+_*A,o[8]=p*f+x*M+_*R,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return n*s*h-n*a*c-i*o*h+i*a*l+r*o*c-r*s*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],h=e[8],m=h*s-a*c,p=a*l-h*o,x=c*o-s*l,_=n*m+i*p+r*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/_;return e[0]=m*y,e[1]=(r*c-h*i)*y,e[2]=(a*i-r*s)*y,e[3]=p*y,e[4]=(h*n-r*l)*y,e[5]=(r*o-a*n)*y,e[6]=x*y,e[7]=(i*l-c*n)*y,e[8]=(s*n-i*o)*y,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,o,s,a){const l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*s+c*a)+s+e,-r*c,r*l,-r*(-c*s+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(Vc.makeScale(e,n)),this}rotate(e){return this.premultiply(Vc.makeRotation(-e)),this}translate(e,n){return this.premultiply(Vc.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};pp.prototype.isMatrix3=!0;let Ue=pp;const Vc=new Ue,jh=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wh=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jy(){const t={enabled:!0,workingColorSpace:Ul,spaces:{},convert:function(r,o,s){return this.enabled===!1||o===s||!o||!s||(this.spaces[o].transfer===it&&(r.r=Ri(r.r),r.g=Ri(r.g),r.b=Ri(r.b)),this.spaces[o].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===it&&(r.r=Io(r.r),r.g=Io(r.g),r.b=Io(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ji?Fl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,s){return r.copy(this.spaces[o].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,o){return Kd("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(r,o)},toWorkingColorSpace:function(r,o){return Kd("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(r,o)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Ul]:{primaries:e,whitePoint:i,transfer:Fl,toXYZ:jh,fromXYZ:Wh,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:e,whitePoint:i,transfer:it,toXYZ:jh,fromXYZ:Wh,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),t}const Xe=Jy();function Ri(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Io(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Qr;class eS{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Qr===void 0&&(Qr=Ol("canvas")),Qr.width=e.width,Qr.height=e.height;const r=Qr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Qr}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Ol("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),o=r.data;for(let s=0;s<o.length;s++)o[s]=Ri(o[s]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ri(n[i]/255)*255):n[i]=Ri(n[i]);return{data:n,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let tS=0;class lp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tS++}),this.uuid=Ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let s=0,a=r.length;s<a;s++)r[s].isDataTexture?o.push(Gc(r[s].image)):o.push(Gc(r[s]))}else o=Gc(r);i.url=o}return n||(e.images[this.uuid]=i),i}}function Gc(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?eS.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}let nS=0;const jc=new G;class on extends qr{constructor(e=on.DEFAULT_IMAGE,n=on.DEFAULT_MAPPING,i=Ti,r=Ti,o=Zt,s=Ir,a=qn,l=Dn,c=on.DEFAULT_ANISOTROPY,h=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nS++}),this.uuid=Ys(),this.name="",this.source=new lp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=s,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){De(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){De(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ix)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vd:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case _d:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vd:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case _d:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=ix;on.DEFAULT_ANISOTROPY=1;const hp=class hp{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,o=this.w,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r+s[12]*o,this.y=s[1]*n+s[5]*i+s[9]*r+s[13]*o,this.z=s[2]*n+s[6]*i+s[10]*r+s[14]*o,this.w=s[3]*n+s[7]*i+s[11]*r+s[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,o;const l=e.elements,c=l[0],h=l[4],m=l[8],p=l[1],x=l[5],_=l[9],y=l[2],g=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(m-y)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(m+y)<.1&&Math.abs(_+g)<.1&&Math.abs(c+x+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const S=(c+1)/2,M=(x+1)/2,w=(f+1)/2,A=(h+p)/4,R=(m+y)/4,b=(_+g)/4;return S>M&&S>w?S<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(S),r=A/i,o=R/i):M>w?M<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(M),i=A/r,o=b/r):w<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(w),i=R/o,r=b/o),this.set(i,r,o,n),this}let v=Math.sqrt((g-_)*(g-_)+(m-y)*(m-y)+(p-h)*(p-h));return Math.abs(v)<.001&&(v=1),this.x=(g-_)/v,this.y=(m-y)/v,this.z=(p-h)/v,this.w=Math.acos((c+x+f-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=$e(this.x,e.x,n.x),this.y=$e(this.y,e.y,n.y),this.z=$e(this.z,e.z,n.z),this.w=$e(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=$e(this.x,e,n),this.y=$e(this.y,e,n),this.z=$e(this.z,e,n),this.w=$e(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hp.prototype.isVector4=!0;let It=hp;class iS extends qr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new It(0,0,e,n),this.scissorTest=!1,this.viewport=new It(0,0,e,n),this.textures=[];const r={width:e,height:n,depth:i.depth},o=new on(r),s=i.count;for(let a=0;a<s;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const n={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new lp(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ui extends iS{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class fx extends on{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class rS extends on{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const zl=class zl{constructor(e,n,i,r,o,s,a,l,c,h,m,p,x,_,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,o,s,a,l,c,h,m,p,x,_,y,g)}set(e,n,i,r,o,s,a,l,c,h,m,p,x,_,y,g){const f=this.elements;return f[0]=e,f[4]=n,f[8]=i,f[12]=r,f[1]=o,f[5]=s,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=m,f[14]=p,f[3]=x,f[7]=_,f[11]=y,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zl().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinant()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Zr.setFromMatrixColumn(e,0).length(),o=1/Zr.setFromMatrixColumn(e,1).length(),s=1/Zr.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*o,n[5]=i[5]*o,n[6]=i[6]*o,n[7]=0,n[8]=i[8]*s,n[9]=i[9]*s,n[10]=i[10]*s,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,o=e.z,s=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(o),m=Math.sin(o);if(e.order==="XYZ"){const p=s*h,x=s*m,_=a*h,y=a*m;n[0]=l*h,n[4]=-l*m,n[8]=c,n[1]=x+_*c,n[5]=p-y*c,n[9]=-a*l,n[2]=y-p*c,n[6]=_+x*c,n[10]=s*l}else if(e.order==="YXZ"){const p=l*h,x=l*m,_=c*h,y=c*m;n[0]=p+y*a,n[4]=_*a-x,n[8]=s*c,n[1]=s*m,n[5]=s*h,n[9]=-a,n[2]=x*a-_,n[6]=y+p*a,n[10]=s*l}else if(e.order==="ZXY"){const p=l*h,x=l*m,_=c*h,y=c*m;n[0]=p-y*a,n[4]=-s*m,n[8]=_+x*a,n[1]=x+_*a,n[5]=s*h,n[9]=y-p*a,n[2]=-s*c,n[6]=a,n[10]=s*l}else if(e.order==="ZYX"){const p=s*h,x=s*m,_=a*h,y=a*m;n[0]=l*h,n[4]=_*c-x,n[8]=p*c+y,n[1]=l*m,n[5]=y*c+p,n[9]=x*c-_,n[2]=-c,n[6]=a*l,n[10]=s*l}else if(e.order==="YZX"){const p=s*l,x=s*c,_=a*l,y=a*c;n[0]=l*h,n[4]=y-p*m,n[8]=_*m+x,n[1]=m,n[5]=s*h,n[9]=-a*h,n[2]=-c*h,n[6]=x*m+_,n[10]=p-y*m}else if(e.order==="XZY"){const p=s*l,x=s*c,_=a*l,y=a*c;n[0]=l*h,n[4]=-m,n[8]=c*h,n[1]=p*m+y,n[5]=s*h,n[9]=x*m-_,n[2]=_*m-x,n[6]=a*h,n[10]=y*m+p}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(oS,e,sS)}lookAt(e,n,i){const r=this.elements;return vn.subVectors(e,n),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Gi.crossVectors(i,vn),Gi.lengthSq()===0&&(Math.abs(i.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Gi.crossVectors(i,vn)),Gi.normalize(),Sa.crossVectors(vn,Gi),r[0]=Gi.x,r[4]=Sa.x,r[8]=vn.x,r[1]=Gi.y,r[5]=Sa.y,r[9]=vn.y,r[2]=Gi.z,r[6]=Sa.z,r[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,o=this.elements,s=i[0],a=i[4],l=i[8],c=i[12],h=i[1],m=i[5],p=i[9],x=i[13],_=i[2],y=i[6],g=i[10],f=i[14],v=i[3],S=i[7],M=i[11],w=i[15],A=r[0],R=r[4],b=r[8],P=r[12],D=r[1],I=r[5],B=r[9],Y=r[13],ee=r[2],U=r[6],W=r[10],z=r[14],O=r[3],$=r[7],te=r[11],se=r[15];return o[0]=s*A+a*D+l*ee+c*O,o[4]=s*R+a*I+l*U+c*$,o[8]=s*b+a*B+l*W+c*te,o[12]=s*P+a*Y+l*z+c*se,o[1]=h*A+m*D+p*ee+x*O,o[5]=h*R+m*I+p*U+x*$,o[9]=h*b+m*B+p*W+x*te,o[13]=h*P+m*Y+p*z+x*se,o[2]=_*A+y*D+g*ee+f*O,o[6]=_*R+y*I+g*U+f*$,o[10]=_*b+y*B+g*W+f*te,o[14]=_*P+y*Y+g*z+f*se,o[3]=v*A+S*D+M*ee+w*O,o[7]=v*R+S*I+M*U+w*$,o[11]=v*b+S*B+M*W+w*te,o[15]=v*P+S*Y+M*z+w*se,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],o=e[12],s=e[1],a=e[5],l=e[9],c=e[13],h=e[2],m=e[6],p=e[10],x=e[14],_=e[3],y=e[7],g=e[11],f=e[15],v=l*x-c*p,S=a*x-c*m,M=a*p-l*m,w=s*x-c*h,A=s*p-l*h,R=s*m-a*h;return n*(y*v-g*S+f*M)-i*(_*v-g*w+f*A)+r*(_*S-y*w+f*R)-o*(_*M-y*A+g*R)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],h=e[8],m=e[9],p=e[10],x=e[11],_=e[12],y=e[13],g=e[14],f=e[15],v=n*a-i*s,S=n*l-r*s,M=n*c-o*s,w=i*l-r*a,A=i*c-o*a,R=r*c-o*l,b=h*y-m*_,P=h*g-p*_,D=h*f-x*_,I=m*g-p*y,B=m*f-x*y,Y=p*f-x*g,ee=v*Y-S*B+M*I+w*D-A*P+R*b;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/ee;return e[0]=(a*Y-l*B+c*I)*U,e[1]=(r*B-i*Y-o*I)*U,e[2]=(y*R-g*A+f*w)*U,e[3]=(p*A-m*R-x*w)*U,e[4]=(l*D-s*Y-c*P)*U,e[5]=(n*Y-r*D+o*P)*U,e[6]=(g*M-_*R-f*S)*U,e[7]=(h*R-p*M+x*S)*U,e[8]=(s*B-a*D+c*b)*U,e[9]=(i*D-n*B-o*b)*U,e[10]=(_*A-y*M+f*v)*U,e[11]=(m*M-h*A-x*v)*U,e[12]=(a*P-s*I-l*b)*U,e[13]=(n*I-i*P+r*b)*U,e[14]=(y*S-_*w-g*v)*U,e[15]=(h*w-m*S+p*v)*U,this}scale(e){const n=this.elements,i=e.x,r=e.y,o=e.z;return n[0]*=i,n[4]*=r,n[8]*=o,n[1]*=i,n[5]*=r,n[9]*=o,n[2]*=i,n[6]*=r,n[10]*=o,n[3]*=i,n[7]*=r,n[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),o=1-i,s=e.x,a=e.y,l=e.z,c=o*s,h=o*a;return this.set(c*s+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*s,0,c*l-r*a,h*l+r*s,o*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,o,s){return this.set(1,i,o,0,e,1,s,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,o=n._x,s=n._y,a=n._z,l=n._w,c=o+o,h=s+s,m=a+a,p=o*c,x=o*h,_=o*m,y=s*h,g=s*m,f=a*m,v=l*c,S=l*h,M=l*m,w=i.x,A=i.y,R=i.z;return r[0]=(1-(y+f))*w,r[1]=(x+M)*w,r[2]=(_-S)*w,r[3]=0,r[4]=(x-M)*A,r[5]=(1-(p+f))*A,r[6]=(g+v)*A,r[7]=0,r[8]=(_+S)*R,r[9]=(g-v)*R,r[10]=(1-(p+y))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const o=this.determinant();if(o===0)return i.set(1,1,1),n.identity(),this;let s=Zr.set(r[0],r[1],r[2]).length();const a=Zr.set(r[4],r[5],r[6]).length(),l=Zr.set(r[8],r[9],r[10]).length();o<0&&(s=-s),zn.copy(this);const c=1/s,h=1/a,m=1/l;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=m,zn.elements[9]*=m,zn.elements[10]*=m,n.setFromRotationMatrix(zn),i.x=s,i.y=a,i.z=l,this}makePerspective(e,n,i,r,o,s,a=si,l=!1){const c=this.elements,h=2*o/(n-e),m=2*o/(i-r),p=(n+e)/(n-e),x=(i+r)/(i-r);let _,y;if(l)_=o/(s-o),y=s*o/(s-o);else if(a===si)_=-(s+o)/(s-o),y=-2*s*o/(s-o);else if(a===kl)_=-s/(s-o),y=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=m,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,o,s,a=si,l=!1){const c=this.elements,h=2/(n-e),m=2/(i-r),p=-(n+e)/(n-e),x=-(i+r)/(i-r);let _,y;if(l)_=1/(s-o),y=s/(s-o);else if(a===si)_=-2/(s-o),y=-(s+o)/(s-o);else if(a===kl)_=-1/(s-o),y=-o/(s-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=m,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};zl.prototype.isMatrix4=!0;let Nt=zl;const Zr=new G,zn=new Nt,oS=new G(0,0,0),sS=new G(1,1,1),Gi=new G,Sa=new G,vn=new G,qh=new Nt,Xh=new Xo;class Gr{constructor(e=0,n=0,i=0,r=Gr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,o=r[0],s=r[4],a=r[8],l=r[1],c=r[5],h=r[9],m=r[2],p=r[6],x=r[10];switch(n){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,o),this._z=0);break;case"ZXY":this._x=Math.asin($e(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-m,x),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-$e(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(p,x),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,o)):(this._x=0,this._y=Math.atan2(a,x));break;case"XZY":this._z=Math.asin(-$e(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,x),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return qh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qh,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Xh.setFromEuler(this),this.setFromQuaternion(Xh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gr.DEFAULT_ORDER="XYZ";class px{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let aS=0;const $h=new G,Jr=new Xo,mi=new Nt,Ma=new G,rs=new G,lS=new G,cS=new Xo,Yh=new G(1,0,0),Kh=new G(0,1,0),Qh=new G(0,0,1),Zh={type:"added"},uS={type:"removed"},eo={type:"childadded",child:null},Wc={type:"childremoved",child:null};class mn extends qr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:aS++}),this.uuid=Ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mn.DEFAULT_UP.clone();const e=new G,n=new Gr,i=new Xo,r=new G(1,1,1);function o(){i.setFromEuler(n,!1)}function s(){n.setFromQuaternion(i,void 0,!1)}n._onChange(o),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Nt},normalMatrix:{value:new Ue}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=mn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new px,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Jr.setFromAxisAngle(e,n),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(e,n){return Jr.setFromAxisAngle(e,n),this.quaternion.premultiply(Jr),this}rotateX(e){return this.rotateOnAxis(Yh,e)}rotateY(e){return this.rotateOnAxis(Kh,e)}rotateZ(e){return this.rotateOnAxis(Qh,e)}translateOnAxis(e,n){return $h.copy(e).applyQuaternion(this.quaternion),this.position.add($h.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Yh,e)}translateY(e){return this.translateOnAxis(Kh,e)}translateZ(e){return this.translateOnAxis(Qh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Ma.copy(e):Ma.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(rs,Ma,this.up):mi.lookAt(Ma,rs,this.up),this.quaternion.setFromRotationMatrix(mi),r&&(mi.extractRotation(r.matrixWorld),Jr.setFromRotationMatrix(mi),this.quaternion.premultiply(Jr.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zh),eo.child=e,this.dispatchEvent(eo),eo.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(uS),Wc.child=e,this.dispatchEvent(Wc),Wc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zh),eo.child=e,this.dispatchEvent(eo),eo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const s=this.children[i].getObjectByProperty(e,n);if(s!==void 0)return s}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,e,lS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,cS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,o=this.matrix.elements;o[12]+=n-o[0]*n-o[4]*i-o[8]*r,o[13]+=i-o[1]*n-o[5]*i-o[9]*r,o[14]+=r-o[2]*n-o[6]*i-o[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const m=l[c];o(e.shapes,m)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));r.material=a}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(o(e.animations,l))}}if(n){const a=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),m=s(e.shapes),p=s(e.skeletons),x=s(e.animations),_=s(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),m.length>0&&(i.shapes=m),p.length>0&&(i.skeletons=p),x.length>0&&(i.animations=x),_.length>0&&(i.nodes=_)}return i.object=r,i;function s(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}mn.DEFAULT_UP=new G(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ea extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const dS={type:"move"};class qc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ea,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ea,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ea,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,o=null,s=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(const y of e.hand.values()){const g=n.getJointPose(y,i),f=this._getHandJoint(c,y);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],p=h.position.distanceTo(m.position),x=.02,_=.005;c.inputState.pinching&&p>x+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=x-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=n.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dS)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Ea;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const hx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},ba={h:0,s:0,l:0};function Xc(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Je{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=Xe.workingColorSpace){return this.r=e,this.g=n,this.b=i,Xe.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=Xe.workingColorSpace){if(e=Zy(e,1),n=$e(n,0,1),i=$e(i,0,1),n===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+n):i+n-i*n,s=2*i-o;this.r=Xc(s,o,e+1/3),this.g=Xc(s,o,e),this.b=Xc(s,o,e-1/3)}return Xe.colorSpaceToWorking(this,r),this}setStyle(e,n=Cn){function i(o){o!==void 0&&parseFloat(o)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const s=r[1],a=r[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,n);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,n);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,n);break;default:De("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=r[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,n);if(s===6)return this.setHex(parseInt(o,16),n);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Cn){const i=hx[e.toLowerCase()];return i!==void 0?this.setHex(i,n):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=Io(e.r),this.g=Io(e.g),this.b=Io(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return Xe.workingToColorSpace(Kt.copy(this),e),Math.round($e(Kt.r*255,0,255))*65536+Math.round($e(Kt.g*255,0,255))*256+Math.round($e(Kt.b*255,0,255))}getHexString(e=Cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Xe.workingColorSpace){Xe.workingToColorSpace(Kt.copy(this),n);const i=Kt.r,r=Kt.g,o=Kt.b,s=Math.max(i,r,o),a=Math.min(i,r,o);let l,c;const h=(a+s)/2;if(a===s)l=0,c=0;else{const m=s-a;switch(c=h<=.5?m/(s+a):m/(2-s-a),s){case i:l=(r-o)/m+(r<o?6:0);break;case r:l=(o-i)/m+2;break;case o:l=(i-r)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,n=Xe.workingColorSpace){return Xe.workingToColorSpace(Kt.copy(this),n),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=Cn){Xe.workingToColorSpace(Kt.copy(this),e);const n=Kt.r,i=Kt.g,r=Kt.b;return e!==Cn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+n,ji.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(ji),e.getHSL(ba);const i=Bc(ji.h,ba.h,n),r=Bc(ji.s,ba.s,n),o=Bc(ji.l,ba.l,n);return this.setHSL(i,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,o=e.elements;return this.r=o[0]*n+o[3]*i+o[6]*r,this.g=o[1]*n+o[4]*i+o[7]*r,this.b=o[2]*n+o[5]*i+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Kt=new Je;Je.NAMES=hx;class fS extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gr,this.environmentIntensity=1,this.environmentRotation=new Gr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Bn=new G,gi=new G,$c=new G,xi=new G,to=new G,no=new G,Jh=new G,Yc=new G,Kc=new G,Qc=new G,Zc=new It,Jc=new It,eu=new It;class Wn{constructor(e=new G,n=new G,i=new G){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Bn.subVectors(e,n),r.cross(Bn);const o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,n,i,r,o){Bn.subVectors(r,n),gi.subVectors(i,n),$c.subVectors(e,n);const s=Bn.dot(Bn),a=Bn.dot(gi),l=Bn.dot($c),c=gi.dot(gi),h=gi.dot($c),m=s*c-a*a;if(m===0)return o.set(0,0,0),null;const p=1/m,x=(c*l-a*h)*p,_=(s*h-a*l)*p;return o.set(1-x-_,_,x)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,n,i,r,o,s,a,l){return this.getBarycoord(e,n,i,r,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,xi.x),l.addScaledVector(s,xi.y),l.addScaledVector(a,xi.z),l)}static getInterpolatedAttribute(e,n,i,r,o,s){return Zc.setScalar(0),Jc.setScalar(0),eu.setScalar(0),Zc.fromBufferAttribute(e,n),Jc.fromBufferAttribute(e,i),eu.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Zc,o.x),s.addScaledVector(Jc,o.y),s.addScaledVector(eu,o.z),s}static isFrontFacing(e,n,i,r){return Bn.subVectors(i,n),gi.subVectors(e,n),Bn.cross(gi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Bn.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Wn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Wn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,o){return Wn.getInterpolation(e,this.a,this.b,this.c,n,i,r,o)}containsPoint(e){return Wn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Wn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,o=this.c;let s,a;to.subVectors(r,i),no.subVectors(o,i),Yc.subVectors(e,i);const l=to.dot(Yc),c=no.dot(Yc);if(l<=0&&c<=0)return n.copy(i);Kc.subVectors(e,r);const h=to.dot(Kc),m=no.dot(Kc);if(h>=0&&m<=h)return n.copy(r);const p=l*m-h*c;if(p<=0&&l>=0&&h<=0)return s=l/(l-h),n.copy(i).addScaledVector(to,s);Qc.subVectors(e,o);const x=to.dot(Qc),_=no.dot(Qc);if(_>=0&&x<=_)return n.copy(o);const y=x*c-l*_;if(y<=0&&c>=0&&_<=0)return a=c/(c-_),n.copy(i).addScaledVector(no,a);const g=h*_-x*m;if(g<=0&&m-h>=0&&x-_>=0)return Jh.subVectors(o,r),a=(m-h)/(m-h+(x-_)),n.copy(r).addScaledVector(Jh,a);const f=1/(g+y+p);return s=y*f,a=p*f,n.copy(i).addScaledVector(to,s).addScaledVector(no,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ks{constructor(e=new G(1/0,1/0,1/0),n=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Hn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Hn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Hn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(n===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let s=0,a=o.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,Hn):Hn.fromBufferAttribute(o,s),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ta.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ta.copy(i.boundingBox)),Ta.applyMatrix4(e.matrixWorld),this.union(Ta)}const r=e.children;for(let o=0,s=r.length;o<s;o++)this.expandByObject(r[o],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(os),Aa.subVectors(this.max,os),io.subVectors(e.a,os),ro.subVectors(e.b,os),oo.subVectors(e.c,os),Wi.subVectors(ro,io),qi.subVectors(oo,ro),_r.subVectors(io,oo);let n=[0,-Wi.z,Wi.y,0,-qi.z,qi.y,0,-_r.z,_r.y,Wi.z,0,-Wi.x,qi.z,0,-qi.x,_r.z,0,-_r.x,-Wi.y,Wi.x,0,-qi.y,qi.x,0,-_r.y,_r.x,0];return!tu(n,io,ro,oo,Aa)||(n=[1,0,0,0,1,0,0,0,1],!tu(n,io,ro,oo,Aa))?!1:(wa.crossVectors(Wi,qi),n=[wa.x,wa.y,wa.z],tu(n,io,ro,oo,Aa))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const vi=[new G,new G,new G,new G,new G,new G,new G,new G],Hn=new G,Ta=new Ks,io=new G,ro=new G,oo=new G,Wi=new G,qi=new G,_r=new G,os=new G,Aa=new G,wa=new G,yr=new G;function tu(t,e,n,i,r){for(let o=0,s=t.length-3;o<=s;o+=3){yr.fromArray(t,o);const a=r.x*Math.abs(yr.x)+r.y*Math.abs(yr.y)+r.z*Math.abs(yr.z),l=e.dot(yr),c=n.dot(yr),h=i.dot(yr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Dt=new G,Ca=new ct;let pS=0;class Un extends qr{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pS++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=zh,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Ca.fromBufferAttribute(this,n),Ca.applyMatrix3(e),this.setXY(n,Ca.x,Ca.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Dt.fromBufferAttribute(this,n),Dt.applyMatrix3(e),this.setXYZ(n,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Dt.fromBufferAttribute(this,n),Dt.applyMatrix4(e),this.setXYZ(n,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Dt.fromBufferAttribute(this,n),Dt.applyNormalMatrix(e),this.setXYZ(n,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Dt.fromBufferAttribute(this,n),Dt.transformDirection(e),this.setXYZ(n,Dt.x,Dt.y,Dt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=is(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=ln(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=is(n,this.array)),n}setX(e,n){return this.normalized&&(n=ln(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=is(n,this.array)),n}setY(e,n){return this.normalized&&(n=ln(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=is(n,this.array)),n}setZ(e,n){return this.normalized&&(n=ln(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=is(n,this.array)),n}setW(e,n){return this.normalized&&(n=ln(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=ln(n,this.array),i=ln(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=ln(n,this.array),i=ln(i,this.array),r=ln(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,o){return e*=this.itemSize,this.normalized&&(n=ln(n,this.array),i=ln(i,this.array),r=ln(r,this.array),o=ln(o,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zh&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class mx extends Un{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class gx extends Un{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Pi extends Un{constructor(e,n,i){super(new Float32Array(e),n,i)}}const hS=new Ks,ss=new G,nu=new G;class ic{constructor(e=new G,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):hS.setFromPoints(e).getCenter(i);let r=0;for(let o=0,s=e.length;o<s;o++)r=Math.max(r,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ss.subVectors(e,this.center);const n=ss.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(ss,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ss.copy(e.center).add(nu)),this.expandByPoint(ss.copy(e.center).sub(nu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let mS=0;const wn=new Nt,iu=new mn,so=new G,_n=new Ks,as=new Ks,zt=new G;class Kn extends qr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mS++}),this.uuid=Ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($y(e)?gx:mx)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new Ue().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,n,i){return wn.makeTranslation(e,n,i),this.applyMatrix4(wn),this}scale(e,n,i){return wn.makeScale(e,n,i),this.applyMatrix4(wn),this}lookAt(e){return iu.lookAt(e),iu.updateMatrix(),this.applyMatrix4(iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,o=e.length;r<o;r++){const s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Pi(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const o=e[r];n.setXYZ(r,o.x,o.y,o.z||0)}e.length>n.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ks);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const o=n[i];_n.setFromBufferAttribute(o),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ic);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const i=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),n)for(let o=0,s=n.length;o<s;o++){const a=n[o];as.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(_n.min,as.min),_n.expandByPoint(zt),zt.addVectors(_n.max,as.max),_n.expandByPoint(zt)):(_n.expandByPoint(as.min),_n.expandByPoint(as.max))}_n.getCenter(i);let r=0;for(let o=0,s=e.count;o<s;o++)zt.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared(zt));if(n)for(let o=0,s=n.length;o<s;o++){const a=n[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)zt.fromBufferAttribute(a,c),l&&(so.fromBufferAttribute(e,c),zt.add(so)),r=Math.max(r,i.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,o=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Un(new Float32Array(4*i.count),4));const s=this.getAttribute("tangent"),a=[],l=[];for(let b=0;b<i.count;b++)a[b]=new G,l[b]=new G;const c=new G,h=new G,m=new G,p=new ct,x=new ct,_=new ct,y=new G,g=new G;function f(b,P,D){c.fromBufferAttribute(i,b),h.fromBufferAttribute(i,P),m.fromBufferAttribute(i,D),p.fromBufferAttribute(o,b),x.fromBufferAttribute(o,P),_.fromBufferAttribute(o,D),h.sub(c),m.sub(c),x.sub(p),_.sub(p);const I=1/(x.x*_.y-_.x*x.y);isFinite(I)&&(y.copy(h).multiplyScalar(_.y).addScaledVector(m,-x.y).multiplyScalar(I),g.copy(m).multiplyScalar(x.x).addScaledVector(h,-_.x).multiplyScalar(I),a[b].add(y),a[P].add(y),a[D].add(y),l[b].add(g),l[P].add(g),l[D].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let b=0,P=v.length;b<P;++b){const D=v[b],I=D.start,B=D.count;for(let Y=I,ee=I+B;Y<ee;Y+=3)f(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}const S=new G,M=new G,w=new G,A=new G;function R(b){w.fromBufferAttribute(r,b),A.copy(w);const P=a[b];S.copy(P),S.sub(w.multiplyScalar(w.dot(P))).normalize(),M.crossVectors(A,P);const I=M.dot(l[b])<0?-1:1;s.setXYZW(b,S.x,S.y,S.z,I)}for(let b=0,P=v.length;b<P;++b){const D=v[b],I=D.start,B=D.count;for(let Y=I,ee=I+B;Y<ee;Y+=3)R(e.getX(Y+0)),R(e.getX(Y+1)),R(e.getX(Y+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Un(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let p=0,x=i.count;p<x;p++)i.setXYZ(p,0,0,0);const r=new G,o=new G,s=new G,a=new G,l=new G,c=new G,h=new G,m=new G;if(e)for(let p=0,x=e.count;p<x;p+=3){const _=e.getX(p+0),y=e.getX(p+1),g=e.getX(p+2);r.fromBufferAttribute(n,_),o.fromBufferAttribute(n,y),s.fromBufferAttribute(n,g),h.subVectors(s,o),m.subVectors(r,o),h.cross(m),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,x=n.count;p<x;p+=3)r.fromBufferAttribute(n,p+0),o.fromBufferAttribute(n,p+1),s.fromBufferAttribute(n,p+2),h.subVectors(s,o),m.subVectors(r,o),h.cross(m),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)zt.fromBufferAttribute(e,n),zt.normalize(),e.setXYZ(n,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,m=a.normalized,p=new c.constructor(l.length*h);let x=0,_=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?x=l[y]*a.data.stride+a.offset:x=l[y]*h;for(let f=0;f<h;f++)p[_++]=c[x++]}return new Un(p,h,m)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Kn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);n.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,m=c.length;h<m;h++){const p=c[h],x=e(p,i);l.push(x)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let a=0,l=s.length;a<l;a++){const c=s[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let m=0,p=c.length;m<p;m++){const x=c[m];h.push(x.toJSON(e.data))}h.length>0&&(r[l]=h,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(n))}const o=e.morphAttributes;for(const c in o){const h=[],m=o[c];for(let p=0,x=m.length;p<x;p++)h.push(m[p].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let c=0,h=s.length;c<h;c++){const m=s[c];this.addGroup(m.start,m.count,m.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let gS=0;class Qs extends qr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gS++}),this.uuid=Ys(),this.name="",this.type="Material",this.blending=Po,this.side=pr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cd,this.blendDst=ud,this.blendEquation=Ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=zo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kr,this.stencilZFail=Kr,this.stencilZPass=Kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){De(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){De(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Po&&(i.blending=this.blending),this.side!==pr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==cd&&(i.blendSrc=this.blendSrc),this.blendDst!==ud&&(i.blendDst=this.blendDst),this.blendEquation!==Ar&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Kr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Kr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){const s=[];for(const a in o){const l=o[a];delete l.metadata,s.push(l)}return s}if(n){const o=r(e.textures),s=r(e.images);o.length>0&&(i.textures=o),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=n[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const _i=new G,ru=new G,Ra=new G,Xi=new G,ou=new G,Pa=new G,su=new G;class xx{constructor(e=new G,n=new G(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=_i.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,n),_i.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){ru.copy(e).add(n).multiplyScalar(.5),Ra.copy(n).sub(e).normalize(),Xi.copy(this.origin).sub(ru);const o=e.distanceTo(n)*.5,s=-this.direction.dot(Ra),a=Xi.dot(this.direction),l=-Xi.dot(Ra),c=Xi.lengthSq(),h=Math.abs(1-s*s);let m,p,x,_;if(h>0)if(m=s*l-a,p=s*a-l,_=o*h,m>=0)if(p>=-_)if(p<=_){const y=1/h;m*=y,p*=y,x=m*(m+s*p+2*a)+p*(s*m+p+2*l)+c}else p=o,m=Math.max(0,-(s*p+a)),x=-m*m+p*(p+2*l)+c;else p=-o,m=Math.max(0,-(s*p+a)),x=-m*m+p*(p+2*l)+c;else p<=-_?(m=Math.max(0,-(-s*o+a)),p=m>0?-o:Math.min(Math.max(-o,-l),o),x=-m*m+p*(p+2*l)+c):p<=_?(m=0,p=Math.min(Math.max(-o,-l),o),x=p*(p+2*l)+c):(m=Math.max(0,-(s*o+a)),p=m>0?o:Math.min(Math.max(-o,-l),o),x=-m*m+p*(p+2*l)+c);else p=s>0?-o:o,m=Math.max(0,-(s*p+a)),x=-m*m+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(ru).addScaledVector(Ra,p),x}intersectSphere(e,n){_i.subVectors(e.center,this.origin);const i=_i.dot(this.direction),r=_i.dot(_i)-i*i,o=e.radius*e.radius;if(r>o)return null;const s=Math.sqrt(o-r),a=i-s,l=i+s;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,o,s,a,l;const c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),h>=0?(o=(e.min.y-p.y)*h,s=(e.max.y-p.y)*h):(o=(e.max.y-p.y)*h,s=(e.min.y-p.y)*h),i>s||o>r||((o>i||isNaN(i))&&(i=o),(s<r||isNaN(r))&&(r=s),m>=0?(a=(e.min.z-p.z)*m,l=(e.max.z-p.z)*m):(a=(e.max.z-p.z)*m,l=(e.min.z-p.z)*m),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,n,i,r,o){ou.subVectors(n,e),Pa.subVectors(i,e),su.crossVectors(ou,Pa);let s=this.direction.dot(su),a;if(s>0){if(r)return null;a=1}else if(s<0)a=-1,s=-s;else return null;Xi.subVectors(this.origin,e);const l=a*this.direction.dot(Pa.crossVectors(Xi,Pa));if(l<0)return null;const c=a*this.direction.dot(ou.cross(Xi));if(c<0||l+c>s)return null;const h=-a*Xi.dot(su);return h<0?null:this.at(h/s,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vx extends Qs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gr,this.combine=Y0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const em=new Nt,Sr=new xx,Ia=new ic,tm=new G,Da=new G,La=new G,Na=new G,au=new G,Ua=new G,nm=new G,Fa=new G;class ki extends mn{constructor(e=new Kn,n=new vx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){const a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,o=i.morphAttributes.position,s=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(o&&a){Ua.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],m=o[l];h!==0&&(au.fromBufferAttribute(m,e),s?Ua.addScaledVector(au,h):Ua.addScaledVector(au.sub(n),h))}n.add(Ua)}return n}raycast(e,n){const i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ia.copy(i.boundingSphere),Ia.applyMatrix4(o),Sr.copy(e.ray).recast(e.near),!(Ia.containsPoint(Sr.origin)===!1&&(Sr.intersectSphere(Ia,tm)===null||Sr.origin.distanceToSquared(tm)>(e.far-e.near)**2))&&(em.copy(o).invert(),Sr.copy(e.ray).applyMatrix4(em),!(i.boundingBox!==null&&Sr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Sr)))}_computeIntersections(e,n,i){let r;const o=this.geometry,s=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,m=o.attributes.normal,p=o.groups,x=o.drawRange;if(a!==null)if(Array.isArray(s))for(let _=0,y=p.length;_<y;_++){const g=p[_],f=s[g.materialIndex],v=Math.max(g.start,x.start),S=Math.min(a.count,Math.min(g.start+g.count,x.start+x.count));for(let M=v,w=S;M<w;M+=3){const A=a.getX(M),R=a.getX(M+1),b=a.getX(M+2);r=ka(this,f,e,i,c,h,m,A,R,b),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const _=Math.max(0,x.start),y=Math.min(a.count,x.start+x.count);for(let g=_,f=y;g<f;g+=3){const v=a.getX(g),S=a.getX(g+1),M=a.getX(g+2);r=ka(this,s,e,i,c,h,m,v,S,M),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let _=0,y=p.length;_<y;_++){const g=p[_],f=s[g.materialIndex],v=Math.max(g.start,x.start),S=Math.min(l.count,Math.min(g.start+g.count,x.start+x.count));for(let M=v,w=S;M<w;M+=3){const A=M,R=M+1,b=M+2;r=ka(this,f,e,i,c,h,m,A,R,b),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const _=Math.max(0,x.start),y=Math.min(l.count,x.start+x.count);for(let g=_,f=y;g<f;g+=3){const v=g,S=g+1,M=g+2;r=ka(this,s,e,i,c,h,m,v,S,M),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}}function xS(t,e,n,i,r,o,s,a){let l;if(e.side===hn?l=i.intersectTriangle(s,o,r,!0,a):l=i.intersectTriangle(r,o,s,e.side===pr,a),l===null)return null;Fa.copy(a),Fa.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Fa);return c<n.near||c>n.far?null:{distance:c,point:Fa.clone(),object:t}}function ka(t,e,n,i,r,o,s,a,l,c){t.getVertexPosition(a,Da),t.getVertexPosition(l,La),t.getVertexPosition(c,Na);const h=xS(t,e,n,i,Da,La,Na,nm);if(h){const m=new G;Wn.getBarycoord(nm,Da,La,Na,m),r&&(h.uv=Wn.getInterpolatedAttribute(r,a,l,c,m,new ct)),o&&(h.uv1=Wn.getInterpolatedAttribute(o,a,l,c,m,new ct)),s&&(h.normal=Wn.getInterpolatedAttribute(s,a,l,c,m,new G),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const p={a,b:l,c,normal:new G,materialIndex:0};Wn.getNormal(Da,La,Na,p.normal),h.face=p,h.barycoord=m}return h}class vS extends on{constructor(e=null,n=1,i=1,r,o,s,a,l,c=Gt,h=Gt,m,p){super(null,s,a,l,c,h,r,o,m,p),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const lu=new G,_S=new G,yS=new Ue;class Tr{constructor(e=new G(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=lu.subVectors(i,n).cross(_S.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(lu),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/o;return i===!0&&(s<0||s>1)?null:n.copy(e.start).addScaledVector(r,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||yS.getNormalMatrix(e),r=this.coplanarPoint(lu).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mr=new ic,SS=new ct(.5,.5),Oa=new G;class _x{constructor(e=new Tr,n=new Tr,i=new Tr,r=new Tr,o=new Tr,s=new Tr){this.planes=[e,n,i,r,o,s]}set(e,n,i,r,o,s){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(o),a[5].copy(s),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=si,i=!1){const r=this.planes,o=e.elements,s=o[0],a=o[1],l=o[2],c=o[3],h=o[4],m=o[5],p=o[6],x=o[7],_=o[8],y=o[9],g=o[10],f=o[11],v=o[12],S=o[13],M=o[14],w=o[15];if(r[0].setComponents(c-s,x-h,f-_,w-v).normalize(),r[1].setComponents(c+s,x+h,f+_,w+v).normalize(),r[2].setComponents(c+a,x+m,f+y,w+S).normalize(),r[3].setComponents(c-a,x-m,f-y,w-S).normalize(),i)r[4].setComponents(l,p,g,M).normalize(),r[5].setComponents(c-l,x-p,f-g,w-M).normalize();else if(r[4].setComponents(c-l,x-p,f-g,w-M).normalize(),n===si)r[5].setComponents(c+l,x+p,f+g,w+M).normalize();else if(n===kl)r[5].setComponents(l,p,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mr)}intersectsSprite(e){Mr.center.set(0,0,0);const n=SS.distanceTo(e.center);return Mr.radius=.7071067811865476+n,Mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let o=0;o<6;o++)if(n[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Oa.x=r.normal.x>0?e.max.x:e.min.x,Oa.y=r.normal.y>0?e.max.y:e.min.y,Oa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Oa)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class yx extends Qs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const im=new Nt,Zd=new xx,za=new ic,Ba=new G;class MS extends mn{constructor(e=new Kn,n=new yx){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){const i=this.geometry,r=this.matrixWorld,o=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),za.copy(i.boundingSphere),za.applyMatrix4(r),za.radius+=o,e.ray.intersectsSphere(za)===!1)return;im.copy(r).invert(),Zd.copy(e.ray).applyMatrix4(im);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,m=i.attributes.position;if(c!==null){const p=Math.max(0,s.start),x=Math.min(c.count,s.start+s.count);for(let _=p,y=x;_<y;_++){const g=c.getX(_);Ba.fromBufferAttribute(m,g),rm(Ba,g,l,r,e,n,this)}}else{const p=Math.max(0,s.start),x=Math.min(m.count,s.start+s.count);for(let _=p,y=x;_<y;_++)Ba.fromBufferAttribute(m,_),rm(Ba,_,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){const a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function rm(t,e,n,i,r,o,s){const a=Zd.distanceSqToPoint(t);if(a<n){const l=new G;Zd.closestPointToPoint(t,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}class Sx extends on{constructor(e=[],n=Hr,i,r,o,s,a,l,c,h){super(e,n,i,r,o,s,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ho extends on{constructor(e,n,i=di,r,o,s,a=Gt,l=Gt,c,h=Fi,m=1){if(h!==Fi&&h!==Dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:n,depth:m};super(p,r,o,s,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class ES extends Ho{constructor(e,n=di,i=Hr,r,o,s=Gt,a=Gt,l,c=Fi){const h={width:e,height:e,depth:1},m=[h,h,h,h,h,h];super(e,e,n,i,r,o,s,a,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Mx extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Zs extends Kn{constructor(e=1,n=1,i=1,r=1,o=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:o,depthSegments:s};const a=this;r=Math.floor(r),o=Math.floor(o),s=Math.floor(s);const l=[],c=[],h=[],m=[];let p=0,x=0;_("z","y","x",-1,-1,i,n,e,s,o,0),_("z","y","x",1,-1,i,n,-e,s,o,1),_("x","z","y",1,1,e,i,n,r,s,2),_("x","z","y",1,-1,e,i,-n,r,s,3),_("x","y","z",1,-1,e,n,i,r,o,4),_("x","y","z",-1,-1,e,n,-i,r,o,5),this.setIndex(l),this.setAttribute("position",new Pi(c,3)),this.setAttribute("normal",new Pi(h,3)),this.setAttribute("uv",new Pi(m,2));function _(y,g,f,v,S,M,w,A,R,b,P){const D=M/R,I=w/b,B=M/2,Y=w/2,ee=A/2,U=R+1,W=b+1;let z=0,O=0;const $=new G;for(let te=0;te<W;te++){const se=te*I-Y;for(let he=0;he<U;he++){const Fe=he*D-B;$[y]=Fe*v,$[g]=se*S,$[f]=ee,c.push($.x,$.y,$.z),$[y]=0,$[g]=0,$[f]=A>0?1:-1,h.push($.x,$.y,$.z),m.push(he/R),m.push(1-te/b),z+=1}}for(let te=0;te<b;te++)for(let se=0;se<R;se++){const he=p+se+U*te,Fe=p+se+U*(te+1),We=p+(se+1)+U*(te+1),Ie=p+(se+1)+U*te;l.push(he,Fe,Ie),l.push(Fe,We,Ie),O+=6}a.addGroup(x,O,P),x+=O,p+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class rc extends Kn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const o=e/2,s=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,m=e/a,p=n/l,x=[],_=[],y=[],g=[];for(let f=0;f<h;f++){const v=f*p-s;for(let S=0;S<c;S++){const M=S*m-o;_.push(M,-v,0),y.push(0,0,1),g.push(S/a),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<a;v++){const S=v+c*f,M=v+c*(f+1),w=v+1+c*(f+1),A=v+1+c*f;x.push(S,M,A),x.push(M,w,A)}this.setIndex(x),this.setAttribute("position",new Pi(_,3)),this.setAttribute("normal",new Pi(y,3)),this.setAttribute("uv",new Pi(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rc(e.width,e.height,e.widthSegments,e.heightSegments)}}function Vo(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(om(r))r.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(om(r[0])){const o=[];for(let s=0,a=r.length;s<a;s++)o[s]=r[s].clone();e[n][i]=o}else e[n][i]=r.slice();else e[n][i]=r}}return e}function tn(t){const e={};for(let n=0;n<t.length;n++){const i=Vo(t[n]);for(const r in i)e[r]=i[r]}return e}function om(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function bS(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Ex(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}const TS={clone:Vo,merge:tn};var AS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fi extends Qs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=AS,this.fragmentShader=wS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vo(e.uniforms),this.uniformsGroups=bS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?n.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?n.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?n.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?n.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?n.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?n.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?n.uniforms[r]={type:"m4",value:s.toArray()}:n.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class CS extends fi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class RS extends Qs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=By,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class PS extends Qs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ha=new G,Va=new Xo,ei=new G;class bx extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ha,Va,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Va,ei.set(1,1,1)).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorld.decompose(Ha,Va,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Va,ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const $i=new G,sm=new ct,am=new ct;class In extends bx{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Qd*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(zc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qd*2*Math.atan(Math.tan(zc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,n){return this.getViewBounds(e,sm,am),n.subVectors(am,sm)}setViewOffset(e,n,i,r,o,s){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(zc*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,o=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,c=s.fullHeight;o+=s.offsetX*r/l,n-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class Tx extends bx{constructor(e=-1,n=1,i=1,r=-1,o=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=o,this.far=s,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,o,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let o=i-e,s=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,s=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,s,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const ao=-90,lo=1;class IS extends mn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new In(ao,lo,e,n);r.layers=this.layers,this.add(r);const o=new In(ao,lo,e,n);o.layers=this.layers,this.add(o);const s=new In(ao,lo,e,n);s.layers=this.layers,this.add(s);const a=new In(ao,lo,e,n);a.layers=this.layers,this.add(a);const l=new In(ao,lo,e,n);l.layers=this.layers,this.add(l);const c=new In(ao,lo,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,o,s,a,l]=n;for(const c of n)this.remove(c);if(e===si)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===kl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,s,a,l,c,h]=this.children,m=e.getRenderTarget(),p=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(m,p,x),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class DS extends In{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const mp=class mp{constructor(e,n,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,n,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,n=0){for(let i=0;i<4;i++)this.elements[i]=e[i+n];return this}set(e,n,i,r){const o=this.elements;return o[0]=e,o[2]=n,o[1]=i,o[3]=r,this}};mp.prototype.isMatrix2=!0;let lm=mp;function cm(t,e,n,i){const r=LS(i);switch(n){case lx:return t*e;case ux:return t*e/r.components*r.byteLength;case ip:return t*e/r.components*r.byteLength;case Vr:return t*e*2/r.components*r.byteLength;case rp:return t*e*2/r.components*r.byteLength;case cx:return t*e*3/r.components*r.byteLength;case qn:return t*e*4/r.components*r.byteLength;case op:return t*e*4/r.components*r.byteLength;case rl:case ol:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case sl:case al:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Sd:case Ed:return Math.max(t,16)*Math.max(e,8)/4;case yd:case Md:return Math.max(t,8)*Math.max(e,8)/2;case bd:case Td:case wd:case Cd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ad:case Ll:case Rd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Pd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Id:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Dd:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Ld:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Nd:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Ud:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Fd:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case kd:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Od:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case zd:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Bd:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Hd:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Vd:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Gd:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case jd:case Wd:case qd:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Xd:case $d:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Nl:case Yd:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function LS(t){switch(t){case Dn:case rx:return{byteLength:1,components:1};case Vs:case ox:case Ui:return{byteLength:2,components:1};case tp:case np:return{byteLength:2,components:4};case di:case ep:case oi:return{byteLength:4,components:1};case sx:case ax:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jf}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jf);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ax(){let t=null,e=!1,n=null,i=null;function r(o,s){n(o,s),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){n=o},setContext:function(o){t=o}}}function NS(t){const e=new WeakMap;function n(a,l){const c=a.array,h=a.usage,m=c.byteLength,p=t.createBuffer();t.bindBuffer(l,p),t.bufferData(l,c,h),a.onUploadCallback();let x;if(c instanceof Float32Array)x=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)x=t.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?x=t.HALF_FLOAT:x=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=t.SHORT;else if(c instanceof Uint32Array)x=t.UNSIGNED_INT;else if(c instanceof Int32Array)x=t.INT;else if(c instanceof Int8Array)x=t.BYTE;else if(c instanceof Uint8Array)x=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:m}}function i(a,l,c){const h=l.array,m=l.updateRanges;if(t.bindBuffer(c,a),m.length===0)t.bufferSubData(c,0,h);else{m.sort((x,_)=>x.start-_.start);let p=0;for(let x=1;x<m.length;x++){const _=m[p],y=m[x];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++p,m[p]=y)}m.length=p+1;for(let x=0,_=m.length;x<_;x++){const y=m[x];t.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function s(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:o,update:s}}var US=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,FS=`#ifdef USE_ALPHAHASH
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
#endif`,kS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,OS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,BS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,HS=`#ifdef USE_AOMAP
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
#endif`,VS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,GS=`#ifdef USE_BATCHING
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
#endif`,jS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,WS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,XS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$S=`#ifdef USE_IRIDESCENCE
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
#endif`,YS=`#ifdef USE_BUMPMAP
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
#endif`,KS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,QS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ZS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,JS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,t1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,n1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,i1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,r1=`#define PI 3.141592653589793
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
} // validated`,o1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,s1=`vec3 transformedNormal = objectNormal;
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
#endif`,a1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d1="gl_FragColor = linearToOutputTexel( gl_FragColor );",f1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p1=`#ifdef USE_ENVMAP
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
#endif`,h1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,m1=`#ifdef USE_ENVMAP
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
#endif`,g1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x1=`#ifdef USE_ENVMAP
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
#endif`,v1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M1=`#ifdef USE_GRADIENTMAP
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
}`,E1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,w1=`#ifdef USE_ENVMAP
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
#endif`,C1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,P1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,D1=`PhysicalMaterial material;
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
#endif`,L1=`uniform sampler2D dfgLUT;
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
}`,N1=`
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
#endif`,U1=`#if defined( RE_IndirectDiffuse )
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
#endif`,F1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k1=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,O1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,z1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,j1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W1=`#if defined( USE_POINTS_UV )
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
#endif`,q1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,K1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q1=`#ifdef USE_MORPHTARGETS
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
#endif`,Z1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,eM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rM=`#ifdef USE_NORMALMAP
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
#endif`,oM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,aM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_M=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yM=`float getShadowMask() {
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
}`,SM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,MM=`#ifdef USE_SKINNING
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
#endif`,EM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bM=`#ifdef USE_SKINNING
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
#endif`,TM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,AM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,CM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,RM=`#ifdef USE_TRANSMISSION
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
#endif`,PM=`#ifdef USE_TRANSMISSION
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
#endif`,IM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,LM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,NM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const UM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,FM=`uniform sampler2D t2D;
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
}`,kM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,OM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HM=`#include <common>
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
}`,VM=`#if DEPTH_PACKING == 3200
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
}`,GM=`#define DISTANCE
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
}`,jM=`#define DISTANCE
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
}`,WM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XM=`uniform float scale;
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
}`,$M=`uniform vec3 diffuse;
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
}`,YM=`#include <common>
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
}`,KM=`uniform vec3 diffuse;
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
}`,QM=`#define LAMBERT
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
}`,ZM=`#define LAMBERT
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
}`,JM=`#define MATCAP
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
}`,eE=`#define MATCAP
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
}`,tE=`#define NORMAL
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
}`,nE=`#define NORMAL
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
}`,iE=`#define PHONG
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
}`,rE=`#define PHONG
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
}`,oE=`#define STANDARD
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
}`,sE=`#define STANDARD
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
}`,aE=`#define TOON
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
}`,lE=`#define TOON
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
}`,cE=`uniform float size;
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
}`,uE=`uniform vec3 diffuse;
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
}`,dE=`#include <common>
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
}`,fE=`uniform vec3 color;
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
}`,pE=`uniform float rotation;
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
}`,hE=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:US,alphahash_pars_fragment:FS,alphamap_fragment:kS,alphamap_pars_fragment:OS,alphatest_fragment:zS,alphatest_pars_fragment:BS,aomap_fragment:HS,aomap_pars_fragment:VS,batching_pars_vertex:GS,batching_vertex:jS,begin_vertex:WS,beginnormal_vertex:qS,bsdfs:XS,iridescence_fragment:$S,bumpmap_pars_fragment:YS,clipping_planes_fragment:KS,clipping_planes_pars_fragment:QS,clipping_planes_pars_vertex:ZS,clipping_planes_vertex:JS,color_fragment:e1,color_pars_fragment:t1,color_pars_vertex:n1,color_vertex:i1,common:r1,cube_uv_reflection_fragment:o1,defaultnormal_vertex:s1,displacementmap_pars_vertex:a1,displacementmap_vertex:l1,emissivemap_fragment:c1,emissivemap_pars_fragment:u1,colorspace_fragment:d1,colorspace_pars_fragment:f1,envmap_fragment:p1,envmap_common_pars_fragment:h1,envmap_pars_fragment:m1,envmap_pars_vertex:g1,envmap_physical_pars_fragment:w1,envmap_vertex:x1,fog_vertex:v1,fog_pars_vertex:_1,fog_fragment:y1,fog_pars_fragment:S1,gradientmap_pars_fragment:M1,lightmap_pars_fragment:E1,lights_lambert_fragment:b1,lights_lambert_pars_fragment:T1,lights_pars_begin:A1,lights_toon_fragment:C1,lights_toon_pars_fragment:R1,lights_phong_fragment:P1,lights_phong_pars_fragment:I1,lights_physical_fragment:D1,lights_physical_pars_fragment:L1,lights_fragment_begin:N1,lights_fragment_maps:U1,lights_fragment_end:F1,lightprobes_pars_fragment:k1,logdepthbuf_fragment:O1,logdepthbuf_pars_fragment:z1,logdepthbuf_pars_vertex:B1,logdepthbuf_vertex:H1,map_fragment:V1,map_pars_fragment:G1,map_particle_fragment:j1,map_particle_pars_fragment:W1,metalnessmap_fragment:q1,metalnessmap_pars_fragment:X1,morphinstance_vertex:$1,morphcolor_vertex:Y1,morphnormal_vertex:K1,morphtarget_pars_vertex:Q1,morphtarget_vertex:Z1,normal_fragment_begin:J1,normal_fragment_maps:eM,normal_pars_fragment:tM,normal_pars_vertex:nM,normal_vertex:iM,normalmap_pars_fragment:rM,clearcoat_normal_fragment_begin:oM,clearcoat_normal_fragment_maps:sM,clearcoat_pars_fragment:aM,iridescence_pars_fragment:lM,opaque_fragment:cM,packing:uM,premultiplied_alpha_fragment:dM,project_vertex:fM,dithering_fragment:pM,dithering_pars_fragment:hM,roughnessmap_fragment:mM,roughnessmap_pars_fragment:gM,shadowmap_pars_fragment:xM,shadowmap_pars_vertex:vM,shadowmap_vertex:_M,shadowmask_pars_fragment:yM,skinbase_vertex:SM,skinning_pars_vertex:MM,skinning_vertex:EM,skinnormal_vertex:bM,specularmap_fragment:TM,specularmap_pars_fragment:AM,tonemapping_fragment:wM,tonemapping_pars_fragment:CM,transmission_fragment:RM,transmission_pars_fragment:PM,uv_pars_fragment:IM,uv_pars_vertex:DM,uv_vertex:LM,worldpos_vertex:NM,background_vert:UM,background_frag:FM,backgroundCube_vert:kM,backgroundCube_frag:OM,cube_vert:zM,cube_frag:BM,depth_vert:HM,depth_frag:VM,distance_vert:GM,distance_frag:jM,equirect_vert:WM,equirect_frag:qM,linedashed_vert:XM,linedashed_frag:$M,meshbasic_vert:YM,meshbasic_frag:KM,meshlambert_vert:QM,meshlambert_frag:ZM,meshmatcap_vert:JM,meshmatcap_frag:eE,meshnormal_vert:tE,meshnormal_frag:nE,meshphong_vert:iE,meshphong_frag:rE,meshphysical_vert:oE,meshphysical_frag:sE,meshtoon_vert:aE,meshtoon_frag:lE,points_vert:cE,points_frag:uE,shadow_vert:dE,shadow_frag:fE,sprite_vert:pE,sprite_frag:hE},ge={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new G},probesMax:{value:new G},probesResolution:{value:new G}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},ii={basic:{uniforms:tn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:tn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:tn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:tn([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:tn([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Je(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:tn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:tn([ge.points,ge.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:tn([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:tn([ge.common,ge.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:tn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:tn([ge.sprite,ge.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distance:{uniforms:tn([ge.common,ge.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distance_vert,fragmentShader:He.distance_frag},shadow:{uniforms:tn([ge.lights,ge.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};ii.physical={uniforms:tn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const Ga={r:0,b:0,g:0},mE=new Nt,wx=new Ue;wx.set(-1,0,0,0,1,0,0,0,1);function gE(t,e,n,i,r,o){const s=new Je(0);let a=r===!0?0:1,l,c,h=null,m=0,p=null;function x(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){const M=v.backgroundBlurriness>0;S=e.get(S,M)}return S}function _(v){let S=!1;const M=x(v);M===null?g(s,a):M&&M.isColor&&(g(M,1),S=!0);const w=t.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(t.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function y(v,S){const M=x(S);M&&(M.isCubeTexture||M.mapping===nc)?(c===void 0&&(c=new ki(new Zs(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:Vo(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mE.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wx),c.material.toneMapped=Xe.getTransfer(M.colorSpace)!==it,(h!==M||m!==M.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,h=M,m=M.version,p=t.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ki(new rc(2,2),new fi({name:"BackgroundMaterial",uniforms:Vo(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:pr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Xe.getTransfer(M.colorSpace)!==it,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||m!==M.version||p!==t.toneMapping)&&(l.material.needsUpdate=!0,h=M,m=M.version,p=t.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,S){v.getRGB(Ga,Ex(t)),n.buffers.color.setClear(Ga.r,Ga.g,Ga.b,S,o)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(v,S=1){s.set(v),a=S,g(s,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(s,a)},render:_,addToRenderList:y,dispose:f}}function xE(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=p(null);let o=r,s=!1;function a(I,B,Y,ee,U){let W=!1;const z=m(I,ee,Y,B);o!==z&&(o=z,c(o.object)),W=x(I,ee,Y,U),W&&_(I,ee,Y,U),U!==null&&e.update(U,t.ELEMENT_ARRAY_BUFFER),(W||s)&&(s=!1,M(I,B,Y,ee),U!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return t.createVertexArray()}function c(I){return t.bindVertexArray(I)}function h(I){return t.deleteVertexArray(I)}function m(I,B,Y,ee){const U=ee.wireframe===!0;let W=i[B.id];W===void 0&&(W={},i[B.id]=W);const z=I.isInstancedMesh===!0?I.id:0;let O=W[z];O===void 0&&(O={},W[z]=O);let $=O[Y.id];$===void 0&&($={},O[Y.id]=$);let te=$[U];return te===void 0&&(te=p(l()),$[U]=te),te}function p(I){const B=[],Y=[],ee=[];for(let U=0;U<n;U++)B[U]=0,Y[U]=0,ee[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:Y,attributeDivisors:ee,object:I,attributes:{},index:null}}function x(I,B,Y,ee){const U=o.attributes,W=B.attributes;let z=0;const O=Y.getAttributes();for(const $ in O)if(O[$].location>=0){const se=U[$];let he=W[$];if(he===void 0&&($==="instanceMatrix"&&I.instanceMatrix&&(he=I.instanceMatrix),$==="instanceColor"&&I.instanceColor&&(he=I.instanceColor)),se===void 0||se.attribute!==he||he&&se.data!==he.data)return!0;z++}return o.attributesNum!==z||o.index!==ee}function _(I,B,Y,ee){const U={},W=B.attributes;let z=0;const O=Y.getAttributes();for(const $ in O)if(O[$].location>=0){let se=W[$];se===void 0&&($==="instanceMatrix"&&I.instanceMatrix&&(se=I.instanceMatrix),$==="instanceColor"&&I.instanceColor&&(se=I.instanceColor));const he={};he.attribute=se,se&&se.data&&(he.data=se.data),U[$]=he,z++}o.attributes=U,o.attributesNum=z,o.index=ee}function y(){const I=o.newAttributes;for(let B=0,Y=I.length;B<Y;B++)I[B]=0}function g(I){f(I,0)}function f(I,B){const Y=o.newAttributes,ee=o.enabledAttributes,U=o.attributeDivisors;Y[I]=1,ee[I]===0&&(t.enableVertexAttribArray(I),ee[I]=1),U[I]!==B&&(t.vertexAttribDivisor(I,B),U[I]=B)}function v(){const I=o.newAttributes,B=o.enabledAttributes;for(let Y=0,ee=B.length;Y<ee;Y++)B[Y]!==I[Y]&&(t.disableVertexAttribArray(Y),B[Y]=0)}function S(I,B,Y,ee,U,W,z){z===!0?t.vertexAttribIPointer(I,B,Y,U,W):t.vertexAttribPointer(I,B,Y,ee,U,W)}function M(I,B,Y,ee){y();const U=ee.attributes,W=Y.getAttributes(),z=B.defaultAttributeValues;for(const O in W){const $=W[O];if($.location>=0){let te=U[O];if(te===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(te=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(te=I.instanceColor)),te!==void 0){const se=te.normalized,he=te.itemSize,Fe=e.get(te);if(Fe===void 0)continue;const We=Fe.buffer,Ie=Fe.type,K=Fe.bytesPerElement,fe=Ie===t.INT||Ie===t.UNSIGNED_INT||te.gpuType===ep;if(te.isInterleavedBufferAttribute){const ae=te.data,Re=ae.stride,Le=te.offset;if(ae.isInstancedInterleavedBuffer){for(let Pe=0;Pe<$.locationSize;Pe++)f($.location+Pe,ae.meshPerAttribute);I.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Pe=0;Pe<$.locationSize;Pe++)g($.location+Pe);t.bindBuffer(t.ARRAY_BUFFER,We);for(let Pe=0;Pe<$.locationSize;Pe++)S($.location+Pe,he/$.locationSize,Ie,se,Re*K,(Le+he/$.locationSize*Pe)*K,fe)}else{if(te.isInstancedBufferAttribute){for(let ae=0;ae<$.locationSize;ae++)f($.location+ae,te.meshPerAttribute);I.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ae=0;ae<$.locationSize;ae++)g($.location+ae);t.bindBuffer(t.ARRAY_BUFFER,We);for(let ae=0;ae<$.locationSize;ae++)S($.location+ae,he/$.locationSize,Ie,se,he*K,he/$.locationSize*ae*K,fe)}}else if(z!==void 0){const se=z[O];if(se!==void 0)switch(se.length){case 2:t.vertexAttrib2fv($.location,se);break;case 3:t.vertexAttrib3fv($.location,se);break;case 4:t.vertexAttrib4fv($.location,se);break;default:t.vertexAttrib1fv($.location,se)}}}}v()}function w(){P();for(const I in i){const B=i[I];for(const Y in B){const ee=B[Y];for(const U in ee){const W=ee[U];for(const z in W)h(W[z].object),delete W[z];delete ee[U]}}delete i[I]}}function A(I){if(i[I.id]===void 0)return;const B=i[I.id];for(const Y in B){const ee=B[Y];for(const U in ee){const W=ee[U];for(const z in W)h(W[z].object),delete W[z];delete ee[U]}}delete i[I.id]}function R(I){for(const B in i){const Y=i[B];for(const ee in Y){const U=Y[ee];if(U[I.id]===void 0)continue;const W=U[I.id];for(const z in W)h(W[z].object),delete W[z];delete U[I.id]}}}function b(I){for(const B in i){const Y=i[B],ee=I.isInstancedMesh===!0?I.id:0,U=Y[ee];if(U!==void 0){for(const W in U){const z=U[W];for(const O in z)h(z[O].object),delete z[O];delete U[W]}delete Y[ee],Object.keys(Y).length===0&&delete i[B]}}}function P(){D(),s=!0,o!==r&&(o=r,c(o.object))}function D(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:D,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:R,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function vE(t,e,n){let i;function r(l){i=l}function o(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function s(l,c,h){h!==0&&(t.drawArraysInstanced(i,l,c,h),n.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let x=0;x<h;x++)p+=c[x];n.update(p,i,1)}this.setMode=r,this.render=o,this.renderInstances=s,this.renderMultiDraw=a}function _E(t,e,n,i){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(R){return!(R!==qn&&i.convert(R)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const b=R===Ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Dn&&i.convert(R)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==oi&&!b)}function l(R){if(R==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const h=l(c);h!==c&&(De("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const m=n.logarithmicDepthBuffer===!0,p=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control");n.reversedDepthBuffer===!0&&p===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const x=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),S=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),w=t.getParameter(t.MAX_SAMPLES),A=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:p,maxTextures:x,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:w,samples:A}}function yE(t){const e=this;let n=null,i=0,r=!1,o=!1;const s=new Tr,a=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){const x=m.length!==0||p||i!==0||r;return r=p,i=m.length,x},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(m,p){n=h(m,p,0)},this.setState=function(m,p,x){const _=m.clippingPlanes,y=m.clipIntersection,g=m.clipShadows,f=t.get(m);if(!r||_===null||_.length===0||o&&!g)o?h(null):c();else{const v=o?0:i,S=v*4;let M=f.clippingState||null;l.value=M,M=h(_,p,S,x);for(let w=0;w!==S;++w)M[w]=n[w];f.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(m,p,x,_){const y=m!==null?m.length:0;let g=null;if(y!==0){if(g=l.value,_!==!0||g===null){const f=x+y*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<f)&&(g=new Float32Array(f));for(let S=0,M=x;S!==y;++S,M+=4)s.copy(m[S]).applyMatrix4(v,a),s.normal.toArray(g,M),g[M+3]=s.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}const nr=4,um=[.125,.215,.35,.446,.526,.582],wr=20,SE=256,ls=new Tx,dm=new Je;let cu=null,uu=0,du=0,fu=!1;const ME=new G;class fm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,n=0,i=.1,r=100,o={}){const{size:s=256,position:a=ME}=o;cu=this._renderer.getRenderTarget(),uu=this._renderer.getActiveCubeFace(),du=this._renderer.getActiveMipmapLevel(),fu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(cu,uu,du),this._renderer.xr.enabled=fu,e.scissorTest=!1,co(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Hr||e.mapping===Bo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),cu=this._renderer.getRenderTarget(),uu=this._renderer.getActiveCubeFace(),du=this._renderer.getActiveMipmapLevel(),fu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Zt,minFilter:Zt,generateMipmaps:!1,type:Ui,format:qn,colorSpace:Ul,depthBuffer:!1},r=pm(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pm(e,n,i);const{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=EE(o)),this._blurMaterial=TE(o,e,n),this._ggxMaterial=bE(o,e,n)}return r}_compileMaterial(e){const n=new ki(new Kn,e);this._renderer.compile(n,ls)}_sceneToCubeUV(e,n,i,r,o){const l=new In(90,1,n,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],m=this._renderer,p=m.autoClear,x=m.toneMapping;m.getClearColor(dm),m.toneMapping=ci,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(r),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ki(new Zs,new vx({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1})));const y=this._backgroundBox,g=y.material;let f=!1;const v=e.background;v?v.isColor&&(g.color.copy(v),e.background=null,f=!0):(g.color.copy(dm),f=!0);for(let S=0;S<6;S++){const M=S%3;M===0?(l.up.set(0,c[S],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+h[S],o.y,o.z)):M===1?(l.up.set(0,0,c[S]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+h[S],o.z)):(l.up.set(0,c[S],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+h[S]));const w=this._cubeSize;co(r,M*w,S>2?w:0,w,w),m.setRenderTarget(r),f&&m.render(y,l),m.render(e,l)}m.toneMapping=x,m.autoClear=p,e.background=v}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===Hr||e.mapping===Bo;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=mm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hm());const o=r?this._cubemapMaterial:this._equirectMaterial,s=this._lodMeshes[0];s.material=o;const a=o.uniforms;a.envMap.value=e;const l=this._cubeSize;co(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(s,ls)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodMeshes.length;for(let o=1;o<r;o++)this._applyGGXFilter(e,o-1,o);n.autoClear=i}_applyGGXFilter(e,n,i){const r=this._renderer,o=this._pingPongRenderTarget,s=this._ggxMaterial,a=this._lodMeshes[i];a.material=s;const l=s.uniforms,c=i/(this._lodMeshes.length-1),h=n/(this._lodMeshes.length-1),m=Math.sqrt(c*c-h*h),p=0+c*1.25,x=m*p,{_lodMax:_}=this,y=this._sizeLods[i],g=3*y*(i>_-nr?i-_+nr:0),f=4*(this._cubeSize-y);l.envMap.value=e.texture,l.roughness.value=x,l.mipInt.value=_-n,co(o,g,f,3*y,2*y),r.setRenderTarget(o),r.render(a,ls),l.envMap.value=o.texture,l.roughness.value=0,l.mipInt.value=_-i,co(e,g,f,3*y,2*y),r.setRenderTarget(e),r.render(a,ls)}_blur(e,n,i,r,o){const s=this._pingPongRenderTarget;this._halfBlur(e,s,n,i,r,"latitudinal",o),this._halfBlur(s,e,i,i,r,"longitudinal",o)}_halfBlur(e,n,i,r,o,s,a){const l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&Ke("blur direction must be either latitudinal or longitudinal!");const h=3,m=this._lodMeshes[r];m.material=c;const p=c.uniforms,x=this._sizeLods[i]-1,_=isFinite(o)?Math.PI/(2*x):2*Math.PI/(2*wr-1),y=o/_,g=isFinite(o)?1+Math.floor(h*y):wr;g>wr&&De(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${wr}`);const f=[];let v=0;for(let R=0;R<wr;++R){const b=R/y,P=Math.exp(-b*b/2);f.push(P),R===0?v+=P:R<g&&(v+=2*P)}for(let R=0;R<f.length;R++)f[R]=f[R]/v;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=f,p.latitudinal.value=s==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:S}=this;p.dTheta.value=_,p.mipInt.value=S-i;const M=this._sizeLods[r],w=3*M*(r>S-nr?r-S+nr:0),A=4*(this._cubeSize-M);co(n,w,A,3*M,2*M),l.setRenderTarget(n),l.render(m,ls)}}function EE(t){const e=[],n=[],i=[];let r=t;const o=t-nr+1+um.length;for(let s=0;s<o;s++){const a=Math.pow(2,r);e.push(a);let l=1/a;s>t-nr?l=um[s-t+nr-1]:s===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,m=1+c,p=[h,h,m,h,m,m,h,h,m,m,h,m],x=6,_=6,y=3,g=2,f=1,v=new Float32Array(y*_*x),S=new Float32Array(g*_*x),M=new Float32Array(f*_*x);for(let A=0;A<x;A++){const R=A%3*2/3-1,b=A>2?0:-1,P=[R,b,0,R+2/3,b,0,R+2/3,b+1,0,R,b,0,R+2/3,b+1,0,R,b+1,0];v.set(P,y*_*A),S.set(p,g*_*A);const D=[A,A,A,A,A,A];M.set(D,f*_*A)}const w=new Kn;w.setAttribute("position",new Un(v,y)),w.setAttribute("uv",new Un(S,g)),w.setAttribute("faceIndex",new Un(M,f)),i.push(new ki(w,null)),r>nr&&r--}return{lodMeshes:i,sizeLods:e,sigmas:n}}function pm(t,e,n){const i=new ui(t,e,n);return i.texture.mapping=nc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function co(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function bE(t,e,n){return new fi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:SE,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:oc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function TE(t,e,n){const i=new Float32Array(wr),r=new G(0,1,0);return new fi({name:"SphericalGaussianBlur",defines:{n:wr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:oc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function hm(){return new fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function mm(){return new fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function oc(){return`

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
	`}class Cx extends ui{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Sx(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Zs(5,5,5),o=new fi({name:"CubemapFromEquirect",uniforms:Vo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:Ci});o.uniforms.tEquirect.value=n;const s=new ki(r,o),a=n.minFilter;return n.minFilter===Ir&&(n.minFilter=Zt),new IS(1,10,this).update(e,s),n.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const o=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(n,i,r);e.setRenderTarget(o)}}function AE(t){let e=new WeakMap,n=new WeakMap,i=null;function r(p,x=!1){return p==null?null:x?s(p):o(p)}function o(p){if(p&&p.isTexture){const x=p.mapping;if(x===Fc||x===kc)if(e.has(p)){const _=e.get(p).texture;return a(_,p.mapping)}else{const _=p.image;if(_&&_.height>0){const y=new Cx(_.height);return y.fromEquirectangularTexture(t,p),e.set(p,y),p.addEventListener("dispose",c),a(y.texture,p.mapping)}else return null}}return p}function s(p){if(p&&p.isTexture){const x=p.mapping,_=x===Fc||x===kc,y=x===Hr||x===Bo;if(_||y){let g=n.get(p);const f=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==f)return i===null&&(i=new fm(t)),g=_?i.fromEquirectangular(p,g):i.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,n.set(p,g),g.texture;if(g!==void 0)return g.texture;{const v=p.image;return _&&v&&v.height>0||y&&v&&l(v)?(i===null&&(i=new fm(t)),g=_?i.fromEquirectangular(p):i.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,n.set(p,g),p.addEventListener("dispose",h),g.texture):null}}}return p}function a(p,x){return x===Fc?p.mapping=Hr:x===kc&&(p.mapping=Bo),p}function l(p){let x=0;const _=6;for(let y=0;y<_;y++)p[y]!==void 0&&x++;return x===_}function c(p){const x=p.target;x.removeEventListener("dispose",c);const _=e.get(x);_!==void 0&&(e.delete(x),_.dispose())}function h(p){const x=p.target;x.removeEventListener("dispose",h);const _=n.get(x);_!==void 0&&(n.delete(x),_.dispose())}function m(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:m}}function wE(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Kd("WebGLRenderer: "+i+" extension not supported."),r}}}function CE(t,e,n,i){const r={},o=new WeakMap;function s(m){const p=m.target;p.index!==null&&e.remove(p.index);for(const _ in p.attributes)e.remove(p.attributes[_]);p.removeEventListener("dispose",s),delete r[p.id];const x=o.get(p);x&&(e.remove(x),o.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function a(m,p){return r[p.id]===!0||(p.addEventListener("dispose",s),r[p.id]=!0,n.memory.geometries++),p}function l(m){const p=m.attributes;for(const x in p)e.update(p[x],t.ARRAY_BUFFER)}function c(m){const p=[],x=m.index,_=m.attributes.position;let y=0;if(_===void 0)return;if(x!==null){const v=x.array;y=x.version;for(let S=0,M=v.length;S<M;S+=3){const w=v[S+0],A=v[S+1],R=v[S+2];p.push(w,A,A,R,R,w)}}else{const v=_.array;y=_.version;for(let S=0,M=v.length/3-1;S<M;S+=3){const w=S+0,A=S+1,R=S+2;p.push(w,A,A,R,R,w)}}const g=new(_.count>=65535?gx:mx)(p,1);g.version=y;const f=o.get(m);f&&e.remove(f),o.set(m,g)}function h(m){const p=o.get(m);if(p){const x=m.index;x!==null&&p.version<x.version&&c(m)}else c(m);return o.get(m)}return{get:a,update:l,getWireframeAttribute:h}}function RE(t,e,n){let i;function r(m){i=m}let o,s;function a(m){o=m.type,s=m.bytesPerElement}function l(m,p){t.drawElements(i,p,o,m*s),n.update(p,i,1)}function c(m,p,x){x!==0&&(t.drawElementsInstanced(i,p,o,m*s,x),n.update(p,i,x))}function h(m,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,m,0,x);let y=0;for(let g=0;g<x;g++)y+=p[g];n.update(y,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function PE(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,s,a){switch(n.calls++,s){case t.TRIANGLES:n.triangles+=a*(o/3);break;case t.LINES:n.lines+=a*(o/2);break;case t.LINE_STRIP:n.lines+=a*(o-1);break;case t.LINE_LOOP:n.lines+=a*o;break;case t.POINTS:n.points+=a*o;break;default:Ke("WebGLInfo: Unknown draw mode:",s);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function IE(t,e,n){const i=new WeakMap,r=new It;function o(s,a,l){const c=s.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=h!==void 0?h.length:0;let p=i.get(a);if(p===void 0||p.count!==m){let D=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",D)};var x=D;p!==void 0&&p.texture.dispose();const _=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let M=0;_===!0&&(M=1),y===!0&&(M=2),g===!0&&(M=3);let w=a.attributes.position.count*M,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const R=new Float32Array(w*A*4*m),b=new fx(R,w,A,m);b.type=oi,b.needsUpdate=!0;const P=M*4;for(let I=0;I<m;I++){const B=f[I],Y=v[I],ee=S[I],U=w*A*4*I;for(let W=0;W<B.count;W++){const z=W*P;_===!0&&(r.fromBufferAttribute(B,W),R[U+z+0]=r.x,R[U+z+1]=r.y,R[U+z+2]=r.z,R[U+z+3]=0),y===!0&&(r.fromBufferAttribute(Y,W),R[U+z+4]=r.x,R[U+z+5]=r.y,R[U+z+6]=r.z,R[U+z+7]=0),g===!0&&(r.fromBufferAttribute(ee,W),R[U+z+8]=r.x,R[U+z+9]=r.y,R[U+z+10]=r.z,R[U+z+11]=ee.itemSize===4?r.w:1)}}p={count:m,texture:b,size:new ct(w,A)},i.set(a,p),a.addEventListener("dispose",D)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",s.morphTexture,n);else{let _=0;for(let g=0;g<c.length;g++)_+=c[g];const y=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(t,"morphTargetBaseInfluence",y),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",p.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",p.size)}return{update:o}}function DE(t,e,n,i,r){let o=new WeakMap;function s(c){const h=r.render.frame,m=c.geometry,p=e.get(c,m);if(o.get(p)!==h&&(e.update(p),o.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),o.get(c)!==h&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),o.set(c,h))),c.isSkinnedMesh){const x=c.skeleton;o.get(x)!==h&&(x.update(),o.set(x,h))}return p}function a(){o=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:s,dispose:a}}const LE={[K0]:"LINEAR_TONE_MAPPING",[Q0]:"REINHARD_TONE_MAPPING",[Z0]:"CINEON_TONE_MAPPING",[J0]:"ACES_FILMIC_TONE_MAPPING",[tx]:"AGX_TONE_MAPPING",[nx]:"NEUTRAL_TONE_MAPPING",[ex]:"CUSTOM_TONE_MAPPING"};function NE(t,e,n,i,r){const o=new ui(e,n,{type:t,depthBuffer:i,stencilBuffer:r,depthTexture:i?new Ho(e,n):void 0}),s=new ui(e,n,{type:Ui,depthBuffer:!1,stencilBuffer:!1}),a=new Kn;a.setAttribute("position",new Pi([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new Pi([0,2,0,0,2,0],2));const l=new CS({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new ki(a,l),h=new Tx(-1,1,1,-1,0,1);let m=null,p=null,x=!1,_,y=null,g=[],f=!1;this.setSize=function(v,S){o.setSize(v,S),s.setSize(v,S);for(let M=0;M<g.length;M++){const w=g[M];w.setSize&&w.setSize(v,S)}},this.setEffects=function(v){g=v,f=g.length>0&&g[0].isRenderPass===!0;const S=o.width,M=o.height;for(let w=0;w<g.length;w++){const A=g[w];A.setSize&&A.setSize(S,M)}},this.begin=function(v,S){if(x||v.toneMapping===ci&&g.length===0)return!1;if(y=S,S!==null){const M=S.width,w=S.height;(o.width!==M||o.height!==w)&&this.setSize(M,w)}return f===!1&&v.setRenderTarget(o),_=v.toneMapping,v.toneMapping=ci,!0},this.hasRenderPass=function(){return f},this.end=function(v,S){v.toneMapping=_,x=!0;let M=o,w=s;for(let A=0;A<g.length;A++){const R=g[A];if(R.enabled!==!1&&(R.render(v,w,M,S),R.needsSwap!==!1)){const b=M;M=w,w=b}}if(m!==v.outputColorSpace||p!==v.toneMapping){m=v.outputColorSpace,p=v.toneMapping,l.defines={},Xe.getTransfer(m)===it&&(l.defines.SRGB_TRANSFER="");const A=LE[p];A&&(l.defines[A]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=M.texture,v.setRenderTarget(y),v.render(c,h),y=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),s.dispose(),a.dispose(),l.dispose()}}const Rx=new on,Jd=new Ho(1,1),Px=new fx,Ix=new rS,Dx=new Sx,gm=[],xm=[],vm=new Float32Array(16),_m=new Float32Array(9),ym=new Float32Array(4);function $o(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let o=gm[r];if(o===void 0&&(o=new Float32Array(r),gm[r]=o),e!==0){i.toArray(o,0);for(let s=1,a=0;s!==e;++s)a+=n,t[s].toArray(o,a)}return o}function kt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Ot(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function sc(t,e){let n=xm[e];n===void 0&&(n=new Int32Array(e),xm[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function UE(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function FE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(kt(n,e))return;t.uniform2fv(this.addr,e),Ot(n,e)}}function kE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(kt(n,e))return;t.uniform3fv(this.addr,e),Ot(n,e)}}function OE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(kt(n,e))return;t.uniform4fv(this.addr,e),Ot(n,e)}}function zE(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(kt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ot(n,e)}else{if(kt(n,i))return;ym.set(i),t.uniformMatrix2fv(this.addr,!1,ym),Ot(n,i)}}function BE(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(kt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ot(n,e)}else{if(kt(n,i))return;_m.set(i),t.uniformMatrix3fv(this.addr,!1,_m),Ot(n,i)}}function HE(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(kt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ot(n,e)}else{if(kt(n,i))return;vm.set(i),t.uniformMatrix4fv(this.addr,!1,vm),Ot(n,i)}}function VE(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function GE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(kt(n,e))return;t.uniform2iv(this.addr,e),Ot(n,e)}}function jE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(kt(n,e))return;t.uniform3iv(this.addr,e),Ot(n,e)}}function WE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(kt(n,e))return;t.uniform4iv(this.addr,e),Ot(n,e)}}function qE(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function XE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(kt(n,e))return;t.uniform2uiv(this.addr,e),Ot(n,e)}}function $E(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(kt(n,e))return;t.uniform3uiv(this.addr,e),Ot(n,e)}}function YE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(kt(n,e))return;t.uniform4uiv(this.addr,e),Ot(n,e)}}function KE(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let o;this.type===t.SAMPLER_2D_SHADOW?(Jd.compareFunction=n.isReversedDepthBuffer()?ap:sp,o=Jd):o=Rx,n.setTexture2D(e||o,r)}function QE(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Ix,r)}function ZE(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||Dx,r)}function JE(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Px,r)}function eb(t){switch(t){case 5126:return UE;case 35664:return FE;case 35665:return kE;case 35666:return OE;case 35674:return zE;case 35675:return BE;case 35676:return HE;case 5124:case 35670:return VE;case 35667:case 35671:return GE;case 35668:case 35672:return jE;case 35669:case 35673:return WE;case 5125:return qE;case 36294:return XE;case 36295:return $E;case 36296:return YE;case 35678:case 36198:case 36298:case 36306:case 35682:return KE;case 35679:case 36299:case 36307:return QE;case 35680:case 36300:case 36308:case 36293:return ZE;case 36289:case 36303:case 36311:case 36292:return JE}}function tb(t,e){t.uniform1fv(this.addr,e)}function nb(t,e){const n=$o(e,this.size,2);t.uniform2fv(this.addr,n)}function ib(t,e){const n=$o(e,this.size,3);t.uniform3fv(this.addr,n)}function rb(t,e){const n=$o(e,this.size,4);t.uniform4fv(this.addr,n)}function ob(t,e){const n=$o(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function sb(t,e){const n=$o(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function ab(t,e){const n=$o(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function lb(t,e){t.uniform1iv(this.addr,e)}function cb(t,e){t.uniform2iv(this.addr,e)}function ub(t,e){t.uniform3iv(this.addr,e)}function db(t,e){t.uniform4iv(this.addr,e)}function fb(t,e){t.uniform1uiv(this.addr,e)}function pb(t,e){t.uniform2uiv(this.addr,e)}function hb(t,e){t.uniform3uiv(this.addr,e)}function mb(t,e){t.uniform4uiv(this.addr,e)}function gb(t,e,n){const i=this.cache,r=e.length,o=sc(n,r);kt(i,o)||(t.uniform1iv(this.addr,o),Ot(i,o));let s;this.type===t.SAMPLER_2D_SHADOW?s=Jd:s=Rx;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||s,o[a])}function xb(t,e,n){const i=this.cache,r=e.length,o=sc(n,r);kt(i,o)||(t.uniform1iv(this.addr,o),Ot(i,o));for(let s=0;s!==r;++s)n.setTexture3D(e[s]||Ix,o[s])}function vb(t,e,n){const i=this.cache,r=e.length,o=sc(n,r);kt(i,o)||(t.uniform1iv(this.addr,o),Ot(i,o));for(let s=0;s!==r;++s)n.setTextureCube(e[s]||Dx,o[s])}function _b(t,e,n){const i=this.cache,r=e.length,o=sc(n,r);kt(i,o)||(t.uniform1iv(this.addr,o),Ot(i,o));for(let s=0;s!==r;++s)n.setTexture2DArray(e[s]||Px,o[s])}function yb(t){switch(t){case 5126:return tb;case 35664:return nb;case 35665:return ib;case 35666:return rb;case 35674:return ob;case 35675:return sb;case 35676:return ab;case 5124:case 35670:return lb;case 35667:case 35671:return cb;case 35668:case 35672:return ub;case 35669:case 35673:return db;case 5125:return fb;case 36294:return pb;case 36295:return hb;case 36296:return mb;case 35678:case 36198:case 36298:case 36306:case 35682:return gb;case 35679:case 36299:case 36307:return xb;case 35680:case 36300:case 36308:case 36293:return vb;case 36289:case 36303:case 36311:case 36292:return _b}}class Sb{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=eb(n.type)}}class Mb{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=yb(n.type)}}class Eb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let o=0,s=r.length;o!==s;++o){const a=r[o];a.setValue(e,n[a.id],i)}}}const pu=/(\w+)(\])?(\[|\.)?/g;function Sm(t,e){t.seq.push(e),t.map[e.id]=e}function bb(t,e,n){const i=t.name,r=i.length;for(pu.lastIndex=0;;){const o=pu.exec(i),s=pu.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&s+2===r){Sm(n,c===void 0?new Sb(a,t,e):new Mb(a,t,e));break}else{let m=n.map[a];m===void 0&&(m=new Eb(a),Sm(n,m)),n=m}}}class ll{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const a=e.getActiveUniform(n,s),l=e.getUniformLocation(n,a.name);bb(a,l,this)}const r=[],o=[];for(const s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):o.push(s);r.length>0&&(this.seq=r.concat(o))}setValue(e,n,i,r){const o=this.map[n];o!==void 0&&o.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let o=0,s=n.length;o!==s;++o){const a=n[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,o=e.length;r!==o;++r){const s=e[r];s.id in n&&i.push(s)}return i}}function Mm(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const Tb=37297;let Ab=0;function wb(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),o=Math.min(e+6,n.length);for(let s=r;s<o;s++){const a=s+1;i.push(`${a===e?">":" "} ${a}: ${n[s]}`)}return i.join(`
`)}const Em=new Ue;function Cb(t){Xe._getMatrix(Em,Xe.workingColorSpace,t);const e=`mat3( ${Em.elements.map(n=>n.toFixed(4))} )`;switch(Xe.getTransfer(t)){case Fl:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function bm(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),o=(t.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const a=parseInt(s[1]);return n.toUpperCase()+`

`+o+`

`+wb(t.getShaderSource(e),a)}else return o}function Rb(t,e){const n=Cb(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}const Pb={[K0]:"Linear",[Q0]:"Reinhard",[Z0]:"Cineon",[J0]:"ACESFilmic",[tx]:"AgX",[nx]:"Neutral",[ex]:"Custom"};function Ib(t,e){const n=Pb[e];return n===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const ja=new G;function Db(){Xe.getLuminanceCoefficients(ja);const t=ja.x.toFixed(4),e=ja.y.toFixed(4),n=ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lb(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ms).join(`
`)}function Nb(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function Ub(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const o=t.getActiveAttrib(e,r),s=o.name;let a=1;o.type===t.FLOAT_MAT2&&(a=2),o.type===t.FLOAT_MAT3&&(a=3),o.type===t.FLOAT_MAT4&&(a=4),n[s]={type:o.type,location:t.getAttribLocation(e,s),locationSize:a}}return n}function ms(t){return t!==""}function Tm(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Am(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Fb=/^[ \t]*#include +<([\w\d./]+)>/gm;function ef(t){return t.replace(Fb,Ob)}const kb=new Map;function Ob(t,e){let n=He[e];if(n===void 0){const i=kb.get(e);if(i!==void 0)n=He[i],De('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ef(n)}const zb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wm(t){return t.replace(zb,Bb)}function Bb(t,e,n,i){let r="";for(let o=parseInt(e);o<parseInt(n);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function Cm(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const Hb={[il]:"SHADOWMAP_TYPE_PCF",[hs]:"SHADOWMAP_TYPE_VSM"};function Vb(t){return Hb[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Gb={[Hr]:"ENVMAP_TYPE_CUBE",[Bo]:"ENVMAP_TYPE_CUBE",[nc]:"ENVMAP_TYPE_CUBE_UV"};function jb(t){return t.envMap===!1?"ENVMAP_TYPE_CUBE":Gb[t.envMapMode]||"ENVMAP_TYPE_CUBE"}const Wb={[Bo]:"ENVMAP_MODE_REFRACTION"};function qb(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":Wb[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Xb={[Y0]:"ENVMAP_BLENDING_MULTIPLY",[ky]:"ENVMAP_BLENDING_MIX",[Oy]:"ENVMAP_BLENDING_ADD"};function $b(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":Xb[t.combine]||"ENVMAP_BLENDING_NONE"}function Yb(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function Kb(t,e,n,i){const r=t.getContext(),o=n.defines;let s=n.vertexShader,a=n.fragmentShader;const l=Vb(n),c=jb(n),h=qb(n),m=$b(n),p=Yb(n),x=Lb(n),_=Nb(o),y=r.createProgram();let g,f,v=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(ms).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(ms).join(`
`),f.length>0&&(f+=`
`)):(g=[Cm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ms).join(`
`),f=[Cm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+m:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ci?"#define TONE_MAPPING":"",n.toneMapping!==ci?He.tonemapping_pars_fragment:"",n.toneMapping!==ci?Ib("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,Rb("linearToOutputTexel",n.outputColorSpace),Db(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ms).join(`
`)),s=ef(s),s=Tm(s,n),s=Am(s,n),a=ef(a),a=Tm(a,n),a=Am(a,n),s=wm(s),a=wm(a),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",n.glslVersion===Bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const S=v+g+s,M=v+f+a,w=Mm(r,r.VERTEX_SHADER,S),A=Mm(r,r.FRAGMENT_SHADER,M);r.attachShader(y,w),r.attachShader(y,A),n.index0AttributeName!==void 0?r.bindAttribLocation(y,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function R(I){if(t.debug.checkShaderErrors){const B=r.getProgramInfoLog(y)||"",Y=r.getShaderInfoLog(w)||"",ee=r.getShaderInfoLog(A)||"",U=B.trim(),W=Y.trim(),z=ee.trim();let O=!0,$=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(O=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,y,w,A);else{const te=bm(r,w,"vertex"),se=bm(r,A,"fragment");Ke("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+U+`
`+te+`
`+se)}else U!==""?De("WebGLProgram: Program Info Log:",U):(W===""||z==="")&&($=!1);$&&(I.diagnostics={runnable:O,programLog:U,vertexShader:{log:W,prefix:g},fragmentShader:{log:z,prefix:f}})}r.deleteShader(w),r.deleteShader(A),b=new ll(r,y),P=Ub(r,y)}let b;this.getUniforms=function(){return b===void 0&&R(this),b};let P;this.getAttributes=function(){return P===void 0&&R(this),P};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(y,Tb)),D},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ab++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=w,this.fragmentShader=A,this}let Qb=0;class Zb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),o=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(o)===!1&&(s.add(o),o.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new Jb(e),n.set(e,i)),i}}class Jb{constructor(e){this.id=Qb++,this.code=e,this.usedTimes=0}}function eT(t){return t===Vr||t===Ll||t===Nl}function tT(t,e,n,i,r,o){const s=new px,a=new Zb,l=new Set,c=[],h=new Map,m=i.logarithmicDepthBuffer;let p=i.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return l.add(b),b===0?"uv":`uv${b}`}function y(b,P,D,I,B,Y){const ee=I.fog,U=B.geometry,W=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?I.environment:null,z=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,O=e.get(b.envMap||W,z),$=O&&O.mapping===nc?O.image.height:null,te=x[b.type];b.precision!==null&&(p=i.getMaxPrecision(b.precision),p!==b.precision&&De("WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const se=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,he=se!==void 0?se.length:0;let Fe=0;U.morphAttributes.position!==void 0&&(Fe=1),U.morphAttributes.normal!==void 0&&(Fe=2),U.morphAttributes.color!==void 0&&(Fe=3);let We,Ie,K,fe;if(te){const ke=ii[te];We=ke.vertexShader,Ie=ke.fragmentShader}else We=b.vertexShader,Ie=b.fragmentShader,a.update(b),K=a.getVertexShaderID(b),fe=a.getFragmentShaderID(b);const ae=t.getRenderTarget(),Re=t.state.buffers.depth.getReversed(),Le=B.isInstancedMesh===!0,Pe=B.isBatchedMesh===!0,nt=!!b.map,Be=!!b.matcap,tt=!!O,ut=!!b.aoMap,Ve=!!b.lightMap,Et=!!b.bumpMap,gt=!!b.normalMap,en=!!b.displacementMap,N=!!b.emissiveMap,At=!!b.metalnessMap,Ge=!!b.roughnessMap,st=b.anisotropy>0,me=b.clearcoat>0,pt=b.dispersion>0,C=b.iridescence>0,E=b.sheen>0,k=b.transmission>0,J=st&&!!b.anisotropyMap,ne=me&&!!b.clearcoatMap,X=me&&!!b.clearcoatNormalMap,ie=me&&!!b.clearcoatRoughnessMap,q=C&&!!b.iridescenceMap,Z=C&&!!b.iridescenceThicknessMap,xe=E&&!!b.sheenColorMap,Me=E&&!!b.sheenRoughnessMap,ue=!!b.specularMap,le=!!b.specularColorMap,Ne=!!b.specularIntensityMap,ze=k&&!!b.transmissionMap,Ze=k&&!!b.thicknessMap,L=!!b.gradientMap,ce=!!b.alphaMap,Q=b.alphaTest>0,ye=!!b.alphaHash,de=!!b.extensions;let re=ci;b.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(re=t.toneMapping);const Ae={shaderID:te,shaderType:b.type,shaderName:b.name,vertexShader:We,fragmentShader:Ie,defines:b.defines,customVertexShaderID:K,customFragmentShaderID:fe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Pe,batchingColor:Pe&&B._colorsTexture!==null,instancing:Le,instancingColor:Le&&B.instanceColor!==null,instancingMorph:Le&&B.morphTexture!==null,outputColorSpace:ae===null?t.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Xe.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:nt,matcap:Be,envMap:tt,envMapMode:tt&&O.mapping,envMapCubeUVHeight:$,aoMap:ut,lightMap:Ve,bumpMap:Et,normalMap:gt,displacementMap:en,emissiveMap:N,normalMapObjectSpace:gt&&b.normalMapType===Hy,normalMapTangentSpace:gt&&b.normalMapType===kh,packedNormalMap:gt&&b.normalMapType===kh&&eT(b.normalMap.format),metalnessMap:At,roughnessMap:Ge,anisotropy:st,anisotropyMap:J,clearcoat:me,clearcoatMap:ne,clearcoatNormalMap:X,clearcoatRoughnessMap:ie,dispersion:pt,iridescence:C,iridescenceMap:q,iridescenceThicknessMap:Z,sheen:E,sheenColorMap:xe,sheenRoughnessMap:Me,specularMap:ue,specularColorMap:le,specularIntensityMap:Ne,transmission:k,transmissionMap:ze,thicknessMap:Ze,gradientMap:L,opaque:b.transparent===!1&&b.blending===Po&&b.alphaToCoverage===!1,alphaMap:ce,alphaTest:Q,alphaHash:ye,combine:b.combine,mapUv:nt&&_(b.map.channel),aoMapUv:ut&&_(b.aoMap.channel),lightMapUv:Ve&&_(b.lightMap.channel),bumpMapUv:Et&&_(b.bumpMap.channel),normalMapUv:gt&&_(b.normalMap.channel),displacementMapUv:en&&_(b.displacementMap.channel),emissiveMapUv:N&&_(b.emissiveMap.channel),metalnessMapUv:At&&_(b.metalnessMap.channel),roughnessMapUv:Ge&&_(b.roughnessMap.channel),anisotropyMapUv:J&&_(b.anisotropyMap.channel),clearcoatMapUv:ne&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:X&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:q&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Me&&_(b.sheenRoughnessMap.channel),specularMapUv:ue&&_(b.specularMap.channel),specularColorMapUv:le&&_(b.specularColorMap.channel),specularIntensityMapUv:Ne&&_(b.specularIntensityMap.channel),transmissionMapUv:ze&&_(b.transmissionMap.channel),thicknessMapUv:Ze&&_(b.thicknessMap.channel),alphaMapUv:ce&&_(b.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(gt||st),vertexNormals:!!U.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!U.attributes.uv&&(nt||ce),fog:!!ee,useFog:b.fog===!0,fogExp2:!!ee&&ee.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||U.attributes.normal===void 0&&gt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Re,skinning:B.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Fe,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:Y.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:t.shadowMap.enabled&&D.length>0,shadowMapType:t.shadowMap.type,toneMapping:re,decodeVideoTexture:nt&&b.map.isVideoTexture===!0&&Xe.getTransfer(b.map.colorSpace)===it,decodeVideoTextureEmissive:N&&b.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(b.emissiveMap.colorSpace)===it,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Mi,flipSided:b.side===hn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:de&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&b.extensions.multiDraw===!0||Pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function g(b){const P=[];if(b.shaderID?P.push(b.shaderID):(P.push(b.customVertexShaderID),P.push(b.customFragmentShaderID)),b.defines!==void 0)for(const D in b.defines)P.push(D),P.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(f(P,b),v(P,b),P.push(t.outputColorSpace)),P.push(b.customProgramCacheKey),P.join()}function f(b,P){b.push(P.precision),b.push(P.outputColorSpace),b.push(P.envMapMode),b.push(P.envMapCubeUVHeight),b.push(P.mapUv),b.push(P.alphaMapUv),b.push(P.lightMapUv),b.push(P.aoMapUv),b.push(P.bumpMapUv),b.push(P.normalMapUv),b.push(P.displacementMapUv),b.push(P.emissiveMapUv),b.push(P.metalnessMapUv),b.push(P.roughnessMapUv),b.push(P.anisotropyMapUv),b.push(P.clearcoatMapUv),b.push(P.clearcoatNormalMapUv),b.push(P.clearcoatRoughnessMapUv),b.push(P.iridescenceMapUv),b.push(P.iridescenceThicknessMapUv),b.push(P.sheenColorMapUv),b.push(P.sheenRoughnessMapUv),b.push(P.specularMapUv),b.push(P.specularColorMapUv),b.push(P.specularIntensityMapUv),b.push(P.transmissionMapUv),b.push(P.thicknessMapUv),b.push(P.combine),b.push(P.fogExp2),b.push(P.sizeAttenuation),b.push(P.morphTargetsCount),b.push(P.morphAttributeCount),b.push(P.numDirLights),b.push(P.numPointLights),b.push(P.numSpotLights),b.push(P.numSpotLightMaps),b.push(P.numHemiLights),b.push(P.numRectAreaLights),b.push(P.numDirLightShadows),b.push(P.numPointLightShadows),b.push(P.numSpotLightShadows),b.push(P.numSpotLightShadowsWithMaps),b.push(P.numLightProbes),b.push(P.shadowMapType),b.push(P.toneMapping),b.push(P.numClippingPlanes),b.push(P.numClipIntersection),b.push(P.depthPacking)}function v(b,P){s.disableAll(),P.instancing&&s.enable(0),P.instancingColor&&s.enable(1),P.instancingMorph&&s.enable(2),P.matcap&&s.enable(3),P.envMap&&s.enable(4),P.normalMapObjectSpace&&s.enable(5),P.normalMapTangentSpace&&s.enable(6),P.clearcoat&&s.enable(7),P.iridescence&&s.enable(8),P.alphaTest&&s.enable(9),P.vertexColors&&s.enable(10),P.vertexAlphas&&s.enable(11),P.vertexUv1s&&s.enable(12),P.vertexUv2s&&s.enable(13),P.vertexUv3s&&s.enable(14),P.vertexTangents&&s.enable(15),P.anisotropy&&s.enable(16),P.alphaHash&&s.enable(17),P.batching&&s.enable(18),P.dispersion&&s.enable(19),P.batchingColor&&s.enable(20),P.gradientMap&&s.enable(21),P.packedNormalMap&&s.enable(22),P.vertexNormals&&s.enable(23),b.push(s.mask),s.disableAll(),P.fog&&s.enable(0),P.useFog&&s.enable(1),P.flatShading&&s.enable(2),P.logarithmicDepthBuffer&&s.enable(3),P.reversedDepthBuffer&&s.enable(4),P.skinning&&s.enable(5),P.morphTargets&&s.enable(6),P.morphNormals&&s.enable(7),P.morphColors&&s.enable(8),P.premultipliedAlpha&&s.enable(9),P.shadowMapEnabled&&s.enable(10),P.doubleSided&&s.enable(11),P.flipSided&&s.enable(12),P.useDepthPacking&&s.enable(13),P.dithering&&s.enable(14),P.transmission&&s.enable(15),P.sheen&&s.enable(16),P.opaque&&s.enable(17),P.pointsUvs&&s.enable(18),P.decodeVideoTexture&&s.enable(19),P.decodeVideoTextureEmissive&&s.enable(20),P.alphaToCoverage&&s.enable(21),P.numLightProbeGrids>0&&s.enable(22),b.push(s.mask)}function S(b){const P=x[b.type];let D;if(P){const I=ii[P];D=TS.clone(I.uniforms)}else D=b.uniforms;return D}function M(b,P){let D=h.get(P);return D!==void 0?++D.usedTimes:(D=new Kb(t,P,b,r),c.push(D),h.set(P,D)),D}function w(b){if(--b.usedTimes===0){const P=c.indexOf(b);c[P]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function A(b){a.remove(b)}function R(){a.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:S,acquireProgram:M,releaseProgram:w,releaseShaderCache:A,programs:c,dispose:R}}function nT(){let t=new WeakMap;function e(s){return t.has(s)}function n(s){let a=t.get(s);return a===void 0&&(a={},t.set(s,a)),a}function i(s){t.delete(s)}function r(s,a,l){t.get(s)[a]=l}function o(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:o}}function iT(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Rm(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Pm(){const t=[];let e=0;const n=[],i=[],r=[];function o(){e=0,n.length=0,i.length=0,r.length=0}function s(p){let x=0;return p.isInstancedMesh&&(x+=2),p.isSkinnedMesh&&(x+=1),x}function a(p,x,_,y,g,f){let v=t[e];return v===void 0?(v={id:p.id,object:p,geometry:x,material:_,materialVariant:s(p),groupOrder:y,renderOrder:p.renderOrder,z:g,group:f},t[e]=v):(v.id=p.id,v.object=p,v.geometry=x,v.material=_,v.materialVariant=s(p),v.groupOrder=y,v.renderOrder=p.renderOrder,v.z=g,v.group=f),e++,v}function l(p,x,_,y,g,f){const v=a(p,x,_,y,g,f);_.transmission>0?i.push(v):_.transparent===!0?r.push(v):n.push(v)}function c(p,x,_,y,g,f){const v=a(p,x,_,y,g,f);_.transmission>0?i.unshift(v):_.transparent===!0?r.unshift(v):n.unshift(v)}function h(p,x){n.length>1&&n.sort(p||iT),i.length>1&&i.sort(x||Rm),r.length>1&&r.sort(x||Rm)}function m(){for(let p=e,x=t.length;p<x;p++){const _=t[p];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:r,init:o,push:l,unshift:c,finish:m,sort:h}}function rT(){let t=new WeakMap;function e(i,r){const o=t.get(i);let s;return o===void 0?(s=new Pm,t.set(i,[s])):r>=o.length?(s=new Pm,o.push(s)):s=o[r],s}function n(){t=new WeakMap}return{get:e,dispose:n}}function oT(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new G,color:new Je};break;case"SpotLight":n={position:new G,direction:new G,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new G,color:new Je,distance:0,decay:0};break;case"HemisphereLight":n={direction:new G,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":n={color:new Je,position:new G,halfWidth:new G,halfHeight:new G};break}return t[e.id]=n,n}}}function sT(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let aT=0;function lT(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function cT(t){const e=new oT,n=sT(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);const r=new G,o=new Nt,s=new Nt;function a(c){let h=0,m=0,p=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let x=0,_=0,y=0,g=0,f=0,v=0,S=0,M=0,w=0,A=0,R=0;c.sort(lT);for(let P=0,D=c.length;P<D;P++){const I=c[P],B=I.color,Y=I.intensity,ee=I.distance;let U=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Vr?U=I.shadow.map.texture:U=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=B.r*Y,m+=B.g*Y,p+=B.b*Y;else if(I.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(I.sh.coefficients[W],Y);R++}else if(I.isDirectionalLight){const W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const z=I.shadow,O=n.get(I);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,i.directionalShadow[x]=O,i.directionalShadowMap[x]=U,i.directionalShadowMatrix[x]=I.shadow.matrix,v++}i.directional[x]=W,x++}else if(I.isSpotLight){const W=e.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(B).multiplyScalar(Y),W.distance=ee,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,i.spot[y]=W;const z=I.shadow;if(I.map&&(i.spotLightMap[w]=I.map,w++,z.updateMatrices(I),I.castShadow&&A++),i.spotLightMatrix[y]=z.matrix,I.castShadow){const O=n.get(I);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,i.spotShadow[y]=O,i.spotShadowMap[y]=U,M++}y++}else if(I.isRectAreaLight){const W=e.get(I);W.color.copy(B).multiplyScalar(Y),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),i.rectArea[g]=W,g++}else if(I.isPointLight){const W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){const z=I.shadow,O=n.get(I);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,O.shadowCameraNear=z.camera.near,O.shadowCameraFar=z.camera.far,i.pointShadow[_]=O,i.pointShadowMap[_]=U,i.pointShadowMatrix[_]=I.shadow.matrix,S++}i.point[_]=W,_++}else if(I.isHemisphereLight){const W=e.get(I);W.skyColor.copy(I.color).multiplyScalar(Y),W.groundColor.copy(I.groundColor).multiplyScalar(Y),i.hemi[f]=W,f++}}g>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=m,i.ambient[2]=p;const b=i.hash;(b.directionalLength!==x||b.pointLength!==_||b.spotLength!==y||b.rectAreaLength!==g||b.hemiLength!==f||b.numDirectionalShadows!==v||b.numPointShadows!==S||b.numSpotShadows!==M||b.numSpotMaps!==w||b.numLightProbes!==R)&&(i.directional.length=x,i.spot.length=y,i.rectArea.length=g,i.point.length=_,i.hemi.length=f,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=M+w-A,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,b.directionalLength=x,b.pointLength=_,b.spotLength=y,b.rectAreaLength=g,b.hemiLength=f,b.numDirectionalShadows=v,b.numPointShadows=S,b.numSpotShadows=M,b.numSpotMaps=w,b.numLightProbes=R,i.version=aT++)}function l(c,h){let m=0,p=0,x=0,_=0,y=0;const g=h.matrixWorldInverse;for(let f=0,v=c.length;f<v;f++){const S=c[f];if(S.isDirectionalLight){const M=i.directional[m];M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(g),m++}else if(S.isSpotLight){const M=i.spot[x];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(g),x++}else if(S.isRectAreaLight){const M=i.rectArea[_];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),s.identity(),o.copy(S.matrixWorld),o.premultiply(g),s.extractRotation(o),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(s),M.halfHeight.applyMatrix4(s),_++}else if(S.isPointLight){const M=i.point[p];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),p++}else if(S.isHemisphereLight){const M=i.hemi[y];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(g),y++}}}return{setup:a,setupView:l,state:i}}function Im(t){const e=new cT(t),n=[],i=[],r=[];function o(p){m.camera=p,n.length=0,i.length=0,r.length=0}function s(p){n.push(p)}function a(p){i.push(p)}function l(p){r.push(p)}function c(){e.setup(n)}function h(p){e.setupView(n,p)}const m={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:m,setupLights:c,setupLightsView:h,pushLight:s,pushShadow:a,pushLightProbeGrid:l}}function uT(t){let e=new WeakMap;function n(r,o=0){const s=e.get(r);let a;return s===void 0?(a=new Im(t),e.set(r,[a])):o>=s.length?(a=new Im(t),s.push(a)):a=s[o],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const dT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fT=`uniform sampler2D shadow_pass;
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
}`,pT=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],hT=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Dm=new Nt,cs=new G,hu=new G;function mT(t,e,n){let i=new _x;const r=new ct,o=new ct,s=new It,a=new RS,l=new PS,c={},h=n.maxTextureSize,m={[pr]:hn,[hn]:pr,[Mi]:Mi},p=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:dT,fragmentShader:fT}),x=p.clone();x.defines.HORIZONTAL_PASS=1;const _=new Kn;_.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new ki(_,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=il;let f=this.type;this.render=function(A,R,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===vy&&(De("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=il);const P=t.getRenderTarget(),D=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),B=t.state;B.setBlending(Ci),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const Y=f!==this.type;Y&&R.traverse(function(ee){ee.material&&(Array.isArray(ee.material)?ee.material.forEach(U=>U.needsUpdate=!0):ee.material.needsUpdate=!0)});for(let ee=0,U=A.length;ee<U;ee++){const W=A[ee],z=W.shadow;if(z===void 0){De("WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const O=z.getFrameExtents();r.multiply(O),o.copy(z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(o.x=Math.floor(h/O.x),r.x=o.x*O.x,z.mapSize.x=o.x),r.y>h&&(o.y=Math.floor(h/O.y),r.y=o.y*O.y,z.mapSize.y=o.y));const $=t.state.buffers.depth.getReversed();if(z.camera._reversedDepth=$,z.map===null||Y===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===hs){if(W.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ui(r.x,r.y,{format:Vr,type:Ui,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),z.map.texture.name=W.name+".shadowMap",z.map.depthTexture=new Ho(r.x,r.y,oi),z.map.depthTexture.name=W.name+".shadowMapDepth",z.map.depthTexture.format=Fi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Gt,z.map.depthTexture.magFilter=Gt}else W.isPointLight?(z.map=new Cx(r.x),z.map.depthTexture=new ES(r.x,di)):(z.map=new ui(r.x,r.y),z.map.depthTexture=new Ho(r.x,r.y,di)),z.map.depthTexture.name=W.name+".shadowMap",z.map.depthTexture.format=Fi,this.type===il?(z.map.depthTexture.compareFunction=$?ap:sp,z.map.depthTexture.minFilter=Zt,z.map.depthTexture.magFilter=Zt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Gt,z.map.depthTexture.magFilter=Gt);z.camera.updateProjectionMatrix()}const te=z.map.isWebGLCubeRenderTarget?6:1;for(let se=0;se<te;se++){if(z.map.isWebGLCubeRenderTarget)t.setRenderTarget(z.map,se),t.clear();else{se===0&&(t.setRenderTarget(z.map),t.clear());const he=z.getViewport(se);s.set(o.x*he.x,o.y*he.y,o.x*he.z,o.y*he.w),B.viewport(s)}if(W.isPointLight){const he=z.camera,Fe=z.matrix,We=W.distance||he.far;We!==he.far&&(he.far=We,he.updateProjectionMatrix()),cs.setFromMatrixPosition(W.matrixWorld),he.position.copy(cs),hu.copy(he.position),hu.add(pT[se]),he.up.copy(hT[se]),he.lookAt(hu),he.updateMatrixWorld(),Fe.makeTranslation(-cs.x,-cs.y,-cs.z),Dm.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Dm,he.coordinateSystem,he.reversedDepth)}else z.updateMatrices(W);i=z.getFrustum(),M(R,b,z.camera,W,this.type)}z.isPointLightShadow!==!0&&this.type===hs&&v(z,b),z.needsUpdate=!1}f=this.type,g.needsUpdate=!1,t.setRenderTarget(P,D,I)};function v(A,R){const b=e.update(y);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,x.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ui(r.x,r.y,{format:Vr,type:Ui})),p.uniforms.shadow_pass.value=A.map.depthTexture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(R,null,b,p,y,null),x.uniforms.shadow_pass.value=A.mapPass.texture,x.uniforms.resolution.value=A.mapSize,x.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(R,null,b,x,y,null)}function S(A,R,b,P){let D=null;const I=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)D=I;else if(D=b.isPointLight===!0?l:a,t.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const B=D.uuid,Y=R.uuid;let ee=c[B];ee===void 0&&(ee={},c[B]=ee);let U=ee[Y];U===void 0&&(U=D.clone(),ee[Y]=U,R.addEventListener("dispose",w)),D=U}if(D.visible=R.visible,D.wireframe=R.wireframe,P===hs?D.side=R.shadowSide!==null?R.shadowSide:R.side:D.side=R.shadowSide!==null?R.shadowSide:m[R.side],D.alphaMap=R.alphaMap,D.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,D.map=R.map,D.clipShadows=R.clipShadows,D.clippingPlanes=R.clippingPlanes,D.clipIntersection=R.clipIntersection,D.displacementMap=R.displacementMap,D.displacementScale=R.displacementScale,D.displacementBias=R.displacementBias,D.wireframeLinewidth=R.wireframeLinewidth,D.linewidth=R.linewidth,b.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const B=t.properties.get(D);B.light=b}return D}function M(A,R,b,P,D){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&D===hs)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);const Y=e.update(A),ee=A.material;if(Array.isArray(ee)){const U=Y.groups;for(let W=0,z=U.length;W<z;W++){const O=U[W],$=ee[O.materialIndex];if($&&$.visible){const te=S(A,$,P,D);A.onBeforeShadow(t,A,R,b,Y,te,O),t.renderBufferDirect(b,null,Y,te,A,O),A.onAfterShadow(t,A,R,b,Y,te,O)}}}else if(ee.visible){const U=S(A,ee,P,D);A.onBeforeShadow(t,A,R,b,Y,U,null),t.renderBufferDirect(b,null,Y,U,A,null),A.onAfterShadow(t,A,R,b,Y,U,null)}}const B=A.children;for(let Y=0,ee=B.length;Y<ee;Y++)M(B[Y],R,b,P,D)}function w(A){A.target.removeEventListener("dispose",w);for(const b in c){const P=c[b],D=A.target.uuid;D in P&&(P[D].dispose(),delete P[D])}}}function gT(t,e){function n(){let L=!1;const ce=new It;let Q=null;const ye=new It(0,0,0,0);return{setMask:function(de){Q!==de&&!L&&(t.colorMask(de,de,de,de),Q=de)},setLocked:function(de){L=de},setClear:function(de,re,Ae,ke,wt){wt===!0&&(de*=ke,re*=ke,Ae*=ke),ce.set(de,re,Ae,ke),ye.equals(ce)===!1&&(t.clearColor(de,re,Ae,ke),ye.copy(ce))},reset:function(){L=!1,Q=null,ye.set(-1,0,0,0)}}}function i(){let L=!1,ce=!1,Q=null,ye=null,de=null;return{setReversed:function(re){if(ce!==re){const Ae=e.get("EXT_clip_control");re?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),ce=re;const ke=de;de=null,this.setClear(ke)}},getReversed:function(){return ce},setTest:function(re){re?ae(t.DEPTH_TEST):Re(t.DEPTH_TEST)},setMask:function(re){Q!==re&&!L&&(t.depthMask(re),Q=re)},setFunc:function(re){if(ce&&(re=Qy[re]),ye!==re){switch(re){case dd:t.depthFunc(t.NEVER);break;case fd:t.depthFunc(t.ALWAYS);break;case pd:t.depthFunc(t.LESS);break;case zo:t.depthFunc(t.LEQUAL);break;case hd:t.depthFunc(t.EQUAL);break;case md:t.depthFunc(t.GEQUAL);break;case gd:t.depthFunc(t.GREATER);break;case xd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ye=re}},setLocked:function(re){L=re},setClear:function(re){de!==re&&(de=re,ce&&(re=1-re),t.clearDepth(re))},reset:function(){L=!1,Q=null,ye=null,de=null,ce=!1}}}function r(){let L=!1,ce=null,Q=null,ye=null,de=null,re=null,Ae=null,ke=null,wt=null;return{setTest:function(at){L||(at?ae(t.STENCIL_TEST):Re(t.STENCIL_TEST))},setMask:function(at){ce!==at&&!L&&(t.stencilMask(at),ce=at)},setFunc:function(at,hi,Qn){(Q!==at||ye!==hi||de!==Qn)&&(t.stencilFunc(at,hi,Qn),Q=at,ye=hi,de=Qn)},setOp:function(at,hi,Qn){(re!==at||Ae!==hi||ke!==Qn)&&(t.stencilOp(at,hi,Qn),re=at,Ae=hi,ke=Qn)},setLocked:function(at){L=at},setClear:function(at){wt!==at&&(t.clearStencil(at),wt=at)},reset:function(){L=!1,ce=null,Q=null,ye=null,de=null,re=null,Ae=null,ke=null,wt=null}}}const o=new n,s=new i,a=new r,l=new WeakMap,c=new WeakMap;let h={},m={},p={},x=new WeakMap,_=[],y=null,g=!1,f=null,v=null,S=null,M=null,w=null,A=null,R=null,b=new Je(0,0,0),P=0,D=!1,I=null,B=null,Y=null,ee=null,U=null;const W=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,O=0;const $=t.getParameter(t.VERSION);$.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec($)[1]),z=O>=1):$.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),z=O>=2);let te=null,se={};const he=t.getParameter(t.SCISSOR_BOX),Fe=t.getParameter(t.VIEWPORT),We=new It().fromArray(he),Ie=new It().fromArray(Fe);function K(L,ce,Q,ye){const de=new Uint8Array(4),re=t.createTexture();t.bindTexture(L,re),t.texParameteri(L,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(L,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ae=0;Ae<Q;Ae++)L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY?t.texImage3D(ce,0,t.RGBA,1,1,ye,0,t.RGBA,t.UNSIGNED_BYTE,de):t.texImage2D(ce+Ae,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,de);return re}const fe={};fe[t.TEXTURE_2D]=K(t.TEXTURE_2D,t.TEXTURE_2D,1),fe[t.TEXTURE_CUBE_MAP]=K(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[t.TEXTURE_2D_ARRAY]=K(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),fe[t.TEXTURE_3D]=K(t.TEXTURE_3D,t.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),a.setClear(0),ae(t.DEPTH_TEST),s.setFunc(zo),Et(!1),gt(Lh),ae(t.CULL_FACE),ut(Ci);function ae(L){h[L]!==!0&&(t.enable(L),h[L]=!0)}function Re(L){h[L]!==!1&&(t.disable(L),h[L]=!1)}function Le(L,ce){return p[L]!==ce?(t.bindFramebuffer(L,ce),p[L]=ce,L===t.DRAW_FRAMEBUFFER&&(p[t.FRAMEBUFFER]=ce),L===t.FRAMEBUFFER&&(p[t.DRAW_FRAMEBUFFER]=ce),!0):!1}function Pe(L,ce){let Q=_,ye=!1;if(L){Q=x.get(ce),Q===void 0&&(Q=[],x.set(ce,Q));const de=L.textures;if(Q.length!==de.length||Q[0]!==t.COLOR_ATTACHMENT0){for(let re=0,Ae=de.length;re<Ae;re++)Q[re]=t.COLOR_ATTACHMENT0+re;Q.length=de.length,ye=!0}}else Q[0]!==t.BACK&&(Q[0]=t.BACK,ye=!0);ye&&t.drawBuffers(Q)}function nt(L){return y!==L?(t.useProgram(L),y=L,!0):!1}const Be={[Ar]:t.FUNC_ADD,[yy]:t.FUNC_SUBTRACT,[Sy]:t.FUNC_REVERSE_SUBTRACT};Be[My]=t.MIN,Be[Ey]=t.MAX;const tt={[by]:t.ZERO,[Ty]:t.ONE,[Ay]:t.SRC_COLOR,[cd]:t.SRC_ALPHA,[Dy]:t.SRC_ALPHA_SATURATE,[Py]:t.DST_COLOR,[Cy]:t.DST_ALPHA,[wy]:t.ONE_MINUS_SRC_COLOR,[ud]:t.ONE_MINUS_SRC_ALPHA,[Iy]:t.ONE_MINUS_DST_COLOR,[Ry]:t.ONE_MINUS_DST_ALPHA,[Ly]:t.CONSTANT_COLOR,[Ny]:t.ONE_MINUS_CONSTANT_COLOR,[Uy]:t.CONSTANT_ALPHA,[Fy]:t.ONE_MINUS_CONSTANT_ALPHA};function ut(L,ce,Q,ye,de,re,Ae,ke,wt,at){if(L===Ci){g===!0&&(Re(t.BLEND),g=!1);return}if(g===!1&&(ae(t.BLEND),g=!0),L!==_y){if(L!==f||at!==D){if((v!==Ar||w!==Ar)&&(t.blendEquation(t.FUNC_ADD),v=Ar,w=Ar),at)switch(L){case Po:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Nh:t.blendFunc(t.ONE,t.ONE);break;case Uh:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Fh:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Ke("WebGLState: Invalid blending: ",L);break}else switch(L){case Po:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Nh:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Uh:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fh:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",L);break}S=null,M=null,A=null,R=null,b.set(0,0,0),P=0,f=L,D=at}return}de=de||ce,re=re||Q,Ae=Ae||ye,(ce!==v||de!==w)&&(t.blendEquationSeparate(Be[ce],Be[de]),v=ce,w=de),(Q!==S||ye!==M||re!==A||Ae!==R)&&(t.blendFuncSeparate(tt[Q],tt[ye],tt[re],tt[Ae]),S=Q,M=ye,A=re,R=Ae),(ke.equals(b)===!1||wt!==P)&&(t.blendColor(ke.r,ke.g,ke.b,wt),b.copy(ke),P=wt),f=L,D=!1}function Ve(L,ce){L.side===Mi?Re(t.CULL_FACE):ae(t.CULL_FACE);let Q=L.side===hn;ce&&(Q=!Q),Et(Q),L.blending===Po&&L.transparent===!1?ut(Ci):ut(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),s.setFunc(L.depthFunc),s.setTest(L.depthTest),s.setMask(L.depthWrite),o.setMask(L.colorWrite);const ye=L.stencilWrite;a.setTest(ye),ye&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),N(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ae(t.SAMPLE_ALPHA_TO_COVERAGE):Re(t.SAMPLE_ALPHA_TO_COVERAGE)}function Et(L){I!==L&&(L?t.frontFace(t.CW):t.frontFace(t.CCW),I=L)}function gt(L){L!==gy?(ae(t.CULL_FACE),L!==B&&(L===Lh?t.cullFace(t.BACK):L===xy?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Re(t.CULL_FACE),B=L}function en(L){L!==Y&&(z&&t.lineWidth(L),Y=L)}function N(L,ce,Q){L?(ae(t.POLYGON_OFFSET_FILL),(ee!==ce||U!==Q)&&(ee=ce,U=Q,s.getReversed()&&(ce=-ce),t.polygonOffset(ce,Q))):Re(t.POLYGON_OFFSET_FILL)}function At(L){L?ae(t.SCISSOR_TEST):Re(t.SCISSOR_TEST)}function Ge(L){L===void 0&&(L=t.TEXTURE0+W-1),te!==L&&(t.activeTexture(L),te=L)}function st(L,ce,Q){Q===void 0&&(te===null?Q=t.TEXTURE0+W-1:Q=te);let ye=se[Q];ye===void 0&&(ye={type:void 0,texture:void 0},se[Q]=ye),(ye.type!==L||ye.texture!==ce)&&(te!==Q&&(t.activeTexture(Q),te=Q),t.bindTexture(L,ce||fe[L]),ye.type=L,ye.texture=ce)}function me(){const L=se[te];L!==void 0&&L.type!==void 0&&(t.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function pt(){try{t.compressedTexImage2D(...arguments)}catch(L){Ke("WebGLState:",L)}}function C(){try{t.compressedTexImage3D(...arguments)}catch(L){Ke("WebGLState:",L)}}function E(){try{t.texSubImage2D(...arguments)}catch(L){Ke("WebGLState:",L)}}function k(){try{t.texSubImage3D(...arguments)}catch(L){Ke("WebGLState:",L)}}function J(){try{t.compressedTexSubImage2D(...arguments)}catch(L){Ke("WebGLState:",L)}}function ne(){try{t.compressedTexSubImage3D(...arguments)}catch(L){Ke("WebGLState:",L)}}function X(){try{t.texStorage2D(...arguments)}catch(L){Ke("WebGLState:",L)}}function ie(){try{t.texStorage3D(...arguments)}catch(L){Ke("WebGLState:",L)}}function q(){try{t.texImage2D(...arguments)}catch(L){Ke("WebGLState:",L)}}function Z(){try{t.texImage3D(...arguments)}catch(L){Ke("WebGLState:",L)}}function xe(L){return m[L]!==void 0?m[L]:t.getParameter(L)}function Me(L,ce){m[L]!==ce&&(t.pixelStorei(L,ce),m[L]=ce)}function ue(L){We.equals(L)===!1&&(t.scissor(L.x,L.y,L.z,L.w),We.copy(L))}function le(L){Ie.equals(L)===!1&&(t.viewport(L.x,L.y,L.z,L.w),Ie.copy(L))}function Ne(L,ce){let Q=c.get(ce);Q===void 0&&(Q=new WeakMap,c.set(ce,Q));let ye=Q.get(L);ye===void 0&&(ye=t.getUniformBlockIndex(ce,L.name),Q.set(L,ye))}function ze(L,ce){const ye=c.get(ce).get(L);l.get(ce)!==ye&&(t.uniformBlockBinding(ce,ye,L.__bindingPointIndex),l.set(ce,ye))}function Ze(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),s.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},m={},te=null,se={},p={},x=new WeakMap,_=[],y=null,g=!1,f=null,v=null,S=null,M=null,w=null,A=null,R=null,b=new Je(0,0,0),P=0,D=!1,I=null,B=null,Y=null,ee=null,U=null,We.set(0,0,t.canvas.width,t.canvas.height),Ie.set(0,0,t.canvas.width,t.canvas.height),o.reset(),s.reset(),a.reset()}return{buffers:{color:o,depth:s,stencil:a},enable:ae,disable:Re,bindFramebuffer:Le,drawBuffers:Pe,useProgram:nt,setBlending:ut,setMaterial:Ve,setFlipSided:Et,setCullFace:gt,setLineWidth:en,setPolygonOffset:N,setScissorTest:At,activeTexture:Ge,bindTexture:st,unbindTexture:me,compressedTexImage2D:pt,compressedTexImage3D:C,texImage2D:q,texImage3D:Z,pixelStorei:Me,getParameter:xe,updateUBOMapping:Ne,uniformBlockBinding:ze,texStorage2D:X,texStorage3D:ie,texSubImage2D:E,texSubImage3D:k,compressedTexSubImage2D:J,compressedTexSubImage3D:ne,scissor:ue,viewport:le,reset:Ze}}function xT(t,e,n,i,r,o,s){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,m=new Set;let p;const x=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(C,E){return _?new OffscreenCanvas(C,E):Ol("canvas")}function g(C,E,k){let J=1;const ne=pt(C);if((ne.width>k||ne.height>k)&&(J=k/Math.max(ne.width,ne.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const X=Math.floor(J*ne.width),ie=Math.floor(J*ne.height);p===void 0&&(p=y(X,ie));const q=E?y(X,ie):p;return q.width=X,q.height=ie,q.getContext("2d").drawImage(C,0,0,X,ie),De("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+X+"x"+ie+")."),q}else return"data"in C&&De("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),C;return C}function f(C){return C.generateMipmaps}function v(C){t.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?t.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function M(C,E,k,J,ne,X=!1){if(C!==null){if(t[C]!==void 0)return t[C];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ie;J&&(ie=e.get("EXT_texture_norm16"),ie||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=E;if(E===t.RED&&(k===t.FLOAT&&(q=t.R32F),k===t.HALF_FLOAT&&(q=t.R16F),k===t.UNSIGNED_BYTE&&(q=t.R8),k===t.UNSIGNED_SHORT&&ie&&(q=ie.R16_EXT),k===t.SHORT&&ie&&(q=ie.R16_SNORM_EXT)),E===t.RED_INTEGER&&(k===t.UNSIGNED_BYTE&&(q=t.R8UI),k===t.UNSIGNED_SHORT&&(q=t.R16UI),k===t.UNSIGNED_INT&&(q=t.R32UI),k===t.BYTE&&(q=t.R8I),k===t.SHORT&&(q=t.R16I),k===t.INT&&(q=t.R32I)),E===t.RG&&(k===t.FLOAT&&(q=t.RG32F),k===t.HALF_FLOAT&&(q=t.RG16F),k===t.UNSIGNED_BYTE&&(q=t.RG8),k===t.UNSIGNED_SHORT&&ie&&(q=ie.RG16_EXT),k===t.SHORT&&ie&&(q=ie.RG16_SNORM_EXT)),E===t.RG_INTEGER&&(k===t.UNSIGNED_BYTE&&(q=t.RG8UI),k===t.UNSIGNED_SHORT&&(q=t.RG16UI),k===t.UNSIGNED_INT&&(q=t.RG32UI),k===t.BYTE&&(q=t.RG8I),k===t.SHORT&&(q=t.RG16I),k===t.INT&&(q=t.RG32I)),E===t.RGB_INTEGER&&(k===t.UNSIGNED_BYTE&&(q=t.RGB8UI),k===t.UNSIGNED_SHORT&&(q=t.RGB16UI),k===t.UNSIGNED_INT&&(q=t.RGB32UI),k===t.BYTE&&(q=t.RGB8I),k===t.SHORT&&(q=t.RGB16I),k===t.INT&&(q=t.RGB32I)),E===t.RGBA_INTEGER&&(k===t.UNSIGNED_BYTE&&(q=t.RGBA8UI),k===t.UNSIGNED_SHORT&&(q=t.RGBA16UI),k===t.UNSIGNED_INT&&(q=t.RGBA32UI),k===t.BYTE&&(q=t.RGBA8I),k===t.SHORT&&(q=t.RGBA16I),k===t.INT&&(q=t.RGBA32I)),E===t.RGB&&(k===t.UNSIGNED_SHORT&&ie&&(q=ie.RGB16_EXT),k===t.SHORT&&ie&&(q=ie.RGB16_SNORM_EXT),k===t.UNSIGNED_INT_5_9_9_9_REV&&(q=t.RGB9_E5),k===t.UNSIGNED_INT_10F_11F_11F_REV&&(q=t.R11F_G11F_B10F)),E===t.RGBA){const Z=X?Fl:Xe.getTransfer(ne);k===t.FLOAT&&(q=t.RGBA32F),k===t.HALF_FLOAT&&(q=t.RGBA16F),k===t.UNSIGNED_BYTE&&(q=Z===it?t.SRGB8_ALPHA8:t.RGBA8),k===t.UNSIGNED_SHORT&&ie&&(q=ie.RGBA16_EXT),k===t.SHORT&&ie&&(q=ie.RGBA16_SNORM_EXT),k===t.UNSIGNED_SHORT_4_4_4_4&&(q=t.RGBA4),k===t.UNSIGNED_SHORT_5_5_5_1&&(q=t.RGB5_A1)}return(q===t.R16F||q===t.R32F||q===t.RG16F||q===t.RG32F||q===t.RGBA16F||q===t.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function w(C,E){let k;return C?E===null||E===di||E===Gs?k=t.DEPTH24_STENCIL8:E===oi?k=t.DEPTH32F_STENCIL8:E===Vs&&(k=t.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===di||E===Gs?k=t.DEPTH_COMPONENT24:E===oi?k=t.DEPTH_COMPONENT32F:E===Vs&&(k=t.DEPTH_COMPONENT16),k}function A(C,E){return f(C)===!0||C.isFramebufferTexture&&C.minFilter!==Gt&&C.minFilter!==Zt?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function R(C){const E=C.target;E.removeEventListener("dispose",R),P(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&m.delete(E)}function b(C){const E=C.target;E.removeEventListener("dispose",b),I(E)}function P(C){const E=i.get(C);if(E.__webglInit===void 0)return;const k=C.source,J=x.get(k);if(J){const ne=J[E.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&D(C),Object.keys(J).length===0&&x.delete(k)}i.remove(C)}function D(C){const E=i.get(C);t.deleteTexture(E.__webglTexture);const k=C.source,J=x.get(k);delete J[E.__cacheKey],s.memory.textures--}function I(C){const E=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(E.__webglFramebuffer[J]))for(let ne=0;ne<E.__webglFramebuffer[J].length;ne++)t.deleteFramebuffer(E.__webglFramebuffer[J][ne]);else t.deleteFramebuffer(E.__webglFramebuffer[J]);E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer[J])}else{if(Array.isArray(E.__webglFramebuffer))for(let J=0;J<E.__webglFramebuffer.length;J++)t.deleteFramebuffer(E.__webglFramebuffer[J]);else t.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&t.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let J=0;J<E.__webglColorRenderbuffer.length;J++)E.__webglColorRenderbuffer[J]&&t.deleteRenderbuffer(E.__webglColorRenderbuffer[J]);E.__webglDepthRenderbuffer&&t.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const k=C.textures;for(let J=0,ne=k.length;J<ne;J++){const X=i.get(k[J]);X.__webglTexture&&(t.deleteTexture(X.__webglTexture),s.memory.textures--),i.remove(k[J])}i.remove(C)}let B=0;function Y(){B=0}function ee(){return B}function U(C){B=C}function W(){const C=B;return C>=r.maxTextures&&De("WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),B+=1,C}function z(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function O(C,E){const k=i.get(C);if(C.isVideoTexture&&st(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){const J=C.image;if(J===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(k,C,E);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,k.__webglTexture,t.TEXTURE0+E)}function $(C,E){const k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){Re(k,C,E);return}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,k.__webglTexture,t.TEXTURE0+E)}function te(C,E){const k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){Re(k,C,E);return}n.bindTexture(t.TEXTURE_3D,k.__webglTexture,t.TEXTURE0+E)}function se(C,E){const k=i.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&k.__version!==C.version){Le(k,C,E);return}n.bindTexture(t.TEXTURE_CUBE_MAP,k.__webglTexture,t.TEXTURE0+E)}const he={[vd]:t.REPEAT,[Ti]:t.CLAMP_TO_EDGE,[_d]:t.MIRRORED_REPEAT},Fe={[Gt]:t.NEAREST,[zy]:t.NEAREST_MIPMAP_NEAREST,[ya]:t.NEAREST_MIPMAP_LINEAR,[Zt]:t.LINEAR,[Oc]:t.LINEAR_MIPMAP_NEAREST,[Ir]:t.LINEAR_MIPMAP_LINEAR},We={[Vy]:t.NEVER,[Xy]:t.ALWAYS,[Gy]:t.LESS,[sp]:t.LEQUAL,[jy]:t.EQUAL,[ap]:t.GEQUAL,[Wy]:t.GREATER,[qy]:t.NOTEQUAL};function Ie(C,E){if(E.type===oi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Zt||E.magFilter===Oc||E.magFilter===ya||E.magFilter===Ir||E.minFilter===Zt||E.minFilter===Oc||E.minFilter===ya||E.minFilter===Ir)&&De("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(C,t.TEXTURE_WRAP_S,he[E.wrapS]),t.texParameteri(C,t.TEXTURE_WRAP_T,he[E.wrapT]),(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)&&t.texParameteri(C,t.TEXTURE_WRAP_R,he[E.wrapR]),t.texParameteri(C,t.TEXTURE_MAG_FILTER,Fe[E.magFilter]),t.texParameteri(C,t.TEXTURE_MIN_FILTER,Fe[E.minFilter]),E.compareFunction&&(t.texParameteri(C,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(C,t.TEXTURE_COMPARE_FUNC,We[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Gt||E.minFilter!==ya&&E.minFilter!==Ir||E.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");t.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function K(C,E){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",R));const J=E.source;let ne=x.get(J);ne===void 0&&(ne={},x.set(J,ne));const X=z(E);if(X!==C.__cacheKey){ne[X]===void 0&&(ne[X]={texture:t.createTexture(),usedTimes:0},s.memory.textures++,k=!0),ne[X].usedTimes++;const ie=ne[C.__cacheKey];ie!==void 0&&(ne[C.__cacheKey].usedTimes--,ie.usedTimes===0&&D(E)),C.__cacheKey=X,C.__webglTexture=ne[X].texture}return k}function fe(C,E,k){return Math.floor(Math.floor(C/k)/E)}function ae(C,E,k,J){const X=C.updateRanges;if(X.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,E.width,E.height,k,J,E.data);else{X.sort((Me,ue)=>Me.start-ue.start);let ie=0;for(let Me=1;Me<X.length;Me++){const ue=X[ie],le=X[Me],Ne=ue.start+ue.count,ze=fe(le.start,E.width,4),Ze=fe(ue.start,E.width,4);le.start<=Ne+1&&ze===Ze&&fe(le.start+le.count-1,E.width,4)===ze?ue.count=Math.max(ue.count,le.start+le.count-ue.start):(++ie,X[ie]=le)}X.length=ie+1;const q=n.getParameter(t.UNPACK_ROW_LENGTH),Z=n.getParameter(t.UNPACK_SKIP_PIXELS),xe=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,E.width);for(let Me=0,ue=X.length;Me<ue;Me++){const le=X[Me],Ne=Math.floor(le.start/4),ze=Math.ceil(le.count/4),Ze=Ne%E.width,L=Math.floor(Ne/E.width),ce=ze,Q=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Ze),n.pixelStorei(t.UNPACK_SKIP_ROWS,L),n.texSubImage2D(t.TEXTURE_2D,0,Ze,L,ce,Q,k,J,E.data)}C.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,q),n.pixelStorei(t.UNPACK_SKIP_PIXELS,Z),n.pixelStorei(t.UNPACK_SKIP_ROWS,xe)}}function Re(C,E,k){let J=t.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=t.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=t.TEXTURE_3D);const ne=K(C,E),X=E.source;n.bindTexture(J,C.__webglTexture,t.TEXTURE0+k);const ie=i.get(X);if(X.version!==ie.__version||ne===!0){if(n.activeTexture(t.TEXTURE0+k),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const Q=Xe.getPrimaries(Xe.workingColorSpace),ye=E.colorSpace===Ji?null:Xe.getPrimaries(E.colorSpace),de=E.colorSpace===Ji||Q===ye?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,de)}n.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment);let Z=g(E.image,!1,r.maxTextureSize);Z=me(E,Z);const xe=o.convert(E.format,E.colorSpace),Me=o.convert(E.type);let ue=M(E.internalFormat,xe,Me,E.normalized,E.colorSpace,E.isVideoTexture);Ie(J,E);let le;const Ne=E.mipmaps,ze=E.isVideoTexture!==!0,Ze=ie.__version===void 0||ne===!0,L=X.dataReady,ce=A(E,Z);if(E.isDepthTexture)ue=w(E.format===Dr,E.type),Ze&&(ze?n.texStorage2D(t.TEXTURE_2D,1,ue,Z.width,Z.height):n.texImage2D(t.TEXTURE_2D,0,ue,Z.width,Z.height,0,xe,Me,null));else if(E.isDataTexture)if(Ne.length>0){ze&&Ze&&n.texStorage2D(t.TEXTURE_2D,ce,ue,Ne[0].width,Ne[0].height);for(let Q=0,ye=Ne.length;Q<ye;Q++)le=Ne[Q],ze?L&&n.texSubImage2D(t.TEXTURE_2D,Q,0,0,le.width,le.height,xe,Me,le.data):n.texImage2D(t.TEXTURE_2D,Q,ue,le.width,le.height,0,xe,Me,le.data);E.generateMipmaps=!1}else ze?(Ze&&n.texStorage2D(t.TEXTURE_2D,ce,ue,Z.width,Z.height),L&&ae(E,Z,xe,Me)):n.texImage2D(t.TEXTURE_2D,0,ue,Z.width,Z.height,0,xe,Me,Z.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ze&&Ze&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ce,ue,Ne[0].width,Ne[0].height,Z.depth);for(let Q=0,ye=Ne.length;Q<ye;Q++)if(le=Ne[Q],E.format!==qn)if(xe!==null)if(ze){if(L)if(E.layerUpdates.size>0){const de=cm(le.width,le.height,E.format,E.type);for(const re of E.layerUpdates){const Ae=le.data.subarray(re*de/le.data.BYTES_PER_ELEMENT,(re+1)*de/le.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Q,0,0,re,le.width,le.height,1,xe,Ae)}E.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Q,0,0,0,le.width,le.height,Z.depth,xe,le.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,Q,ue,le.width,le.height,Z.depth,0,le.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?L&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,Q,0,0,0,le.width,le.height,Z.depth,xe,Me,le.data):n.texImage3D(t.TEXTURE_2D_ARRAY,Q,ue,le.width,le.height,Z.depth,0,xe,Me,le.data)}else{ze&&Ze&&n.texStorage2D(t.TEXTURE_2D,ce,ue,Ne[0].width,Ne[0].height);for(let Q=0,ye=Ne.length;Q<ye;Q++)le=Ne[Q],E.format!==qn?xe!==null?ze?L&&n.compressedTexSubImage2D(t.TEXTURE_2D,Q,0,0,le.width,le.height,xe,le.data):n.compressedTexImage2D(t.TEXTURE_2D,Q,ue,le.width,le.height,0,le.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?L&&n.texSubImage2D(t.TEXTURE_2D,Q,0,0,le.width,le.height,xe,Me,le.data):n.texImage2D(t.TEXTURE_2D,Q,ue,le.width,le.height,0,xe,Me,le.data)}else if(E.isDataArrayTexture)if(ze){if(Ze&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ce,ue,Z.width,Z.height,Z.depth),L)if(E.layerUpdates.size>0){const Q=cm(Z.width,Z.height,E.format,E.type);for(const ye of E.layerUpdates){const de=Z.data.subarray(ye*Q/Z.data.BYTES_PER_ELEMENT,(ye+1)*Q/Z.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ye,Z.width,Z.height,1,xe,Me,de)}E.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,xe,Me,Z.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,ue,Z.width,Z.height,Z.depth,0,xe,Me,Z.data);else if(E.isData3DTexture)ze?(Ze&&n.texStorage3D(t.TEXTURE_3D,ce,ue,Z.width,Z.height,Z.depth),L&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,xe,Me,Z.data)):n.texImage3D(t.TEXTURE_3D,0,ue,Z.width,Z.height,Z.depth,0,xe,Me,Z.data);else if(E.isFramebufferTexture){if(Ze)if(ze)n.texStorage2D(t.TEXTURE_2D,ce,ue,Z.width,Z.height);else{let Q=Z.width,ye=Z.height;for(let de=0;de<ce;de++)n.texImage2D(t.TEXTURE_2D,de,ue,Q,ye,0,xe,Me,null),Q>>=1,ye>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in t){const Q=t.canvas;if(Q.hasAttribute("layoutsubtree")||Q.setAttribute("layoutsubtree","true"),Z.parentNode!==Q){Q.appendChild(Z),m.add(E),Q.onpaint=ke=>{const wt=ke.changedElements;for(const at of m)wt.includes(at.image)&&(at.needsUpdate=!0)},Q.requestPaint();return}const ye=0,de=t.RGBA,re=t.RGBA,Ae=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,ye,de,re,Ae,Z),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(Ne.length>0){if(ze&&Ze){const Q=pt(Ne[0]);n.texStorage2D(t.TEXTURE_2D,ce,ue,Q.width,Q.height)}for(let Q=0,ye=Ne.length;Q<ye;Q++)le=Ne[Q],ze?L&&n.texSubImage2D(t.TEXTURE_2D,Q,0,0,xe,Me,le):n.texImage2D(t.TEXTURE_2D,Q,ue,xe,Me,le);E.generateMipmaps=!1}else if(ze){if(Ze){const Q=pt(Z);n.texStorage2D(t.TEXTURE_2D,ce,ue,Q.width,Q.height)}L&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,xe,Me,Z)}else n.texImage2D(t.TEXTURE_2D,0,ue,xe,Me,Z);f(E)&&v(J),ie.__version=X.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Le(C,E,k){if(E.image.length!==6)return;const J=K(C,E),ne=E.source;n.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+k);const X=i.get(ne);if(ne.version!==X.__version||J===!0){n.activeTexture(t.TEXTURE0+k);const ie=Xe.getPrimaries(Xe.workingColorSpace),q=E.colorSpace===Ji?null:Xe.getPrimaries(E.colorSpace),Z=E.colorSpace===Ji||ie===q?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const xe=E.isCompressedTexture||E.image[0].isCompressedTexture,Me=E.image[0]&&E.image[0].isDataTexture,ue=[];for(let re=0;re<6;re++)!xe&&!Me?ue[re]=g(E.image[re],!0,r.maxCubemapSize):ue[re]=Me?E.image[re].image:E.image[re],ue[re]=me(E,ue[re]);const le=ue[0],Ne=o.convert(E.format,E.colorSpace),ze=o.convert(E.type),Ze=M(E.internalFormat,Ne,ze,E.normalized,E.colorSpace),L=E.isVideoTexture!==!0,ce=X.__version===void 0||J===!0,Q=ne.dataReady;let ye=A(E,le);Ie(t.TEXTURE_CUBE_MAP,E);let de;if(xe){L&&ce&&n.texStorage2D(t.TEXTURE_CUBE_MAP,ye,Ze,le.width,le.height);for(let re=0;re<6;re++){de=ue[re].mipmaps;for(let Ae=0;Ae<de.length;Ae++){const ke=de[Ae];E.format!==qn?Ne!==null?L?Q&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae,0,0,ke.width,ke.height,Ne,ke.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae,Ze,ke.width,ke.height,0,ke.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?Q&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae,0,0,ke.width,ke.height,Ne,ze,ke.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae,Ze,ke.width,ke.height,0,Ne,ze,ke.data)}}}else{if(de=E.mipmaps,L&&ce){de.length>0&&ye++;const re=pt(ue[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,ye,Ze,re.width,re.height)}for(let re=0;re<6;re++)if(Me){L?Q&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ue[re].width,ue[re].height,Ne,ze,ue[re].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ze,ue[re].width,ue[re].height,0,Ne,ze,ue[re].data);for(let Ae=0;Ae<de.length;Ae++){const wt=de[Ae].image[re].image;L?Q&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae+1,0,0,wt.width,wt.height,Ne,ze,wt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae+1,Ze,wt.width,wt.height,0,Ne,ze,wt.data)}}else{L?Q&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ne,ze,ue[re]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ze,Ne,ze,ue[re]);for(let Ae=0;Ae<de.length;Ae++){const ke=de[Ae];L?Q&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae+1,0,0,Ne,ze,ke.image[re]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ae+1,Ze,Ne,ze,ke.image[re])}}}f(E)&&v(t.TEXTURE_CUBE_MAP),X.__version=ne.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Pe(C,E,k,J,ne,X){const ie=o.convert(k.format,k.colorSpace),q=o.convert(k.type),Z=M(k.internalFormat,ie,q,k.normalized,k.colorSpace),xe=i.get(E),Me=i.get(k);if(Me.__renderTarget=E,!xe.__hasExternalTextures){const ue=Math.max(1,E.width>>X),le=Math.max(1,E.height>>X);ne===t.TEXTURE_3D||ne===t.TEXTURE_2D_ARRAY?n.texImage3D(ne,X,Z,ue,le,E.depth,0,ie,q,null):n.texImage2D(ne,X,Z,ue,le,0,ie,q,null)}n.bindFramebuffer(t.FRAMEBUFFER,C),Ge(E)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,J,ne,Me.__webglTexture,0,At(E)):(ne===t.TEXTURE_2D||ne>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,J,ne,Me.__webglTexture,X),n.bindFramebuffer(t.FRAMEBUFFER,null)}function nt(C,E,k){if(t.bindRenderbuffer(t.RENDERBUFFER,C),E.depthBuffer){const J=E.depthTexture,ne=J&&J.isDepthTexture?J.type:null,X=w(E.stencilBuffer,ne),ie=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;Ge(E)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,At(E),X,E.width,E.height):k?t.renderbufferStorageMultisample(t.RENDERBUFFER,At(E),X,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,X,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ie,t.RENDERBUFFER,C)}else{const J=E.textures;for(let ne=0;ne<J.length;ne++){const X=J[ne],ie=o.convert(X.format,X.colorSpace),q=o.convert(X.type),Z=M(X.internalFormat,ie,q,X.normalized,X.colorSpace);Ge(E)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,At(E),Z,E.width,E.height):k?t.renderbufferStorageMultisample(t.RENDERBUFFER,At(E),Z,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,Z,E.width,E.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Be(C,E,k){const J=E.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ne=i.get(E.depthTexture);if(ne.__renderTarget=E,(!ne.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),J){if(ne.__webglInit===void 0&&(ne.__webglInit=!0,E.depthTexture.addEventListener("dispose",R)),ne.__webglTexture===void 0){ne.__webglTexture=t.createTexture(),n.bindTexture(t.TEXTURE_CUBE_MAP,ne.__webglTexture),Ie(t.TEXTURE_CUBE_MAP,E.depthTexture);const xe=o.convert(E.depthTexture.format),Me=o.convert(E.depthTexture.type);let ue;E.depthTexture.format===Fi?ue=t.DEPTH_COMPONENT24:E.depthTexture.format===Dr&&(ue=t.DEPTH24_STENCIL8);for(let le=0;le<6;le++)t.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ue,E.width,E.height,0,xe,Me,null)}}else O(E.depthTexture,0);const X=ne.__webglTexture,ie=At(E),q=J?t.TEXTURE_CUBE_MAP_POSITIVE_X+k:t.TEXTURE_2D,Z=E.depthTexture.format===Dr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(E.depthTexture.format===Fi)Ge(E)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Z,q,X,0,ie):t.framebufferTexture2D(t.FRAMEBUFFER,Z,q,X,0);else if(E.depthTexture.format===Dr)Ge(E)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Z,q,X,0,ie):t.framebufferTexture2D(t.FRAMEBUFFER,Z,q,X,0);else throw new Error("Unknown depthTexture format")}function tt(C){const E=i.get(C),k=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const J=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),J){const ne=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,J.removeEventListener("dispose",ne)};J.addEventListener("dispose",ne),E.__depthDisposeCallback=ne}E.__boundDepthTexture=J}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(k)for(let J=0;J<6;J++)Be(E.__webglFramebuffer[J],C,J);else{const J=C.texture.mipmaps;J&&J.length>0?Be(E.__webglFramebuffer[0],C,0):Be(E.__webglFramebuffer,C,0)}else if(k){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]===void 0)E.__webglDepthbuffer[J]=t.createRenderbuffer(),nt(E.__webglDepthbuffer[J],C,!1);else{const ne=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,X=E.__webglDepthbuffer[J];t.bindRenderbuffer(t.RENDERBUFFER,X),t.framebufferRenderbuffer(t.FRAMEBUFFER,ne,t.RENDERBUFFER,X)}}else{const J=C.texture.mipmaps;if(J&&J.length>0?n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=t.createRenderbuffer(),nt(E.__webglDepthbuffer,C,!1);else{const ne=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,X=E.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,X),t.framebufferRenderbuffer(t.FRAMEBUFFER,ne,t.RENDERBUFFER,X)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ut(C,E,k){const J=i.get(C);E!==void 0&&Pe(J.__webglFramebuffer,C,C.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),k!==void 0&&tt(C)}function Ve(C){const E=C.texture,k=i.get(C),J=i.get(E);C.addEventListener("dispose",b);const ne=C.textures,X=C.isWebGLCubeRenderTarget===!0,ie=ne.length>1;if(ie||(J.__webglTexture===void 0&&(J.__webglTexture=t.createTexture()),J.__version=E.version,s.memory.textures++),X){k.__webglFramebuffer=[];for(let q=0;q<6;q++)if(E.mipmaps&&E.mipmaps.length>0){k.__webglFramebuffer[q]=[];for(let Z=0;Z<E.mipmaps.length;Z++)k.__webglFramebuffer[q][Z]=t.createFramebuffer()}else k.__webglFramebuffer[q]=t.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){k.__webglFramebuffer=[];for(let q=0;q<E.mipmaps.length;q++)k.__webglFramebuffer[q]=t.createFramebuffer()}else k.__webglFramebuffer=t.createFramebuffer();if(ie)for(let q=0,Z=ne.length;q<Z;q++){const xe=i.get(ne[q]);xe.__webglTexture===void 0&&(xe.__webglTexture=t.createTexture(),s.memory.textures++)}if(C.samples>0&&Ge(C)===!1){k.__webglMultisampledFramebuffer=t.createFramebuffer(),k.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let q=0;q<ne.length;q++){const Z=ne[q];k.__webglColorRenderbuffer[q]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,k.__webglColorRenderbuffer[q]);const xe=o.convert(Z.format,Z.colorSpace),Me=o.convert(Z.type),ue=M(Z.internalFormat,xe,Me,Z.normalized,Z.colorSpace,C.isXRRenderTarget===!0),le=At(C);t.renderbufferStorageMultisample(t.RENDERBUFFER,le,ue,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+q,t.RENDERBUFFER,k.__webglColorRenderbuffer[q])}t.bindRenderbuffer(t.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=t.createRenderbuffer(),nt(k.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(X){n.bindTexture(t.TEXTURE_CUBE_MAP,J.__webglTexture),Ie(t.TEXTURE_CUBE_MAP,E);for(let q=0;q<6;q++)if(E.mipmaps&&E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)Pe(k.__webglFramebuffer[q][Z],C,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+q,Z);else Pe(k.__webglFramebuffer[q],C,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);f(E)&&v(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(ie){for(let q=0,Z=ne.length;q<Z;q++){const xe=ne[q],Me=i.get(xe);let ue=t.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ue=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ue,Me.__webglTexture),Ie(ue,xe),Pe(k.__webglFramebuffer,C,xe,t.COLOR_ATTACHMENT0+q,ue,0),f(xe)&&v(ue)}n.unbindTexture()}else{let q=t.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(q=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(q,J.__webglTexture),Ie(q,E),E.mipmaps&&E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)Pe(k.__webglFramebuffer[Z],C,E,t.COLOR_ATTACHMENT0,q,Z);else Pe(k.__webglFramebuffer,C,E,t.COLOR_ATTACHMENT0,q,0);f(E)&&v(q),n.unbindTexture()}C.depthBuffer&&tt(C)}function Et(C){const E=C.textures;for(let k=0,J=E.length;k<J;k++){const ne=E[k];if(f(ne)){const X=S(C),ie=i.get(ne).__webglTexture;n.bindTexture(X,ie),v(X),n.unbindTexture()}}}const gt=[],en=[];function N(C){if(C.samples>0){if(Ge(C)===!1){const E=C.textures,k=C.width,J=C.height;let ne=t.COLOR_BUFFER_BIT;const X=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ie=i.get(C),q=E.length>1;if(q)for(let xe=0;xe<E.length;xe++)n.bindFramebuffer(t.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ie.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer);const Z=C.texture.mipmaps;Z&&Z.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let xe=0;xe<E.length;xe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ne|=t.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ne|=t.STENCIL_BUFFER_BIT)),q){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ie.__webglColorRenderbuffer[xe]);const Me=i.get(E[xe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Me,0)}t.blitFramebuffer(0,0,k,J,0,0,k,J,ne,t.NEAREST),l===!0&&(gt.length=0,en.length=0,gt.push(t.COLOR_ATTACHMENT0+xe),C.depthBuffer&&C.resolveDepthBuffer===!1&&(gt.push(X),en.push(X),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,en)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,gt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),q)for(let xe=0;xe<E.length;xe++){n.bindFramebuffer(t.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.RENDERBUFFER,ie.__webglColorRenderbuffer[xe]);const Me=i.get(E[xe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ie.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.TEXTURE_2D,Me,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const E=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[E])}}}function At(C){return Math.min(r.maxSamples,C.samples)}function Ge(C){const E=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function st(C){const E=s.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function me(C,E){const k=C.colorSpace,J=C.format,ne=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==Ul&&k!==Ji&&(Xe.getTransfer(k)===it?(J!==qn||ne!==Dn)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",k)),E}function pt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=Y,this.getTextureUnits=ee,this.setTextureUnits=U,this.setTexture2D=O,this.setTexture2DArray=$,this.setTexture3D=te,this.setTextureCube=se,this.rebindTextures=ut,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=Et,this.updateMultisampleRenderTarget=N,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=Ge,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function vT(t,e){function n(i,r=Ji){let o;const s=Xe.getTransfer(r);if(i===Dn)return t.UNSIGNED_BYTE;if(i===tp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===np)return t.UNSIGNED_SHORT_5_5_5_1;if(i===sx)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===ax)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===rx)return t.BYTE;if(i===ox)return t.SHORT;if(i===Vs)return t.UNSIGNED_SHORT;if(i===ep)return t.INT;if(i===di)return t.UNSIGNED_INT;if(i===oi)return t.FLOAT;if(i===Ui)return t.HALF_FLOAT;if(i===lx)return t.ALPHA;if(i===cx)return t.RGB;if(i===qn)return t.RGBA;if(i===Fi)return t.DEPTH_COMPONENT;if(i===Dr)return t.DEPTH_STENCIL;if(i===ux)return t.RED;if(i===ip)return t.RED_INTEGER;if(i===Vr)return t.RG;if(i===rp)return t.RG_INTEGER;if(i===op)return t.RGBA_INTEGER;if(i===rl||i===ol||i===sl||i===al)if(s===it)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===rl)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ol)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===al)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===rl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ol)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===al)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yd||i===Sd||i===Md||i===Ed)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===yd)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sd)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Md)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ed)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bd||i===Td||i===Ad||i===wd||i===Cd||i===Ll||i===Rd)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===bd||i===Td)return s===it?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Ad)return s===it?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===wd)return o.COMPRESSED_R11_EAC;if(i===Cd)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Ll)return o.COMPRESSED_RG11_EAC;if(i===Rd)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Pd||i===Id||i===Dd||i===Ld||i===Nd||i===Ud||i===Fd||i===kd||i===Od||i===zd||i===Bd||i===Hd||i===Vd||i===Gd)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Pd)return s===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Id)return s===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dd)return s===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ld)return s===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nd)return s===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ud)return s===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fd)return s===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===kd)return s===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Od)return s===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zd)return s===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bd)return s===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hd)return s===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vd)return s===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gd)return s===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jd||i===Wd||i===qd)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===jd)return s===it?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wd)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qd)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xd||i===$d||i===Nl||i===Yd)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===Xd)return o.COMPRESSED_RED_RGTC1_EXT;if(i===$d)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yd)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gs?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const _T=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yT=`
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

}`;class ST{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Mx(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new fi({vertexShader:_T,fragmentShader:yT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ki(new rc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class MT extends qr{constructor(e,n){super();const i=this;let r=null,o=1,s=null,a="local-floor",l=1,c=null,h=null,m=null,p=null,x=null,_=null;const y=typeof XRWebGLBinding<"u",g=new ST,f={},v=n.getContextAttributes();let S=null,M=null;const w=[],A=[],R=new ct;let b=null;const P=new In;P.viewport=new It;const D=new In;D.viewport=new It;const I=[P,D],B=new DS;let Y=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let fe=w[K];return fe===void 0&&(fe=new qc,w[K]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(K){let fe=w[K];return fe===void 0&&(fe=new qc,w[K]=fe),fe.getGripSpace()},this.getHand=function(K){let fe=w[K];return fe===void 0&&(fe=new qc,w[K]=fe),fe.getHandSpace()};function U(K){const fe=A.indexOf(K.inputSource);if(fe===-1)return;const ae=w[fe];ae!==void 0&&(ae.update(K.inputSource,K.frame,c||s),ae.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",z);for(let K=0;K<w.length;K++){const fe=A[K];fe!==null&&(A[K]=null,w[K].disconnect(fe))}Y=null,ee=null,g.reset();for(const K in f)delete f[K];e.setRenderTarget(S),x=null,p=null,m=null,r=null,M=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){o=K,i.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return p!==null?p:x},this.getBinding=function(){return m===null&&y&&(m=new XRWebGLBinding(r,n)),m},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",W),r.addEventListener("inputsourceschange",z),v.xrCompatible!==!0&&await n.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(R),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Re=null,Le=null;v.depth&&(Le=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ae=v.stencil?Dr:Fi,Re=v.stencil?Gs:di);const Pe={colorFormat:n.RGBA8,depthFormat:Le,scaleFactor:o};m=this.getBinding(),p=m.createProjectionLayer(Pe),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),M=new ui(p.textureWidth,p.textureHeight,{format:qn,type:Dn,depthTexture:new Ho(p.textureWidth,p.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const ae={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:o};x=new XRWebGLLayer(r,n,ae),r.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),M=new ui(x.framebufferWidth,x.framebufferHeight,{format:qn,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(a),Ie.setContext(r),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(K){for(let fe=0;fe<K.removed.length;fe++){const ae=K.removed[fe],Re=A.indexOf(ae);Re>=0&&(A[Re]=null,w[Re].disconnect(ae))}for(let fe=0;fe<K.added.length;fe++){const ae=K.added[fe];let Re=A.indexOf(ae);if(Re===-1){for(let Pe=0;Pe<w.length;Pe++)if(Pe>=A.length){A.push(ae),Re=Pe;break}else if(A[Pe]===null){A[Pe]=ae,Re=Pe;break}if(Re===-1)break}const Le=w[Re];Le&&Le.connect(ae)}}const O=new G,$=new G;function te(K,fe,ae){O.setFromMatrixPosition(fe.matrixWorld),$.setFromMatrixPosition(ae.matrixWorld);const Re=O.distanceTo($),Le=fe.projectionMatrix.elements,Pe=ae.projectionMatrix.elements,nt=Le[14]/(Le[10]-1),Be=Le[14]/(Le[10]+1),tt=(Le[9]+1)/Le[5],ut=(Le[9]-1)/Le[5],Ve=(Le[8]-1)/Le[0],Et=(Pe[8]+1)/Pe[0],gt=nt*Ve,en=nt*Et,N=Re/(-Ve+Et),At=N*-Ve;if(fe.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(At),K.translateZ(N),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Le[10]===-1)K.projectionMatrix.copy(fe.projectionMatrix),K.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const Ge=nt+N,st=Be+N,me=gt-At,pt=en+(Re-At),C=tt*Be/st*Ge,E=ut*Be/st*Ge;K.projectionMatrix.makePerspective(me,pt,C,E,Ge,st),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function se(K,fe){fe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(fe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let fe=K.near,ae=K.far;g.texture!==null&&(g.depthNear>0&&(fe=g.depthNear),g.depthFar>0&&(ae=g.depthFar)),B.near=D.near=P.near=fe,B.far=D.far=P.far=ae,(Y!==B.near||ee!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),Y=B.near,ee=B.far),B.layers.mask=K.layers.mask|6,P.layers.mask=B.layers.mask&-5,D.layers.mask=B.layers.mask&-3;const Re=K.parent,Le=B.cameras;se(B,Re);for(let Pe=0;Pe<Le.length;Pe++)se(Le[Pe],Re);Le.length===2?te(B,P,D):B.projectionMatrix.copy(P.projectionMatrix),he(K,B,Re)};function he(K,fe,ae){ae===null?K.matrix.copy(fe.matrixWorld):(K.matrix.copy(ae.matrixWorld),K.matrix.invert(),K.matrix.multiply(fe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(fe.projectionMatrix),K.projectionMatrixInverse.copy(fe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Qd*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(p===null&&x===null))return l},this.setFoveation=function(K){l=K,p!==null&&(p.fixedFoveation=K),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(K){return f[K]};let Fe=null;function We(K,fe){if(h=fe.getViewerPose(c||s),_=fe,h!==null){const ae=h.views;x!==null&&(e.setRenderTargetFramebuffer(M,x.framebuffer),e.setRenderTarget(M));let Re=!1;ae.length!==B.cameras.length&&(B.cameras.length=0,Re=!0);for(let Be=0;Be<ae.length;Be++){const tt=ae[Be];let ut=null;if(x!==null)ut=x.getViewport(tt);else{const Et=m.getViewSubImage(p,tt);ut=Et.viewport,Be===0&&(e.setRenderTargetTextures(M,Et.colorTexture,Et.depthStencilTexture),e.setRenderTarget(M))}let Ve=I[Be];Ve===void 0&&(Ve=new In,Ve.layers.enable(Be),Ve.viewport=new It,I[Be]=Ve),Ve.matrix.fromArray(tt.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(tt.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(ut.x,ut.y,ut.width,ut.height),Be===0&&(B.matrix.copy(Ve.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Re===!0&&B.cameras.push(Ve)}const Le=r.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){m=i.getBinding();const Be=m.getDepthInformation(ae[0]);Be&&Be.isValid&&Be.texture&&g.init(Be,r.renderState)}if(Le&&Le.includes("camera-access")&&y){e.state.unbindTexture(),m=i.getBinding();for(let Be=0;Be<ae.length;Be++){const tt=ae[Be].camera;if(tt){let ut=f[tt];ut||(ut=new Mx,f[tt]=ut);const Ve=m.getCameraImage(tt);ut.sourceTexture=Ve}}}}for(let ae=0;ae<w.length;ae++){const Re=A[ae],Le=w[ae];Re!==null&&Le!==void 0&&Le.update(Re,fe,c||s)}Fe&&Fe(K,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),_=null}const Ie=new Ax;Ie.setAnimationLoop(We),this.setAnimationLoop=function(K){Fe=K},this.dispose=function(){}}}const ET=new Nt,Lx=new Ue;Lx.set(-1,0,0,0,1,0,0,0,1);function bT(t,e){function n(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,Ex(t)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function r(g,f,v,S,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?o(g,f):f.isMeshLambertMaterial?(o(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(o(g,f),m(g,f)):f.isMeshPhongMaterial?(o(g,f),h(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(o(g,f),p(g,f),f.isMeshPhysicalMaterial&&x(g,f,M)):f.isMeshMatcapMaterial?(o(g,f),_(g,f)):f.isMeshDepthMaterial?o(g,f):f.isMeshDistanceMaterial?(o(g,f),y(g,f)):f.isMeshNormalMaterial?o(g,f):f.isLineBasicMaterial?(s(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?l(g,f,v,S):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,n(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,n(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===hn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,n(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===hn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,n(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,n(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const v=e.get(f),S=v.envMap,M=v.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(ET.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Lx),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,g.aoMapTransform))}function s(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,n(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,v,S){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*v,g.scale.value=S*.5,f.map&&(g.map.value=f.map,n(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,n(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function m(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function p(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function x(g,f,v){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===hn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,f){f.matcap&&(g.matcap.value=f.matcap)}function y(g,f){const v=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function TT(t,e,n,i){let r={},o={},s=[];const a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,S){const M=S.program;i.uniformBlockBinding(v,M)}function c(v,S){let M=r[v.id];M===void 0&&(_(v),M=h(v),r[v.id]=M,v.addEventListener("dispose",g));const w=S.program;i.updateUBOMapping(v,w);const A=e.render.frame;o[v.id]!==A&&(p(v),o[v.id]=A)}function h(v){const S=m();v.__bindingPointIndex=S;const M=t.createBuffer(),w=v.__size,A=v.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,w,A),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,S,M),M}function m(){for(let v=0;v<a;v++)if(s.indexOf(v)===-1)return s.push(v),v;return Ke("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){const S=r[v.id],M=v.uniforms,w=v.__cache;t.bindBuffer(t.UNIFORM_BUFFER,S);for(let A=0,R=M.length;A<R;A++){const b=Array.isArray(M[A])?M[A]:[M[A]];for(let P=0,D=b.length;P<D;P++){const I=b[P];if(x(I,A,P,w)===!0){const B=I.__offset,Y=Array.isArray(I.value)?I.value:[I.value];let ee=0;for(let U=0;U<Y.length;U++){const W=Y[U],z=y(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,t.bufferSubData(t.UNIFORM_BUFFER,B+ee,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):ArrayBuffer.isView(W)?I.__data.set(new W.constructor(W.buffer,W.byteOffset,I.__data.length)):(W.toArray(I.__data,ee),ee+=z.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,B,I.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function x(v,S,M,w){const A=v.value,R=S+"_"+M;if(w[R]===void 0)return typeof A=="number"||typeof A=="boolean"?w[R]=A:ArrayBuffer.isView(A)?w[R]=A.slice():w[R]=A.clone(),!0;{const b=w[R];if(typeof A=="number"||typeof A=="boolean"){if(b!==A)return w[R]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(b.equals(A)===!1)return b.copy(A),!0}}return!1}function _(v){const S=v.uniforms;let M=0;const w=16;for(let R=0,b=S.length;R<b;R++){const P=Array.isArray(S[R])?S[R]:[S[R]];for(let D=0,I=P.length;D<I;D++){const B=P[D],Y=Array.isArray(B.value)?B.value:[B.value];for(let ee=0,U=Y.length;ee<U;ee++){const W=Y[ee],z=y(W),O=M%w,$=O%z.boundary,te=O+$;M+=$,te!==0&&w-te<z.storage&&(M+=w-te),B.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=M,M+=z.storage}}}const A=M%w;return A>0&&(M+=w-A),v.__size=M,v.__cache={},this}function y(v){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):De("WebGLRenderer: Unsupported uniform value type.",v),S}function g(v){const S=v.target;S.removeEventListener("dispose",g);const M=s.indexOf(S.__bindingPointIndex);s.splice(M,1),t.deleteBuffer(r[S.id]),delete r[S.id],delete o[S.id]}function f(){for(const v in r)t.deleteBuffer(r[v]);s=[],r={},o={}}return{bind:l,update:c,dispose:f}}const AT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ti=null;function wT(){return ti===null&&(ti=new vS(AT,16,16,Vr,Ui),ti.name="DFG_LUT",ti.minFilter=Zt,ti.magFilter=Zt,ti.wrapS=Ti,ti.wrapT=Ti,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}class CT{constructor(e={}){const{canvas:n=Yy(),context:i=null,depth:r=!0,stencil:o=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:p=!1,outputBufferType:x=Dn}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=s;const y=x,g=new Set([op,rp,ip]),f=new Set([Dn,di,Vs,Gs,tp,np]),v=new Uint32Array(4),S=new Int32Array(4),M=new G;let w=null,A=null;const R=[],b=[];let P=null;this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let I=!1,B=null;this._outputColorSpace=Cn;let Y=0,ee=0,U=null,W=-1,z=null;const O=new It,$=new It;let te=null;const se=new Je(0);let he=0,Fe=n.width,We=n.height,Ie=1,K=null,fe=null;const ae=new It(0,0,Fe,We),Re=new It(0,0,Fe,We);let Le=!1;const Pe=new _x;let nt=!1,Be=!1;const tt=new Nt,ut=new G,Ve=new It,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gt=!1;function en(){return U===null?Ie:1}let N=i;function At(T,F){return n.getContext(T,F)}try{const T={alpha:!0,depth:r,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Jf}`),n.addEventListener("webglcontextlost",re,!1),n.addEventListener("webglcontextrestored",Ae,!1),n.addEventListener("webglcontextcreationerror",ke,!1),N===null){const F="webgl2";if(N=At(F,T),N===null)throw At(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw Ke("WebGLRenderer: "+T.message),T}let Ge,st,me,pt,C,E,k,J,ne,X,ie,q,Z,xe,Me,ue,le,Ne,ze,Ze,L,ce,Q;function ye(){Ge=new wE(N),Ge.init(),L=new vT(N,Ge),st=new _E(N,Ge,e,L),me=new gT(N,Ge),st.reversedDepthBuffer&&p&&me.buffers.depth.setReversed(!0),pt=new PE(N),C=new nT,E=new xT(N,Ge,me,C,st,L,pt),k=new AE(D),J=new NS(N),ce=new xE(N,J),ne=new CE(N,J,pt,ce),X=new DE(N,ne,J,ce,pt),Ne=new IE(N,st,E),Me=new yE(C),ie=new tT(D,k,Ge,st,ce,Me),q=new bT(D,C),Z=new rT,xe=new uT(Ge),le=new gE(D,k,me,X,_,l),ue=new mT(D,X,st),Q=new TT(N,pt,st,me),ze=new vE(N,Ge,pt),Ze=new RE(N,Ge,pt),pt.programs=ie.programs,D.capabilities=st,D.extensions=Ge,D.properties=C,D.renderLists=Z,D.shadowMap=ue,D.state=me,D.info=pt}ye(),y!==Dn&&(P=new NE(y,n.width,n.height,r,o));const de=new MT(D,N);this.xr=de,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const T=Ge.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Ge.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Ie},this.setPixelRatio=function(T){T!==void 0&&(Ie=T,this.setSize(Fe,We,!1))},this.getSize=function(T){return T.set(Fe,We)},this.setSize=function(T,F,j=!0){if(de.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}Fe=T,We=F,n.width=Math.floor(T*Ie),n.height=Math.floor(F*Ie),j===!0&&(n.style.width=T+"px",n.style.height=F+"px"),P!==null&&P.setSize(n.width,n.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(Fe*Ie,We*Ie).floor()},this.setDrawingBufferSize=function(T,F,j){Fe=T,We=F,Ie=j,n.width=Math.floor(T*j),n.height=Math.floor(F*j),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(y===Dn){Ke("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){De("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(O)},this.getViewport=function(T){return T.copy(ae)},this.setViewport=function(T,F,j,H){T.isVector4?ae.set(T.x,T.y,T.z,T.w):ae.set(T,F,j,H),me.viewport(O.copy(ae).multiplyScalar(Ie).round())},this.getScissor=function(T){return T.copy(Re)},this.setScissor=function(T,F,j,H){T.isVector4?Re.set(T.x,T.y,T.z,T.w):Re.set(T,F,j,H),me.scissor($.copy(Re).multiplyScalar(Ie).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(T){me.setScissorTest(Le=T)},this.setOpaqueSort=function(T){K=T},this.setTransparentSort=function(T){fe=T},this.getClearColor=function(T){return T.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor(...arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,j=!0){let H=0;if(T){let V=!1;if(U!==null){const _e=U.texture.format;V=g.has(_e)}if(V){const _e=U.texture.type,Ee=f.has(_e),ve=le.getClearColor(),Te=le.getClearAlpha(),we=ve.r,Oe=ve.g,je=ve.b;Ee?(v[0]=we,v[1]=Oe,v[2]=je,v[3]=Te,N.clearBufferuiv(N.COLOR,0,v)):(S[0]=we,S[1]=Oe,S[2]=je,S[3]=Te,N.clearBufferiv(N.COLOR,0,S))}else H|=N.COLOR_BUFFER_BIT}F&&(H|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),B=T},this.dispose=function(){n.removeEventListener("webglcontextlost",re,!1),n.removeEventListener("webglcontextrestored",Ae,!1),n.removeEventListener("webglcontextcreationerror",ke,!1),le.dispose(),Z.dispose(),xe.dispose(),C.dispose(),k.dispose(),X.dispose(),ce.dispose(),Q.dispose(),ie.dispose(),de.dispose(),de.removeEventListener("sessionstart",gp),de.removeEventListener("sessionend",xp),vr.stop()};function re(T){T.preventDefault(),Vh("WebGLRenderer: Context Lost."),I=!0}function Ae(){Vh("WebGLRenderer: Context Restored."),I=!1;const T=pt.autoReset,F=ue.enabled,j=ue.autoUpdate,H=ue.needsUpdate,V=ue.type;ye(),pt.autoReset=T,ue.enabled=F,ue.autoUpdate=j,ue.needsUpdate=H,ue.type=V}function ke(T){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function wt(T){const F=T.target;F.removeEventListener("dispose",wt),at(F)}function at(T){hi(T),C.remove(T)}function hi(T){const F=C.get(T).programs;F!==void 0&&(F.forEach(function(j){ie.releaseProgram(j)}),T.isShaderMaterial&&ie.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,j,H,V,_e){F===null&&(F=Et);const Ee=V.isMesh&&V.matrixWorld.determinant()<0,ve=Ox(T,F,j,H,V);me.setMaterial(H,Ee);let Te=j.index,we=1;if(H.wireframe===!0){if(Te=ne.getWireframeAttribute(j),Te===void 0)return;we=2}const Oe=j.drawRange,je=j.attributes.position;let Ce=Oe.start*we,lt=(Oe.start+Oe.count)*we;_e!==null&&(Ce=Math.max(Ce,_e.start*we),lt=Math.min(lt,(_e.start+_e.count)*we)),Te!==null?(Ce=Math.max(Ce,0),lt=Math.min(lt,Te.count)):je!=null&&(Ce=Math.max(Ce,0),lt=Math.min(lt,je.count));const Ct=lt-Ce;if(Ct<0||Ct===1/0)return;ce.setup(V,H,ve,j,Te);let bt,dt=ze;if(Te!==null&&(bt=J.get(Te),dt=Ze,dt.setIndex(bt)),V.isMesh)H.wireframe===!0?(me.setLineWidth(H.wireframeLinewidth*en()),dt.setMode(N.LINES)):dt.setMode(N.TRIANGLES);else if(V.isLine){let qt=H.linewidth;qt===void 0&&(qt=1),me.setLineWidth(qt*en()),V.isLineSegments?dt.setMode(N.LINES):V.isLineLoop?dt.setMode(N.LINE_LOOP):dt.setMode(N.LINE_STRIP)}else V.isPoints?dt.setMode(N.POINTS):V.isSprite&&dt.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(Ge.get("WEBGL_multi_draw"))dt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const qt=V._multiDrawStarts,Se=V._multiDrawCounts,xn=V._multiDrawCount,Ye=Te?J.get(Te).bytesPerElement:1,An=C.get(H).currentProgram.getUniforms();for(let Zn=0;Zn<xn;Zn++)An.setValue(N,"_gl_DrawID",Zn),dt.render(qt[Zn]/Ye,Se[Zn])}else if(V.isInstancedMesh)dt.renderInstances(Ce,Ct,V.count);else if(j.isInstancedBufferGeometry){const qt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Se=Math.min(j.instanceCount,qt);dt.renderInstances(Ce,Ct,Se)}else dt.render(Ce,Ct)};function Qn(T,F,j){T.transparent===!0&&T.side===Mi&&T.forceSinglePass===!1?(T.side=hn,T.needsUpdate=!0,na(T,F,j),T.side=pr,T.needsUpdate=!0,na(T,F,j),T.side=Mi):na(T,F,j)}this.compile=function(T,F,j=null){j===null&&(j=T),A=xe.get(j),A.init(F),b.push(A),j.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),T!==j&&T.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),A.setupLights();const H=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const _e=V.material;if(_e)if(Array.isArray(_e))for(let Ee=0;Ee<_e.length;Ee++){const ve=_e[Ee];Qn(ve,j,V),H.add(ve)}else Qn(_e,j,V),H.add(_e)}),A=b.pop(),H},this.compileAsync=function(T,F,j=null){const H=this.compile(T,F,j);return new Promise(V=>{function _e(){if(H.forEach(function(Ee){C.get(Ee).currentProgram.isReady()&&H.delete(Ee)}),H.size===0){V(T);return}setTimeout(_e,10)}Ge.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let lc=null;function Fx(T){lc&&lc(T)}function gp(){vr.stop()}function xp(){vr.start()}const vr=new Ax;vr.setAnimationLoop(Fx),typeof self<"u"&&vr.setContext(self),this.setAnimationLoop=function(T){lc=T,de.setAnimationLoop(T),T===null?vr.stop():vr.start()},de.addEventListener("sessionstart",gp),de.addEventListener("sessionend",xp),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;B!==null&&B.renderStart(T,F);const j=de.enabled===!0&&de.isPresenting===!0,H=P!==null&&(U===null||j)&&P.begin(D,U);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(F),F=de.getCamera()),T.isScene===!0&&T.onBeforeRender(D,T,F,U),A=xe.get(T,b.length),A.init(F),A.state.textureUnits=E.getTextureUnits(),b.push(A),tt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Pe.setFromProjectionMatrix(tt,si,F.reversedDepth),Be=this.localClippingEnabled,nt=Me.init(this.clippingPlanes,Be),w=Z.get(T,R.length),w.init(),R.push(w),de.enabled===!0&&de.isPresenting===!0){const Ee=D.xr.getDepthSensingMesh();Ee!==null&&cc(Ee,F,-1/0,D.sortObjects)}cc(T,F,0,D.sortObjects),w.finish(),D.sortObjects===!0&&w.sort(K,fe),gt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,gt&&le.addToRenderList(w,T),this.info.render.frame++,nt===!0&&Me.beginShadows();const V=A.state.shadowsArray;if(ue.render(V,T,F),nt===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset(),(H&&P.hasRenderPass())===!1){const Ee=w.opaque,ve=w.transmissive;if(A.setupLights(),F.isArrayCamera){const Te=F.cameras;if(ve.length>0)for(let we=0,Oe=Te.length;we<Oe;we++){const je=Te[we];_p(Ee,ve,T,je)}gt&&le.render(T);for(let we=0,Oe=Te.length;we<Oe;we++){const je=Te[we];vp(w,T,je,je.viewport)}}else ve.length>0&&_p(Ee,ve,T,F),gt&&le.render(T),vp(w,T,F)}U!==null&&ee===0&&(E.updateMultisampleRenderTarget(U),E.updateRenderTargetMipmap(U)),H&&P.end(D),T.isScene===!0&&T.onAfterRender(D,T,F),ce.resetDefaultState(),W=-1,z=null,b.pop(),b.length>0?(A=b[b.length-1],E.setTextureUnits(A.state.textureUnits),nt===!0&&Me.setGlobalState(D.clippingPlanes,A.state.camera)):A=null,R.pop(),R.length>0?w=R[R.length-1]:w=null,B!==null&&B.renderEnd()};function cc(T,F,j,H){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLightProbeGrid)A.pushLightProbeGrid(T);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Pe.intersectsSprite(T)){H&&Ve.setFromMatrixPosition(T.matrixWorld).applyMatrix4(tt);const Ee=X.update(T),ve=T.material;ve.visible&&w.push(T,Ee,ve,j,Ve.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Pe.intersectsObject(T))){const Ee=X.update(T),ve=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ve.copy(T.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Ve.copy(Ee.boundingSphere.center)),Ve.applyMatrix4(T.matrixWorld).applyMatrix4(tt)),Array.isArray(ve)){const Te=Ee.groups;for(let we=0,Oe=Te.length;we<Oe;we++){const je=Te[we],Ce=ve[je.materialIndex];Ce&&Ce.visible&&w.push(T,Ee,Ce,j,Ve.z,je)}}else ve.visible&&w.push(T,Ee,ve,j,Ve.z,null)}}const _e=T.children;for(let Ee=0,ve=_e.length;Ee<ve;Ee++)cc(_e[Ee],F,j,H)}function vp(T,F,j,H){const{opaque:V,transmissive:_e,transparent:Ee}=T;A.setupLightsView(j),nt===!0&&Me.setGlobalState(D.clippingPlanes,j),H&&me.viewport(O.copy(H)),V.length>0&&ta(V,F,j),_e.length>0&&ta(_e,F,j),Ee.length>0&&ta(Ee,F,j),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function _p(T,F,j,H){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[H.id]===void 0){const Ce=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[H.id]=new ui(1,1,{generateMipmaps:!0,type:Ce?Ui:Dn,minFilter:Ir,samples:Math.max(4,st.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace})}const _e=A.state.transmissionRenderTarget[H.id],Ee=H.viewport||O;_e.setSize(Ee.z*D.transmissionResolutionScale,Ee.w*D.transmissionResolutionScale);const ve=D.getRenderTarget(),Te=D.getActiveCubeFace(),we=D.getActiveMipmapLevel();D.setRenderTarget(_e),D.getClearColor(se),he=D.getClearAlpha(),he<1&&D.setClearColor(16777215,.5),D.clear(),gt&&le.render(j);const Oe=D.toneMapping;D.toneMapping=ci;const je=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),A.setupLightsView(H),nt===!0&&Me.setGlobalState(D.clippingPlanes,H),ta(T,j,H),E.updateMultisampleRenderTarget(_e),E.updateRenderTargetMipmap(_e),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let lt=0,Ct=F.length;lt<Ct;lt++){const bt=F[lt],{object:dt,geometry:qt,material:Se,group:xn}=bt;if(Se.side===Mi&&dt.layers.test(H.layers)){const Ye=Se.side;Se.side=hn,Se.needsUpdate=!0,yp(dt,j,H,qt,Se,xn),Se.side=Ye,Se.needsUpdate=!0,Ce=!0}}Ce===!0&&(E.updateMultisampleRenderTarget(_e),E.updateRenderTargetMipmap(_e))}D.setRenderTarget(ve,Te,we),D.setClearColor(se,he),je!==void 0&&(H.viewport=je),D.toneMapping=Oe}function ta(T,F,j){const H=F.isScene===!0?F.overrideMaterial:null;for(let V=0,_e=T.length;V<_e;V++){const Ee=T[V],{object:ve,geometry:Te,group:we}=Ee;let Oe=Ee.material;Oe.allowOverride===!0&&H!==null&&(Oe=H),ve.layers.test(j.layers)&&yp(ve,F,j,Te,Oe,we)}}function yp(T,F,j,H,V,_e){T.onBeforeRender(D,F,j,H,V,_e),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(D,F,j,H,T,_e),V.transparent===!0&&V.side===Mi&&V.forceSinglePass===!1?(V.side=hn,V.needsUpdate=!0,D.renderBufferDirect(j,F,H,V,T,_e),V.side=pr,V.needsUpdate=!0,D.renderBufferDirect(j,F,H,V,T,_e),V.side=Mi):D.renderBufferDirect(j,F,H,V,T,_e),T.onAfterRender(D,F,j,H,V,_e)}function na(T,F,j){F.isScene!==!0&&(F=Et);const H=C.get(T),V=A.state.lights,_e=A.state.shadowsArray,Ee=V.state.version,ve=ie.getParameters(T,V.state,_e,F,j,A.state.lightProbeGridArray),Te=ie.getProgramCacheKey(ve);let we=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;const Oe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=k.get(T.envMap||H.environment,Oe),H.envMapRotation=H.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,we===void 0&&(T.addEventListener("dispose",wt),we=new Map,H.programs=we);let je=we.get(Te);if(je!==void 0){if(H.currentProgram===je&&H.lightsStateVersion===Ee)return Mp(T,ve),je}else ve.uniforms=ie.getUniforms(T),B!==null&&T.isNodeMaterial&&B.build(T,j,ve),T.onBeforeCompile(ve,D),je=ie.acquireProgram(ve,Te),we.set(Te,je),H.uniforms=ve.uniforms;const Ce=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ce.clippingPlanes=Me.uniform),Mp(T,ve),H.needsLights=Bx(T),H.lightsStateVersion=Ee,H.needsLights&&(Ce.ambientLightColor.value=V.state.ambient,Ce.lightProbe.value=V.state.probe,Ce.directionalLights.value=V.state.directional,Ce.directionalLightShadows.value=V.state.directionalShadow,Ce.spotLights.value=V.state.spot,Ce.spotLightShadows.value=V.state.spotShadow,Ce.rectAreaLights.value=V.state.rectArea,Ce.ltc_1.value=V.state.rectAreaLTC1,Ce.ltc_2.value=V.state.rectAreaLTC2,Ce.pointLights.value=V.state.point,Ce.pointLightShadows.value=V.state.pointShadow,Ce.hemisphereLights.value=V.state.hemi,Ce.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ce.spotLightMatrix.value=V.state.spotLightMatrix,Ce.spotLightMap.value=V.state.spotLightMap,Ce.pointShadowMatrix.value=V.state.pointShadowMatrix),H.lightProbeGrid=A.state.lightProbeGridArray.length>0,H.currentProgram=je,H.uniformsList=null,je}function Sp(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=ll.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Mp(T,F){const j=C.get(T);j.outputColorSpace=F.outputColorSpace,j.batching=F.batching,j.batchingColor=F.batchingColor,j.instancing=F.instancing,j.instancingColor=F.instancingColor,j.instancingMorph=F.instancingMorph,j.skinning=F.skinning,j.morphTargets=F.morphTargets,j.morphNormals=F.morphNormals,j.morphColors=F.morphColors,j.morphTargetsCount=F.morphTargetsCount,j.numClippingPlanes=F.numClippingPlanes,j.numIntersection=F.numClipIntersection,j.vertexAlphas=F.vertexAlphas,j.vertexTangents=F.vertexTangents,j.toneMapping=F.toneMapping}function kx(T,F){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;M.setFromMatrixPosition(F.matrixWorld);for(let j=0,H=T.length;j<H;j++){const V=T[j];if(V.texture!==null&&V.boundingBox.containsPoint(M))return V}return null}function Ox(T,F,j,H,V){F.isScene!==!0&&(F=Et),E.resetTextureUnits();const _e=F.fog,Ee=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,ve=U===null?D.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Xe.workingColorSpace,Te=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,we=k.get(H.envMap||Ee,Te),Oe=H.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,je=!!j.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ce=!!j.morphAttributes.position,lt=!!j.morphAttributes.normal,Ct=!!j.morphAttributes.color;let bt=ci;H.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(bt=D.toneMapping);const dt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,qt=dt!==void 0?dt.length:0,Se=C.get(H),xn=A.state.lights;if(nt===!0&&(Be===!0||T!==z)){const ht=T===z&&H.id===W;Me.setState(H,T,ht)}let Ye=!1;H.version===Se.__version?(Se.needsLights&&Se.lightsStateVersion!==xn.state.version||Se.outputColorSpace!==ve||V.isBatchedMesh&&Se.batching===!1||!V.isBatchedMesh&&Se.batching===!0||V.isBatchedMesh&&Se.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Se.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Se.instancing===!1||!V.isInstancedMesh&&Se.instancing===!0||V.isSkinnedMesh&&Se.skinning===!1||!V.isSkinnedMesh&&Se.skinning===!0||V.isInstancedMesh&&Se.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Se.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Se.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Se.instancingMorph===!1&&V.morphTexture!==null||Se.envMap!==we||H.fog===!0&&Se.fog!==_e||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==Me.numPlanes||Se.numIntersection!==Me.numIntersection)||Se.vertexAlphas!==Oe||Se.vertexTangents!==je||Se.morphTargets!==Ce||Se.morphNormals!==lt||Se.morphColors!==Ct||Se.toneMapping!==bt||Se.morphTargetsCount!==qt||!!Se.lightProbeGrid!=A.state.lightProbeGridArray.length>0)&&(Ye=!0):(Ye=!0,Se.__version=H.version);let An=Se.currentProgram;Ye===!0&&(An=na(H,F,V),B&&H.isNodeMaterial&&B.onUpdateProgram(H,An,Se));let Zn=!1,zi=!1,Xr=!1;const ft=An.getUniforms(),Rt=Se.uniforms;if(me.useProgram(An.program)&&(Zn=!0,zi=!0,Xr=!0),H.id!==W&&(W=H.id,zi=!0),Se.needsLights){const ht=kx(A.state.lightProbeGridArray,V);Se.lightProbeGrid!==ht&&(Se.lightProbeGrid=ht,zi=!0)}if(Zn||z!==T){me.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ft.setValue(N,"projectionMatrix",T.projectionMatrix),ft.setValue(N,"viewMatrix",T.matrixWorldInverse);const Hi=ft.map.cameraPosition;Hi!==void 0&&Hi.setValue(N,ut.setFromMatrixPosition(T.matrixWorld)),st.logarithmicDepthBuffer&&ft.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ft.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),z!==T&&(z=T,zi=!0,Xr=!0)}if(Se.needsLights&&(xn.state.directionalShadowMap.length>0&&ft.setValue(N,"directionalShadowMap",xn.state.directionalShadowMap,E),xn.state.spotShadowMap.length>0&&ft.setValue(N,"spotShadowMap",xn.state.spotShadowMap,E),xn.state.pointShadowMap.length>0&&ft.setValue(N,"pointShadowMap",xn.state.pointShadowMap,E)),V.isSkinnedMesh){ft.setOptional(N,V,"bindMatrix"),ft.setOptional(N,V,"bindMatrixInverse");const ht=V.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),ft.setValue(N,"boneTexture",ht.boneTexture,E))}V.isBatchedMesh&&(ft.setOptional(N,V,"batchingTexture"),ft.setValue(N,"batchingTexture",V._matricesTexture,E),ft.setOptional(N,V,"batchingIdTexture"),ft.setValue(N,"batchingIdTexture",V._indirectTexture,E),ft.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&ft.setValue(N,"batchingColorTexture",V._colorsTexture,E));const Bi=j.morphAttributes;if((Bi.position!==void 0||Bi.normal!==void 0||Bi.color!==void 0)&&Ne.update(V,j,An),(zi||Se.receiveShadow!==V.receiveShadow)&&(Se.receiveShadow=V.receiveShadow,ft.setValue(N,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(Rt.envMapIntensity.value=F.environmentIntensity),Rt.dfgLUT!==void 0&&(Rt.dfgLUT.value=wT()),zi){if(ft.setValue(N,"toneMappingExposure",D.toneMappingExposure),Se.needsLights&&zx(Rt,Xr),_e&&H.fog===!0&&q.refreshFogUniforms(Rt,_e),q.refreshMaterialUniforms(Rt,H,Ie,We,A.state.transmissionRenderTarget[T.id]),Se.needsLights&&Se.lightProbeGrid){const ht=Se.lightProbeGrid;Rt.probesSH.value=ht.texture,Rt.probesMin.value.copy(ht.boundingBox.min),Rt.probesMax.value.copy(ht.boundingBox.max),Rt.probesResolution.value.copy(ht.resolution)}ll.upload(N,Sp(Se),Rt,E)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ll.upload(N,Sp(Se),Rt,E),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ft.setValue(N,"center",V.center),ft.setValue(N,"modelViewMatrix",V.modelViewMatrix),ft.setValue(N,"normalMatrix",V.normalMatrix),ft.setValue(N,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){const ht=H.uniformsGroups;for(let Hi=0,$r=ht.length;Hi<$r;Hi++){const Ep=ht[Hi];Q.update(Ep,An),Q.bind(Ep,An)}}return An}function zx(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Bx(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(T,F,j){const H=C.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),C.get(T.texture).__webglTexture=F,C.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:j,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){const j=C.get(T);j.__webglFramebuffer=F,j.__useDefaultFramebuffer=F===void 0};const Hx=N.createFramebuffer();this.setRenderTarget=function(T,F=0,j=0){U=T,Y=F,ee=j;let H=null,V=!1,_e=!1;if(T){const ve=C.get(T);if(ve.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(N.FRAMEBUFFER,ve.__webglFramebuffer),O.copy(T.viewport),$.copy(T.scissor),te=T.scissorTest,me.viewport(O),me.scissor($),me.setScissorTest(te),W=-1;return}else if(ve.__webglFramebuffer===void 0)E.setupRenderTarget(T);else if(ve.__hasExternalTextures)E.rebindTextures(T,C.get(T.texture).__webglTexture,C.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Oe=T.depthTexture;if(ve.__boundDepthTexture!==Oe){if(Oe!==null&&C.has(Oe)&&(T.width!==Oe.image.width||T.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(T)}}const Te=T.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(_e=!0);const we=C.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(we[F])?H=we[F][j]:H=we[F],V=!0):T.samples>0&&E.useMultisampledRTT(T)===!1?H=C.get(T).__webglMultisampledFramebuffer:Array.isArray(we)?H=we[j]:H=we,O.copy(T.viewport),$.copy(T.scissor),te=T.scissorTest}else O.copy(ae).multiplyScalar(Ie).floor(),$.copy(Re).multiplyScalar(Ie).floor(),te=Le;if(j!==0&&(H=Hx),me.bindFramebuffer(N.FRAMEBUFFER,H)&&me.drawBuffers(T,H),me.viewport(O),me.scissor($),me.setScissorTest(te),V){const ve=C.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,ve.__webglTexture,j)}else if(_e){const ve=F;for(let Te=0;Te<T.textures.length;Te++){const we=C.get(T.textures[Te]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Te,we.__webglTexture,j,ve)}}else if(T!==null&&j!==0){const ve=C.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ve.__webglTexture,j)}W=-1},this.readRenderTargetPixels=function(T,F,j,H,V,_e,Ee,ve=0){if(!(T&&T.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=C.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ee!==void 0&&(Te=Te[Ee]),Te){me.bindFramebuffer(N.FRAMEBUFFER,Te);try{const we=T.textures[ve],Oe=we.format,je=we.type;if(T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ve),!st.textureFormatReadable(Oe)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(je)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-H&&j>=0&&j<=T.height-V&&N.readPixels(F,j,H,V,L.convert(Oe),L.convert(je),_e)}finally{const we=U!==null?C.get(U).__webglFramebuffer:null;me.bindFramebuffer(N.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(T,F,j,H,V,_e,Ee,ve=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=C.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ee!==void 0&&(Te=Te[Ee]),Te)if(F>=0&&F<=T.width-H&&j>=0&&j<=T.height-V){me.bindFramebuffer(N.FRAMEBUFFER,Te);const we=T.textures[ve],Oe=we.format,je=we.type;if(T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ve),!st.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ce=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ce),N.bufferData(N.PIXEL_PACK_BUFFER,_e.byteLength,N.STREAM_READ),N.readPixels(F,j,H,V,L.convert(Oe),L.convert(je),0);const lt=U!==null?C.get(U).__webglFramebuffer:null;me.bindFramebuffer(N.FRAMEBUFFER,lt);const Ct=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ky(N,Ct,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ce),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,_e),N.deleteBuffer(Ce),N.deleteSync(Ct),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,j=0){const H=Math.pow(2,-j),V=Math.floor(T.image.width*H),_e=Math.floor(T.image.height*H),Ee=F!==null?F.x:0,ve=F!==null?F.y:0;E.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,j,0,0,Ee,ve,V,_e),me.unbindTexture()};const Vx=N.createFramebuffer(),Gx=N.createFramebuffer();this.copyTextureToTexture=function(T,F,j=null,H=null,V=0,_e=0){let Ee,ve,Te,we,Oe,je,Ce,lt,Ct;const bt=T.isCompressedTexture?T.mipmaps[_e]:T.image;if(j!==null)Ee=j.max.x-j.min.x,ve=j.max.y-j.min.y,Te=j.isBox3?j.max.z-j.min.z:1,we=j.min.x,Oe=j.min.y,je=j.isBox3?j.min.z:0;else{const Rt=Math.pow(2,-V);Ee=Math.floor(bt.width*Rt),ve=Math.floor(bt.height*Rt),T.isDataArrayTexture?Te=bt.depth:T.isData3DTexture?Te=Math.floor(bt.depth*Rt):Te=1,we=0,Oe=0,je=0}H!==null?(Ce=H.x,lt=H.y,Ct=H.z):(Ce=0,lt=0,Ct=0);const dt=L.convert(F.format),qt=L.convert(F.type);let Se;F.isData3DTexture?(E.setTexture3D(F,0),Se=N.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(E.setTexture2DArray(F,0),Se=N.TEXTURE_2D_ARRAY):(E.setTexture2D(F,0),Se=N.TEXTURE_2D),me.activeTexture(N.TEXTURE0),me.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),me.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),me.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);const xn=me.getParameter(N.UNPACK_ROW_LENGTH),Ye=me.getParameter(N.UNPACK_IMAGE_HEIGHT),An=me.getParameter(N.UNPACK_SKIP_PIXELS),Zn=me.getParameter(N.UNPACK_SKIP_ROWS),zi=me.getParameter(N.UNPACK_SKIP_IMAGES);me.pixelStorei(N.UNPACK_ROW_LENGTH,bt.width),me.pixelStorei(N.UNPACK_IMAGE_HEIGHT,bt.height),me.pixelStorei(N.UNPACK_SKIP_PIXELS,we),me.pixelStorei(N.UNPACK_SKIP_ROWS,Oe),me.pixelStorei(N.UNPACK_SKIP_IMAGES,je);const Xr=T.isDataArrayTexture||T.isData3DTexture,ft=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){const Rt=C.get(T),Bi=C.get(F),ht=C.get(Rt.__renderTarget),Hi=C.get(Bi.__renderTarget);me.bindFramebuffer(N.READ_FRAMEBUFFER,ht.__webglFramebuffer),me.bindFramebuffer(N.DRAW_FRAMEBUFFER,Hi.__webglFramebuffer);for(let $r=0;$r<Te;$r++)Xr&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,C.get(T).__webglTexture,V,je+$r),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,C.get(F).__webglTexture,_e,Ct+$r)),N.blitFramebuffer(we,Oe,Ee,ve,Ce,lt,Ee,ve,N.DEPTH_BUFFER_BIT,N.NEAREST);me.bindFramebuffer(N.READ_FRAMEBUFFER,null),me.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||C.has(T)){const Rt=C.get(T),Bi=C.get(F);me.bindFramebuffer(N.READ_FRAMEBUFFER,Vx),me.bindFramebuffer(N.DRAW_FRAMEBUFFER,Gx);for(let ht=0;ht<Te;ht++)Xr?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Rt.__webglTexture,V,je+ht):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Rt.__webglTexture,V),ft?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Bi.__webglTexture,_e,Ct+ht):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Bi.__webglTexture,_e),V!==0?N.blitFramebuffer(we,Oe,Ee,ve,Ce,lt,Ee,ve,N.COLOR_BUFFER_BIT,N.NEAREST):ft?N.copyTexSubImage3D(Se,_e,Ce,lt,Ct+ht,we,Oe,Ee,ve):N.copyTexSubImage2D(Se,_e,Ce,lt,we,Oe,Ee,ve);me.bindFramebuffer(N.READ_FRAMEBUFFER,null),me.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ft?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(Se,_e,Ce,lt,Ct,Ee,ve,Te,dt,qt,bt.data):F.isCompressedArrayTexture?N.compressedTexSubImage3D(Se,_e,Ce,lt,Ct,Ee,ve,Te,dt,bt.data):N.texSubImage3D(Se,_e,Ce,lt,Ct,Ee,ve,Te,dt,qt,bt):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,_e,Ce,lt,Ee,ve,dt,qt,bt.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,_e,Ce,lt,bt.width,bt.height,dt,bt.data):N.texSubImage2D(N.TEXTURE_2D,_e,Ce,lt,Ee,ve,dt,qt,bt);me.pixelStorei(N.UNPACK_ROW_LENGTH,xn),me.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ye),me.pixelStorei(N.UNPACK_SKIP_PIXELS,An),me.pixelStorei(N.UNPACK_SKIP_ROWS,Zn),me.pixelStorei(N.UNPACK_SKIP_IMAGES,zi),_e===0&&F.generateMipmaps&&N.generateMipmap(Se),me.unbindTexture()},this.initRenderTarget=function(T){C.get(T).__webglFramebuffer===void 0&&E.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?E.setTextureCube(T,0):T.isData3DTexture?E.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?E.setTexture2DArray(T,0):E.setTexture2D(T,0),me.unbindTexture()},this.resetState=function(){Y=0,ee=0,U=null,me.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),n.unpackColorSpace=Xe._getUnpackColorSpace()}}const u={bg:"#07090f",surface:"#0d1320",card:"#111827",border:"#1a2540",borderHi:"#2a3a5a",red:"#e51b3f",redL:"#ff4d6d",orange:"#ff8c42",yellow:"#ffd166",green:"#00f5a0",teal:"#00c9ff",purple:"#a855f7",amber:"#f59e0b",navy:"#3b82f6",white:"#f0f4ff",gray:"#64748b",grayDk:"#334155",grayLt:"#94a3b8"},RT=`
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
  ::-webkit-scrollbar-thumb{background:${u.borderHi};border-radius:99px}
  @media print{
    .no-print{display:none!important}
    canvas{display:none!important}
    body *{visibility:hidden}
    [data-report],[data-report] *{visibility:visible}
    [data-report]{position:absolute;top:0;left:0;width:100%;background:#07090f!important;-webkit-print-color-adjust:exact;color-adjust:exact}
  }
`,Js=[{id:1,cat:"🍔 Alimentação",q:"Com que frequência você come ultraprocessados?",sub:"(salgadinhos, fast food, macarrão instantâneo)",opts:[{t:"Raramente ou nunca",pts:0,risk:0},{t:"1–2x por semana",pts:10,risk:5},{t:"Quase todo dia",pts:20,risk:15},{t:"Todo dia, várias vezes",pts:30,risk:25}]},{id:11,cat:"🍔 Alimentação",q:"Você costuma pular o café da manhã antes da escola?",sub:"Pular refeições leva a escolhas piores depois",opts:[{t:"Nunca, como todo dia",pts:0,risk:0},{t:"Às vezes pulo",pts:8,risk:4},{t:"Frequentemente pulo",pts:16,risk:10},{t:"Quase nunca como de manhã",pts:24,risk:16}]},{id:12,cat:"🍔 Alimentação",q:"Na cantina da escola, o que você costuma pedir?",sub:"Escolhas no intervalo impactam sua saúde",opts:[{t:"Frutas ou sanduíche natural",pts:0,risk:0},{t:"Misto quente ou lanche simples",pts:8,risk:4},{t:"Salgado frito ou coxinha",pts:18,risk:12},{t:"Chips, chocolate ou biscoito recheado",pts:26,risk:18}]},{id:2,cat:"🧂 Sal",q:"Como você usa o sal nas refeições?",sub:"Incluindo sal de mesa e temperos prontos",opts:[{t:"Nunca adiciono sal extra",pts:0,risk:0},{t:"Às vezes coloco um pouco",pts:8,risk:5},{t:"Sempre coloco antes de provar",pts:20,risk:12},{t:"Adoro comida bem salgada",pts:30,risk:20}]},{id:13,cat:"🧂 Sal",q:"Com que frequência você come Miojo ou macarrão instantâneo?",sub:"1 pacote tem 75% do sal diário recomendado",opts:[{t:"Raramente ou nunca",pts:0,risk:0},{t:"1–2x por mês",pts:8,risk:5},{t:"1–2x por semana",pts:20,risk:14},{t:"Vários dias da semana",pts:30,risk:22}]},{id:14,cat:"🧂 Sal",q:"Você come salgadinhos de pacote com frequência?",sub:"Chips, Doritos e similares têm sódio oculto",opts:[{t:"Quase nunca",pts:0,risk:0},{t:"Só no final de semana",pts:8,risk:5},{t:"Várias vezes por semana",pts:18,risk:13},{t:"Todo dia",pts:28,risk:20}]},{id:3,cat:"🏃 Exercício",q:"Quantos dias por semana você faz atividade física?",sub:"(caminhada rápida, esporte, academia, dança...)",opts:[{t:"5 dias ou mais",pts:0,risk:0},{t:"3–4 dias",pts:5,risk:3},{t:"1–2 dias",pts:15,risk:10},{t:"Não faço atividade física",pts:25,risk:20}]},{id:15,cat:"🏃 Exercício",q:"Você participa ativamente das aulas de Educação Física?",sub:"EF na escola conta como atividade física!",opts:[{t:"Sim, jogo e me esforço sempre",pts:0,risk:0},{t:"Às vezes participo",pts:8,risk:5},{t:"Fico parado na maioria das aulas",pts:18,risk:12},{t:"Sempre fico de fora ou no celular",pts:26,risk:18}]},{id:4,cat:"😴 Sono",q:"Quantas horas você dorme por noite?",sub:"Adolescentes precisam de 8–10h",opts:[{t:"8–10 horas",pts:0,risk:0},{t:"7–8 horas",pts:5,risk:3},{t:"5–7 horas",pts:15,risk:12},{t:"Menos de 5 horas",pts:25,risk:20}]},{id:16,cat:"😴 Sono",q:"Você fica no celular depois de deitar para dormir?",sub:"A luz azul atrasa a produção de melatonina",opts:[{t:"Não, apago o celular antes de deitar",pts:0,risk:0},{t:"Fico uns 15 min só",pts:8,risk:5},{t:"Fico 1–2 horas deitado no celular",pts:18,risk:14},{t:"Fico até dormir, sem horário",pts:28,risk:22}]},{id:17,cat:"😴 Sono",q:"Como você se sente ao acordar para a escola?",sub:"Sono de qualidade = pressão arterial controlada",opts:[{t:"Descansado e pronto",pts:0,risk:0},{t:"Cansado, mas acordo bem",pts:6,risk:3},{t:"Precisando de muito mais sono",pts:16,risk:10},{t:"Exausto — durmo na aula às vezes",pts:26,risk:18}]},{id:5,cat:"📱 Tela",q:"Quantas horas parado usando telas por dia?",sub:"(celular, computador, TV — somando tudo)",opts:[{t:"Menos de 2 horas",pts:0,risk:0},{t:"2–4 horas",pts:8,risk:5},{t:"4–8 horas",pts:18,risk:12},{t:"Mais de 8 horas",pts:28,risk:18}]},{id:18,cat:"📱 Tela",q:"Quanto tempo você passa no TikTok, Instagram ou YouTube por dia?",sub:"Tempo de tela sedentário acumula risco",opts:[{t:"Menos de 1 hora",pts:0,risk:0},{t:"1–3 horas",pts:10,risk:6},{t:"3–5 horas",pts:20,risk:14},{t:"Mais de 5 horas",pts:30,risk:20}]},{id:6,cat:"😤 Estresse",q:"Seu nível de estresse e ansiedade:",sub:"Cortisol elevado = vasoconstrição = pressão alta",opts:[{t:"Tranquilo, raramente estresso",pts:0,risk:0},{t:"Estresso às vezes, passa logo",pts:8,risk:5},{t:"Estressado frequentemente",pts:20,risk:15},{t:"Ansiedade constante",pts:30,risk:22}]},{id:19,cat:"😤 Estresse",q:"Como provas, ENEM e trabalhos te afetam?",sub:"Estresse crônico por cobranças escolares eleva a PA",opts:[{t:"Fico nervoso mas passa logo",pts:0,risk:0},{t:"Tenho insônia perto das provas",pts:10,risk:7},{t:"Fico ansioso por semanas",pts:20,risk:15},{t:"Ansiedade constante ao longo do ano",pts:30,risk:22}]},{id:20,cat:"😤 Estresse",q:"Você tem conflitos frequentes com amigos, família ou no relacionamento?",sub:"Conflitos relacionais são fonte de estresse crônico",opts:[{t:"Relacionamentos tranquilos em geral",pts:0,risk:0},{t:"Alguns conflitos, mas resolvo",pts:8,risk:5},{t:"Conflitos frequentes me afetam bastante",pts:20,risk:13},{t:"Ambiente muito difícil no dia a dia",pts:30,risk:22}]},{id:7,cat:"⚖️ Peso",q:"Como está seu peso corporal?",sub:"Obesidade é o principal fator de HAS em adolescentes",opts:[{t:"Peso adequado",pts:0,risk:0},{t:"Levemente acima do ideal",pts:10,risk:8},{t:"Sobrepeso (médico comentou)",pts:22,risk:18},{t:"Obesidade diagnosticada",pts:35,risk:30}]},{id:21,cat:"⚖️ Peso",q:"Você já deixou de participar de atividades físicas por causa do seu peso?",sub:"Evitar movimento por autoestima cria ciclo negativo",opts:[{t:"Não, participo normalmente",pts:0,risk:0},{t:"Às vezes me sinto desconfortável mas vou",pts:8,risk:4},{t:"Frequentemente evito por causa disso",pts:20,risk:14},{t:"Sempre evito por causa do peso",pts:30,risk:22}]},{id:8,cat:"🧬 Família",q:"Alguém na sua família tem hipertensão?",sub:"Pai, mãe, avós, tios",opts:[{t:"Ninguém que eu saiba",pts:0,risk:0},{t:"Avós ou tios distantes",pts:10,risk:8},{t:"Pai ou mãe tem hipertensão",pts:20,risk:15},{t:"Pai E mãe têm hipertensão",pts:30,risk:25}]},{id:25,cat:"🧬 Família",q:"Você conhece o histórico de saúde dos seus avós?",sub:"Conhecer a história familiar é poder agir preventivamente",opts:[{t:"Sim, sei bem o histórico deles",pts:0,risk:0},{t:"Sei algumas coisas",pts:5,risk:3},{t:"Sei muito pouco",pts:12,risk:7},{t:"Não sei nada sobre isso",pts:18,risk:12}]},{id:9,cat:"🥤 Bebidas",q:"Frequência de energéticos ou refrigerantes?",sub:"Cafeína e açúcar em excesso elevam a pressão",opts:[{t:"Nunca ou raramente",pts:0,risk:0},{t:"Finais de semana",pts:8,risk:5},{t:"Várias vezes por semana",pts:18,risk:12},{t:"Todo dia",pts:28,risk:18}]},{id:22,cat:"🥤 Bebidas",q:"Com que frequência você toma energéticos (Monster, Red Bull)?",sub:"Cafeína em excesso eleva PA e frequência cardíaca",opts:[{t:"Nunca tomei",pts:0,risk:0},{t:"Raramente, em ocasiões especiais",pts:6,risk:3},{t:"Às vezes — antes de provas ou jogos",pts:18,risk:12},{t:"Regularmente, várias vezes por semana",pts:30,risk:22}]},{id:23,cat:"🥤 Bebidas",q:"Quanto refrigerante você consome por semana?",sub:"Açúcar + sódio do refrigerante = risco duplo",opts:[{t:"Quase nunca bebo",pts:0,risk:0},{t:"Só no final de semana",pts:8,risk:4},{t:"A maioria dos dias",pts:18,risk:12},{t:"Todo dia, como bebida principal",pts:28,risk:20}]},{id:10,cat:"🩺 Saúde",q:"Você já mediu sua pressão arterial?",sub:"75% dos adolescentes hipertensos não sabem",opts:[{t:"Sim, regularmente — normal",pts:0,risk:0},{t:"Medi uma vez, estava normal",pts:5,risk:3},{t:"Nunca medi na vida",pts:15,risk:10},{t:"Sim, e já tive valores altos",pts:35,risk:30}]},{id:24,cat:"🩺 Saúde",q:"Você faz acompanhamento médico pelo menos 1x por ano?",sub:"Check-up periódico detecta pressão alta silenciosa",opts:[{t:"Sim, vou ao médico todo ano",pts:0,risk:0},{t:"Só quando estou doente",pts:10,risk:6},{t:"Fui ao médico uma vez, faz tempo",pts:18,risk:12},{t:"Nunca fui com regularidade",pts:28,risk:20}]},{id:26,cat:"🍔 Alimentação",q:"Depois da escola, qual lanche aparece mais na sua rotina?",sub:"O lanche da tarde pode virar hábito de risco ou proteção",opts:[{t:"Fruta, iogurte ou comida de verdade",pts:0,risk:0},{t:"Pão ou lanche simples",pts:7,risk:4},{t:"Biscoito recheado ou salgadinho",pts:18,risk:12},{t:"Fast food ou fritura quase sempre",pts:28,risk:20}]},{id:27,cat:"🍔 Alimentação",q:"Quantas vezes por semana você come comida de fast food?",sub:"Hambúrguer, batata frita, pizza, nuggets e similares",opts:[{t:"Quase nunca",pts:0,risk:0},{t:"1 vez por semana",pts:8,risk:5},{t:"2–3 vezes por semana",pts:18,risk:13},{t:"4 vezes ou mais",pts:30,risk:22}]},{id:28,cat:"🧂 Sal",q:"Você costuma usar temperos prontos em casa?",sub:"Caldo em cubo, sachês e molhos prontos podem ter muito sódio",opts:[{t:"Quase nunca usamos",pts:0,risk:0},{t:"Às vezes",pts:8,risk:5},{t:"Na maioria das refeições",pts:18,risk:13},{t:"Sempre, em tudo",pts:28,risk:20}]},{id:29,cat:"🧂 Sal",q:"Você lê no rótulo se o alimento tem muito sódio?",sub:"Olhar o rótulo ajuda a escolher melhor",opts:[{t:"Sim, olho com frequência",pts:0,risk:0},{t:"Às vezes olho",pts:6,risk:3},{t:"Quase nunca olho",pts:14,risk:9},{t:"Nem sei onde ver isso",pts:22,risk:15}]},{id:30,cat:"🏃 Exercício",q:"No fim de semana, você costuma se movimentar?",sub:"Vale caminhada, dança, bike, futebol, vôlei ou qualquer esporte",opts:[{t:"Sim, quase sempre",pts:0,risk:0},{t:"Às vezes",pts:7,risk:4},{t:"Raramente",pts:16,risk:11},{t:"Fico parado quase o tempo todo",pts:25,risk:18}]},{id:31,cat:"🏃 Exercício",q:"Como você vai para a escola ou lugares próximos?",sub:"Pequenos deslocamentos também contam como movimento",opts:[{t:"Vou a pé ou de bicicleta quando dá",pts:0,risk:0},{t:"Misturo caminhada e transporte",pts:6,risk:3},{t:"Quase sempre vou sentado em transporte",pts:14,risk:9},{t:"Evito andar até distâncias curtas",pts:24,risk:17}]},{id:32,cat:"😴 Sono",q:"Seu horário de dormir muda muito entre semana e fim de semana?",sub:"Rotina irregular bagunça sono e estresse",opts:[{t:"Quase não muda",pts:0,risk:0},{t:"Muda 1–2 horas",pts:6,risk:4},{t:"Muda 3–4 horas",pts:16,risk:11},{t:"Viro a noite com frequência",pts:28,risk:21}]},{id:33,cat:"😴 Sono",q:"Você toma cafeína à noite?",sub:"Café, energético, refrigerante cola ou pré-treino",opts:[{t:"Não tomo à noite",pts:0,risk:0},{t:"Raramente",pts:6,risk:3},{t:"Algumas noites por semana",pts:16,risk:11},{t:"Quase toda noite",pts:26,risk:18}]},{id:34,cat:"📱 Tela",q:"Você faz pausas quando passa muito tempo sentado?",sub:"Levantar por poucos minutos já ajuda a quebrar o sedentarismo",opts:[{t:"Sim, levanto bastante",pts:0,risk:0},{t:"Às vezes lembro",pts:7,risk:4},{t:"Quase nunca lembro",pts:16,risk:11},{t:"Fico horas sem levantar",pts:26,risk:18}]},{id:35,cat:"📱 Tela",q:"Durante refeições, você costuma comer olhando tela?",sub:"Comer distraído pode aumentar quantidade e escolhas ruins",opts:[{t:"Quase nunca",pts:0,risk:0},{t:"Às vezes",pts:6,risk:3},{t:"Na maioria das refeições",pts:15,risk:10},{t:"Sempre como com tela",pts:24,risk:16}]},{id:36,cat:"😤 Estresse",q:"Quando você fica estressado, como costuma lidar?",sub:"Estratégias de alívio influenciam coração e pressão",opts:[{t:"Converso, respiro ou faço algo saudável",pts:0,risk:0},{t:"Ouço música ou tento descansar",pts:5,risk:3},{t:"Desconto em comida/tela",pts:16,risk:11},{t:"Guardo tudo e fico muito ansioso",pts:26,risk:19}]},{id:37,cat:"😤 Estresse",q:"Você sente pressão para dar conta de tudo?",sub:"Escola, futuro, família, aparência e redes sociais",opts:[{t:"Raramente",pts:0,risk:0},{t:"Às vezes",pts:7,risk:4},{t:"Frequentemente",pts:18,risk:13},{t:"Quase todos os dias",pts:28,risk:21}]},{id:38,cat:"⚖️ Peso",q:"Você percebe ganho de peso nos últimos meses?",sub:"Mudanças rápidas podem indicar rotina desregulada",opts:[{t:"Não, está estável",pts:0,risk:0},{t:"Pouco, sem grande mudança",pts:6,risk:4},{t:"Sim, ganhei um pouco",pts:16,risk:11},{t:"Ganhei bastante peso",pts:28,risk:20}]},{id:39,cat:"⚖️ Peso",q:"Como você se sente com fôlego em escadas ou jogos?",sub:"Fôlego baixo pode sinalizar sedentarismo e peso em excesso",opts:[{t:"Subo/jogo bem",pts:0,risk:0},{t:"Canso um pouco",pts:7,risk:4},{t:"Canso rápido",pts:17,risk:12},{t:"Evito porque fico sem ar",pts:28,risk:21}]},{id:40,cat:"🧬 Família",q:"Alguém da sua família teve AVC ou infarto cedo?",sub:"Homens antes de 55 anos ou mulheres antes de 65 anos",opts:[{t:"Não que eu saiba",pts:0,risk:0},{t:"Parente distante",pts:8,risk:5},{t:"Avô/avó ou tio/tia",pts:18,risk:13},{t:"Pai, mãe ou irmão/irmã",pts:30,risk:24}]},{id:41,cat:"🧬 Família",q:"Na sua casa, as pessoas falam sobre pressão alta e saúde?",sub:"Conversar ajuda a descobrir riscos escondidos",opts:[{t:"Sim, falamos e acompanhamos",pts:0,risk:0},{t:"Falamos às vezes",pts:5,risk:3},{t:"Quase nunca falamos",pts:12,risk:8},{t:"Ninguém sabe ou evita o assunto",pts:20,risk:14}]},{id:42,cat:"🥤 Bebidas",q:"O que você costuma beber nas refeições?",sub:"Trocar bebida açucarada por água faz diferença",opts:[{t:"Água na maioria das vezes",pts:0,risk:0},{t:"Suco natural às vezes",pts:6,risk:3},{t:"Refrigerante ou suco de caixinha",pts:18,risk:12},{t:"Bebida doce quase sempre",pts:28,risk:20}]},{id:43,cat:"🥤 Bebidas",q:"Você usa pré-treino ou estimulante para estudar/treinar?",sub:"Estimulantes podem subir pressão e batimentos",opts:[{t:"Nunca uso",pts:0,risk:0},{t:"Usei uma ou duas vezes",pts:8,risk:5},{t:"Uso em semanas puxadas",pts:20,risk:14},{t:"Uso com frequência",pts:32,risk:24}]},{id:44,cat:"🩺 Saúde",q:"Se você medisse pressão alta uma vez, o que faria?",sub:"A atitude certa evita susto e atraso",opts:[{t:"Repetiria e procuraria orientação",pts:0,risk:0},{t:"Avisaria alguém, mas sem pressa",pts:6,risk:4},{t:"Ignoraria se eu estivesse bem",pts:18,risk:13},{t:"Tomaria remédio de outra pessoa",pts:32,risk:24}]},{id:45,cat:"🩺 Saúde",q:"Você sabe onde medir pressão perto de casa?",sub:"UBS, farmácia e ações de saúde podem ajudar",opts:[{t:"Sim, sei exatamente onde",pts:0,risk:0},{t:"Tenho uma ideia",pts:5,risk:3},{t:"Não sei direito",pts:14,risk:9},{t:"Nunca pensei nisso",pts:22,risk:15}]}];function tf(t){const e=[...t];for(let n=e.length-1;n>0;n--){const i=Math.floor(Math.random()*(n+1));[e[n],e[i]]=[e[i],e[n]]}return e}function PT(){const t={};Js.forEach(i=>{t[i.cat]||(t[i.cat]=[]),t[i.cat].push(i)});const e=Object.keys(t),n=[];return e.forEach(i=>{const r=tf(t[i]);n.push(r[0])}),tf(n).slice(0,10)}const Lm=[{min:0,max:15,title:"HERÓI CARDIOVASCULAR",emoji:"🦸",color:u.green,rank:"S",rankColor:"#ffd700",desc:"Seus hábitos são um escudo pro seu coração!",tip:"Monitore a pressão 1x/ano. Você é o exemplo!"},{min:16,max:30,title:"GUARDIÃO DA PRESSÃO",emoji:"⚔️",color:u.teal,rank:"A",rankColor:u.teal,desc:"Você está bem, mas alguns hábitos podem melhorar.",tip:"Foco nos pontos que pesaram mais. Pequenas mudanças = grande diferença."},{min:31,max:50,title:"GUERREIRO EM RISCO",emoji:"⚠️",color:u.yellow,rank:"B",rankColor:u.yellow,desc:"Zona de atenção. Seus hábitos constroem risco silencioso.",tip:"Meça sua pressão esta semana. Mude o que marcou mais pontos."},{min:51,max:70,title:"PRESSÃO NO LIMITE",emoji:"🔴",color:u.orange,rank:"C",rankColor:u.orange,desc:"Múltiplos fatores de risco se acumulando.",tip:"Procure um médico para medir sua pressão. Ação agora!"},{min:71,max:100,title:"ZONA DE PERIGO",emoji:"💀",color:u.red,rank:"D",rankColor:u.red,desc:"Combinação de alto risco. Atenção urgente.",tip:"Marque consulta médica esta semana."}],IT=[{name:"Pedro_RS",score:95,risk:8,avatar:"🦸"},{name:"Ana_Fit",score:92,risk:10,avatar:"💪"},{name:"Gabs2k",score:88,risk:14,avatar:"🎮"},{name:"Ju_Saúde",score:85,risk:17,avatar:"🌟"},{name:"Breno_SP",score:80,risk:22,avatar:"🏋️"},{name:"Carol_RJ",score:74,risk:28,avatar:"🎯"},{name:"Leo_MG",score:68,risk:34,avatar:"🔥"},{name:"Malu_BA",score:62,risk:40,avatar:"⚡"}];function cp(t){return Lm.find(e=>t>=e.min&&t<=e.max)||Lm[0]}function DT(t,e){const n=t.reduce((r,o)=>r+((o==null?void 0:o.risk)||0),0),i=(e||Js).reduce((r,o)=>r+Math.max(...o.opts.map(s=>s.risk)),0);return Math.min(100,Math.round(n/i*100))}function LT(t,e){const n=t.reduce((r,o)=>r+((o==null?void 0:o.pts)||0),0),i=(e||Js).reduce((r,o)=>r+Math.max(...o.opts.map(s=>s.pts)),0);return Math.max(0,Math.round(100-n/i*100))}const up=[{id:"hypertension",label:"Hipertensão arterial",icon:"💉",weight:15},{id:"diabetes",label:"Diabetes mellitus",icon:"🩸",weight:12},{id:"dyslipidemia",label:"Colesterol alto",icon:"🫀",weight:10},{id:"smoking",label:"Fumante / ex-fumante",icon:"🚬",weight:14},{id:"obesity",label:"Obesidade",icon:"⚖️",weight:10},{id:"sedentary",label:"Sedentarismo",icon:"🛋️",weight:8},{id:"heartAttack",label:"Infarto do miocárdio",icon:"💔",weight:20},{id:"stroke",label:"AVC / derrame",icon:"🧠",weight:18},{id:"heartFailure",label:"Insuf. cardíaca",icon:"🫁",weight:15},{id:"earlyCAD",label:"Doença cardíaca < 55a",icon:"⚡",weight:22},{id:"alcoholism",label:"Álcool excessivo",icon:"🍺",weight:8},{id:"kidneyDisease",label:"Doença renal",icon:"🫘",weight:10}],Ai=[{id:"father",label:"Pai",icon:"👨",gw:1.4,side:"direto"},{id:"mother",label:"Mãe",icon:"👩",gw:1.4,side:"direto"},{id:"grandpa",label:"Avô",icon:"👴",gw:.8,side:"paterno"},{id:"grandma",label:"Avó",icon:"👵",gw:.8,side:"materno"},{id:"brother",label:"Irmão",icon:"👦",gw:1.2,side:"direto"},{id:"sister",label:"Irmã",icon:"👧",gw:1.2,side:"direto"}];function ac(t,e){if(!t||!t.length)return{level:"baixo",color:u.green,label:"Baixo",score:0};const n=t.reduce((o,s)=>{const a=up.find(l=>l.id===s);return o+(a?a.weight:0)},0),i=e>=60?1.3:e>=45?1.1:1,r=Math.min(100,Math.round(n*i));return r>=60?{level:"muito_alto",color:u.red,label:"Muito Alto",score:r}:r>=40?{level:"alto",color:u.orange,label:"Alto",score:r}:r>=20?{level:"moderado",color:u.yellow,label:"Moderado",score:r}:{level:"baixo",color:u.green,label:"Baixo",score:r}}function Nx(t){let e=0,n=0;return t.forEach(i=>{const r=Ai.find(s=>s.id===i.id);if(!r||!i.factors||!i.factors.length)return;const{score:o}=ac(i.factors,i.age||50);e+=o*r.gw,n+=100*r.gw}),n?Math.min(100,Math.round(e/n*100)):0}function nf(t,e=0){const n=t.length,i=t.filter(r=>r.factors&&r.factors.length>0).length;return Math.min(60,n*10)+Math.min(40,i*8)+Math.min(40,e*10)}const Lr=[{id:1,type:"open",icon:"🏃",category:"Exercício",categoryColor:u.green,question:"Como você evitaria pressão alta através da atividade física?",subtitle:"Descreva o que faria no dia a dia para se mover mais.",hint:"Pense em frequência, tipo de exercício e quanto tempo...",keywords:["exercício","exercício físico","atividade física","caminhar","caminhada","correr","corrida","esporte","academia","nadar","natação","dançar","dança","pedalar","bicicleta","ginástica","30 minutos","150 minutos","aeróbico","treinar","treino","musculação","futebol","vôlei","basquete","handebol","tênis","yoga","pilates","movimento"],minKeywords:1,points:25,bonusKeywords:["150 minutos","aeróbico","30 minutos","5 dias","atividade física","exercício físico"],bonusPoints:10,tip:"💡 A OMS recomenda 150 min/semana de atividade aeróbica. Isso equivale a 30 min por dia, 5 dias na semana!",perfect:"🏆 Resposta clínica! Exatamente o que os guidelines recomendam."},{id:2,type:"open",icon:"🥗",category:"Alimentação",categoryColor:u.yellow,question:"Que mudanças na alimentação ajudam a prevenir hipertensão?",subtitle:"O que você cortaria ou adicionaria no prato?",hint:"Pense em sal, frutas, vegetais, ultraprocessados...",keywords:["sal","sódio","fruta","frutas","vegetal","vegetais","verdura","verduras","dieta","alimentação","saudável","ultraprocessado","ultraprocessados","processado","refrigerante","açúcar","potássio","banana","feijão","grão","integral","fibra","fibras","menos sal","pouco sal","sem sal","tempero natural","DASH","mediterrânea","legumes","proteína","peixe","ômega"],minKeywords:1,points:25,bonusKeywords:["sódio","potássio","DASH","ultraprocessado","menos sal","sem sal","sódio"],bonusPoints:10,tip:"💡 A dieta DASH (Dietary Approaches to Stop Hypertension) reduz a PA em até 11 mmHg. Rica em frutas, vegetais e pobre em sódio.",perfect:"🏆 Você mencionou os pilares da dieta anti-hipertensiva!"},{id:3,type:"open",icon:"😴",category:"Sono & Estresse",categoryColor:u.teal,question:"Como o sono e o controle do estresse protegem seu coração?",subtitle:"O que você faria para dormir melhor e se estressar menos?",hint:"Pense em rotina, tempo de tela, técnicas de relaxamento...",keywords:["dormir","sono","descanso","horas de sono","8 horas","relaxar","relaxamento","meditação","meditar","respiração","ansiedade","estresse","stress","desligar","celular","tela","rotina","hora de dormir","descansar","calma","yoga","mindfulness","conversar","psicólogo","terapia","natureza","lazer","hobby","música","pausas","descompressão"],minKeywords:1,points:25,bonusKeywords:["8 horas","meditação","mindfulness","estresse","ansiedade","respiração","rotina"],bonusPoints:10,tip:"💡 Cada hora de sono a menos aumenta a PA sistólica em ~2 mmHg. Dormir 8h reduz o risco cardiovascular em 34%.",perfect:"🏆 Perfeito! Sono e gestão do estresse são pilares da saúde cardiovascular."},{id:4,type:"open",icon:"🚭",category:"Hábitos Tóxicos",categoryColor:u.orange,question:"Quais substâncias ou hábitos você evitaria para proteger sua pressão?",subtitle:"O que faz mal ao coração e às artérias?",hint:"Pense em cigarro, álcool, energéticos, drogas...",keywords:["cigarro","fumar","fumo","tabaco","álcool","bebida","beber","energético","energéticos","cafeína","droga","drogas","substância","vício","cocaína","anfetamina","corticoide","anabolizante","sal","sódio","gordura","trans","açúcar","refrigerante","tóxico","prejudicial","fazer mal","evitar","parar de fumar","não fumar","não beber"],minKeywords:1,points:25,bonusKeywords:["tabaco","cigarro","álcool","energético","anabolizante","não fumar","parar de fumar"],bonusPoints:10,tip:"💡 Fumar aumenta imediatamente a PA em 10–20 mmHg. Cada cigarro = artérias contraídas por 30 minutos.",perfect:"🏆 Você conhece os vilões cardiovasculares!"},{id:5,type:"open",icon:"👥",category:"Aliados",categoryColor:u.purple,question:"Quem são seus ALIADOS nessa batalha contra a hipertensão?",subtitle:"Cite pessoas, profissionais e recursos que podem te ajudar.",hint:"Pense em pessoas ao redor, profissionais de saúde, ambientes...",keywords:["médico","cardiologista","pediatra","enfermeiro","enfermeira","nutricionista","psicólogo","professor","educador físico","personal","família","pais","mãe","pai","amigos","amigo","equipe","escola","posto de saúde","UBS","SUS","academia","time","parceiro","parceira","apoio","parceria","rede","comunidade","app","tecnologia","PressãoCheck","farmacêutico"],minKeywords:1,points:30,bonusKeywords:["médico","cardiologista","nutricionista","educador físico","família","psicólogo","UBS","SUS"],bonusPoints:15,tip:"💡 Aliados-chave: médico/pediatra (triagem), nutricionista (dieta), educador físico (exercício), família (ambiente saudável) e você mesmo!",perfect:"🏆 Excelente! Saúde é trabalho de equipe."},{id:6,type:"open",icon:"📊",category:"Monitoramento",categoryColor:u.amber,question:"Como você monitoraria sua pressão e saberia se está em risco?",subtitle:"Quais ferramentas ou atitudes usaria para se monitorar?",hint:"Pense em medição regular, sinais de alerta, check-up...",keywords:["medir","medição","medir pressão","esfigmomanômetro","aparelho","MRPA","monitorar","acompanhar","check-up","consulta","médico","exame","sangue","colesterol","glicemia","diagnóstico","sinais","sintoma","dor de cabeça","tontura","visão","borrada","app","aplicativo","tecnologia","wearable","smartwatch","regularmente","anual","semestral","frequente","histórico","registro","anotar"],minKeywords:1,points:30,bonusKeywords:["MRPA","esfigmomanômetro","medir pressão","check-up","monitorar","regularmente","app"],bonusPoints:15,tip:"💡 O MRPA (Monitorização Residencial) é o padrão-ouro para adolescentes: 3 medições manhã e noite por 5 dias.",perfect:"🏆 Você domina o monitoramento cardiovascular!"},{id:7,type:"open",icon:"🧠",category:"Educação",categoryColor:u.navy,question:"Como você ensinaria outras pessoas sobre hipertensão?",subtitle:"Como espalharia essa informação? O que contaria?",hint:"Pense em redes sociais, conversas, escola, família...",keywords:["redes sociais","instagram","tiktok","youtube","compartilhar","postar","falar","conversar","ensinar","explicar","escola","aula","família","amigos","palestra","vídeo","conteúdo","educação","informar","conscientizar","campanha","post","história","story","viral","prevenção","consciência","alertar","divulgar","blog","podcast"],minKeywords:1,points:20,bonusKeywords:["instagram","tiktok","redes sociais","escola","conscientizar","campanha","prevenção"],bonusPoints:10,tip:"💡 Conteúdo educativo nas redes sociais é uma das formas mais eficazes de prevenção em saúde para adolescentes!",perfect:"🏆 Agente de saúde em ação!"}],Go=[{id:"medic",name:"Dr. Coração",icon:"👨‍⚕️",color:u.teal,power:"Reduz risco herdado em 20%",unlockWords:["médico","cardiologista","pediatra","clínico"],desc:"O médico é a âncora. Ele diagnostica, trata e acompanha."},{id:"nutri",name:"Nutricionista",icon:"🥗",color:u.green,power:"Bônus +15 pts na alimentação",unlockWords:["nutricionista","dieta","alimentação","DASH","nutrição"],desc:"A dieta certa é remédio. O nutricionista é seu aliado alimentar."},{id:"prof",name:"Prof. Educação Física",icon:"🏋️",color:u.orange,power:"Bônus +15 pts no exercício",unlockWords:["educador físico","personal","professor","academia","treino","esporte"],desc:"Movimento é medicina. Prescrição de exercício é clínica."},{id:"psico",name:"Psicólogo",icon:"🧠",color:u.purple,power:"Reduz pontuação de estresse",unlockWords:["psicólogo","terapia","saúde mental","ansiedade","mindfulness","meditação"],desc:"Estresse crônico mata silenciosamente. Cuidado mental = cuidado cardiovascular."},{id:"family",name:"Família Saudável",icon:"👨‍👩‍👧",color:u.amber,power:"Bônus +20 pts no total",unlockWords:["família","pais","mãe","pai","apoio","casa","lar"],desc:"Ambiente familiar saudável é o maior protetor cardiovascular."},{id:"school",name:"Escola Aliada",icon:"🏫",color:u.navy,power:"Multiplica pontos ×1.5",unlockWords:["escola","professor","aula","educação","UBS","posto","comunidade"],desc:"A escola como espaço terapêutico: onde prevenção escala."}];function rf(t,e){const n=t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""),i=[];return e.forEach(r=>{const o=r.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");n.includes(o)&&i.push(r)}),i}function NT(t){const e=[];return Go.forEach(n=>{rf(t,n.unlockWords).length>0&&e.push(n.id)}),e}function et({children:t,onClick:e,color:n=u.teal,outline:i,disabled:r,style:o={},size:s="md"}){const a=s==="sm"?"6px 12px":s==="lg"?"16px 24px":"10px 18px",l=s==="sm"?12:s==="lg"?17:14,c=h=>{if(r)return;rt.click();const m=h.currentTarget,p=document.createElement("span"),x=m.getBoundingClientRect(),_=Math.max(x.width,x.height)*2;p.style.cssText=`position:absolute;width:${_}px;height:${_}px;border-radius:50%;background:${i?n+"55":"#ffffff44"};left:${h.clientX-x.left-_/2}px;top:${h.clientY-x.top-_/2}px;animation:ripple .55s ease forwards;pointer-events:none;z-index:0`,m.appendChild(p),setTimeout(()=>p.remove(),560),e&&e(h)};return d.jsx("button",{onClick:c,disabled:r,style:{padding:a,fontSize:l,fontWeight:800,letterSpacing:.5,background:i?"transparent":n,color:i?n:"#000",border:`2px solid ${n}`,borderRadius:11,opacity:r?.45:1,boxShadow:i?"none":`0 0 16px ${n}44`,position:"relative",overflow:"hidden",...o},onMouseEnter:h=>{r||(h.currentTarget.style.transform="scale(1.04)",h.currentTarget.style.boxShadow=`0 0 28px ${n}77`)},onMouseLeave:h=>{h.currentTarget.style.transform="scale(1)",h.currentTarget.style.boxShadow=i?"none":`0 0 16px ${n}44`},children:t})}function gn({label:t,color:e}){return d.jsx("span",{style:{background:`${e}22`,color:e,border:`1px solid ${e}55`,borderRadius:20,padding:"2px 10px",fontSize:11,fontWeight:800,letterSpacing:1.5,textTransform:"uppercase"},children:t})}function ea({color:t,label:e}){return d.jsx("div",{style:{background:`${t}22`,border:`2px solid ${t}`,borderRadius:8,padding:"3px 10px",color:t,fontSize:12,fontWeight:900,boxShadow:`0 0 10px ${t}44`,whiteSpace:"nowrap"},children:e})}function hr({value:t,max:e=100,color:n,h:i=6}){const r=Math.min(100,t/e*100);return d.jsxs("div",{style:{width:"100%",height:i,background:u.border,borderRadius:99,overflow:"hidden",position:"relative",boxShadow:`inset 0 0 0 1px ${n}22`},children:[d.jsx("div",{style:{width:`${r}%`,height:"100%",background:`linear-gradient(90deg,${n}99,${n},#fff,${n})`,backgroundSize:"220% 100%",borderRadius:99,transition:"width .7s cubic-bezier(.4,0,.2,1)",boxShadow:`0 0 14px ${n}cc`,animation:"shimmer 1.5s linear infinite"}}),r>0&&d.jsx("div",{style:{position:"absolute",left:`calc(${r}% - 7px)`,top:"50%",width:14,height:14,borderRadius:"50%",background:n,transform:"translateY(-50%)",boxShadow:`0 0 18px ${n}`,animation:"auraPulse 1.2s ease infinite"}})]})}function UT({on:t,onToggle:e}){return d.jsx("button",{onClick:e,title:t?"Desligar som":"Ligar som",style:{position:"fixed",right:14,bottom:14,zIndex:500,display:"flex",alignItems:"center",justifyContent:"center",width:44,height:44,borderRadius:12,background:t?`${u.teal}22`:u.surface,border:`1px solid ${t?u.teal:u.borderHi}`,color:t?u.teal:u.gray,boxShadow:t?`0 0 20px ${u.teal}44`:"none",fontSize:19},children:t?"🔊":"🔇"})}function FT({color:t,label:e}){return d.jsxs("div",{"aria-hidden":"true",style:{position:"fixed",inset:0,zIndex:0,pointerEvents:"none",overflow:"hidden"},children:[d.jsx("div",{style:{position:"absolute",left:"50%",top:70,width:360,height:360,borderRadius:"50%",background:`radial-gradient(circle,${t}26 0%,${t}10 42%,transparent 70%)`,filter:"blur(4px)",transform:"translateX(-50%)",animation:"auraPulse 3s ease infinite"}}),d.jsx("div",{style:{position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,transparent,${t},transparent)`,animation:"beatLine 2.8s linear infinite",opacity:.7}}),d.jsx("div",{style:{position:"absolute",left:14,top:86,color:`${t}55`,fontFamily:"Impact,sans-serif",fontSize:10,letterSpacing:3,textTransform:"uppercase",writingMode:"vertical-rl"},children:e})]})}function Ux({icon:t,title:e,body:n,color:i,children:r}){return d.jsxs("div",{style:{background:`linear-gradient(135deg,${i}16,${u.teal}0f)`,border:`1px solid ${i}55`,borderRadius:18,padding:20,textAlign:"center",position:"relative",overflow:"hidden",animation:"unlockGlow .55s cubic-bezier(.34,1.56,.64,1)"},children:[d.jsx("div",{style:{position:"absolute",inset:0,background:`linear-gradient(90deg,transparent,${i}22,transparent)`,animation:"neonSweep 1.6s ease .2s both"}}),d.jsxs("div",{style:{position:"relative"},children:[d.jsx("div",{style:{fontSize:40,marginBottom:8,animation:"float 2s ease infinite"},children:t}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:16,letterSpacing:4,color:i,marginBottom:6},children:e}),d.jsx("p",{style:{color:u.grayLt,fontSize:14,lineHeight:1.6,margin:"0 0 14px"},children:n}),r]})]})}function pi({target:t,suffix:e="",duration:n=1200}){const[i,r]=pe.useState(0);return pe.useEffect(()=>{let o=null;const s=a=>{o||(o=a);const l=Math.min((a-o)/n,1);r(Math.round((1-Math.pow(1-l,3))*t)),l<1&&requestAnimationFrame(s)};requestAnimationFrame(s)},[t]),d.jsxs(d.Fragment,{children:[i,e]})}function kT({module:t,score:e,onBack:n}){const i={1:u.red,2:u.amber,3:u.green,4:u.red,5:u.orange,6:u.teal,quiz:u.purple},r={1:"❤️",2:"🧬",3:"🛡️",4:"🔍",5:"⚠️",6:"🏥",quiz:"🎯"},o={1:"Pressão Quest",2:"Missão Família",3:"Batalha da Prevenção",4:"Caçador de Sintomas",5:"Consequências",6:"Como Ajudar",quiz:"Quiz Final"},s=i[t]||u.white;return d.jsxs("div",{style:{position:"sticky",top:0,zIndex:200,background:`${u.bg}ee`,backdropFilter:"blur(20px)",borderBottom:`1px solid ${u.border}`,padding:"11px 14px",display:"flex",alignItems:"center",gap:10},children:[n&&d.jsx("button",{onClick:n,style:{background:"transparent",border:`1px solid ${u.border}`,borderRadius:8,padding:"4px 10px",color:u.gray,fontSize:12},children:"←"}),d.jsx("span",{style:{fontSize:18},children:r[t]}),d.jsx("span",{style:{fontFamily:"Impact,sans-serif",fontSize:16,letterSpacing:3,background:`linear-gradient(135deg,${s},${s}aa)`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"},children:o[t]}),d.jsxs("span",{style:{marginLeft:"auto",color:u.yellow,fontWeight:800,fontSize:14},children:["⭐ ",e]})]})}function OT({moduleColor:t}){const e=pe.useRef(null),n=pe.useRef(null);return pe.useEffect(()=>{const i=e.current;if(!i)return;const r=new fS,o=new In(60,window.innerWidth/window.innerHeight,.1,100);o.position.z=10;const s=new CT({canvas:i,alpha:!0,antialias:!1});s.setSize(window.innerWidth,window.innerHeight),s.setPixelRatio(Math.min(window.devicePixelRatio,2));const a=420,l=new Float32Array(a*3),c=new Float32Array(a*3),h=new Float32Array(a),m=new Float32Array(a),p=new Float32Array(a),x=new Je(t||"#e51b3f"),_=x.clone();for(let A=0;A<a;A++)l[A*3]=(Math.random()-.5)*22,l[A*3+1]=(Math.random()-.5)*22,l[A*3+2]=-1+Math.random()*-9,h[A]=.008+Math.random()*.022,m[A]=Math.random()*Math.PI*2,p[A]=.12+Math.random()*.88,c[A*3]=x.r*p[A],c[A*3+1]=x.g*p[A],c[A*3+2]=x.b*p[A];const y=new Kn;y.setAttribute("position",new Un(l,3)),y.setAttribute("color",new Un(c,3));const g=new yx({size:.18,vertexColors:!0,transparent:!0,opacity:.75,sizeAttenuation:!0}),f=new MS(y,g);r.add(f),n.current={scene:r,camera:o,renderer:s,geo:y,mat:g,positions:l,colors:c,velY:h,phases:m,brightnesses:p,COUNT:a,currentCol:_};let v,S=0;const M=()=>{v=requestAnimationFrame(M),S++;const A=y.attributes.position.array;for(let R=0;R<a;R++)A[R*3+1]+=h[R],A[R*3]+=Math.sin(S*.012+m[R])*.003,A[R*3+1]>12&&(A[R*3+1]=-12,A[R*3]=(Math.random()-.5)*22);y.attributes.position.needsUpdate=!0,s.render(r,o)};M();const w=()=>{o.aspect=window.innerWidth/window.innerHeight,o.updateProjectionMatrix(),s.setSize(window.innerWidth,window.innerHeight)};return window.addEventListener("resize",w),()=>{cancelAnimationFrame(v),window.removeEventListener("resize",w),y.dispose(),g.dispose(),s.dispose()}},[]),pe.useEffect(()=>{const i=n.current;if(!i)return;const r=new Je(t||"#e51b3f"),{currentCol:o,colors:s,brightnesses:a,COUNT:l,geo:c}=i;let h,m=0;const p=()=>{o.r+=(r.r-o.r)*.045,o.g+=(r.g-o.g)*.045,o.b+=(r.b-o.b)*.045;for(let x=0;x<l;x++)s[x*3]=o.r*a[x],s[x*3+1]=o.g*a[x],s[x*3+2]=o.b*a[x];c.attributes.color.needsUpdate=!0,++m<90&&(h=requestAnimationFrame(p))};return h=requestAnimationFrame(p),()=>cancelAnimationFrame(h)},[t]),d.jsx("canvas",{ref:e,style:{position:"fixed",top:0,left:0,width:"100%",height:"100%",zIndex:0,pointerEvents:"none"}})}function zT({onStart:t,playerName:e,onDevUnlock:n}){const[i,r]=pe.useState(!1),[o,s]=pe.useState(""),[a,l]=pe.useState(!1),c=()=>{r(!0),l(!1),s("")},h=()=>{o==="1806"?(r(!1),s(""),l(!1),n()):(l(!0),s(""))};return d.jsxs("div",{style:{padding:"20px 16px",display:"flex",flexDirection:"column",gap:20,animation:"fadeUp .4s ease",position:"relative"},children:[d.jsx("button",{onClick:c,style:{alignSelf:"flex-end",display:"flex",alignItems:"center",gap:8,background:`${u.teal}12`,border:`1px solid ${u.teal}55`,color:u.teal,borderRadius:10,padding:"8px 12px",fontSize:12,fontWeight:900,letterSpacing:1,textTransform:"uppercase",boxShadow:`0 0 14px ${u.teal}18`},title:"Abrir modo dev",children:"⚙️ Modo Dev"}),i&&d.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(0,0,0,.85)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:9999},children:d.jsxs("div",{style:{background:u.card,border:`1px solid ${u.borderHi}`,borderRadius:18,padding:28,width:280,display:"flex",flexDirection:"column",gap:14,alignItems:"center"},children:[d.jsx("div",{style:{fontSize:32},children:"🔧"}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:20,letterSpacing:3,color:u.white},children:"MODO DEV"}),d.jsx("div",{style:{color:u.gray,fontSize:13},children:"Senha de acesso"}),d.jsx("input",{autoFocus:!0,type:"password",value:o,onChange:m=>{s(m.target.value),l(!1)},onKeyDown:m=>m.key==="Enter"&&h(),placeholder:"••••",style:{width:"100%",padding:"11px 14px",background:u.surface,border:`2px solid ${a?u.red:u.borderHi}`,borderRadius:10,color:u.white,fontSize:20,textAlign:"center",outline:"none",letterSpacing:6}}),a&&d.jsx("div",{style:{color:u.red,fontSize:12},children:"Senha incorreta"}),d.jsxs("div",{style:{display:"flex",gap:10,width:"100%"},children:[d.jsx(et,{onClick:()=>{r(!1),s(""),l(!1)},color:u.gray,style:{flex:1,fontSize:13},children:"Cancelar"}),d.jsx(et,{onClick:h,color:u.teal,style:{flex:1,fontSize:13},children:"Entrar"})]})]})}),d.jsxs("div",{style:{textAlign:"center"},children:[d.jsx("div",{style:{fontSize:80,animation:"hb 1.4s ease infinite"},children:"❤️"}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:44,letterSpacing:4,background:`linear-gradient(135deg,${u.red},${u.orange})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",lineHeight:1},children:"PRESSÃO"}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:28,letterSpacing:8,color:u.gray,marginBottom:8},children:"QUEST"}),d.jsx(gn,{label:"6 Módulos",color:u.red})]}),d.jsx("div",{style:{background:u.card,border:`1px solid ${u.borderHi}`,borderRadius:16,padding:18},children:d.jsxs("p",{style:{color:u.grayLt,fontSize:14,lineHeight:1.8,margin:0},children:["Um game completo sobre hipertensão em ",d.jsx("strong",{style:{color:u.white},children:"6 módulos"}),": descubra seu risco, mapeie sua família, aprenda a prevenir, identifique sintomas e muito mais!"]})}),d.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8},children:[["❤️","Módulo 1","Quiz de Risco",u.red],["🧬","Módulo 2","Família",u.amber],["🛡️","Módulo 3","Prevenção",u.green],["🔍","Módulo 4","Sintomas",u.red],["⚠️","Módulo 5","Consequências",u.orange],["🏥","Módulo 6","Como Ajudar",u.teal]].map(([m,p,x,_])=>d.jsxs("div",{style:{background:u.surface,border:`1px solid ${_}22`,borderRadius:12,padding:"10px 6px",textAlign:"center"},children:[d.jsx("div",{style:{fontSize:22},children:m}),d.jsx("div",{style:{color:_,fontWeight:800,fontSize:11},children:p}),d.jsx("div",{style:{color:u.grayDk,fontSize:10},children:x})]},p))}),d.jsxs("div",{style:{background:u.surface,border:`1px solid ${u.border}`,borderRadius:14,padding:14},children:[d.jsx("div",{style:{color:u.gray,fontSize:11,fontWeight:700,letterSpacing:2,marginBottom:10},children:"🏅 TOP JOGADORES"}),IT.slice(0,4).map((m,p)=>{const x=cp(m.risk);return d.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,padding:"6px 0",borderBottom:p<3?`1px solid ${u.border}`:"none"},children:[d.jsx("span",{style:{fontSize:16,width:24,textAlign:"center"},children:["🥇","🥈","🥉","#4"][p]}),d.jsx("span",{style:{fontSize:16},children:m.avatar}),d.jsx("span",{style:{flex:1,color:u.grayLt,fontSize:13,fontWeight:600},children:m.name}),d.jsx("span",{style:{color:m.score>=80?u.green:m.score>=60?u.yellow:u.red,fontFamily:"Impact,sans-serif",fontSize:16},children:m.score}),d.jsx(ea,{color:x.rankColor,label:x.rank})]},m.name)})]}),d.jsx(et,{onClick:t,color:u.red,size:"lg",style:{width:"100%"},children:"INICIAR QUEST ▶"}),d.jsx("p",{style:{color:u.grayDk,fontSize:11,textAlign:"center"},children:"⚕️ Ferramenta educativa — não substitui diagnóstico médico"})]})}function BT({onJump:t,onClose:e}){const n=[{label:"M1 — Quiz de Risco",color:u.red,screens:[{name:"m1quiz",icon:"❤️",label:"Quiz"},{name:"m1result",icon:"📊",label:"Resultado M1"}]},{label:"M2 — Família",color:u.amber,screens:[{name:"m2sel",icon:"👨‍👩‍👧",label:"Seletor"},{name:"m2tree",icon:"🧬",label:"Árvore"}]},{label:"M3 — Prevenção",color:u.green,screens:[{name:"m3intro",icon:"🛡️",label:"Intro"},{name:"m3challenge",icon:"⚔️",label:"Desafio"},{name:"m3result",icon:"🏆",label:"Resultado M3"}]},{label:"M4 — Sintomas",color:u.orange,screens:[{name:"m4intro",icon:"🔍",label:"Intro"},{name:"m4game",icon:"🎯",label:"Game"},{name:"m4result",icon:"✅",label:"Resultado M4"}]},{label:"M5 — Consequências",color:u.red,screens:[{name:"m5intro",icon:"⚠️",label:"Intro"},{name:"m5game",icon:"💥",label:"Game"},{name:"m5result",icon:"📈",label:"Resultado M5"}]},{label:"M6 — Como Ajudar",color:u.teal,screens:[{name:"m6intro",icon:"🏥",label:"Intro"},{name:"m6game",icon:"🤝",label:"Game"}]},{label:"Quiz Final + Vitória",color:u.purple,screens:[{name:"quizfinalintro",icon:"📝",label:"Quiz Intro"},{name:"quizfinal",icon:"🧠",label:"Quiz"},{name:"victory",icon:"🎉",label:"Vitória"}]}];return d.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:16,animation:"fadeUp .3s ease"},children:[d.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[d.jsx("div",{style:{fontSize:28},children:"🔧"}),d.jsxs("div",{children:[d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:22,letterSpacing:3,color:u.white},children:"MODO DEV"}),d.jsx("div",{style:{color:u.grayDk,fontSize:11},children:"Acesso direto aos módulos"})]}),d.jsx("button",{onClick:e,style:{marginLeft:"auto",background:"transparent",border:`1px solid ${u.border}`,color:u.gray,borderRadius:8,padding:"4px 10px",cursor:"pointer",fontSize:12},children:"✕ Sair"})]}),n.map(({label:i,color:r,screens:o})=>d.jsxs("div",{style:{background:u.card,border:`1px solid ${r}33`,borderRadius:14,padding:12},children:[d.jsx("div",{style:{color:r,fontWeight:800,fontSize:12,letterSpacing:1,marginBottom:8},children:i}),d.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:8},children:o.map(({name:s,icon:a,label:l})=>d.jsxs("button",{onClick:()=>t(s),style:{background:u.surface,border:`1px solid ${r}55`,borderRadius:10,padding:"8px 14px",cursor:"pointer",display:"flex",alignItems:"center",gap:6,color:u.white,fontSize:13,fontWeight:600},children:[d.jsx("span",{style:{fontSize:16},children:a}),l]},s))})]},i))]})}function HT({onConfirm:t}){const[e,n]=pe.useState("");return d.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",padding:"48px 16px",gap:20,animation:"fadeUp .4s ease"},children:[d.jsx("div",{style:{fontSize:60},children:"🎮"}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:26,letterSpacing:4,color:u.white,textAlign:"center"},children:"QUAL SEU NOME?"}),d.jsx("input",{type:"text",value:e,onChange:i=>n(i.target.value),placeholder:"Nickname...",maxLength:16,style:{width:"100%",maxWidth:320,padding:"13px 16px",background:u.surface,border:`2px solid ${u.borderHi}`,borderRadius:13,color:u.white,fontSize:18,textAlign:"center",outline:"none",fontFamily:"Impact,sans-serif",letterSpacing:2},onFocus:i=>i.target.style.borderColor=u.red,onBlur:i=>i.target.style.borderColor=u.borderHi,onKeyDown:i=>i.key==="Enter"&&t(e||"Anônimo")}),d.jsx(et,{onClick:()=>t(e||"Anônimo"),color:u.red,size:"lg",style:{width:"100%",maxWidth:320},children:"ENTRAR →"}),d.jsx("button",{onClick:()=>t("Anônimo"),style:{background:"transparent",border:"none",color:u.grayDk,fontSize:13},children:"Jogar anônimo"})]})}function VT({onFinish:t}){const[e]=pe.useState(()=>PT()),[n,i]=pe.useState(0),[r,o]=pe.useState(Array(10).fill(null)),[s,a]=pe.useState(null),l={"🍔 Alimentação":u.orange,"🧂 Sal":u.yellow,"🏃 Exercício":u.green,"😴 Sono":u.teal,"📱 Tela":u.purple,"😤 Estresse":u.red,"⚖️ Peso":u.orange,"🧬 Família":u.teal,"🥤 Bebidas":u.yellow,"🩺 Saúde":u.green},c=e[n],h=l[c.cat]||u.white,m=e,p=(x,_)=>{rt.click();const y=[...r];y[n]=_,o(y),a(x),setTimeout(()=>{n<e.length-1?(i(g=>g+1),a(null)):t(y,e)},600)};return d.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:14,animation:"slideIn .35s ease"},children:[d.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[d.jsx(gn,{label:c.cat,color:h}),d.jsxs("span",{style:{color:u.gray,fontSize:13,marginLeft:"auto"},children:[n+1,"/",m.length]})]}),d.jsx(hr,{value:n,max:m.length,color:h}),d.jsxs("div",{style:{background:u.card,border:`1px solid ${h}33`,borderRadius:16,padding:18,boxShadow:`0 0 20px ${h}12`},children:[d.jsx("p",{style:{color:u.white,fontSize:17,fontWeight:800,lineHeight:1.4,margin:"0 0 8px"},children:c.q}),d.jsx("p",{style:{color:u.gray,fontSize:13,margin:0,lineHeight:1.5},children:c.sub})]}),d.jsx("div",{style:{display:"flex",flexDirection:"column",gap:9},children:c.opts.map((x,_)=>{const y=s===_,g=[u.green,u.teal,u.yellow,u.red][_];return d.jsxs("button",{onClick:()=>p(_,x),style:{display:"flex",alignItems:"center",gap:12,padding:"13px 15px",background:y?`${g}22`:u.surface,border:`2px solid ${y?g:u.border}`,borderRadius:13,textAlign:"left",boxShadow:y?`0 0 18px ${g}44`:"none"},onMouseEnter:f=>{y||(f.currentTarget.style.border=`2px solid ${g}55`,f.currentTarget.style.background=`${g}0d`)},onMouseLeave:f=>{y||(f.currentTarget.style.border=`2px solid ${u.border}`,f.currentTarget.style.background=u.surface)},children:[d.jsx("div",{style:{width:30,height:30,borderRadius:8,flexShrink:0,background:y?g:`${g}22`,border:`2px solid ${g}`,display:"flex",alignItems:"center",justifyContent:"center",color:y?"#000":g,fontWeight:900,fontSize:13},children:y?"✓":String.fromCharCode(65+_)}),d.jsx("span",{style:{color:y?u.white:u.grayLt,fontWeight:y?700:500,fontSize:14,lineHeight:1.4},children:x.t}),y&&d.jsx("span",{style:{marginLeft:"auto",color:g,fontSize:11,fontWeight:700,flexShrink:0},children:x.risk===0?"✅ seguro":`⚠️ +${x.risk}%`})]},_)})})]})}function GT({answers:t,score:e,risk:n,playerName:i,onNext:r,questions:o}){const s=cp(n),[a,l]=pe.useState(0);pe.useEffect(()=>{rt.levelUp();const m=setTimeout(()=>l(1),800),p=setTimeout(()=>l(2),2e3);return()=>{clearTimeout(m),clearTimeout(p)}},[]);const c=o||Js.slice(0,10),h=t.map((m,p)=>({q:c[p],a:m,risk:(m==null?void 0:m.risk)||0})).filter(m=>m.q).sort((m,p)=>p.risk-m.risk).slice(0,3);return d.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:18,animation:"fadeUp .4s ease"},children:[d.jsxs("div",{style:{textAlign:"center",background:`${s.color}11`,border:`1px solid ${s.color}33`,borderRadius:20,padding:"24px 16px",boxShadow:`0 0 40px ${s.color}18`},children:[d.jsx("div",{style:{fontSize:64,marginBottom:8},children:s.emoji}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:44,color:s.rankColor,filter:`drop-shadow(0 0 12px ${s.rankColor})`,lineHeight:1},children:s.rank}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:20,color:s.color,letterSpacing:2,margin:"8px 0"},children:s.title}),d.jsx("p",{style:{color:u.grayLt,fontSize:14,lineHeight:1.6,margin:0},children:s.desc})]}),a>=1&&d.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,animation:"popIn .4s ease"},children:[d.jsxs("div",{style:{background:u.card,border:`1px solid ${u.green}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"},children:[d.jsx("div",{style:{color:u.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6},children:"PONTUAÇÃO"}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:48,color:e>=70?u.green:e>=50?u.yellow:u.red,lineHeight:1,filter:`drop-shadow(0 0 8px ${e>=70?u.green:e>=50?u.yellow:u.red})`},children:d.jsx(pi,{target:e})}),d.jsx("div",{style:{color:u.gray,fontSize:12},children:"de 100 pts"})]}),d.jsxs("div",{style:{background:u.card,border:`1px solid ${s.color}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"},children:[d.jsx("div",{style:{color:u.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6},children:"RISCO DE HAS"}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:48,color:s.color,lineHeight:1,filter:`drop-shadow(0 0 8px ${s.color})`},children:d.jsx(pi,{target:n,suffix:"%"})}),d.jsx("div",{style:{color:u.gray,fontSize:12},children:"probabilidade"})]})]}),a>=2&&d.jsxs(d.Fragment,{children:[d.jsxs("div",{style:{background:u.surface,border:`1px solid ${u.border}`,borderRadius:14,padding:16,animation:"fadeUp .4s ease"},children:[d.jsx("div",{style:{color:u.gray,fontSize:11,fontWeight:700,letterSpacing:2,marginBottom:12},children:"📊 MAIORES RISCOS"}),h.map(({q:m,a:p,risk:x})=>d.jsxs("div",{style:{marginBottom:10},children:[d.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:4},children:[d.jsx("span",{style:{color:u.grayLt,fontSize:13},children:m.cat}),d.jsxs("span",{style:{color:x>15?u.red:u.yellow,fontWeight:700,fontSize:13},children:["+",x,"%"]})]}),d.jsx(hr,{value:x,max:30,color:x>15?u.red:u.yellow})]},m.id))]}),d.jsxs("div",{style:{background:`${s.color}11`,border:`1px solid ${s.color}33`,borderRadius:14,padding:14},children:[d.jsx("div",{style:{color:s.color,fontWeight:800,fontSize:13,marginBottom:6},children:"💡 O que fazer agora:"}),d.jsx("p",{style:{color:u.grayLt,fontSize:14,margin:0,lineHeight:1.6},children:s.tip})]}),d.jsx(Ux,{icon:"🔓",title:"MÓDULO 2 DESBLOQUEADO!",body:"Agora mapeie sua família e descubra o risco genético que você carrega!",color:u.amber,children:d.jsx(et,{onClick:r,color:u.amber,size:"lg",style:{width:"100%",color:"#000"},children:"🧬 MISSÃO FAMÍLIA →"})})]})]})}function Nm(){return Ai.map(t=>({id:t.id,factors:[],age:null,deceased:!1,visited:!1}))}function jT({members:t,onEdit:e,onFinish:n}){const i=t.filter(s=>s.visited).length,r=t.filter(s=>s.factors&&s.factors.length>0).length,o=Math.min(60,i*10)+Math.min(40,r*8);return d.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:16,animation:"fadeUp .4s ease"},children:[d.jsxs("div",{children:[d.jsx(gn,{label:"Módulo 2",color:u.amber}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:22,color:u.white,letterSpacing:2,marginTop:6},children:"MISSÃO FAMÍLIA"}),d.jsx("div",{style:{color:u.gray,fontSize:13,marginTop:4},children:"Selecione um familiar para informar os fatores de saúde dele"})]}),i>0&&d.jsxs("div",{style:{background:`${u.amber}11`,border:`1px solid ${u.amber}44`,borderRadius:12,padding:"10px 14px",display:"flex",alignItems:"center",gap:10},children:[d.jsx("span",{style:{fontSize:22},children:"✅"}),d.jsxs("div",{style:{flex:1},children:[d.jsxs("div",{style:{color:u.white,fontWeight:800,fontSize:14},children:[i," de ",Ai.length," familiares configurados"]}),d.jsx("div",{style:{color:u.gray,fontSize:12},children:"Pontuação atual de explorador"})]}),d.jsxs("span",{style:{fontFamily:"Impact,sans-serif",fontSize:20,color:u.yellow},children:["+",o," pts"]})]}),d.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:Ai.map(s=>{const a=t.find(h=>h.id===s.id),l=(a==null?void 0:a.factors)&&a.factors.length>0,c=l?ac(a.factors,a.age||50):null;return d.jsxs("button",{onClick:()=>e(s.id),style:{display:"flex",alignItems:"center",gap:14,padding:"14px 16px",background:a!=null&&a.visited?`${u.amber}11`:u.surface,border:`2px solid ${a!=null&&a.visited?u.amber+"55":u.border}`,borderRadius:14,textAlign:"left",boxShadow:a!=null&&a.visited?`0 0 12px ${u.amber}22`:"none"},children:[d.jsx("span",{style:{fontSize:32,flexShrink:0},children:s.icon}),d.jsxs("div",{style:{flex:1,minWidth:0},children:[d.jsx("div",{style:{fontWeight:800,fontSize:16,color:u.white},children:s.label}),d.jsx("div",{style:{fontSize:12,color:u.gray,marginTop:2},children:l?d.jsxs("span",{style:{color:c.color},children:[c.label," risco · ",a.factors.length," fator",a.factors.length>1?"es":""]}):a!=null&&a.visited?"Sem fatores registrados":"Toque para configurar"})]}),l&&d.jsx(ea,{color:c.color,label:c.score+"%"}),d.jsx("span",{style:{color:u.amber,fontSize:20,flexShrink:0},children:a!=null&&a.visited?"✏️":"›"})]},s.id)})}),d.jsx(et,{onClick:n,disabled:i===0,color:u.amber,size:"lg",style:{width:"100%",color:"#000"},children:"🏁 FINALIZAR MÓDULO 2"})]})}function WT({member:t,memberDef:e,onSave:n,onBack:i}){const[r,o]=pe.useState(t.factors||[]),[s,a]=pe.useState(t.age||""),[l,c]=pe.useState(t.deceased||!1),h=x=>o(_=>_.includes(x)?_.filter(y=>y!==x):[..._,x]),m=ac(r,parseInt(s)||50),p=[{label:"🩺 Condições",ids:["hypertension","diabetes","dyslipidemia","kidneyDisease"]},{label:"💔 Eventos CV",ids:["heartAttack","stroke","heartFailure","earlyCAD"]},{label:"🚩 Comportamentais",ids:["smoking","obesity","sedentary","alcoholism"]}];return d.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:14,animation:"slideIn .35s ease"},children:[d.jsx("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:4},children:d.jsx("button",{onClick:i,style:{background:"transparent",border:`1px solid ${u.border}`,borderRadius:8,padding:"4px 10px",color:u.gray,fontSize:12},children:"← Voltar"})}),d.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[d.jsx("span",{style:{fontSize:44},children:e.icon}),d.jsxs("div",{children:[d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:22,color:u.white,letterSpacing:2},children:e.label.toUpperCase()}),d.jsxs("div",{style:{color:u.gray,fontSize:12},children:["Peso genético: ",d.jsxs("strong",{style:{color:u.amber},children:["×",e.gw]})]})]})]}),d.jsxs("div",{style:{display:"flex",gap:10},children:[d.jsxs("label",{style:{flex:1,color:u.gray,fontSize:13},children:["Idade",d.jsx("input",{type:"number",value:s,onChange:x=>a(x.target.value),placeholder:"Ex: 52",min:"1",max:"110",style:{display:"block",width:"100%",marginTop:5,padding:"9px 11px",background:u.surface,border:`1px solid ${u.borderHi}`,borderRadius:9,color:u.white,fontSize:15,outline:"none"}})]}),d.jsxs("div",{style:{flex:1},children:[d.jsx("div",{style:{color:u.gray,fontSize:13,marginBottom:5},children:"Status"}),d.jsx("button",{onClick:()=>c(x=>!x),style:{width:"100%",padding:"9px 11px",background:l?`${u.red}22`:u.surface,border:`1px solid ${l?u.red+"66":u.borderHi}`,borderRadius:9,color:l?u.red:u.gray,fontWeight:700,fontSize:13},children:l?"💀 Falecido":"❤️ Vivo"})]})]}),d.jsxs("div",{style:{background:`${m.color}11`,border:`1px solid ${m.color}33`,borderRadius:13,padding:"11px 14px",display:"flex",alignItems:"center",gap:12},children:[d.jsxs("div",{style:{textAlign:"center",flexShrink:0},children:[d.jsx("div",{style:{color:u.gray,fontSize:10,fontWeight:700},children:"RISCO CV"}),d.jsxs("div",{style:{fontFamily:"Impact,sans-serif",fontSize:28,color:m.color,filter:`drop-shadow(0 0 6px ${m.color})`},children:[m.score,"%"]}),d.jsx(ea,{color:m.color,label:m.label})]}),d.jsx("p",{style:{color:u.grayLt,fontSize:13,lineHeight:1.6,margin:0},children:r.length===0?"Marque os fatores para calcular.":`${r.length} fator${r.length>1?"es":""} identificado${r.length>1?"s":""}.`})]}),p.map(x=>d.jsxs("div",{children:[d.jsx("div",{style:{color:u.grayLt,fontSize:13,fontWeight:700,marginBottom:7},children:x.label}),d.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:x.ids.map(_=>{const y=up.find(f=>f.id===_),g=r.includes(_);return d.jsxs("button",{onClick:()=>h(_),style:{display:"flex",alignItems:"center",gap:11,padding:"9px 13px",background:g?`${u.redL}15`:u.surface,border:`1.5px solid ${g?u.redL+"66":u.border}`,borderRadius:10,textAlign:"left",boxShadow:g?`0 0 12px ${u.redL}22`:"none"},onMouseEnter:f=>{g||(f.currentTarget.style.border=`1.5px solid ${u.borderHi}`)},onMouseLeave:f=>{g||(f.currentTarget.style.border=`1.5px solid ${u.border}`)},children:[d.jsx("span",{style:{fontSize:18,flexShrink:0},children:y.icon}),d.jsx("span",{style:{color:g?u.white:u.grayLt,fontWeight:g?700:500,fontSize:14,flex:1},children:y.label}),d.jsxs("span",{style:{color:u.grayDk,fontSize:11},children:["+",y.weight]}),g&&d.jsx("span",{style:{color:u.redL,fontSize:14},children:"✓"})]},_)})})]},x.label)),d.jsx(et,{onClick:()=>n({...t,factors:r,age:parseInt(s)||50,deceased:l,visited:!0}),color:m.level==="muito_alto"||m.level==="alto"?u.orange:u.green,size:"lg",style:{width:"100%",color:"#000"},children:"💾 SALVAR E VOLTAR À LISTA"})]})}function qT({members:t,onEdit:e,onFinish:n,playerRisk:i,extraMembers:r}){const o=t.filter(p=>p.visited),s=Nx(o),a=nf(o,(r||[]).length),l=s>60?u.red:s>40?u.orange:s>20?u.yellow:u.green,c=Math.min(100,Math.round(i*.5+s*.5)),h=c>50?u.red:c>30?u.orange:c>15?u.yellow:u.green,m={paterno:t.filter(p=>{var x;return((x=Ai.find(_=>_.id===p.id))==null?void 0:x.side)==="paterno"}),materno:t.filter(p=>{var x;return((x=Ai.find(_=>_.id===p.id))==null?void 0:x.side)==="materno"}),direto:t.filter(p=>{var x;return((x=Ai.find(_=>_.id===p.id))==null?void 0:x.side)==="direto"})};return d.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:16,animation:"fadeUp .4s ease"},children:[d.jsxs("div",{children:[d.jsx(gn,{label:"Árvore Familiar",color:u.amber}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:20,color:u.white,letterSpacing:2,marginTop:6},children:"MAPA CARDIOVASCULAR"})]}),d.jsxs("div",{style:{background:`${l}11`,border:`1px solid ${l}33`,borderRadius:16,padding:18,boxShadow:`0 0 24px ${l}15`},children:[d.jsx("div",{style:{color:u.gray,fontSize:11,fontWeight:700,letterSpacing:2,marginBottom:12},children:"RISCO GENÉTICO HERDADO"}),d.jsxs("div",{style:{display:"flex",alignItems:"center",gap:16,marginBottom:12},children:[d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:52,color:l,filter:`drop-shadow(0 0 10px ${l})`,flexShrink:0},children:d.jsx(pi,{target:s,suffix:"%"})}),d.jsxs("div",{style:{flex:1},children:[d.jsxs("div",{style:{color:u.grayLt,fontSize:12,marginBottom:4},children:["Risco pessoal: ",d.jsxs("strong",{style:{color:u.teal},children:[i,"%"]})]}),d.jsx(hr,{value:i,max:100,color:u.teal,h:5}),d.jsxs("div",{style:{color:u.grayLt,fontSize:12,margin:"8px 0 4px"},children:["Risco combinado: ",d.jsxs("strong",{style:{color:h},children:[c,"%"]})]}),d.jsx(hr,{value:c,max:100,color:h,h:7})]})]}),d.jsx("p",{style:{color:u.grayLt,fontSize:13,lineHeight:1.6,margin:0},children:s>60?"🚨 Alto risco genético. Consulte um médico para triagem precoce.":s>40?"⚠️ Risco familiar elevado. Monitoramento regular essencial.":s>20?"📊 Risco moderado. Hábitos saudáveis podem quebrar esse ciclo.":"✅ Bom perfil familiar! Continue monitorando."})]}),d.jsxs("div",{style:{background:u.surface,border:`1px solid ${u.yellow}33`,borderRadius:13,padding:"12px 14px",display:"flex",alignItems:"center",gap:12},children:[d.jsx("span",{style:{fontSize:28},children:"🏅"}),d.jsxs("div",{style:{flex:1},children:[d.jsx("div",{style:{color:u.white,fontWeight:800,fontSize:14},children:"Pontuação de Explorador"}),d.jsxs("div",{style:{color:u.gray,fontSize:12},children:[o.length+(r||[]).length," mapeados"]})]}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:28,color:u.yellow,filter:`drop-shadow(0 0 8px ${u.yellow})`},children:a})]}),[{key:"paterno",label:"👨 Lado Paterno",color:u.navy},{key:"materno",label:"👩 Lado Materno",color:u.purple},{key:"direto",label:"👫 1º Grau",color:u.teal}].map(({key:p,label:x,color:_})=>m[p].length>0&&d.jsxs("div",{children:[d.jsx("div",{style:{color:u.grayLt,fontSize:13,fontWeight:700,marginBottom:7},children:x}),d.jsx("div",{style:{display:"flex",flexDirection:"column",gap:7},children:m[p].map(y=>{const g=Ai.find(S=>S.id===y.id),f=ac(y.factors,y.age||50),v=y.factors&&y.factors.length>0;return d.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,padding:"10px 13px",background:v?`${f.color}0d`:u.surface,border:`1px solid ${v?f.color+"44":u.border}`,borderRadius:11},children:[d.jsx("span",{style:{fontSize:24,flexShrink:0},children:g.icon}),d.jsxs("div",{style:{flex:1,minWidth:0},children:[d.jsxs("div",{style:{color:u.white,fontWeight:700,fontSize:13},children:[g.label," ",y.deceased?"💀":""," ",y.age?`· ${y.age}a`:""]}),d.jsx("div",{style:{color:u.gray,fontSize:11},children:v?y.factors.map(S=>{var M;return(M=up.find(w=>w.id===S))==null?void 0:M.icon}).join(" "):"Sem fatores"})]}),v?d.jsx(ea,{color:f.color,label:f.label}):d.jsx(gn,{label:"Sem dados",color:u.grayDk}),d.jsx("button",{onClick:()=>e(y.id),style:{background:"transparent",border:`1px solid ${u.borderHi}`,borderRadius:7,padding:"3px 9px",color:u.gray,fontSize:12},children:"✏️"})]},y.id)})})]},p)),d.jsx(Ux,{icon:"🔓",title:"MÓDULO 3 DESBLOQUEADO!",body:"Hora de lutar contra a hipertensão! Prove que sabe como se prevenir.",color:u.green,children:d.jsx(et,{onClick:n,color:u.green,size:"lg",style:{width:"100%",color:"#000"},children:"🛡️ BATALHA DA PREVENÇÃO →"})})]})}function XT({playerRisk:t,onStart:e}){return d.jsxs("div",{style:{padding:"20px 16px",display:"flex",flexDirection:"column",gap:20,animation:"fadeUp .4s ease"},children:[d.jsxs("div",{style:{textAlign:"center"},children:[d.jsx("div",{style:{fontSize:72,animation:"float 2s ease infinite"},children:"🛡️"}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:34,letterSpacing:4,background:`linear-gradient(135deg,${u.green},${u.teal})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",lineHeight:1},children:"BATALHA DA"}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:34,letterSpacing:4,color:u.white},children:"PREVENÇÃO"}),d.jsx("div",{style:{color:u.gray,fontSize:14,marginTop:8},children:"Módulo 3 · O mais desafiador"})]}),d.jsxs("div",{style:{background:`${u.green}11`,border:`1px solid ${u.green}33`,borderRadius:16,padding:18},children:[d.jsx("div",{style:{color:u.green,fontSize:13,fontWeight:800,letterSpacing:2,marginBottom:10},children:"⚔️ COMO FUNCIONA"}),[["✍️","Escreva com suas palavras","Cada pergunta tem uma caixa de texto livre — responda naturalmente."],["🔑","Palavras-chave desbloqueiam pontos","O sistema reconhece as respostas certas automaticamente."],["⚡","Combos multiplicam pontos","Palavras bônus valem mais. Acumule combos!"],["🤝","Desbloqueie Aliados","Mencione os aliados certos para ganhar cartas especiais."]].map(([n,i,r])=>d.jsxs("div",{style:{display:"flex",gap:12,marginBottom:10,alignItems:"flex-start"},children:[d.jsx("span",{style:{fontSize:20,flexShrink:0,marginTop:1},children:n}),d.jsxs("div",{children:[d.jsx("div",{style:{color:u.white,fontWeight:700,fontSize:14},children:i}),d.jsx("div",{style:{color:u.gray,fontSize:12,lineHeight:1.5},children:r})]})]},i))]}),d.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10},children:[["🎯","7 Desafios","crescentes"],["🤝","6 Aliados","desbloqueáveis"],["🏆","200+ pts","possíveis"]].map(([n,i,r])=>d.jsxs("div",{style:{background:u.surface,border:`1px solid ${u.border}`,borderRadius:12,padding:"12px 8px",textAlign:"center"},children:[d.jsx("div",{style:{fontSize:22},children:n}),d.jsx("div",{style:{color:u.white,fontWeight:800,fontSize:14},children:i}),d.jsx("div",{style:{color:u.grayDk,fontSize:11},children:r})]},i))}),d.jsx(et,{onClick:e,color:u.green,size:"lg",style:{width:"100%",color:"#000",fontSize:18},children:"⚔️ INICIAR BATALHA →"})]})}function $T({challenge:t,onSubmit:e,challengeIndex:n,totalChallenges:i,unlockedAllies:r,combo:o}){const[s,a]=pe.useState(""),[l,c]=pe.useState(!1),[h,m]=pe.useState(null),[p,x]=pe.useState(!1),[_,y]=pe.useState(null),g=pe.useRef(null),f=()=>{if(!s.trim()||l)return;const S=rf(s,t.keywords),M=rf(s,t.bonusKeywords),w=NT(s),A=S.length>=t.minKeywords;if(!A){rt.wrong(),x(!0),setTimeout(()=>x(!1),600);return}const R=A?t.points:0,b=M.length>0?t.bonusPoints:0,P=o>=3?1.5:o>=2?1.25:1,D=Math.round((R+b)*P);m({hit:A,found:S,bonus:M,newAllies:w,total:D,basePoints:R,bonusPoints:b,comboMultiplier:P}),P>=1.5?rt.combo():rt.correct(),c(!0),y(D)},v=s.trim().split(/\s+/).filter(Boolean).length;return s.length,d.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:14,animation:"slideIn .35s ease"},children:[d.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[d.jsx(gn,{label:t.category,color:t.categoryColor}),d.jsxs("span",{style:{color:u.gray,fontSize:13,marginLeft:"auto"},children:[n+1,"/",i]}),o>=2&&d.jsxs("span",{style:{background:`${u.orange}22`,color:u.orange,border:`1px solid ${u.orange}44`,borderRadius:20,padding:"2px 10px",fontSize:12,fontWeight:800,animation:"float 1s ease infinite"},children:["×",o," COMBO!"]})]}),d.jsx(hr,{value:n,max:i,color:t.categoryColor}),r.length>0&&d.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:r.map(S=>{const M=Go.find(w=>w.id===S);return M?d.jsxs("div",{style:{background:`${M.color}22`,border:`1px solid ${M.color}44`,borderRadius:10,padding:"5px 10px",display:"flex",alignItems:"center",gap:6,animation:"popIn .3s ease"},children:[d.jsx("span",{style:{fontSize:16},children:M.icon}),d.jsx("span",{style:{color:M.color,fontSize:12,fontWeight:700},children:M.name})]},S):null})}),d.jsxs("div",{style:{background:u.card,border:`1px solid ${t.categoryColor}33`,borderRadius:16,padding:18,boxShadow:`0 0 24px ${t.categoryColor}10`},children:[d.jsx("div",{style:{fontSize:40,marginBottom:8},children:t.icon}),d.jsx("p",{style:{color:u.white,fontSize:17,fontWeight:800,lineHeight:1.4,margin:"0 0 8px"},children:t.question}),d.jsx("p",{style:{color:u.gray,fontSize:13,margin:0,lineHeight:1.5},children:t.subtitle})]}),l?d.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12,animation:"popIn .4s ease"},children:[d.jsxs("div",{style:{background:h!=null&&h.hit?`${u.green}15`:`${u.red}15`,border:`2px solid ${h!=null&&h.hit?u.green:u.red}55`,borderRadius:16,padding:18},children:[d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:28,color:h!=null&&h.hit?u.green:u.red,marginBottom:8,filter:`drop-shadow(0 0 8px ${h!=null&&h.hit?u.green:u.red})`},children:h!=null&&h.hit?"✅ ACERTOU!":"❌ TENTE NOVAMENTE"}),(h==null?void 0:h.hit)&&d.jsxs(d.Fragment,{children:[d.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap",marginBottom:10},children:[h.found.map(S=>d.jsxs("span",{style:{background:`${u.green}22`,color:u.green,border:`1px solid ${u.green}55`,borderRadius:20,padding:"3px 10px",fontSize:12,fontWeight:700,animation:"popIn .3s ease"},children:["✓ ",S]},S)),h.bonus.map(S=>d.jsxs("span",{style:{background:`${u.yellow}22`,color:u.yellow,border:`1px solid ${u.yellow}55`,borderRadius:20,padding:"3px 10px",fontSize:12,fontWeight:700,animation:"popIn .3s ease"},children:["⭐ ",S]},S))]}),d.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap",marginBottom:10},children:[d.jsxs("div",{style:{color:u.grayLt,fontSize:13},children:["Base: ",d.jsxs("strong",{style:{color:u.white},children:["+",h.basePoints]})]}),h.bonus.length>0&&d.jsxs("div",{style:{color:u.yellow,fontSize:13},children:["Bônus: ",d.jsxs("strong",{children:["+",h.bonusPoints]})]}),h.comboMultiplier>1&&d.jsxs("div",{style:{color:u.orange,fontSize:13},children:["Combo ×",h.comboMultiplier,": ",d.jsxs("strong",{children:["×",h.comboMultiplier]})]}),d.jsxs("div",{style:{fontFamily:"Impact,sans-serif",fontSize:18,color:u.yellow,marginLeft:"auto"},children:["= +",h.total," pts!"]})]}),h.newAllies.length>0&&d.jsx("div",{style:{borderTop:`1px solid ${u.border}`,paddingTop:10,marginTop:6},children:h.newAllies.map(S=>{const M=Go.find(w=>w.id===S);return M?d.jsxs("div",{style:{display:"flex",gap:10,alignItems:"center",animation:"popIn .4s ease"},children:[d.jsx("span",{style:{fontSize:28},children:M.icon}),d.jsxs("div",{children:[d.jsxs("div",{style:{color:M.color,fontWeight:800,fontSize:14},children:["🔓 ",M.name," desbloqueado!"]}),d.jsx("div",{style:{color:u.gray,fontSize:12},children:M.power})]})]},S):null})}),h.bonus.length>0&&d.jsx("p",{style:{color:u.yellow,fontSize:13,margin:"8px 0 0",fontWeight:700},children:t.perfect})]})]}),d.jsx("div",{style:{background:u.surface,borderLeft:`4px solid ${t.categoryColor}`,borderRadius:"0 12px 12px 0",padding:"12px 14px"},children:d.jsx("p",{style:{color:u.grayLt,fontSize:13,lineHeight:1.7,margin:0},children:t.tip})}),d.jsx(et,{onClick:()=>e({text:s,found:(h==null?void 0:h.found)||[],bonus:(h==null?void 0:h.bonus)||[],newAllies:(h==null?void 0:h.newAllies)||[],total:(h==null?void 0:h.total)||0,hit:(h==null?void 0:h.hit)||!1}),color:t.categoryColor,size:"lg",style:{width:"100%",color:"#000"},children:n<i-1?"PRÓXIMA PERGUNTA →":"🏁 FINALIZAR MÓDULO 3"})]}):d.jsxs("div",{style:{animation:p?"shake .5s ease":"none"},children:[d.jsxs("div",{style:{color:u.gray,fontSize:12,marginBottom:8,display:"flex",justifyContent:"space-between"},children:[d.jsx("span",{children:"✍️ Escreva sua resposta (mínimo 3 palavras)"}),d.jsxs("span",{style:{color:v>=3?u.green:u.grayDk},children:[v," pal."]})]}),d.jsx("textarea",{value:s,onChange:S=>a(S.target.value),ref:g,placeholder:t.hint,rows:4,style:{width:"100%",padding:"13px 15px",background:u.surface,border:`2px solid ${s.length>10?t.categoryColor+"55":u.borderHi}`,borderRadius:14,color:u.white,fontSize:15,lineHeight:1.6,resize:"vertical",outline:"none",fontFamily:"inherit",boxShadow:s.length>10?`0 0 16px ${t.categoryColor}22`:"none"},onFocus:S=>S.target.style.borderColor=t.categoryColor+"88",onBlur:S=>S.target.style.borderColor=s.length>10?t.categoryColor+"55":u.borderHi}),d.jsxs("div",{style:{display:"flex",gap:10,marginTop:10,alignItems:"center"},children:[d.jsx("div",{style:{flex:1,height:4,background:u.border,borderRadius:99,overflow:"hidden"},children:d.jsx("div",{style:{width:`${Math.min(100,v/8*100)}%`,height:"100%",background:v>=3?t.categoryColor:u.grayDk,borderRadius:99,transition:"width .3s"}})}),d.jsx(et,{onClick:f,disabled:v<2,color:t.categoryColor,size:"lg",style:{color:"#000",minWidth:120},children:"ENVIAR ⚡"})]})]})]})}function YT({responses:t,onBack:e}){const[n,i]=pe.useState(null),r=[...new Set(t.flatMap(s=>s.found||[]))],o=[...new Set(t.flatMap(s=>s.newAllies||[]))];return d.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:16,animation:"fadeUp .4s ease"},children:[d.jsxs("div",{children:[d.jsx(gn,{label:"Compêndio",color:u.teal}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:20,color:u.white,letterSpacing:2,marginTop:6},children:"SUAS RESPOSTAS"})]}),d.jsxs("div",{style:{background:u.surface,border:`1px solid ${u.green}33`,borderRadius:14,padding:16},children:[d.jsxs("div",{style:{color:u.green,fontSize:12,fontWeight:800,letterSpacing:2,marginBottom:10},children:["🔑 PALAVRAS-CHAVE ENCONTRADAS (",r.length,")"]}),d.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:7},children:r.length>0?r.map(s=>d.jsx("span",{style:{background:`${u.green}22`,color:u.green,border:`1px solid ${u.green}44`,borderRadius:20,padding:"3px 10px",fontSize:12,fontWeight:700},children:s},s)):d.jsx("span",{style:{color:u.grayDk,fontSize:13},children:"Nenhuma palavra-chave registrada."})})]}),o.length>0&&d.jsxs("div",{style:{background:u.surface,border:`1px solid ${u.amber}33`,borderRadius:14,padding:16},children:[d.jsxs("div",{style:{color:u.amber,fontSize:12,fontWeight:800,letterSpacing:2,marginBottom:10},children:["🤝 ALIADOS DESBLOQUEADOS (",o.length,")"]}),d.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:o.map(s=>{const a=Go.find(l=>l.id===s);return a?d.jsxs("div",{style:{display:"flex",gap:12,alignItems:"center",padding:"8px 12px",background:`${a.color}11`,border:`1px solid ${a.color}33`,borderRadius:10},children:[d.jsx("span",{style:{fontSize:24},children:a.icon}),d.jsxs("div",{children:[d.jsx("div",{style:{color:a.color,fontWeight:800,fontSize:14},children:a.name}),d.jsx("div",{style:{color:u.gray,fontSize:12},children:a.desc})]})]},s):null})})]}),Lr.map((s,a)=>{const l=t[a],c=l&&l.hit;return d.jsxs("div",{children:[d.jsxs("button",{onClick:()=>i(n===a?null:a),style:{width:"100%",display:"flex",alignItems:"center",gap:12,padding:"14px 16px",background:c?`${s.categoryColor}15`:u.surface,border:`1px solid ${c?s.categoryColor+"44":u.border}`,borderRadius:n===a?"14px 14px 0 0":14,textAlign:"left"},children:[d.jsx("span",{style:{fontSize:24},children:s.icon}),d.jsxs("div",{style:{flex:1},children:[d.jsx("div",{style:{color:c?u.white:u.grayLt,fontWeight:700,fontSize:14},children:s.category}),d.jsxs("div",{style:{color:u.gray,fontSize:12},children:[s.question.substring(0,55),"..."]})]}),c?d.jsx(gn,{label:`+${l.total} pts`,color:s.categoryColor}):d.jsx(gn,{label:"Não respondido",color:u.grayDk}),d.jsx("span",{style:{color:u.gray,fontSize:18},children:n===a?"−":"+"})]}),n===a&&d.jsxs("div",{style:{background:u.surface,border:`1px solid ${s.categoryColor}33`,borderTop:"none",borderRadius:"0 0 14px 14px",padding:"14px 16px"},children:[(l==null?void 0:l.text)&&d.jsxs("p",{style:{color:u.grayLt,fontSize:13,lineHeight:1.7,margin:"0 0 10px",fontStyle:"italic"},children:['"',l.text,'"']}),d.jsx("p",{style:{color:u.grayLt,fontSize:13,lineHeight:1.7,margin:0},children:s.tip})]})]},s.id)}),d.jsx(et,{onClick:e,color:u.teal,outline:!0,size:"lg",style:{width:"100%"},children:"← VOLTAR AO RESULTADO"})]})}function KT({responses:t,score:e,prevScore:n,playerName:i,familyRisk:r,personalRisk:o,unlockedAllies:s,onRestart:a,onCompendium:l,onNext:c}){const[h,m]=pe.useState(0);pe.useEffect(()=>{rt.levelUp();const M=setTimeout(()=>m(1),800),w=setTimeout(()=>m(2),2e3);return()=>{clearTimeout(M),clearTimeout(w)}},[]);const p=t.filter(M=>M&&M.hit).reduce((M,w)=>M+(w.total||0),0),x=Math.min(300,n+p+e),_=t.filter(M=>M&&M.hit).length,y=[...new Set(t.flatMap(M=>(M==null?void 0:M.newAllies)||[]))],g=_>=6?"S":_>=5?"A":_>=4?"B":_>=3?"C":"D",f=g==="S"?u.green:g==="A"?u.teal:g==="B"?u.yellow:g==="C"?u.orange:u.red,v=[{name:"PreventMaster",pts:280,grade:"S",avatar:"🦸"},{name:"CardioHero",pts:255,grade:"S",avatar:"💪"},{name:"FitGuardian",pts:230,grade:"A",avatar:"⚔️"},{name:"HealthPro",pts:205,grade:"A",avatar:"🌟"},{name:"SportKing",pts:175,grade:"B",avatar:"🏋️"},{name:i||"Você",pts:x,grade:g,avatar:"⭐",isPlayer:!0}].sort((M,w)=>w.pts-M.pts),S=v.findIndex(M=>M.isPlayer)+1;return d.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:18,animation:"fadeUp .4s ease"},children:[d.jsxs("div",{style:{textAlign:"center",background:`${f}11`,border:`1px solid ${f}33`,borderRadius:20,padding:"24px 16px",boxShadow:`0 0 40px ${f}18`},children:[d.jsx("div",{style:{fontSize:64,marginBottom:8},children:_>=6?"🏆":_>=4?"🛡️":_>=2?"⚔️":"💪"}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:56,color:f,filter:`drop-shadow(0 0 14px ${f})`,lineHeight:1},children:g}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:20,color:u.white,letterSpacing:2,margin:"10px 0 6px"},children:_>=6?"MESTRE DA PREVENÇÃO":_>=4?"GUARDIÃO DA SAÚDE":_>=2?"APRENDIZ CONSCIENTE":"INICIANTE"}),d.jsxs("div",{style:{color:u.gray,fontSize:14},children:[_,"/",Lr.length," desafios acertados"]})]}),h>=1&&d.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,animation:"popIn .4s ease"},children:[d.jsxs("div",{style:{background:u.card,border:`1px solid ${u.yellow}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"},children:[d.jsx("div",{style:{color:u.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6},children:"PONTOS TOTAIS"}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:44,color:u.yellow,lineHeight:1,filter:`drop-shadow(0 0 8px ${u.yellow})`},children:d.jsx(pi,{target:x})}),d.jsx("div",{style:{color:u.gray,fontSize:12},children:"3 módulos"})]}),d.jsxs("div",{style:{background:u.card,border:`1px solid ${f}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"},children:[d.jsx("div",{style:{color:u.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6},children:"DESAFIOS"}),d.jsxs("div",{style:{fontFamily:"Impact,sans-serif",fontSize:44,color:f,lineHeight:1,filter:`drop-shadow(0 0 8px ${f})`},children:[d.jsx(pi,{target:_}),d.jsxs("span",{style:{fontSize:24,color:u.gray},children:["/",Lr.length]})]}),d.jsx("div",{style:{color:u.gray,fontSize:12},children:"acertados"})]})]}),h>=2&&d.jsxs(d.Fragment,{children:[y.length>0&&d.jsxs("div",{style:{background:u.surface,border:`1px solid ${u.amber}33`,borderRadius:14,padding:16,animation:"fadeUp .4s ease"},children:[d.jsxs("div",{style:{color:u.amber,fontSize:12,fontWeight:800,letterSpacing:2,marginBottom:10},children:["🤝 ALIADOS CONQUISTADOS (",y.length,"/",Go.length,")"]}),d.jsx("div",{style:{display:"flex",gap:10,flexWrap:"wrap"},children:Go.map(M=>{const w=y.includes(M.id);return d.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,padding:"6px 12px",background:w?`${M.color}22`:u.surface,border:`1px solid ${w?M.color+"55":u.border}`,borderRadius:10,opacity:w?1:.4},children:[d.jsx("span",{style:{fontSize:20},children:M.icon}),d.jsx("span",{style:{color:w?M.color:u.gray,fontWeight:700,fontSize:12},children:M.name})]},M.id)})})]}),d.jsxs("div",{style:{background:u.card,border:`1px solid ${u.border}`,borderRadius:14,padding:16,animation:"fadeUp .4s ease"},children:[d.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:12},children:[d.jsx("span",{style:{fontSize:22},children:"🏆"}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:18,color:u.yellow,letterSpacing:2},children:"RANKING FINAL"}),d.jsx(gn,{label:`#${S}`,color:u.yellow})]}),v.map((M,w)=>d.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,padding:"9px 11px",background:M.isPlayer?`${u.yellow}11`:"transparent",border:`1px solid ${M.isPlayer?u.yellow+"44":"transparent"}`,borderRadius:10,marginBottom:5},children:[d.jsx("span",{style:{width:26,textAlign:"center",fontSize:w<3?18:13,color:w>=3?u.grayDk:void 0},children:["🥇","🥈","🥉"][w]||`#${w+1}`}),d.jsx("span",{style:{fontSize:20},children:M.avatar}),d.jsxs("span",{style:{flex:1,color:M.isPlayer?u.white:u.grayLt,fontWeight:M.isPlayer?800:500,fontSize:14},children:[M.name,M.isPlayer?" 👈":""]}),d.jsx("span",{style:{fontFamily:"Impact,sans-serif",fontSize:20,color:u.yellow},children:M.pts}),d.jsx(ea,{color:M.grade==="S"?u.green:M.grade==="A"?u.teal:M.grade==="B"?u.yellow:u.orange,label:M.grade})]},M.name+w))]}),d.jsxs("div",{style:{background:u.surface,borderLeft:`4px solid ${u.teal}`,borderRadius:"0 14px 14px 0",padding:"14px 16px",animation:"fadeUp .4s ease"},children:[d.jsx("div",{style:{color:u.teal,fontSize:13,fontWeight:800,marginBottom:6},children:"💡 Conclusão clínica"}),d.jsxs("p",{style:{color:u.grayLt,fontSize:13,lineHeight:1.7,margin:0},children:["Prevenção da hipertensão começa nos hábitos — exercício, alimentação, sono e gestão do estresse. Seus aliados: médico, nutricionista, educador físico, família e ",d.jsx("strong",{style:{color:u.white},children:"você mesmo"}),". Com consciência e ação, o risco cardiovascular pode ser cortado pela metade."]})]}),d.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:d.jsx(et,{onClick:c,color:u.purple,size:"lg",style:{width:"100%"},children:"🔍 MÓDULO 4 — CAÇADOR DE SINTOMAS →"})}),d.jsx("p",{style:{color:u.grayDk,fontSize:11,textAlign:"center"},children:"⚕️ SBC 2020 · AHA Pediatric Hypertension · WHO Prevention Guidelines"})]})]})}const uo=[{id:1,text:"Dor de cabeça intensa na nuca",emoji:"🤕",real:!0,tip:"Clássico da hipertensão severa — costuma piorar de manhã ao acordar"},{id:2,text:"Tontura e vertigem",emoji:"😵",real:!0,tip:"O fluxo sanguíneo elevado afeta o equilíbrio e o ouvido interno"},{id:3,text:"Visão turva ou embaçada",emoji:"👁️",real:!0,tip:"Os vasos da retina sofrem com a pressão — pode causar dano permanente"},{id:4,text:"Sangramento nasal",emoji:"🩸",real:!0,tip:"Vasos frágeis no nariz rompem facilmente sob pressão elevada"},{id:5,text:"Falta de ar repentina",emoji:"😮‍💨",real:!0,tip:"O coração sobrecarregado compromete a oxigenação do sangue"},{id:6,text:"Dor ou aperto no peito",emoji:"💔",real:!1,tip:"Aperto no peito é sinal cardíaco geral — isolado não indica hipertensão"},{id:7,text:"Zumbido no ouvido",emoji:"👂",real:!1,tip:"Pode ocorrer em outras condições; não é sinal específico de pressão alta"},{id:8,text:"Palpitações / coração acelerado",emoji:"💓",real:!1,tip:"Palpitações têm muitas causas — ansiedade, café, arritmia"},{id:9,text:"Cansaço e fadiga extrema",emoji:"😴",real:!1,tip:"Fadiga é inespecífica — pode ser anemia, estresse, má alimentação"},{id:10,text:"Rosto vermelho e quente",emoji:"🥵",real:!1,tip:"Pode ser calor, vergonha ou bebida — não é diagnóstico de pressão alta"},{id:11,text:"Tosse seca persistente",emoji:"🤧",real:!1,tip:"Típico de infecções respiratórias ou certos remédios — não da pressão"},{id:12,text:"Coceira intensa na pele",emoji:"🦟",real:!1,tip:"Relacionado a alergias ou condições dermatológicas, não cardiovascular"},{id:13,text:"Dor de garganta",emoji:"😤",real:!1,tip:"Sinal de infecção viral ou bacteriana — sem relação com pressão arterial"},{id:14,text:"Febre alta",emoji:"🌡️",real:!1,tip:"A hipertensão não causa febre — febre é sinal de infecção"},{id:15,text:"Dor forte nos joelhos",emoji:"🦵",real:!1,tip:"Articulações — área de ortopedia, não cardiologia"}];function QT(t){const e=[...t];for(let n=e.length-1;n>0;n--){const i=Math.floor(Math.random()*(n+1));[e[n],e[i]]=[e[i],e[n]]}return e}function ZT({onStart:t}){return d.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:20,animation:"fadeUp .4s ease"},children:[d.jsxs("div",{style:{textAlign:"center",background:`${u.red}11`,border:`1px solid ${u.red}33`,borderRadius:20,padding:"28px 20px",boxShadow:`0 0 50px ${u.red}15`},children:[d.jsx("div",{style:{fontSize:64,marginBottom:12,animation:"float 3s ease infinite"},children:"🔍"}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:13,letterSpacing:4,color:u.red,marginBottom:8},children:"MÓDULO 4"}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:32,color:u.white,lineHeight:1.1,marginBottom:12},children:"CAÇADOR DE SINTOMAS"}),d.jsxs("p",{style:{color:u.grayLt,fontSize:14,lineHeight:1.7},children:["A hipertensão é chamada de ",d.jsx("strong",{style:{color:u.yellow},children:'"assassina silenciosa"'})," — mas quando a pressão está ",d.jsx("em",{children:"muito"})," alta, o corpo dá sinais de socorro.",d.jsx("br",{}),d.jsx("br",{}),"Você consegue identificar quais são os verdadeiros sintomas?"]})]}),d.jsxs("div",{style:{background:u.card,borderRadius:14,padding:16,border:`1px solid ${u.border}`},children:[d.jsx("div",{style:{color:u.amber,fontSize:12,fontWeight:800,letterSpacing:2,marginBottom:12},children:"📋 COMO JOGAR"}),d.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:[["🎯","Escolha exatamente 5 sintomas da hipertensão severa entre as 15 opções"],["✅","Acerte um sintoma real: +16 pontos"],["❌","Marque um que não é sintoma: −8 pontos"],["🏆","Acerte todos os 5 sem errar: badge especial!"]].map(([e,n])=>d.jsxs("div",{style:{display:"flex",alignItems:"flex-start",gap:10},children:[d.jsx("span",{style:{fontSize:18,flexShrink:0},children:e}),d.jsx("span",{style:{color:u.grayLt,fontSize:13,lineHeight:1.5},children:n})]},n))})]}),d.jsx(et,{onClick:t,color:u.red,size:"lg",style:{width:"100%"},children:"🔍 COMEÇAR A CAÇADA"})]})}function JT({onFinish:t}){const e=pe.useRef(QT(uo)).current,[n,i]=pe.useState(new Set),[r,o]=pe.useState(!1),s=5,a=y=>{r||i(g=>{const f=new Set(g);return f.has(y)?(f.delete(y),rt.click(),f):f.size>=s?g:(rt.click(),f.add(y),f)})},l=uo.filter(y=>y.real),c=r?l.filter(y=>n.has(y.id)).length:0,h=r?uo.filter(y=>!y.real&&n.has(y.id)).length:0,m=r?Math.max(0,c*16-h*8):0,p=c===5&&h===0,x=y=>{const g=n.has(y.id);return r?g&&y.real?{bg:`${u.green}22`,bd:`2px solid ${u.green}`,transform:"scale(1)",shadow:`0 0 12px ${u.green}30`}:g&&!y.real?{bg:`${u.red}22`,bd:`2px solid ${u.red}`,transform:"scale(1)",shadow:`0 0 12px ${u.red}30`}:!g&&y.real?{bg:`${u.yellow}11`,bd:`2px dashed ${u.yellow}66`,transform:"scale(1)",shadow:"none"}:{bg:u.card,bd:`2px solid ${u.border}`,transform:"scale(1)",shadow:"none"}:{bg:g?`${u.red}22`:u.card,bd:`2px solid ${g?u.red:u.border}`,transform:g?"scale(1.02)":"scale(1)",shadow:g?`0 0 16px ${u.red}40`:"none"}},_=r?uo.filter(y=>n.has(y.id)&&!y.real||!n.has(y.id)&&y.real).slice(0,8):[];return d.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:14,animation:"fadeUp .4s ease"},children:[d.jsxs("div",{style:{textAlign:"center"},children:[d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:22,color:u.red,letterSpacing:2},children:"🔍 CAÇADOR DE SINTOMAS"}),d.jsx("div",{style:{color:u.gray,fontSize:13,marginTop:4},children:r?`${c} de 5 sintomas encontrados · ${h} erro${h!==1?"s":""}`:`${n.size}/5 selecionados — escolha exatamente 5 sintomas da hipertensão severa`})]}),r&&d.jsxs("div",{style:{textAlign:"center",background:p?`${u.green}15`:`${u.amber}11`,border:`1px solid ${p?u.green:u.amber}44`,borderRadius:16,padding:"16px 12px",animation:"popIn .4s ease"},children:[d.jsx("div",{style:{fontSize:44,marginBottom:4},children:p?"🏆":c>=4?"🥇":c>=3?"🥈":"🥉"}),d.jsxs("div",{style:{fontFamily:"Impact,sans-serif",fontSize:40,color:p?u.green:u.amber,filter:`drop-shadow(0 0 10px ${p?u.green:u.amber})`},children:[m," ",d.jsx("span",{style:{fontSize:18,color:u.gray},children:"pts"})]}),p&&d.jsx("div",{style:{color:u.green,fontSize:13,fontWeight:700,marginTop:4},children:"🎉 PERFEITO! Todos os sintomas encontrados!"})]}),d.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9},children:e.map(y=>{const g=n.has(y.id),f=x(y);return d.jsxs("button",{onClick:()=>a(y.id),style:{background:f.bg,border:f.bd,transform:f.transform,boxShadow:f.shadow,borderRadius:14,padding:"12px 8px",display:"flex",flexDirection:"column",alignItems:"center",gap:5,cursor:r?"default":"pointer",transition:"all .18s",minHeight:86,color:u.white,animation:r&&g?y.real?"correctPop .42s ease":"wrongBuzz .42s ease":"none"},children:[d.jsx("span",{style:{fontSize:26},children:y.emoji}),d.jsx("span",{style:{fontSize:10,fontWeight:700,textAlign:"center",lineHeight:1.3},children:y.text}),r&&d.jsx("span",{style:{fontSize:9,fontWeight:800,color:g&&y.real?u.green:g&&!y.real?u.red:!g&&y.real?u.yellow:u.gray},children:g&&y.real?"✓ CERTO":g&&!y.real?"✗ ERRADO":!g&&y.real?"← PERDEU":""})]},y.id)})}),r&&_.length>0&&d.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8,animation:"fadeUp .4s ease"},children:[d.jsx("div",{style:{color:u.teal,fontSize:11,fontWeight:800,letterSpacing:2},children:"💡 APRENDA COM OS ERROS"}),_.map(y=>d.jsxs("div",{style:{background:u.card,borderLeft:`3px solid ${y.real?u.yellow:u.red}`,borderRadius:"0 10px 10px 0",padding:"10px 12px"},children:[d.jsxs("div",{style:{fontSize:11,fontWeight:700,color:y.real?u.yellow:u.red,marginBottom:3},children:[y.emoji," ",y.text," ",y.real?"(é sintoma)":"(não é sintoma)"]}),d.jsx("div",{style:{fontSize:12,color:u.grayLt},children:y.tip})]},y.id))]}),r?d.jsx(et,{onClick:()=>t(m,p),color:u.green,size:"lg",style:{width:"100%",color:"#000"},children:"CONTINUAR → RESULTADO FINAL"}):d.jsxs(et,{onClick:()=>{if(n.size===s){const y=uo.filter(f=>f.real&&n.has(f.id)).length,g=uo.filter(f=>!f.real&&n.has(f.id)).length;y===5&&g===0?rt.levelUp():y>g?rt.correct():rt.wrong(),o(!0)}},color:u.red,size:"lg",style:{width:"100%",opacity:n.size<s?.4:1},children:["⚡ VERIFICAR RESPOSTAS ",n.size<s?`(${s-n.size} restantes)`:"→"]})]})}function eA({score:t,perfect:e,totalScore:n,playerName:i,onNext:r,onRestart:o}){const[s,a]=pe.useState(0);return pe.useEffect(()=>{e?rt.combo():rt.levelUp();const l=setTimeout(()=>a(1),600),c=setTimeout(()=>a(2),1400);return()=>{clearTimeout(l),clearTimeout(c)}},[]),d.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:18,animation:"fadeUp .4s ease"},children:[d.jsxs("div",{style:{textAlign:"center",background:`${u.purple}11`,border:`1px solid ${u.purple}33`,borderRadius:20,padding:"28px 20px",boxShadow:`0 0 40px ${u.purple}18`},children:[d.jsx("div",{style:{fontSize:64,marginBottom:8},children:e?"🏆":"🔍"}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:13,letterSpacing:4,color:u.purple,marginBottom:6},children:"JORNADA COMPLETA"}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:28,color:u.white,lineHeight:1.1,marginBottom:8},children:e?"EXPERT EM SINTOMAS!":"INVESTIGAÇÃO CONCLUÍDA"}),d.jsxs("p",{style:{color:u.grayLt,fontSize:13,lineHeight:1.6},children:["Você completou todos os 4 módulos do ",d.jsx("strong",{style:{color:u.white},children:"Pressão Quest"}),"!",d.jsx("br",{}),"Agora você sabe identificar riscos, histórico familiar, hábitos de prevenção e sintomas da hipertensão."]})]}),s>=1&&d.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,animation:"popIn .4s ease"},children:[d.jsxs("div",{style:{background:u.card,border:`1px solid ${u.yellow}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"},children:[d.jsx("div",{style:{color:u.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6},children:"PONTUAÇÃO TOTAL"}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:40,color:u.yellow,lineHeight:1},children:d.jsx(pi,{target:n})}),d.jsx("div",{style:{color:u.gray,fontSize:12},children:"4 módulos"})]}),d.jsxs("div",{style:{background:u.card,border:`1px solid ${u.purple}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"},children:[d.jsx("div",{style:{color:u.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6},children:"MÓDULO 4"}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:40,color:u.purple,lineHeight:1},children:d.jsx(pi,{target:t})}),d.jsx("div",{style:{color:u.gray,fontSize:12},children:"pts sintomas"})]})]}),s>=2&&d.jsxs("div",{style:{background:u.surface,borderLeft:`4px solid ${u.red}`,borderRadius:"0 14px 14px 0",padding:"14px 16px",animation:"fadeUp .4s ease"},children:[d.jsx("div",{style:{color:u.red,fontSize:13,fontWeight:800,marginBottom:6},children:"⚕️ Mensagem final"}),d.jsxs("p",{style:{color:u.grayLt,fontSize:13,lineHeight:1.7,margin:0},children:["A hipertensão afeta ",d.jsx("strong",{style:{color:u.white},children:"1 em cada 3 adultos"})," no Brasil — e muitos não sabem que têm. Meça sua pressão regularmente e, se notar esses sintomas, ",d.jsx("strong",{style:{color:u.yellow},children:"procure ajuda imediatamente"}),"."]})]}),d.jsx(et,{onClick:r,color:u.orange,size:"lg",style:{width:"100%"},children:"⚠️ MÓDULO 5 — CONSEQUÊNCIAS →"})]})}const tA=[{id:"avc",icon:"🧠",title:"AVC",color:u.red,intro:"João, 45 anos. Pressão 180/110 mmHg há meses sem tratamento. Hoje tudo muda.",steps:[{sit:"João acorda com fraqueza no lado direito do corpo e fala embaralhada.",choices:[{t:"Deitar e esperar passar",dmg:40,ok:!1,fb:"❌ Cada minuto sem atendimento destrói neurônios. João perdeu função permanentemente."},{t:"Tomar analgésico e observar",dmg:25,ok:!1,fb:"⚠️ Analgésico não trata AVC. O atraso agravou o dano cerebral."},{t:"Ligar SAMU (192) agora",dmg:0,ok:!0,fb:"✅ O SAMU iniciou tratamento no caminho. Neurônios foram salvos."}]},{sit:"No hospital, o médico pergunta quando os sintomas começaram exatamente.",choices:[{t:'"Não sei ao certo…"',dmg:30,ok:!1,fb:"❌ Sem horário exato, o trombolítico não pode ser usado. Tratamento limitado."},{t:'"Vi no relógio — faz 2 horas"',dmg:0,ok:!0,fb:"✅ O trombolítico age até 4,5h. Saber o horário salvou João da paralisia permanente."},{t:'"É desde ontem"',dmg:40,ok:!1,fb:"❌ Com mais de 4,5h, o trombolítico é perigoso. João ficou com sequelas graves."}]}],lesson:"A HAS é responsável por 70% dos AVCs no Brasil. Controlar a PA reduz o risco em 41%."},{id:"infarto",icon:"💔",title:"Infarto",color:u.red,intro:"Ana, 52 anos. Hipertensa sem controle há 10 anos. Sente dor intensa no peito irradiando para o braço.",steps:[{sit:"Ana sente dor no peito, suor frio e náusea. PA: 200/120 mmHg.",choices:[{t:'"É estresse, vou respirar fundo"',dmg:35,ok:!1,fb:"❌ Ignorar infarto pode ser fatal. A dor isquêmica não passa sozinha."},{t:"Pedir carona para o hospital",dmg:15,ok:!1,fb:"⚠️ Melhor que esperar, mas o SAMU tem desfibrilador e começa o tratamento antes."},{t:"Ligar 192 e mastigar AAS disponível",dmg:0,ok:!0,fb:"✅ AAS inibe o coágulo. SAMU reduz o tempo até reperfusão. Ana sobreviveu!"}]},{sit:"No hospital, a família precisa autorizar cateterismo de urgência.",choices:[{t:"Pedir segunda opinião antes",dmg:30,ok:!1,fb:"❌ Cada minuto = músculo cardíaco morto. 'Tempo é músculo'."},{t:"Autorizar imediatamente",dmg:0,ok:!0,fb:"✅ Cateterismo em < 90 minutos salvou o coração de Ana."},{t:"Aguardar médico de confiança chegar",dmg:40,ok:!1,fb:"❌ A espera custou músculo cardíaco permanente."}]}],lesson:"Hipertensos têm 3× mais risco de infarto. Controlar a PA reduz o risco em 25%."},{id:"renal",icon:"🫘",title:"Insuf. Renal",color:u.orange,intro:"Pedro, 38 anos. Hipertenso sem medicação regular por 15 anos. Creatinina: 4.2 mg/dL (normal: até 1.2).",steps:[{sit:"Pedro tem apenas 20% de função renal. Médico prescreveu medicação e dieta.",choices:[{t:"Tomar remédio só quando sentir mal",dmg:40,ok:!1,fb:"❌ HAS destrói os rins silenciosamente. Sem medicação contínua, o dano acelera."},{t:"Seguir medicação + dieta rigorosa",dmg:0,ok:!0,fb:"✅ Controle rigoroso pode estabilizar a função renal e adiar a diálise."},{t:"Beber mais água para 'lavar os rins'",dmg:20,ok:!1,fb:"❌ Com insuficiência avançada, mais água sobrecarrega os rins doentes."}]},{sit:"Médico sugere preparo de fístula (acesso preventivo para diálise). Pedro resiste.",choices:[{t:"Recusar — tenho certeza que não vou precisar",dmg:35,ok:!1,fb:"❌ Sem fístula pronta, diálise de emergência é mais arriscada."},{t:"Aceitar e manter tratamento rigoroso",dmg:0,ok:!0,fb:"✅ Preparar acesso não é desistir. É estar pronto. Decisão sábia."},{t:"Pesquisar remédios naturais online",dmg:30,ok:!1,fb:"❌ Sem evidência e potencialmente nefrotóxicos. Situação piorou."}]}],lesson:"HAS é a 2ª causa de insuficiência renal no Brasil. Controle precoce pode evitar a diálise."},{id:"jovem_hta",icon:"🧑‍⚕️",title:"Hipertensão Jovem",color:u.amber,intro:"Bia, 16 anos. Na triagem escolar, PA: 155/100 mmHg. O médico quer investigar. O pai acha exagero.",steps:[{sit:"Médico confirma hipertensão. Pai de Bia diz: 'é nervo, vai passar'. Bia precisa decidir.",choices:[{t:"Concordar com o pai e ignorar",dmg:40,ok:!1,fb:"❌ HAS juvenil ignorada danifica coração, rins e cérebro silenciosamente por anos."},{t:"Pedir segunda opinião e investigar a causa",dmg:0,ok:!0,fb:"✅ Bia descobriu doença renal leve causando HAS. Tratamento precoce impediu danos permanentes."},{t:"Tomar remédio 1 mês e parar",dmg:25,ok:!1,fb:"⚠️ Abandonar o tratamento fez a pressão voltar ainda mais alta."}]},{sit:"Com tratamento, médico orienta mudanças de estilo de vida. Bia escolhe o que vai fazer.",choices:[{t:"Só tomar o remédio, sem mudar hábitos",dmg:20,ok:!1,fb:"⚠️ Remédio ajuda, mas sem mudança de hábitos a dose aumenta progressivamente."},{t:"Mudar a alimentação E manter a medicação",dmg:0,ok:!0,fb:"✅ Bia normalizou a PA em 6 meses e reduziu a dose do remédio pela metade!"},{t:"Parar o remédio quando se sentir bem",dmg:35,ok:!1,fb:"❌ HAS não tem sintoma. Sentir-se bem não significa estar controlada. Crise horas depois."}]}],lesson:"HAS em adolescentes é subestimada — afeta 5% dos jovens no Brasil. Diagnóstico precoce muda tudo."},{id:"crise_familiar",icon:"👨‍👩‍👧",title:"Crise em Casa",color:u.orange,intro:"Lucas, 15 anos. São 23h. Sua mãe hipertensa acorda com PA 190/115, dor na nuca e visão embaçada. O pai não está.",steps:[{sit:"São 23h. Mãe com PA muito alta, sintomas neurológicos. Lucas está sozinho com ela.",choices:[{t:"Dar o remédio dela e colocar pra dormir",dmg:35,ok:!1,fb:"❌ Crise hipertensiva com visão embaçada é emergência. Remédio em casa não é suficiente."},{t:"Ligar para o SAMU (192) imediatamente",dmg:0,ok:!0,fb:"✅ Lucas agiu certo! A mãe foi atendida em 12 minutos. Sem sequelas."},{t:"Esperar o pai chegar para decidir",dmg:40,ok:!1,fb:"❌ Esperar 40 min com PA 190/115 e sintomas neurológicos causou dano vascular."}]},{sit:"No hospital, médico pergunta os remédios que a mãe usa. Lucas não sabe de cabeça.",choices:[{t:"Dizer que não sabe nada",dmg:15,ok:!1,fb:"⚠️ Sem saber os remédios, equipe perdeu tempo valioso buscando informações."},{t:"Voltar em casa buscar as caixas dos remédios",dmg:5,ok:!1,fb:"⚠️ Útil, mas Lucas poderia ter fotografado antes de sair de casa."},{t:"Mostrar fotos das caixas salvas no celular",dmg:0,ok:!0,fb:"✅ Lucas tinha fotos! O médico ajustou o tratamento em segundos."}]}],lesson:"Salve fotos dos remédios de quem você ama. Em emergência, essa informação salva minutos — e vidas."},{id:"obesidade",icon:"⚖️",title:"Peso e Pressão",color:u.yellow,intro:"Rodrigo, 17 anos, sobrepeso. Médico detecta PA 148/95. 'Pré-hipertensão grave. Seu peso está afetando a pressão.'",steps:[{sit:"Médico recomenda perda de peso antes de remédios. Rodrigo decide como agir.",choices:[{t:"Fazer dieta radical para emagrecer rápido",dmg:25,ok:!1,fb:"⚠️ Dietas radicais causam efeito sanfona e estresse metabólico. PA ficou instável."},{t:"Acompanhamento com nutricionista + caminhada",dmg:0,ok:!0,fb:"✅ Perda de 8kg em 4 meses normalizou a PA de Rodrigo sem precisar de remédio!"},{t:"Ignorar — pressão assim não mata jovem",dmg:40,ok:!1,fb:"❌ Em 2 anos sem controle, Rodrigo desenvolveu hipertrofia cardíaca. Dano permanente."}]},{sit:"Colegas oferecem termogênicos 'para secar'. Rodrigo está tentado.",choices:[{t:"Tomar — é natural, não faz mal",dmg:30,ok:!1,fb:"❌ Termogênicos e estimulantes elevam PA. Com pré-HAS, o risco de crise é real."},{t:"Consultar o médico antes de qualquer coisa",dmg:0,ok:!0,fb:"✅ Médico explicou que os suplementos eram contraindicados. Rodrigo evitou uma crise."},{t:"Tomar só nos dias de academia",dmg:20,ok:!1,fb:"⚠️ Efeito cumulativo. Mesmo uso esporádico elevou a PA nos dias seguintes."}]}],lesson:"Obesidade é a principal causa de HAS em jovens. Perda de 5–10% do peso pode normalizar a pressão sem remédios."},{id:"energetico",icon:"🥤",title:"Maratona de Estudos",color:u.purple,intro:"Nina, 16 anos, vai virar a noite estudando para prova. Ela tomou dois energéticos e agora sente palpitação e dor de cabeça.",steps:[{sit:"Nina sente o coração acelerado, tremor e pressão 160/100 depois dos energéticos.",choices:[{t:"Tomar mais energético para não dormir",dmg:40,ok:!1,fb:"❌ Mais estimulante pode piorar palpitação, ansiedade e pressão. A situação ficou perigosa."},{t:"Parar os estimulantes, beber água e avisar um adulto",dmg:0,ok:!0,fb:"✅ Ela interrompeu o gatilho e teve ajuda para monitorar a pressão com segurança."},{t:"Tomar remédio de pressão da avó",dmg:35,ok:!1,fb:"❌ Remédio de outra pessoa pode causar queda brusca ou mascarar algo grave."}]},{sit:"A prova é amanhã. Nina precisa decidir como se organizar depois do susto.",choices:[{t:"Dormir poucas horas e compensar no fim de semana",dmg:25,ok:!1,fb:"⚠️ Sono ruim mantém estresse alto e pode repetir o ciclo."},{t:"Planejar estudo em blocos e dormir 8h",dmg:0,ok:!0,fb:"✅ Rotina, sono e menos cafeína protegem cérebro, aprendizado e pressão."},{t:"Usar pré-treino para estudar",dmg:35,ok:!1,fb:"❌ Pré-treino é estimulante. Não é ferramenta de estudo e pode elevar a PA."}]}],lesson:"Energetico não é estratégia de estudo. Cafeína em excesso pode elevar batimentos, ansiedade e pressão arterial."},{id:"gamer",icon:"🎮",title:"Rankeada Sem Pausa",color:u.navy,intro:"Caio, 15 anos, passou 7 horas jogando sem levantar, com salgadinho e refrigerante. À noite sente tontura e dor de cabeça.",steps:[{sit:"Caio está tonto, irritado e não bebeu água direito. A mãe quer medir a pressão.",choices:[{t:"Recusar porque 'é coisa de velho'",dmg:30,ok:!1,fb:"❌ Jovem também pode ter pressão alta. Ignorar atrasa cuidado."},{t:"Medir a pressão e fazer pausa",dmg:0,ok:!0,fb:"✅ Medir trouxe informação. Pausa, água e descanso ajudaram a controlar o susto."},{t:"Continuar jogando para terminar a partida",dmg:25,ok:!1,fb:"⚠️ Mais estresse, tela e sedentarismo prolongaram os sintomas."}]},{sit:"No dia seguinte, Caio quer manter os games sem prejudicar a saúde.",choices:[{t:"Pausas a cada hora, água e lanche melhor",dmg:0,ok:!0,fb:"✅ Dá para jogar e cuidar da saúde. Pausas reduzem sedentarismo e tensão."},{t:"Trocar água por refrigerante zero",dmg:15,ok:!1,fb:"⚠️ Pode reduzir açúcar, mas não resolve hidratação, sono e sedentarismo."},{t:"Jogar só de madrugada para não ser interrompido",dmg:35,ok:!1,fb:"❌ Virar a noite prejudica sono, estresse e controle da pressão."}]}],lesson:"O problema não é jogar. É juntar muitas horas sentado, pouco sono, sal, açúcar e zero pausas."},{id:"bullying",icon:"😟",title:"Pressão Emocional",color:u.purple,intro:"Lara, 14 anos, sofre comentários sobre seu corpo na escola. Ela começou a comer escondido e dormir mal.",steps:[{sit:"Lara sente ansiedade antes da aula, dor de cabeça e evita Educação Física.",choices:[{t:"Guardar tudo e faltar às aulas",dmg:35,ok:!1,fb:"❌ Isolamento aumenta sofrimento, sedentarismo e piora a rotina."},{t:"Conversar com adulto de confiança e pedir ajuda",dmg:0,ok:!0,fb:"✅ Apoio reduz estresse e abre caminho para proteger saúde mental e física."},{t:"Fazer dieta extrema por conta própria",dmg:30,ok:!1,fb:"❌ Dieta radical pode causar efeito sanfona, culpa e piora do estresse."}]},{sit:"A escola chama Lara para montar um plano de cuidado.",choices:[{t:"Atividade física gradual e acompanhamento",dmg:0,ok:!0,fb:"✅ Movimento com acolhimento melhora autoestima, sono e risco cardiovascular."},{t:"Tomar remédio para emagrecer sem médico",dmg:40,ok:!1,fb:"❌ Remédios e estimulantes sem orientação podem elevar pressão e trazer riscos sérios."},{t:"Só ignorar os comentários e seguir sozinha",dmg:20,ok:!1,fb:"⚠️ Ignorar sem rede de apoio deixa Lara vulnerável ao estresse crônico."}]}],lesson:"Saúde cardiovascular também passa por saúde mental, acolhimento e ambiente seguro."},{id:"sal_oculto",icon:"🍜",title:"Sódio Escondido",color:u.amber,intro:"Vitor, 16 anos, acha que não come sal porque quase não usa saleiro. Mas vive de macarrão instantâneo, embutidos e molhos prontos.",steps:[{sit:"Na consulta, a pressão de Vitor deu 150/95. O médico pergunta sobre alimentos industrializados.",choices:[{t:"Dizer que não usa sal e encerrar assunto",dmg:25,ok:!1,fb:"⚠️ O sal oculto dos industrializados continuou fora do radar."},{t:"Mostrar a rotina real de lanches e rótulos",dmg:0,ok:!0,fb:"✅ O médico identificou sódio escondido e orientou trocas possíveis."},{t:"Cortar água para 'não reter líquido'",dmg:35,ok:!1,fb:"❌ Desidratação não trata pressão alta e pode causar outros problemas."}]},{sit:"Vitor precisa escolher uma mudança para começar esta semana.",choices:[{t:"Trocar temperos prontos por alho, cebola e ervas",dmg:0,ok:!0,fb:"✅ Uma troca realista reduziu sódio sem deixar a comida sem sabor."},{t:"Comer miojo sem o caldo, mas todo dia",dmg:18,ok:!1,fb:"⚠️ Ajuda um pouco, mas ainda mantém ultraprocessado como base da rotina."},{t:"Usar molho shoyu para substituir sal",dmg:30,ok:!1,fb:"❌ Shoyu costuma ter muito sódio. A troca pode piorar."}]}],lesson:"Muito sódio não vem só do saleiro. Ele aparece em temperos prontos, embutidos, salgadinhos e refeições instantâneas."}];function nA({onStart:t}){return d.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:20,animation:"fadeUp .4s ease"},children:[d.jsxs("div",{style:{textAlign:"center",background:`${u.red}11`,border:`1px solid ${u.red}33`,borderRadius:20,padding:"28px 20px",boxShadow:`0 0 50px ${u.red}15`},children:[d.jsx("div",{style:{fontSize:64,marginBottom:12,animation:"float 3s ease infinite"},children:"💀"}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:13,letterSpacing:4,color:u.red,marginBottom:8},children:"MÓDULO 5"}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:30,color:u.white,lineHeight:1.1,marginBottom:12},children:"CONSEQUÊNCIAS REAIS"}),d.jsxs("p",{style:{color:u.grayLt,fontSize:14,lineHeight:1.7},children:["Três histórias reais. Suas decisões determinam o que acontece.",d.jsx("br",{}),d.jsx("br",{}),"Cada escolha errada acumula dano ao corpo. Você está pronto?"]})]}),d.jsxs("div",{style:{background:u.card,borderRadius:14,padding:16,border:`1px solid ${u.border}`},children:[d.jsx("div",{style:{color:u.amber,fontSize:12,fontWeight:800,letterSpacing:2,marginBottom:10},children:"📋 COMO FUNCIONA"}),[["🎭","Você toma decisões em situações de emergência"],["💀","Escolhas erradas acumulam '% de dano'"],["✅","Escolhas certas salvam vidas"],["📊","Relatório final mostra o impacto das suas decisões"]].map(([e,n])=>d.jsxs("div",{style:{display:"flex",alignItems:"flex-start",gap:10,marginBottom:8},children:[d.jsx("span",{style:{fontSize:18,flexShrink:0},children:e}),d.jsx("span",{style:{color:u.grayLt,fontSize:13,lineHeight:1.5},children:n})]},n))]}),d.jsx(et,{onClick:t,color:u.red,size:"lg",style:{width:"100%"},children:"💀 ENTRAR NAS HISTÓRIAS"})]})}function iA({onFinish:t}){const[e]=pe.useState(()=>tf([...tA]).slice(0,3)),[n,i]=pe.useState(0),[r,o]=pe.useState(0),[s,a]=pe.useState(0),[l,c]=pe.useState(null),[h,m]=pe.useState(!1),[p,x]=pe.useState("intro"),_=e[n],y=_==null?void 0:_.steps[r],g=S=>{if(h)return;const M=_.steps[r].choices[S];M.ok?rt.correct():rt.wrong(),c(S),m(!0),a(w=>w+M.dmg)},f=()=>{r<_.steps.length-1?(o(S=>S+1),c(null),m(!1)):x("lesson")},v=()=>{n<e.length-1?(i(S=>S+1),o(0),c(null),m(!1),x("intro")):t(Math.max(0,60-s),s)};return d.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:14,animation:"fadeUp .4s ease"},children:[d.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[d.jsx(gn,{label:`Caso ${n+1}/${e.length}`,color:_.color}),d.jsx("div",{style:{marginLeft:"auto",background:`${u.red}22`,border:`1px solid ${u.red}44`,borderRadius:8,padding:"4px 10px"},children:d.jsxs("span",{style:{color:u.red,fontWeight:800,fontSize:13},children:["💀 ",s,"% dano"]})})]}),d.jsx(hr,{value:n*2+r,max:e.length*2,color:_.color}),p==="intro"&&d.jsxs("div",{style:{animation:"fadeUp .4s ease"},children:[d.jsxs("div",{style:{background:`${_.color}11`,border:`2px solid ${_.color}33`,borderRadius:16,padding:"20px 16px",marginBottom:14},children:[d.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,marginBottom:12},children:[d.jsx("span",{style:{fontSize:40},children:_.icon}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:20,color:_.color},children:_.title})]}),d.jsx("p",{style:{color:u.white,fontSize:14,lineHeight:1.7,margin:0},children:_.intro})]}),d.jsx(et,{onClick:()=>x("playing"),color:_.color,size:"lg",style:{width:"100%"},children:"🎭 ENTRAR NO CASO"})]}),p==="playing"&&y&&d.jsxs("div",{style:{animation:"slideIn .35s ease"},children:[d.jsxs("div",{style:{background:u.card,border:`1px solid ${_.color}44`,borderRadius:16,padding:"18px 16px",marginBottom:14},children:[d.jsx("div",{style:{color:u.gray,fontSize:11,fontWeight:700,letterSpacing:2,marginBottom:8},children:"SITUAÇÃO"}),d.jsx("p",{style:{color:u.white,fontSize:15,fontWeight:600,lineHeight:1.5,margin:0},children:y.sit})]}),d.jsx("div",{style:{display:"flex",flexDirection:"column",gap:9},children:y.choices.map((S,M)=>{let w=u.surface,A=`2px solid ${u.border}`,R=u.grayLt;return h?M===l&&S.ok?(w=`${u.green}22`,A=`2px solid ${u.green}`,R=u.white):M===l&&!S.ok?(w=`${u.red}22`,A=`2px solid ${u.red}`,R=u.white):S.ok?(w=`${u.green}11`,A=`2px solid ${u.green}55`):A=`2px solid ${u.border}44`:l===M&&(w=`${_.color}22`,A=`2px solid ${_.color}`,R=u.white),d.jsxs("button",{onClick:()=>g(M),style:{display:"flex",alignItems:"flex-start",gap:12,padding:"13px 15px",background:w,border:A,borderRadius:13,textAlign:"left",width:"100%",cursor:h?"default":"pointer",animation:h&&M===l?S.ok?"correctPop .45s ease":"wrongBuzz .42s ease":"none"},children:[d.jsx("div",{style:{width:28,height:28,borderRadius:8,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:12,background:h&&M===l&&S.ok?u.green:h&&M===l&&!S.ok?u.red:`${_.color}22`,border:`2px solid ${h&&M===l&&S.ok?u.green:h&&M===l&&!S.ok?u.red:_.color}`,color:h&&M===l?"#000":_.color},children:h&&M===l?S.ok?"✓":"✗":String.fromCharCode(65+M)}),d.jsx("span",{style:{color:R,fontWeight:l===M||h?700:500,fontSize:14,lineHeight:1.4},children:S.t})]},M)})}),h&&d.jsxs("div",{style:{animation:"fadeUp .3s ease",marginTop:12},children:[d.jsxs("div",{style:{background:y.choices[l].ok?`${u.green}15`:`${u.red}15`,border:`1px solid ${y.choices[l].ok?u.green:u.red}44`,borderRadius:12,padding:"12px 14px",marginBottom:10},children:[d.jsx("p",{style:{color:u.grayLt,fontSize:13,lineHeight:1.6,margin:0},children:y.choices[l].fb}),y.choices[l].dmg>0&&d.jsxs("div",{style:{color:u.red,fontWeight:800,fontSize:12,marginTop:6},children:["💀 +",y.choices[l].dmg,"% dano acumulado"]})]}),d.jsx(et,{onClick:f,color:_.color,size:"lg",style:{width:"100%"},children:r<_.steps.length-1?"PRÓXIMA SITUAÇÃO →":"VER LIÇÃO →"})]})]}),p==="lesson"&&d.jsxs("div",{style:{animation:"fadeUp .4s ease"},children:[d.jsxs("div",{style:{background:`${_.color}11`,border:`2px solid ${_.color}33`,borderRadius:16,padding:"20px 16px",marginBottom:14},children:[d.jsx("div",{style:{fontSize:40,marginBottom:8},children:_.icon}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:16,color:_.color,marginBottom:10},children:"LIÇÃO DO CASO"}),d.jsx("p",{style:{color:u.grayLt,fontSize:14,lineHeight:1.7,margin:0},children:_.lesson})]}),d.jsx(et,{onClick:v,color:n<e.length-1?u.teal:u.green,size:"lg",style:{width:"100%",color:"#000"},children:n<e.length-1?`PRÓXIMO: ${e[n+1].title} →`:"📊 VER RELATÓRIO DE DANO →"})]})]})}function rA({score:t,totalDamage:e,totalScore:n,onNext:i}){const[r,o]=pe.useState(0);pe.useEffect(()=>{e===0?rt.combo():rt.levelUp();const l=setTimeout(()=>o(1),600);return()=>clearTimeout(l)},[]);const s=e===0?u.green:e<=40?u.yellow:e<=80?u.orange:u.red,a=e===0?"ZERO DANO — PERFEITO!":e<=40?"DANO LEVE":e<=80?"DANO MODERADO":"DANO GRAVE";return d.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:18,animation:"fadeUp .4s ease"},children:[d.jsxs("div",{style:{textAlign:"center",background:`${s}11`,border:`2px solid ${s}33`,borderRadius:20,padding:"28px 20px"},children:[d.jsx("div",{style:{fontSize:56,marginBottom:8},children:"💀"}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:13,letterSpacing:4,color:s,marginBottom:6},children:"RELATÓRIO DE DANO"}),d.jsxs("div",{style:{fontFamily:"Impact,sans-serif",fontSize:48,color:s,lineHeight:1,marginBottom:4},children:[e,"%"]}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:16,color:s,marginBottom:12},children:a}),d.jsx("p",{style:{color:u.grayLt,fontSize:13,lineHeight:1.6},children:e===0?"Suas decisões foram perfeitas. Nenhuma vida foi comprometida.":e<=40?"Algumas escolhas atrasaram o atendimento, mas o impacto foi controlável.":e<=80?"Decisões erradas causaram dano significativo. Na vida real, isso muda o prognóstico.":"Acúmulo grave de decisões erradas. Cada minuto e cada escolha têm consequências reais."})]}),r>=1&&d.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,animation:"popIn .4s ease"},children:[d.jsxs("div",{style:{background:u.card,border:`1px solid ${u.yellow}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"},children:[d.jsx("div",{style:{color:u.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6},children:"PONTOS M5"}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:40,color:u.yellow,lineHeight:1},children:d.jsx(pi,{target:t})})]}),d.jsxs("div",{style:{background:u.card,border:`1px solid ${s}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"},children:[d.jsx("div",{style:{color:u.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6},children:"DANO ACUMULADO"}),d.jsxs("div",{style:{fontFamily:"Impact,sans-serif",fontSize:40,color:s,lineHeight:1},children:[e,"%"]})]})]}),d.jsx(et,{onClick:i,color:u.teal,size:"lg",style:{width:"100%",color:"#000"},children:"🌍 MÓDULO 6 — AGIR NA FAMÍLIA →"})]})}const mu=[{id:1,icon:"🩺",title:"Ir ao posto de saúde",desc:"Leve sua família à UBS (Unidade Básica de Saúde) para medir a pressão arterial. O serviço é gratuito pelo SUS em todo o Brasil.",commitment:"Me comprometo a levar minha família à UBS este mês",color:u.teal},{id:2,icon:"🧂",title:"Cozinhar com menos sal",desc:"Proponha receitas com menos sódio em casa. Use temperos naturais como alho, cebola, orégano e limão no lugar do sal.",commitment:"Me comprometo a ajudar a cozinhar com menos sal",color:u.green},{id:3,icon:"🚶",title:"Caminhar junto em família",desc:"Convide seus familiares para caminhar 30 minutos, pelo menos 3 vezes por semana. A atividade física em grupo é mais fácil de manter.",commitment:"Me comprometo a caminhar com minha família 3x/semana",color:u.amber},{id:4,icon:"💬",title:"Conversar sobre o histórico",desc:"Pergunte aos seus pais e avós sobre doenças da família. Conhecer o histórico é o primeiro passo para a prevenção.",commitment:"Me comprometo a conversar com minha família sobre saúde",color:u.purple},{id:5,icon:"📱",title:"Compartilhar o que aprendi",desc:"Use suas redes sociais para conscientizar amigos e colegas sobre hipertensão. Você pode salvar vidas com informação!",commitment:"Me comprometo a compartilhar sobre hipertensão nas redes",color:u.navy},{id:6,icon:"💊",title:"Ajudar com a medicação",desc:"Se alguém na família usa remédio para pressão, ajude a lembrar de tomar. A adesão ao tratamento é um dos maiores desafios.",commitment:"Me comprometo a ajudar minha família com o tratamento",color:u.red}];function oA({onStart:t}){return d.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:20,animation:"fadeUp .4s ease"},children:[d.jsxs("div",{style:{textAlign:"center",background:`${u.teal}11`,border:`1px solid ${u.teal}33`,borderRadius:20,padding:"28px 20px",boxShadow:`0 0 50px ${u.teal}15`},children:[d.jsx("div",{style:{fontSize:64,marginBottom:12,animation:"float 3s ease infinite"},children:"🏥"}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:13,letterSpacing:4,color:u.teal,marginBottom:8},children:"MÓDULO 6"}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:30,color:u.white,lineHeight:1.1,marginBottom:12},children:"COMO AJUDAR MINHA FAMÍLIA"}),d.jsxs("p",{style:{color:u.grayLt,fontSize:14,lineHeight:1.7},children:["Você aprendeu sobre riscos, sintomas e consequências.",d.jsx("br",{}),d.jsx("br",{}),"Agora é hora de agir! Monte seu plano de ação familiar."]})]}),d.jsxs("div",{style:{background:u.card,borderRadius:14,padding:16,border:`1px solid ${u.border}`},children:[d.jsx("div",{style:{color:u.amber,fontSize:12,fontWeight:800,letterSpacing:2,marginBottom:10},children:"📋 COMO FUNCIONA"}),[["🤝","Veja 6 ações concretas que você pode fazer"],["✅","Clique em 'Me comprometo!' em cada uma"],["⭐","+15 pontos por compromisso assumido"],["🏆","Leve seu plano para a vida real!"]].map(([e,n])=>d.jsxs("div",{style:{display:"flex",alignItems:"flex-start",gap:10,marginBottom:8},children:[d.jsx("span",{style:{fontSize:18,flexShrink:0},children:e}),d.jsx("span",{style:{color:u.grayLt,fontSize:13,lineHeight:1.5},children:n})]},n))]}),d.jsx(et,{onClick:t,color:u.teal,size:"lg",style:{width:"100%",color:"#000"},children:"🏥 VER MEU PLANO DE AÇÃO"})]})}function sA({onFinish:t}){const[e,n]=pe.useState(new Set),i=e.size*15,r=e.size===mu.length,o=s=>n(a=>{const l=new Set(a);return l.has(s)||(rt.correct(),l.add(s)),l});return d.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:14,animation:"fadeUp .4s ease"},children:[d.jsxs("div",{style:{textAlign:"center"},children:[d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:20,color:u.teal,letterSpacing:2},children:"🏥 PLANO DE AÇÃO FAMILIAR"}),d.jsxs("div",{style:{color:u.gray,fontSize:13,marginTop:4},children:[e.size," compromissos assumidos · ",i," pts"]})]}),d.jsx(hr,{value:e.size,max:mu.length,color:u.teal}),d.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:mu.map(s=>{const a=e.has(s.id);return d.jsxs("div",{style:{background:a?`${s.color}11`:u.card,border:`2px solid ${a?s.color+"55":u.border}`,borderRadius:16,padding:"16px",transition:"all .3s",boxShadow:a?`0 0 14px ${s.color}22`:"none",animation:a?"correctPop .38s ease":"none"},children:[d.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,marginBottom:10},children:[d.jsx("span",{style:{fontSize:32},children:s.icon}),d.jsx("div",{style:{fontWeight:800,fontSize:15,color:a?s.color:u.white},children:s.title}),a&&d.jsx("span",{style:{marginLeft:"auto",color:s.color,fontSize:14,fontWeight:800},children:"✓ +15"})]}),d.jsx("p",{style:{color:u.grayLt,fontSize:13,lineHeight:1.6,margin:"0 0 12px"},children:s.desc}),a?d.jsxs("div",{style:{background:`${s.color}22`,border:`1px solid ${s.color}44`,borderRadius:10,padding:"10px 14px",color:s.color,fontWeight:700,fontSize:13,textAlign:"center"},children:["✅ ",s.commitment]}):d.jsxs(et,{onClick:()=>o(s.id),color:s.color,style:{width:"100%",color:"#000",fontSize:13},children:["🤝 ",s.commitment]})]},s.id)})}),e.size>0&&d.jsx(et,{onClick:()=>t(i,e.size),color:r?u.green:u.amber,size:"lg",style:{width:"100%",color:"#000",animation:"popIn .4s ease"},children:r?"🎯 QUIZ FINAL →":`🎯 CONTINUAR COM ${e.size} COMPROMISSO${e.size>1?"S":""} →`})]})}const aA=[{id:"m1a",module:"Módulo 1",moduleColor:u.red,icon:"❤️",q:"Qual desses hábitos aumenta MAIS o risco de hipertensão?",opts:["Comer pouca fruta","Fumar cigarro","Dormir 8 horas por dia","Praticar esportes"],correct:1,exp:"O cigarro contrai os vasos imediatamente, elevando a PA em 10–20 mmHg por 30 min após cada cigarro."},{id:"m1b",module:"Módulo 1",moduleColor:u.red,icon:"❤️",q:"Qual é o valor de pressão arterial considerado NORMAL para um adolescente saudável?",opts:["180/100 mmHg","140/90 mmHg","120/80 mmHg","100/60 mmHg"],correct:2,exp:"120/80 mmHg é o valor ideal. Acima de 130/80 já é considerado elevado — mesmo em adolescentes."},{id:"m1c",module:"Módulo 1",moduleColor:u.red,icon:"❤️",q:"Por que adolescentes com obesidade têm maior risco de hipertensão?",opts:["Porque não praticam esportes","Porque o tecido adiposo libera substâncias que elevam a PA","Porque dormem tarde","Porque ficam muito no celular"],correct:1,exp:"O tecido adiposo produz hormônios inflamatórios e ativa o sistema nervoso simpático, elevando diretamente a pressão arterial."},{id:"m1d",module:"Módulo 1",moduleColor:u.red,icon:"❤️",q:"Qual hábito ajuda a descobrir cedo se a pressão está alta?",opts:["Medir a pressão periodicamente","Evitar beber água","Tomar energético antes da escola","Comer mais sal no almoço"],correct:0,exp:"Medir a pressão de tempos em tempos é essencial porque a hipertensão pode não causar sintomas no começo."},{id:"m1e",module:"Módulo 1",moduleColor:u.red,icon:"❤️",q:"Qual combinação aumenta o risco de pressão alta em adolescentes?",opts:["Sono adequado e esporte","Ultraprocessados, sedentarismo e pouco sono","Frutas, água e caminhada","Consulta anual e alimentação equilibrada"],correct:1,exp:"Sódio em excesso, pouca atividade física e sono ruim somam risco cardiovascular desde a adolescência."},{id:"m1f",module:"Módulo 1",moduleColor:u.red,icon:"❤️",q:"Por que o consumo frequente de energéticos merece atenção?",opts:["Porque sempre hidrata melhor que água","Porque pode elevar frequência cardíaca e pressão","Porque reduz o sódio do corpo","Porque cura dor de cabeça"],correct:1,exp:"Energéticos têm cafeína e estimulantes que podem elevar os batimentos e a pressão, especialmente em excesso."},{id:"m1g",module:"Módulo 1",moduleColor:u.red,icon:"❤️",q:"Qual situação merece medir a pressão e contar para um adulto?",opts:["Dor de cabeça forte, tontura e palpitação","Vontade de ouvir música","Fome antes do almoço","Sono depois da aula"],correct:0,exp:"Sintomas fortes ou diferentes do normal merecem atenção, principalmente se vierem com histórico familiar ou hábitos de risco."},{id:"m1h",module:"Módulo 1",moduleColor:u.red,icon:"❤️",q:"Qual hábito diário protege mais contra pressão alta?",opts:["Adicionar mais sal antes de provar","Dormir bem, se movimentar e comer melhor","Ficar sentado para economizar energia","Tomar estimulante para render mais"],correct:1,exp:"Pressão saudável depende de rotina: sono, movimento, alimentação com menos sódio e acompanhamento quando necessário."},{id:"m2a",module:"Módulo 2",moduleColor:u.amber,icon:"🧬",q:"Se seu pai E sua mãe têm hipertensão, o que isso significa para você?",opts:["Nada — apenas hábitos importam","Risco aumentado por herança genética","Zero risco se fizer exercícios","Risco só se for obeso"],correct:1,exp:"Pais hipertensos conferem peso genético 1.4× maior. Histórico bilateral aumenta muito o risco herdado."},{id:"m2b",module:"Módulo 2",moduleColor:u.amber,icon:"🧬",q:"O que é a 'herança genética' no contexto da hipertensão?",opts:["Dívidas da família","Tendência de desenvolver HAS transmitida pelos genes","Dinheiro herdado","Histórico escolar dos pais"],correct:1,exp:"Genes que predispõem à HAS são transmitidos entre gerações. Conhecer o histórico familiar é o primeiro passo para a prevenção."},{id:"m2c",module:"Módulo 2",moduleColor:u.amber,icon:"🧬",q:"Além da genética, o que mais a família transmite que influencia a hipertensão?",opts:["Trauma de infância","Hábitos alimentares e de vida aprendidos em casa","Tipo sanguíneo","Cor dos olhos"],correct:1,exp:"Famílias compartilham ambiente, alimentação e hábitos. Esses comportamentos aprendidos têm tanto impacto quanto a genética."},{id:"m2d",module:"Módulo 2",moduleColor:u.amber,icon:"🧬",q:"Qual informação familiar é mais útil para prevenir hipertensão?",opts:["Histórico de pressão alta, AVC, infarto e diabetes","Marca de celular dos familiares","Time de futebol da família","Altura exata dos primos"],correct:0,exp:"Conhecer doenças cardiovasculares na família ajuda a identificar risco aumentado e agir mais cedo."},{id:"m2e",module:"Módulo 2",moduleColor:u.amber,icon:"🧬",q:"Se há hipertensão na família, qual atitude é melhor?",opts:["Ignorar porque é inevitável","Monitorar, melhorar hábitos e procurar orientação","Tomar remédio sem consulta","Parar todas as atividades físicas"],correct:1,exp:"Histórico familiar aumenta risco, mas hábitos saudáveis e acompanhamento reduzem muito a chance de complicações."},{id:"m2f",module:"Módulo 2",moduleColor:u.amber,icon:"🧬",q:"Por que conversar com avós e pais sobre saúde ajuda?",opts:["Porque substitui consulta médica","Porque revela padrões de risco que podem se repetir","Porque muda instantaneamente seus genes","Porque evita qualquer exame"],correct:1,exp:"A conversa familiar revela pistas importantes para prevenção, como hipertensão, AVC e doenças cardíacas precoces."},{id:"m2g",module:"Módulo 2",moduleColor:u.amber,icon:"🧬",q:"Qual pergunta é útil para mapear risco familiar?",opts:["Alguém mede pressão ou usa remédio para pressão?","Qual série todo mundo assiste?","Quem tem o celular mais novo?","Quem dorme mais tarde nas férias?"],correct:0,exp:"Perguntar sobre pressão, remédios, AVC, infarto e diabetes ajuda a entender o risco familiar."},{id:"m2h",module:"Módulo 2",moduleColor:u.amber,icon:"🧬",q:"Se a família tem muito caso de hipertensão, o que isso muda?",opts:["Nada, porque adolescente nunca tem risco","Mostra que vale prevenir e medir mais cedo","Obriga todos a tomar o mesmo remédio","Impede qualquer esporte"],correct:1,exp:"Histórico familiar não é sentença, mas é sinal para cuidar antes: medir, conversar com profissionais e melhorar hábitos."},{id:"m3a",module:"Módulo 3",moduleColor:u.green,icon:"🛡️",q:"Qual dieta foi criada especificamente para combater a hipertensão?",opts:["Dieta Keto","Dieta DASH","Dieta Paleolítica","Jejum Intermitente"],correct:1,exp:"A dieta DASH (Dietary Approaches to Stop Hypertension) reduz a PA em até 11 mmHg. Rica em frutas, vegetais e pobre em sódio."},{id:"m3b",module:"Módulo 3",moduleColor:u.green,icon:"🛡️",q:"Quantos minutos de exercício moderado por semana são recomendados para reduzir o risco de HAS?",opts:["30 minutos","60 minutos","150 minutos","500 minutos"],correct:2,exp:"A OMS recomenda 150 min/semana de atividade moderada — equivale a apenas 30 minutos, 5 dias por semana!"},{id:"m3c",module:"Módulo 3",moduleColor:u.green,icon:"🛡️",q:"Qual alimento protege ativamente contra a hipertensão por ser rico em potássio?",opts:["Salsicha","Banana","Refrigerante diet","Macarrão instantâneo"],correct:1,exp:"O potássio da banana relaxa os vasos e neutraliza parte do efeito do sódio. Banana diária = aliada do coração!"},{id:"m3d",module:"Módulo 3",moduleColor:u.green,icon:"🛡️",q:"Qual troca ajuda a reduzir o sódio no dia a dia?",opts:["Temperos naturais no lugar de temperos prontos","Mais salgadinho no lanche","Miojo com todo o sachê","Refrigerante no lugar de água"],correct:0,exp:"Temperos naturais como alho, cebola, limão e ervas dão sabor com menos sódio."},{id:"m3e",module:"Módulo 3",moduleColor:u.green,icon:"🛡️",q:"Qual prática ajuda sono e pressão ao mesmo tempo?",opts:["Usar celular até dormir","Criar rotina de sono e reduzir tela à noite","Virar a noite estudando sempre","Tomar energético de madrugada"],correct:1,exp:"Sono regular e menos tela à noite reduzem estresse fisiológico e ajudam no controle da pressão."},{id:"m3f",module:"Módulo 3",moduleColor:u.green,icon:"🛡️",q:"Qual é uma meta simples de movimento para começar?",opts:["Ficar sentado o dia todo","Caminhar 30 minutos em vários dias da semana","Fazer só um treino por ano","Evitar educação física"],correct:1,exp:"Caminhadas regulares já contam como atividade física e ajudam coração, vasos e controle de peso."},{id:"m3g",module:"Módulo 3",moduleColor:u.green,icon:"🛡️",q:"Qual escolha é melhor antes de dormir?",opts:["Energetico para estudar mais","Diminuir telas e manter rotina de sono","Salgadinho bem salgado","Virar a noite no celular"],correct:1,exp:"Sono regular reduz estresse fisiológico e ajuda o corpo a regular pressão, fome e energia."},{id:"m3h",module:"Módulo 3",moduleColor:u.green,icon:"🛡️",q:"Qual lanche combina melhor com prevenção?",opts:["Fruta e água","Salgadinho com refrigerante","Miojo com sachê completo","Embutido com molho pronto"],correct:0,exp:"Frutas, água e comida menos processada ajudam a reduzir açúcar, sódio e excesso de calorias."},{id:"m4a",module:"Módulo 4",moduleColor:u.red,icon:"🔍",q:"Qual é o sintoma mais clássico de uma crise hipertensiva severa?",opts:["Febre alta","Tosse seca intensa","Dor de cabeça forte na nuca","Coceira na pele"],correct:2,exp:"A cefaleia occipital (nuca) é o sintoma mais característico da hipertensão severa, especialmente ao acordar."},{id:"m4b",module:"Módulo 4",moduleColor:u.red,icon:"🔍",q:"Por que a hipertensão é chamada de 'assassina silenciosa'?",opts:["Porque mata à noite","Porque não tem sintomas na maioria dos casos","Porque é discreta nas consultas","Porque só aparece em idosos"],correct:1,exp:"Cerca de 75% dos hipertensos não sabem que têm a doença. Sem sintomas visíveis, a PA alta danifica órgãos silenciosamente por anos."},{id:"m4c",module:"Módulo 4",moduleColor:u.red,icon:"🔍",q:"Qual sintoma NÃO é associado à hipertensão severa?",opts:["Dor de cabeça na nuca","Visão embaçada","Tontura","Febre acima de 39°C"],correct:3,exp:"Febre não é sintoma de HAS. Os sinais de crise hipertensiva incluem cefaleia occipital, visão turva, tontura e sangramento nasal."},{id:"m4d",module:"Módulo 4",moduleColor:u.red,icon:"🔍",q:"O que torna a hipertensão perigosa mesmo sem sintomas?",opts:["Ela pode danificar vasos e órgãos lentamente","Ela muda a cor da pele","Ela sempre dá febre","Ela só aparece durante esportes"],correct:0,exp:"A pressão alta pode machucar coração, rins, cérebro e olhos por muito tempo antes de gerar sinais claros."},{id:"m4e",module:"Módulo 4",moduleColor:u.red,icon:"🔍",q:"Qual sinal pode aparecer em uma crise hipertensiva?",opts:["Visão embaçada ou dor forte na cabeça","Crescimento instantâneo","Cabelo ficando branco","Alergia a frutas"],correct:0,exp:"Visão embaçada, dor forte na cabeça, tontura e falta de ar podem indicar situação de alerta."},{id:"m4f",module:"Módulo 4",moduleColor:u.red,icon:"🔍",q:"Qual é a melhor forma de confirmar pressão alta?",opts:["Adivinhar pelos sintomas","Medir com aparelho adequado e repetir quando necessário","Olhar a cor dos olhos","Contar quantas horas usou celular"],correct:1,exp:"A confirmação depende de medidas corretas da pressão, idealmente com orientação de profissional de saúde."},{id:"m4g",module:"Módulo 4",moduleColor:u.red,icon:"🔍",q:"Qual frase sobre sintomas de hipertensão está correta?",opts:["Sempre dá sintoma forte","Pode não dar sintoma por muito tempo","Só dá coceira","Só aparece quando a pessoa corre"],correct:1,exp:"A hipertensão muitas vezes é silenciosa. Por isso medir a pressão é tão importante."},{id:"m4h",module:"Módulo 4",moduleColor:u.red,icon:"🔍",q:"Qual conjunto de sinais pede atenção urgente?",opts:["Dor no peito, falta de ar e confusão","Unha grande e cabelo seco","Fome e sono depois da escola","Vontade de jogar"],correct:0,exp:"Dor no peito, falta de ar, confusão, fraqueza em um lado do corpo ou visão alterada podem indicar emergência."},{id:"m5a",module:"Módulo 5",moduleColor:u.orange,icon:"⚠️",q:"Qual é a consequência mais grave da hipertensão não controlada no cérebro?",opts:["Dor de cabeça crônica","Perda de memória leve","AVC (derrame cerebral)","Alergia cerebral"],correct:2,exp:"O AVC é a consequência mais grave — a HAS é responsável por 70% dos AVCs no Brasil."},{id:"m5b",module:"Módulo 5",moduleColor:u.orange,icon:"⚠️",q:"Quantos AVCs no Brasil têm hipertensão como principal fator de risco?",opts:["20%","45%","70%","95%"],correct:2,exp:"70% dos AVCs têm HAS como principal causa. Controlar a PA sistólica em 10 mmHg reduz o risco em 41%."},{id:"m5c",module:"Módulo 5",moduleColor:u.orange,icon:"⚠️",q:"O que pode acontecer com os olhos de quem tem hipertensão severa sem controle?",opts:["Mudança de cor dos olhos","Danos na retina podendo causar cegueira","Necessidade de óculos mais fortes","Olhos permanentemente avermelhados"],correct:1,exp:"A retinopatia hipertensiva danifica os vasos da retina, podendo causar perda parcial ou total da visão. Uma das complicações mais graves da HAS."},{id:"m5d",module:"Módulo 5",moduleColor:u.orange,icon:"⚠️",q:"Qual órgão pode ser afetado pela hipertensão além do coração?",opts:["Rins","Cabelo","Unhas apenas","Dentes de leite"],correct:0,exp:"Os rins têm muitos vasos pequenos e podem ser danificados pela pressão alta persistente."},{id:"m5e",module:"Módulo 5",moduleColor:u.orange,icon:"⚠️",q:"Como a hipertensão prejudica o coração com o tempo?",opts:["Faz o coração trabalhar contra mais pressão","Faz o coração virar músculo do braço","Impede qualquer batimento","Sempre causa febre"],correct:0,exp:"Com pressão alta, o coração precisa fazer mais força para bombear sangue, o que pode causar sobrecarga."},{id:"m5f",module:"Módulo 5",moduleColor:u.orange,icon:"⚠️",q:"Qual é a melhor ideia sobre as consequências da hipertensão?",opts:["Só importam depois dos 80 anos","Podem ser prevenidas com controle e hábitos desde cedo","Não atingem adolescentes nunca","Desaparecem com refrigerante diet"],correct:1,exp:"Prevenção precoce reduz risco de AVC, infarto, doença renal e danos nos olhos ao longo da vida."},{id:"m5g",module:"Módulo 5",moduleColor:u.orange,icon:"⚠️",q:"Por que cuidar da pressão ainda jovem importa?",opts:["Porque dano nos vasos pode acumular com o tempo","Porque pressão alta melhora com mais sal","Porque só vale para atletas","Porque evita precisar dormir"],correct:0,exp:"Pressão alta repetida machuca vasos e órgãos aos poucos. Quanto antes cuidar, menor o risco futuro."},{id:"m5h",module:"Módulo 5",moduleColor:u.orange,icon:"⚠️",q:"Qual consequência pode aparecer quando a pressão fica alta por anos?",opts:["Rins sobrecarregados e coração mais exigido","Visão noturna de super-herói","Crescimento mais rápido","Imunidade perfeita"],correct:0,exp:"Hipertensão persistente pode afetar rins, coração, cérebro e olhos."},{id:"m6a",module:"Módulo 6",moduleColor:u.teal,icon:"🏥",q:"Onde você pode medir a pressão arterial GRATUITAMENTE no Brasil?",opts:["Só em hospitais particulares","Na UBS (Unidade Básica de Saúde)","Apenas com receita médica","Só em laboratórios especializados"],correct:1,exp:"As UBSs (postos de saúde do SUS) oferecem medição gratuita em todo o Brasil — sem precisar de receita."},{id:"m6b",module:"Módulo 6",moduleColor:u.teal,icon:"🏥",q:"Qual é o número correto para chamar o SAMU no Brasil?",opts:["190","192","193","197"],correct:1,exp:"192 é o número do SAMU. Funciona 24h, gratuitamente, em todo o Brasil. Salve agora no seu celular!"},{id:"m6c",module:"Módulo 6",moduleColor:u.teal,icon:"🏥",q:"Ao perceber que alguém está em crise hipertensiva, o que NÃO se deve fazer?",opts:["Manter a pessoa deitada e calma","Ligar para o SAMU (192)","Dar os remédios prescritos se consciente","Dar aspirina para 'diluir o sangue'"],correct:3,exp:"Aspirina não trata crise hipertensiva. O correto é manter calma, chamar o SAMU e dar apenas os remédios já prescritos para HAS."},{id:"m6d",module:"Módulo 6",moduleColor:u.teal,icon:"🏥",q:"Quem pode ajudar a acompanhar pressão alta na comunidade?",opts:["UBS, equipe de saúde e familiares","Apenas influenciadores","Só lojas de suplemento","Ninguém, deve ser segredo"],correct:0,exp:"UBS, profissionais de saúde e rede familiar ajudam no acompanhamento e na adesão aos cuidados."},{id:"m6e",module:"Módulo 6",moduleColor:u.teal,icon:"🏥",q:"Qual atitude é correta ao ajudar alguém com pressão alta?",opts:["Incentivar acompanhamento e hábitos saudáveis","Mandar parar remédio sozinho","Oferecer muito sal para animar","Esconder sintomas graves"],correct:0,exp:"Apoio prático, acompanhamento e hábitos saudáveis são formas seguras de ajudar."},{id:"m6f",module:"Módulo 6",moduleColor:u.teal,icon:"🏥",q:"Quando há dor no peito, falta de ar ou confusão mental junto com pressão muito alta, o que fazer?",opts:["Esperar passar jogando videogame","Procurar ajuda urgente ou chamar o SAMU 192","Tomar qualquer remédio de outra pessoa","Fazer exercício intenso"],correct:1,exp:"Sinais graves junto com pressão alta pedem atendimento urgente. No Brasil, o SAMU atende pelo 192."},{id:"m6g",module:"Módulo 6",moduleColor:u.teal,icon:"🏥",q:"Qual atitude ajuda sua família de forma segura?",opts:["Guardar foto dos remédios usados pelos familiares","Misturar remédios para fazer efeito rápido","Mandar parar tratamento quando melhorar","Trocar consulta por dicas de internet"],correct:0,exp:"Saber quais remédios a pessoa usa ajuda muito em emergências e consultas."},{id:"m6h",module:"Módulo 6",moduleColor:u.teal,icon:"🏥",q:"Qual é um bom jeito de virar multiplicador de saúde?",opts:["Compartilhar informação confiável e incentivar medição","Assustar todo mundo com fake news","Prometer cura rápida","Receitar remédio para amigos"],correct:0,exp:"Adolescente também pode ajudar: falar sobre prevenção, orientar a medir pressão e buscar serviços de saúde."}];function gu(){return["Módulo 1","Módulo 2","Módulo 3","Módulo 4","Módulo 5","Módulo 6"].map(e=>{const n=aA.filter(i=>i.module===e);return n[Math.floor(Math.random()*n.length)]})}function lA({finalQuiz:t,onStart:e}){return d.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:20,animation:"fadeUp .4s ease"},children:[d.jsxs("div",{style:{textAlign:"center",background:`${u.purple}11`,border:`1px solid ${u.purple}33`,borderRadius:20,padding:"28px 20px",boxShadow:`0 0 50px ${u.purple}15`},children:[d.jsx("div",{style:{fontSize:64,marginBottom:12,animation:"hb 1.4s ease infinite"},children:"🎯"}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:13,letterSpacing:4,color:u.purple,marginBottom:8},children:"QUIZ FINAL"}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:30,color:u.white,lineHeight:1.1,marginBottom:12},children:"DESAFIO DO MESTRE"}),d.jsx("p",{style:{color:u.grayLt,fontSize:14,lineHeight:1.7},children:"Uma pergunta de cada módulo para testar tudo que você aprendeu. Você está pronto?"})]}),d.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8},children:t.map(n=>d.jsxs("div",{style:{background:u.surface,border:`1px solid ${n.moduleColor}33`,borderRadius:12,padding:"10px 8px",textAlign:"center"},children:[d.jsx("div",{style:{fontSize:20},children:n.icon}),d.jsx("div",{style:{color:n.moduleColor,fontWeight:800,fontSize:11},children:n.module})]},n.id))}),d.jsx("div",{style:{background:u.card,borderRadius:14,padding:14,border:`1px solid ${u.border}`},children:[["🎯","6 perguntas — uma de cada módulo"],["✅","Acerto: +20 pontos"],["❌","Erro: feedback educativo"],["🏆","Acerte tudo: título MESTRE DA SAÚDE"]].map(([n,i])=>d.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:8},children:[d.jsx("span",{style:{fontSize:16,flexShrink:0},children:n}),d.jsx("span",{style:{color:u.grayLt,fontSize:13},children:i})]},i))}),d.jsx(et,{onClick:e,color:u.purple,size:"lg",style:{width:"100%"},children:"🎯 INICIAR QUIZ FINAL"})]})}function cA({finalQuiz:t,onFinish:e}){const[n,i]=pe.useState(0),[r,o]=pe.useState([]),[s,a]=pe.useState(null),[l,c]=pe.useState(!1),h=t[n],m=s===(h==null?void 0:h.correct),p=_=>{l||(_===h.correct?rt.correct():rt.wrong(),a(_),c(!0))},x=()=>{const _=[...r,{qi:n,sel:s,correct:s===h.correct}];if(o(_),n<t.length-1)i(y=>y+1),a(null),c(!1);else{const y=_.filter(g=>g.correct).length*20;e(y,_)}};return h?d.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:14,animation:"slideIn .35s ease"},children:[d.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[d.jsx(gn,{label:h.module,color:h.moduleColor}),d.jsxs("span",{style:{color:u.gray,fontSize:13,marginLeft:"auto"},children:[n+1,"/",t.length]})]}),d.jsx(hr,{value:n,max:t.length,color:h.moduleColor}),d.jsxs("div",{style:{background:u.card,border:`1px solid ${h.moduleColor}33`,borderRadius:16,padding:20,boxShadow:`0 0 24px ${h.moduleColor}10`},children:[d.jsx("div",{style:{fontSize:36,marginBottom:8},children:h.icon}),d.jsx("p",{style:{color:u.white,fontSize:17,fontWeight:800,lineHeight:1.4,margin:0},children:h.q})]}),d.jsx("div",{style:{display:"flex",flexDirection:"column",gap:9},children:h.opts.map((_,y)=>{let g=u.surface,f=`2px solid ${u.border}`,v=u.grayLt;return l?y===h.correct?(g=`${u.green}22`,f=`2px solid ${u.green}`,v=u.white):y===s&&y!==h.correct?(g=`${u.red}22`,f=`2px solid ${u.red}`,v=u.white):f=`2px solid ${u.border}44`:s===y&&(g=`${h.moduleColor}22`,f=`2px solid ${h.moduleColor}`,v=u.white),d.jsxs("button",{onClick:()=>p(y),style:{display:"flex",alignItems:"center",gap:12,padding:"13px 15px",background:g,border:f,borderRadius:13,textAlign:"left",animation:l&&y===s?y===h.correct?"correctPop .45s ease":"wrongBuzz .42s ease":"none"},children:[d.jsx("div",{style:{width:28,height:28,borderRadius:8,flexShrink:0,background:l&&y===h.correct?u.green:l&&y===s&&y!==h.correct?u.red:`${h.moduleColor}22`,border:`2px solid ${l&&y===h.correct?u.green:l&&y===s&&y!==h.correct?u.red:h.moduleColor}`,display:"flex",alignItems:"center",justifyContent:"center",color:"#000",fontWeight:900,fontSize:12},children:l&&y===h.correct?"✓":l&&y===s&&y!==h.correct?"✗":String.fromCharCode(65+y)}),d.jsx("span",{style:{color:v,fontWeight:s===y||l?700:500,fontSize:14,lineHeight:1.4},children:_})]},y)})}),l&&d.jsxs("div",{style:{animation:"fadeUp .3s ease"},children:[d.jsxs("div",{style:{background:m?`${u.green}15`:`${u.red}15`,border:`1px solid ${m?u.green:u.red}44`,borderRadius:12,padding:"12px 14px",marginBottom:10},children:[d.jsx("div",{style:{fontWeight:800,color:m?u.green:u.red,fontSize:14,marginBottom:4},children:m?"✅ Correto! +20 pts":"❌ Não foi dessa vez..."}),d.jsx("p",{style:{color:u.grayLt,fontSize:13,lineHeight:1.6,margin:0},children:h.exp})]}),d.jsx(et,{onClick:x,color:h.moduleColor,size:"lg",style:{width:"100%",color:"#000"},children:n<t.length-1?"PRÓXIMA PERGUNTA →":"🏆 VER RESULTADO FINAL"})]})]}):null}function uA(){try{const t=new(window.AudioContext||window.webkitAudioContext),e=()=>{[[523,0],[659,.14],[784,.28],[1047,.42]].forEach(([n,i])=>{const r=t.createOscillator(),o=t.createGain();r.connect(o),o.connect(t.destination),r.frequency.value=n,r.type="triangle";const s=t.currentTime+i;o.gain.setValueAtTime(0,s),o.gain.linearRampToValueAtTime(.28,s+.04),o.gain.linearRampToValueAtTime(0,s+.28),r.start(s),r.stop(s+.32)}),[523,659,784,1047].forEach(n=>{const i=t.createOscillator(),r=t.createGain();i.connect(r),r.connect(t.destination),i.frequency.value=n,i.type="sine";const o=t.currentTime+.65;r.gain.setValueAtTime(0,o),r.gain.linearRampToValueAtTime(.16,o+.06),r.gain.linearRampToValueAtTime(0,o+1.1),i.start(o),i.stop(o+1.2)}),[1319,1568,2093,1568,1319].forEach((n,i)=>{const r=t.createOscillator(),o=t.createGain();r.connect(o),o.connect(t.destination),r.frequency.value=n,r.type="sine";const s=t.currentTime+1.9+i*.09;o.gain.setValueAtTime(0,s),o.gain.linearRampToValueAtTime(.09,s+.02),o.gain.linearRampToValueAtTime(0,s+.12),r.start(s),r.stop(s+.15)})};t.state==="suspended"?t.resume().then(e):e()}catch{}}const rt={_ctx:null,muted:!1,setMuted(t){this.muted=t},_get(){return this._ctx||(this._ctx=new(window.AudioContext||window.webkitAudioContext)),this._ctx},_play(t){if(!this.muted)try{const e=this._get();e.state==="suspended"?e.resume().then(()=>t(e)):t(e)}catch{}},_tone(t,e,n=0,i=.16,r="sine",o=.14,s=t.destination){const a=t.createOscillator(),l=t.createGain();a.connect(l),l.connect(s),a.type=r,a.frequency.value=e;const c=t.currentTime+n;l.gain.setValueAtTime(0,c),l.gain.linearRampToValueAtTime(o,c+.02),l.gain.exponentialRampToValueAtTime(1e-4,c+i),a.start(c),a.stop(c+i+.02)},click(){this._play(t=>{this._tone(t,920,0,.07,"sine",.08)})},correct(){this._play(t=>{[[523,0],[659,.08],[784,.16],[1047,.25]].forEach(([e,n])=>this._tone(t,e,n,.22,"triangle",.17))})},wrong(){this._play(t=>{[[196,0],[164,.11],[130,.22]].forEach(([e,n])=>this._tone(t,e,n,.18,"sawtooth",.13))})},levelUp(){this._play(t=>{[[392,0],[523,.1],[659,.2],[784,.3],[1175,.45]].forEach(([e,n])=>this._tone(t,e,n,.25,"triangle",.18))})},combo(){this._play(t=>{[[784,0],[1047,.07],[1319,.14],[1760,.22],[2093,.3]].forEach(([e,n])=>this._tone(t,e,n,.14,"sine",.16))})},unlock(){this._play(t=>{[[330,0],[392,.08],[523,.17],[784,.32]].forEach(([e,n])=>this._tone(t,e,n,.28,"triangle",.16)),[1175,1568,1976].forEach((e,n)=>this._tone(t,e,.55+n*.06,.13,"sine",.08))})},heartbeat(){this._play(t=>{this._tone(t,72,0,.1,"sine",.09),this._tone(t,58,.16,.12,"sine",.07)})}},Um=["#ffd166","#00f5a0","#e51b3f","#00c9ff","#a855f7","#ff8c42","#f0f4ff","#ff4d6d"];function dA(){const t=pe.useRef(Array.from({length:48},(e,n)=>({id:n,x:Math.random()*100,color:Um[n%Um.length],size:6+Math.random()*8,delay:Math.random()*1.4,dur:2.2+Math.random()*1.8,shape:Math.random()>.5?"circle":"rect",rotate:Math.random()*360}))).current;return d.jsx("div",{style:{position:"fixed",inset:0,zIndex:10,pointerEvents:"none",overflow:"hidden"},children:t.map(e=>d.jsx("div",{style:{position:"absolute",top:-20,left:`${e.x}%`,width:e.size,height:e.size,background:e.color,borderRadius:e.shape==="circle"?"50%":"3px",opacity:0,animation:`confettiFall ${e.dur}s ${e.delay}s ease-in forwards`,transform:`rotate(${e.rotate}deg)`}},e.id))})}function fA({phase:t}){return d.jsxs("div",{style:{position:"relative",display:"inline-block",marginBottom:8},children:[t>=1&&[0,45,90,135,180,225,270,315].map(e=>d.jsx("div",{style:{position:"absolute",top:"50%",left:"50%",width:t>=2?70:40,height:3,background:`linear-gradient(90deg,${u.yellow},transparent)`,transformOrigin:"0 50%",transform:`translate(0,-50%) rotate(${e}deg)`,opacity:t>=2?.5:.25,transition:"all .6s ease",borderRadius:2}},e)),d.jsx("div",{style:{position:"absolute",top:"50%",left:"50%",width:t>=1?130:0,height:t>=1?130:0,borderRadius:"50%",background:`radial-gradient(circle,${u.yellow}22,transparent 70%)`,transform:"translate(-50%,-50%)",transition:"all .5s ease"}}),d.jsx("div",{style:{fontSize:90,animation:t===0?"":"trophyIn .7s cubic-bezier(.34,1.56,.64,1) forwards, trophyGlow 2s 0.7s ease infinite",display:"block",position:"relative",zIndex:1,opacity:t===0?0:1,lineHeight:1},children:"🏆"})]})}const pA={"🍔 Alimentação":{good:"Show! Você come bem 🥗",tip:"Ultraprocessado tem sódio escondido que estressa as artérias sem você perceber. Tenta trocar por comida de verdade!"},"🧂 Sal":{good:"Arrasou no sal! 💪",tip:"Sal em excesso deixa as artérias tensas. Tenta usar alho, limão e ervas no lugar — fica até mais gostoso!"},"🏃 Exercício":{good:"Corpo em movimento! 🏃",tip:"Ficar parado demais é um dos maiores riscos cardiovasculares. 30 min de movimento por dia já faz diferença real!"},"😴 Sono":{good:"Dormindo bem, coração feliz! 😴",tip:"Dormir mal eleva a pressão arterial. Apaga o celular antes de deitar — luz azul atrapalha muito o sono!"},"📱 Tela":{good:"Bom equilíbrio com as telas! 📱",tip:"Horas sentado olhando tela = sedentarismo puro. Levanta a cada 1h, dá uma volta, estica o corpo!"},"😤 Estresse":{good:"Você gerencia bem o estresse! 😤",tip:"Estresse constante libera cortisol, que sobe a pressão. Respiração, música, conversa — tudo isso ajuda!"},"⚖️ Peso":{good:"Peso saudável protege o coração! ⚖️",tip:"Excesso de peso é o principal fator de hipertensão em adolescentes. Pequenas mudanças de hábito somam muito!"},"🧬 Família":{good:"Bom conhecimento familiar! 🧬",tip:"Se tem HAS na família seu risco é maior — mas hábitos saudáveis podem quebrar esse ciclo geracional!"},"🥤 Bebidas":{good:"Ótimas escolhas de bebida! 🥤",tip:"Energético, refrigerante e álcool sobem a pressão. Água é o melhor drink pra saúde — sem discussão!"},"🩺 Saúde":{good:"Você cuida da sua saúde! 🩺",tip:"Medir pressão pelo menos 1x/ano é essencial — a hipertensão não dói, mas faz estrago silenciosamente."}};function hA({playerName:t,m1Answers:e,m1Questions:n,m1Risk:i,m1Score:r,quizAnswers:o,finalQuiz:s,totalScore:a,onBack:l}){const c=cp(i||0),h=i>50?u.red:i>30?u.orange:i>15?u.yellow:u.green,m={};(n||[]).forEach((g,f)=>{m[g.cat]||(m[g.cat]=[]),m[g.cat].push({q:g,ans:e==null?void 0:e[f]})});const p=Object.entries(m).map(([g,f])=>{const v=f.reduce((M,{ans:w})=>M+((w==null?void 0:w.risk)||0),0),S=f.reduce((M,{q:w})=>M+Math.max(...w.opts.map(A=>A.risk)),0);return{cat:g,pct:S>0?Math.round(v/S*100):0,items:f}}).sort((g,f)=>f.pct-g.pct),x=(o||[]).map(g=>{var v,S;const f=s==null?void 0:s[g.qi];return{...g,question:f,chosen:(v=f==null?void 0:f.opts)==null?void 0:v[g.sel],correctText:(S=f==null?void 0:f.opts)==null?void 0:S[f==null?void 0:f.correct]}}),_=x.filter(g=>g.correct).length,y=[{emoji:"❤️",title:"O que é hipertensão?",text:"É quando a pressão do sangue nas artérias fica alta de forma constante — tipo o coração trabalhando no limite o tempo todo. Parece nada no começo, mas a longo prazo danifica coração, rins, olhos e cérebro."},{emoji:"🤫",title:"Por que é 'assassina silenciosa'?",text:"Porque geralmente NÃO DÓI. A maioria das pessoas não sabe que tem pressão alta até acontecer algo sério, tipo um AVC ou infarto. Por isso medir a pressão periodicamente é tão importante!"},{emoji:"🧬",title:"Adolescente também pode ter?",text:"SIM! Cerca de 1 em cada 10 adolescentes tem pressão elevada sem saber. Obesidade, sal em excesso, estresse e sedentarismo são as principais causas na galera jovem."},{emoji:"🔄",title:"A boa notícia",text:"Diferente de adultos, adolescentes geralmente conseguem reverter a hipertensão só com mudança de estilo de vida — sem remédio! Menos sódio, mais movimento, sono de qualidade e reduzir estresse já fazem diferença enorme."},{emoji:"📏",title:"Como medir?",text:"Na UBS (postinho), farmácias e em ações de saúde na escola — de graça! O ideal é medir pelo menos 1x por ano. 5 minutinhos que podem salvar sua vida."},{emoji:"🚀",title:"Seu próximo passo",text:"Compartilha o que aprendeu com sua família! Convida seus pais pra medir a pressão. Isso pode salvar uma vida — talvez a deles. E continue cuidando dos seus hábitos: você tem a chance de mudar a história da sua família! 💚"}];return d.jsxs("div",{"data-report":!0,style:{padding:"16px",display:"flex",flexDirection:"column",gap:20,animation:"fadeUp .4s ease"},children:[d.jsxs("div",{style:{textAlign:"center",background:`linear-gradient(135deg,${u.yellow}18,${u.green}10)`,border:`2px solid ${u.yellow}44`,borderRadius:20,padding:"24px 16px"},children:[d.jsx("div",{style:{fontSize:52},children:"📊"}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:26,letterSpacing:3,color:u.yellow,lineHeight:1.1},children:"SEU RELATÓRIO"}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:14,color:u.white,letterSpacing:2,marginTop:4},children:"DE SAÚDE CARDIOVASCULAR"}),d.jsxs("p",{style:{color:u.grayLt,fontSize:14,marginTop:10,marginBottom:0},children:["Ei, ",d.jsx("strong",{style:{color:u.white},children:t}),"! Aqui tá tudo que você viu no jogo — com as respostas, dicas e um resumão sobre hipertensão 👀"]})]}),d.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10},children:[{label:"RISCO HAS",val:`${i||0}%`,sub:"pessoal",color:h},{label:"PONTUAÇÃO",val:a,sub:"total",color:u.yellow},{label:"QUIZ FINAL",val:`${_}/${(s==null?void 0:s.length)||0}`,sub:"acertos",color:u.green}].map(({label:g,val:f,sub:v,color:S})=>d.jsxs("div",{style:{background:u.card,border:`1px solid ${S}44`,borderRadius:14,padding:"14px 8px",textAlign:"center"},children:[d.jsx("div",{style:{color:u.gray,fontSize:9,fontWeight:700,letterSpacing:1.5,marginBottom:4},children:g}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:28,color:S,lineHeight:1,filter:`drop-shadow(0 0 6px ${S})`},children:f}),d.jsx("div",{style:{color:u.gray,fontSize:10,marginTop:2},children:v})]},g))}),d.jsxs("div",{style:{background:`${c.color}12`,border:`1px solid ${c.color}44`,borderRadius:16,padding:16},children:[d.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[d.jsx("span",{style:{fontSize:36,flexShrink:0},children:c.emoji}),d.jsxs("div",{children:[d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:15,color:c.color,letterSpacing:2},children:c.title}),d.jsx("p",{style:{color:u.grayLt,fontSize:13,margin:"4px 0 0",lineHeight:1.5},children:c.desc})]})]}),d.jsxs("div",{style:{marginTop:10,background:`${c.color}18`,borderRadius:10,padding:"10px 12px"},children:[d.jsx("span",{style:{color:c.color,fontSize:12,fontWeight:700},children:"💡 Dica pra você: "}),d.jsx("span",{style:{color:u.grayLt,fontSize:13},children:c.tip})]})]}),p.length>0&&d.jsxs("div",{children:[d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:18,color:u.white,letterSpacing:3,marginBottom:4},children:"📋 QUIZ DE RISCO"}),d.jsx("p",{style:{color:u.gray,fontSize:12,marginTop:0,marginBottom:14},children:"Veja como foi sua pontuação em cada tema 👇"}),d.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8,marginBottom:18},children:p.map(({cat:g,pct:f})=>{const v=f>60?u.red:f>35?u.orange:f>15?u.yellow:u.green,S=pA[g];return d.jsxs("div",{style:{background:u.card,border:`1px solid ${v}33`,borderRadius:12,padding:"10px 13px"},children:[d.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6},children:[d.jsx("span",{style:{color:u.white,fontWeight:700,fontSize:13},children:g}),d.jsx("span",{style:{color:v,fontWeight:800,fontSize:12},children:f>0?`⚠️ ${f}% risco`:"✅ Ótimo!"})]}),d.jsx("div",{style:{height:6,background:u.border,borderRadius:99,overflow:"hidden",marginBottom:f>15?8:0},children:d.jsx("div",{style:{width:`${f}%`,height:"100%",background:`linear-gradient(90deg,${v}88,${v})`,borderRadius:99}})}),f>15&&d.jsx("p",{style:{color:u.grayLt,fontSize:12,margin:0,lineHeight:1.5},children:(S==null?void 0:S.tip)||"Fique de olho nesse tema!"}),f===0&&d.jsx("p",{style:{color:u.green,fontSize:12,margin:0},children:(S==null?void 0:S.good)||"Continue assim!"})]},g)})}),d.jsx("div",{style:{fontWeight:700,fontSize:13,color:u.white,letterSpacing:1,marginBottom:10},children:"🔍 PERGUNTA A PERGUNTA"}),d.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:(n||[]).map((g,f)=>{const v=e==null?void 0:e[f];if(!v)return null;const S=v.risk||0,M=S===0,w=S>15?u.red:S>5?u.yellow:u.green,A=g.opts[0];return d.jsxs("div",{style:{background:u.surface,border:`1px solid ${w}33`,borderRadius:13,padding:"12px 14px"},children:[d.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",marginBottom:6,flexWrap:"wrap"},children:[d.jsx(gn,{label:g.cat.split(" ")[0],color:w}),d.jsx("span",{style:{marginLeft:"auto",color:w,fontWeight:800,fontSize:12},children:M?"✅ Boa escolha!":`⚠️ +${S}% risco`})]}),d.jsx("p",{style:{color:u.white,fontSize:13,fontWeight:700,margin:"0 0 4px",lineHeight:1.4},children:g.q}),d.jsx("p",{style:{color:u.gray,fontSize:11,margin:"0 0 8px"},children:g.sub}),d.jsxs("div",{style:{background:`${w}15`,borderRadius:8,padding:"7px 10px",fontSize:12,color:u.grayLt},children:[d.jsx("span",{style:{color:w,fontWeight:700},children:"Você respondeu: "}),v.t]}),!M&&d.jsxs("div",{style:{background:`${u.green}10`,borderRadius:8,padding:"7px 10px",fontSize:12,color:u.grayLt,marginTop:6,borderLeft:`3px solid ${u.green}`},children:[d.jsx("span",{style:{color:u.green,fontWeight:700},children:"Opção mais segura: "}),A.t,d.jsx("p",{style:{margin:"4px 0 0",fontSize:11,color:u.gray},children:"Muda aos poucos — pequenos hábitos fazem diferença real! 💪"})]})]},g.id)})})]}),x.length>0&&d.jsxs("div",{children:[d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:18,color:u.white,letterSpacing:3,marginBottom:4},children:"🧠 QUIZ FINAL"}),d.jsxs("p",{style:{color:u.gray,fontSize:12,marginTop:0,marginBottom:14},children:["Acertou ",_," de ",(s==null?void 0:s.length)||0," 🎯"]}),d.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:x.map((g,f)=>{if(!g.question)return null;const v=g.question;return d.jsxs("div",{style:{background:u.card,border:`1px solid ${g.correct?u.green:u.red}44`,borderRadius:14,padding:14},children:[d.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:8},children:[d.jsx("span",{style:{fontSize:20},children:v.icon}),d.jsx(gn,{label:v.module,color:v.moduleColor}),d.jsx("span",{style:{marginLeft:"auto",fontWeight:800,fontSize:13,color:g.correct?u.green:u.red},children:g.correct?"✅ Acertou!":"❌ Errou"})]}),d.jsx("p",{style:{color:u.white,fontSize:13,fontWeight:700,margin:"0 0 8px",lineHeight:1.4},children:v.q}),d.jsxs("div",{style:{background:`${g.correct?u.green:u.red}12`,borderRadius:8,padding:"7px 10px",fontSize:12,color:u.grayLt,marginBottom:g.correct?0:6},children:[d.jsx("span",{style:{color:g.correct?u.green:u.red,fontWeight:700},children:"Você respondeu: "}),g.chosen||"—"]}),!g.correct&&g.correctText&&d.jsxs("div",{style:{background:`${u.green}10`,borderRadius:8,padding:"7px 10px",fontSize:12,color:u.grayLt,marginBottom:6,borderLeft:`3px solid ${u.green}`},children:[d.jsx("span",{style:{color:u.green,fontWeight:700},children:"Resposta certa: "}),g.correctText]}),d.jsxs("div",{style:{background:u.surface,borderLeft:`3px solid ${v.moduleColor}`,borderRadius:"0 8px 8px 0",padding:"8px 10px",fontSize:12,color:u.grayLt,lineHeight:1.6},children:["💡 ",v.exp]})]},f)})})]}),d.jsxs("div",{style:{background:`linear-gradient(135deg,${u.teal}15,${u.purple}10)`,border:`1px solid ${u.teal}44`,borderRadius:18,padding:20},children:[d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:18,color:u.teal,letterSpacing:3,marginBottom:14},children:"🎓 O QUE VOCÊ PRECISA SABER"}),d.jsx("div",{style:{display:"flex",flexDirection:"column",gap:14},children:y.map(({emoji:g,title:f,text:v})=>d.jsxs("div",{style:{display:"flex",gap:12,alignItems:"flex-start"},children:[d.jsx("span",{style:{fontSize:22,flexShrink:0},children:g}),d.jsxs("div",{children:[d.jsx("div",{style:{color:u.white,fontWeight:800,fontSize:13,marginBottom:3},children:f}),d.jsx("p",{style:{color:u.grayLt,fontSize:13,margin:0,lineHeight:1.6},children:v})]})]},f))})]}),d.jsxs("div",{style:{background:u.surface,border:`1px solid ${u.border}`,borderRadius:13,padding:14,textAlign:"center"},children:[d.jsx("p",{style:{color:u.grayDk,fontSize:11,margin:"0 0 3px"},children:"⚕️ SBC 2020 · AHA Pediatric Hypertension · WHO Prevention Guidelines"}),d.jsx("p",{style:{color:u.grayDk,fontSize:11,margin:0},children:"Relatório educativo — não substitui diagnóstico ou orientação médica profissional."})]}),d.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:10},className:"no-print",children:[d.jsx(et,{onClick:()=>window.print(),color:u.teal,size:"lg",style:{width:"100%"},children:"📄 SALVAR PDF / IMPRIMIR"}),d.jsx(et,{onClick:l,color:u.gray,outline:!0,size:"lg",style:{width:"100%"},children:"← VOLTAR À VITÓRIA"})]})]})}function mA({totalScore:t,quizScore:e,quizAnswers:n,playerName:i,finalQuiz:r,onRestart:o,onShowReport:s}){const[a,l]=pe.useState(0),c=pe.useRef(!1);pe.useEffect(()=>{const y=setTimeout(()=>{l(1),!c.current&&!rt.muted&&(uA(),c.current=!0)},300),g=setTimeout(()=>l(2),1e3),f=setTimeout(()=>l(3),1900),v=setTimeout(()=>l(4),2800);return()=>{clearTimeout(y),clearTimeout(g),clearTimeout(f),clearTimeout(v)}},[]);const h=n.filter(y=>y.correct).length,m=r.length||6,p=h===m,x=p?"MESTRE DA SAÚDE":h>=4?"GUARDIÃO CARDIOVASCULAR":h>=2?"APRENDIZ CONSCIENTE":"INICIANTE DA SAÚDE",_=[{ok:!0,icon:"❤️",title:"Explorador do Risco",color:u.red},{ok:t>=160,icon:"⭐",title:"Pontuação Alta",color:u.yellow},{ok:h>=4,icon:"🧠",title:"Memória Clínica",color:u.purple},{ok:p,icon:"🏆",title:"Mestre da Saúde",color:u.green}].filter(y=>y.ok);return d.jsxs(d.Fragment,{children:[a>=1&&d.jsx(dA,{}),d.jsxs("div",{style:{padding:"16px",display:"flex",flexDirection:"column",gap:18,animation:"fadeUp .4s ease",position:"relative",zIndex:2},children:[d.jsxs("div",{style:{textAlign:"center",background:`linear-gradient(160deg,${u.yellow}18,${u.green}10,${u.purple}10)`,border:`2px solid ${u.yellow}55`,borderRadius:24,padding:"36px 20px 28px",boxShadow:`0 0 80px ${u.yellow}25`,position:"relative",overflow:"hidden",animation:"celebPulse 2.5s ease infinite"},children:[a>=1&&["⭐","✨","🌟","✨","⭐"].map((y,g)=>d.jsx("span",{style:{position:"absolute",fontSize:18+g*4,opacity:.7,animation:`starPop .5s ${g*.12}s cubic-bezier(.34,1.56,.64,1) forwards`,top:`${10+g*12}%`,left:g%2===0?`${5+g*5}%`:`${75-g*4}%`,display:"inline-block",transform:"scale(0)"},children:y},g)),d.jsx(fA,{phase:a}),a>=1&&d.jsxs(d.Fragment,{children:[d.jsxs("div",{style:{fontFamily:"Impact,sans-serif",fontSize:12,letterSpacing:5,color:u.yellow,marginBottom:6,animation:"textReveal .5s .1s ease forwards",opacity:0},children:["PARABÉNS, ",i.toUpperCase(),"!"]}),d.jsxs("div",{style:{fontFamily:"Impact,sans-serif",fontSize:30,color:u.white,lineHeight:1.1,marginBottom:10,animation:"textReveal .5s .25s ease forwards",opacity:0},children:["VOCÊ COMPLETOU",d.jsx("br",{}),"O DESAFIO!"]}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:16,color:u.yellow,letterSpacing:2,animation:"textReveal .5s .4s ease forwards",opacity:0},children:x})]})]}),a>=2&&d.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,animation:"popIn .45s ease"},children:[d.jsxs("div",{style:{background:u.card,border:`1px solid ${u.yellow}44`,borderRadius:16,padding:"18px 12px",textAlign:"center",boxShadow:`0 0 20px ${u.yellow}15`},children:[d.jsx("div",{style:{color:u.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6},children:"PONTUAÇÃO TOTAL"}),d.jsx("div",{style:{fontFamily:"Impact,sans-serif",fontSize:44,color:u.yellow,lineHeight:1,filter:`drop-shadow(0 0 10px ${u.yellow})`},children:d.jsx(pi,{target:t})}),d.jsx("div",{style:{color:u.gray,fontSize:12},children:"6 módulos + quiz"})]}),d.jsxs("div",{style:{background:u.card,border:`1px solid ${u.green}44`,borderRadius:16,padding:"18px 12px",textAlign:"center",boxShadow:`0 0 20px ${u.green}15`},children:[d.jsx("div",{style:{color:u.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6},children:"QUIZ FINAL"}),d.jsxs("div",{style:{fontFamily:"Impact,sans-serif",fontSize:44,color:u.green,lineHeight:1},children:[d.jsx(pi,{target:h}),d.jsxs("span",{style:{fontSize:22,color:u.gray},children:["/",m]})]}),d.jsx("div",{style:{color:u.gray,fontSize:12},children:"acertos"})]})]}),a>=3&&d.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,animation:"fadeUp .4s ease"},children:[["❤️","M1",u.red],["🧬","M2",u.amber],["🛡️","M3",u.green],["🔍","M4",u.red],["⚠️","M5",u.orange],["🏥","M6",u.teal]].map(([y,g,f],v)=>d.jsxs("div",{style:{background:`${f}15`,border:`1px solid ${f}55`,borderRadius:13,padding:"12px 6px",textAlign:"center",animation:`starPop .4s ${v*.07}s ease forwards`,opacity:0},children:[d.jsx("div",{style:{fontSize:26},children:y}),d.jsx("div",{style:{color:f,fontWeight:800,fontSize:11,marginTop:2},children:g}),d.jsx("div",{style:{color:u.green,fontSize:18,fontWeight:900},children:"✓"})]},g))}),a>=3&&d.jsxs("div",{style:{background:u.card,border:`1px solid ${u.yellow}33`,borderRadius:16,padding:16,animation:"fadeUp .45s ease"},children:[d.jsx("div",{style:{color:u.yellow,fontSize:12,fontWeight:900,letterSpacing:2,marginBottom:12},children:"CONQUISTAS"}),d.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10},children:_.map((y,g)=>d.jsxs("div",{style:{background:`${y.color}14`,border:`1px solid ${y.color}55`,borderRadius:12,padding:"11px 10px",display:"flex",alignItems:"center",gap:9,animation:`badgeFlip .45s ${g*.08}s ease both`},children:[d.jsx("span",{style:{fontSize:22},children:y.icon}),d.jsx("span",{style:{color:y.color,fontSize:12,fontWeight:900,lineHeight:1.2},children:y.title})]},y.title))})]}),a>=4&&d.jsxs(d.Fragment,{children:[d.jsxs("div",{style:{background:u.surface,borderLeft:`4px solid ${u.teal}`,borderRadius:"0 14px 14px 0",padding:"14px 16px",animation:"fadeUp .4s ease"},children:[d.jsx("div",{style:{color:u.teal,fontSize:13,fontWeight:800,marginBottom:6},children:"💚 Sua missão agora"}),d.jsxs("p",{style:{color:u.grayLt,fontSize:13,lineHeight:1.7,margin:0},children:["Compartilhe o que aprendeu, leve sua família ao posto de saúde e lembre: ",d.jsx("strong",{style:{color:u.white},children:"controlar a pressão é cuidar da vida"}),"."]})]}),d.jsx(et,{onClick:s,color:u.teal,size:"lg",style:{width:"100%",color:"#000"},children:"📊 VER MEU RELATÓRIO →"}),d.jsx(et,{onClick:o,color:u.red,outline:!0,size:"lg",style:{width:"100%"},children:"🔄 JOGAR NOVAMENTE"}),d.jsx("p",{style:{color:u.grayDk,fontSize:11,textAlign:"center"},children:"⚕️ SBC 2020 · AHA Pediatric Hypertension · WHO Prevention Guidelines"})]})]})]})}function gA(){const[t,e]=pe.useState("home"),[n,i]=pe.useState(!0),[r,o]=pe.useState("Jogador"),[s,a]=pe.useState([]),[l,c]=pe.useState([]),[h,m]=pe.useState(0),[p,x]=pe.useState(0),[_,y]=pe.useState(Nm()),[g,f]=pe.useState([]),[v,S]=pe.useState([]),[M,w]=pe.useState(0),[A,R]=pe.useState(0),[b,P]=pe.useState([]),[D,I]=pe.useState(0),[B,Y]=pe.useState([]),[ee,U]=pe.useState(0),[W,z]=pe.useState(!1),[O,$]=pe.useState(0),[te,se]=pe.useState(!1),[he,Fe]=pe.useState(0),[We,Ie]=pe.useState(0),[K,fe]=pe.useState(()=>gu()),[ae,Re]=pe.useState(0),[Le,Pe]=pe.useState([]),nt=h+nf(_.filter(X=>X.visited),g.length)+b.filter(X=>X==null?void 0:X.hit).reduce((X,ie)=>X+((ie==null?void 0:ie.total)||0),0)+O+he+We+ae,Be=["home","name","devpanel"].includes(t)?"1":["m2sel","m2detail","m2tree"].includes(t)?"2":["m4intro","m4game","m4result"].includes(t)?"4":["m5intro","m5game","m5result"].includes(t)?"5":["m6intro","m6game"].includes(t)?"6":["quizfinalintro","quizfinal","victory"].includes(t)?"Quiz":"3",tt={1:"Risco pessoal",2:"Família",3:"Prevenção",4:"Sintomas",5:"Consequências",6:"Ação familiar",Quiz:"Quiz final"}[Be]||"Pressão Quest";pe.useEffect(()=>{rt.setMuted(!n)},[n]);const ut=(X,ie)=>{const q=LT(X,ie),Z=DT(X,ie);a(X),c(ie),m(q),x(Z),e("m1result")},Ve=X=>{const ie=_.map(q=>q.id===X.id?{...q,...X}:q);y(ie),R(Nx(ie.filter(q=>q.visited))),e("m2sel")},Et=X=>{const ie=v.indexOf(X);if(ie>=0)w(ie),e("m2detail");else{const q=[...v,X];S(q),w(q.length-1),e("m2detail")}},gt=()=>{rt.unlock(),P([]),I(0),Y([]),U(0),e("m3intro")},en=X=>{const ie=[...b];ie[D]=X,P(ie);const q=[...new Set([...B,...X.newAllies||[]])];Y(q);const Z=X.hit?ee+1:0;U(Z),D<Lr.length-1?I(xe=>xe+1):e("m3result")},N=(X,ie)=>{$(X),se(ie),e("m4result")},At=X=>{Fe(X),e("m5result")},Ge=()=>fe(gu()),st=X=>{rt.unlock(),Ie(X),Ge(),e("quizfinalintro")},me=(X,ie)=>{Re(X),Pe(ie),e("victory")},pt=()=>{e("home"),o("Jogador"),a([]),m(0),x(0),c([]),y(Nm()),f([]),S([]),w(0),R(0),P([]),I(0),Y([]),U(0),z(!1),$(0),se(!1),Fe(0),Ie(0),fe(gu()),Re(0),Pe([])},C=X=>{o("DEV"),["m1result"].includes(X)&&(m(40),x(2),a([]),c(Js.slice(0,10))),["m2sel","m2detail","m2tree"].includes(X)&&x(2),["m3intro","m3challenge","m3result"].includes(X)&&(x(2),X==="m3result"?(P(Lr.map(()=>({hit:!0,total:10,newAllies:[]}))),I(0)):(P([]),I(0),Y([]),U(0))),X==="m4result"&&($(80),se(!0)),X==="m5result"&&Fe(60),["quizfinalintro","quizfinal","victory"].includes(X)&&Ge(),X==="victory"&&(Re(50),m(40),$(80),Pe([])),e(X)},E=Ai.find(X=>X.id===v[M]),k=_.find(X=>X.id===v[M]),ne={1:u.red,2:u.amber,3:u.green,4:u.red,5:u.orange,6:u.teal,Quiz:u.purple}[Be]||u.red;return d.jsxs("div",{style:{minHeight:"100vh",background:u.bg,color:u.white,fontFamily:"'Segoe UI',system-ui,sans-serif",position:"relative"},children:[d.jsx("style",{children:RT}),d.jsx(OT,{moduleColor:ne}),d.jsx(FT,{color:ne,label:tt}),d.jsx(UT,{on:n,onToggle:()=>i(X=>!X)}),t!=="home"&&t!=="devpanel"&&d.jsx(kT,{module:Be,score:nt,onBack:void 0}),d.jsxs("div",{style:{maxWidth:440,margin:"0 auto",position:"relative",zIndex:1,animation:"screenEnter .32s cubic-bezier(.4,0,.2,1)"},children:[t==="home"&&d.jsx(zT,{onStart:()=>e("name"),playerName:r,onDevUnlock:()=>e("devpanel")}),t==="devpanel"&&d.jsx(BT,{onJump:C,onClose:()=>e("home")}),t==="name"&&d.jsx(HT,{onConfirm:X=>{o(X),e("m1quiz")}}),t==="m1quiz"&&d.jsx(VT,{onFinish:ut}),t==="m1result"&&d.jsx(GT,{answers:s,score:h,risk:p,playerName:r,questions:l,onNext:()=>{rt.unlock(),e("m2sel")}}),t==="m2sel"&&d.jsx(jT,{members:_,onEdit:Et,onFinish:()=>e("m2tree")}),t==="m2detail"&&k&&E&&d.jsx(WT,{member:k,memberDef:E,onSave:Ve,onBack:()=>e("m2sel"),totalMembers:v.length,currentIdx:M,onNext:()=>w(X=>Math.min(X+1,v.length-1)),onPrev:()=>w(X=>Math.max(X-1,0)),onFinish:()=>e("m2tree")}),t==="m2tree"&&d.jsx(qT,{members:_,onEdit:Et,onFinish:gt,playerRisk:p,extraMembers:g}),t==="m3intro"&&d.jsx(XT,{playerRisk:p,onStart:()=>e("m3challenge")}),t==="m3challenge"&&d.jsx($T,{challenge:Lr[D],onSubmit:en,challengeIndex:D,totalChallenges:Lr.length,unlockedAllies:B,combo:ee},D),t==="m3result"&&!W&&d.jsx(KT,{responses:b,score:0,prevScore:h+nf(_.filter(X=>X.visited),g.length),playerName:r,familyRisk:A,personalRisk:p,unlockedAllies:B,onRestart:pt,onCompendium:()=>z(!0),onNext:()=>{rt.unlock(),e("m4intro")}}),t==="m3result"&&W&&d.jsx(YT,{responses:b,onBack:()=>z(!1)}),t==="m4intro"&&d.jsx(ZT,{onStart:()=>e("m4game")}),t==="m4game"&&d.jsx(JT,{onFinish:N}),t==="m4result"&&d.jsx(eA,{score:O,perfect:te,totalScore:nt,playerName:r,onNext:()=>{rt.unlock(),e("m5intro")},onRestart:pt}),t==="m5intro"&&d.jsx(nA,{onStart:()=>e("m5game")}),t==="m5game"&&d.jsx(iA,{onFinish:At}),t==="m5result"&&d.jsx(rA,{score:he,totalScore:nt,onNext:()=>{rt.unlock(),e("m6intro")}}),t==="m6intro"&&d.jsx(oA,{onStart:()=>e("m6game")}),t==="m6game"&&d.jsx(sA,{onFinish:st}),t==="quizfinalintro"&&d.jsx(lA,{finalQuiz:K,onStart:()=>e("quizfinal")}),t==="quizfinal"&&d.jsx(cA,{finalQuiz:K,onFinish:me}),t==="victory"&&d.jsx(mA,{totalScore:nt,quizScore:ae,quizAnswers:Le,playerName:r,finalQuiz:K,onRestart:pt,onShowReport:()=>e("report")}),t==="report"&&d.jsx(hA,{playerName:r,m1Answers:s,m1Questions:l,m1Risk:p,m1Score:h,quizAnswers:Le,finalQuiz:K,totalScore:nt,onBack:()=>e("victory")})]},t)]})}$0(document.getElementById("root")).render(d.jsx(pe.StrictMode,{children:d.jsx(gA,{})}));
