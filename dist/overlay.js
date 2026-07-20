"use strict";(()=>{var $w=Object.create;var Yh=Object.defineProperty;var Kw=Object.getOwnPropertyDescriptor;var Xw=Object.getOwnPropertyNames;var Yw=Object.getPrototypeOf,Qw=Object.prototype.hasOwnProperty;var Qh=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,a)=>(typeof require<"u"?require:t)[a]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var ra=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var Zw=(e,t,a,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Xw(t))!Qw.call(e,o)&&o!==a&&Yh(e,o,{get:()=>t[o],enumerable:!(r=Kw(t,o))||r.enumerable});return e};var O=(e,t,a)=>(a=e!=null?$w(Yw(e)):{},Zw(t||!e||!e.__esModule?Yh(a,"default",{value:e,enumerable:!0}):a,e));var dg=ra(H=>{"use strict";var nn=Symbol.for("react.element"),Jw=Symbol.for("react.portal"),eL=Symbol.for("react.fragment"),tL=Symbol.for("react.strict_mode"),aL=Symbol.for("react.profiler"),rL=Symbol.for("react.provider"),oL=Symbol.for("react.context"),iL=Symbol.for("react.forward_ref"),nL=Symbol.for("react.suspense"),sL=Symbol.for("react.memo"),lL=Symbol.for("react.lazy"),Zh=Symbol.iterator;function dL(e){return e===null||typeof e!="object"?null:(e=Zh&&e[Zh]||e["@@iterator"],typeof e=="function"?e:null)}var tg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ag=Object.assign,rg={};function To(e,t,a){this.props=e,this.context=t,this.refs=rg,this.updater=a||tg}To.prototype.isReactComponent={};To.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};To.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function og(){}og.prototype=To.prototype;function Pc(e,t,a){this.props=e,this.context=t,this.refs=rg,this.updater=a||tg}var Tc=Pc.prototype=new og;Tc.constructor=Pc;ag(Tc,To.prototype);Tc.isPureReactComponent=!0;var Jh=Array.isArray,ig=Object.prototype.hasOwnProperty,Ac={current:null},ng={key:!0,ref:!0,__self:!0,__source:!0};function sg(e,t,a){var r,o={},i=null,n=null;if(t!=null)for(r in t.ref!==void 0&&(n=t.ref),t.key!==void 0&&(i=""+t.key),t)ig.call(t,r)&&!ng.hasOwnProperty(r)&&(o[r]=t[r]);var s=arguments.length-2;if(s===1)o.children=a;else if(1<s){for(var l=Array(s),d=0;d<s;d++)l[d]=arguments[d+2];o.children=l}if(e&&e.defaultProps)for(r in s=e.defaultProps,s)o[r]===void 0&&(o[r]=s[r]);return{$$typeof:nn,type:e,key:i,ref:n,props:o,_owner:Ac.current}}function uL(e,t){return{$$typeof:nn,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Mc(e){return typeof e=="object"&&e!==null&&e.$$typeof===nn}function cL(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(a){return t[a]})}var eg=/\/+/g;function Ic(e,t){return typeof e=="object"&&e!==null&&e.key!=null?cL(""+e.key):t.toString(36)}function ml(e,t,a,r,o){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var n=!1;if(e===null)n=!0;else switch(i){case"string":case"number":n=!0;break;case"object":switch(e.$$typeof){case nn:case Jw:n=!0}}if(n)return n=e,o=o(n),e=r===""?"."+Ic(n,0):r,Jh(o)?(a="",e!=null&&(a=e.replace(eg,"$&/")+"/"),ml(o,t,a,"",function(d){return d})):o!=null&&(Mc(o)&&(o=uL(o,a+(!o.key||n&&n.key===o.key?"":(""+o.key).replace(eg,"$&/")+"/")+e)),t.push(o)),1;if(n=0,r=r===""?".":r+":",Jh(e))for(var s=0;s<e.length;s++){i=e[s];var l=r+Ic(i,s);n+=ml(i,t,a,l,o)}else if(l=dL(e),typeof l=="function")for(e=l.call(e),s=0;!(i=e.next()).done;)i=i.value,l=r+Ic(i,s++),n+=ml(i,t,a,l,o);else if(i==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return n}function pl(e,t,a){if(e==null)return e;var r=[],o=0;return ml(e,r,"","",function(i){return t.call(a,i,o++)}),r}function fL(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a)},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var qe={current:null},hl={transition:null},pL={ReactCurrentDispatcher:qe,ReactCurrentBatchConfig:hl,ReactCurrentOwner:Ac};function lg(){throw Error("act(...) is not supported in production builds of React.")}H.Children={map:pl,forEach:function(e,t,a){pl(e,function(){t.apply(this,arguments)},a)},count:function(e){var t=0;return pl(e,function(){t++}),t},toArray:function(e){return pl(e,function(t){return t})||[]},only:function(e){if(!Mc(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};H.Component=To;H.Fragment=eL;H.Profiler=aL;H.PureComponent=Pc;H.StrictMode=tL;H.Suspense=nL;H.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=pL;H.act=lg;H.cloneElement=function(e,t,a){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=ag({},e.props),o=e.key,i=e.ref,n=e._owner;if(t!=null){if(t.ref!==void 0&&(i=t.ref,n=Ac.current),t.key!==void 0&&(o=""+t.key),e.type&&e.type.defaultProps)var s=e.type.defaultProps;for(l in t)ig.call(t,l)&&!ng.hasOwnProperty(l)&&(r[l]=t[l]===void 0&&s!==void 0?s[l]:t[l])}var l=arguments.length-2;if(l===1)r.children=a;else if(1<l){s=Array(l);for(var d=0;d<l;d++)s[d]=arguments[d+2];r.children=s}return{$$typeof:nn,type:e.type,key:o,ref:i,props:r,_owner:n}};H.createContext=function(e){return e={$$typeof:oL,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:rL,_context:e},e.Consumer=e};H.createElement=sg;H.createFactory=function(e){var t=sg.bind(null,e);return t.type=e,t};H.createRef=function(){return{current:null}};H.forwardRef=function(e){return{$$typeof:iL,render:e}};H.isValidElement=Mc;H.lazy=function(e){return{$$typeof:lL,_payload:{_status:-1,_result:e},_init:fL}};H.memo=function(e,t){return{$$typeof:sL,type:e,compare:t===void 0?null:t}};H.startTransition=function(e){var t=hl.transition;hl.transition={};try{e()}finally{hl.transition=t}};H.unstable_act=lg;H.useCallback=function(e,t){return qe.current.useCallback(e,t)};H.useContext=function(e){return qe.current.useContext(e)};H.useDebugValue=function(){};H.useDeferredValue=function(e){return qe.current.useDeferredValue(e)};H.useEffect=function(e,t){return qe.current.useEffect(e,t)};H.useId=function(){return qe.current.useId()};H.useImperativeHandle=function(e,t,a){return qe.current.useImperativeHandle(e,t,a)};H.useInsertionEffect=function(e,t){return qe.current.useInsertionEffect(e,t)};H.useLayoutEffect=function(e,t){return qe.current.useLayoutEffect(e,t)};H.useMemo=function(e,t){return qe.current.useMemo(e,t)};H.useReducer=function(e,t,a){return qe.current.useReducer(e,t,a)};H.useRef=function(e){return qe.current.useRef(e)};H.useState=function(e){return qe.current.useState(e)};H.useSyncExternalStore=function(e,t,a){return qe.current.useSyncExternalStore(e,t,a)};H.useTransition=function(){return qe.current.useTransition()};H.version="18.3.1"});var _=ra(($I,ug)=>{"use strict";ug.exports=dg()});var bg=ra(Z=>{"use strict";function Fc(e,t){var a=e.length;e.push(t);e:for(;0<a;){var r=a-1>>>1,o=e[r];if(0<gl(o,t))e[r]=t,e[a]=o,a=r;else break e}}function At(e){return e.length===0?null:e[0]}function vl(e){if(e.length===0)return null;var t=e[0],a=e.pop();if(a!==t){e[0]=a;e:for(var r=0,o=e.length,i=o>>>1;r<i;){var n=2*(r+1)-1,s=e[n],l=n+1,d=e[l];if(0>gl(s,a))l<o&&0>gl(d,s)?(e[r]=d,e[l]=a,r=l):(e[r]=s,e[n]=a,r=n);else if(l<o&&0>gl(d,a))e[r]=d,e[l]=a,r=l;else break e}}return t}function gl(e,t){var a=e.sortIndex-t.sortIndex;return a!==0?a:e.id-t.id}typeof performance=="object"&&typeof performance.now=="function"?(cg=performance,Z.unstable_now=function(){return cg.now()}):(Dc=Date,fg=Dc.now(),Z.unstable_now=function(){return Dc.now()-fg});var cg,Dc,fg,qt=[],Ea=[],mL=1,mt=null,Fe=3,yl=!1,Ir=!1,ln=!1,hg=typeof setTimeout=="function"?setTimeout:null,gg=typeof clearTimeout=="function"?clearTimeout:null,pg=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Bc(e){for(var t=At(Ea);t!==null;){if(t.callback===null)vl(Ea);else if(t.startTime<=e)vl(Ea),t.sortIndex=t.expirationTime,Fc(qt,t);else break;t=At(Ea)}}function Vc(e){if(ln=!1,Bc(e),!Ir)if(At(qt)!==null)Ir=!0,Nc(Oc);else{var t=At(Ea);t!==null&&zc(Vc,t.startTime-e)}}function Oc(e,t){Ir=!1,ln&&(ln=!1,gg(dn),dn=-1),yl=!0;var a=Fe;try{for(Bc(t),mt=At(qt);mt!==null&&(!(mt.expirationTime>t)||e&&!yg());){var r=mt.callback;if(typeof r=="function"){mt.callback=null,Fe=mt.priorityLevel;var o=r(mt.expirationTime<=t);t=Z.unstable_now(),typeof o=="function"?mt.callback=o:mt===At(qt)&&vl(qt),Bc(t)}else vl(qt);mt=At(qt)}if(mt!==null)var i=!0;else{var n=At(Ea);n!==null&&zc(Vc,n.startTime-t),i=!1}return i}finally{mt=null,Fe=a,yl=!1}}var bl=!1,xl=null,dn=-1,xg=5,vg=-1;function yg(){return!(Z.unstable_now()-vg<xg)}function Rc(){if(xl!==null){var e=Z.unstable_now();vg=e;var t=!0;try{t=xl(!0,e)}finally{t?sn():(bl=!1,xl=null)}}else bl=!1}var sn;typeof pg=="function"?sn=function(){pg(Rc)}:typeof MessageChannel<"u"?(Ec=new MessageChannel,mg=Ec.port2,Ec.port1.onmessage=Rc,sn=function(){mg.postMessage(null)}):sn=function(){hg(Rc,0)};var Ec,mg;function Nc(e){xl=e,bl||(bl=!0,sn())}function zc(e,t){dn=hg(function(){e(Z.unstable_now())},t)}Z.unstable_IdlePriority=5;Z.unstable_ImmediatePriority=1;Z.unstable_LowPriority=4;Z.unstable_NormalPriority=3;Z.unstable_Profiling=null;Z.unstable_UserBlockingPriority=2;Z.unstable_cancelCallback=function(e){e.callback=null};Z.unstable_continueExecution=function(){Ir||yl||(Ir=!0,Nc(Oc))};Z.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):xg=0<e?Math.floor(1e3/e):5};Z.unstable_getCurrentPriorityLevel=function(){return Fe};Z.unstable_getFirstCallbackNode=function(){return At(qt)};Z.unstable_next=function(e){switch(Fe){case 1:case 2:case 3:var t=3;break;default:t=Fe}var a=Fe;Fe=t;try{return e()}finally{Fe=a}};Z.unstable_pauseExecution=function(){};Z.unstable_requestPaint=function(){};Z.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var a=Fe;Fe=e;try{return t()}finally{Fe=a}};Z.unstable_scheduleCallback=function(e,t,a){var r=Z.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?r+a:r):a=r,e){case 1:var o=-1;break;case 2:o=250;break;case 5:o=1073741823;break;case 4:o=1e4;break;default:o=5e3}return o=a+o,e={id:mL++,callback:t,priorityLevel:e,startTime:a,expirationTime:o,sortIndex:-1},a>r?(e.sortIndex=a,Fc(Ea,e),At(qt)===null&&e===At(Ea)&&(ln?(gg(dn),dn=-1):ln=!0,zc(Vc,a-r))):(e.sortIndex=o,Fc(qt,e),Ir||yl||(Ir=!0,Nc(Oc))),e};Z.unstable_shouldYield=yg;Z.unstable_wrapCallback=function(e){var t=Fe;return function(){var a=Fe;Fe=t;try{return e.apply(this,arguments)}finally{Fe=a}}}});var Lg=ra((XI,wg)=>{"use strict";wg.exports=bg()});var Iv=ra(dt=>{"use strict";var hL=_(),st=Lg();function T(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,a=1;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Ax=new Set,Dn={};function zr(e,t){Xo(e,t),Xo(e+"Capture",t)}function Xo(e,t){for(Dn[e]=t,e=0;e<t.length;e++)Ax.add(t[e])}var da=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),df=Object.prototype.hasOwnProperty,gL=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,kg={},Sg={};function xL(e){return df.call(Sg,e)?!0:df.call(kg,e)?!1:gL.test(e)?Sg[e]=!0:(kg[e]=!0,!1)}function vL(e,t,a,r){if(a!==null&&a.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:a!==null?!a.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function yL(e,t,a,r){if(t===null||typeof t>"u"||vL(e,t,a,r))return!0;if(r)return!1;if(a!==null)switch(a.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function We(e,t,a,r,o,i,n){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=a,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=n}var Ee={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Ee[e]=new We(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Ee[t]=new We(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Ee[e]=new We(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Ee[e]=new We(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Ee[e]=new We(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Ee[e]=new We(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Ee[e]=new We(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Ee[e]=new We(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Ee[e]=new We(e,5,!1,e.toLowerCase(),null,!1,!1)});var tp=/[\-:]([a-z])/g;function ap(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(tp,ap);Ee[t]=new We(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(tp,ap);Ee[t]=new We(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(tp,ap);Ee[t]=new We(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Ee[e]=new We(e,1,!1,e.toLowerCase(),null,!1,!1)});Ee.xlinkHref=new We("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Ee[e]=new We(e,1,!1,e.toLowerCase(),null,!0,!0)});function rp(e,t,a,r){var o=Ee.hasOwnProperty(t)?Ee[t]:null;(o!==null?o.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(yL(t,a,o,r)&&(a=null),r||o===null?xL(t)&&(a===null?e.removeAttribute(t):e.setAttribute(t,""+a)):o.mustUseProperty?e[o.propertyName]=a===null?o.type===3?!1:"":a:(t=o.attributeName,r=o.attributeNamespace,a===null?e.removeAttribute(t):(o=o.type,a=o===3||o===4&&a===!0?"":""+a,r?e.setAttributeNS(r,t,a):e.setAttribute(t,a))))}var pa=hL.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,wl=Symbol.for("react.element"),Do=Symbol.for("react.portal"),Ro=Symbol.for("react.fragment"),op=Symbol.for("react.strict_mode"),uf=Symbol.for("react.profiler"),Mx=Symbol.for("react.provider"),Dx=Symbol.for("react.context"),ip=Symbol.for("react.forward_ref"),cf=Symbol.for("react.suspense"),ff=Symbol.for("react.suspense_list"),np=Symbol.for("react.memo"),Ba=Symbol.for("react.lazy");Symbol.for("react.scope");Symbol.for("react.debug_trace_mode");var Rx=Symbol.for("react.offscreen");Symbol.for("react.legacy_hidden");Symbol.for("react.cache");Symbol.for("react.tracing_marker");var Cg=Symbol.iterator;function un(e){return e===null||typeof e!="object"?null:(e=Cg&&e[Cg]||e["@@iterator"],typeof e=="function"?e:null)}var le=Object.assign,Uc;function vn(e){if(Uc===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);Uc=t&&t[1]||""}return`
`+Uc+e}var Hc=!1;function qc(e,t){if(!e||Hc)return"";Hc=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(d){var r=d}Reflect.construct(e,[],t)}else{try{t.call()}catch(d){r=d}e.call(t.prototype)}else{try{throw Error()}catch(d){r=d}e()}}catch(d){if(d&&r&&typeof d.stack=="string"){for(var o=d.stack.split(`
`),i=r.stack.split(`
`),n=o.length-1,s=i.length-1;1<=n&&0<=s&&o[n]!==i[s];)s--;for(;1<=n&&0<=s;n--,s--)if(o[n]!==i[s]){if(n!==1||s!==1)do if(n--,s--,0>s||o[n]!==i[s]){var l=`
`+o[n].replace(" at new "," at ");return e.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",e.displayName)),l}while(1<=n&&0<=s);break}}}finally{Hc=!1,Error.prepareStackTrace=a}return(e=e?e.displayName||e.name:"")?vn(e):""}function bL(e){switch(e.tag){case 5:return vn(e.type);case 16:return vn("Lazy");case 13:return vn("Suspense");case 19:return vn("SuspenseList");case 0:case 2:case 15:return e=qc(e.type,!1),e;case 11:return e=qc(e.type.render,!1),e;case 1:return e=qc(e.type,!0),e;default:return""}}function pf(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ro:return"Fragment";case Do:return"Portal";case uf:return"Profiler";case op:return"StrictMode";case cf:return"Suspense";case ff:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Dx:return(e.displayName||"Context")+".Consumer";case Mx:return(e._context.displayName||"Context")+".Provider";case ip:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case np:return t=e.displayName||null,t!==null?t:pf(e.type)||"Memo";case Ba:t=e._payload,e=e._init;try{return pf(e(t))}catch{}}return null}function wL(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return pf(t);case 8:return t===op?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Xa(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ex(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function LL(e){var t=Ex(e)?"checked":"value",a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var o=a.get,i=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(n){r=""+n,i.call(this,n)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return r},setValue:function(n){r=""+n},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Ll(e){e._valueTracker||(e._valueTracker=LL(e))}function Fx(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),r="";return e&&(r=Ex(e)?e.checked?"true":"false":e.value),e=r,e!==a?(t.setValue(e),!0):!1}function Yl(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function mf(e,t){var a=t.checked;return le({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??e._wrapperState.initialChecked})}function Ig(e,t){var a=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;a=Xa(t.value!=null?t.value:a),e._wrapperState={initialChecked:r,initialValue:a,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Bx(e,t){t=t.checked,t!=null&&rp(e,"checked",t,!1)}function hf(e,t){Bx(e,t);var a=Xa(t.value),r=t.type;if(a!=null)r==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+a):e.value!==""+a&&(e.value=""+a);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?gf(e,t.type,a):t.hasOwnProperty("defaultValue")&&gf(e,t.type,Xa(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Pg(e,t,a){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,a||t===e.value||(e.value=t),e.defaultValue=t}a=e.name,a!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,a!==""&&(e.name=a)}function gf(e,t,a){(t!=="number"||Yl(e.ownerDocument)!==e)&&(a==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+a&&(e.defaultValue=""+a))}var yn=Array.isArray;function _o(e,t,a,r){if(e=e.options,t){t={};for(var o=0;o<a.length;o++)t["$"+a[o]]=!0;for(a=0;a<e.length;a++)o=t.hasOwnProperty("$"+e[a].value),e[a].selected!==o&&(e[a].selected=o),o&&r&&(e[a].defaultSelected=!0)}else{for(a=""+Xa(a),t=null,o=0;o<e.length;o++){if(e[o].value===a){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function xf(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(T(91));return le({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Tg(e,t){var a=t.value;if(a==null){if(a=t.children,t=t.defaultValue,a!=null){if(t!=null)throw Error(T(92));if(yn(a)){if(1<a.length)throw Error(T(93));a=a[0]}t=a}t==null&&(t=""),a=t}e._wrapperState={initialValue:Xa(a)}}function Vx(e,t){var a=Xa(t.value),r=Xa(t.defaultValue);a!=null&&(a=""+a,a!==e.value&&(e.value=a),t.defaultValue==null&&e.defaultValue!==a&&(e.defaultValue=a)),r!=null&&(e.defaultValue=""+r)}function Ag(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Ox(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function vf(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Ox(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var kl,Nx=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,a,r,o){MSApp.execUnsafeLocalFunction(function(){return e(t,a,r,o)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(kl=kl||document.createElement("div"),kl.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=kl.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Rn(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Ln={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},kL=["Webkit","ms","Moz","O"];Object.keys(Ln).forEach(function(e){kL.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Ln[t]=Ln[e]})});function zx(e,t,a){return t==null||typeof t=="boolean"||t===""?"":a||typeof t!="number"||t===0||Ln.hasOwnProperty(e)&&Ln[e]?(""+t).trim():t+"px"}function Ux(e,t){e=e.style;for(var a in t)if(t.hasOwnProperty(a)){var r=a.indexOf("--")===0,o=zx(a,t[a],r);a==="float"&&(a="cssFloat"),r?e.setProperty(a,o):e[a]=o}}var SL=le({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function yf(e,t){if(t){if(SL[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(T(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(T(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(T(61))}if(t.style!=null&&typeof t.style!="object")throw Error(T(62))}}function bf(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var wf=null;function sp(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Lf=null,jo=null,Wo=null;function Mg(e){if(e=Yn(e)){if(typeof Lf!="function")throw Error(T(280));var t=e.stateNode;t&&(t=Sd(t),Lf(e.stateNode,e.type,t))}}function Hx(e){jo?Wo?Wo.push(e):Wo=[e]:jo=e}function qx(){if(jo){var e=jo,t=Wo;if(Wo=jo=null,Mg(e),t)for(e=0;e<t.length;e++)Mg(t[e])}}function _x(e,t){return e(t)}function jx(){}var _c=!1;function Wx(e,t,a){if(_c)return e(t,a);_c=!0;try{return _x(e,t,a)}finally{_c=!1,(jo!==null||Wo!==null)&&(jx(),qx())}}function En(e,t){var a=e.stateNode;if(a===null)return null;var r=Sd(a);if(r===null)return null;a=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(T(231,t,typeof a));return a}var kf=!1;if(da)try{Ao={},Object.defineProperty(Ao,"passive",{get:function(){kf=!0}}),window.addEventListener("test",Ao,Ao),window.removeEventListener("test",Ao,Ao)}catch{kf=!1}var Ao;function CL(e,t,a,r,o,i,n,s,l){var d=Array.prototype.slice.call(arguments,3);try{t.apply(a,d)}catch(u){this.onError(u)}}var kn=!1,Ql=null,Zl=!1,Sf=null,IL={onError:function(e){kn=!0,Ql=e}};function PL(e,t,a,r,o,i,n,s,l){kn=!1,Ql=null,CL.apply(IL,arguments)}function TL(e,t,a,r,o,i,n,s,l){if(PL.apply(this,arguments),kn){if(kn){var d=Ql;kn=!1,Ql=null}else throw Error(T(198));Zl||(Zl=!0,Sf=d)}}function Ur(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function Gx(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Dg(e){if(Ur(e)!==e)throw Error(T(188))}function AL(e){var t=e.alternate;if(!t){if(t=Ur(e),t===null)throw Error(T(188));return t!==e?null:e}for(var a=e,r=t;;){var o=a.return;if(o===null)break;var i=o.alternate;if(i===null){if(r=o.return,r!==null){a=r;continue}break}if(o.child===i.child){for(i=o.child;i;){if(i===a)return Dg(o),e;if(i===r)return Dg(o),t;i=i.sibling}throw Error(T(188))}if(a.return!==r.return)a=o,r=i;else{for(var n=!1,s=o.child;s;){if(s===a){n=!0,a=o,r=i;break}if(s===r){n=!0,r=o,a=i;break}s=s.sibling}if(!n){for(s=i.child;s;){if(s===a){n=!0,a=i,r=o;break}if(s===r){n=!0,r=i,a=o;break}s=s.sibling}if(!n)throw Error(T(189))}}if(a.alternate!==r)throw Error(T(190))}if(a.tag!==3)throw Error(T(188));return a.stateNode.current===a?e:t}function $x(e){return e=AL(e),e!==null?Kx(e):null}function Kx(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Kx(e);if(t!==null)return t;e=e.sibling}return null}var Xx=st.unstable_scheduleCallback,Rg=st.unstable_cancelCallback,ML=st.unstable_shouldYield,DL=st.unstable_requestPaint,ge=st.unstable_now,RL=st.unstable_getCurrentPriorityLevel,lp=st.unstable_ImmediatePriority,Yx=st.unstable_UserBlockingPriority,Jl=st.unstable_NormalPriority,EL=st.unstable_LowPriority,Qx=st.unstable_IdlePriority,bd=null,Gt=null;function FL(e){if(Gt&&typeof Gt.onCommitFiberRoot=="function")try{Gt.onCommitFiberRoot(bd,e,void 0,(e.current.flags&128)===128)}catch{}}var Ft=Math.clz32?Math.clz32:OL,BL=Math.log,VL=Math.LN2;function OL(e){return e>>>=0,e===0?32:31-(BL(e)/VL|0)|0}var Sl=64,Cl=4194304;function bn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function ed(e,t){var a=e.pendingLanes;if(a===0)return 0;var r=0,o=e.suspendedLanes,i=e.pingedLanes,n=a&268435455;if(n!==0){var s=n&~o;s!==0?r=bn(s):(i&=n,i!==0&&(r=bn(i)))}else n=a&~o,n!==0?r=bn(n):i!==0&&(r=bn(i));if(r===0)return 0;if(t!==0&&t!==r&&(t&o)===0&&(o=r&-r,i=t&-t,o>=i||o===16&&(i&4194240)!==0))return t;if((r&4)!==0&&(r|=a&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)a=31-Ft(t),o=1<<a,r|=e[a],t&=~o;return r}function NL(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function zL(e,t){for(var a=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,i=e.pendingLanes;0<i;){var n=31-Ft(i),s=1<<n,l=o[n];l===-1?((s&a)===0||(s&r)!==0)&&(o[n]=NL(s,t)):l<=t&&(e.expiredLanes|=s),i&=~s}}function Cf(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Zx(){var e=Sl;return Sl<<=1,(Sl&4194240)===0&&(Sl=64),e}function jc(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function Kn(e,t,a){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Ft(t),e[t]=a}function UL(e,t){var a=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<a;){var o=31-Ft(a),i=1<<o;t[o]=0,r[o]=-1,e[o]=-1,a&=~i}}function dp(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var r=31-Ft(a),o=1<<r;o&t|e[r]&t&&(e[r]|=t),a&=~o}}var G=0;function Jx(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var e0,up,t0,a0,r0,If=!1,Il=[],Ha=null,qa=null,_a=null,Fn=new Map,Bn=new Map,Oa=[],HL="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Eg(e,t){switch(e){case"focusin":case"focusout":Ha=null;break;case"dragenter":case"dragleave":qa=null;break;case"mouseover":case"mouseout":_a=null;break;case"pointerover":case"pointerout":Fn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Bn.delete(t.pointerId)}}function cn(e,t,a,r,o,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:a,eventSystemFlags:r,nativeEvent:i,targetContainers:[o]},t!==null&&(t=Yn(t),t!==null&&up(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function qL(e,t,a,r,o){switch(t){case"focusin":return Ha=cn(Ha,e,t,a,r,o),!0;case"dragenter":return qa=cn(qa,e,t,a,r,o),!0;case"mouseover":return _a=cn(_a,e,t,a,r,o),!0;case"pointerover":var i=o.pointerId;return Fn.set(i,cn(Fn.get(i)||null,e,t,a,r,o)),!0;case"gotpointercapture":return i=o.pointerId,Bn.set(i,cn(Bn.get(i)||null,e,t,a,r,o)),!0}return!1}function o0(e){var t=Ar(e.target);if(t!==null){var a=Ur(t);if(a!==null){if(t=a.tag,t===13){if(t=Gx(a),t!==null){e.blockedOn=t,r0(e.priority,function(){t0(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ul(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=Pf(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(a===null){a=e.nativeEvent;var r=new a.constructor(a.type,a);wf=r,a.target.dispatchEvent(r),wf=null}else return t=Yn(a),t!==null&&up(t),e.blockedOn=a,!1;t.shift()}return!0}function Fg(e,t,a){Ul(e)&&a.delete(t)}function _L(){If=!1,Ha!==null&&Ul(Ha)&&(Ha=null),qa!==null&&Ul(qa)&&(qa=null),_a!==null&&Ul(_a)&&(_a=null),Fn.forEach(Fg),Bn.forEach(Fg)}function fn(e,t){e.blockedOn===t&&(e.blockedOn=null,If||(If=!0,st.unstable_scheduleCallback(st.unstable_NormalPriority,_L)))}function Vn(e){function t(o){return fn(o,e)}if(0<Il.length){fn(Il[0],e);for(var a=1;a<Il.length;a++){var r=Il[a];r.blockedOn===e&&(r.blockedOn=null)}}for(Ha!==null&&fn(Ha,e),qa!==null&&fn(qa,e),_a!==null&&fn(_a,e),Fn.forEach(t),Bn.forEach(t),a=0;a<Oa.length;a++)r=Oa[a],r.blockedOn===e&&(r.blockedOn=null);for(;0<Oa.length&&(a=Oa[0],a.blockedOn===null);)o0(a),a.blockedOn===null&&Oa.shift()}var Go=pa.ReactCurrentBatchConfig,td=!0;function jL(e,t,a,r){var o=G,i=Go.transition;Go.transition=null;try{G=1,cp(e,t,a,r)}finally{G=o,Go.transition=i}}function WL(e,t,a,r){var o=G,i=Go.transition;Go.transition=null;try{G=4,cp(e,t,a,r)}finally{G=o,Go.transition=i}}function cp(e,t,a,r){if(td){var o=Pf(e,t,a,r);if(o===null)Qc(e,t,r,ad,a),Eg(e,r);else if(qL(o,e,t,a,r))r.stopPropagation();else if(Eg(e,r),t&4&&-1<HL.indexOf(e)){for(;o!==null;){var i=Yn(o);if(i!==null&&e0(i),i=Pf(e,t,a,r),i===null&&Qc(e,t,r,ad,a),i===o)break;o=i}o!==null&&r.stopPropagation()}else Qc(e,t,r,null,a)}}var ad=null;function Pf(e,t,a,r){if(ad=null,e=sp(r),e=Ar(e),e!==null)if(t=Ur(e),t===null)e=null;else if(a=t.tag,a===13){if(e=Gx(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return ad=e,null}function i0(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(RL()){case lp:return 1;case Yx:return 4;case Jl:case EL:return 16;case Qx:return 536870912;default:return 16}default:return 16}}var za=null,fp=null,Hl=null;function n0(){if(Hl)return Hl;var e,t=fp,a=t.length,r,o="value"in za?za.value:za.textContent,i=o.length;for(e=0;e<a&&t[e]===o[e];e++);var n=a-e;for(r=1;r<=n&&t[a-r]===o[i-r];r++);return Hl=o.slice(e,1<r?1-r:void 0)}function ql(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Pl(){return!0}function Bg(){return!1}function lt(e){function t(a,r,o,i,n){this._reactName=a,this._targetInst=o,this.type=r,this.nativeEvent=i,this.target=n,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(a=e[s],this[s]=a?a(i):i[s]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Pl:Bg,this.isPropagationStopped=Bg,this}return le(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Pl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Pl)},persist:function(){},isPersistent:Pl}),t}var ai={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},pp=lt(ai),Xn=le({},ai,{view:0,detail:0}),GL=lt(Xn),Wc,Gc,pn,wd=le({},Xn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:mp,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==pn&&(pn&&e.type==="mousemove"?(Wc=e.screenX-pn.screenX,Gc=e.screenY-pn.screenY):Gc=Wc=0,pn=e),Wc)},movementY:function(e){return"movementY"in e?e.movementY:Gc}}),Vg=lt(wd),$L=le({},wd,{dataTransfer:0}),KL=lt($L),XL=le({},Xn,{relatedTarget:0}),$c=lt(XL),YL=le({},ai,{animationName:0,elapsedTime:0,pseudoElement:0}),QL=lt(YL),ZL=le({},ai,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),JL=lt(ZL),ek=le({},ai,{data:0}),Og=lt(ek),tk={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ak={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},rk={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ok(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=rk[e])?!!t[e]:!1}function mp(){return ok}var ik=le({},Xn,{key:function(e){if(e.key){var t=tk[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ql(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?ak[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:mp,charCode:function(e){return e.type==="keypress"?ql(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ql(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),nk=lt(ik),sk=le({},wd,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ng=lt(sk),lk=le({},Xn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:mp}),dk=lt(lk),uk=le({},ai,{propertyName:0,elapsedTime:0,pseudoElement:0}),ck=lt(uk),fk=le({},wd,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),pk=lt(fk),mk=[9,13,27,32],hp=da&&"CompositionEvent"in window,Sn=null;da&&"documentMode"in document&&(Sn=document.documentMode);var hk=da&&"TextEvent"in window&&!Sn,s0=da&&(!hp||Sn&&8<Sn&&11>=Sn),zg=" ",Ug=!1;function l0(e,t){switch(e){case"keyup":return mk.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function d0(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Eo=!1;function gk(e,t){switch(e){case"compositionend":return d0(t);case"keypress":return t.which!==32?null:(Ug=!0,zg);case"textInput":return e=t.data,e===zg&&Ug?null:e;default:return null}}function xk(e,t){if(Eo)return e==="compositionend"||!hp&&l0(e,t)?(e=n0(),Hl=fp=za=null,Eo=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return s0&&t.locale!=="ko"?null:t.data;default:return null}}var vk={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Hg(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!vk[e.type]:t==="textarea"}function u0(e,t,a,r){Hx(r),t=rd(t,"onChange"),0<t.length&&(a=new pp("onChange","change",null,a,r),e.push({event:a,listeners:t}))}var Cn=null,On=null;function yk(e){w0(e,0)}function Ld(e){var t=Vo(e);if(Fx(t))return e}function bk(e,t){if(e==="change")return t}var c0=!1;da&&(da?(Al="oninput"in document,Al||(Kc=document.createElement("div"),Kc.setAttribute("oninput","return;"),Al=typeof Kc.oninput=="function"),Tl=Al):Tl=!1,c0=Tl&&(!document.documentMode||9<document.documentMode));var Tl,Al,Kc;function qg(){Cn&&(Cn.detachEvent("onpropertychange",f0),On=Cn=null)}function f0(e){if(e.propertyName==="value"&&Ld(On)){var t=[];u0(t,On,e,sp(e)),Wx(yk,t)}}function wk(e,t,a){e==="focusin"?(qg(),Cn=t,On=a,Cn.attachEvent("onpropertychange",f0)):e==="focusout"&&qg()}function Lk(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ld(On)}function kk(e,t){if(e==="click")return Ld(t)}function Sk(e,t){if(e==="input"||e==="change")return Ld(t)}function Ck(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Vt=typeof Object.is=="function"?Object.is:Ck;function Nn(e,t){if(Vt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),r=Object.keys(t);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var o=a[r];if(!df.call(t,o)||!Vt(e[o],t[o]))return!1}return!0}function _g(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function jg(e,t){var a=_g(e);e=0;for(var r;a;){if(a.nodeType===3){if(r=e+a.textContent.length,e<=t&&r>=t)return{node:a,offset:t-e};e=r}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=_g(a)}}function p0(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?p0(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function m0(){for(var e=window,t=Yl();t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=Yl(e.document)}return t}function gp(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Ik(e){var t=m0(),a=e.focusedElem,r=e.selectionRange;if(t!==a&&a&&a.ownerDocument&&p0(a.ownerDocument.documentElement,a)){if(r!==null&&gp(a)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in a)a.selectionStart=t,a.selectionEnd=Math.min(e,a.value.length);else if(e=(t=a.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=a.textContent.length,i=Math.min(r.start,o);r=r.end===void 0?i:Math.min(r.end,o),!e.extend&&i>r&&(o=r,r=i,i=o),o=jg(a,i);var n=jg(a,r);o&&n&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==n.node||e.focusOffset!==n.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),i>r?(e.addRange(t),e.extend(n.node,n.offset)):(t.setEnd(n.node,n.offset),e.addRange(t)))}}for(t=[],e=a;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<t.length;a++)e=t[a],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Pk=da&&"documentMode"in document&&11>=document.documentMode,Fo=null,Tf=null,In=null,Af=!1;function Wg(e,t,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Af||Fo==null||Fo!==Yl(r)||(r=Fo,"selectionStart"in r&&gp(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),In&&Nn(In,r)||(In=r,r=rd(Tf,"onSelect"),0<r.length&&(t=new pp("onSelect","select",null,t,a),e.push({event:t,listeners:r}),t.target=Fo)))}function Ml(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var Bo={animationend:Ml("Animation","AnimationEnd"),animationiteration:Ml("Animation","AnimationIteration"),animationstart:Ml("Animation","AnimationStart"),transitionend:Ml("Transition","TransitionEnd")},Xc={},h0={};da&&(h0=document.createElement("div").style,"AnimationEvent"in window||(delete Bo.animationend.animation,delete Bo.animationiteration.animation,delete Bo.animationstart.animation),"TransitionEvent"in window||delete Bo.transitionend.transition);function kd(e){if(Xc[e])return Xc[e];if(!Bo[e])return e;var t=Bo[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in h0)return Xc[e]=t[a];return e}var g0=kd("animationend"),x0=kd("animationiteration"),v0=kd("animationstart"),y0=kd("transitionend"),b0=new Map,Gg="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Qa(e,t){b0.set(e,t),zr(t,[e])}for(Dl=0;Dl<Gg.length;Dl++)Rl=Gg[Dl],$g=Rl.toLowerCase(),Kg=Rl[0].toUpperCase()+Rl.slice(1),Qa($g,"on"+Kg);var Rl,$g,Kg,Dl;Qa(g0,"onAnimationEnd");Qa(x0,"onAnimationIteration");Qa(v0,"onAnimationStart");Qa("dblclick","onDoubleClick");Qa("focusin","onFocus");Qa("focusout","onBlur");Qa(y0,"onTransitionEnd");Xo("onMouseEnter",["mouseout","mouseover"]);Xo("onMouseLeave",["mouseout","mouseover"]);Xo("onPointerEnter",["pointerout","pointerover"]);Xo("onPointerLeave",["pointerout","pointerover"]);zr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));zr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));zr("onBeforeInput",["compositionend","keypress","textInput","paste"]);zr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));zr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));zr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var wn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Tk=new Set("cancel close invalid load scroll toggle".split(" ").concat(wn));function Xg(e,t,a){var r=e.type||"unknown-event";e.currentTarget=a,TL(r,t,void 0,e),e.currentTarget=null}function w0(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var r=e[a],o=r.event;r=r.listeners;e:{var i=void 0;if(t)for(var n=r.length-1;0<=n;n--){var s=r[n],l=s.instance,d=s.currentTarget;if(s=s.listener,l!==i&&o.isPropagationStopped())break e;Xg(o,s,d),i=l}else for(n=0;n<r.length;n++){if(s=r[n],l=s.instance,d=s.currentTarget,s=s.listener,l!==i&&o.isPropagationStopped())break e;Xg(o,s,d),i=l}}}if(Zl)throw e=Sf,Zl=!1,Sf=null,e}function te(e,t){var a=t[Ff];a===void 0&&(a=t[Ff]=new Set);var r=e+"__bubble";a.has(r)||(L0(t,e,2,!1),a.add(r))}function Yc(e,t,a){var r=0;t&&(r|=4),L0(a,e,r,t)}var El="_reactListening"+Math.random().toString(36).slice(2);function zn(e){if(!e[El]){e[El]=!0,Ax.forEach(function(a){a!=="selectionchange"&&(Tk.has(a)||Yc(a,!1,e),Yc(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[El]||(t[El]=!0,Yc("selectionchange",!1,t))}}function L0(e,t,a,r){switch(i0(t)){case 1:var o=jL;break;case 4:o=WL;break;default:o=cp}a=o.bind(null,t,a,e),o=void 0,!kf||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(t,a,{capture:!0,passive:o}):e.addEventListener(t,a,!0):o!==void 0?e.addEventListener(t,a,{passive:o}):e.addEventListener(t,a,!1)}function Qc(e,t,a,r,o){var i=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var n=r.tag;if(n===3||n===4){var s=r.stateNode.containerInfo;if(s===o||s.nodeType===8&&s.parentNode===o)break;if(n===4)for(n=r.return;n!==null;){var l=n.tag;if((l===3||l===4)&&(l=n.stateNode.containerInfo,l===o||l.nodeType===8&&l.parentNode===o))return;n=n.return}for(;s!==null;){if(n=Ar(s),n===null)return;if(l=n.tag,l===5||l===6){r=i=n;continue e}s=s.parentNode}}r=r.return}Wx(function(){var d=i,u=sp(a),p=[];e:{var m=b0.get(e);if(m!==void 0){var y=pp,v=e;switch(e){case"keypress":if(ql(a)===0)break e;case"keydown":case"keyup":y=nk;break;case"focusin":v="focus",y=$c;break;case"focusout":v="blur",y=$c;break;case"beforeblur":case"afterblur":y=$c;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":y=Vg;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":y=KL;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":y=dk;break;case g0:case x0:case v0:y=QL;break;case y0:y=ck;break;case"scroll":y=GL;break;case"wheel":y=pk;break;case"copy":case"cut":case"paste":y=JL;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":y=Ng}var w=(t&4)!==0,k=!w&&e==="scroll",h=w?m!==null?m+"Capture":null:m;w=[];for(var g=d,x;g!==null;){x=g;var b=x.stateNode;if(x.tag===5&&b!==null&&(x=b,h!==null&&(b=En(g,h),b!=null&&w.push(Un(g,b,x)))),k)break;g=g.return}0<w.length&&(m=new y(m,v,null,a,u),p.push({event:m,listeners:w}))}}if((t&7)===0){e:{if(m=e==="mouseover"||e==="pointerover",y=e==="mouseout"||e==="pointerout",m&&a!==wf&&(v=a.relatedTarget||a.fromElement)&&(Ar(v)||v[ua]))break e;if((y||m)&&(m=u.window===u?u:(m=u.ownerDocument)?m.defaultView||m.parentWindow:window,y?(v=a.relatedTarget||a.toElement,y=d,v=v?Ar(v):null,v!==null&&(k=Ur(v),v!==k||v.tag!==5&&v.tag!==6)&&(v=null)):(y=null,v=d),y!==v)){if(w=Vg,b="onMouseLeave",h="onMouseEnter",g="mouse",(e==="pointerout"||e==="pointerover")&&(w=Ng,b="onPointerLeave",h="onPointerEnter",g="pointer"),k=y==null?m:Vo(y),x=v==null?m:Vo(v),m=new w(b,g+"leave",y,a,u),m.target=k,m.relatedTarget=x,b=null,Ar(u)===d&&(w=new w(h,g+"enter",v,a,u),w.target=x,w.relatedTarget=k,b=w),k=b,y&&v)t:{for(w=y,h=v,g=0,x=w;x;x=Mo(x))g++;for(x=0,b=h;b;b=Mo(b))x++;for(;0<g-x;)w=Mo(w),g--;for(;0<x-g;)h=Mo(h),x--;for(;g--;){if(w===h||h!==null&&w===h.alternate)break t;w=Mo(w),h=Mo(h)}w=null}else w=null;y!==null&&Yg(p,m,y,w,!1),v!==null&&k!==null&&Yg(p,k,v,w,!0)}}e:{if(m=d?Vo(d):window,y=m.nodeName&&m.nodeName.toLowerCase(),y==="select"||y==="input"&&m.type==="file")var S=bk;else if(Hg(m))if(c0)S=Sk;else{S=Lk;var P=wk}else(y=m.nodeName)&&y.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(S=kk);if(S&&(S=S(e,d))){u0(p,S,a,u);break e}P&&P(e,m,d),e==="focusout"&&(P=m._wrapperState)&&P.controlled&&m.type==="number"&&gf(m,"number",m.value)}switch(P=d?Vo(d):window,e){case"focusin":(Hg(P)||P.contentEditable==="true")&&(Fo=P,Tf=d,In=null);break;case"focusout":In=Tf=Fo=null;break;case"mousedown":Af=!0;break;case"contextmenu":case"mouseup":case"dragend":Af=!1,Wg(p,a,u);break;case"selectionchange":if(Pk)break;case"keydown":case"keyup":Wg(p,a,u)}var C;if(hp)e:{switch(e){case"compositionstart":var I="onCompositionStart";break e;case"compositionend":I="onCompositionEnd";break e;case"compositionupdate":I="onCompositionUpdate";break e}I=void 0}else Eo?l0(e,a)&&(I="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(I="onCompositionStart");I&&(s0&&a.locale!=="ko"&&(Eo||I!=="onCompositionStart"?I==="onCompositionEnd"&&Eo&&(C=n0()):(za=u,fp="value"in za?za.value:za.textContent,Eo=!0)),P=rd(d,I),0<P.length&&(I=new Og(I,e,null,a,u),p.push({event:I,listeners:P}),C?I.data=C:(C=d0(a),C!==null&&(I.data=C)))),(C=hk?gk(e,a):xk(e,a))&&(d=rd(d,"onBeforeInput"),0<d.length&&(u=new Og("onBeforeInput","beforeinput",null,a,u),p.push({event:u,listeners:d}),u.data=C))}w0(p,t)})}function Un(e,t,a){return{instance:e,listener:t,currentTarget:a}}function rd(e,t){for(var a=t+"Capture",r=[];e!==null;){var o=e,i=o.stateNode;o.tag===5&&i!==null&&(o=i,i=En(e,a),i!=null&&r.unshift(Un(e,i,o)),i=En(e,t),i!=null&&r.push(Un(e,i,o))),e=e.return}return r}function Mo(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Yg(e,t,a,r,o){for(var i=t._reactName,n=[];a!==null&&a!==r;){var s=a,l=s.alternate,d=s.stateNode;if(l!==null&&l===r)break;s.tag===5&&d!==null&&(s=d,o?(l=En(a,i),l!=null&&n.unshift(Un(a,l,s))):o||(l=En(a,i),l!=null&&n.push(Un(a,l,s)))),a=a.return}n.length!==0&&e.push({event:t,listeners:n})}var Ak=/\r\n?/g,Mk=/\u0000|\uFFFD/g;function Qg(e){return(typeof e=="string"?e:""+e).replace(Ak,`
`).replace(Mk,"")}function Fl(e,t,a){if(t=Qg(t),Qg(e)!==t&&a)throw Error(T(425))}function od(){}var Mf=null,Df=null;function Rf(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ef=typeof setTimeout=="function"?setTimeout:void 0,Dk=typeof clearTimeout=="function"?clearTimeout:void 0,Zg=typeof Promise=="function"?Promise:void 0,Rk=typeof queueMicrotask=="function"?queueMicrotask:typeof Zg<"u"?function(e){return Zg.resolve(null).then(e).catch(Ek)}:Ef;function Ek(e){setTimeout(function(){throw e})}function Zc(e,t){var a=t,r=0;do{var o=a.nextSibling;if(e.removeChild(a),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(r===0){e.removeChild(o),Vn(t);return}r--}else a!=="$"&&a!=="$?"&&a!=="$!"||r++;a=o}while(a);Vn(t)}function ja(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Jg(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"){if(t===0)return e;t--}else a==="/$"&&t++}e=e.previousSibling}return null}var ri=Math.random().toString(36).slice(2),Wt="__reactFiber$"+ri,Hn="__reactProps$"+ri,ua="__reactContainer$"+ri,Ff="__reactEvents$"+ri,Fk="__reactListeners$"+ri,Bk="__reactHandles$"+ri;function Ar(e){var t=e[Wt];if(t)return t;for(var a=e.parentNode;a;){if(t=a[ua]||a[Wt]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=Jg(e);e!==null;){if(a=e[Wt])return a;e=Jg(e)}return t}e=a,a=e.parentNode}return null}function Yn(e){return e=e[Wt]||e[ua],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Vo(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(T(33))}function Sd(e){return e[Hn]||null}var Bf=[],Oo=-1;function Za(e){return{current:e}}function ae(e){0>Oo||(e.current=Bf[Oo],Bf[Oo]=null,Oo--)}function J(e,t){Oo++,Bf[Oo]=e.current,e.current=t}var Ya={},Ne=Za(Ya),Ze=Za(!1),Fr=Ya;function Yo(e,t){var a=e.type.contextTypes;if(!a)return Ya;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var o={},i;for(i in a)o[i]=t[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function Je(e){return e=e.childContextTypes,e!=null}function id(){ae(Ze),ae(Ne)}function ex(e,t,a){if(Ne.current!==Ya)throw Error(T(168));J(Ne,t),J(Ze,a)}function k0(e,t,a){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return a;r=r.getChildContext();for(var o in r)if(!(o in t))throw Error(T(108,wL(e)||"Unknown",o));return le({},a,r)}function nd(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Ya,Fr=Ne.current,J(Ne,e),J(Ze,Ze.current),!0}function tx(e,t,a){var r=e.stateNode;if(!r)throw Error(T(169));a?(e=k0(e,t,Fr),r.__reactInternalMemoizedMergedChildContext=e,ae(Ze),ae(Ne),J(Ne,e)):ae(Ze),J(Ze,a)}var ia=null,Cd=!1,Jc=!1;function S0(e){ia===null?ia=[e]:ia.push(e)}function Vk(e){Cd=!0,S0(e)}function Ja(){if(!Jc&&ia!==null){Jc=!0;var e=0,t=G;try{var a=ia;for(G=1;e<a.length;e++){var r=a[e];do r=r(!0);while(r!==null)}ia=null,Cd=!1}catch(o){throw ia!==null&&(ia=ia.slice(e+1)),Xx(lp,Ja),o}finally{G=t,Jc=!1}}return null}var No=[],zo=0,sd=null,ld=0,ht=[],gt=0,Br=null,na=1,sa="";function Pr(e,t){No[zo++]=ld,No[zo++]=sd,sd=e,ld=t}function C0(e,t,a){ht[gt++]=na,ht[gt++]=sa,ht[gt++]=Br,Br=e;var r=na;e=sa;var o=32-Ft(r)-1;r&=~(1<<o),a+=1;var i=32-Ft(t)+o;if(30<i){var n=o-o%5;i=(r&(1<<n)-1).toString(32),r>>=n,o-=n,na=1<<32-Ft(t)+o|a<<o|r,sa=i+e}else na=1<<i|a<<o|r,sa=e}function xp(e){e.return!==null&&(Pr(e,1),C0(e,1,0))}function vp(e){for(;e===sd;)sd=No[--zo],No[zo]=null,ld=No[--zo],No[zo]=null;for(;e===Br;)Br=ht[--gt],ht[gt]=null,sa=ht[--gt],ht[gt]=null,na=ht[--gt],ht[gt]=null}var nt=null,it=null,re=!1,Et=null;function I0(e,t){var a=xt(5,null,null,0);a.elementType="DELETED",a.stateNode=t,a.return=e,t=e.deletions,t===null?(e.deletions=[a],e.flags|=16):t.push(a)}function ax(e,t){switch(e.tag){case 5:var a=e.type;return t=t.nodeType!==1||a.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,nt=e,it=ja(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,nt=e,it=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(a=Br!==null?{id:na,overflow:sa}:null,e.memoizedState={dehydrated:t,treeContext:a,retryLane:1073741824},a=xt(18,null,null,0),a.stateNode=t,a.return=e,e.child=a,nt=e,it=null,!0):!1;default:return!1}}function Vf(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Of(e){if(re){var t=it;if(t){var a=t;if(!ax(e,t)){if(Vf(e))throw Error(T(418));t=ja(a.nextSibling);var r=nt;t&&ax(e,t)?I0(r,a):(e.flags=e.flags&-4097|2,re=!1,nt=e)}}else{if(Vf(e))throw Error(T(418));e.flags=e.flags&-4097|2,re=!1,nt=e}}}function rx(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;nt=e}function Bl(e){if(e!==nt)return!1;if(!re)return rx(e),re=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Rf(e.type,e.memoizedProps)),t&&(t=it)){if(Vf(e))throw P0(),Error(T(418));for(;t;)I0(e,t),t=ja(t.nextSibling)}if(rx(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(T(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"){if(t===0){it=ja(e.nextSibling);break e}t--}else a!=="$"&&a!=="$!"&&a!=="$?"||t++}e=e.nextSibling}it=null}}else it=nt?ja(e.stateNode.nextSibling):null;return!0}function P0(){for(var e=it;e;)e=ja(e.nextSibling)}function Qo(){it=nt=null,re=!1}function yp(e){Et===null?Et=[e]:Et.push(e)}var Ok=pa.ReactCurrentBatchConfig;function mn(e,t,a){if(e=a.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(T(309));var r=a.stateNode}if(!r)throw Error(T(147,e));var o=r,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(n){var s=o.refs;n===null?delete s[i]:s[i]=n},t._stringRef=i,t)}if(typeof e!="string")throw Error(T(284));if(!a._owner)throw Error(T(290,e))}return e}function Vl(e,t){throw e=Object.prototype.toString.call(t),Error(T(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function ox(e){var t=e._init;return t(e._payload)}function T0(e){function t(h,g){if(e){var x=h.deletions;x===null?(h.deletions=[g],h.flags|=16):x.push(g)}}function a(h,g){if(!e)return null;for(;g!==null;)t(h,g),g=g.sibling;return null}function r(h,g){for(h=new Map;g!==null;)g.key!==null?h.set(g.key,g):h.set(g.index,g),g=g.sibling;return h}function o(h,g){return h=Ka(h,g),h.index=0,h.sibling=null,h}function i(h,g,x){return h.index=x,e?(x=h.alternate,x!==null?(x=x.index,x<g?(h.flags|=2,g):x):(h.flags|=2,g)):(h.flags|=1048576,g)}function n(h){return e&&h.alternate===null&&(h.flags|=2),h}function s(h,g,x,b){return g===null||g.tag!==6?(g=sf(x,h.mode,b),g.return=h,g):(g=o(g,x),g.return=h,g)}function l(h,g,x,b){var S=x.type;return S===Ro?u(h,g,x.props.children,b,x.key):g!==null&&(g.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===Ba&&ox(S)===g.type)?(b=o(g,x.props),b.ref=mn(h,g,x),b.return=h,b):(b=Xl(x.type,x.key,x.props,null,h.mode,b),b.ref=mn(h,g,x),b.return=h,b)}function d(h,g,x,b){return g===null||g.tag!==4||g.stateNode.containerInfo!==x.containerInfo||g.stateNode.implementation!==x.implementation?(g=lf(x,h.mode,b),g.return=h,g):(g=o(g,x.children||[]),g.return=h,g)}function u(h,g,x,b,S){return g===null||g.tag!==7?(g=Er(x,h.mode,b,S),g.return=h,g):(g=o(g,x),g.return=h,g)}function p(h,g,x){if(typeof g=="string"&&g!==""||typeof g=="number")return g=sf(""+g,h.mode,x),g.return=h,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case wl:return x=Xl(g.type,g.key,g.props,null,h.mode,x),x.ref=mn(h,null,g),x.return=h,x;case Do:return g=lf(g,h.mode,x),g.return=h,g;case Ba:var b=g._init;return p(h,b(g._payload),x)}if(yn(g)||un(g))return g=Er(g,h.mode,x,null),g.return=h,g;Vl(h,g)}return null}function m(h,g,x,b){var S=g!==null?g.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return S!==null?null:s(h,g,""+x,b);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case wl:return x.key===S?l(h,g,x,b):null;case Do:return x.key===S?d(h,g,x,b):null;case Ba:return S=x._init,m(h,g,S(x._payload),b)}if(yn(x)||un(x))return S!==null?null:u(h,g,x,b,null);Vl(h,x)}return null}function y(h,g,x,b,S){if(typeof b=="string"&&b!==""||typeof b=="number")return h=h.get(x)||null,s(g,h,""+b,S);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case wl:return h=h.get(b.key===null?x:b.key)||null,l(g,h,b,S);case Do:return h=h.get(b.key===null?x:b.key)||null,d(g,h,b,S);case Ba:var P=b._init;return y(h,g,x,P(b._payload),S)}if(yn(b)||un(b))return h=h.get(x)||null,u(g,h,b,S,null);Vl(g,b)}return null}function v(h,g,x,b){for(var S=null,P=null,C=g,I=g=0,V=null;C!==null&&I<x.length;I++){C.index>I?(V=C,C=null):V=C.sibling;var M=m(h,C,x[I],b);if(M===null){C===null&&(C=V);break}e&&C&&M.alternate===null&&t(h,C),g=i(M,g,I),P===null?S=M:P.sibling=M,P=M,C=V}if(I===x.length)return a(h,C),re&&Pr(h,I),S;if(C===null){for(;I<x.length;I++)C=p(h,x[I],b),C!==null&&(g=i(C,g,I),P===null?S=C:P.sibling=C,P=C);return re&&Pr(h,I),S}for(C=r(h,C);I<x.length;I++)V=y(C,h,I,x[I],b),V!==null&&(e&&V.alternate!==null&&C.delete(V.key===null?I:V.key),g=i(V,g,I),P===null?S=V:P.sibling=V,P=V);return e&&C.forEach(function(q){return t(h,q)}),re&&Pr(h,I),S}function w(h,g,x,b){var S=un(x);if(typeof S!="function")throw Error(T(150));if(x=S.call(x),x==null)throw Error(T(151));for(var P=S=null,C=g,I=g=0,V=null,M=x.next();C!==null&&!M.done;I++,M=x.next()){C.index>I?(V=C,C=null):V=C.sibling;var q=m(h,C,M.value,b);if(q===null){C===null&&(C=V);break}e&&C&&q.alternate===null&&t(h,C),g=i(q,g,I),P===null?S=q:P.sibling=q,P=q,C=V}if(M.done)return a(h,C),re&&Pr(h,I),S;if(C===null){for(;!M.done;I++,M=x.next())M=p(h,M.value,b),M!==null&&(g=i(M,g,I),P===null?S=M:P.sibling=M,P=M);return re&&Pr(h,I),S}for(C=r(h,C);!M.done;I++,M=x.next())M=y(C,h,I,M.value,b),M!==null&&(e&&M.alternate!==null&&C.delete(M.key===null?I:M.key),g=i(M,g,I),P===null?S=M:P.sibling=M,P=M);return e&&C.forEach(function(fe){return t(h,fe)}),re&&Pr(h,I),S}function k(h,g,x,b){if(typeof x=="object"&&x!==null&&x.type===Ro&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case wl:e:{for(var S=x.key,P=g;P!==null;){if(P.key===S){if(S=x.type,S===Ro){if(P.tag===7){a(h,P.sibling),g=o(P,x.props.children),g.return=h,h=g;break e}}else if(P.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===Ba&&ox(S)===P.type){a(h,P.sibling),g=o(P,x.props),g.ref=mn(h,P,x),g.return=h,h=g;break e}a(h,P);break}else t(h,P);P=P.sibling}x.type===Ro?(g=Er(x.props.children,h.mode,b,x.key),g.return=h,h=g):(b=Xl(x.type,x.key,x.props,null,h.mode,b),b.ref=mn(h,g,x),b.return=h,h=b)}return n(h);case Do:e:{for(P=x.key;g!==null;){if(g.key===P)if(g.tag===4&&g.stateNode.containerInfo===x.containerInfo&&g.stateNode.implementation===x.implementation){a(h,g.sibling),g=o(g,x.children||[]),g.return=h,h=g;break e}else{a(h,g);break}else t(h,g);g=g.sibling}g=lf(x,h.mode,b),g.return=h,h=g}return n(h);case Ba:return P=x._init,k(h,g,P(x._payload),b)}if(yn(x))return v(h,g,x,b);if(un(x))return w(h,g,x,b);Vl(h,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,g!==null&&g.tag===6?(a(h,g.sibling),g=o(g,x),g.return=h,h=g):(a(h,g),g=sf(x,h.mode,b),g.return=h,h=g),n(h)):a(h,g)}return k}var Zo=T0(!0),A0=T0(!1),dd=Za(null),ud=null,Uo=null,bp=null;function wp(){bp=Uo=ud=null}function Lp(e){var t=dd.current;ae(dd),e._currentValue=t}function Nf(e,t,a){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===a)break;e=e.return}}function $o(e,t){ud=e,bp=Uo=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Qe=!0),e.firstContext=null)}function yt(e){var t=e._currentValue;if(bp!==e)if(e={context:e,memoizedValue:t,next:null},Uo===null){if(ud===null)throw Error(T(308));Uo=e,ud.dependencies={lanes:0,firstContext:e}}else Uo=Uo.next=e;return t}var Mr=null;function kp(e){Mr===null?Mr=[e]:Mr.push(e)}function M0(e,t,a,r){var o=t.interleaved;return o===null?(a.next=a,kp(t)):(a.next=o.next,o.next=a),t.interleaved=a,ca(e,r)}function ca(e,t){e.lanes|=t;var a=e.alternate;for(a!==null&&(a.lanes|=t),a=e,e=e.return;e!==null;)e.childLanes|=t,a=e.alternate,a!==null&&(a.childLanes|=t),a=e,e=e.return;return a.tag===3?a.stateNode:null}var Va=!1;function Sp(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function D0(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function la(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Wa(e,t,a){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(W&2)!==0){var o=r.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),r.pending=t,ca(e,a)}return o=r.interleaved,o===null?(t.next=t,kp(r)):(t.next=o.next,o.next=t),r.interleaved=t,ca(e,a)}function _l(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,a|=r,t.lanes=a,dp(e,a)}}function ix(e,t){var a=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var o=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var n={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};i===null?o=i=n:i=i.next=n,a=a.next}while(a!==null);i===null?o=i=t:i=i.next=t}else o=i=t;a={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}function cd(e,t,a,r){var o=e.updateQueue;Va=!1;var i=o.firstBaseUpdate,n=o.lastBaseUpdate,s=o.shared.pending;if(s!==null){o.shared.pending=null;var l=s,d=l.next;l.next=null,n===null?i=d:n.next=d,n=l;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==n&&(s===null?u.firstBaseUpdate=d:s.next=d,u.lastBaseUpdate=l))}if(i!==null){var p=o.baseState;n=0,u=d=l=null,s=i;do{var m=s.lane,y=s.eventTime;if((r&m)===m){u!==null&&(u=u.next={eventTime:y,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var v=e,w=s;switch(m=t,y=a,w.tag){case 1:if(v=w.payload,typeof v=="function"){p=v.call(y,p,m);break e}p=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=w.payload,m=typeof v=="function"?v.call(y,p,m):v,m==null)break e;p=le({},p,m);break e;case 2:Va=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,m=o.effects,m===null?o.effects=[s]:m.push(s))}else y={eventTime:y,lane:m,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(d=u=y,l=p):u=u.next=y,n|=m;if(s=s.next,s===null){if(s=o.shared.pending,s===null)break;m=s,s=m.next,m.next=null,o.lastBaseUpdate=m,o.shared.pending=null}}while(!0);if(u===null&&(l=p),o.baseState=l,o.firstBaseUpdate=d,o.lastBaseUpdate=u,t=o.shared.interleaved,t!==null){o=t;do n|=o.lane,o=o.next;while(o!==t)}else i===null&&(o.shared.lanes=0);Or|=n,e.lanes=n,e.memoizedState=p}}function nx(e,t,a){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],o=r.callback;if(o!==null){if(r.callback=null,r=a,typeof o!="function")throw Error(T(191,o));o.call(r)}}}var Qn={},$t=Za(Qn),qn=Za(Qn),_n=Za(Qn);function Dr(e){if(e===Qn)throw Error(T(174));return e}function Cp(e,t){switch(J(_n,t),J(qn,e),J($t,Qn),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:vf(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=vf(t,e)}ae($t),J($t,t)}function Jo(){ae($t),ae(qn),ae(_n)}function R0(e){Dr(_n.current);var t=Dr($t.current),a=vf(t,e.type);t!==a&&(J(qn,e),J($t,a))}function Ip(e){qn.current===e&&(ae($t),ae(qn))}var ne=Za(0);function fd(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ef=[];function Pp(){for(var e=0;e<ef.length;e++)ef[e]._workInProgressVersionPrimary=null;ef.length=0}var jl=pa.ReactCurrentDispatcher,tf=pa.ReactCurrentBatchConfig,Vr=0,se=null,we=null,Te=null,pd=!1,Pn=!1,jn=0,Nk=0;function Be(){throw Error(T(321))}function Tp(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Vt(e[a],t[a]))return!1;return!0}function Ap(e,t,a,r,o,i){if(Vr=i,se=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,jl.current=e===null||e.memoizedState===null?qk:_k,e=a(r,o),Pn){i=0;do{if(Pn=!1,jn=0,25<=i)throw Error(T(301));i+=1,Te=we=null,t.updateQueue=null,jl.current=jk,e=a(r,o)}while(Pn)}if(jl.current=md,t=we!==null&&we.next!==null,Vr=0,Te=we=se=null,pd=!1,t)throw Error(T(300));return e}function Mp(){var e=jn!==0;return jn=0,e}function jt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Te===null?se.memoizedState=Te=e:Te=Te.next=e,Te}function bt(){if(we===null){var e=se.alternate;e=e!==null?e.memoizedState:null}else e=we.next;var t=Te===null?se.memoizedState:Te.next;if(t!==null)Te=t,we=e;else{if(e===null)throw Error(T(310));we=e,e={memoizedState:we.memoizedState,baseState:we.baseState,baseQueue:we.baseQueue,queue:we.queue,next:null},Te===null?se.memoizedState=Te=e:Te=Te.next=e}return Te}function Wn(e,t){return typeof t=="function"?t(e):t}function af(e){var t=bt(),a=t.queue;if(a===null)throw Error(T(311));a.lastRenderedReducer=e;var r=we,o=r.baseQueue,i=a.pending;if(i!==null){if(o!==null){var n=o.next;o.next=i.next,i.next=n}r.baseQueue=o=i,a.pending=null}if(o!==null){i=o.next,r=r.baseState;var s=n=null,l=null,d=i;do{var u=d.lane;if((Vr&u)===u)l!==null&&(l=l.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),r=d.hasEagerState?d.eagerState:e(r,d.action);else{var p={lane:u,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};l===null?(s=l=p,n=r):l=l.next=p,se.lanes|=u,Or|=u}d=d.next}while(d!==null&&d!==i);l===null?n=r:l.next=s,Vt(r,t.memoizedState)||(Qe=!0),t.memoizedState=r,t.baseState=n,t.baseQueue=l,a.lastRenderedState=r}if(e=a.interleaved,e!==null){o=e;do i=o.lane,se.lanes|=i,Or|=i,o=o.next;while(o!==e)}else o===null&&(a.lanes=0);return[t.memoizedState,a.dispatch]}function rf(e){var t=bt(),a=t.queue;if(a===null)throw Error(T(311));a.lastRenderedReducer=e;var r=a.dispatch,o=a.pending,i=t.memoizedState;if(o!==null){a.pending=null;var n=o=o.next;do i=e(i,n.action),n=n.next;while(n!==o);Vt(i,t.memoizedState)||(Qe=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),a.lastRenderedState=i}return[i,r]}function E0(){}function F0(e,t){var a=se,r=bt(),o=t(),i=!Vt(r.memoizedState,o);if(i&&(r.memoizedState=o,Qe=!0),r=r.queue,Dp(O0.bind(null,a,r,e),[e]),r.getSnapshot!==t||i||Te!==null&&Te.memoizedState.tag&1){if(a.flags|=2048,Gn(9,V0.bind(null,a,r,o,t),void 0,null),Ae===null)throw Error(T(349));(Vr&30)!==0||B0(a,t,o)}return o}function B0(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=se.updateQueue,t===null?(t={lastEffect:null,stores:null},se.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function V0(e,t,a,r){t.value=a,t.getSnapshot=r,N0(t)&&z0(e)}function O0(e,t,a){return a(function(){N0(t)&&z0(e)})}function N0(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Vt(e,a)}catch{return!0}}function z0(e){var t=ca(e,1);t!==null&&Bt(t,e,1,-1)}function sx(e){var t=jt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Wn,lastRenderedState:e},t.queue=e,e=e.dispatch=Hk.bind(null,se,e),[t.memoizedState,e]}function Gn(e,t,a,r){return e={tag:e,create:t,destroy:a,deps:r,next:null},t=se.updateQueue,t===null?(t={lastEffect:null,stores:null},se.updateQueue=t,t.lastEffect=e.next=e):(a=t.lastEffect,a===null?t.lastEffect=e.next=e:(r=a.next,a.next=e,e.next=r,t.lastEffect=e)),e}function U0(){return bt().memoizedState}function Wl(e,t,a,r){var o=jt();se.flags|=e,o.memoizedState=Gn(1|t,a,void 0,r===void 0?null:r)}function Id(e,t,a,r){var o=bt();r=r===void 0?null:r;var i=void 0;if(we!==null){var n=we.memoizedState;if(i=n.destroy,r!==null&&Tp(r,n.deps)){o.memoizedState=Gn(t,a,i,r);return}}se.flags|=e,o.memoizedState=Gn(1|t,a,i,r)}function lx(e,t){return Wl(8390656,8,e,t)}function Dp(e,t){return Id(2048,8,e,t)}function H0(e,t){return Id(4,2,e,t)}function q0(e,t){return Id(4,4,e,t)}function _0(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function j0(e,t,a){return a=a!=null?a.concat([e]):null,Id(4,4,_0.bind(null,t,e),a)}function Rp(){}function W0(e,t){var a=bt();t=t===void 0?null:t;var r=a.memoizedState;return r!==null&&t!==null&&Tp(t,r[1])?r[0]:(a.memoizedState=[e,t],e)}function G0(e,t){var a=bt();t=t===void 0?null:t;var r=a.memoizedState;return r!==null&&t!==null&&Tp(t,r[1])?r[0]:(e=e(),a.memoizedState=[e,t],e)}function $0(e,t,a){return(Vr&21)===0?(e.baseState&&(e.baseState=!1,Qe=!0),e.memoizedState=a):(Vt(a,t)||(a=Zx(),se.lanes|=a,Or|=a,e.baseState=!0),t)}function zk(e,t){var a=G;G=a!==0&&4>a?a:4,e(!0);var r=tf.transition;tf.transition={};try{e(!1),t()}finally{G=a,tf.transition=r}}function K0(){return bt().memoizedState}function Uk(e,t,a){var r=$a(e);if(a={lane:r,action:a,hasEagerState:!1,eagerState:null,next:null},X0(e))Y0(t,a);else if(a=M0(e,t,a,r),a!==null){var o=je();Bt(a,e,r,o),Q0(a,t,r)}}function Hk(e,t,a){var r=$a(e),o={lane:r,action:a,hasEagerState:!1,eagerState:null,next:null};if(X0(e))Y0(t,o);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var n=t.lastRenderedState,s=i(n,a);if(o.hasEagerState=!0,o.eagerState=s,Vt(s,n)){var l=t.interleaved;l===null?(o.next=o,kp(t)):(o.next=l.next,l.next=o),t.interleaved=o;return}}catch{}finally{}a=M0(e,t,o,r),a!==null&&(o=je(),Bt(a,e,r,o),Q0(a,t,r))}}function X0(e){var t=e.alternate;return e===se||t!==null&&t===se}function Y0(e,t){Pn=pd=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function Q0(e,t,a){if((a&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,a|=r,t.lanes=a,dp(e,a)}}var md={readContext:yt,useCallback:Be,useContext:Be,useEffect:Be,useImperativeHandle:Be,useInsertionEffect:Be,useLayoutEffect:Be,useMemo:Be,useReducer:Be,useRef:Be,useState:Be,useDebugValue:Be,useDeferredValue:Be,useTransition:Be,useMutableSource:Be,useSyncExternalStore:Be,useId:Be,unstable_isNewReconciler:!1},qk={readContext:yt,useCallback:function(e,t){return jt().memoizedState=[e,t===void 0?null:t],e},useContext:yt,useEffect:lx,useImperativeHandle:function(e,t,a){return a=a!=null?a.concat([e]):null,Wl(4194308,4,_0.bind(null,t,e),a)},useLayoutEffect:function(e,t){return Wl(4194308,4,e,t)},useInsertionEffect:function(e,t){return Wl(4,2,e,t)},useMemo:function(e,t){var a=jt();return t=t===void 0?null:t,e=e(),a.memoizedState=[e,t],e},useReducer:function(e,t,a){var r=jt();return t=a!==void 0?a(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=Uk.bind(null,se,e),[r.memoizedState,e]},useRef:function(e){var t=jt();return e={current:e},t.memoizedState=e},useState:sx,useDebugValue:Rp,useDeferredValue:function(e){return jt().memoizedState=e},useTransition:function(){var e=sx(!1),t=e[0];return e=zk.bind(null,e[1]),jt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,a){var r=se,o=jt();if(re){if(a===void 0)throw Error(T(407));a=a()}else{if(a=t(),Ae===null)throw Error(T(349));(Vr&30)!==0||B0(r,t,a)}o.memoizedState=a;var i={value:a,getSnapshot:t};return o.queue=i,lx(O0.bind(null,r,i,e),[e]),r.flags|=2048,Gn(9,V0.bind(null,r,i,a,t),void 0,null),a},useId:function(){var e=jt(),t=Ae.identifierPrefix;if(re){var a=sa,r=na;a=(r&~(1<<32-Ft(r)-1)).toString(32)+a,t=":"+t+"R"+a,a=jn++,0<a&&(t+="H"+a.toString(32)),t+=":"}else a=Nk++,t=":"+t+"r"+a.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},_k={readContext:yt,useCallback:W0,useContext:yt,useEffect:Dp,useImperativeHandle:j0,useInsertionEffect:H0,useLayoutEffect:q0,useMemo:G0,useReducer:af,useRef:U0,useState:function(){return af(Wn)},useDebugValue:Rp,useDeferredValue:function(e){var t=bt();return $0(t,we.memoizedState,e)},useTransition:function(){var e=af(Wn)[0],t=bt().memoizedState;return[e,t]},useMutableSource:E0,useSyncExternalStore:F0,useId:K0,unstable_isNewReconciler:!1},jk={readContext:yt,useCallback:W0,useContext:yt,useEffect:Dp,useImperativeHandle:j0,useInsertionEffect:H0,useLayoutEffect:q0,useMemo:G0,useReducer:rf,useRef:U0,useState:function(){return rf(Wn)},useDebugValue:Rp,useDeferredValue:function(e){var t=bt();return we===null?t.memoizedState=e:$0(t,we.memoizedState,e)},useTransition:function(){var e=rf(Wn)[0],t=bt().memoizedState;return[e,t]},useMutableSource:E0,useSyncExternalStore:F0,useId:K0,unstable_isNewReconciler:!1};function Dt(e,t){if(e&&e.defaultProps){t=le({},t),e=e.defaultProps;for(var a in e)t[a]===void 0&&(t[a]=e[a]);return t}return t}function zf(e,t,a,r){t=e.memoizedState,a=a(r,t),a=a==null?t:le({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Pd={isMounted:function(e){return(e=e._reactInternals)?Ur(e)===e:!1},enqueueSetState:function(e,t,a){e=e._reactInternals;var r=je(),o=$a(e),i=la(r,o);i.payload=t,a!=null&&(i.callback=a),t=Wa(e,i,o),t!==null&&(Bt(t,e,o,r),_l(t,e,o))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var r=je(),o=$a(e),i=la(r,o);i.tag=1,i.payload=t,a!=null&&(i.callback=a),t=Wa(e,i,o),t!==null&&(Bt(t,e,o,r),_l(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=je(),r=$a(e),o=la(a,r);o.tag=2,t!=null&&(o.callback=t),t=Wa(e,o,r),t!==null&&(Bt(t,e,r,a),_l(t,e,r))}};function dx(e,t,a,r,o,i,n){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,n):t.prototype&&t.prototype.isPureReactComponent?!Nn(a,r)||!Nn(o,i):!0}function Z0(e,t,a){var r=!1,o=Ya,i=t.contextType;return typeof i=="object"&&i!==null?i=yt(i):(o=Je(t)?Fr:Ne.current,r=t.contextTypes,i=(r=r!=null)?Yo(e,o):Ya),t=new t(a,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Pd,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=i),t}function ux(e,t,a,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,r),t.state!==e&&Pd.enqueueReplaceState(t,t.state,null)}function Uf(e,t,a,r){var o=e.stateNode;o.props=a,o.state=e.memoizedState,o.refs={},Sp(e);var i=t.contextType;typeof i=="object"&&i!==null?o.context=yt(i):(i=Je(t)?Fr:Ne.current,o.context=Yo(e,i)),o.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(zf(e,t,i,a),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&Pd.enqueueReplaceState(o,o.state,null),cd(e,a,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function ei(e,t){try{var a="",r=t;do a+=bL(r),r=r.return;while(r);var o=a}catch(i){o=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:o,digest:null}}function of(e,t,a){return{value:e,source:null,stack:a??null,digest:t??null}}function Hf(e,t){try{console.error(t.value)}catch(a){setTimeout(function(){throw a})}}var Wk=typeof WeakMap=="function"?WeakMap:Map;function J0(e,t,a){a=la(-1,a),a.tag=3,a.payload={element:null};var r=t.value;return a.callback=function(){gd||(gd=!0,Qf=r),Hf(e,t)},a}function ev(e,t,a){a=la(-1,a),a.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=t.value;a.payload=function(){return r(o)},a.callback=function(){Hf(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(a.callback=function(){Hf(e,t),typeof r!="function"&&(Ga===null?Ga=new Set([this]):Ga.add(this));var n=t.stack;this.componentDidCatch(t.value,{componentStack:n!==null?n:""})}),a}function cx(e,t,a){var r=e.pingCache;if(r===null){r=e.pingCache=new Wk;var o=new Set;r.set(t,o)}else o=r.get(t),o===void 0&&(o=new Set,r.set(t,o));o.has(a)||(o.add(a),e=iS.bind(null,e,t,a),t.then(e,e))}function fx(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function px(e,t,a,r,o){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(t=la(-1,1),t.tag=2,Wa(a,t,1))),a.lanes|=1),e):(e.flags|=65536,e.lanes=o,e)}var Gk=pa.ReactCurrentOwner,Qe=!1;function _e(e,t,a,r){t.child=e===null?A0(t,null,a,r):Zo(t,e.child,a,r)}function mx(e,t,a,r,o){a=a.render;var i=t.ref;return $o(t,o),r=Ap(e,t,a,r,i,o),a=Mp(),e!==null&&!Qe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,fa(e,t,o)):(re&&a&&xp(t),t.flags|=1,_e(e,t,r,o),t.child)}function hx(e,t,a,r,o){if(e===null){var i=a.type;return typeof i=="function"&&!Up(i)&&i.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(t.tag=15,t.type=i,tv(e,t,i,r,o)):(e=Xl(a.type,null,r,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,(e.lanes&o)===0){var n=i.memoizedProps;if(a=a.compare,a=a!==null?a:Nn,a(n,r)&&e.ref===t.ref)return fa(e,t,o)}return t.flags|=1,e=Ka(i,r),e.ref=t.ref,e.return=t,t.child=e}function tv(e,t,a,r,o){if(e!==null){var i=e.memoizedProps;if(Nn(i,r)&&e.ref===t.ref)if(Qe=!1,t.pendingProps=r=i,(e.lanes&o)!==0)(e.flags&131072)!==0&&(Qe=!0);else return t.lanes=e.lanes,fa(e,t,o)}return qf(e,t,a,r,o)}function av(e,t,a){var r=t.pendingProps,o=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},J(qo,ot),ot|=a;else{if((a&1073741824)===0)return e=i!==null?i.baseLanes|a:a,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,J(qo,ot),ot|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:a,J(qo,ot),ot|=r}else i!==null?(r=i.baseLanes|a,t.memoizedState=null):r=a,J(qo,ot),ot|=r;return _e(e,t,o,a),t.child}function rv(e,t){var a=t.ref;(e===null&&a!==null||e!==null&&e.ref!==a)&&(t.flags|=512,t.flags|=2097152)}function qf(e,t,a,r,o){var i=Je(a)?Fr:Ne.current;return i=Yo(t,i),$o(t,o),a=Ap(e,t,a,r,i,o),r=Mp(),e!==null&&!Qe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,fa(e,t,o)):(re&&r&&xp(t),t.flags|=1,_e(e,t,a,o),t.child)}function gx(e,t,a,r,o){if(Je(a)){var i=!0;nd(t)}else i=!1;if($o(t,o),t.stateNode===null)Gl(e,t),Z0(t,a,r),Uf(t,a,r,o),r=!0;else if(e===null){var n=t.stateNode,s=t.memoizedProps;n.props=s;var l=n.context,d=a.contextType;typeof d=="object"&&d!==null?d=yt(d):(d=Je(a)?Fr:Ne.current,d=Yo(t,d));var u=a.getDerivedStateFromProps,p=typeof u=="function"||typeof n.getSnapshotBeforeUpdate=="function";p||typeof n.UNSAFE_componentWillReceiveProps!="function"&&typeof n.componentWillReceiveProps!="function"||(s!==r||l!==d)&&ux(t,n,r,d),Va=!1;var m=t.memoizedState;n.state=m,cd(t,r,n,o),l=t.memoizedState,s!==r||m!==l||Ze.current||Va?(typeof u=="function"&&(zf(t,a,u,r),l=t.memoizedState),(s=Va||dx(t,a,s,r,m,l,d))?(p||typeof n.UNSAFE_componentWillMount!="function"&&typeof n.componentWillMount!="function"||(typeof n.componentWillMount=="function"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount=="function"&&n.UNSAFE_componentWillMount()),typeof n.componentDidMount=="function"&&(t.flags|=4194308)):(typeof n.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),n.props=r,n.state=l,n.context=d,r=s):(typeof n.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{n=t.stateNode,D0(e,t),s=t.memoizedProps,d=t.type===t.elementType?s:Dt(t.type,s),n.props=d,p=t.pendingProps,m=n.context,l=a.contextType,typeof l=="object"&&l!==null?l=yt(l):(l=Je(a)?Fr:Ne.current,l=Yo(t,l));var y=a.getDerivedStateFromProps;(u=typeof y=="function"||typeof n.getSnapshotBeforeUpdate=="function")||typeof n.UNSAFE_componentWillReceiveProps!="function"&&typeof n.componentWillReceiveProps!="function"||(s!==p||m!==l)&&ux(t,n,r,l),Va=!1,m=t.memoizedState,n.state=m,cd(t,r,n,o);var v=t.memoizedState;s!==p||m!==v||Ze.current||Va?(typeof y=="function"&&(zf(t,a,y,r),v=t.memoizedState),(d=Va||dx(t,a,d,r,m,v,l)||!1)?(u||typeof n.UNSAFE_componentWillUpdate!="function"&&typeof n.componentWillUpdate!="function"||(typeof n.componentWillUpdate=="function"&&n.componentWillUpdate(r,v,l),typeof n.UNSAFE_componentWillUpdate=="function"&&n.UNSAFE_componentWillUpdate(r,v,l)),typeof n.componentDidUpdate=="function"&&(t.flags|=4),typeof n.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof n.componentDidUpdate!="function"||s===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof n.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=v),n.props=r,n.state=v,n.context=l,r=d):(typeof n.componentDidUpdate!="function"||s===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof n.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),r=!1)}return _f(e,t,a,r,i,o)}function _f(e,t,a,r,o,i){rv(e,t);var n=(t.flags&128)!==0;if(!r&&!n)return o&&tx(t,a,!1),fa(e,t,i);r=t.stateNode,Gk.current=t;var s=n&&typeof a.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&n?(t.child=Zo(t,e.child,null,i),t.child=Zo(t,null,s,i)):_e(e,t,s,i),t.memoizedState=r.state,o&&tx(t,a,!0),t.child}function ov(e){var t=e.stateNode;t.pendingContext?ex(e,t.pendingContext,t.pendingContext!==t.context):t.context&&ex(e,t.context,!1),Cp(e,t.containerInfo)}function xx(e,t,a,r,o){return Qo(),yp(o),t.flags|=256,_e(e,t,a,r),t.child}var jf={dehydrated:null,treeContext:null,retryLane:0};function Wf(e){return{baseLanes:e,cachePool:null,transitions:null}}function iv(e,t,a){var r=t.pendingProps,o=ne.current,i=!1,n=(t.flags&128)!==0,s;if((s=n)||(s=e!==null&&e.memoizedState===null?!1:(o&2)!==0),s?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),J(ne,o&1),e===null)return Of(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(n=r.children,e=r.fallback,i?(r=t.mode,i=t.child,n={mode:"hidden",children:n},(r&1)===0&&i!==null?(i.childLanes=0,i.pendingProps=n):i=Md(n,r,0,null),e=Er(e,r,a,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=Wf(a),t.memoizedState=jf,e):Ep(t,n));if(o=e.memoizedState,o!==null&&(s=o.dehydrated,s!==null))return $k(e,t,n,r,s,o,a);if(i){i=r.fallback,n=t.mode,o=e.child,s=o.sibling;var l={mode:"hidden",children:r.children};return(n&1)===0&&t.child!==o?(r=t.child,r.childLanes=0,r.pendingProps=l,t.deletions=null):(r=Ka(o,l),r.subtreeFlags=o.subtreeFlags&14680064),s!==null?i=Ka(s,i):(i=Er(i,n,a,null),i.flags|=2),i.return=t,r.return=t,r.sibling=i,t.child=r,r=i,i=t.child,n=e.child.memoizedState,n=n===null?Wf(a):{baseLanes:n.baseLanes|a,cachePool:null,transitions:n.transitions},i.memoizedState=n,i.childLanes=e.childLanes&~a,t.memoizedState=jf,r}return i=e.child,e=i.sibling,r=Ka(i,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=a),r.return=t,r.sibling=null,e!==null&&(a=t.deletions,a===null?(t.deletions=[e],t.flags|=16):a.push(e)),t.child=r,t.memoizedState=null,r}function Ep(e,t){return t=Md({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Ol(e,t,a,r){return r!==null&&yp(r),Zo(t,e.child,null,a),e=Ep(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function $k(e,t,a,r,o,i,n){if(a)return t.flags&256?(t.flags&=-257,r=of(Error(T(422))),Ol(e,t,n,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=r.fallback,o=t.mode,r=Md({mode:"visible",children:r.children},o,0,null),i=Er(i,o,n,null),i.flags|=2,r.return=t,i.return=t,r.sibling=i,t.child=r,(t.mode&1)!==0&&Zo(t,e.child,null,n),t.child.memoizedState=Wf(n),t.memoizedState=jf,i);if((t.mode&1)===0)return Ol(e,t,n,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var s=r.dgst;return r=s,i=Error(T(419)),r=of(i,r,void 0),Ol(e,t,n,r)}if(s=(n&e.childLanes)!==0,Qe||s){if(r=Ae,r!==null){switch(n&-n){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=(o&(r.suspendedLanes|n))!==0?0:o,o!==0&&o!==i.retryLane&&(i.retryLane=o,ca(e,o),Bt(r,e,o,-1))}return zp(),r=of(Error(T(421))),Ol(e,t,n,r)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=nS.bind(null,e),o._reactRetry=t,null):(e=i.treeContext,it=ja(o.nextSibling),nt=t,re=!0,Et=null,e!==null&&(ht[gt++]=na,ht[gt++]=sa,ht[gt++]=Br,na=e.id,sa=e.overflow,Br=t),t=Ep(t,r.children),t.flags|=4096,t)}function vx(e,t,a){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Nf(e.return,t,a)}function nf(e,t,a,r,o){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:o}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=a,i.tailMode=o)}function nv(e,t,a){var r=t.pendingProps,o=r.revealOrder,i=r.tail;if(_e(e,t,r.children,a),r=ne.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&vx(e,a,t);else if(e.tag===19)vx(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(J(ne,r),(t.mode&1)===0)t.memoizedState=null;else switch(o){case"forwards":for(a=t.child,o=null;a!==null;)e=a.alternate,e!==null&&fd(e)===null&&(o=a),a=a.sibling;a=o,a===null?(o=t.child,t.child=null):(o=a.sibling,a.sibling=null),nf(t,!1,o,a,i);break;case"backwards":for(a=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&fd(e)===null){t.child=o;break}e=o.sibling,o.sibling=a,a=o,o=e}nf(t,!0,a,null,i);break;case"together":nf(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Gl(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function fa(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),Or|=t.lanes,(a&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(T(153));if(t.child!==null){for(e=t.child,a=Ka(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Ka(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function Kk(e,t,a){switch(t.tag){case 3:ov(t),Qo();break;case 5:R0(t);break;case 1:Je(t.type)&&nd(t);break;case 4:Cp(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,o=t.memoizedProps.value;J(dd,r._currentValue),r._currentValue=o;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(J(ne,ne.current&1),t.flags|=128,null):(a&t.child.childLanes)!==0?iv(e,t,a):(J(ne,ne.current&1),e=fa(e,t,a),e!==null?e.sibling:null);J(ne,ne.current&1);break;case 19:if(r=(a&t.childLanes)!==0,(e.flags&128)!==0){if(r)return nv(e,t,a);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),J(ne,ne.current),r)break;return null;case 22:case 23:return t.lanes=0,av(e,t,a)}return fa(e,t,a)}var sv,Gf,lv,dv;sv=function(e,t){for(var a=t.child;a!==null;){if(a.tag===5||a.tag===6)e.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===t)break;for(;a.sibling===null;){if(a.return===null||a.return===t)return;a=a.return}a.sibling.return=a.return,a=a.sibling}};Gf=function(){};lv=function(e,t,a,r){var o=e.memoizedProps;if(o!==r){e=t.stateNode,Dr($t.current);var i=null;switch(a){case"input":o=mf(e,o),r=mf(e,r),i=[];break;case"select":o=le({},o,{value:void 0}),r=le({},r,{value:void 0}),i=[];break;case"textarea":o=xf(e,o),r=xf(e,r),i=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=od)}yf(a,r);var n;a=null;for(d in o)if(!r.hasOwnProperty(d)&&o.hasOwnProperty(d)&&o[d]!=null)if(d==="style"){var s=o[d];for(n in s)s.hasOwnProperty(n)&&(a||(a={}),a[n]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(Dn.hasOwnProperty(d)?i||(i=[]):(i=i||[]).push(d,null));for(d in r){var l=r[d];if(s=o?.[d],r.hasOwnProperty(d)&&l!==s&&(l!=null||s!=null))if(d==="style")if(s){for(n in s)!s.hasOwnProperty(n)||l&&l.hasOwnProperty(n)||(a||(a={}),a[n]="");for(n in l)l.hasOwnProperty(n)&&s[n]!==l[n]&&(a||(a={}),a[n]=l[n])}else a||(i||(i=[]),i.push(d,a)),a=l;else d==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,s=s?s.__html:void 0,l!=null&&s!==l&&(i=i||[]).push(d,l)):d==="children"?typeof l!="string"&&typeof l!="number"||(i=i||[]).push(d,""+l):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(Dn.hasOwnProperty(d)?(l!=null&&d==="onScroll"&&te("scroll",e),i||s===l||(i=[])):(i=i||[]).push(d,l))}a&&(i=i||[]).push("style",a);var d=i;(t.updateQueue=d)&&(t.flags|=4)}};dv=function(e,t,a,r){a!==r&&(t.flags|=4)};function hn(e,t){if(!re)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Ve(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,r=0;if(t)for(var o=e.child;o!==null;)a|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)a|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=a,t}function Xk(e,t,a){var r=t.pendingProps;switch(vp(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ve(t),null;case 1:return Je(t.type)&&id(),Ve(t),null;case 3:return r=t.stateNode,Jo(),ae(Ze),ae(Ne),Pp(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Bl(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Et!==null&&(ep(Et),Et=null))),Gf(e,t),Ve(t),null;case 5:Ip(t);var o=Dr(_n.current);if(a=t.type,e!==null&&t.stateNode!=null)lv(e,t,a,r,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(T(166));return Ve(t),null}if(e=Dr($t.current),Bl(t)){r=t.stateNode,a=t.type;var i=t.memoizedProps;switch(r[Wt]=t,r[Hn]=i,e=(t.mode&1)!==0,a){case"dialog":te("cancel",r),te("close",r);break;case"iframe":case"object":case"embed":te("load",r);break;case"video":case"audio":for(o=0;o<wn.length;o++)te(wn[o],r);break;case"source":te("error",r);break;case"img":case"image":case"link":te("error",r),te("load",r);break;case"details":te("toggle",r);break;case"input":Ig(r,i),te("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},te("invalid",r);break;case"textarea":Tg(r,i),te("invalid",r)}yf(a,i),o=null;for(var n in i)if(i.hasOwnProperty(n)){var s=i[n];n==="children"?typeof s=="string"?r.textContent!==s&&(i.suppressHydrationWarning!==!0&&Fl(r.textContent,s,e),o=["children",s]):typeof s=="number"&&r.textContent!==""+s&&(i.suppressHydrationWarning!==!0&&Fl(r.textContent,s,e),o=["children",""+s]):Dn.hasOwnProperty(n)&&s!=null&&n==="onScroll"&&te("scroll",r)}switch(a){case"input":Ll(r),Pg(r,i,!0);break;case"textarea":Ll(r),Ag(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=od)}r=o,t.updateQueue=r,r!==null&&(t.flags|=4)}else{n=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Ox(a)),e==="http://www.w3.org/1999/xhtml"?a==="script"?(e=n.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=n.createElement(a,{is:r.is}):(e=n.createElement(a),a==="select"&&(n=e,r.multiple?n.multiple=!0:r.size&&(n.size=r.size))):e=n.createElementNS(e,a),e[Wt]=t,e[Hn]=r,sv(e,t,!1,!1),t.stateNode=e;e:{switch(n=bf(a,r),a){case"dialog":te("cancel",e),te("close",e),o=r;break;case"iframe":case"object":case"embed":te("load",e),o=r;break;case"video":case"audio":for(o=0;o<wn.length;o++)te(wn[o],e);o=r;break;case"source":te("error",e),o=r;break;case"img":case"image":case"link":te("error",e),te("load",e),o=r;break;case"details":te("toggle",e),o=r;break;case"input":Ig(e,r),o=mf(e,r),te("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=le({},r,{value:void 0}),te("invalid",e);break;case"textarea":Tg(e,r),o=xf(e,r),te("invalid",e);break;default:o=r}yf(a,o),s=o;for(i in s)if(s.hasOwnProperty(i)){var l=s[i];i==="style"?Ux(e,l):i==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Nx(e,l)):i==="children"?typeof l=="string"?(a!=="textarea"||l!=="")&&Rn(e,l):typeof l=="number"&&Rn(e,""+l):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Dn.hasOwnProperty(i)?l!=null&&i==="onScroll"&&te("scroll",e):l!=null&&rp(e,i,l,n))}switch(a){case"input":Ll(e),Pg(e,r,!1);break;case"textarea":Ll(e),Ag(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Xa(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?_o(e,!!r.multiple,i,!1):r.defaultValue!=null&&_o(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=od)}switch(a){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Ve(t),null;case 6:if(e&&t.stateNode!=null)dv(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(T(166));if(a=Dr(_n.current),Dr($t.current),Bl(t)){if(r=t.stateNode,a=t.memoizedProps,r[Wt]=t,(i=r.nodeValue!==a)&&(e=nt,e!==null))switch(e.tag){case 3:Fl(r.nodeValue,a,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Fl(r.nodeValue,a,(e.mode&1)!==0)}i&&(t.flags|=4)}else r=(a.nodeType===9?a:a.ownerDocument).createTextNode(r),r[Wt]=t,t.stateNode=r}return Ve(t),null;case 13:if(ae(ne),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(re&&it!==null&&(t.mode&1)!==0&&(t.flags&128)===0)P0(),Qo(),t.flags|=98560,i=!1;else if(i=Bl(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(T(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(T(317));i[Wt]=t}else Qo(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ve(t),i=!1}else Et!==null&&(ep(Et),Et=null),i=!0;if(!i)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=a,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(ne.current&1)!==0?Le===0&&(Le=3):zp())),t.updateQueue!==null&&(t.flags|=4),Ve(t),null);case 4:return Jo(),Gf(e,t),e===null&&zn(t.stateNode.containerInfo),Ve(t),null;case 10:return Lp(t.type._context),Ve(t),null;case 17:return Je(t.type)&&id(),Ve(t),null;case 19:if(ae(ne),i=t.memoizedState,i===null)return Ve(t),null;if(r=(t.flags&128)!==0,n=i.rendering,n===null)if(r)hn(i,!1);else{if(Le!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(n=fd(e),n!==null){for(t.flags|=128,hn(i,!1),r=n.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=a,a=t.child;a!==null;)i=a,e=r,i.flags&=14680066,n=i.alternate,n===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=n.childLanes,i.lanes=n.lanes,i.child=n.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=n.memoizedProps,i.memoizedState=n.memoizedState,i.updateQueue=n.updateQueue,i.type=n.type,e=n.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),a=a.sibling;return J(ne,ne.current&1|2),t.child}e=e.sibling}i.tail!==null&&ge()>ti&&(t.flags|=128,r=!0,hn(i,!1),t.lanes=4194304)}else{if(!r)if(e=fd(n),e!==null){if(t.flags|=128,r=!0,a=e.updateQueue,a!==null&&(t.updateQueue=a,t.flags|=4),hn(i,!0),i.tail===null&&i.tailMode==="hidden"&&!n.alternate&&!re)return Ve(t),null}else 2*ge()-i.renderingStartTime>ti&&a!==1073741824&&(t.flags|=128,r=!0,hn(i,!1),t.lanes=4194304);i.isBackwards?(n.sibling=t.child,t.child=n):(a=i.last,a!==null?a.sibling=n:t.child=n,i.last=n)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=ge(),t.sibling=null,a=ne.current,J(ne,r?a&1|2:a&1),t):(Ve(t),null);case 22:case 23:return Np(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(ot&1073741824)!==0&&(Ve(t),t.subtreeFlags&6&&(t.flags|=8192)):Ve(t),null;case 24:return null;case 25:return null}throw Error(T(156,t.tag))}function Yk(e,t){switch(vp(t),t.tag){case 1:return Je(t.type)&&id(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Jo(),ae(Ze),ae(Ne),Pp(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Ip(t),null;case 13:if(ae(ne),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(T(340));Qo()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ae(ne),null;case 4:return Jo(),null;case 10:return Lp(t.type._context),null;case 22:case 23:return Np(),null;case 24:return null;default:return null}}var Nl=!1,Oe=!1,Qk=typeof WeakSet=="function"?WeakSet:Set,F=null;function Ho(e,t){var a=e.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(r){pe(e,t,r)}else a.current=null}function $f(e,t,a){try{a()}catch(r){pe(e,t,r)}}var yx=!1;function Zk(e,t){if(Mf=td,e=m0(),gp(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var o=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{a.nodeType,i.nodeType}catch{a=null;break e}var n=0,s=-1,l=-1,d=0,u=0,p=e,m=null;t:for(;;){for(var y;p!==a||o!==0&&p.nodeType!==3||(s=n+o),p!==i||r!==0&&p.nodeType!==3||(l=n+r),p.nodeType===3&&(n+=p.nodeValue.length),(y=p.firstChild)!==null;)m=p,p=y;for(;;){if(p===e)break t;if(m===a&&++d===o&&(s=n),m===i&&++u===r&&(l=n),(y=p.nextSibling)!==null)break;p=m,m=p.parentNode}p=y}a=s===-1||l===-1?null:{start:s,end:l}}else a=null}a=a||{start:0,end:0}}else a=null;for(Df={focusedElem:e,selectionRange:a},td=!1,F=t;F!==null;)if(t=F,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,F=e;else for(;F!==null;){t=F;try{var v=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var w=v.memoizedProps,k=v.memoizedState,h=t.stateNode,g=h.getSnapshotBeforeUpdate(t.elementType===t.type?w:Dt(t.type,w),k);h.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var x=t.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(T(163))}}catch(b){pe(t,t.return,b)}if(e=t.sibling,e!==null){e.return=t.return,F=e;break}F=t.return}return v=yx,yx=!1,v}function Tn(e,t,a){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var i=o.destroy;o.destroy=void 0,i!==void 0&&$f(t,a,i)}o=o.next}while(o!==r)}}function Td(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var a=t=t.next;do{if((a.tag&e)===e){var r=a.create;a.destroy=r()}a=a.next}while(a!==t)}}function Kf(e){var t=e.ref;if(t!==null){var a=e.stateNode;switch(e.tag){case 5:e=a;break;default:e=a}typeof t=="function"?t(e):t.current=e}}function uv(e){var t=e.alternate;t!==null&&(e.alternate=null,uv(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Wt],delete t[Hn],delete t[Ff],delete t[Fk],delete t[Bk])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function cv(e){return e.tag===5||e.tag===3||e.tag===4}function bx(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||cv(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Xf(e,t,a){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?a.nodeType===8?a.parentNode.insertBefore(e,t):a.insertBefore(e,t):(a.nodeType===8?(t=a.parentNode,t.insertBefore(e,a)):(t=a,t.appendChild(e)),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=od));else if(r!==4&&(e=e.child,e!==null))for(Xf(e,t,a),e=e.sibling;e!==null;)Xf(e,t,a),e=e.sibling}function Yf(e,t,a){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Yf(e,t,a),e=e.sibling;e!==null;)Yf(e,t,a),e=e.sibling}var De=null,Rt=!1;function Fa(e,t,a){for(a=a.child;a!==null;)fv(e,t,a),a=a.sibling}function fv(e,t,a){if(Gt&&typeof Gt.onCommitFiberUnmount=="function")try{Gt.onCommitFiberUnmount(bd,a)}catch{}switch(a.tag){case 5:Oe||Ho(a,t);case 6:var r=De,o=Rt;De=null,Fa(e,t,a),De=r,Rt=o,De!==null&&(Rt?(e=De,a=a.stateNode,e.nodeType===8?e.parentNode.removeChild(a):e.removeChild(a)):De.removeChild(a.stateNode));break;case 18:De!==null&&(Rt?(e=De,a=a.stateNode,e.nodeType===8?Zc(e.parentNode,a):e.nodeType===1&&Zc(e,a),Vn(e)):Zc(De,a.stateNode));break;case 4:r=De,o=Rt,De=a.stateNode.containerInfo,Rt=!0,Fa(e,t,a),De=r,Rt=o;break;case 0:case 11:case 14:case 15:if(!Oe&&(r=a.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var i=o,n=i.destroy;i=i.tag,n!==void 0&&((i&2)!==0||(i&4)!==0)&&$f(a,t,n),o=o.next}while(o!==r)}Fa(e,t,a);break;case 1:if(!Oe&&(Ho(a,t),r=a.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=a.memoizedProps,r.state=a.memoizedState,r.componentWillUnmount()}catch(s){pe(a,t,s)}Fa(e,t,a);break;case 21:Fa(e,t,a);break;case 22:a.mode&1?(Oe=(r=Oe)||a.memoizedState!==null,Fa(e,t,a),Oe=r):Fa(e,t,a);break;default:Fa(e,t,a)}}function wx(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var a=e.stateNode;a===null&&(a=e.stateNode=new Qk),t.forEach(function(r){var o=sS.bind(null,e,r);a.has(r)||(a.add(r),r.then(o,o))})}}function Mt(e,t){var a=t.deletions;if(a!==null)for(var r=0;r<a.length;r++){var o=a[r];try{var i=e,n=t,s=n;e:for(;s!==null;){switch(s.tag){case 5:De=s.stateNode,Rt=!1;break e;case 3:De=s.stateNode.containerInfo,Rt=!0;break e;case 4:De=s.stateNode.containerInfo,Rt=!0;break e}s=s.return}if(De===null)throw Error(T(160));fv(i,n,o),De=null,Rt=!1;var l=o.alternate;l!==null&&(l.return=null),o.return=null}catch(d){pe(o,t,d)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)pv(t,e),t=t.sibling}function pv(e,t){var a=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Mt(t,e),_t(e),r&4){try{Tn(3,e,e.return),Td(3,e)}catch(w){pe(e,e.return,w)}try{Tn(5,e,e.return)}catch(w){pe(e,e.return,w)}}break;case 1:Mt(t,e),_t(e),r&512&&a!==null&&Ho(a,a.return);break;case 5:if(Mt(t,e),_t(e),r&512&&a!==null&&Ho(a,a.return),e.flags&32){var o=e.stateNode;try{Rn(o,"")}catch(w){pe(e,e.return,w)}}if(r&4&&(o=e.stateNode,o!=null)){var i=e.memoizedProps,n=a!==null?a.memoizedProps:i,s=e.type,l=e.updateQueue;if(e.updateQueue=null,l!==null)try{s==="input"&&i.type==="radio"&&i.name!=null&&Bx(o,i),bf(s,n);var d=bf(s,i);for(n=0;n<l.length;n+=2){var u=l[n],p=l[n+1];u==="style"?Ux(o,p):u==="dangerouslySetInnerHTML"?Nx(o,p):u==="children"?Rn(o,p):rp(o,u,p,d)}switch(s){case"input":hf(o,i);break;case"textarea":Vx(o,i);break;case"select":var m=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!i.multiple;var y=i.value;y!=null?_o(o,!!i.multiple,y,!1):m!==!!i.multiple&&(i.defaultValue!=null?_o(o,!!i.multiple,i.defaultValue,!0):_o(o,!!i.multiple,i.multiple?[]:"",!1))}o[Hn]=i}catch(w){pe(e,e.return,w)}}break;case 6:if(Mt(t,e),_t(e),r&4){if(e.stateNode===null)throw Error(T(162));o=e.stateNode,i=e.memoizedProps;try{o.nodeValue=i}catch(w){pe(e,e.return,w)}}break;case 3:if(Mt(t,e),_t(e),r&4&&a!==null&&a.memoizedState.isDehydrated)try{Vn(t.containerInfo)}catch(w){pe(e,e.return,w)}break;case 4:Mt(t,e),_t(e);break;case 13:Mt(t,e),_t(e),o=e.child,o.flags&8192&&(i=o.memoizedState!==null,o.stateNode.isHidden=i,!i||o.alternate!==null&&o.alternate.memoizedState!==null||(Vp=ge())),r&4&&wx(e);break;case 22:if(u=a!==null&&a.memoizedState!==null,e.mode&1?(Oe=(d=Oe)||u,Mt(t,e),Oe=d):Mt(t,e),_t(e),r&8192){if(d=e.memoizedState!==null,(e.stateNode.isHidden=d)&&!u&&(e.mode&1)!==0)for(F=e,u=e.child;u!==null;){for(p=F=u;F!==null;){switch(m=F,y=m.child,m.tag){case 0:case 11:case 14:case 15:Tn(4,m,m.return);break;case 1:Ho(m,m.return);var v=m.stateNode;if(typeof v.componentWillUnmount=="function"){r=m,a=m.return;try{t=r,v.props=t.memoizedProps,v.state=t.memoizedState,v.componentWillUnmount()}catch(w){pe(r,a,w)}}break;case 5:Ho(m,m.return);break;case 22:if(m.memoizedState!==null){kx(p);continue}}y!==null?(y.return=m,F=y):kx(p)}u=u.sibling}e:for(u=null,p=e;;){if(p.tag===5){if(u===null){u=p;try{o=p.stateNode,d?(i=o.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(s=p.stateNode,l=p.memoizedProps.style,n=l!=null&&l.hasOwnProperty("display")?l.display:null,s.style.display=zx("display",n))}catch(w){pe(e,e.return,w)}}}else if(p.tag===6){if(u===null)try{p.stateNode.nodeValue=d?"":p.memoizedProps}catch(w){pe(e,e.return,w)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===e)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===e)break e;for(;p.sibling===null;){if(p.return===null||p.return===e)break e;u===p&&(u=null),p=p.return}u===p&&(u=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:Mt(t,e),_t(e),r&4&&wx(e);break;case 21:break;default:Mt(t,e),_t(e)}}function _t(e){var t=e.flags;if(t&2){try{e:{for(var a=e.return;a!==null;){if(cv(a)){var r=a;break e}a=a.return}throw Error(T(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(Rn(o,""),r.flags&=-33);var i=bx(e);Yf(e,i,o);break;case 3:case 4:var n=r.stateNode.containerInfo,s=bx(e);Xf(e,s,n);break;default:throw Error(T(161))}}catch(l){pe(e,e.return,l)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Jk(e,t,a){F=e,mv(e,t,a)}function mv(e,t,a){for(var r=(e.mode&1)!==0;F!==null;){var o=F,i=o.child;if(o.tag===22&&r){var n=o.memoizedState!==null||Nl;if(!n){var s=o.alternate,l=s!==null&&s.memoizedState!==null||Oe;s=Nl;var d=Oe;if(Nl=n,(Oe=l)&&!d)for(F=o;F!==null;)n=F,l=n.child,n.tag===22&&n.memoizedState!==null?Sx(o):l!==null?(l.return=n,F=l):Sx(o);for(;i!==null;)F=i,mv(i,t,a),i=i.sibling;F=o,Nl=s,Oe=d}Lx(e,t,a)}else(o.subtreeFlags&8772)!==0&&i!==null?(i.return=o,F=i):Lx(e,t,a)}}function Lx(e){for(;F!==null;){var t=F;if((t.flags&8772)!==0){var a=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Oe||Td(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Oe)if(a===null)r.componentDidMount();else{var o=t.elementType===t.type?a.memoizedProps:Dt(t.type,a.memoizedProps);r.componentDidUpdate(o,a.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&nx(t,i,r);break;case 3:var n=t.updateQueue;if(n!==null){if(a=null,t.child!==null)switch(t.child.tag){case 5:a=t.child.stateNode;break;case 1:a=t.child.stateNode}nx(t,n,a)}break;case 5:var s=t.stateNode;if(a===null&&t.flags&4){a=s;var l=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&a.focus();break;case"img":l.src&&(a.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var d=t.alternate;if(d!==null){var u=d.memoizedState;if(u!==null){var p=u.dehydrated;p!==null&&Vn(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(T(163))}Oe||t.flags&512&&Kf(t)}catch(m){pe(t,t.return,m)}}if(t===e){F=null;break}if(a=t.sibling,a!==null){a.return=t.return,F=a;break}F=t.return}}function kx(e){for(;F!==null;){var t=F;if(t===e){F=null;break}var a=t.sibling;if(a!==null){a.return=t.return,F=a;break}F=t.return}}function Sx(e){for(;F!==null;){var t=F;try{switch(t.tag){case 0:case 11:case 15:var a=t.return;try{Td(4,t)}catch(l){pe(t,a,l)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var o=t.return;try{r.componentDidMount()}catch(l){pe(t,o,l)}}var i=t.return;try{Kf(t)}catch(l){pe(t,i,l)}break;case 5:var n=t.return;try{Kf(t)}catch(l){pe(t,n,l)}}}catch(l){pe(t,t.return,l)}if(t===e){F=null;break}var s=t.sibling;if(s!==null){s.return=t.return,F=s;break}F=t.return}}var eS=Math.ceil,hd=pa.ReactCurrentDispatcher,Fp=pa.ReactCurrentOwner,vt=pa.ReactCurrentBatchConfig,W=0,Ae=null,ve=null,Re=0,ot=0,qo=Za(0),Le=0,$n=null,Or=0,Ad=0,Bp=0,An=null,Ye=null,Vp=0,ti=1/0,oa=null,gd=!1,Qf=null,Ga=null,zl=!1,Ua=null,xd=0,Mn=0,Zf=null,$l=-1,Kl=0;function je(){return(W&6)!==0?ge():$l!==-1?$l:$l=ge()}function $a(e){return(e.mode&1)===0?1:(W&2)!==0&&Re!==0?Re&-Re:Ok.transition!==null?(Kl===0&&(Kl=Zx()),Kl):(e=G,e!==0||(e=window.event,e=e===void 0?16:i0(e.type)),e)}function Bt(e,t,a,r){if(50<Mn)throw Mn=0,Zf=null,Error(T(185));Kn(e,a,r),((W&2)===0||e!==Ae)&&(e===Ae&&((W&2)===0&&(Ad|=a),Le===4&&Na(e,Re)),et(e,r),a===1&&W===0&&(t.mode&1)===0&&(ti=ge()+500,Cd&&Ja()))}function et(e,t){var a=e.callbackNode;zL(e,t);var r=ed(e,e===Ae?Re:0);if(r===0)a!==null&&Rg(a),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(a!=null&&Rg(a),t===1)e.tag===0?Vk(Cx.bind(null,e)):S0(Cx.bind(null,e)),Rk(function(){(W&6)===0&&Ja()}),a=null;else{switch(Jx(r)){case 1:a=lp;break;case 4:a=Yx;break;case 16:a=Jl;break;case 536870912:a=Qx;break;default:a=Jl}a=Lv(a,hv.bind(null,e))}e.callbackPriority=t,e.callbackNode=a}}function hv(e,t){if($l=-1,Kl=0,(W&6)!==0)throw Error(T(327));var a=e.callbackNode;if(Ko()&&e.callbackNode!==a)return null;var r=ed(e,e===Ae?Re:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=vd(e,r);else{t=r;var o=W;W|=2;var i=xv();(Ae!==e||Re!==t)&&(oa=null,ti=ge()+500,Rr(e,t));do try{rS();break}catch(s){gv(e,s)}while(!0);wp(),hd.current=i,W=o,ve!==null?t=0:(Ae=null,Re=0,t=Le)}if(t!==0){if(t===2&&(o=Cf(e),o!==0&&(r=o,t=Jf(e,o))),t===1)throw a=$n,Rr(e,0),Na(e,r),et(e,ge()),a;if(t===6)Na(e,r);else{if(o=e.current.alternate,(r&30)===0&&!tS(o)&&(t=vd(e,r),t===2&&(i=Cf(e),i!==0&&(r=i,t=Jf(e,i))),t===1))throw a=$n,Rr(e,0),Na(e,r),et(e,ge()),a;switch(e.finishedWork=o,e.finishedLanes=r,t){case 0:case 1:throw Error(T(345));case 2:Tr(e,Ye,oa);break;case 3:if(Na(e,r),(r&130023424)===r&&(t=Vp+500-ge(),10<t)){if(ed(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){je(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=Ef(Tr.bind(null,e,Ye,oa),t);break}Tr(e,Ye,oa);break;case 4:if(Na(e,r),(r&4194240)===r)break;for(t=e.eventTimes,o=-1;0<r;){var n=31-Ft(r);i=1<<n,n=t[n],n>o&&(o=n),r&=~i}if(r=o,r=ge()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*eS(r/1960))-r,10<r){e.timeoutHandle=Ef(Tr.bind(null,e,Ye,oa),r);break}Tr(e,Ye,oa);break;case 5:Tr(e,Ye,oa);break;default:throw Error(T(329))}}}return et(e,ge()),e.callbackNode===a?hv.bind(null,e):null}function Jf(e,t){var a=An;return e.current.memoizedState.isDehydrated&&(Rr(e,t).flags|=256),e=vd(e,t),e!==2&&(t=Ye,Ye=a,t!==null&&ep(t)),e}function ep(e){Ye===null?Ye=e:Ye.push.apply(Ye,e)}function tS(e){for(var t=e;;){if(t.flags&16384){var a=t.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var r=0;r<a.length;r++){var o=a[r],i=o.getSnapshot;o=o.value;try{if(!Vt(i(),o))return!1}catch{return!1}}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Na(e,t){for(t&=~Bp,t&=~Ad,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var a=31-Ft(t),r=1<<a;e[a]=-1,t&=~r}}function Cx(e){if((W&6)!==0)throw Error(T(327));Ko();var t=ed(e,0);if((t&1)===0)return et(e,ge()),null;var a=vd(e,t);if(e.tag!==0&&a===2){var r=Cf(e);r!==0&&(t=r,a=Jf(e,r))}if(a===1)throw a=$n,Rr(e,0),Na(e,t),et(e,ge()),a;if(a===6)throw Error(T(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Tr(e,Ye,oa),et(e,ge()),null}function Op(e,t){var a=W;W|=1;try{return e(t)}finally{W=a,W===0&&(ti=ge()+500,Cd&&Ja())}}function Nr(e){Ua!==null&&Ua.tag===0&&(W&6)===0&&Ko();var t=W;W|=1;var a=vt.transition,r=G;try{if(vt.transition=null,G=1,e)return e()}finally{G=r,vt.transition=a,W=t,(W&6)===0&&Ja()}}function Np(){ot=qo.current,ae(qo)}function Rr(e,t){e.finishedWork=null,e.finishedLanes=0;var a=e.timeoutHandle;if(a!==-1&&(e.timeoutHandle=-1,Dk(a)),ve!==null)for(a=ve.return;a!==null;){var r=a;switch(vp(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&id();break;case 3:Jo(),ae(Ze),ae(Ne),Pp();break;case 5:Ip(r);break;case 4:Jo();break;case 13:ae(ne);break;case 19:ae(ne);break;case 10:Lp(r.type._context);break;case 22:case 23:Np()}a=a.return}if(Ae=e,ve=e=Ka(e.current,null),Re=ot=t,Le=0,$n=null,Bp=Ad=Or=0,Ye=An=null,Mr!==null){for(t=0;t<Mr.length;t++)if(a=Mr[t],r=a.interleaved,r!==null){a.interleaved=null;var o=r.next,i=a.pending;if(i!==null){var n=i.next;i.next=o,r.next=n}a.pending=r}Mr=null}return e}function gv(e,t){do{var a=ve;try{if(wp(),jl.current=md,pd){for(var r=se.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}pd=!1}if(Vr=0,Te=we=se=null,Pn=!1,jn=0,Fp.current=null,a===null||a.return===null){Le=1,$n=t,ve=null;break}e:{var i=e,n=a.return,s=a,l=t;if(t=Re,s.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var d=l,u=s,p=u.tag;if((u.mode&1)===0&&(p===0||p===11||p===15)){var m=u.alternate;m?(u.updateQueue=m.updateQueue,u.memoizedState=m.memoizedState,u.lanes=m.lanes):(u.updateQueue=null,u.memoizedState=null)}var y=fx(n);if(y!==null){y.flags&=-257,px(y,n,s,i,t),y.mode&1&&cx(i,d,t),t=y,l=d;var v=t.updateQueue;if(v===null){var w=new Set;w.add(l),t.updateQueue=w}else v.add(l);break e}else{if((t&1)===0){cx(i,d,t),zp();break e}l=Error(T(426))}}else if(re&&s.mode&1){var k=fx(n);if(k!==null){(k.flags&65536)===0&&(k.flags|=256),px(k,n,s,i,t),yp(ei(l,s));break e}}i=l=ei(l,s),Le!==4&&(Le=2),An===null?An=[i]:An.push(i),i=n;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var h=J0(i,l,t);ix(i,h);break e;case 1:s=l;var g=i.type,x=i.stateNode;if((i.flags&128)===0&&(typeof g.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(Ga===null||!Ga.has(x)))){i.flags|=65536,t&=-t,i.lanes|=t;var b=ev(i,s,t);ix(i,b);break e}}i=i.return}while(i!==null)}yv(a)}catch(S){t=S,ve===a&&a!==null&&(ve=a=a.return);continue}break}while(!0)}function xv(){var e=hd.current;return hd.current=md,e===null?md:e}function zp(){(Le===0||Le===3||Le===2)&&(Le=4),Ae===null||(Or&268435455)===0&&(Ad&268435455)===0||Na(Ae,Re)}function vd(e,t){var a=W;W|=2;var r=xv();(Ae!==e||Re!==t)&&(oa=null,Rr(e,t));do try{aS();break}catch(o){gv(e,o)}while(!0);if(wp(),W=a,hd.current=r,ve!==null)throw Error(T(261));return Ae=null,Re=0,Le}function aS(){for(;ve!==null;)vv(ve)}function rS(){for(;ve!==null&&!ML();)vv(ve)}function vv(e){var t=wv(e.alternate,e,ot);e.memoizedProps=e.pendingProps,t===null?yv(e):ve=t,Fp.current=null}function yv(e){var t=e;do{var a=t.alternate;if(e=t.return,(t.flags&32768)===0){if(a=Xk(a,t,ot),a!==null){ve=a;return}}else{if(a=Yk(a,t),a!==null){a.flags&=32767,ve=a;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Le=6,ve=null;return}}if(t=t.sibling,t!==null){ve=t;return}ve=t=e}while(t!==null);Le===0&&(Le=5)}function Tr(e,t,a){var r=G,o=vt.transition;try{vt.transition=null,G=1,oS(e,t,a,r)}finally{vt.transition=o,G=r}return null}function oS(e,t,a,r){do Ko();while(Ua!==null);if((W&6)!==0)throw Error(T(327));a=e.finishedWork;var o=e.finishedLanes;if(a===null)return null;if(e.finishedWork=null,e.finishedLanes=0,a===e.current)throw Error(T(177));e.callbackNode=null,e.callbackPriority=0;var i=a.lanes|a.childLanes;if(UL(e,i),e===Ae&&(ve=Ae=null,Re=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||zl||(zl=!0,Lv(Jl,function(){return Ko(),null})),i=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||i){i=vt.transition,vt.transition=null;var n=G;G=1;var s=W;W|=4,Fp.current=null,Zk(e,a),pv(a,e),Ik(Df),td=!!Mf,Df=Mf=null,e.current=a,Jk(a,e,o),DL(),W=s,G=n,vt.transition=i}else e.current=a;if(zl&&(zl=!1,Ua=e,xd=o),i=e.pendingLanes,i===0&&(Ga=null),FL(a.stateNode,r),et(e,ge()),t!==null)for(r=e.onRecoverableError,a=0;a<t.length;a++)o=t[a],r(o.value,{componentStack:o.stack,digest:o.digest});if(gd)throw gd=!1,e=Qf,Qf=null,e;return(xd&1)!==0&&e.tag!==0&&Ko(),i=e.pendingLanes,(i&1)!==0?e===Zf?Mn++:(Mn=0,Zf=e):Mn=0,Ja(),null}function Ko(){if(Ua!==null){var e=Jx(xd),t=vt.transition,a=G;try{if(vt.transition=null,G=16>e?16:e,Ua===null)var r=!1;else{if(e=Ua,Ua=null,xd=0,(W&6)!==0)throw Error(T(331));var o=W;for(W|=4,F=e.current;F!==null;){var i=F,n=i.child;if((F.flags&16)!==0){var s=i.deletions;if(s!==null){for(var l=0;l<s.length;l++){var d=s[l];for(F=d;F!==null;){var u=F;switch(u.tag){case 0:case 11:case 15:Tn(8,u,i)}var p=u.child;if(p!==null)p.return=u,F=p;else for(;F!==null;){u=F;var m=u.sibling,y=u.return;if(uv(u),u===d){F=null;break}if(m!==null){m.return=y,F=m;break}F=y}}}var v=i.alternate;if(v!==null){var w=v.child;if(w!==null){v.child=null;do{var k=w.sibling;w.sibling=null,w=k}while(w!==null)}}F=i}}if((i.subtreeFlags&2064)!==0&&n!==null)n.return=i,F=n;else e:for(;F!==null;){if(i=F,(i.flags&2048)!==0)switch(i.tag){case 0:case 11:case 15:Tn(9,i,i.return)}var h=i.sibling;if(h!==null){h.return=i.return,F=h;break e}F=i.return}}var g=e.current;for(F=g;F!==null;){n=F;var x=n.child;if((n.subtreeFlags&2064)!==0&&x!==null)x.return=n,F=x;else e:for(n=g;F!==null;){if(s=F,(s.flags&2048)!==0)try{switch(s.tag){case 0:case 11:case 15:Td(9,s)}}catch(S){pe(s,s.return,S)}if(s===n){F=null;break e}var b=s.sibling;if(b!==null){b.return=s.return,F=b;break e}F=s.return}}if(W=o,Ja(),Gt&&typeof Gt.onPostCommitFiberRoot=="function")try{Gt.onPostCommitFiberRoot(bd,e)}catch{}r=!0}return r}finally{G=a,vt.transition=t}}return!1}function Ix(e,t,a){t=ei(a,t),t=J0(e,t,1),e=Wa(e,t,1),t=je(),e!==null&&(Kn(e,1,t),et(e,t))}function pe(e,t,a){if(e.tag===3)Ix(e,e,a);else for(;t!==null;){if(t.tag===3){Ix(t,e,a);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ga===null||!Ga.has(r))){e=ei(a,e),e=ev(t,e,1),t=Wa(t,e,1),e=je(),t!==null&&(Kn(t,1,e),et(t,e));break}}t=t.return}}function iS(e,t,a){var r=e.pingCache;r!==null&&r.delete(t),t=je(),e.pingedLanes|=e.suspendedLanes&a,Ae===e&&(Re&a)===a&&(Le===4||Le===3&&(Re&130023424)===Re&&500>ge()-Vp?Rr(e,0):Bp|=a),et(e,t)}function bv(e,t){t===0&&((e.mode&1)===0?t=1:(t=Cl,Cl<<=1,(Cl&130023424)===0&&(Cl=4194304)));var a=je();e=ca(e,t),e!==null&&(Kn(e,t,a),et(e,a))}function nS(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),bv(e,a)}function sS(e,t){var a=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(a=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(T(314))}r!==null&&r.delete(t),bv(e,a)}var wv;wv=function(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps||Ze.current)Qe=!0;else{if((e.lanes&a)===0&&(t.flags&128)===0)return Qe=!1,Kk(e,t,a);Qe=(e.flags&131072)!==0}else Qe=!1,re&&(t.flags&1048576)!==0&&C0(t,ld,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Gl(e,t),e=t.pendingProps;var o=Yo(t,Ne.current);$o(t,a),o=Ap(null,t,r,e,o,a);var i=Mp();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Je(r)?(i=!0,nd(t)):i=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,Sp(t),o.updater=Pd,t.stateNode=o,o._reactInternals=t,Uf(t,r,e,a),t=_f(null,t,r,!0,i,a)):(t.tag=0,re&&i&&xp(t),_e(null,t,o,a),t=t.child),t;case 16:r=t.elementType;e:{switch(Gl(e,t),e=t.pendingProps,o=r._init,r=o(r._payload),t.type=r,o=t.tag=dS(r),e=Dt(r,e),o){case 0:t=qf(null,t,r,e,a);break e;case 1:t=gx(null,t,r,e,a);break e;case 11:t=mx(null,t,r,e,a);break e;case 14:t=hx(null,t,r,Dt(r.type,e),a);break e}throw Error(T(306,r,""))}return t;case 0:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Dt(r,o),qf(e,t,r,o,a);case 1:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Dt(r,o),gx(e,t,r,o,a);case 3:e:{if(ov(t),e===null)throw Error(T(387));r=t.pendingProps,i=t.memoizedState,o=i.element,D0(e,t),cd(t,r,null,a);var n=t.memoizedState;if(r=n.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:n.cache,pendingSuspenseBoundaries:n.pendingSuspenseBoundaries,transitions:n.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){o=ei(Error(T(423)),t),t=xx(e,t,r,a,o);break e}else if(r!==o){o=ei(Error(T(424)),t),t=xx(e,t,r,a,o);break e}else for(it=ja(t.stateNode.containerInfo.firstChild),nt=t,re=!0,Et=null,a=A0(t,null,r,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Qo(),r===o){t=fa(e,t,a);break e}_e(e,t,r,a)}t=t.child}return t;case 5:return R0(t),e===null&&Of(t),r=t.type,o=t.pendingProps,i=e!==null?e.memoizedProps:null,n=o.children,Rf(r,o)?n=null:i!==null&&Rf(r,i)&&(t.flags|=32),rv(e,t),_e(e,t,n,a),t.child;case 6:return e===null&&Of(t),null;case 13:return iv(e,t,a);case 4:return Cp(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Zo(t,null,r,a):_e(e,t,r,a),t.child;case 11:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Dt(r,o),mx(e,t,r,o,a);case 7:return _e(e,t,t.pendingProps,a),t.child;case 8:return _e(e,t,t.pendingProps.children,a),t.child;case 12:return _e(e,t,t.pendingProps.children,a),t.child;case 10:e:{if(r=t.type._context,o=t.pendingProps,i=t.memoizedProps,n=o.value,J(dd,r._currentValue),r._currentValue=n,i!==null)if(Vt(i.value,n)){if(i.children===o.children&&!Ze.current){t=fa(e,t,a);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var s=i.dependencies;if(s!==null){n=i.child;for(var l=s.firstContext;l!==null;){if(l.context===r){if(i.tag===1){l=la(-1,a&-a),l.tag=2;var d=i.updateQueue;if(d!==null){d=d.shared;var u=d.pending;u===null?l.next=l:(l.next=u.next,u.next=l),d.pending=l}}i.lanes|=a,l=i.alternate,l!==null&&(l.lanes|=a),Nf(i.return,a,t),s.lanes|=a;break}l=l.next}}else if(i.tag===10)n=i.type===t.type?null:i.child;else if(i.tag===18){if(n=i.return,n===null)throw Error(T(341));n.lanes|=a,s=n.alternate,s!==null&&(s.lanes|=a),Nf(n,a,t),n=i.sibling}else n=i.child;if(n!==null)n.return=i;else for(n=i;n!==null;){if(n===t){n=null;break}if(i=n.sibling,i!==null){i.return=n.return,n=i;break}n=n.return}i=n}_e(e,t,o.children,a),t=t.child}return t;case 9:return o=t.type,r=t.pendingProps.children,$o(t,a),o=yt(o),r=r(o),t.flags|=1,_e(e,t,r,a),t.child;case 14:return r=t.type,o=Dt(r,t.pendingProps),o=Dt(r.type,o),hx(e,t,r,o,a);case 15:return tv(e,t,t.type,t.pendingProps,a);case 17:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Dt(r,o),Gl(e,t),t.tag=1,Je(r)?(e=!0,nd(t)):e=!1,$o(t,a),Z0(t,r,o),Uf(t,r,o,a),_f(null,t,r,!0,e,a);case 19:return nv(e,t,a);case 22:return av(e,t,a)}throw Error(T(156,t.tag))};function Lv(e,t){return Xx(e,t)}function lS(e,t,a,r){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function xt(e,t,a,r){return new lS(e,t,a,r)}function Up(e){return e=e.prototype,!(!e||!e.isReactComponent)}function dS(e){if(typeof e=="function")return Up(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ip)return 11;if(e===np)return 14}return 2}function Ka(e,t){var a=e.alternate;return a===null?(a=xt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&14680064,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a}function Xl(e,t,a,r,o,i){var n=2;if(r=e,typeof e=="function")Up(e)&&(n=1);else if(typeof e=="string")n=5;else e:switch(e){case Ro:return Er(a.children,o,i,t);case op:n=8,o|=8;break;case uf:return e=xt(12,a,t,o|2),e.elementType=uf,e.lanes=i,e;case cf:return e=xt(13,a,t,o),e.elementType=cf,e.lanes=i,e;case ff:return e=xt(19,a,t,o),e.elementType=ff,e.lanes=i,e;case Rx:return Md(a,o,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Mx:n=10;break e;case Dx:n=9;break e;case ip:n=11;break e;case np:n=14;break e;case Ba:n=16,r=null;break e}throw Error(T(130,e==null?e:typeof e,""))}return t=xt(n,a,t,o),t.elementType=e,t.type=r,t.lanes=i,t}function Er(e,t,a,r){return e=xt(7,e,r,t),e.lanes=a,e}function Md(e,t,a,r){return e=xt(22,e,r,t),e.elementType=Rx,e.lanes=a,e.stateNode={isHidden:!1},e}function sf(e,t,a){return e=xt(6,e,null,t),e.lanes=a,e}function lf(e,t,a){return t=xt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function uS(e,t,a,r,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=jc(0),this.expirationTimes=jc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=jc(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function Hp(e,t,a,r,o,i,n,s,l){return e=new uS(e,t,a,s,l),t===1?(t=1,i===!0&&(t|=8)):t=0,i=xt(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Sp(i),e}function cS(e,t,a){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Do,key:r==null?null:""+r,children:e,containerInfo:t,implementation:a}}function kv(e){if(!e)return Ya;e=e._reactInternals;e:{if(Ur(e)!==e||e.tag!==1)throw Error(T(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Je(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(T(171))}if(e.tag===1){var a=e.type;if(Je(a))return k0(e,a,t)}return t}function Sv(e,t,a,r,o,i,n,s,l){return e=Hp(a,r,!0,e,o,i,n,s,l),e.context=kv(null),a=e.current,r=je(),o=$a(a),i=la(r,o),i.callback=t??null,Wa(a,i,o),e.current.lanes=o,Kn(e,o,r),et(e,r),e}function Dd(e,t,a,r){var o=t.current,i=je(),n=$a(o);return a=kv(a),t.context===null?t.context=a:t.pendingContext=a,t=la(i,n),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Wa(o,t,n),e!==null&&(Bt(e,o,n,i),_l(e,o,n)),n}function yd(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Px(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function qp(e,t){Px(e,t),(e=e.alternate)&&Px(e,t)}function fS(){return null}var Cv=typeof reportError=="function"?reportError:function(e){console.error(e)};function _p(e){this._internalRoot=e}Rd.prototype.render=_p.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(T(409));Dd(e,t,null,null)};Rd.prototype.unmount=_p.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Nr(function(){Dd(null,e,null,null)}),t[ua]=null}};function Rd(e){this._internalRoot=e}Rd.prototype.unstable_scheduleHydration=function(e){if(e){var t=a0();e={blockedOn:null,target:e,priority:t};for(var a=0;a<Oa.length&&t!==0&&t<Oa[a].priority;a++);Oa.splice(a,0,e),a===0&&o0(e)}};function jp(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ed(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Tx(){}function pS(e,t,a,r,o){if(o){if(typeof r=="function"){var i=r;r=function(){var d=yd(n);i.call(d)}}var n=Sv(t,r,e,0,null,!1,!1,"",Tx);return e._reactRootContainer=n,e[ua]=n.current,zn(e.nodeType===8?e.parentNode:e),Nr(),n}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var s=r;r=function(){var d=yd(l);s.call(d)}}var l=Hp(e,0,!1,null,null,!1,!1,"",Tx);return e._reactRootContainer=l,e[ua]=l.current,zn(e.nodeType===8?e.parentNode:e),Nr(function(){Dd(t,l,a,r)}),l}function Fd(e,t,a,r,o){var i=a._reactRootContainer;if(i){var n=i;if(typeof o=="function"){var s=o;o=function(){var l=yd(n);s.call(l)}}Dd(t,n,e,o)}else n=pS(a,t,e,o,r);return yd(n)}e0=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var a=bn(t.pendingLanes);a!==0&&(dp(t,a|1),et(t,ge()),(W&6)===0&&(ti=ge()+500,Ja()))}break;case 13:Nr(function(){var r=ca(e,1);if(r!==null){var o=je();Bt(r,e,1,o)}}),qp(e,1)}};up=function(e){if(e.tag===13){var t=ca(e,134217728);if(t!==null){var a=je();Bt(t,e,134217728,a)}qp(e,134217728)}};t0=function(e){if(e.tag===13){var t=$a(e),a=ca(e,t);if(a!==null){var r=je();Bt(a,e,t,r)}qp(e,t)}};a0=function(){return G};r0=function(e,t){var a=G;try{return G=e,t()}finally{G=a}};Lf=function(e,t,a){switch(t){case"input":if(hf(e,a),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<a.length;t++){var r=a[t];if(r!==e&&r.form===e.form){var o=Sd(r);if(!o)throw Error(T(90));Fx(r),hf(r,o)}}}break;case"textarea":Vx(e,a);break;case"select":t=a.value,t!=null&&_o(e,!!a.multiple,t,!1)}};_x=Op;jx=Nr;var mS={usingClientEntryPoint:!1,Events:[Yn,Vo,Sd,Hx,qx,Op]},gn={findFiberByHostInstance:Ar,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},hS={bundleType:gn.bundleType,version:gn.version,rendererPackageName:gn.rendererPackageName,rendererConfig:gn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:pa.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=$x(e),e===null?null:e.stateNode},findFiberByHostInstance:gn.findFiberByHostInstance||fS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(xn=__REACT_DEVTOOLS_GLOBAL_HOOK__,!xn.isDisabled&&xn.supportsFiber))try{bd=xn.inject(hS),Gt=xn}catch{}var xn;dt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=mS;dt.createPortal=function(e,t){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!jp(t))throw Error(T(200));return cS(e,t,null,a)};dt.createRoot=function(e,t){if(!jp(e))throw Error(T(299));var a=!1,r="",o=Cv;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=Hp(e,1,!1,null,null,a,!1,r,o),e[ua]=t.current,zn(e.nodeType===8?e.parentNode:e),new _p(t)};dt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(T(188)):(e=Object.keys(e).join(","),Error(T(268,e)));return e=$x(t),e=e===null?null:e.stateNode,e};dt.flushSync=function(e){return Nr(e)};dt.hydrate=function(e,t,a){if(!Ed(t))throw Error(T(200));return Fd(null,e,t,!0,a)};dt.hydrateRoot=function(e,t,a){if(!jp(e))throw Error(T(405));var r=a!=null&&a.hydratedSources||null,o=!1,i="",n=Cv;if(a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onRecoverableError!==void 0&&(n=a.onRecoverableError)),t=Sv(t,null,e,1,a??null,o,!1,i,n),e[ua]=t.current,zn(e),r)for(e=0;e<r.length;e++)a=r[e],o=a._getVersion,o=o(a._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[a,o]:t.mutableSourceEagerHydrationData.push(a,o);return new Rd(t)};dt.render=function(e,t,a){if(!Ed(t))throw Error(T(200));return Fd(null,e,t,!1,a)};dt.unmountComponentAtNode=function(e){if(!Ed(e))throw Error(T(40));return e._reactRootContainer?(Nr(function(){Fd(null,null,e,!1,function(){e._reactRootContainer=null,e[ua]=null})}),!0):!1};dt.unstable_batchedUpdates=Op;dt.unstable_renderSubtreeIntoContainer=function(e,t,a,r){if(!Ed(a))throw Error(T(200));if(e==null||e._reactInternals===void 0)throw Error(T(38));return Fd(e,t,a,!1,r)};dt.version="18.3.1-next-f1338f8080-20240426"});var Av=ra((QI,Tv)=>{"use strict";function Pv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Pv)}catch(e){console.error(e)}}Pv(),Tv.exports=Iv()});var Dv=ra(Wp=>{"use strict";var Mv=Av();Wp.createRoot=Mv.createRoot,Wp.hydrateRoot=Mv.hydrateRoot;var ZI});var Uv=ra(Ud=>{"use strict";var xS=_(),vS=Symbol.for("react.element"),yS=Symbol.for("react.fragment"),bS=Object.prototype.hasOwnProperty,wS=xS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,LS={key:!0,ref:!0,__self:!0,__source:!0};function zv(e,t,a){var r,o={},i=null,n=null;a!==void 0&&(i=""+a),t.key!==void 0&&(i=""+t.key),t.ref!==void 0&&(n=t.ref);for(r in t)bS.call(t,r)&&!LS.hasOwnProperty(r)&&(o[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)o[r]===void 0&&(o[r]=t[r]);return{$$typeof:vS,type:e,key:i,ref:n,props:o,_owner:wS.current}}Ud.Fragment=yS;Ud.jsx=zv;Ud.jsxs=zv});var ze=ra((vA,Hv)=>{"use strict";Hv.exports=Uv()});var Rw=O(Dv(),1);var Bd=class{constructor(t){this.port=t;this.ws=null;this.listeners=new Set;this.stateListeners=new Set;this.queue=[];this.reconnectDelay=500;this.closedByUser=!1}get state(){return this.ws?this.ws.readyState===WebSocket.OPEN?"open":this.ws.readyState===WebSocket.CONNECTING?"connecting":"closed":"closed"}connect(){this.closedByUser=!1,this.open()}open(){if(this.ws&&(this.ws.readyState===WebSocket.OPEN||this.ws.readyState===WebSocket.CONNECTING))return;this.emitState("connecting");let t=new WebSocket(`ws://127.0.0.1:${this.port}/ws`);this.ws=t,t.onopen=()=>{this.reconnectDelay=500,this.emitState("open");for(let a of this.queue.splice(0))t.send(JSON.stringify(a))},t.onmessage=a=>{let r;try{r=JSON.parse(a.data)}catch{return}for(let o of this.listeners)o(r)},t.onclose=()=>{this.emitState("closed"),this.closedByUser||(setTimeout(()=>this.open(),this.reconnectDelay),this.reconnectDelay=Math.min(this.reconnectDelay*2,1e4))},t.onerror=()=>t.close()}send(t){this.ws?.readyState===WebSocket.OPEN?this.ws.send(JSON.stringify(t)):this.queue.push(t)}onMessage(t){return this.listeners.add(t),()=>this.listeners.delete(t)}onStateChange(t){return this.stateListeners.add(t),()=>this.stateListeners.delete(t)}close(){this.closedByUser=!0,this.ws?.close()}emitState(t){for(let a of this.stateListeners)a(t)}};var A=O(_(),1);var Od=O(_());var Rv=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Vd=(...e)=>e.filter((t,a,r)=>!!t&&r.indexOf(t)===a).join(" ");var Zn=O(_());var Ev={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};var Fv=(0,Zn.forwardRef)(({color:e="currentColor",size:t=24,strokeWidth:a=2,absoluteStrokeWidth:r,className:o="",children:i,iconNode:n,...s},l)=>(0,Zn.createElement)("svg",{ref:l,...Ev,width:t,height:t,stroke:e,strokeWidth:r?Number(a)*24/Number(t):a,className:Vd("lucide",o),...s},[...n.map(([d,u])=>(0,Zn.createElement)(d,u)),...Array.isArray(i)?i:[i]]));var E=(e,t)=>{let a=(0,Od.forwardRef)(({className:r,...o},i)=>(0,Od.createElement)(Fv,{ref:i,iconNode:t,className:Vd(`lucide-${Rv(e)}`,r),...o}));return a.displayName=`${e}`,a};var Jn=E("Ban",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m4.9 4.9 14.2 14.2",key:"1m5liu"}]]);var er=E("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);var oi=E("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);var tr=E("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);var ma=E("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);var ha=E("CircleCheckBig",[["path",{d:"M22 11.08V12a10 10 0 1 1-5.93-9.14",key:"g774vq"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]]);var ii=E("Command",[["path",{d:"M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3",key:"11bfej"}]]);var Hr=E("Compass",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polygon",{points:"16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76",key:"m9r19z"}]]);var qr=E("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);var es=E("GitCompareArrows",[["circle",{cx:"5",cy:"6",r:"3",key:"1qnov2"}],["path",{d:"M12 6h5a2 2 0 0 1 2 2v7",key:"1yj91y"}],["path",{d:"m15 9-3-3 3-3",key:"1lwv8l"}],["circle",{cx:"19",cy:"18",r:"3",key:"1qljk2"}],["path",{d:"M12 18H7a2 2 0 0 1-2-2V9",key:"16sdep"}],["path",{d:"m9 15 3 3-3 3",key:"1m3kbl"}]]);var ts=E("History",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]]);var as=E("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);var ni=E("LayoutGrid",[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]]);var ga=E("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);var rs=E("MessageSquareText",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}],["path",{d:"M13 8H7",key:"14i4kc"}],["path",{d:"M17 12H7",key:"16if0g"}]]);var Kt=E("MessageSquare",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}]]);var _r=E("Monitor",[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]]);var xa=E("MousePointer2",[["path",{d:"m4 4 7.07 17 2.51-7.39L21 11.07z",key:"1vqm48"}]]);var si=E("Palette",[["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor",key:"1okk4w"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor",key:"f64h9f"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor",key:"fotxhn"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor",key:"qy21gx"}],["path",{d:"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z",key:"12rzf8"}]]);var ar=E("PanelsTopLeft",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M9 21V9",key:"1oto5p"}]]);var jr=E("Pencil",[["path",{d:"M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z",key:"5qss01"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]);var Wr=E("Redo2",[["path",{d:"m15 14 5-5-5-5",key:"12vg1m"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5v0A5.5 5.5 0 0 0 9.5 20H13",key:"19mnr4"}]]);var os=E("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);var li=E("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);var di=E("Send",[["path",{d:"m22 2-7 20-4-9-9-4Z",key:"1q3vgg"}],["path",{d:"M22 2 11 13",key:"nzbqef"}]]);var is=E("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);var ns=E("Smartphone",[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]]);var ss=E("Star",[["polygon",{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2",key:"8f66p6"}]]);var ls=E("Tablet",[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",ry:"2",key:"76otgf"}],["line",{x1:"12",x2:"12.01",y1:"18",y2:"18",key:"1dp563"}]]);var ui=E("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);var rr=E("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);var Gr=E("Undo2",[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5v0a5.5 5.5 0 0 1-5.5 5.5H11",key:"llx8ln"}]]);var Xt=E("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);var or=E("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]);var Gp=[{name:"Radix UI",category:"primitive",tier:1,url:"https://www.radix-ui.com/",description:"Unstyled, accessible components for building design systems",bestFor:["Dialog","Menu","Select","Popovers","Focus management","Keyboard handling"],dependencies:["@radix-ui/react-*","@radix-ui/primitive"],license:"MIT",icon:"\u2699\uFE0F"},{name:"Base UI",category:"primitive",tier:1,url:"https://base-ui.com/",description:"Unstyled React components and hooks from MUI",bestFor:["Form controls","Accessibility","WAI-ARIA compliance"],dependencies:["@mui/base"],license:"MIT"},{name:"shadcn/ui",category:"component",tier:2,url:"https://ui.shadcn.com/",description:"Copy-paste component collection built on Radix and Tailwind",bestFor:["Application UI","Dashboards","Forms","Tables","Responsive layouts"],dependencies:["react","react-dom","tailwindcss","@radix-ui/*"],license:"MIT",icon:"\u{1F3A8}"},{name:"shadcn Registry",category:"block",tier:2,url:"https://www.shadcnblocks.com/",description:"Large collection of shadcn/ui blocks, components, and templates",bestFor:["Quick component variants","Full-page templates","Dashboard shells"],dependencies:["shadcn/ui"],license:"MIT"},{name:"Blocks.so",category:"block",tier:3,url:"https://blocks.so/",description:"Large shadcn/Radix/Base block catalog for pages and sections",bestFor:["Marketing pages","Dashboard layouts","Feature sections","Form blocks"],dependencies:[],license:"Varies"},{name:"Shadcn Studio",category:"block",tier:3,url:"https://shadcnstudio.com/",description:"Radix/Base blocks, templates, themes, Figma kit",bestFor:["Theme workflows","Figma integration","Builder tools"],dependencies:["shadcn/ui"],license:"MIT"},{name:"Shadcn Space",category:"block",tier:3,url:"https://shadcnspace.com/",description:"Base/Radix blocks, templates, SaaS dashboards, Motion variants",bestFor:["SaaS layouts","Dashboard shells","Animated variants"],dependencies:["shadcn/ui","motion"],license:"MIT"},{name:"Origin UI",category:"block",tier:3,url:"https://github.com/shadcn/originui",description:"Copy-paste React/Tailwind app UI variants",bestFor:["Landing pages","Product pages","Ready-made layouts"],dependencies:["react","tailwindcss"],license:"MIT"},{name:"Tailark",category:"block",tier:3,url:"https://tailark.com/",description:"shadcn marketing blocks, pages, illustrations, product sections",bestFor:["Marketing websites","Product pages","Landing pages"],dependencies:["tailwindcss"],license:"MIT"},{name:"Crafter Elements",category:"block",tier:3,url:"https://crafter.so/",description:"shadcn registry with auth, AI, payments, uploads, and provider blocks",bestFor:["Full-stack providers","Authentication UI","AI integration patterns"],dependencies:["shadcn/ui","next.js"],license:"MIT"},{name:"Kibo UI",category:"block",tier:3,url:"https://www.kibo-ui.com/",description:"Accessible shadcn registry with 1000+ functional patterns",bestFor:["Code blocks","Tables","Dropzones","Complex widgets"],dependencies:["shadcn/ui"],license:"MIT"},{name:"Dashboard Blocks / Efferd",category:"block",tier:3,url:"https://efferd.com/blocks/dashboard",description:"Dense shadcn/Base/Radix analytics dashboard components",bestFor:["Admin dashboards","Analytics","KPI displays","Chart layouts"],dependencies:["shadcn/ui","recharts"],license:"Varies"},{name:"Skiper UI",category:"component",tier:4,url:"https://skiper-ui.com/",description:"Uncommon editable Next.js + Tailwind + Motion components",bestFor:["Distinctive UI","Animated components","Premium feel"],dependencies:["next.js","tailwindcss","motion"],license:"MIT",icon:"\u2728"},{name:"Cult UI",category:"component",tier:4,url:"https://www.cult-ui.com/",description:"Animated shadcn blocks, AI-agent artifacts, animated templates",bestFor:["AI product surfaces","Agent interfaces","Animated blocks"],dependencies:["shadcn/ui","motion","framer-motion"],license:"MIT"},{name:"Chanh Dai Components",category:"component",tier:4,url:"https://chanhdai.com/components/showcase",description:"Pixel-exact Tailwind/shadcn components and design patterns",bestFor:["High-polish UI","Spacing mastery","Component documentation"],dependencies:["tailwindcss","shadcn/ui"],license:"MIT",icon:"\u{1F3AF}"},{name:"Evil Charts",category:"chart",tier:4,url:"https://evilcharts.com/docs",description:"Chart components and dashboard chart treatments",bestFor:["Data visualization","Chart composition","Recharts patterns"],dependencies:["recharts","shadcn/ui"],license:"MIT"},{name:"React Bits",category:"effect",tier:4,url:"https://reactbits.dev/",description:"Animated backgrounds, text effects, docks, particles, creative tools",bestFor:["Text effects","Animated backgrounds","Docks","Particle effects"],dependencies:["react","framer-motion"],license:"MIT"},{name:"Shaders.com",category:"effect",tier:4,url:"https://shaders.com/",description:"Composable WebGPU shader effects and visual materials",bestFor:["Shader effects","Visual materials","WebGPU graphics"],dependencies:["webgpu"],license:"Varies"},{name:"Fancy Components",category:"effect",tier:5,url:"https://www.fancycomponents.dev/",description:"Fun/weird animated React components and microinteractions",bestFor:["Playful interactions","Expressive motion","Decorative effects"],dependencies:["react","framer-motion"],license:"MIT"},{name:"Magic UI",category:"effect",tier:5,url:"https://magicui.design/",description:"Beams, marquees, grids, shimmer, border effects",bestFor:["Beam effects","Animated grids","Border animations"],dependencies:["tailwindcss","motion"],license:"MIT"},{name:"Motion Primitives",category:"effect",tier:5,url:"https://motionprimitives.com/",description:"Open-source React/Tailwind motion components",bestFor:["Microinteractions","Animated primitives","Motion foundations"],dependencies:["motion","tailwindcss"],license:"MIT"},{name:"Kokonut UI",category:"component",tier:5,url:"https://kokonutui.com/",description:"100+ modern React/Next.js components with Motion",bestFor:["Animated shadcn-like components","Polished interactions"],dependencies:["shadcn/ui","motion"],license:"MIT"},{name:"Radix Themes",category:"reference",tier:2,url:"https://www.radix-ui.com/themes",description:"Complete themed Radix components (alternative to shadcn)",bestFor:["Full design system","Themed components","System consistency"],dependencies:["@radix-ui/themes"],license:"MIT"},{name:"ReUI Figma Design System",category:"reference",tier:2,url:"https://www.figma.com/community/file/1649373313065184861/shadcn-ui-design-system-by-reui",description:"shadcn component, token, variant, and state reference in Figma",bestFor:["Design handoff","Component reference","Visual parity audit"],dependencies:["figma"],license:"Varies"},{name:"Astryx Design System",category:"reference",tier:3,url:"https://github.com/facebook/astryx",description:"Agent-ready Meta design system with themes, templates, CLI",bestFor:["Full design system","Agent conventions","Theme infrastructure"],dependencies:["react","stylex"],license:"MIT"},{name:"Cloudflare Kumo",category:"reference",tier:3,url:"https://github.com/cloudflare/kumo",description:"Cloudflare Base UI-backed React library with CLI docs",bestFor:["Base UI alternative","Figma/token workflow","App components"],dependencies:["@mui/base"],license:"Apache 2.0"}];function Bv(e){let a={button:["Radix UI","shadcn/ui","Blocks.so"],input:["Radix UI","shadcn/ui","Blocks.so"],form:["shadcn/ui","Blocks.so","Crafter Elements"],table:["shadcn/ui","Kibo UI","Blocks.so"],dropdown:["Radix UI","shadcn/ui","Blocks.so"],modal:["Radix UI","shadcn/ui","Blocks.so"],card:["shadcn/ui","Blocks.so","Origin UI"],dashboard:["shadcn/ui","Dashboard Blocks / Efferd","Kibo UI"],chart:["Evil Charts","Dashboard Blocks / Efferd","Recharts"],animation:["React Bits","Magic UI","Motion Primitives","Kokonut UI"],slider:["Radix UI","shadcn/ui","Blocks.so"],tabs:["Radix UI","shadcn/ui","Blocks.so"],layout:["Blocks.so","Origin UI","Tailark"],marketing:["Tailark","Blocks.so","Origin UI"],ai_interface:["Cult UI","Crafter Elements","Chanh Dai Components"],datepicker:["shadcn/ui","Radix UI"],pagination:["shadcn/ui","Blocks.so"],breadcrumbs:["Radix UI","shadcn/ui"],tooltip:["Radix UI","shadcn/ui"],popover:["Radix UI","shadcn/ui"]}[e.toLowerCase()]||[];return Gp.filter(r=>a.includes(r.name)).sort((r,o)=>r.tier-o.tier)}var Vv=[{id:"anti-ai-slop",title:"Anti-AI-slop frontend discipline",source:"X \xB7 selected 2026-07-14",url:"https://x.com/i/status/2076877282312954311",kind:"workflow",tags:["taste","constraints","frontend"],use:"Check that generated UI has a specific product thesis instead of default gradients, card grids, and generic copy."},{id:"real-app-verifier",title:"Real-app verifier with PR media",source:"X \xB7 selected 2026-07-14",url:"https://x.com/i/status/2076981516857667664",kind:"workflow",tags:["verification","screenshots","video"],use:"Drive the actual app and attach screenshots or video before approval."},{id:"approval-artifacts",title:"Skill-chain approval artifacts",source:"X \xB7 selected 2026-07-14",url:"https://x.com/i/status/2076734778188193841",kind:"workflow",tags:["agents","approval","evidence"],use:"Make approve, revise, and deny decisions durable and inspectable."},{id:"clean-bento",title:"Clean bento composition",source:"X \xB7 selected 2026-07-14",url:"https://x.com/i/status/2077000735171182990",kind:"interface",tags:["layout","bento","composition"],use:"Evaluate hierarchy, density, alignment, and whether every tile earns its place."},{id:"premium-landing",title:"Premium technical landing-page language",source:"X \xB7 selected 2026-07-14",url:"https://x.com/i/status/2076922010446508291",kind:"interface",tags:["landing-page","premium","brand"],use:"Set the bar for restrained technical branding and product-specific visual character."},{id:"morphing-type",title:"Morphing typography diagrams",source:"X \xB7 selected 2026-07-14",url:"https://x.com/i/status/2077014950346953094",kind:"typography",tags:["type","motion","multilingual"],use:"Guide evolving letterforms and multilingual typography experiments without sacrificing legibility."},{id:"spacing-workflow",title:"Spacing as a dedicated workflow",source:"X \xB7 selected 2026-07-14",url:"https://x.com/i/status/2076795540545642643",kind:"system",tags:["spacing","rhythm","tokens"],use:"Audit spacing independently: internal rhythm, layout rhythm, optical alignment, and stable dimensions."},{id:"dashboard-detail",title:"Dashboard detail and density",source:"X \xB7 selected 2026-07-14",url:"https://x.com/i/status/2076683334441464159",kind:"interface",tags:["dashboard","density","details"],use:"Evaluate dense operational UI, control hierarchy, chart framing, and micro-detail."},{id:"dashboard-live",title:"Interactive dashboard reference",source:"X \xB7 selected 2026-07-14",url:"https://x.com/i/status/2076730325254725911",kind:"interface",tags:["dashboard","interaction","browser-proof"],use:"Compare real interaction behavior, not only a static screenshot."},{id:"responsive-quality",title:"Responsive design quality bar",source:"X \xB7 selected 2026-07-13",url:"https://x.com/i/status/2076931684029653183",kind:"system",tags:["responsive","breakpoints","layout"],use:"Require intentional responsive states and stable behavior between canonical breakpoints."}];var gS={"radix-ui":{name:"Radix UI",url:"https://www.radix-ui.com/",bestFor:["primitives","accessible-behavior","unstyled-components"],categories:["form","ai-native"],framework:"React",license:"MIT",npm:"@radix-ui/*",description:"Headless accessible primitives. Perfect foundation for token-driven design systems.",designSystemFit:"high"},"shadcn-ui":{name:"shadcn/ui",url:"https://ui.shadcn.com/",bestFor:["copy-paste-ownership","tailwind","customizable-components"],categories:["form","blocks","dashboard","ai-native"],framework:"React + Tailwind + Radix",license:"MIT",npm:"shadcn-ui",description:"Copy-paste component library with full control. Token-friendly by design.",designSystemFit:"high"},"base-ui":{name:"Base UI",url:"https://base-ui.com/",bestFor:["mui-alternative","unstyled-components","accessible-behavior"],categories:["form","ai-native"],framework:"React",license:"MIT",npm:"@mui/base",description:"Headless components by MUI team. Strong accessibility.",designSystemFit:"high"},"blocks.so":{name:"Blocks.so",url:"https://blocks.so/",bestFor:["app-sections","dashboard-layouts","quick-composition"],categories:["blocks","dashboard","form"],framework:"React + Tailwind",license:"MIT",description:"Large registry of app blocks and dashboard sections. Inspect before inventing.",designSystemFit:"medium"},"crafter-elements":{name:"Crafter Elements",url:"https://crafter.station/",bestFor:["full-stack-blocks","auth","payments","uploads","nextjs-integration"],categories:["blocks","form","ai-native"],framework:"Next.js + shadcn + Tailwind",license:"MIT",npm:"crafter-elements",description:"Full-stack provider blocks for Next.js. Auth, AI, payments, webhooks.",designSystemFit:"medium"},"origin-ui":{name:"Origin UI",url:"https://github.com/shadcn/originui",bestFor:["shadcn-variants","copy-paste","many-style-options"],categories:["blocks","form"],framework:"React + Tailwind",license:"MIT",description:"Copy-paste React/Tailwind app UI variants and styles.",designSystemFit:"medium"},"magic-ui":{name:"Magic UI",url:"https://magicui.design/",bestFor:["animated-sections","beams","marquees","grids","shimmer"],categories:["animated","effect","motion"],framework:"React + Tailwind",license:"MIT",description:"Animated section components and effects. Structural animations.",designSystemFit:"low"},"tailwind-plus":{name:"Tailwind Plus UI",url:"https://tailwindcss.com/blog/tailwindcss-v4",bestFor:["marketing-blocks","ecommerce","conventional-polish"],categories:["blocks","form"],framework:"Tailwind",license:"MIT",description:"Official Tailwind marketing/app/ecommerce blocks and Catalyst.",designSystemFit:"medium"},chanhdai:{name:"Chanh Dai Components",url:"https://chanhdai.com/components/showcase",bestFor:["pixel-exact-craft","spacing","sharp-execution","showcase-structure"],categories:["form","blocks"],framework:"React + Tailwind",license:"MIT",description:"Pixel-exact Tailwind/shadcn components. Study implementation detail and density.",designSystemFit:"high"},"skiper-ui":{name:"Skiper UI",url:"https://skiper-ui.com/",bestFor:["uncommon-components","specific-ui","nextjs-motion"],categories:["animated","form","blocks"],framework:"Next.js + Tailwind + Motion",license:"MIT",description:"Uncommon editable shadcn/Next.js components with motion.",designSystemFit:"medium"},"cult-ui":{name:"Cult UI",url:"https://www.cult-ui.com/",bestFor:["ai-artifacts","animated-blocks","templates","agent-patterns"],categories:["animated","blocks","ai-native","motion"],framework:"React + Tailwind",license:"MIT",description:"Animated shadcn blocks and AI-agent artifact templates.",designSystemFit:"high"},evilcharts:{name:"Evil Charts",url:"https://evilcharts.com/docs",bestFor:["chart-composition","dashboard-charts","recharts"],categories:["chart","dashboard"],framework:"React + Recharts",license:"MIT",npm:"evilcharts",description:"Chart components and dashboard chart treatments for shadcn/Recharts.",designSystemFit:"low"},"react-bits":{name:"React Bits",url:"https://reactbits.dev/",bestFor:["animated-effects","text-effects","particles","docks","magnet-cursors"],categories:["animated","effect","motion"],framework:"React",license:"MIT",npm:"react-bits",description:"Animated backgrounds, text effects, docks, particles. Expressive React effects.",designSystemFit:"low"},"fancy-components":{name:"Fancy Components",url:"https://www.fancycomponents.dev/",bestFor:["playful-interactions","fun-microinteractions","animated-details"],categories:["animated","effect","motion"],framework:"React",license:"MIT",description:"Fun and weird animated React components and microinteractions.",designSystemFit:"low"},"motion-primitives":{name:"Motion Primitives",url:"https://github.com/ibelick/motion-primitives",bestFor:["animated-primitives","react-motion","editables","microinteractions"],categories:["animated","motion"],framework:"React + Motion",license:"MIT",npm:"motion-primitives",description:"Open-source React/Tailwind motion components built with Motion.",designSystemFit:"medium"},"framer-motion":{name:"Framer Motion",url:"https://www.framer.com/motion/",bestFor:["animation","gestures","choreography"],categories:["motion"],framework:"React",license:"MIT",npm:"framer-motion",description:"Production animation library for React.",designSystemFit:"low"},gsap:{name:"GSAP",url:"https://gsap.com/",bestFor:["complex-animation","timeline","scrolltrigger","performance"],categories:["motion","animated"],framework:"Any",license:"Standard/Business",npm:"gsap",description:"Professional animation library. Scroll triggers, timelines, performance.",designSystemFit:"low"},"anime.js":{name:"Anime.js",url:"https://animejs.com/",bestFor:["lightweight-animation","simple-motion","browser-animation"],categories:["motion","animated"],framework:"Any",license:"MIT",npm:"animejs",description:"Lightweight JavaScript animation library.",designSystemFit:"low"},"shaders.com":{name:"Shaders.com",url:"https://shaders.com/",bestFor:["webgpu-shaders","visual-effects","shader-components"],categories:["shader","effect"],framework:"React/WebGPU",license:"Various",description:"Composable WebGPU shader effects and agent-native shader search.",designSystemFit:"low"},"paper-shaders":{name:"Paper Shaders",url:"https://www.paperplanes.world/",bestFor:["shader-effects","paper-material","visual-effects"],categories:["shader","effect"],framework:"WebGL/WebGPU",license:"MIT",description:"Paper-inspired shader effects and material simulations.",designSystemFit:"low"}},uA={foundation:["radix-ui","base-ui","shadcn-ui"],blocks:["blocks.so","crafter-elements","origin-ui","tailwind-plus","chanhdai","cult-ui"],animated:["magic-ui","skiper-ui","cult-ui","react-bits","fancy-components"],motion:["motion-primitives","framer-motion","gsap","anime.js"],data:["evilcharts"],effects:["react-bits","shaders.com","paper-shaders"],"ai-native":["cult-ui","crafter-elements","shadcn-ui"],craft:["chanhdai","skiper-ui","cult-ui"]};function Ov(e){let t=e.toLowerCase(),a=[];for(let[r,o]of Object.entries(gS))(o.bestFor.some(i=>i.includes(t))||o.name.toLowerCase().includes(t)||o.description.toLowerCase().includes(t))&&a.push(o);return a.sort((r,o)=>o.designSystemFit.localeCompare(r.designSystemFit))}function $r(e,t){return e.getPropertyValue(t.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`))}var Nd=class{constructor(t){this.designSystem=t}auditElement(t,a){let r=window.getComputedStyle(t),o=[],i=[];o.push(...this.checkColors(t,r,i)),o.push(...this.checkSpacing(t,r,i)),o.push(...this.checkRadius(t,r,i)),o.push(...this.checkTypography(t,r,i)),o.push(...this.checkMotion(t,r,i)),o.push(...this.checkShadows(t,r,i));let n=this.suggestComponents(t,o),s=Math.max(0,100-o.filter(l=>l.severity==="error").length*20-o.filter(l=>l.severity==="warning").length*5);return{selector:a,tag:t.tagName.toLowerCase(),computedStyles:this.serializeStyles(r),appliedTokens:i,violations:o,score:s,suggestions:n}}checkColors(t,a,r){let o=[],i=["color","backgroundColor","borderColor"];for(let n of i){let s=$r(a,n);if(!s||s==="transparent"||s==="rgba(0, 0, 0, 0)")continue;let l=this.findMatchingToken(s,"color");l?r.push(l):this.designSystem.enforceRules.banHardcodedColors&&this.isHardcodedColor(s)&&o.push({type:"color",severity:"error",message:`Hardcoded color detected: ${s}. Use design system token instead.`,suggestion:"Map to a semantic color token like color.text.primary or color.surface.page"})}return o}checkSpacing(t,a,r){let o=[],i=["margin","padding","gap","rowGap","columnGap"];for(let n of i){let s=$r(a,n);if(!s)continue;let l=this.findMatchingToken(s,"space");if(l)r.push(l);else if(this.designSystem.enforceRules.banArbitrarySpacing&&!this.isTokenValue(s)){let d=[...s.matchAll(/(-?\d+(?:\.\d+)?)px/g)].map(u=>Math.abs(Number(u[1]))).filter(u=>u>0);for(let u of[...new Set(d)]){let p=this.findNearestSpacingToken(u);if(!p||p.value===`${u}px`){p&&r.push(p.name);continue}o.push({type:"spacing",severity:"warning",message:`Arbitrary ${n}: ${u}px. Use a design system spacing token.`,suggestion:`Use ${p.name} (${p.value})`})}}}return o}checkRadius(t,a,r){let o=[],i=$r(a,"borderRadius");if(!i)return o;let n=this.findMatchingToken(i,"radius");return n?r.push(n):this.isNumericValue(i)&&parseInt(i)>12&&t.className.includes("card")&&o.push({type:"radius",severity:"info",message:`Large border radius (${i}) on card. Cards typically use radius.8 or smaller.`,suggestion:"Consider radius.8 (8px) for operational surfaces, or radius.16 (16px) for consumer surfaces"}),o}checkTypography(t,a,r){let o=[],i=$r(a,"fontSize"),n=$r(a,"fontFamily");return i&&this.findMatchingToken(i,"typography")&&r.push(`typography.size.${i}`),i&&i.includes("vw")&&o.push({type:"color",severity:"error",message:`Viewport-scaled font size: ${i}. Use stable type scales instead.`,suggestion:"Use design system typography tokens for consistent sizing"}),o}checkMotion(t,a,r){let o=[],i=$r(a,"transition");return i==="all"&&o.push({type:"motion",severity:"warning",message:"transition: all detected. Animate transform and opacity instead.",suggestion:"Use transition: transform 300ms ease, opacity 300ms ease"}),!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&i&&i!=="none"&&r.push("motion.applied"),o}checkShadows(t,a,r){let o=[],i=$r(a,"boxShadow");if(i&&i!=="none"){let n=this.findMatchingToken(i,"shadow");n?r.push(n):this.designSystem.enforceRules.banRandomZIndex&&o.push({type:"color",severity:"warning",message:`Non-token shadow: ${i}. Use design system shadow tokens.`,suggestion:"Use a semantic shadow token like shadow.sm or shadow.lg"})}return o}suggestComponents(t,a){let r=t.tagName.toLowerCase(),o=t.className,i=[],s={button:["button","styled button","interactive"],input:["form input","text field"],select:["dropdown","select component"],table:["data table","table component"],nav:["navigation","menu"],form:["form layout","form builder"],div:a.some(l=>l.type==="motion")?["animated component","microinteraction"]:[]}[r]||[];for(let l of s){let d=Ov(l);for(let u of d.slice(0,2))i.push({library:(u.npm,u.name),componentName:r,reason:`${l} - use ${u.name} for token-aware implementation`,relevantTokens:this.extractRelevantTokens(a),previewUrl:u.url})}return i}evaluateViewport(){let t=Array.from(document.querySelectorAll("[class], button, input, select, textarea, form")).filter(d=>{if(!(d instanceof HTMLElement)||d===document.documentElement||d===document.body||d.closest("[data-design-ide]"))return!1;let u=d.getBoundingClientRect();return u.width>0&&u.height>0&&u.bottom>=0&&u.top<=window.innerHeight}).slice(0,300),a=[],r=[],o=0;t.forEach((d,u)=>{if(d instanceof HTMLElement){let p=this.auditElement(d,`element-${u}`);a.push(p),r.push(...p.violations),o+=p.score}});let i=Math.round(o/Math.max(1,a.length)),n=Math.round(a.filter(d=>d.appliedTokens.length>0).length/Math.max(1,a.length)*100),s=this.generateInsights(r,a),l=this.analyzeColorPalette();return{health:i,tokenCoverage:n,violations:r.slice(0,20),insights:s,recommendations:a.flatMap(d=>d.suggestions).slice(0,5),palette:l}}analyzeColorPalette(){let t=[];return document.querySelectorAll("*").forEach(r=>{if(r instanceof HTMLElement&&r!==document.documentElement&&r!==document.body&&!r.closest("[data-design-ide]")){let o=window.getComputedStyle(r).color,i=window.getComputedStyle(r).backgroundColor;o&&o!=="rgb(0, 0, 0)"&&t.push(o),i&&i!=="transparent"&&t.push(i)}}),{primary:[...new Set(t)].slice(0,3),semantic:this.extractSemanticColors(),missingTokens:this.findMissingTokens()}}extractSemanticColors(){return Object.values(this.designSystem.tokens).filter(t=>t.category==="color"&&t.tier==="semantic").map(t=>t.value)}findMissingTokens(){let t=new Set;return Object.keys(this.designSystem.tokens).filter(r=>!t.has(r)).slice(0,5)}generateInsights(t,a){let r=[],o=t.filter(s=>s.severity==="error").length,i=t.filter(s=>s.severity==="warning").length;o>0&&r.push(`${o} design system violations (errors). Audit color, spacing, and motion properties.`),i>0&&r.push(`${i} potential improvements. Consider using more semantic tokens.`);let n=Math.round(a.reduce((s,l)=>s+l.score,0)/a.length);return n<50?r.push("Design health is low. Focus on establishing a token-first workflow."):n>80&&r.push("Strong design system compliance. Keep enforcing token usage."),r}findMatchingToken(t,a){for(let[r,o]of Object.entries(this.designSystem.tokens))if(o.category===a&&o.value===t)return r;return null}isHardcodedColor(t){return/^(rgb|#|hsl)/.test(t)}isTokenValue(t){return/^var\(--/.test(t)||/^(space|color|radius)\./.test(t)}isNumericValue(t){return/^\d+px?$/.test(t)}findNearestSpacingToken(t){let a=Object.entries(this.designSystem.tokens).filter(([,o])=>o.category==="space").map(([o,i])=>({name:o,value:i.value,px:Number.parseFloat(i.value)})).filter(o=>Number.isFinite(o.px));if(a.length===0)return null;let r=a.reduce((o,i)=>Math.abs(i.px-t)<Math.abs(o.px-t)?i:o);return{name:r.name,value:r.value}}extractRelevantTokens(t){let a=new Set(t.map(r=>r.type));return Array.from(a).slice(0,3)}serializeStyles(t){let a={};for(let r=0;r<t.length;r++){let o=t[r];a[o]=t.getPropertyValue(o)}return a}};var ke={bg:"#f8f6f3",surface:"#f2ede8",surface_raised:"#ebe5df",surface_hover:"#e5ddd5",border:"#d9cfc5",border_strong:"#cec2b6",text:"#2a2520",text_secondary:"#6b6258",text_tertiary:"#9c8f82",accent:"#7b5a4e",accent_hover:"#8f6a5c",accent_active:"#6a4a3f",accent_muted:"rgba(123, 90, 78, 0.08)",ok:"#6b8e6f",warn:"#c89a60",error:"#c85a54",info:"#5a7fb8",toolbar_bg:"#1a1815",toolbar_border:"#3a3530"},Nv=`
:root {
  --dide-cream-bg: ${ke.bg};
  --dide-cream-surface: ${ke.surface};
  --dide-cream-surface-raised: ${ke.surface_raised};
  --dide-cream-surface-hover: ${ke.surface_hover};
  --dide-cream-border: ${ke.border};
  --dide-cream-border-strong: ${ke.border_strong};
  --dide-cream-text: ${ke.text};
  --dide-cream-text-secondary: ${ke.text_secondary};
  --dide-cream-text-tertiary: ${ke.text_tertiary};
  --dide-cream-accent: ${ke.accent};
  --dide-cream-accent-hover: ${ke.accent_hover};
  --dide-cream-accent-active: ${ke.accent_active};
  --dide-cream-accent-muted: ${ke.accent_muted};
  --dide-cream-ok: ${ke.ok};
  --dide-cream-warn: ${ke.warn};
  --dide-cream-error: ${ke.error};
  --dide-cream-info: ${ke.info};
  --dide-cream-toolbar-bg: ${ke.toolbar_bg};
  --dide-cream-toolbar-border: ${ke.toolbar_border};

  --dide-font: "InterVariable", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --dide-mono: ui-monospace, "SF Mono", SFMono-Regular, Menlo, monospace;

  --dide-radius: 8px;
  --dide-radius-sm: 4px;
  --dide-radius-lg: 12px;
  --dide-radius-pill: 24px;

  --dide-space-1: 4px;
  --dide-space-2: 8px;
  --dide-space-3: 12px;
  --dide-space-4: 16px;
  --dide-space-6: 24px;
  --dide-space-8: 32px;

  --dide-duration-fast: 100ms;
  --dide-duration: 160ms;
  --dide-duration-slow: 240ms;
  --dide-ease: cubic-bezier(0.32, 0.72, 0, 1);
  --dide-ease-out: cubic-bezier(0, 0, 0.2, 1);

  --dide-shadow-sm: 0 1px 2px rgba(42, 37, 32, 0.04);
  --dide-shadow: 0 2px 8px rgba(42, 37, 32, 0.08);
  --dide-shadow-lg: 0 8px 24px rgba(42, 37, 32, 0.12);
}

html.dide-docked {
  margin-right: 420px !important;
  transition: margin-right var(--dide-duration-slow) var(--dide-ease);
}

/* Root frame */
.dide-rail {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: 420px;
  z-index: 2147483644;
  background: var(--dide-cream-bg);
  border-left: 1px solid var(--dide-cream-border);
  color: var(--dide-cream-text);
  font-family: var(--dide-font);
  font-size: 13px;
  line-height: 1.5;
  display: flex;
  flex-direction: column;
  transform: translateX(0);
  transition: transform var(--dide-duration-slow) var(--dide-ease);
  -webkit-font-smoothing: antialiased;
}
.dide-rail.dide-hidden { transform: translateX(100%); }
.dide-rail * { box-sizing: border-box; }

/* Edge handle */
.dide-handle {
  position: fixed;
  top: 50%;
  right: 0;
  transform: translateY(-50%);
  z-index: 2147483644;
  background: var(--dide-cream-bg);
  border: 1px solid var(--dide-cream-border);
  border-right: none;
  border-radius: var(--dide-radius) 0 0 var(--dide-radius);
  padding: 12px 6px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--dide-cream-text-secondary);
  cursor: pointer;
  writing-mode: vertical-rl;
  font-family: var(--dide-font);
  transition: color var(--dide-duration) var(--dide-ease), background-color var(--dide-duration) var(--dide-ease), border-color var(--dide-duration) var(--dide-ease), transform var(--dide-duration) var(--dide-ease), box-shadow var(--dide-duration) var(--dide-ease);
}
.dide-handle:hover {
  color: var(--dide-cream-text);
  background: var(--dide-cream-surface);
  transform: translateY(-50%) translateX(-2px);
}

/* Header */
.dide-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--dide-space-4);
  border-bottom: 1px solid var(--dide-cream-border);
  flex: none;
  gap: var(--dide-space-3);
}
.dide-wordmark {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: -0.01em;
  display: flex;
  align-items: baseline;
  gap: 6px;
  color: var(--dide-cream-text);
}
.dide-wordmark small {
  font-weight: 450;
  color: var(--dide-cream-text-tertiary);
  font-size: 10px;
}
.dide-status {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 10px;
  color: var(--dide-cream-text-tertiary);
}
.dide-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 3px;
  vertical-align: 1px;
  animation: dide-pulse 2s ease-in-out infinite;
}
.dide-dot[data-ok="true"] { background: var(--dide-cream-ok); }
.dide-dot[data-ok="false"] { background: var(--dide-cream-error); animation: none; }

@keyframes dide-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.6; } }

.dide-iconbtn {
  background: transparent;
  border: none;
  color: var(--dide-cream-text-tertiary);
  cursor: pointer;
  font-size: 13px;
  padding: 2px 4px;
  border-radius: var(--dide-radius-sm);
  transition: color var(--dide-duration) var(--dide-ease), background-color var(--dide-duration) var(--dide-ease), border-color var(--dide-duration) var(--dide-ease);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
}
.dide-iconbtn:hover {
  color: var(--dide-cream-text);
  background: var(--dide-cream-surface);
}

/* Tabs */
.dide-tabs {
  display: flex;
  border-bottom: 1px solid var(--dide-cream-border);
  flex: none;
  padding: 0;
  gap: 0;
}
.dide-tab {
  flex: 1;
  padding: 10px 12px;
  background: transparent;
  border: none;
  border-bottom: 2px solid transparent;
  color: var(--dide-cream-text-tertiary);
  cursor: pointer;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  transition: color var(--dide-duration) var(--dide-ease), background-color var(--dide-duration) var(--dide-ease), border-color var(--dide-duration) var(--dide-ease);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}
.dide-tab:hover {
  color: var(--dide-cream-text-secondary);
  background: var(--dide-cream-surface-hover);
}
.dide-tab[data-active="true"] {
  color: var(--dide-cream-accent);
  border-bottom-color: var(--dide-cream-accent);
  background: var(--dide-cream-surface);
}

/* Body */
.dide-body {
  flex: 1;
  overflow-y: auto;
  padding: var(--dide-space-4);
  scroll-behavior: smooth;
}
.dide-body::-webkit-scrollbar { width: 6px; }
.dide-body::-webkit-scrollbar-thumb {
  background: var(--dide-cream-border);
  border-radius: 3px;
}
.dide-body::-webkit-scrollbar-track { background: transparent; }

/* Buttons - PILL SHAPED (soft, rounded) */
.dide-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--dide-space-2);
  padding: 11px 20px;
  background: var(--dide-cream-accent);
  color: #ffffff;
  border: none;
  border-radius: var(--dide-radius-pill);
  cursor: pointer;
  font-size: 12px;
  font-weight: 600;
  font-family: var(--dide-font);
  transition: color var(--dide-duration) var(--dide-ease), background-color var(--dide-duration) var(--dide-ease), border-color var(--dide-duration) var(--dide-ease), transform var(--dide-duration) var(--dide-ease);
  position: relative;
  overflow: hidden;
  box-shadow: var(--dide-shadow-sm);
}
.dide-btn:hover:not(:disabled) {
  background: var(--dide-cream-accent-hover);
  box-shadow: var(--dide-shadow);
  transform: translateY(-1px);
}
.dide-btn:active:not(:disabled) {
  transform: translateY(0);
  box-shadow: var(--dide-shadow-sm);
}
.dide-btn:disabled {
  opacity: 0.45;
  cursor: default;
}

.dide-btn-secondary {
  background: var(--dide-cream-surface-raised);
  border: 1px solid var(--dide-cream-border-strong);
  color: var(--dide-cream-text);
  box-shadow: none;
}
.dide-btn-secondary:hover:not(:disabled) {
  background: var(--dide-cream-surface-hover);
  border-color: var(--dide-cream-border);
  box-shadow: var(--dide-shadow-sm);
}

.dide-btn-ghost {
  background: transparent;
  border: 1px solid var(--dide-cream-border);
  color: var(--dide-cream-text-secondary);
  box-shadow: none;
}
.dide-btn-ghost:hover:not(:disabled) {
  background: var(--dide-cream-surface-hover);
  border-color: var(--dide-cream-border-strong);
  color: var(--dide-cream-text);
}

.dide-btn-danger {
  background: var(--dide-cream-error);
  color: #ffffff;
}
.dide-btn-danger:hover:not(:disabled) {
  background: #d1635c;
}

.dide-btn-icon {
  padding: 8px 8px;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0;
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--dide-radius);
  box-shadow: none;
}
.dide-btn-icon:hover {
  background: var(--dide-cream-surface-hover);
  border-color: var(--dide-cream-border);
}

/* Inputs */
.dide-input {
  flex: 1;
  min-width: 0;
  padding: 9px 12px;
  background: var(--dide-cream-surface);
  border: 1px solid var(--dide-cream-border);
  border-radius: var(--dide-radius);
  color: var(--dide-cream-text);
  font-size: 12px;
  font-family: var(--dide-font);
  outline: none;
  transition: border-color var(--dide-duration) var(--dide-ease), box-shadow var(--dide-duration) var(--dide-ease);
}
.dide-input:focus {
  border-color: var(--dide-cream-accent);
  background: var(--dide-cream-surface-raised);
  box-shadow: 0 0 0 2px var(--dide-cream-accent-muted);
}
.dide-input::placeholder { color: var(--dide-cream-text-tertiary); }
.dide-input:disabled { opacity: 0.5; cursor: default; }

/* Typography */
.dide-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--dide-cream-text-tertiary);
  margin-bottom: var(--dide-space-2);
  display: block;
}
.dide-mono { font-family: var(--dide-mono); font-size: 11px; }
.dide-muted { color: var(--dide-cream-text-secondary); }
.dide-faint { color: var(--dide-cream-text-tertiary); }

/* Cards */
.dide-card {
  background: var(--dide-cream-surface);
  border: 1px solid var(--dide-cream-border);
  border-radius: var(--dide-radius);
  padding: 12px;
  margin-bottom: var(--dide-space-2);
  font-size: 12px;
  transition: background-color var(--dide-duration) var(--dide-ease), border-color var(--dide-duration) var(--dide-ease), transform var(--dide-duration) var(--dide-ease), box-shadow var(--dide-duration) var(--dide-ease);
}
.dide-card:hover {
  background: var(--dide-cream-surface-raised);
  border-color: var(--dide-cream-border-strong);
  box-shadow: var(--dide-shadow-sm);
}

.dide-empty {
  color: var(--dide-cream-text-tertiary);
  font-size: 12px;
  text-align: center;
  padding: 48px 24px;
  line-height: 1.6;
}

/* Scores */
.dide-scores { display: flex; gap: var(--dide-space-6); margin-bottom: var(--dide-space-4); }
.dide-score-value {
  font-size: 28px;
  font-weight: 700;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  color: var(--dide-cream-text);
}
.dide-score-label {
  font-size: 10px;
  color: var(--dide-cream-text-tertiary);
  margin-top: var(--dide-space-1);
}

/* Violations */
.dide-violation {
  border-left: 2px solid var(--dide-cream-border-strong);
  padding-left: var(--dide-space-3);
  padding-top: var(--dide-space-2);
  padding-bottom: var(--dide-space-2);
}
.dide-violation[data-severity="error"] { border-left-color: var(--dide-cream-error); }
.dide-violation[data-severity="warning"] { border-left-color: var(--dide-cream-warn); }
.dide-violation[data-severity="info"] { border-left-color: var(--dide-cream-info); }
.dide-violation-kind {
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  margin-bottom: 3px;
  display: flex;
  align-items: center;
  gap: 6px;
}
.dide-violation-suggestion {
  color: var(--dide-cream-accent);
  margin-top: 4px;
  font-size: 11px;
}

/* Chat */
.dide-msg {
  padding: 10px 12px;
  border-radius: var(--dide-radius);
  margin-bottom: var(--dide-space-2);
  font-size: 12px;
  white-space: pre-wrap;
  word-break: break-word;
  border: 1px solid transparent;
  animation: dide-slideIn var(--dide-duration) var(--dide-ease-out);
}
.dide-msg[data-role="user"] {
  background: var(--dide-cream-accent-muted);
  border-color: var(--dide-cream-accent);
}
.dide-msg[data-role="assistant"] {
  background: var(--dide-cream-surface);
  border-color: var(--dide-cream-border);
}
.dide-msg[data-role="system"] {
  background: rgba(200, 90, 84, 0.08);
  border-color: var(--dide-cream-error);
  color: var(--dide-cream-error);
  font-size: 11px;
}

.dide-thinking {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--dide-cream-accent);
  font-size: 11px;
  padding: 2px 0 8px;
}
.dide-thinking::before {
  content: "";
  width: 10px;
  height: 10px;
  border: 1.5px solid var(--dide-cream-accent);
  border-top-color: transparent;
  border-radius: 50%;
  animation: dide-spin 0.7s linear infinite;
}
@keyframes dide-spin { to { transform: rotate(360deg); } }

.dide-checkbox {
  display: flex;
  gap: 7px;
  align-items: center;
  font-size: 11px;
  color: var(--dide-cream-text-tertiary);
  margin: var(--dide-space-2) 0;
  cursor: pointer;
  user-select: none;
}
.dide-checkbox input {
  accent-color: var(--dide-cream-accent);
  margin: 0;
  cursor: pointer;
}

/* Versions */
.dide-version {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 8px;
  border-radius: var(--dide-radius);
  margin-bottom: 6px;
  cursor: pointer;
  background: var(--dide-cream-surface);
  border: 1px solid var(--dide-cream-border);
  transition: background-color var(--dide-duration) var(--dide-ease), border-color var(--dide-duration) var(--dide-ease), transform var(--dide-duration) var(--dide-ease);
}
.dide-version:hover {
  background: var(--dide-cream-surface-raised);
  border-color: var(--dide-cream-border-strong);
  box-shadow: var(--dide-shadow-sm);
}
.dide-version[data-selected="true"] {
  background: var(--dide-cream-accent-muted);
  border-color: var(--dide-cream-accent);
  box-shadow: 0 0 0 2px var(--dide-cream-accent-muted);
}
.dide-version img {
  width: 76px;
  height: 46px;
  object-fit: cover;
  object-position: top;
  border-radius: var(--dide-radius-sm);
  border: 1px solid var(--dide-cream-border);
}

.dide-compare {
  display: flex;
  gap: var(--dide-space-2);
  margin-bottom: var(--dide-space-4);
}
.dide-compare img {
  width: 100%;
  border-radius: var(--dide-radius);
  border: 1px solid var(--dide-cream-border-strong);
  display: block;
}

/* Draw toolbar - DARK with hand-drawn feel */
.dide-draw-toolbar {
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2147483646;
  background: var(--dide-cream-toolbar-bg);
  border: 2px solid var(--dide-cream-toolbar-border);
  border-radius: 16px;
  padding: var(--dide-space-3);
  display: flex;
  gap: var(--dide-space-2);
  align-items: center;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.2);
  font-family: var(--dide-font);
  color: #ffffff;
  animation: dide-slideUp var(--dide-duration-slow) var(--dide-ease-out);
}

@keyframes dide-slideIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
@keyframes dide-slideUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }

.dide-swatch {
  width: 18px;
  height: 18px;
  border-radius: 9px;
  cursor: pointer;
  border: 2px solid transparent;
  padding: 0;
  transition: border-color var(--dide-duration) var(--dide-ease), transform var(--dide-duration) var(--dide-ease), box-shadow var(--dide-duration) var(--dide-ease);
}
.dide-swatch:hover {
  transform: scale(1.15);
}
.dide-swatch[data-selected="true"] {
  border-color: #ffffff;
  box-shadow: 0 0 0 2px var(--dide-cream-toolbar-bg);
}

/* Commands */
.dide-commands {
  display: flex;
  flex-direction: column;
  gap: var(--dide-space-2);
}
.dide-cmd {
  display: flex;
  align-items: center;
  gap: var(--dide-space-3);
  padding: var(--dide-space-3) var(--dide-space-4);
  background: var(--dide-cream-surface);
  border: 1px solid var(--dide-cream-border);
  border-radius: var(--dide-radius);
  cursor: pointer;
  transition: color var(--dide-duration) var(--dide-ease), background-color var(--dide-duration) var(--dide-ease), transform var(--dide-duration) var(--dide-ease);
}
.dide-cmd:hover {
  background: var(--dide-cream-surface-raised);
  border-color: var(--dide-cream-accent);
  transform: translateX(-2px);
  box-shadow: var(--dide-shadow-sm);
}
.dide-cmd-icon {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--dide-cream-accent);
  font-size: 14px;
  flex: none;
}
.dide-cmd-text {
  flex: 1;
  min-width: 0;
}
.dide-cmd-name {
  font-weight: 600;
  font-size: 12px;
  margin-bottom: 2px;
  color: var(--dide-cream-text);
}
.dide-cmd-desc {
  font-size: 10px;
  color: var(--dide-cream-text-tertiary);
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  html.dide-docked,
  .dide-rail,
  .dide-handle,
  .dide-btn,
  .dide-swatch,
  .dide-msg,
  .dide-draw-toolbar,
  .dide-cmd {
    transition: none;
    animation: none;
  }
  .dide-dot { animation: none; }
  .dide-thinking::before { animation: none; }
}
`;function $p(e){if(e.id)return`#${CSS.escape(e.id)}`;let t=[],a=e;for(;a&&a!==document.body&&t.length<4;){let r=a.tagName.toLowerCase(),o=Array.from(a.classList).filter(n=>!/[[\]:\\/]/.test(n)).slice(0,2);o.length&&(r+="."+o.map(n=>CSS.escape(n)).join("."));let i=a.parentElement;if(i){let n=Array.from(i.children).filter(s=>s.tagName===a.tagName);n.length>1&&(r+=`:nth-of-type(${n.indexOf(a)+1})`)}if(t.unshift(r),a.id){t[0]=`#${CSS.escape(a.id)}`;break}a=a.parentElement}return t.join(" > ")}var zd=class{constructor(){this.active=!1;this.onPick=null;this.onCancel=null;this.handleMove=t=>{let a=this.targetAt(t);if(!a){this.highlight.style.display="none",this.label.style.display="none";return}let r=a.getBoundingClientRect();Object.assign(this.highlight.style,{display:"block",top:`${r.top}px`,left:`${r.left}px`,width:`${r.width}px`,height:`${r.height}px`}),this.label.textContent=$p(a),Object.assign(this.label.style,{display:"block",top:`${Math.max(4,r.top-22)}px`,left:`${Math.max(4,r.left)}px`})};this.handleClick=t=>{let a=this.targetAt(t);if(!a)return;t.preventDefault(),t.stopPropagation();let r={element:a,selector:$p(a)};this.stop(),this.onPick?.(r)};this.handleKey=t=>{if(t.key==="Escape"){this.stop(),this.onCancel?.();return}if(t.key==="Enter"&&document.activeElement instanceof HTMLElement&&!document.activeElement.closest("[data-design-ide]")){t.preventDefault();let a=document.activeElement,r={element:a,selector:$p(a)};this.stop(),this.onPick?.(r)}};this.highlight=document.createElement("div"),this.highlight.setAttribute("data-design-ide","highlight"),Object.assign(this.highlight.style,{position:"fixed",pointerEvents:"none",border:"2px solid #2364ff",background:"rgba(35, 100, 255, 0.12)",borderRadius:"2px",zIndex:"2147483645",display:"none",transition:"top 60ms ease-out, left 60ms ease-out, width 60ms ease-out, height 60ms ease-out"}),this.label=document.createElement("div"),this.label.setAttribute("data-design-ide","highlight-label"),Object.assign(this.label.style,{position:"fixed",pointerEvents:"none",background:"#171512",color:"#fff",font:"11px/1.4 ui-monospace, monospace",padding:"2px 6px",borderRadius:"3px",zIndex:"2147483646",display:"none",maxWidth:"60vw",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"})}start(t,a){this.active||(this.active=!0,this.onPick=t,this.onCancel=a??null,document.body.appendChild(this.highlight),document.body.appendChild(this.label),document.addEventListener("mousemove",this.handleMove,!0),document.addEventListener("click",this.handleClick,!0),document.addEventListener("keydown",this.handleKey,!0),document.body.style.cursor="crosshair")}stop(){this.active&&(this.active=!1,this.highlight.remove(),this.label.remove(),document.removeEventListener("mousemove",this.handleMove,!0),document.removeEventListener("click",this.handleClick,!0),document.removeEventListener("keydown",this.handleKey,!0),document.body.style.cursor="")}targetAt(t){let a=document.elementFromPoint(t.clientX,t.clientY);return!(a instanceof HTMLElement)||a.closest("[data-design-ide]")?null:a}};var _v=O(ze(),1);function qv({d:e,className:t,fill:a}){return(0,_v.jsx)("path",{className:t,d:e,fill:a,stroke:"none",strokeWidth:"0",vectorEffect:"non-scaling-stroke"})}var Y=O(ze(),1);function ci({className:e,viewBox:t,d:a,edgeD:r,deep:o=!1}){return(0,Y.jsxs)("svg",{className:`dide-local-bay ${e}`,viewBox:t,preserveAspectRatio:"none",children:[(0,Y.jsx)(qv,{d:a,className:"dide-frame-bay",fill:o?"url(#dide-frame-metal-deep)":"url(#dide-frame-metal)"}),r&&(0,Y.jsx)("path",{className:"dide-frame-edge-line",d:r})]})}function jv({sidebarOpen:e,sidebarWidth:t,chatOpen:a,chatExpanded:r}){return(0,Y.jsxs)("div",{className:"dide-frame-chassis","data-sidebar-open":e,"data-chat-open":a,"data-chat-expanded":r,style:{"--dide-frame-sidebar-width":`${t}px`},"aria-hidden":"true",children:[(0,Y.jsx)("svg",{className:"dide-frame-defs",width:"0",height:"0",children:(0,Y.jsxs)("defs",{children:[(0,Y.jsxs)("linearGradient",{id:"dide-frame-metal",x1:"0",y1:"0",x2:"0.8",y2:"1",children:[(0,Y.jsx)("stop",{offset:"0",stopColor:"var(--dide-chassis-metal-high)"}),(0,Y.jsx)("stop",{offset:"0.46",stopColor:"var(--dide-chassis-metal-mid)"}),(0,Y.jsx)("stop",{offset:"1",stopColor:"var(--dide-chassis-metal-low)"})]}),(0,Y.jsxs)("linearGradient",{id:"dide-frame-metal-deep",x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,Y.jsx)("stop",{offset:"0",stopColor:"var(--dide-chassis-metal-high)"}),(0,Y.jsx)("stop",{offset:"0.46",stopColor:"var(--dide-chassis-metal-mid)"}),(0,Y.jsx)("stop",{offset:"1",stopColor:"var(--dide-chassis-metal-low)"})]})]})}),(0,Y.jsxs)("div",{className:"dide-frame-ring",children:[(0,Y.jsx)("span",{className:"dide-chassis-rail dide-chassis-rail-top"}),(0,Y.jsx)("span",{className:"dide-chassis-rail dide-chassis-rail-right"}),(0,Y.jsx)("span",{className:"dide-chassis-rail dide-chassis-rail-bottom"}),(0,Y.jsx)("span",{className:"dide-chassis-rail dide-chassis-rail-left"})]}),(0,Y.jsx)(ci,{className:"dide-local-bay-nav",viewBox:"0 0 286 50",d:"M 0 0 L 286 0 C 274 0 268 7 264 18 L 256 36 C 252 45 245 50 234 50 L 18 50 C 7 50 0 42 0 31 Z",edgeD:"M 286 1 C 274 1 268 7 264 18 L 256 36 C 252 45 245 49 234 49 L 18 49 C 7 49 1 42 1 31"}),(0,Y.jsx)(ci,{className:"dide-local-bay-title",viewBox:"0 0 236 46",d:"M 0 0 L 236 0 C 224 0 219 27 211 38 C 206 44 199 46 189 46 L 47 46 C 37 46 30 44 25 38 C 17 27 12 0 0 0 Z",edgeD:"M 236 1 C 224 1 219 27 211 38 C 206 44 199 45 189 45 L 47 45 C 37 45 30 44 25 38 C 17 27 12 1 0 1"}),(0,Y.jsx)(ci,{className:"dide-local-bay-utility",viewBox:"0 0 250 42",d:"M 20 0 L 250 0 L 250 42 L 30 42 C 18 42 11 36 10 26 L 6 17 C 3 7 9 0 20 0 Z",edgeD:"M 20 1 L 250 1 L 250 41 L 30 41 C 18 41 11 35 10 26 L 6 17 C 3 7 9 1 20 1"}),e&&(0,Y.jsx)(ci,{className:"dide-local-bay-sidebar",viewBox:"0 0 360 1000",d:"M 38 0 L 360 0 L 360 1000 L 30 1000 C 14 1000 4 990 4 974 L 4 46 C 4 30 12 19 27 13 C 18 10 20 0 38 0 Z",edgeD:"M 38 1 C 20 1 18 10 27 13 C 12 19 5 30 5 46 L 5 974 C 5 990 14 999 30 999",deep:!0}),a&&(0,Y.jsx)(ci,{className:"dide-local-bay-conversation",viewBox:"0 0 500 1000",d:"M 24 0 L 476 0 C 489 0 500 11 500 24 L 500 1000 L 0 1000 L 0 24 C 0 11 11 0 24 0 Z",edgeD:"M 1 999 L 1 24 C 1 11 11 1 24 1 L 476 1 C 489 1 499 11 499 24 L 499 999",deep:!0}),(0,Y.jsx)(ci,{className:"dide-local-bay-dock",viewBox:"0 0 500 62",d:"M 32 0 L 468 0 C 480 0 486 6 491 17 L 500 38 L 500 62 L 0 62 L 0 38 L 9 17 C 14 6 20 0 32 0 Z",edgeD:"M 1 61 L 1 38 L 9 17 C 14 6 20 1 32 1 L 468 1 C 480 1 486 6 491 17 L 499 38 L 499 61",deep:!0})]})}var go=O(_(),1);var Qs=O(ze(),1),zt=O(_(),1);var Wv=O(_(),1),fi=(0,Wv.createContext)({});var Gv=O(_(),1);function pi(e){let t=(0,Gv.useRef)(null);return t.current===null&&(t.current=e()),t.current}var Hd=O(_(),1);var $v=typeof window<"u";var mi=$v?Hd.useLayoutEffect:Hd.useEffect;var ah=O(ze(),1),tb=O(_(),1),xr=O(_(),1);var Kv=O(_(),1),ir=(0,Kv.createContext)(null);var J1=O(ze(),1);function Kr(e,t){e.indexOf(t)===-1&&e.push(t)}function nr(e,t){let a=e.indexOf(t);a>-1&&e.splice(a,1)}var Se=(e,t,a)=>a>t?t:a<e?e:a;var va=()=>{},wt=()=>{};var Ge={};var ds=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e);var us=e=>typeof e=="object"&&e!==null;var cs=e=>/^0[^.\s]+$/u.test(e);function fs(e){let t;return()=>(t===void 0&&(t=e()),t)}var de=e=>e;var Ot=(...e)=>e.reduce((t,a)=>r=>a(t(r)));var Yt=(e,t,a)=>{let r=t-e;return r?(a-e)/r:1};var ya=class{constructor(){this.subscriptions=[]}add(t){return Kr(this.subscriptions,t),()=>nr(this.subscriptions,t)}notify(t,a,r){let o=this.subscriptions.length;if(o)if(o===1)this.subscriptions[0](t,a,r);else for(let i=0;i<o;i++){let n=this.subscriptions[i];n&&n(t,a,r)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}};var xe=e=>e*1e3,Me=e=>e/1e3;var ps=(e,t)=>t?e*(1e3/t):0;var Xv=(e,t,a)=>(((1-3*a+3*t)*e+(3*a-6*t))*e+3*t)*e,kS=1e-7,SS=12;function CS(e,t,a,r,o){let i,n,s=0;do n=t+(a-t)/2,i=Xv(n,r,o)-e,i>0?a=n:t=n;while(Math.abs(i)>kS&&++s<SS);return n}function sr(e,t,a,r){if(e===t&&a===r)return de;let o=i=>CS(i,0,1,e,a);return i=>i===0||i===1?i:Xv(o(i),t,r)}var qd=e=>t=>t<=.5?e(2*t)/2:(2-e(2*(1-t)))/2;var _d=e=>t=>1-e(1-t);var jd=sr(.33,1.53,.69,.99),hi=_d(jd),ms=qd(hi);var hs=e=>e>=1?1:(e*=2)<1?.5*hi(e):.5*(2-Math.pow(2,-10*(e-1)));var gs=e=>1-Math.sin(Math.acos(e)),xs=_d(gs),vs=qd(gs);var Kp=sr(.42,0,1,1),Xp=sr(0,0,.58,1),ys=sr(.42,0,.58,1);var Yp=e=>Array.isArray(e)&&typeof e[0]!="number";var bs=e=>Array.isArray(e)&&typeof e[0]=="number";var Yv={linear:de,easeIn:Kp,easeInOut:ys,easeOut:Xp,circIn:gs,circInOut:vs,circOut:xs,backIn:hi,backInOut:ms,backOut:jd,anticipate:hs},IS=e=>typeof e=="string",Wd=e=>{if(bs(e)){wt(e.length===4,"Cubic bezier arrays must contain four numerical values.","cubic-bezier-length");let[t,a,r,o]=e;return sr(t,a,r,o)}else if(IS(e))return wt(Yv[e]!==void 0,`Invalid easing type '${e}'`,"invalid-easing-type"),Yv[e];return e};var ws=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function Qv(e){let t=new Set,a=new Set,r=!1,o=!1,i=new WeakSet,n={delta:0,timestamp:0,isProcessing:!1};function s(d){i.has(d)&&(l.schedule(d),e()),d(n)}let l={schedule:(d,u=!1,p=!1)=>{let y=p&&r?t:a;return u&&i.add(d),y.add(d),d},cancel:d=>{a.delete(d),i.delete(d)},process:d=>{if(n=d,r){o=!0;return}r=!0;let u=t;t=a,a=u,t.forEach(s),t.clear(),r=!1,o&&(o=!1,l.process(d))}};return l}var PS=40;function Gd(e,t){let a=!1,r=!0,o={delta:0,timestamp:0,isProcessing:!1},i=()=>a=!0,n=ws.reduce((x,b)=>(x[b]=Qv(i),x),{}),{setup:s,read:l,resolveKeyframes:d,preUpdate:u,update:p,preRender:m,render:y,postRender:v}=n,w=()=>{let x=Ge.useManualTiming,b=x?o.timestamp:performance.now();a=!1,x||(o.delta=r?1e3/60:Math.max(Math.min(b-o.timestamp,PS),1)),o.timestamp=b,o.isProcessing=!0,s.process(o),l.process(o),d.process(o),u.process(o),p.process(o),m.process(o),y.process(o),v.process(o),o.isProcessing=!1,a&&t&&(r=!1,e(w))},k=()=>{a=!0,r=!0,o.isProcessing||e(w)};return{schedule:ws.reduce((x,b)=>{let S=n[b];return x[b]=(P,C=!1,I=!1)=>(a||k(),S.schedule(P,C,I)),x},{}),cancel:x=>{for(let b=0;b<ws.length;b++)n[ws[b]].cancel(x)},state:o,steps:n}}var{schedule:N,cancel:tt,state:me,steps:Ls}=Gd(typeof requestAnimationFrame<"u"?requestAnimationFrame:de,!0);var $d;function TS(){$d=void 0}var ue={now:()=>($d===void 0&&ue.set(me.isProcessing||Ge.useManualTiming?me.timestamp:performance.now()),$d),set:e=>{$d=e,queueMicrotask(TS)}};var Zv=e=>t=>typeof t=="string"&&t.startsWith(e),Kd=Zv("--"),AS=Zv("var(--"),gi=e=>AS(e)?MS.test(e.split("/*")[0].trim()):!1,MS=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function Qp(e){return typeof e!="string"?!1:e.split("/*")[0].includes("var(--")}var Qt={test:e=>typeof e=="number",parse:parseFloat,transform:e=>e},ba={...Qt,transform:e=>Se(0,1,e)},ks={...Qt,default:1};var lr=e=>Math.round(e*1e5)/1e5;var xi=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function Jv(e){return e==null}var ey=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu;var vi=(e,t)=>a=>!!(typeof a=="string"&&ey.test(a)&&a.startsWith(e)||t&&!Jv(a)&&Object.prototype.hasOwnProperty.call(a,t)),Xd=(e,t,a)=>r=>{if(typeof r!="string")return r;let[o,i,n,s]=r.match(xi);return{[e]:parseFloat(o),[t]:parseFloat(i),[a]:parseFloat(n),alpha:s!==void 0?parseFloat(s):1}};var DS=e=>Se(0,255,e),Zp={...Qt,transform:e=>Math.round(DS(e))},Zt={test:vi("rgb","red"),parse:Xd("red","green","blue"),transform:({red:e,green:t,blue:a,alpha:r=1})=>"rgba("+Zp.transform(e)+", "+Zp.transform(t)+", "+Zp.transform(a)+", "+lr(ba.transform(r))+")"};function RS(e){let t="",a="",r="",o="";return e.length>5?(t=e.substring(1,3),a=e.substring(3,5),r=e.substring(5,7),o=e.substring(7,9)):(t=e.substring(1,2),a=e.substring(2,3),r=e.substring(3,4),o=e.substring(4,5),t+=t,a+=a,r+=r,o+=o),{red:parseInt(t,16),green:parseInt(a,16),blue:parseInt(r,16),alpha:o?parseInt(o,16)/255:1}}var Ss={test:vi("#"),parse:RS,transform:Zt.transform};var Cs=e=>({test:t=>typeof t=="string"&&t.endsWith(e)&&t.split(" ").length===1,parse:parseFloat,transform:t=>`${t}${e}`}),Lt=Cs("deg"),Ue=Cs("%"),R=Cs("px"),Jp=Cs("vh"),em=Cs("vw"),Yd={...Ue,parse:e=>Ue.parse(e)/100,transform:e=>Ue.transform(e*100)};var dr={test:vi("hsl","hue"),parse:Xd("hue","saturation","lightness"),transform:({hue:e,saturation:t,lightness:a,alpha:r=1})=>"hsla("+Math.round(e)+", "+Ue.transform(lr(t))+", "+Ue.transform(lr(a))+", "+lr(ba.transform(r))+")"};var oe={test:e=>Zt.test(e)||Ss.test(e)||dr.test(e),parse:e=>Zt.test(e)?Zt.parse(e):dr.test(e)?dr.parse(e):Ss.parse(e),transform:e=>typeof e=="string"?e:e.hasOwnProperty("red")?Zt.transform(e):dr.transform(e),getAnimatableNone:e=>{let t=oe.parse(e);return t.alpha=0,oe.transform(t)}};var ty=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function ES(e){return isNaN(e)&&typeof e=="string"&&(e.match(xi)?.length||0)+(e.match(ty)?.length||0)>0}var ry="number",oy="color",FS="var",BS="var(",ay="${}",VS=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function ur(e){let t=e.toString(),a=[],r={color:[],number:[],var:[]},o=[],i=0,s=t.replace(VS,l=>(oe.test(l)?(r.color.push(i),o.push(oy),a.push(oe.parse(l))):l.startsWith(BS)?(r.var.push(i),o.push(FS),a.push(l)):(r.number.push(i),o.push(ry),a.push(parseFloat(l))),++i,ay)).split(ay);return{values:a,split:s,indexes:r,types:o}}function OS(e){return ur(e).values}function iy({split:e,types:t}){let a=e.length;return r=>{let o="";for(let i=0;i<a;i++)if(o+=e[i],r[i]!==void 0){let n=t[i];n===ry?o+=lr(r[i]):n===oy?o+=oe.transform(r[i]):o+=r[i]}return o}}function NS(e){return iy(ur(e))}var zS=e=>typeof e=="number"?0:oe.test(e)?oe.getAnimatableNone(e):e,US=(e,t)=>typeof e=="number"?t?.trim().endsWith("/")?e:0:zS(e);function HS(e){let t=ur(e);return iy(t)(t.values.map((r,o)=>US(r,t.split[o])))}var Ce={test:ES,parse:OS,createTransformer:NS,getAnimatableNone:HS};function tm(e,t,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?e+(t-e)*6*a:a<1/2?t:a<2/3?e+(t-e)*(2/3-a)*6:e}function ny({hue:e,saturation:t,lightness:a,alpha:r}){e/=360,t/=100,a/=100;let o=0,i=0,n=0;if(!t)o=i=n=a;else{let s=a<.5?a*(1+t):a+t-a*t,l=2*a-s;o=tm(l,s,e+1/3),i=tm(l,s,e),n=tm(l,s,e-1/3)}return{red:Math.round(o*255),green:Math.round(i*255),blue:Math.round(n*255),alpha:r}}function yi(e,t){return a=>a>0?t:e}var z=(e,t,a)=>e+(t-e)*a;var am=(e,t,a)=>{let r=e*e,o=a*(t*t-r)+r;return o<0?0:Math.sqrt(o)},qS=[Ss,Zt,dr],_S=e=>qS.find(t=>t.test(e));function sy(e){let t=_S(e);if(va(!!t,`'${e}' is not an animatable color. Use the equivalent color code instead.`,"color-not-animatable"),!t)return!1;let a=t.parse(e);return t===dr&&(a=ny(a)),a}var rm=(e,t)=>{let a=sy(e),r=sy(t);if(!a||!r)return yi(e,t);let o={...a};return i=>(o.red=am(a.red,r.red,i),o.green=am(a.green,r.green,i),o.blue=am(a.blue,r.blue,i),o.alpha=z(a.alpha,r.alpha,i),Zt.transform(o))};var Qd=new Set(["none","hidden"]);function ly(e,t){return Qd.has(e)?a=>a<=0?e:t:a=>a>=1?t:e}function jS(e,t){return a=>z(e,t,a)}function Zd(e){return typeof e=="number"?jS:typeof e=="string"?gi(e)?yi:oe.test(e)?rm:$S:Array.isArray(e)?dy:typeof e=="object"?oe.test(e)?rm:WS:yi}function dy(e,t){let a=[...e],r=a.length,o=e.map((i,n)=>Zd(i)(i,t[n]));return i=>{for(let n=0;n<r;n++)a[n]=o[n](i);return a}}function WS(e,t){let a={...e,...t},r={};for(let o in a)e[o]!==void 0&&t[o]!==void 0&&(r[o]=Zd(e[o])(e[o],t[o]));return o=>{for(let i in r)a[i]=r[i](o);return a}}function GS(e,t){let a=[],r={color:0,var:0,number:0};for(let o=0;o<t.values.length;o++){let i=t.types[o],n=e.indexes[i][r[i]],s=e.values[n]??0;a[o]=s,r[i]++}return a}var $S=(e,t)=>{let a=Ce.createTransformer(t),r=ur(e),o=ur(t);return r.indexes.var.length===o.indexes.var.length&&r.indexes.color.length===o.indexes.color.length&&r.indexes.number.length>=o.indexes.number.length?Qd.has(e)&&!o.values.length||Qd.has(t)&&!r.values.length?ly(e,t):Ot(dy(GS(r,o),o.values),a):(va(!0,`Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`,"complex-values-different"),yi(e,t))};function Jd(e,t,a){return typeof e=="number"&&typeof t=="number"&&typeof a=="number"?z(e,t,a):Zd(e)(e,t)}var uy=e=>{let t=({timestamp:a})=>e(a);return{start:(a=!0)=>N.update(t,a),stop:()=>tt(t),now:()=>me.isProcessing?me.timestamp:ue.now()}};var eu=(e,t,a=10)=>{let r="",o=Math.max(Math.round(t/a),2);for(let i=0;i<o;i++)r+=Math.round(e(i/(o-1))*1e4)/1e4+", ";return`linear(${r.substring(0,r.length-2)})`};function bi(e){let t=0,a=50,r=e.next(t);for(;!r.done&&t<2e4;)t+=a,r=e.next(t);return t>=2e4?1/0:t}function cy(e,t=100,a){let r=a({...e,keyframes:[0,t]}),o=Math.min(bi(r),2e4);return{type:"keyframes",ease:i=>r.next(o*i).value/t,duration:Me(o)}}var ce={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};function nm(e,t){return e*Math.sqrt(1-t*t)}var KS=12;function XS(e,t,a){let r=a;for(let o=1;o<KS;o++)r=r-e(r)/t(r);return r}var im=.001;function YS({duration:e=ce.duration,bounce:t=ce.bounce,velocity:a=ce.velocity,mass:r=ce.mass}){let o,i;va(e<=xe(ce.maxDuration),"Spring duration must be 10 seconds or less","spring-duration-limit");let n=1-t;n=Se(ce.minDamping,ce.maxDamping,n),e=Se(ce.minDuration,ce.maxDuration,Me(e)),n<1?(o=d=>{let u=d*n,p=u*e,m=u-a,y=nm(d,n),v=Math.exp(-p);return im-m/y*v},i=d=>{let p=d*n*e,m=p*a+a,y=Math.pow(n,2)*Math.pow(d,2)*e,v=Math.exp(-p),w=nm(Math.pow(d,2),n);return(-o(d)+im>0?-1:1)*((m-y)*v)/w}):(o=d=>{let u=Math.exp(-d*e),p=(d-a)*e+1;return-im+u*p},i=d=>{let u=Math.exp(-d*e),p=(a-d)*(e*e);return u*p});let s=5/e,l=XS(o,i,s);if(e=xe(e),isNaN(l))return{stiffness:ce.stiffness,damping:ce.damping,duration:e};{let d=Math.pow(l,2)*r;return{stiffness:d,damping:n*2*Math.sqrt(r*d),duration:e}}}var QS=["duration","bounce"],ZS=["stiffness","damping","mass"];function fy(e,t){return t.some(a=>e[a]!==void 0)}function JS(e){let t={velocity:ce.velocity,stiffness:ce.stiffness,damping:ce.damping,mass:ce.mass,isResolvedFromDuration:!1,...e};if(!fy(e,ZS)&&fy(e,QS))if(t.velocity=0,e.visualDuration){let a=e.visualDuration,r=2*Math.PI/(a*1.2),o=r*r,i=2*Se(.05,1,1-(e.bounce||0))*Math.sqrt(o);t={...t,mass:ce.mass,stiffness:o,damping:i}}else{let a=YS({...e,velocity:0});t={...t,...a,mass:ce.mass},t.isResolvedFromDuration=!0}return t}function wi(e=ce.visualDuration,t=ce.bounce){let a=typeof e!="object"?{visualDuration:e,keyframes:[0,1],bounce:t}:e,{restSpeed:r,restDelta:o}=a,i=a.keyframes[0],n=a.keyframes[a.keyframes.length-1],s={done:!1,value:i},{stiffness:l,damping:d,mass:u,duration:p,velocity:m,isResolvedFromDuration:y}=JS({...a,velocity:-Me(a.velocity||0)}),v=m||0,w=d/(2*Math.sqrt(l*u)),k=n-i,h=Me(Math.sqrt(l/u)),g=Math.abs(k)<5;r||(r=g?ce.restSpeed.granular:ce.restSpeed.default),o||(o=g?ce.restDelta.granular:ce.restDelta.default);let x,b,S,P,C,I;if(w<1)S=nm(h,w),P=(v+w*h*k)/S,x=M=>{let q=Math.exp(-w*h*M);return n-q*(P*Math.sin(S*M)+k*Math.cos(S*M))},C=w*h*P+k*S,I=w*h*k-P*S,b=M=>Math.exp(-w*h*M)*(C*Math.sin(S*M)+I*Math.cos(S*M));else if(w===1){x=q=>n-Math.exp(-h*q)*(k+(v+h*k)*q);let M=v+h*k;b=q=>Math.exp(-h*q)*(h*M*q-v)}else{let M=h*Math.sqrt(w*w-1);x=Ke=>{let at=Math.exp(-w*h*Ke),ee=Math.min(M*Ke,300);return n-at*((v+w*h*k)*Math.sinh(ee)+M*k*Math.cosh(ee))/M};let q=(v+w*h*k)/M,fe=w*h*q-k*M,pt=w*h*k-q*M;b=Ke=>{let at=Math.exp(-w*h*Ke),ee=Math.min(M*Ke,300);return at*(fe*Math.sinh(ee)+pt*Math.cosh(ee))}}let V={calculatedDuration:y&&p||null,velocity:M=>xe(b(M)),next:M=>{if(!y&&w<1){let fe=Math.exp(-w*h*M),pt=Math.sin(S*M),Ke=Math.cos(S*M),at=n-fe*(P*pt+k*Ke),ee=xe(fe*(C*pt+I*Ke));return s.done=Math.abs(ee)<=r&&Math.abs(n-at)<=o,s.value=s.done?n:at,s}let q=x(M);if(y)s.done=M>=p;else{let fe=xe(b(M));s.done=Math.abs(fe)<=r&&Math.abs(n-q)<=o}return s.value=s.done?n:q,s},toString:()=>{let M=Math.min(bi(V),2e4),q=eu(fe=>V.next(M*fe).value,M,30);return M+"ms "+q},toTransition:()=>{}};return V}wi.applyToOptions=e=>{let t=cy(e,100,wi);return e.ease=t.ease,e.duration=xe(t.duration),e.type="keyframes",e};var eC=5;function tu(e,t,a){let r=Math.max(t-eC,0);return ps(a-e(r),t-r)}function Is({keyframes:e,velocity:t=0,power:a=.8,timeConstant:r=325,bounceDamping:o=10,bounceStiffness:i=500,modifyTarget:n,min:s,max:l,restDelta:d=.5,restSpeed:u}){let p=e[0],m={done:!1,value:p},y=I=>s!==void 0&&I<s||l!==void 0&&I>l,v=I=>s===void 0?l:l===void 0||Math.abs(s-I)<Math.abs(l-I)?s:l,w=a*t,k=p+w,h=n===void 0?k:n(k);h!==k&&(w=h-p);let g=I=>-w*Math.exp(-I/r),x=I=>h+g(I),b=I=>{let V=g(I),M=x(I);m.done=Math.abs(V)<=d,m.value=m.done?h:M},S,P,C=I=>{y(m.value)&&(S=I,P=wi({keyframes:[m.value,v(m.value)],velocity:tu(x,I,m.value),damping:o,stiffness:i,restDelta:d,restSpeed:u}))};return C(0),{calculatedDuration:null,next:I=>{let V=!1;return!P&&S===void 0&&(V=!0,b(I),C(I)),S!==void 0&&I>=S?P.next(I-S):(!V&&b(I),m)}}}function tC(e,t,a){let r=[],o=a||Ge.mix||Jd,i=e.length-1;for(let n=0;n<i;n++){let s=o(e[n],e[n+1]);if(t){let l=Array.isArray(t)?t[n]||de:t;s=Ot(l,s)}r.push(s)}return r}function py(e,t,{clamp:a=!0,ease:r,mixer:o}={}){let i=e.length;if(wt(i===t.length,"Both input and output ranges must be the same length","range-length"),i===1)return()=>t[0];if(i===2&&t[0]===t[1])return()=>t[1];let n=e[0]===e[1];e[0]>e[i-1]&&(e=[...e].reverse(),t=[...t].reverse());let s=tC(t,r,o),l=s.length,d=u=>{if(n&&u<e[0])return t[0];let p=0;if(l>1)for(;p<e.length-2&&!(u<e[p+1]);p++);let m=Yt(e[p],e[p+1],u);return s[p](m)};return a?u=>d(Se(e[0],e[i-1],u)):d}function my(e,t){let a=e[e.length-1];for(let r=1;r<=t;r++){let o=Yt(0,t,r);e.push(z(a,1,o))}}function hy(e){let t=[0];return my(t,e.length-1),t}function gy(e,t){return e.map(a=>a*t)}function aC(e,t){return e.map(()=>t||ys).splice(0,e.length-1)}function Xr({duration:e=300,keyframes:t,times:a,ease:r="easeInOut"}){let o=Yp(r)?r.map(Wd):Wd(r),i={done:!1,value:t[0]},n=gy(a&&a.length===t.length?a:hy(t),e),s=py(n,t,{ease:Array.isArray(o)?o:aC(t,o)});return{calculatedDuration:e,next:l=>(i.value=s(l),i.done=l>=e,i)}}var rC=e=>e!==null;function cr(e,{repeat:t,repeatType:a="loop"},r,o=1){let i=e.filter(rC),s=o<0||t&&a!=="loop"&&t%2===1?0:i.length-1;return!s||r===void 0?i[s]:r}var oC={decay:Is,inertia:Is,tween:Xr,keyframes:Xr,spring:wi};function au(e){typeof e.type=="string"&&(e.type=oC[e.type])}var fr=class{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(t=>{this.resolve=t})}notifyFinished(){this.resolve()}then(t,a){return this.finished.then(t,a)}};var iC=e=>e/100,wa=class extends fr{constructor(t){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState={done:!1,value:void 0},this.stop=()=>{let{motionValue:a}=this.options;a&&a.updatedAt!==ue.now()&&this.tick(ue.now()),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),this.options.onStop?.())},this.options=t,this.initAnimation(),this.play(),t.autoplay===!1&&this.pause()}initAnimation(){let{options:t}=this;au(t);let{type:a=Xr,repeat:r=0,repeatDelay:o=0,repeatType:i,velocity:n=0}=t,{keyframes:s}=t,l=a||Xr;l!==Xr&&typeof s[0]!="number"&&(this.mixKeyframes=Ot(iC,Jd(s[0],s[1])),s=[0,100]);let d=l({...t,keyframes:s});i==="mirror"&&(this.mirroredGenerator=l({...t,keyframes:[...s].reverse(),velocity:-n})),d.calculatedDuration===null&&(d.calculatedDuration=bi(d));let{calculatedDuration:u}=d;this.calculatedDuration=u,this.resolvedDuration=u+o,this.totalDuration=this.resolvedDuration*(r+1)-o,this.generator=d}updateTime(t){let a=Math.round(t-this.startTime)*this.playbackSpeed;this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=a}tick(t,a=!1){let{generator:r,totalDuration:o,mixKeyframes:i,mirroredGenerator:n,resolvedDuration:s,calculatedDuration:l}=this;if(this.startTime===null)return r.next(0);let{delay:d=0,keyframes:u,repeat:p,repeatType:m,repeatDelay:y,type:v,onUpdate:w,finalKeyframe:k}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,t):this.speed<0&&(this.startTime=Math.min(t-o/this.speed,this.startTime)),a?this.currentTime=t:this.updateTime(t);let h=this.currentTime-d*(this.playbackSpeed>=0?1:-1),g=this.playbackSpeed>=0?h<0:h>o;this.currentTime=Math.max(h,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=o);let x=this.currentTime,b=r;if(p){let I=Math.min(this.currentTime,o)/s,V=Math.floor(I),M=I%1;!M&&I>=1&&(M=1),M===1&&V--,V=Math.min(V,p+1),!!(V%2)&&(m==="reverse"?(M=1-M,y&&(M-=y/s)):m==="mirror"&&(b=n)),x=Se(0,1,M)*s}let S;g?(this.delayState.value=u[0],S=this.delayState):S=b.next(x),i&&!g&&(S.value=i(S.value));let{done:P}=S;!g&&l!==null&&(P=this.playbackSpeed>=0?this.currentTime>=o:this.currentTime<=0);let C=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&P);return C&&v!==Is&&(S.value=cr(u,this.options,k,this.speed)),w&&w(S.value),C&&this.finish(),S}then(t,a){return this.finished.then(t,a)}get duration(){return Me(this.calculatedDuration)}get iterationDuration(){let{delay:t=0}=this.options||{};return this.duration+Me(t)}get time(){return Me(this.currentTime)}set time(t){t=xe(t),this.currentTime=t,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=t:this.driver&&(this.startTime=this.driver.now()-t/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state="paused",this.holdTime=t,this.tick(t))}getGeneratorVelocity(){let t=this.currentTime;if(t<=0)return this.options.velocity||0;if(this.generator.velocity)return this.generator.velocity(t);let a=this.generator.next(t).value;return tu(r=>this.generator.next(r).value,t,a)}get speed(){return this.playbackSpeed}set speed(t){let a=this.playbackSpeed!==t;a&&this.driver&&this.updateTime(ue.now()),this.playbackSpeed=t,a&&this.driver&&(this.time=Me(this.currentTime))}play(){if(this.isStopped)return;let{driver:t=uy,startTime:a}=this.options;this.driver||(this.driver=t(o=>this.tick(o))),this.options.onPlay?.();let r=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=r):this.holdTime!==null?this.startTime=r-this.holdTime:this.startTime||(this.startTime=a??r),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(ue.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){this.notifyFinished(),this.teardown(),this.state="finished",this.options.onComplete?.()}cancel(){this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),this.options.onCancel?.()}teardown(){this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(t){return this.startTime=0,this.tick(t,!0)}attachTimeline(t){return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),this.driver?.stop(),t.observe(this)}};function xy(e){for(let t=1;t<e.length;t++)e[t]??(e[t]=e[t-1])}var Yr=e=>e*180/Math.PI,sm=e=>{let t=Yr(Math.atan2(e[1],e[0]));return lm(t)},nC={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:e=>(Math.abs(e[0])+Math.abs(e[3]))/2,rotate:sm,rotateZ:sm,skewX:e=>Yr(Math.atan(e[1])),skewY:e=>Yr(Math.atan(e[2])),skew:e=>(Math.abs(e[1])+Math.abs(e[2]))/2},lm=e=>(e=e%360,e<0&&(e+=360),e),vy=sm,yy=e=>Math.sqrt(e[0]*e[0]+e[1]*e[1]),by=e=>Math.sqrt(e[4]*e[4]+e[5]*e[5]),sC={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:yy,scaleY:by,scale:e=>(yy(e)+by(e))/2,rotateX:e=>lm(Yr(Math.atan2(e[6],e[5]))),rotateY:e=>lm(Yr(Math.atan2(-e[2],e[0]))),rotateZ:vy,rotate:vy,skewX:e=>Yr(Math.atan(e[4])),skewY:e=>Yr(Math.atan(e[1])),skew:e=>(Math.abs(e[1])+Math.abs(e[4]))/2};function ru(e){return e.includes("scale")?1:0}function ou(e,t){if(!e||e==="none")return ru(t);let a=e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u),r,o;if(a)r=sC,o=a;else{let s=e.match(/^matrix\(([-\d.e\s,]+)\)$/u);r=nC,o=s}if(!o)return ru(t);let i=r[t],n=o[1].split(",").map(lC);return typeof i=="function"?i(n):n[i]}var wy=(e,t)=>{let{transform:a="none"}=getComputedStyle(e);return ou(a,t)};function lC(e){return parseFloat(e.trim())}var Jt=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],kt=new Set([...Jt,"pathRotation"]);var dm=e=>e===Qt||e===R,dC=new Set(["x","y","z"]),uC=Jt.filter(e=>!dC.has(e));function Ly(e){let t=[];return uC.forEach(a=>{let r=e.getValue(a);r!==void 0&&(t.push([a,r.get()]),r.set(a.startsWith("scale")?1:0))}),t}var La={width:({x:e},{paddingLeft:t="0",paddingRight:a="0",boxSizing:r})=>{let o=e.max-e.min;return r==="border-box"?o:o-parseFloat(t)-parseFloat(a)},height:({y:e},{paddingTop:t="0",paddingBottom:a="0",boxSizing:r})=>{let o=e.max-e.min;return r==="border-box"?o:o-parseFloat(t)-parseFloat(a)},top:(e,{top:t})=>parseFloat(t),left:(e,{left:t})=>parseFloat(t),bottom:({y:e},{top:t})=>parseFloat(t)+(e.max-e.min),right:({x:e},{left:t})=>parseFloat(t)+(e.max-e.min),x:(e,{transform:t})=>ou(t,"x"),y:(e,{transform:t})=>ou(t,"y")};La.translateX=La.x;La.translateY=La.y;var Qr=new Set,um=!1,cm=!1,fm=!1;function ky(){if(cm){let e=Array.from(Qr).filter(r=>r.needsMeasurement),t=new Set(e.map(r=>r.element)),a=new Map;t.forEach(r=>{let o=Ly(r);o.length&&(a.set(r,o),r.render())}),e.forEach(r=>r.measureInitialState()),t.forEach(r=>{r.render();let o=a.get(r);o&&o.forEach(([i,n])=>{r.getValue(i)?.set(n)})}),e.forEach(r=>r.measureEndState()),e.forEach(r=>{r.suspendedScrollY!==void 0&&window.scrollTo(0,r.suspendedScrollY)})}cm=!1,um=!1,Qr.forEach(e=>e.complete(fm)),Qr.clear()}function Sy(){Qr.forEach(e=>{e.readKeyframes(),e.needsMeasurement&&(cm=!0)})}function Cy(){fm=!0,Sy(),ky(),fm=!1}var pr=class{constructor(t,a,r,o,i,n=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...t],this.onComplete=a,this.name=r,this.motionValue=o,this.element=i,this.isAsync=n}scheduleResolve(){this.state="scheduled",this.isAsync?(Qr.add(this),um||(um=!0,N.read(Sy),N.resolveKeyframes(ky))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:t,name:a,element:r,motionValue:o}=this;if(t[0]===null){let i=o?.get(),n=t[t.length-1];if(i!==void 0)t[0]=i;else if(r&&a){let s=r.readValue(a,n);s!=null&&(t[0]=s)}t[0]===void 0&&(t[0]=n),o&&i===void 0&&o.set(t[0])}xy(t)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(t=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,t),Qr.delete(this)}cancel(){this.state==="scheduled"&&(Qr.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}};var Iy=e=>e.startsWith("--");function iu(e,t,a){Iy(t)?e.style.setProperty(t,a):e.style[t]=a}var Py={};function nu(e,t){let a=fs(e);return()=>Py[t]??a()}var Ty=nu(()=>window.ScrollTimeline!==void 0,"scrollTimeline");var su=nu(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing");var Zr=([e,t,a,r])=>`cubic-bezier(${e}, ${t}, ${a}, ${r})`;var pm={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Zr([0,.65,.55,1]),circOut:Zr([.55,0,1,.45]),backIn:Zr([.31,.01,.66,-.59]),backOut:Zr([.33,1.53,.69,.99])};function mm(e,t){if(e)return typeof e=="function"?su()?eu(e,t):"ease-out":bs(e)?Zr(e):Array.isArray(e)?e.map(a=>mm(a,t)||pm.easeOut):pm[e]}function Ay(e,t,a,{delay:r=0,duration:o=300,repeat:i=0,repeatType:n="loop",ease:s="easeOut",times:l}={},d=void 0){let u={[t]:a};l&&(u.offset=l);let p=mm(s,o);Array.isArray(p)&&(u.easing=p);let m={delay:r,duration:o,easing:Array.isArray(p)?"linear":p,fill:"both",iterations:i+1,direction:n==="reverse"?"alternate":"normal"};return d&&(m.pseudoElement=d),e.animate(u,m)}function lu(e){return typeof e=="function"&&"applyToOptions"in e}function My({type:e,...t}){return lu(e)&&su()?e.applyToOptions(t):(t.duration??(t.duration=300),t.ease??(t.ease="easeOut"),t)}var Li=class extends fr{constructor(t){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!t)return;let{element:a,name:r,keyframes:o,pseudoElement:i,allowFlatten:n=!1,finalKeyframe:s,onComplete:l}=t;this.isPseudoElement=!!i,this.allowFlatten=n,this.options=t,wt(typeof t.type!="string",`Mini animate() doesn't support "type" as a string.`,"mini-spring");let d=My(t);this.animation=Ay(a,r,o,d,i),d.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!i){let u=cr(o,this.options,s,this.speed);this.updateMotionValue&&this.updateMotionValue(u),iu(a,r,u),this.animation.cancel()}l?.(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){this.animation.finish?.()}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;let{state:t}=this;t==="idle"||t==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){let t=this.options?.element;!this.isPseudoElement&&t?.isConnected&&this.animation.commitStyles?.()}get duration(){let t=this.animation.effect?.getComputedTiming?.().duration||0;return Me(Number(t))}get iterationDuration(){let{delay:t=0}=this.options||{};return this.duration+Me(t)}get time(){return Me(Number(this.animation.currentTime)||0)}set time(t){let a=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=xe(t),a&&this.animation.pause()}get speed(){return this.animation.playbackRate}set speed(t){t<0&&(this.finishedTime=null),this.animation.playbackRate=t}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(t){this.manualStartTime=this.animation.startTime=t}attachTimeline({timeline:t,rangeStart:a,rangeEnd:r,observe:o}){return this.allowFlatten&&this.animation.effect?.updateTiming({easing:"linear"}),this.animation.onfinish=null,t&&Ty()?(this.animation.timeline=t,a&&(this.animation.rangeStart=a),r&&(this.animation.rangeEnd=r),de):o(this)}};var Dy={anticipate:hs,backInOut:ms,circInOut:vs};function cC(e){return e in Dy}function Ry(e){typeof e.ease=="string"&&cC(e.ease)&&(e.ease=Dy[e.ease])}var hm=10,du=class extends Li{constructor(t){Ry(t),au(t),super(t),t.startTime!==void 0&&t.autoplay!==!1&&(this.startTime=t.startTime),this.options=t}updateMotionValue(t){let{motionValue:a,onUpdate:r,onComplete:o,element:i,...n}=this.options;if(!a)return;if(t!==void 0){a.set(t);return}let s=new wa({...n,autoplay:!1}),l=Math.max(hm,ue.now()-this.startTime),d=Se(0,hm,l-hm),u=s.sample(l).value,{name:p}=this.options;i&&p&&iu(i,p,u),a.setWithVelocity(s.sample(Math.max(0,l-d)).value,u,d),s.stop()}};var gm=(e,t)=>t==="zIndex"?!1:!!(typeof e=="number"||Array.isArray(e)||typeof e=="string"&&(Ce.test(e)||e==="0")&&!e.startsWith("url("));function fC(e){let t=e[0];if(e.length===1)return!0;for(let a=0;a<e.length;a++)if(e[a]!==t)return!0}function Ey(e,t,a,r){let o=e[0];if(o===null)return!1;if(t==="display"||t==="visibility")return!0;let i=e[e.length-1],n=gm(o,t),s=gm(i,t);return va(n===s,`You are trying to animate ${t} from "${o}" to "${i}". "${n?i:o}" is not an animatable value.`,"value-not-animatable"),!n||!s?!1:fC(e)||(a==="spring"||lu(a))&&r}function Ps(e){e.duration=0,e.type="keyframes"}var uu=new Set(["opacity","clipPath","filter","transform"]);var pC=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;function Fy(e){for(let t=0;t<e.length;t++)if(typeof e[t]=="string"&&pC.test(e[t]))return!0;return!1}var mC=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),hC=fs(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));function By(e){let{motionValue:t,name:a,repeatDelay:r,repeatType:o,damping:i,type:n,keyframes:s}=e;if(!(t?.owner?.current instanceof HTMLElement))return!1;let{onUpdate:d,transformTemplate:u}=t.owner.getProps();return hC()&&a&&(uu.has(a)||mC.has(a)&&Fy(s))&&(a!=="transform"||!u)&&!d&&!r&&o!=="mirror"&&i!==0&&n!=="inertia"}var gC=40,cu=class extends fr{constructor({autoplay:t=!0,delay:a=0,type:r="keyframes",repeat:o=0,repeatDelay:i=0,repeatType:n="loop",keyframes:s,name:l,motionValue:d,element:u,...p}){super(),this.stop=()=>{this._animation&&(this._animation.stop(),this.stopTimeline?.()),this.keyframeResolver?.cancel()},this.createdAt=ue.now();let m={autoplay:t,delay:a,type:r,repeat:o,repeatDelay:i,repeatType:n,name:l,motionValue:d,element:u,...p},y=u?.KeyframeResolver||pr;this.keyframeResolver=new y(s,(v,w,k)=>this.onKeyframesResolved(v,w,m,!k),l,d,u),this.keyframeResolver?.scheduleResolve()}onKeyframesResolved(t,a,r,o){this.keyframeResolver=void 0;let{name:i,type:n,velocity:s,delay:l,isHandoff:d,onUpdate:u}=r;this.resolvedAt=ue.now();let p=!0;Ey(t,i,n,s)||(p=!1,(Ge.instantAnimations||!l)&&u?.(cr(t,r,a)),t[0]=t[t.length-1],Ps(r),r.repeat=0);let y={startTime:o?this.resolvedAt?this.resolvedAt-this.createdAt>gC?this.resolvedAt:this.createdAt:this.createdAt:void 0,finalKeyframe:a,...r,keyframes:t},v=p&&!d&&By(y),w=y.motionValue?.owner?.current,k;if(v)try{k=new du({...y,element:w})}catch{k=new wa(y)}else k=new wa(y);k.finished.then(()=>{this.notifyFinished()}).catch(de),this.pendingTimeline&&(this.stopTimeline=k.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=k}get finished(){return this._animation?this.animation.finished:this._finished}then(t,a){return this.finished.finally(t).then(()=>{})}get animation(){return this._animation||(this.keyframeResolver?.resume(),Cy()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(t){this.animation.time=t}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(t){this.animation.speed=t}get startTime(){return this.animation.startTime}attachTimeline(t){return this._animation?this.stopTimeline=this.animation.attachTimeline(t):this.pendingTimeline=t,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){this._animation&&this.animation.cancel(),this.keyframeResolver?.cancel()}};function fu(e,t,a,r=0,o=1){let i=Array.from(e).sort((d,u)=>d.sortNodePosition(u)).indexOf(t),n=e.size,s=(n-1)*r;return typeof a=="function"?a(i,n):o===1?i*r:s-i*r}var Vy=30,xC=e=>!isNaN(parseFloat(e)),Oy={current:void 0},xm=class{constructor(t,a={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=r=>{let o=ue.now();if(this.updatedAt!==o&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(r),this.current!==this.prev&&(this.events.change?.notify(this.current),this.dependents))for(let i of this.dependents)i.dirty()},this.hasAnimated=!1,this.setCurrent(t),this.owner=a.owner}setCurrent(t){this.current=t,this.updatedAt=ue.now(),this.canTrackVelocity===null&&t!==void 0&&(this.canTrackVelocity=xC(this.current))}setPrevFrameValue(t=this.current){this.prevFrameValue=t,this.prevUpdatedAt=this.updatedAt}onChange(t){return this.on("change",t)}on(t,a){this.events[t]||(this.events[t]=new ya);let r=this.events[t].add(a);return t==="change"?()=>{r(),N.read(()=>{this.events.change.getSize()||this.stop()})}:r}clearListeners(){for(let t in this.events)this.events[t].clear()}attach(t,a){this.passiveEffect=t,this.stopPassiveEffect=a}set(t){this.passiveEffect?this.passiveEffect(t,this.updateAndNotify):this.updateAndNotify(t)}setWithVelocity(t,a,r){this.set(a),this.prev=void 0,this.prevFrameValue=t,this.prevUpdatedAt=this.updatedAt-r}jump(t,a=!0){this.updateAndNotify(t),this.prev=t,this.prevUpdatedAt=this.prevFrameValue=void 0,a&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){this.events.change?.notify(this.current)}addDependent(t){this.dependents||(this.dependents=new Set),this.dependents.add(t)}removeDependent(t){this.dependents&&this.dependents.delete(t)}get(){return Oy.current&&Oy.current.push(this),this.current}getPrevious(){return this.prev}getVelocity(){let t=ue.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||t-this.updatedAt>Vy)return 0;let a=Math.min(this.updatedAt-this.prevUpdatedAt,Vy);return ps(parseFloat(this.current)-parseFloat(this.prevFrameValue),a)}start(t){return this.stop(),new Promise(a=>{this.hasAnimated=!0,this.animation=t(a),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.dependents?.clear(),this.events.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}};function Nt(e,t){return new xm(e,t)}function pu(e,t){if(e?.inherit&&t){let{inherit:a,...r}=e;return{...t,...r}}return e}function ki(e,t){let a=e?.[t]??e?.default??e;return a!==e?pu(a,e):a}var vC={type:"spring",stiffness:500,damping:25,restSpeed:10},yC=e=>({type:"spring",stiffness:550,damping:e===0?2*Math.sqrt(550):30,restSpeed:10}),bC={type:"keyframes",duration:.8},wC={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},Ny=(e,{keyframes:t})=>t.length>2?bC:kt.has(e)?e.startsWith("scale")?yC(t[1]):vC:wC;var LC=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed"]);function zy(e){for(let t in e)if(!LC.has(t))return!0;return!1}var Jr=(e,t,a,r={},o,i)=>n=>{let s=ki(r,e)||{},l=s.delay||r.delay||0,{elapsed:d=0}=r;d=d-xe(l);let u={keyframes:Array.isArray(a)?a:[null,a],ease:"easeOut",velocity:t.getVelocity(),...s,delay:-d,onUpdate:m=>{t.set(m),s.onUpdate&&s.onUpdate(m)},onComplete:()=>{n(),s.onComplete&&s.onComplete()},name:e,motionValue:t,element:i?void 0:o};zy(s)||Object.assign(u,Ny(e,u)),u.duration&&(u.duration=xe(u.duration)),u.repeatDelay&&(u.repeatDelay=xe(u.repeatDelay)),u.from!==void 0&&(u.keyframes[0]=u.from);let p=!1;if((u.type===!1||u.duration===0&&!u.repeatDelay)&&(Ps(u),u.delay===0&&(p=!0)),(Ge.instantAnimations||Ge.skipAnimations||o?.shouldSkipAnimations||s.skipAnimations)&&(p=!0,Ps(u),u.delay=0),u.allowFlatten=!s.type&&!s.ease,p&&!i&&t.get()!==void 0){let m=cr(u.keyframes,s);if(m!==void 0){N.update(()=>{u.onUpdate(m),u.onComplete()});return}}return s.isSync?new wa(u):new cu(u)};var kC=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function SC(e){let t=kC.exec(e);if(!t)return[,];let[,a,r,o]=t;return[`--${a??r}`,o]}var CC=4;function vm(e,t,a=1){wt(a<=CC,`Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`,"max-css-var-depth");let[r,o]=SC(e);if(!r)return;let i=window.getComputedStyle(t).getPropertyValue(r);if(i){let n=i.trim();return ds(n)?parseFloat(n):n}return gi(o)?vm(o,t,a+1):o}function Uy(e){let t=[{},{}];return e?.values.forEach((a,r)=>{t[0][r]=a.get(),t[1][r]=a.getVelocity()}),t}function eo(e,t,a,r){if(typeof t=="function"){let[o,i]=Uy(r);t=t(a!==void 0?a:e.custom,o,i)}if(typeof t=="string"&&(t=e.variants&&e.variants[t]),typeof t=="function"){let[o,i]=Uy(r);t=t(a!==void 0?a:e.custom,o,i)}return t}function ut(e,t,a){let r=e.getProps();return eo(r,t,a!==void 0?a:r.custom,e)}var mu=new Set(["width","height","top","left","right","bottom",...Jt]);var Ts=e=>Array.isArray(e);function IC(e,t,a){e.hasValue(t)?e.getValue(t).set(a):e.addValue(t,Nt(a))}function PC(e){return Ts(e)?e[e.length-1]||0:e}function Hy(e,t){let a=ut(e,t),{transitionEnd:r={},transition:o={},...i}=a||{};i={...i,...r};for(let n in i){let s=PC(i[n]);IC(e,n,s)}}var $=e=>!!(e&&e.getVelocity);function qy(e){return!!($(e)&&e.add)}function Si(e,t){let a=e.getValue("willChange");if(qy(a))return a.add(t);if(!a&&Ge.WillChange){let r=new Ge.WillChange("auto");e.addValue("willChange",r),r.add(t)}}function Ci(e){return e.replace(/([A-Z])/g,t=>`-${t.toLowerCase()}`)}var _y="framerAppearId",As="data-"+Ci(_y);function hu(e){return e.props[As]}function TC({protectedKeys:e,needsAnimating:t},a){let r=e.hasOwnProperty(a)&&t[a]!==!0;return t[a]=!1,r}function gu(e,t,{delay:a=0,transitionOverride:r,type:o}={}){let{transition:i,transitionEnd:n,...s}=t,l=e.getDefaultTransition();i=i?pu(i,l):l;let d=i?.reduceMotion,u=i?.skipAnimations;r&&(i=r);let p=[],m=o&&e.animationState&&e.animationState.getState()[o],y=i?.path;y&&y.animateVisualElement(e,s,i,a,p);for(let v in s){let w=e.getValue(v,e.latestValues[v]??null),k=s[v];if(k===void 0||m&&TC(m,v))continue;let h={delay:a,...ki(i||{},v)};u&&(h.skipAnimations=!0);let g=w.get();if(g!==void 0&&!w.isAnimating()&&!Array.isArray(k)&&k===g&&!h.velocity){N.update(()=>w.set(k));continue}let x=!1;if(window.MotionHandoffAnimation){let P=hu(e);if(P){let C=window.MotionHandoffAnimation(P,v,N);C!==null&&(h.startTime=C,x=!0)}}Si(e,v);let b=d??e.shouldReduceMotion;w.start(Jr(v,w,k,b&&mu.has(v)?{type:!1}:h,e,x));let S=w.animation;S&&p.push(S)}if(n){let v=()=>N.update(()=>{n&&Hy(e,n)});p.length?Promise.all(p).then(v):v()}return p}function xu(e,t,a={}){let r=ut(e,t,a.type==="exit"?e.presenceContext?.custom:void 0),{transition:o=e.getDefaultTransition()||{}}=r||{};a.transitionOverride&&(o=a.transitionOverride);let i=r?()=>Promise.all(gu(e,r,a)):()=>Promise.resolve(),n=e.variantChildren&&e.variantChildren.size?(l=0)=>{let{delayChildren:d=0,staggerChildren:u,staggerDirection:p}=o;return AC(e,t,l,d,u,p,a)}:()=>Promise.resolve(),{when:s}=o;if(s){let[l,d]=s==="beforeChildren"?[i,n]:[n,i];return l().then(()=>d())}else return Promise.all([i(),n(a.delay)])}function AC(e,t,a=0,r=0,o=0,i=1,n){let s=[];for(let l of e.variantChildren)l.notify("AnimationStart",t),s.push(xu(l,t,{...n,delay:a+(typeof r=="function"?0:r)+fu(e.variantChildren,l,r,o,i)}).then(()=>l.notify("AnimationComplete",t)));return Promise.all(s)}function jy(e,t,a={}){e.notify("AnimationStart",t);let r;if(Array.isArray(t)){let o=t.map(i=>xu(e,i,a));r=Promise.all(o)}else if(typeof t=="string")r=xu(e,t,a);else{let o=typeof t=="function"?ut(e,t,a.custom):t;r=Promise.all(gu(e,o,a))}return r.then(()=>{e.notify("AnimationComplete",t)})}var Wy={test:e=>e==="auto",parse:e=>e};var vu=e=>t=>t.test(e);var ym=[Qt,R,Ue,Lt,em,Jp,Wy],bm=e=>ym.find(vu(e));function Gy(e){return typeof e=="number"?e===0:e!==null?e==="none"||e==="0"||cs(e):!0}var MC=new Set(["brightness","contrast","saturate","opacity"]);function DC(e){let[t,a]=e.slice(0,-1).split("(");if(t==="drop-shadow")return e;let[r]=a.match(xi)||[];if(!r)return e;let o=a.replace(r,""),i=MC.has(t)?1:0;return r!==a&&(i*=100),t+"("+i+o+")"}var RC=/\b([a-z-]*)\(.*?\)/gu,Ms={...Ce,getAnimatableNone:e=>{let t=e.match(RC);return t?t.map(DC).join(" "):e}};var Ds={...Ce,getAnimatableNone:e=>{let t=Ce.parse(e);return Ce.createTransformer(e)(t.map(r=>typeof r=="number"?0:typeof r=="object"?{...r,alpha:1}:r))}};var wm={...Qt,transform:Math.round};var $y={rotate:Lt,pathRotation:Lt,rotateX:Lt,rotateY:Lt,rotateZ:Lt,scale:ks,scaleX:ks,scaleY:ks,scaleZ:ks,skew:Lt,skewX:Lt,skewY:Lt,distance:R,translateX:R,translateY:R,translateZ:R,x:R,y:R,z:R,perspective:R,transformPerspective:R,opacity:ba,originX:Yd,originY:Yd,originZ:R};var to={borderWidth:R,borderTopWidth:R,borderRightWidth:R,borderBottomWidth:R,borderLeftWidth:R,borderRadius:R,borderTopLeftRadius:R,borderTopRightRadius:R,borderBottomRightRadius:R,borderBottomLeftRadius:R,width:R,maxWidth:R,height:R,maxHeight:R,top:R,right:R,bottom:R,left:R,inset:R,insetBlock:R,insetBlockStart:R,insetBlockEnd:R,insetInline:R,insetInlineStart:R,insetInlineEnd:R,padding:R,paddingTop:R,paddingRight:R,paddingBottom:R,paddingLeft:R,paddingBlock:R,paddingBlockStart:R,paddingBlockEnd:R,paddingInline:R,paddingInlineStart:R,paddingInlineEnd:R,margin:R,marginTop:R,marginRight:R,marginBottom:R,marginLeft:R,marginBlock:R,marginBlockStart:R,marginBlockEnd:R,marginInline:R,marginInlineStart:R,marginInlineEnd:R,fontSize:R,backgroundPositionX:R,backgroundPositionY:R,...$y,zIndex:wm,fillOpacity:ba,strokeOpacity:ba,numOctaves:wm};var EC={...to,color:oe,backgroundColor:oe,outlineColor:oe,fill:oe,stroke:oe,borderColor:oe,borderTopColor:oe,borderRightColor:oe,borderBottomColor:oe,borderLeftColor:oe,filter:Ms,WebkitFilter:Ms,mask:Ds,WebkitMask:Ds},yu=e=>EC[e];var FC=new Set([Ms,Ds]);function bu(e,t){let a=yu(e);return FC.has(a)||(a=Ce),a.getAnimatableNone?a.getAnimatableNone(t):void 0}var BC=new Set(["auto","none","0"]);function Ky(e,t,a){let r=0,o;for(;r<e.length&&!o;){let i=e[r];typeof i=="string"&&!BC.has(i)&&ur(i).values.length&&(o=e[r]),r++}if(o&&a)for(let i of t)e[i]=bu(a,o)}var wu=class extends pr{constructor(t,a,r,o,i){super(t,a,r,o,i,!0)}readKeyframes(){let{unresolvedKeyframes:t,element:a,name:r}=this;if(!a||!a.current)return;super.readKeyframes();for(let u=0;u<t.length;u++){let p=t[u];if(typeof p=="string"&&(p=p.trim(),gi(p))){let m=vm(p,a.current);m!==void 0&&(t[u]=m),u===t.length-1&&(this.finalKeyframe=p)}}if(this.resolveNoneKeyframes(),!mu.has(r)||t.length!==2)return;let[o,i]=t,n=bm(o),s=bm(i),l=Qp(o),d=Qp(i);if(l!==d&&La[r]){this.needsMeasurement=!0;return}if(n!==s)if(dm(n)&&dm(s))for(let u=0;u<t.length;u++){let p=t[u];typeof p=="string"&&(t[u]=parseFloat(p))}else La[r]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){let{unresolvedKeyframes:t,name:a}=this,r=[];for(let o=0;o<t.length;o++)(t[o]===null||Gy(t[o]))&&r.push(o);r.length&&Ky(t,r,a)}measureInitialState(){let{element:t,unresolvedKeyframes:a,name:r}=this;if(!t||!t.current)return;r==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=La[r](t.measureViewportBox(),window.getComputedStyle(t.current)),a[0]=this.measuredOrigin;let o=a[a.length-1];o!==void 0&&t.getValue(r,o).jump(o,!1)}measureEndState(){let{element:t,name:a,unresolvedKeyframes:r}=this;if(!t||!t.current)return;let o=t.getValue(a);o&&o.jump(this.measuredOrigin,!1);let i=r.length-1,n=r[i];r[i]=La[a](t.measureViewportBox(),window.getComputedStyle(t.current)),n!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=n),this.removedTransforms?.length&&this.removedTransforms.forEach(([s,l])=>{t.getValue(s).set(l)}),this.resolveNoneKeyframes()}};var Rs=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"];function Lu(e,t,a){if(e==null)return[];if(e instanceof EventTarget)return[e];if(typeof e=="string"){let r=document;t&&(r=t.current);let o=a?.[e]??r.querySelectorAll(e);return o?Array.from(o):[]}return Array.from(e).filter(r=>r!=null)}var Es=(e,t)=>t&&typeof e=="number"?t.transform(e):e;function ao(e){return us(e)&&"offsetHeight"in e&&!("ownerSVGElement"in e)}var{schedule:ro,cancel:VC}=Gd(queueMicrotask,!1);var St={x:!1,y:!1};function ku(){return St.x||St.y}function Lm(e){return e==="x"||e==="y"?St[e]?null:(St[e]=!0,()=>{St[e]=!1}):St.x||St.y?null:(St.x=St.y=!0,()=>{St.x=St.y=!1})}function Su(e,t){let a=Lu(e),r=new AbortController,o={passive:!0,...t,signal:r.signal};return[a,o,()=>r.abort()]}function OC(e){return!(e.pointerType==="touch"||ku())}function km(e,t,a={}){let[r,o,i]=Su(e,a);return r.forEach(n=>{let s=!1,l=!1,d,u=()=>{n.removeEventListener("pointerleave",v)},p=k=>{d&&(d(k),d=void 0),u()},m=k=>{s=!1,window.removeEventListener("pointerup",m),window.removeEventListener("pointercancel",m),l&&(l=!1,p(k))},y=()=>{s=!0,window.addEventListener("pointerup",m,o),window.addEventListener("pointercancel",m,o)},v=k=>{if(k.pointerType!=="touch"){if(s){l=!0;return}p(k)}},w=k=>{if(!OC(k))return;l=!1;let h=t(n,k);typeof h=="function"&&(d=h,n.addEventListener("pointerleave",v,o))};n.addEventListener("pointerenter",w,o),n.addEventListener("pointerdown",y,o)}),i}var Sm=(e,t)=>t?e===t?!0:Sm(e,t.parentElement):!1;var oo=e=>e.pointerType==="mouse"?typeof e.button!="number"||e.button<=0:e.isPrimary!==!1;var NC=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function Cm(e){return NC.has(e.tagName)||e.isContentEditable===!0}var zC=new Set(["INPUT","SELECT","TEXTAREA"]);function Im(e){return zC.has(e.tagName)||e.isContentEditable===!0}var Ii=new WeakSet;function Xy(e){return t=>{t.key==="Enter"&&e(t)}}function Pm(e,t){e.dispatchEvent(new PointerEvent("pointer"+t,{isPrimary:!0,bubbles:!0}))}var Yy=(e,t)=>{let a=e.currentTarget;if(!a)return;let r=Xy(()=>{if(Ii.has(a))return;Pm(a,"down");let o=Xy(()=>{Pm(a,"up")}),i=()=>Pm(a,"cancel");a.addEventListener("keyup",o,t),a.addEventListener("blur",i,t)});a.addEventListener("keydown",r,t),a.addEventListener("blur",()=>a.removeEventListener("keydown",r),t)};function Qy(e){return oo(e)&&!ku()}var Zy=new WeakSet;function Tm(e,t,a={}){let[r,o,i]=Su(e,a),n=s=>{let l=s.currentTarget;if(!Qy(s)||Zy.has(s))return;Ii.add(l),a.stopPropagation&&Zy.add(s);let d=t(l,s),u={...o,capture:!0},p=(v,w)=>{window.removeEventListener("pointerup",m,u),window.removeEventListener("pointercancel",y,u),Ii.has(l)&&Ii.delete(l),Qy(v)&&typeof d=="function"&&d(v,{success:w})},m=v=>{p(v,l===window||l===document||a.useGlobalTarget||Sm(l,v.target))},y=v=>{p(v,!1)};window.addEventListener("pointerup",m,u),window.addEventListener("pointercancel",y,u)};return r.forEach(s=>{(a.useGlobalTarget?window:s).addEventListener("pointerdown",n,o),ao(s)&&(s.addEventListener("focus",d=>Yy(d,o)),!Cm(s)&&!s.hasAttribute("tabindex")&&(s.tabIndex=0))}),i}function Pi(e){return us(e)&&"ownerSVGElement"in e}var Cu=new WeakMap,Iu,Jy=(e,t,a)=>(r,o)=>o&&o[0]?o[0][e+"Size"]:Pi(r)&&"getBBox"in r?r.getBBox()[t]:r[a],UC=Jy("inline","width","offsetWidth"),HC=Jy("block","height","offsetHeight");function qC({target:e,borderBoxSize:t}){Cu.get(e)?.forEach(a=>{a(e,{get width(){return UC(e,t)},get height(){return HC(e,t)}})})}function _C(e){e.forEach(qC)}function jC(){typeof ResizeObserver>"u"||(Iu=new ResizeObserver(_C))}function e1(e,t){Iu||jC();let a=Lu(e);return a.forEach(r=>{let o=Cu.get(r);o||(o=new Set,Cu.set(r,o)),o.add(t),Iu?.observe(r)}),()=>{a.forEach(r=>{let o=Cu.get(r);o?.delete(t),o?.size||Iu?.unobserve(r)})}}var Pu=new Set,Ti;function WC(){Ti=()=>{let e={get width(){return window.innerWidth},get height(){return window.innerHeight}};Pu.forEach(t=>t(e))},window.addEventListener("resize",Ti)}function t1(e){return Pu.add(e),Ti||WC(),()=>{Pu.delete(e),!Pu.size&&typeof Ti=="function"&&(window.removeEventListener("resize",Ti),Ti=void 0)}}function Tu(e,t){return typeof e=="function"?t1(e):e1(e,t)}var io={value:null,addProjectionMetrics:null};function a1(e){return Pi(e)&&e.tagName==="svg"}var GC=[...ym,oe,Ce],r1=e=>GC.find(vu(e));var Am=()=>({translate:0,scale:1,origin:0,originPoint:0}),mr=()=>({x:Am(),y:Am()}),Mm=()=>({min:0,max:0}),ie=()=>({x:Mm(),y:Mm()});var o1=new WeakMap;function ka(e){return e!==null&&typeof e=="object"&&typeof e.start=="function"}function ea(e){return typeof e=="string"||Array.isArray(e)}var Au=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],Fs=["initial",...Au];function hr(e){return ka(e.animate)||Fs.some(t=>ea(e[t]))}function Bs(e){return!!(hr(e)||e.variants)}function i1(e,t,a){for(let r in t){let o=t[r],i=a[r];if($(o))e.addValue(r,o);else if($(i))e.addValue(r,Nt(o,{owner:e}));else if(i!==o)if(e.hasValue(r)){let n=e.getValue(r);n.liveStyle===!0?n.jump(o):n.hasAnimated||n.set(o)}else{let n=e.getStaticValue(r);e.addValue(r,Nt(n!==void 0?n:o,{owner:e}))}}for(let r in a)t[r]===void 0&&e.removeValue(r);return t}var gr={current:null},no={current:!1};var $C=typeof window<"u";function Vs(){if(no.current=!0,!!$C)if(window.matchMedia){let e=window.matchMedia("(prefers-reduced-motion)"),t=()=>gr.current=e.matches;e.addEventListener("change",t),t()}else gr.current=!1}var n1=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"],Mu={};function Ns(e){Mu=e}function Dm(){return Mu}var Os=class{scrapeMotionValuesFromProps(t,a,r){return{}}constructor({parent:t,props:a,presenceContext:r,reducedMotionConfig:o,skipAnimations:i,blockInitialAnimation:n,visualState:s},l={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=pr,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{let y=ue.now();this.renderScheduledAt<y&&(this.renderScheduledAt=y,N.render(this.render,!1,!0))};let{latestValues:d,renderState:u}=s;this.latestValues=d,this.baseTarget={...d},this.initialValues=a.initial?{...d}:{},this.renderState=u,this.parent=t,this.props=a,this.presenceContext=r,this.depth=t?t.depth+1:0,this.reducedMotionConfig=o,this.skipAnimationsConfig=i,this.options=l,this.blockInitialAnimation=!!n,this.isControllingVariants=hr(a),this.isVariantNode=Bs(a),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(t&&t.current);let{willChange:p,...m}=this.scrapeMotionValuesFromProps(a,{},this);for(let y in m){let v=m[y];d[y]!==void 0&&$(v)&&v.set(d[y])}}mount(t){if(this.hasBeenMounted)for(let a in this.initialValues)this.values.get(a)?.jump(this.initialValues[a]),this.latestValues[a]=this.initialValues[a];this.current=t,o1.set(t,this),this.projection&&!this.projection.instance&&this.projection.mount(t),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((a,r)=>this.bindToMotionValue(r,a)),this.reducedMotionConfig==="never"?this.shouldReduceMotion=!1:this.reducedMotionConfig==="always"?this.shouldReduceMotion=!0:(no.current||Vs(),this.shouldReduceMotion=gr.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,this.parent?.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){this.projection&&this.projection.unmount(),tt(this.notifyUpdate),tt(this.render),this.valueSubscriptions.forEach(t=>t()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent?.removeChild(this);for(let t in this.events)this.events[t].clear();for(let t in this.features){let a=this.features[t];a&&(a.unmount(),a.isMounted=!1)}this.current=null}addChild(t){this.children.add(t),this.enteringChildren??(this.enteringChildren=new Set),this.enteringChildren.add(t)}removeChild(t){this.children.delete(t),this.enteringChildren&&this.enteringChildren.delete(t)}bindToMotionValue(t,a){if(this.valueSubscriptions.has(t)&&this.valueSubscriptions.get(t)(),a.accelerate&&uu.has(t)&&this.current instanceof HTMLElement){let{factory:n,keyframes:s,times:l,ease:d,duration:u}=a.accelerate,p=new Li({element:this.current,name:t,keyframes:s,times:l,ease:d,duration:xe(u)}),m=n(p);this.valueSubscriptions.set(t,()=>{m(),p.cancel()});return}let r=kt.has(t);r&&this.onBindTransform&&this.onBindTransform();let o=a.on("change",n=>{this.latestValues[t]=n,this.props.onUpdate&&N.preRender(this.notifyUpdate),r&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()}),i;typeof window<"u"&&window.MotionCheckAppearSync&&(i=window.MotionCheckAppearSync(this,t,a)),this.valueSubscriptions.set(t,()=>{o(),i&&i()})}sortNodePosition(t){return!this.current||!this.sortInstanceNodePosition||this.type!==t.type?0:this.sortInstanceNodePosition(this.current,t.current)}updateFeatures(){let t="animation";for(t in Mu){let a=Mu[t];if(!a)continue;let{isEnabled:r,Feature:o}=a;if(!this.features[t]&&o&&r(this.props)&&(this.features[t]=new o(this)),this.features[t]){let i=this.features[t];i.isMounted?i.update():(i.mount(),i.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):ie()}getStaticValue(t){return this.latestValues[t]}setStaticValue(t,a){this.latestValues[t]=a}update(t,a){(t.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=t,this.prevPresenceContext=this.presenceContext,this.presenceContext=a;for(let r=0;r<n1.length;r++){let o=n1[r];this.propEventSubscriptions[o]&&(this.propEventSubscriptions[o](),delete this.propEventSubscriptions[o]);let i="on"+o,n=t[i];n&&(this.propEventSubscriptions[o]=this.on(o,n))}this.prevMotionValues=i1(this,this.scrapeMotionValuesFromProps(t,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(t){return this.props.variants?this.props.variants[t]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(t){let a=this.getClosestVariantNode();if(a)return a.variantChildren&&a.variantChildren.add(t),()=>a.variantChildren.delete(t)}addValue(t,a){let r=this.values.get(t);a!==r&&(r&&this.removeValue(t),this.bindToMotionValue(t,a),this.values.set(t,a),this.latestValues[t]=a.get())}removeValue(t){this.values.delete(t);let a=this.valueSubscriptions.get(t);a&&(a(),this.valueSubscriptions.delete(t)),delete this.latestValues[t],this.removeValueFromRenderState(t,this.renderState)}hasValue(t){return this.values.has(t)}getValue(t,a){if(this.props.values&&this.props.values[t])return this.props.values[t];let r=this.values.get(t);return r===void 0&&a!==void 0&&(r=Nt(a===null?void 0:a,{owner:this}),this.addValue(t,r)),r}readValue(t,a){let r=this.latestValues[t]!==void 0||!this.current?this.latestValues[t]:this.getBaseTargetFromProps(this.props,t)??this.readValueFromInstance(this.current,t,this.options);return r!=null&&(typeof r=="string"&&(ds(r)||cs(r))?r=parseFloat(r):!r1(r)&&Ce.test(a)&&(r=bu(t,a)),this.setBaseTarget(t,$(r)?r.get():r)),$(r)?r.get():r}setBaseTarget(t,a){this.baseTarget[t]=a}getBaseTarget(t){let{initial:a}=this.props,r;if(typeof a=="string"||typeof a=="object"){let i=eo(this.props,a,this.presenceContext?.custom);i&&(r=i[t])}if(a&&r!==void 0)return r;let o=this.getBaseTargetFromProps(this.props,t);return o!==void 0&&!$(o)?o:this.initialValues[t]!==void 0&&r===void 0?void 0:this.baseTarget[t]}on(t,a){return this.events[t]||(this.events[t]=new ya),this.events[t].add(a)}notify(t,...a){this.events[t]&&this.events[t].notify(...a)}scheduleRenderMicrotask(){ro.render(this.render)}};var Ai=class extends Os{constructor(){super(...arguments),this.KeyframeResolver=wu}sortInstanceNodePosition(t,a){return t.compareDocumentPosition(a)&2?1:-1}getBaseTargetFromProps(t,a){let r=t.style;return r?r[a]:void 0}removeValueFromRenderState(t,{vars:a,style:r}){delete a[t],delete r[t]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);let{children:t}=this.props;$(t)&&(this.childSubscription=t.on("change",a=>{this.current&&(this.current.textContent=`${a}`)}))}};var Ie=class{constructor(t){this.isMounted=!1,this.node=t}update(){}};function zs({top:e,left:t,right:a,bottom:r}){return{x:{min:t,max:a},y:{min:e,max:r}}}function Rm({x:e,y:t}){return{top:t.min,right:e.max,bottom:t.max,left:e.min}}function Em(e,t){if(!t)return e;let a=t({x:e.left,y:e.top}),r=t({x:e.right,y:e.bottom});return{top:a.y,left:a.x,bottom:r.y,right:r.x}}function Fm(e){return e===void 0||e===1}function Du({scale:e,scaleX:t,scaleY:a}){return!Fm(e)||!Fm(t)||!Fm(a)}function Sa(e){return Du(e)||Bm(e)||e.z||e.rotate||e.rotateX||e.rotateY||e.skewX||e.skewY}function Bm(e){return s1(e.x)||s1(e.y)}function s1(e){return e&&e!=="0%"}function Us(e,t,a){let r=e-a,o=t*r;return a+o}function l1(e,t,a,r,o){return o!==void 0&&(e=Us(e,o,r)),Us(e,a,r)+t}function Vm(e,t=0,a=1,r,o){e.min=l1(e.min,t,a,r,o),e.max=l1(e.max,t,a,r,o)}function Om(e,{x:t,y:a}){Vm(e.x,t.translate,t.scale,t.originPoint),Vm(e.y,a.translate,a.scale,a.originPoint)}var d1=.999999999999,u1=1.0000000000001;function p1(e,t,a,r=!1){let o=a.length;if(!o)return;t.x=t.y=1;let i,n;for(let s=0;s<o;s++){i=a[s],n=i.projectionDelta;let{visualElement:l}=i.options;l&&l.props.style&&l.props.style.display==="contents"||(r&&i.options.layoutScroll&&i.scroll&&i!==i.root&&(Ct(e.x,-i.scroll.offset.x),Ct(e.y,-i.scroll.offset.y)),n&&(t.x*=n.x.scale,t.y*=n.y.scale,Om(e,n)),r&&Sa(i.latestValues)&&Hs(e,i.latestValues,i.layout?.layoutBox))}t.x<u1&&t.x>d1&&(t.x=1),t.y<u1&&t.y>d1&&(t.y=1)}function Ct(e,t){e.min+=t,e.max+=t}function c1(e,t,a,r,o=.5){let i=z(e.min,e.max,o);Vm(e,t,a,i,r)}function f1(e,t){return typeof e=="string"?parseFloat(e)/100*(t.max-t.min):e}function Hs(e,t,a){let r=a??e;c1(e.x,f1(t.x,r.x),t.scaleX,t.scale,t.originX),c1(e.y,f1(t.y,r.y),t.scaleY,t.scale,t.originY)}function Ru(e,t){return zs(Em(e.getBoundingClientRect(),t))}function Nm(e,t,a){let r=Ru(e,a),{scroll:o}=t;return o&&(Ct(r.x,o.offset.x),Ct(r.y,o.offset.y)),r}var KC={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},XC=Jt.length;function m1(e,t,a){let r="",o=!0;for(let n=0;n<XC;n++){let s=Jt[n],l=e[s];if(l===void 0)continue;let d=!0;if(typeof l=="number")d=l===(s.startsWith("scale")?1:0);else{let u=parseFloat(l);d=s.startsWith("scale")?u===1:u===0}if(!d||a){let u=Es(l,to[s]);if(!d){o=!1;let p=KC[s]||s;r+=`${p}(${u}) `}a&&(t[s]=u)}}let i=e.pathRotation;return i&&(o=!1,r+=`rotate(${Es(i,to.pathRotation)}) `),r=r.trim(),a?r=a(t,o?"":r):o&&(r="none"),r}function so(e,t,a){let{style:r,vars:o,transformOrigin:i}=e,n=!1,s=!1;for(let l in t){let d=t[l];if(kt.has(l)){n=!0;continue}else if(Kd(l)){o[l]=d;continue}else{let u=Es(d,to[l]);l.startsWith("origin")?(s=!0,i[l]=u):r[l]=u}}if(t.transform||(n||a?r.transform=m1(t,e.transform,a):r.transform&&(r.transform="none")),s){let{originX:l="50%",originY:d="50%",originZ:u=0}=i;r.transformOrigin=`${l} ${d} ${u}`}}function Eu(e,{style:t,vars:a},r,o){let i=e.style,n;for(n in t)i[n]=t[n];o?.applyProjectionStyles(i,r);for(n in a)i.setProperty(n,a[n])}function h1(e,t){return t.max===t.min?0:e/(t.max-t.min)*100}var Mi={correct:(e,t)=>{if(!t.target)return e;if(typeof e=="string")if(R.test(e))e=parseFloat(e);else return e;let a=h1(e,t.target.x),r=h1(e,t.target.y);return`${a}% ${r}%`}};var g1={correct:(e,{treeScale:t,projectionDelta:a})=>{let r=e,o=Ce.parse(e);if(o.length>5)return r;let i=Ce.createTransformer(e),n=typeof o[0]!="number"?1:0,s=a.x.scale*t.x,l=a.y.scale*t.y;o[0+n]/=s,o[1+n]/=l;let d=z(s,l,.5);return typeof o[2+n]=="number"&&(o[2+n]/=d),typeof o[3+n]=="number"&&(o[3+n]/=d),i(o)}};var qs={borderRadius:{...Mi,applyTo:[...Rs]},borderTopLeftRadius:Mi,borderTopRightRadius:Mi,borderBottomLeftRadius:Mi,borderBottomRightRadius:Mi,boxShadow:g1};function _s(e,{layout:t,layoutId:a}){return kt.has(e)||e.startsWith("origin")||(t||a!==void 0)&&(!!qs[e]||e==="opacity")}function lo(e,t,a){let r=e.style,o=t?.style,i={};if(!r)return i;for(let n in r)($(r[n])||o&&$(o[n])||_s(n,e)||a?.getValue(n)?.liveStyle!==void 0)&&(i[n]=r[n]);return i}function YC(e){return window.getComputedStyle(e)}var js=class extends Ai{constructor(){super(...arguments),this.type="html",this.renderInstance=Eu}readValueFromInstance(t,a){if(kt.has(a))return this.projection?.isProjecting?ru(a):wy(t,a);{let r=YC(t),o=(Kd(a)?r.getPropertyValue(a):r[a])||0;return typeof o=="string"?o.trim():o}}measureInstanceViewportBox(t,{transformPagePoint:a}){return Ru(t,a)}build(t,a,r){so(t,a,r.transformTemplate)}scrapeMotionValuesFromProps(t,a,r){return lo(t,a,r)}};var QC={offset:"stroke-dashoffset",array:"stroke-dasharray"},ZC={offset:"strokeDashoffset",array:"strokeDasharray"};function x1(e,t,a=1,r=0,o=!0){e.pathLength=1;let i=o?QC:ZC;e[i.offset]=`${-r}`,e[i.array]=`${t} ${a}`}var JC=["offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function Ws(e,{attrX:t,attrY:a,attrScale:r,pathLength:o,pathSpacing:i=1,pathOffset:n=0,...s},l,d,u){if(so(e,s,d),l){e.style.viewBox&&(e.attrs.viewBox=e.style.viewBox);return}e.attrs=e.style,e.style={};let{attrs:p,style:m}=e;p.transform&&(m.transform=p.transform,delete p.transform),(m.transform||p.transformOrigin)&&(m.transformOrigin=p.transformOrigin??"50% 50%",delete p.transformOrigin),m.transform&&(m.transformBox=u?.transformBox??"fill-box",delete p.transformBox);for(let y of JC)p[y]!==void 0&&(m[y]=p[y],delete p[y]);t!==void 0&&(p.x=t),a!==void 0&&(p.y=a),r!==void 0&&(p.scale=r),o!==void 0&&x1(p,o,i,n,!1)}var Fu=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]);var Gs=e=>typeof e=="string"&&e.toLowerCase()==="svg";function v1(e,t,a,r){Eu(e,t,void 0,r);for(let o in t.attrs)e.setAttribute(Fu.has(o)?o:Ci(o),t.attrs[o])}function $s(e,t,a){let r=lo(e,t,a);for(let o in e)if($(e[o])||$(t[o])){let i=Jt.indexOf(o)!==-1?"attr"+o.charAt(0).toUpperCase()+o.substring(1):o;r[i]=e[o]}return r}var Ks=class extends Ai{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=ie}getBaseTargetFromProps(t,a){return t[a]}readValueFromInstance(t,a){if(kt.has(a)){let r=yu(a);return r&&r.default||0}return a=Fu.has(a)?a:Ci(a),t.getAttribute(a)}scrapeMotionValuesFromProps(t,a,r){return $s(t,a,r)}build(t,a,r){Ws(t,a,this.isSVGTag,r.transformTemplate,r.style)}renderInstance(t,a,r,o){v1(t,a,r,o)}mount(t){this.isSVGTag=Gs(t.tagName),super.mount(t)}};var e2=Fs.length;function zm(e){if(!e)return;if(!e.isControllingVariants){let a=e.parent?zm(e.parent)||{}:{};return e.props.initial!==void 0&&(a.initial=e.props.initial),a}let t={};for(let a=0;a<e2;a++){let r=Fs[a],o=e.props[r];(ea(o)||o===!1)&&(t[r]=o)}return t}function Um(e,t){if(!Array.isArray(t))return!1;let a=t.length;if(a!==e.length)return!1;for(let r=0;r<a;r++)if(t[r]!==e[r])return!1;return!0}var t2=[...Au].reverse(),a2=Au.length;function r2(e){return t=>Promise.all(t.map(({animation:a,options:r})=>jy(e,a,r)))}function Hm(e){let t=r2(e),a=y1(),r=!0,o=!1,i=d=>(u,p)=>{let m=ut(e,p,d==="exit"?e.presenceContext?.custom:void 0);if(m){let{transition:y,transitionEnd:v,...w}=m;u={...u,...w,...v}}return u};function n(d){t=d(e)}function s(d){let{props:u}=e,p=zm(e.parent)||{},m=[],y=new Set,v={},w=1/0;for(let h=0;h<a2;h++){let g=t2[h],x=a[g],b=u[g]!==void 0?u[g]:p[g],S=ea(b),P=g===d?x.isActive:null;P===!1&&(w=h);let C=b===p[g]&&b!==u[g]&&S;if(C&&(r||o)&&e.manuallyAnimateOnMount&&(C=!1),x.protectedKeys={...v},!x.isActive&&P===null||!b&&!x.prevProp||ka(b)||typeof b=="boolean")continue;if(g==="exit"&&x.isActive&&P!==!0){x.prevResolvedValues&&(v={...v,...x.prevResolvedValues});continue}let I=b1(x.prevProp,b),V=I||g===d&&x.isActive&&!C&&S||h>w&&S,M=!1,q=Array.isArray(b)?b:[b],fe=q.reduce(i(g),{});P===!1&&(fe={});let{prevResolvedValues:pt={}}=x,Ke={...pt,...fe},at=Q=>{V=!0,y.has(Q)&&(M=!0,y.delete(Q)),x.needsAnimating[Q]=!0;let Xe=e.getValue(Q);Xe&&(Xe.liveStyle=!1)};for(let Q in Ke){let Xe=fe[Q],Pe=pt[Q];if(v.hasOwnProperty(Q))continue;let Pa=!1;Ts(Xe)&&Ts(Pe)?Pa=!Um(Xe,Pe)||I:Pa=Xe!==Pe,Pa?Xe!=null?at(Q):y.add(Q):Xe!==void 0&&y.has(Q)?at(Q):x.protectedKeys[Q]=!0}x.prevProp=b,x.prevResolvedValues=fe,x.isActive&&(v={...v,...fe}),(r||o)&&e.blockInitialAnimation&&(V=!1);let ee=C&&I;V&&(!ee||M)&&m.push(...q.map(Q=>{let Xe={type:g};if(typeof Q=="string"&&(r||o)&&!ee&&e.manuallyAnimateOnMount&&e.parent){let{parent:Pe}=e,Pa=ut(Pe,Q);if(Pe.enteringChildren&&Pa){let{delayChildren:be}=Pa.transition||{};Xe.delay=fu(Pe.enteringChildren,e,be)}}return{animation:Q,options:Xe}}))}if(y.size){let h={};if(typeof u.initial!="boolean"){let g=ut(e,Array.isArray(u.initial)?u.initial[0]:u.initial);g&&g.transition&&(h.transition=g.transition)}y.forEach(g=>{let x=e.getBaseTarget(g),b=e.getValue(g);b&&(b.liveStyle=!0),h[g]=x??null}),m.push({animation:h})}let k=!!m.length;return r&&(u.initial===!1||u.initial===u.animate)&&!e.manuallyAnimateOnMount&&(k=!1),r=!1,o=!1,k?t(m):Promise.resolve()}function l(d,u){if(a[d].isActive===u)return Promise.resolve();e.variantChildren?.forEach(m=>m.animationState?.setActive(d,u)),a[d].isActive=u;let p=s(d);for(let m in a)a[m].protectedKeys={};return p}return{animateChanges:s,setActive:l,setAnimateFunction:n,getState:()=>a,reset:()=>{a=y1(),o=!0}}}function b1(e,t){return typeof t=="string"?t!==e:Array.isArray(t)?!Um(t,e):!1}function uo(e=!1){return{isActive:e,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function y1(){return{animate:uo(!0),whileInView:uo(),whileHover:uo(),whileTap:uo(),whileDrag:uo(),whileFocus:uo(),exit:uo()}}function Bu(e,t){e.min=t.min,e.max=t.max}function It(e,t){Bu(e.x,t.x),Bu(e.y,t.y)}function qm(e,t){e.translate=t.translate,e.scale=t.scale,e.originPoint=t.originPoint,e.origin=t.origin}var w1=1e-4,o2=1-w1,i2=1+w1,L1=.01,n2=0-L1,s2=0+L1;function ye(e){return e.max-e.min}function Gm(e,t,a){return Math.abs(e-t)<=a}function _m(e,t,a,r=.5){e.origin=r,e.originPoint=z(t.min,t.max,e.origin),e.scale=ye(a)/ye(t),e.translate=z(a.min,a.max,e.origin)-e.originPoint,(e.scale>=o2&&e.scale<=i2||isNaN(e.scale))&&(e.scale=1),(e.translate>=n2&&e.translate<=s2||isNaN(e.translate))&&(e.translate=0)}function co(e,t,a,r){_m(e.x,t.x,a.x,r?r.originX:void 0),_m(e.y,t.y,a.y,r?r.originY:void 0)}function jm(e,t,a,r=0){let o=r?z(a.min,a.max,r):a.min;e.min=o+t.min,e.max=e.min+ye(t)}function $m(e,t,a,r){jm(e.x,t.x,a.x,r?.x),jm(e.y,t.y,a.y,r?.y)}function Wm(e,t,a,r=0){let o=r?z(a.min,a.max,r):a.min;e.min=t.min-o,e.max=e.min+ye(t)}function Di(e,t,a,r){Wm(e.x,t.x,a.x,r?.x),Wm(e.y,t.y,a.y,r?.y)}function k1(e,t,a,r,o){return e-=t,e=Us(e,1/a,r),o!==void 0&&(e=Us(e,1/o,r)),e}function l2(e,t=0,a=1,r=.5,o,i=e,n=e){if(Ue.test(t)&&(t=parseFloat(t),t=z(n.min,n.max,t/100)-n.min),typeof t!="number")return;let s=z(i.min,i.max,r);e===i&&(s-=t),e.min=k1(e.min,t,a,s,o),e.max=k1(e.max,t,a,s,o)}function S1(e,t,[a,r,o],i,n){l2(e,t[a],t[r],t[o],t.scale,i,n)}var d2=["x","scaleX","originX"],u2=["y","scaleY","originY"];function Km(e,t,a,r){S1(e.x,t,d2,a?a.x:void 0,r?r.x:void 0),S1(e.y,t,u2,a?a.y:void 0,r?r.y:void 0)}function C1(e){return e.translate===0&&e.scale===1}function Xm(e){return C1(e.x)&&C1(e.y)}function I1(e,t){return e.min===t.min&&e.max===t.max}function T1(e,t){return I1(e.x,t.x)&&I1(e.y,t.y)}function P1(e,t){return Math.round(e.min)===Math.round(t.min)&&Math.round(e.max)===Math.round(t.max)}function Ym(e,t){return P1(e.x,t.x)&&P1(e.y,t.y)}function Qm(e){return ye(e.x)/ye(e.y)}function Zm(e,t){return e.translate===t.translate&&e.scale===t.scale&&e.originPoint===t.originPoint}function ct(e){return[e("x"),e("y")]}function A1(e,t,a){let r="",o=e.x.translate/t.x,i=e.y.translate/t.y,n=a?.z||0;if((o||i||n)&&(r=`translate3d(${o}px, ${i}px, ${n}px) `),(t.x!==1||t.y!==1)&&(r+=`scale(${1/t.x}, ${1/t.y}) `),a){let{transformPerspective:d,rotate:u,pathRotation:p,rotateX:m,rotateY:y,skewX:v,skewY:w}=a;d&&(r=`perspective(${d}px) ${r}`),u&&(r+=`rotate(${u}deg) `),p&&(r+=`rotate(${p}deg) `),m&&(r+=`rotateX(${m}deg) `),y&&(r+=`rotateY(${y}deg) `),v&&(r+=`skewX(${v}deg) `),w&&(r+=`skewY(${w}deg) `)}let s=e.x.scale*t.x,l=e.y.scale*t.y;return(s!==1||l!==1)&&(r+=`scale(${s}, ${l})`),r||"none"}var c2=Rs.length,M1=e=>typeof e=="string"?parseFloat(e):e,D1=e=>typeof e=="number"||R.test(e);function E1(e,t,a,r,o,i){o?(e.opacity=z(0,a.opacity??1,f2(r)),e.opacityExit=z(t.opacity??1,0,p2(r))):i&&(e.opacity=z(t.opacity??1,a.opacity??1,r));for(let n=0;n<c2;n++){let s=Rs[n],l=R1(t,s),d=R1(a,s);if(l===void 0&&d===void 0)continue;l||(l=0),d||(d=0),l===0||d===0||D1(l)===D1(d)?(e[s]=Math.max(z(M1(l),M1(d),r),0),(Ue.test(d)||Ue.test(l))&&(e[s]+="%")):e[s]=d}(t.rotate||a.rotate)&&(e.rotate=z(t.rotate||0,a.rotate||0,r))}function R1(e,t){return e[t]!==void 0?e[t]:e.borderRadius}var f2=F1(0,.5,xs),p2=F1(.5,.95,de);function F1(e,t,a){return r=>r<e?0:r>t?1:a(Yt(e,t,r))}function B1(e,t,a){let r=$(e)?e:Nt(e);return r.start(Jr("",r,t,a)),r.animation}function ta(e,t,a,r={passive:!0}){return e.addEventListener(t,a,r),()=>e.removeEventListener(t,a,r)}var V1=(e,t)=>e.depth-t.depth;var Vu=class{constructor(){this.children=[],this.isDirty=!1}add(t){Kr(this.children,t),this.isDirty=!0}remove(t){nr(this.children,t),this.isDirty=!0}forEach(t){this.isDirty&&this.children.sort(V1),this.isDirty=!1,this.children.forEach(t)}};function O1(e,t){let a=ue.now(),r=({timestamp:o})=>{let i=o-a;i>=t&&(tt(r),e(i-t))};return N.setup(r,!0),()=>tt(r)}function fo(e){return $(e)?e.get():e}var Ou=class{constructor(){this.members=[]}add(t){Kr(this.members,t);for(let a=this.members.length-1;a>=0;a--){let r=this.members[a];if(r===t||r===this.lead||r===this.prevLead)continue;let o=r.instance;(!o||o.isConnected===!1)&&!r.snapshot&&(nr(this.members,r),r.unmount())}t.scheduleRender()}remove(t){if(nr(this.members,t),t===this.prevLead&&(this.prevLead=void 0),t===this.lead){let a=this.members[this.members.length-1];a&&this.promote(a)}}relegate(t){for(let a=this.members.indexOf(t)-1;a>=0;a--){let r=this.members[a];if(r.isPresent!==!1&&r.instance?.isConnected!==!1)return this.promote(r),!0}return!1}promote(t,a){let r=this.lead;if(t!==r&&(this.prevLead=r,this.lead=t,t.show(),r)){r.updateSnapshot(),t.scheduleRender();let{layoutDependency:o}=r.options,{layoutDependency:i}=t.options;(o===void 0||o!==i)&&(t.resumeFrom=r,a&&(r.preserveOpacity=!0),r.snapshot&&(t.snapshot=r.snapshot,t.snapshot.latestValues=r.animationValues||r.latestValues),t.root?.isUpdating&&(t.isLayoutDirty=!0)),t.options.crossfade===!1&&r.hide()}}exitAnimationComplete(){this.members.forEach(t=>{t.options.onExitComplete?.(),t.resumingFrom?.options.onExitComplete?.()})}scheduleRender(){this.members.forEach(t=>t.instance&&t.scheduleRender(!1))}removeLeadSnapshot(){this.lead?.snapshot&&(this.lead.snapshot=void 0)}};var po={hasAnimatedSinceResize:!0,hasEverUpdated:!1};var mo={nodes:0,calculatedTargetDeltas:0,calculatedProjections:0},Jm=["","X","Y","Z"],m2=1e3,h2=0;function eh(e,t,a,r){let{latestValues:o}=t;o[e]&&(a[e]=o[e],t.setStaticValue(e,0),r&&(r[e]=0))}function G1(e){if(e.hasCheckedOptimisedAppear=!0,e.root===e)return;let{visualElement:t}=e.options;if(!t)return;let a=hu(t);if(window.MotionHasOptimisedAnimation(a,"transform")){let{layout:o,layoutId:i}=e.options;window.MotionCancelOptimisedAnimation(a,"transform",N,!(o||i))}let{parent:r}=e;r&&!r.hasCheckedOptimisedAppear&&G1(r)}function Nu({attachResizeListener:e,defaultParent:t,measureScroll:a,checkIsScrollRoot:r,resetTransform:o}){return class{constructor(n={},s=t?.()){this.id=h2++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.layoutVersion=0,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,io.value&&(mo.nodes=mo.calculatedTargetDeltas=mo.calculatedProjections=0),this.nodes.forEach(v2),this.nodes.forEach(S2),this.nodes.forEach(C2),this.nodes.forEach(y2),io.addProjectionMetrics&&io.addProjectionMetrics(mo)},this.resolvedRelativeTargetAt=0,this.linkedParentVersion=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=n,this.root=s?s.root||s:this,this.path=s?[...s.path,s]:[],this.parent=s,this.depth=s?s.depth+1:0;for(let l=0;l<this.path.length;l++)this.path[l].shouldResetTransform=!0;this.root===this&&(this.nodes=new Vu)}addEventListener(n,s){return this.eventHandlers.has(n)||this.eventHandlers.set(n,new ya),this.eventHandlers.get(n).add(s)}notifyListeners(n,...s){let l=this.eventHandlers.get(n);l&&l.notify(...s)}hasListeners(n){return this.eventHandlers.has(n)}mount(n){if(this.instance)return;this.isSVG=Pi(n)&&!a1(n),this.instance=n;let{layoutId:s,layout:l,visualElement:d}=this.options;if(d&&!d.current&&d.mount(n),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(l||s)&&(this.isLayoutDirty=!0),e){let u,p=0,m=()=>this.root.updateBlockedByResize=!1;N.read(()=>{p=window.innerWidth}),e(n,()=>{let y=window.innerWidth;y!==p&&(p=y,this.root.updateBlockedByResize=!0,u&&u(),u=O1(m,250),po.hasAnimatedSinceResize&&(po.hasAnimatedSinceResize=!1,this.nodes.forEach(U1)))})}s&&this.root.registerSharedNode(s,this),this.options.animate!==!1&&d&&(s||l)&&this.addEventListener("didUpdate",({delta:u,hasLayoutChanged:p,hasRelativeLayoutChanged:m,layout:y})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}let v=this.options.transition||d.getDefaultTransition()||M2,{onLayoutAnimationStart:w,onLayoutAnimationComplete:k}=d.getProps(),h=!this.targetLayout||!Ym(this.targetLayout,y),g=!p&&m;if(this.options.layoutRoot||this.resumeFrom||g||p&&(h||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);let x={...ki(v,"layout"),onPlay:w,onComplete:k};(d.shouldReduceMotion||this.options.layoutRoot)&&(x.delay=0,x.type=!1),this.startAnimation(x),this.setAnimationOrigin(u,g,x.path)}else p||U1(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=y})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);let n=this.getStack();n&&n.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),tt(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(I2),this.animationId++)}getTransformTemplate(){let{visualElement:n}=this.options;return n&&n.getProps().transformTemplate}willUpdate(n=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&G1(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let u=0;u<this.path.length;u++){let p=this.path[u];p.shouldResetTransform=!0,(typeof p.latestValues.x=="string"||typeof p.latestValues.y=="string")&&(p.isLayoutDirty=!0),p.updateScroll("snapshot"),p.options.layoutRoot&&p.willUpdate(!1)}let{layoutId:s,layout:l}=this.options;if(s===void 0&&!l)return;let d=this.getTransformTemplate();this.prevTransformTemplateValue=d?d(this.latestValues,""):void 0,this.updateSnapshot(),n&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){let l=this.updateBlockedByResize;this.unblockUpdate(),this.updateBlockedByResize=!1,this.clearAllSnapshots(),l&&this.nodes.forEach(w2),this.nodes.forEach(N1);return}if(this.animationId<=this.animationCommitId){this.nodes.forEach(z1);return}this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(L2),this.nodes.forEach(k2),this.nodes.forEach(g2),this.nodes.forEach(x2)):this.nodes.forEach(z1),this.clearAllSnapshots();let s=ue.now();me.delta=Se(0,1e3/60,s-me.timestamp),me.timestamp=s,me.isProcessing=!0,Ls.update.process(me),Ls.preRender.process(me),Ls.render.process(me),me.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,ro.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(b2),this.sharedNodes.forEach(P2)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,N.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){N.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure(),this.snapshot&&!ye(this.snapshot.measuredBox.x)&&!ye(this.snapshot.measuredBox.y)&&(this.snapshot=void 0))}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let l=0;l<this.path.length;l++)this.path[l].updateScroll();let n=this.layout;this.layout=this.measure(!1),this.layoutVersion++,this.layoutCorrected||(this.layoutCorrected=ie()),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);let{visualElement:s}=this.options;s&&s.notify("LayoutMeasure",this.layout.layoutBox,n?n.layoutBox:void 0)}updateScroll(n="measure"){let s=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===n&&(s=!1),s&&this.instance){let l=r(this.instance);this.scroll={animationId:this.root.animationId,phase:n,isRoot:l,offset:a(this.instance),wasRoot:this.scroll?this.scroll.isRoot:l}}}resetTransform(){if(!o)return;let n=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,s=this.projectionDelta&&!Xm(this.projectionDelta),l=this.getTransformTemplate(),d=l?l(this.latestValues,""):void 0,u=d!==this.prevTransformTemplateValue;n&&this.instance&&(s||Sa(this.latestValues)||u)&&(o(this.instance,d),this.shouldResetTransform=!1,this.scheduleRender())}measure(n=!0){let s=this.measurePageBox(),l=this.removeElementScroll(s);return n&&(l=this.removeTransform(l)),D2(l),{animationId:this.root.animationId,measuredBox:s,layoutBox:l,latestValues:{},source:this.id}}measurePageBox(){let{visualElement:n}=this.options;if(!n)return ie();let s=n.measureViewportBox();if(!(this.scroll?.wasRoot||this.path.some(R2))){let{scroll:d}=this.root;d&&(Ct(s.x,d.offset.x),Ct(s.y,d.offset.y))}return s}removeElementScroll(n){let s=ie();if(It(s,n),this.scroll?.wasRoot)return s;for(let l=0;l<this.path.length;l++){let d=this.path[l],{scroll:u,options:p}=d;d!==this.root&&u&&p.layoutScroll&&(u.wasRoot&&It(s,n),Ct(s.x,u.offset.x),Ct(s.y,u.offset.y))}return s}applyTransform(n,s=!1,l){let d=l||ie();It(d,n);for(let u=0;u<this.path.length;u++){let p=this.path[u];!s&&p.options.layoutScroll&&p.scroll&&p!==p.root&&(Ct(d.x,-p.scroll.offset.x),Ct(d.y,-p.scroll.offset.y)),Sa(p.latestValues)&&Hs(d,p.latestValues,p.layout?.layoutBox)}return Sa(this.latestValues)&&Hs(d,this.latestValues,this.layout?.layoutBox),d}removeTransform(n){let s=ie();It(s,n);for(let l=0;l<this.path.length;l++){let d=this.path[l];if(!Sa(d.latestValues))continue;let u;d.instance&&(Du(d.latestValues)&&d.updateSnapshot(),u=ie(),It(u,d.measurePageBox())),Km(s,d.latestValues,d.snapshot?.layoutBox,u)}return Sa(this.latestValues)&&Km(s,this.latestValues),s}setTargetDelta(n){this.targetDelta=n,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(n){this.options={...this.options,...n,crossfade:n.crossfade!==void 0?n.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==me.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(n=!1){let s=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=s.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=s.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=s.isSharedProjectionDirty);let l=!!this.resumingFrom||this!==s;if(!(n||l&&this.isSharedProjectionDirty||this.isProjectionDirty||this.parent?.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;let{layout:u,layoutId:p}=this.options;if(!this.layout||!(u||p))return;this.resolvedRelativeTargetAt=me.timestamp;let m=this.getClosestProjectingParent();m&&this.linkedParentVersion!==m.layoutVersion&&!m.options.layoutRoot&&this.removeRelativeTarget(),!this.targetDelta&&!this.relativeTarget&&(this.options.layoutAnchor!==!1&&m&&m.layout?this.createRelativeTarget(m,this.layout.layoutBox,m.layout.layoutBox):this.removeRelativeTarget()),!(!this.relativeTarget&&!this.targetDelta)&&(this.target||(this.target=ie(),this.targetWithTransforms=ie()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),$m(this.target,this.relativeTarget,this.relativeParent.target,this.options.layoutAnchor||void 0)):this.targetDelta?(this.resumingFrom?this.applyTransform(this.layout.layoutBox,!1,this.target):It(this.target,this.layout.layoutBox),Om(this.target,this.targetDelta)):It(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,this.options.layoutAnchor!==!1&&m&&!!m.resumingFrom==!!this.resumingFrom&&!m.options.layoutScroll&&m.target&&this.animationProgress!==1?this.createRelativeTarget(m,this.target,m.target):this.relativeParent=this.relativeTarget=void 0),io.value&&mo.calculatedTargetDeltas++)}getClosestProjectingParent(){if(!(!this.parent||Du(this.parent.latestValues)||Bm(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(n,s,l){this.relativeParent=n,this.linkedParentVersion=n.layoutVersion,this.forceRelativeParentToResolveTarget(),this.relativeTarget=ie(),this.relativeTargetOrigin=ie(),Di(this.relativeTargetOrigin,s,l,this.options.layoutAnchor||void 0),It(this.relativeTarget,this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}calcProjection(){let n=this.getLead(),s=!!this.resumingFrom||this!==n,l=!0;if((this.isProjectionDirty||this.parent?.isProjectionDirty)&&(l=!1),s&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(l=!1),this.resolvedRelativeTargetAt===me.timestamp&&(l=!1),l)return;let{layout:d,layoutId:u}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(d||u))return;It(this.layoutCorrected,this.layout.layoutBox);let p=this.treeScale.x,m=this.treeScale.y;p1(this.layoutCorrected,this.treeScale,this.path,s),n.layout&&!n.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(n.target=n.layout.layoutBox,n.targetWithTransforms=ie());let{target:y}=n;if(!y){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(qm(this.prevProjectionDelta.x,this.projectionDelta.x),qm(this.prevProjectionDelta.y,this.projectionDelta.y)),co(this.projectionDelta,this.layoutCorrected,y,this.latestValues),(this.treeScale.x!==p||this.treeScale.y!==m||!Zm(this.projectionDelta.x,this.prevProjectionDelta.x)||!Zm(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",y)),io.value&&mo.calculatedProjections++}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(n=!0){if(this.options.visualElement?.scheduleRender(),n){let s=this.getStack();s&&s.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=mr(),this.projectionDelta=mr(),this.projectionDeltaWithTransform=mr()}setAnimationOrigin(n,s=!1,l){let d=this.snapshot,u=d?d.latestValues:{},p={...this.latestValues},m=mr();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!s;let y=ie(),v=d?d.source:void 0,w=this.layout?this.layout.source:void 0,k=v!==w,h=this.getStack(),g=!h||h.members.length<=1,x=!!(k&&!g&&this.options.crossfade===!0&&!this.path.some(A2));this.animationProgress=0;let b,S=l?.interpolateProjection(n);this.mixTargetDelta=P=>{let C=P/1e3,I=S?.(C);I?(m.x.translate=I.x,m.x.scale=z(n.x.scale,1,C),m.x.origin=n.x.origin,m.x.originPoint=n.x.originPoint,m.y.translate=I.y,m.y.scale=z(n.y.scale,1,C),m.y.origin=n.y.origin,m.y.originPoint=n.y.originPoint):(H1(m.x,n.x,C),H1(m.y,n.y,C)),this.setTargetDelta(m),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(Di(y,this.layout.layoutBox,this.relativeParent.layout.layoutBox,this.options.layoutAnchor||void 0),T2(this.relativeTarget,this.relativeTargetOrigin,y,C),b&&T1(this.relativeTarget,b)&&(this.isProjectionDirty=!1),b||(b=ie()),It(b,this.relativeTarget)),k&&(this.animationValues=p,E1(p,u,this.latestValues,C,x,g)),I&&I.rotate!==void 0&&(this.animationValues||(this.animationValues=p),this.animationValues.pathRotation=I.rotate),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=C},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(n){this.notifyListeners("animationStart"),this.currentAnimation?.stop(),this.resumingFrom?.currentAnimation?.stop(),this.pendingAnimation&&(tt(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=N.update(()=>{po.hasAnimatedSinceResize=!0,this.motionValue||(this.motionValue=Nt(0)),this.motionValue.jump(0,!1),this.currentAnimation=B1(this.motionValue,[0,1e3],{...n,velocity:0,isSync:!0,onUpdate:s=>{this.mixTargetDelta(s),n.onUpdate&&n.onUpdate(s)},onComplete:()=>{n.onComplete&&n.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);let n=this.getStack();n&&n.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(m2),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){let n=this.getLead(),{targetWithTransforms:s,target:l,layout:d,latestValues:u}=n;if(!(!s||!l||!d)){if(this!==n&&this.layout&&d&&$1(this.options.animationType,this.layout.layoutBox,d.layoutBox)){l=this.target||ie();let p=ye(this.layout.layoutBox.x);l.x.min=n.target.x.min,l.x.max=l.x.min+p;let m=ye(this.layout.layoutBox.y);l.y.min=n.target.y.min,l.y.max=l.y.min+m}It(s,l),Hs(s,u),co(this.projectionDeltaWithTransform,this.layoutCorrected,s,u)}}registerSharedNode(n,s){this.sharedNodes.has(n)||this.sharedNodes.set(n,new Ou),this.sharedNodes.get(n).add(s);let d=s.options.initialPromotionConfig;s.promote({transition:d?d.transition:void 0,preserveFollowOpacity:d&&d.shouldPreserveFollowOpacity?d.shouldPreserveFollowOpacity(s):void 0})}isLead(){let n=this.getStack();return n?n.lead===this:!0}getLead(){let{layoutId:n}=this.options;return n?this.getStack()?.lead||this:this}getPrevLead(){let{layoutId:n}=this.options;return n?this.getStack()?.prevLead:void 0}getStack(){let{layoutId:n}=this.options;if(n)return this.root.sharedNodes.get(n)}promote({needsReset:n,transition:s,preserveFollowOpacity:l}={}){let d=this.getStack();d&&d.promote(this,l),n&&(this.projectionDelta=void 0,this.needsReset=!0),s&&this.setOptions({transition:s})}relegate(){let n=this.getStack();return n?n.relegate(this):!1}resetSkewAndRotation(){let{visualElement:n}=this.options;if(!n)return;let s=!1,{latestValues:l}=n;if((l.z||l.rotate||l.rotateX||l.rotateY||l.rotateZ||l.skewX||l.skewY)&&(s=!0),!s)return;let d={};l.z&&eh("z",n,d,this.animationValues);for(let u=0;u<Jm.length;u++)eh(`rotate${Jm[u]}`,n,d,this.animationValues),eh(`skew${Jm[u]}`,n,d,this.animationValues);n.render();for(let u in d)n.setStaticValue(u,d[u]),this.animationValues&&(this.animationValues[u]=d[u]);n.scheduleRender()}applyProjectionStyles(n,s){if(!this.instance||this.isSVG)return;if(!this.isVisible){n.visibility="hidden";return}let l=this.getTransformTemplate();if(this.needsReset){this.needsReset=!1,n.visibility="",n.opacity="",n.pointerEvents=fo(s?.pointerEvents)||"",n.transform=l?l(this.latestValues,""):"none";return}let d=this.getLead();if(!this.projectionDelta||!this.layout||!d.target){this.options.layoutId&&(n.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,n.pointerEvents=fo(s?.pointerEvents)||""),this.hasProjected&&!Sa(this.latestValues)&&(n.transform=l?l({},""):"none",this.hasProjected=!1);return}n.visibility="";let u=d.animationValues||d.latestValues;this.applyTransformsToTarget();let p=A1(this.projectionDeltaWithTransform,this.treeScale,u);l&&(p=l(u,p)),n.transform=p;let{x:m,y}=this.projectionDelta;n.transformOrigin=`${m.origin*100}% ${y.origin*100}% 0`,d.animationValues?n.opacity=d===this?u.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:u.opacityExit:n.opacity=d===this?u.opacity!==void 0?u.opacity:"":u.opacityExit!==void 0?u.opacityExit:0;for(let v in qs){if(u[v]===void 0)continue;let{correct:w,applyTo:k,isCSSVariable:h}=qs[v],g=p==="none"?u[v]:w(u[v],d);if(k){let x=k.length;for(let b=0;b<x;b++)n[k[b]]=g}else h?this.options.visualElement.renderState.vars[v]=g:n[v]=g}this.options.layoutId&&(n.pointerEvents=d===this?fo(s?.pointerEvents)||"":"none")}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(n=>n.currentAnimation?.stop()),this.root.nodes.forEach(N1),this.root.sharedNodes.clear()}}}function g2(e){e.updateLayout()}function x2(e){let t=e.resumeFrom?.snapshot||e.snapshot;if(e.isLead()&&e.layout&&t&&e.hasListeners("didUpdate")){let{layoutBox:a,measuredBox:r}=e.layout,{animationType:o}=e.options,i=t.source!==e.layout.source;if(o==="size")ct(u=>{let p=i?t.measuredBox[u]:t.layoutBox[u],m=ye(p);p.min=a[u].min,p.max=p.min+m});else if(o==="x"||o==="y"){let u=o==="x"?"y":"x";Bu(i?t.measuredBox[u]:t.layoutBox[u],a[u])}else $1(o,t.layoutBox,a)&&ct(u=>{let p=i?t.measuredBox[u]:t.layoutBox[u],m=ye(a[u]);p.max=p.min+m,e.relativeTarget&&!e.currentAnimation&&(e.isProjectionDirty=!0,e.relativeTarget[u].max=e.relativeTarget[u].min+m)});let n=mr();co(n,a,t.layoutBox);let s=mr();i?co(s,e.applyTransform(r,!0),t.measuredBox):co(s,a,t.layoutBox);let l=!Xm(n),d=!1;if(!e.resumeFrom){let u=e.getClosestProjectingParent();if(u&&!u.resumeFrom){let{snapshot:p,layout:m}=u;if(p&&m){let y=e.options.layoutAnchor||void 0,v=ie();Di(v,t.layoutBox,p.layoutBox,y);let w=ie();Di(w,a,m.layoutBox,y),Ym(v,w)||(d=!0),u.options.layoutRoot&&(e.relativeTarget=w,e.relativeTargetOrigin=v,e.relativeParent=u)}}}e.notifyListeners("didUpdate",{layout:a,snapshot:t,delta:s,layoutDelta:n,hasLayoutChanged:l,hasRelativeLayoutChanged:d})}else if(e.isLead()){let{onExitComplete:a}=e.options;a&&a()}e.options.transition=void 0}function v2(e){io.value&&mo.nodes++,e.parent&&(e.isProjecting()||(e.isProjectionDirty=e.parent.isProjectionDirty),e.isSharedProjectionDirty||(e.isSharedProjectionDirty=!!(e.isProjectionDirty||e.parent.isProjectionDirty||e.parent.isSharedProjectionDirty)),e.isTransformDirty||(e.isTransformDirty=e.parent.isTransformDirty))}function y2(e){e.isProjectionDirty=e.isSharedProjectionDirty=e.isTransformDirty=!1}function b2(e){e.clearSnapshot()}function N1(e){e.clearMeasurements()}function w2(e){e.isLayoutDirty=!0,e.updateLayout()}function z1(e){e.isLayoutDirty=!1}function L2(e){e.isAnimationBlocked&&e.layout&&!e.isLayoutDirty&&(e.snapshot=e.layout,e.isLayoutDirty=!0)}function k2(e){let{visualElement:t}=e.options;t&&t.getProps().onBeforeLayoutMeasure&&t.notify("BeforeLayoutMeasure"),e.resetTransform()}function U1(e){e.finishAnimation(),e.targetDelta=e.relativeTarget=e.target=void 0,e.isProjectionDirty=!0}function S2(e){e.resolveTargetDelta()}function C2(e){e.calcProjection()}function I2(e){e.resetSkewAndRotation()}function P2(e){e.removeLeadSnapshot()}function H1(e,t,a){e.translate=z(t.translate,0,a),e.scale=z(t.scale,1,a),e.origin=t.origin,e.originPoint=t.originPoint}function q1(e,t,a,r){e.min=z(t.min,a.min,r),e.max=z(t.max,a.max,r)}function T2(e,t,a,r){q1(e.x,t.x,a.x,r),q1(e.y,t.y,a.y,r)}function A2(e){return e.animationValues&&e.animationValues.opacityExit!==void 0}var M2={duration:.45,ease:[.4,0,.1,1]},_1=e=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(e),j1=_1("applewebkit/")&&!_1("chrome/")?Math.round:de;function W1(e){e.min=j1(e.min),e.max=j1(e.max)}function D2(e){W1(e.x),W1(e.y)}function $1(e,t,a){return e==="position"||e==="preserve-aspect"&&!Gm(Qm(t),Qm(a),.2)}function R2(e){return e!==e.root&&e.scroll?.wasRoot}var K1=Nu({attachResizeListener:(e,t)=>ta(e,"resize",t),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body?.scrollLeft||0,y:document.documentElement.scrollTop||document.body?.scrollTop||0}),checkIsScrollRoot:()=>!0});var zu={current:void 0},Xs=Nu({measureScroll:e=>({x:e.scrollLeft,y:e.scrollTop}),defaultParent:()=>{if(!zu.current){let e=new K1({});e.mount(window),e.setOptions({layoutScroll:!0}),zu.current=e}return zu.current},resetTransform:(e,t)=>{e.style.transform=t!==void 0?t:"none"},checkIsScrollRoot:e=>window.getComputedStyle(e).position==="fixed"});var Uu=O(_(),1),Ca=O(_(),1);var X1=O(_(),1),Ri=(0,X1.createContext)({transformPagePoint:e=>e,isStatic:!1,reducedMotion:"never"});var Q1=O(_(),1);function Y1(e,t){if(typeof e=="function")return e(t);e!=null&&(e.current=t)}function E2(...e){return t=>{let a=!1,r=e.map(o=>{let i=Y1(o,t);return!a&&typeof i=="function"&&(a=!0),i});if(a)return()=>{for(let o=0;o<r.length;o++){let i=r[o];typeof i=="function"?i():Y1(e[o],null)}}}}function Z1(...e){return Q1.useCallback(E2(...e),e)}var th=class extends Uu.Component{getSnapshotBeforeUpdate(t){let a=this.props.childRef.current;if(ao(a)&&t.isPresent&&!this.props.isPresent&&this.props.pop!==!1){let r=a.offsetParent,o=ao(r)&&r.offsetWidth||0,i=ao(r)&&r.offsetHeight||0,n=getComputedStyle(a),s=this.props.sizeRef.current;s.height=parseFloat(n.height),s.width=parseFloat(n.width),s.top=a.offsetTop,s.left=a.offsetLeft,s.right=o-s.width-s.left,s.bottom=i-s.height-s.top,s.direction=n.direction}return null}componentDidUpdate(){}render(){return this.props.children}};function eb({children:e,isPresent:t,anchorX:a,anchorY:r,root:o,pop:i}){let n=(0,Ca.useId)(),s=(0,Ca.useRef)(null),l=(0,Ca.useRef)({width:0,height:0,top:0,left:0,right:0,bottom:0,direction:"ltr"}),{nonce:d}=(0,Ca.useContext)(Ri),u=e.props?.ref??e?.ref,p=Z1(s,u);return(0,Ca.useInsertionEffect)(()=>{let{width:m,height:y,top:v,left:w,right:k,bottom:h,direction:g}=l.current;if(t||i===!1||!s.current||!m||!y)return;let x=g==="rtl",b=a==="left"?x?`right: ${k}`:`left: ${w}`:x?`left: ${w}`:`right: ${k}`,S=r==="bottom"?`bottom: ${h}`:`top: ${v}`;s.current.dataset.motionPopId=n;let P=document.createElement("style");d&&(P.nonce=d);let C=o??document.head;return C.appendChild(P),P.sheet&&P.sheet.insertRule(`
          [data-motion-pop-id="${n}"] {
            position: absolute !important;
            width: ${m}px !important;
            height: ${y}px !important;
            ${b}px !important;
            ${S}px !important;
          }
        `),()=>{s.current?.removeAttribute("data-motion-pop-id"),C.contains(P)&&C.removeChild(P)}},[t]),(0,J1.jsx)(th,{isPresent:t,childRef:s,sizeRef:l,pop:i,children:i===!1?e:Uu.cloneElement(e,{ref:p})})}var ab=({children:e,initial:t,isPresent:a,onExitComplete:r,custom:o,presenceAffectsLayout:i,mode:n,anchorX:s,anchorY:l,root:d})=>{let u=pi(F2),p=(0,xr.useId)(),m=(0,xr.useRef)(a),y=(0,xr.useRef)(r);mi(()=>{m.current=a,y.current=r});let v=!0,w=(0,xr.useMemo)(()=>(v=!1,{id:p,initial:t,isPresent:a,custom:o,onExitComplete:k=>{u.set(k,!0);for(let h of u.values())if(!h)return;r&&r()},register:k=>(u.set(k,!1),()=>{u.delete(k),!m.current&&!u.size&&y.current?.()})}),[a,u,r]);return i&&v&&(w={...w}),(0,xr.useMemo)(()=>{u.forEach((k,h)=>u.set(h,!1))},[a]),tb.useEffect(()=>{!a&&!u.size&&r&&r()},[a]),e=(0,ah.jsx)(eb,{pop:n==="popLayout",isPresent:a,anchorX:s,anchorY:l,root:d,children:e}),(0,ah.jsx)(ir.Provider,{value:w,children:e})};function F2(){return new Map}var vr=O(_(),1);function Hu(e=!0){let t=(0,vr.useContext)(ir);if(t===null)return[!0,null];let{isPresent:a,onExitComplete:r,register:o}=t,i=(0,vr.useId)();(0,vr.useEffect)(()=>{if(e)return o(i)},[e]);let n=(0,vr.useCallback)(()=>e&&r&&r(i),[i,r,e]);return!a&&r?[!1,n]:[!0]}var qu=O(_(),1),Ys=e=>e.key||"";function rh(e){let t=[];return qu.Children.forEach(e,a=>{(0,qu.isValidElement)(a)&&t.push(a)}),t}var oh=({children:e,custom:t,initial:a=!0,onExitComplete:r,presenceAffectsLayout:o=!0,mode:i="sync",propagate:n=!1,anchorX:s="left",anchorY:l="top",root:d})=>{let[u,p]=Hu(n),m=(0,zt.useMemo)(()=>rh(e),[e]),y=n&&!u?[]:m.map(Ys),v=(0,zt.useRef)(!0),w=(0,zt.useRef)(m),k=pi(()=>new Map),h=(0,zt.useRef)(new Set),[g,x]=(0,zt.useState)(m),[b,S]=(0,zt.useState)(m);mi(()=>{v.current=!1,w.current=m;for(let I=0;I<b.length;I++){let V=Ys(b[I]);y.includes(V)?(k.delete(V),h.current.delete(V)):k.get(V)!==!0&&k.set(V,!1)}},[b,y.length,y.join("-")]);let P=[];if(m!==g){let I=[...m];for(let V=0;V<b.length;V++){let M=b[V],q=Ys(M);y.includes(q)||(I.splice(V,0,M),P.push(M))}return i==="wait"&&P.length&&(I=P),S(rh(I)),x(m),null}let{forceRender:C}=(0,zt.useContext)(fi);return(0,Qs.jsx)(Qs.Fragment,{children:b.map(I=>{let V=Ys(I),M=n&&!u?!1:m===b||y.includes(V),q=()=>{if(h.current.has(V))return;if(k.has(V))h.current.add(V),k.set(V,!0);else return;let fe=!0;k.forEach(pt=>{pt||(fe=!1)}),fe&&(C?.(),S(w.current),n&&p?.(),r&&r())};return(0,Qs.jsx)(ab,{isPresent:M,initial:!v.current||a?void 0:!1,custom:t,presenceAffectsLayout:o,mode:i,root:d,onExitComplete:M?void 0:q,anchorX:s,anchorY:l,children:I},V)})})};var rb=O(_(),1),_u=(0,rb.createContext)({strict:!1});var ob={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]},ib=!1;function B2(){if(ib)return;let e={};for(let t in ob)e[t]={isEnabled:a=>ob[t].some(r=>!!a[r])};Ns(e),ib=!0}function ju(){return B2(),Dm()}function nb(e){let t=ju();for(let a in e)t[a]={...t[a],...e[a]};Ns(t)}var V2=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","propagate","ignoreStrict","viewport"]);function Zs(e){return e.startsWith("while")||e.startsWith("drag")&&e!=="draggable"||e.startsWith("layout")||e.startsWith("onTap")||e.startsWith("onPan")||e.startsWith("onLayout")||V2.has(e)}var sb=e=>!Zs(e);function O2(e){typeof e=="function"&&(sb=t=>t.startsWith("on")?!Zs(t):e(t))}try{O2(Qh("@emotion/is-prop-valid").default)}catch{}function lb(e,t,a){let r={};for(let o in e)o==="values"&&typeof e.values=="object"||$(e[o])||(sb(o)||a===!0&&Zs(o)||!t&&!Zs(o)||e.draggable&&o.startsWith("onDrag"))&&(r[o]=e[o]);return r}var Xu=O(ze(),1);var Vi=O(_(),1);var db=O(_(),1),yr=(0,db.createContext)({});var Wu=O(_(),1);function ub(e,t){if(hr(e)){let{initial:a,animate:r}=e;return{initial:a===!1||ea(a)?a:void 0,animate:ea(r)?r:void 0}}return e.inherit!==!1?t:{}}function fb(e){let{initial:t,animate:a}=ub(e,(0,Wu.useContext)(yr));return(0,Wu.useMemo)(()=>({initial:t,animate:a}),[cb(t),cb(a)])}function cb(e){return Array.isArray(e)?e.join(" "):e}var Bi=O(_(),1);var pb=O(_(),1);var Ei=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function ih(e,t,a){for(let r in t)!$(t[r])&&!_s(r,a)&&(e[r]=t[r])}function N2({transformTemplate:e},t){return(0,pb.useMemo)(()=>{let a=Ei();return so(a,t,e),Object.assign({},a.vars,a.style)},[t])}function z2(e,t){let a=e.style||{},r={};return ih(r,a,e),Object.assign(r,N2(e,t)),r}function mb(e,t){let a={},r=z2(e,t);return e.drag&&e.dragListener!==!1&&(a.draggable=!1,r.userSelect=r.WebkitUserSelect=r.WebkitTouchCallout="none",r.touchAction=e.drag===!0?"none":`pan-${e.drag==="x"?"y":"x"}`),e.tabIndex===void 0&&(e.onTap||e.onTapStart||e.whileTap)&&(a.tabIndex=0),a.style=r,a}var hb=O(_(),1);var Gu=()=>({...Ei(),attrs:{}});function gb(e,t,a,r){let o=(0,hb.useMemo)(()=>{let i=Gu();return Ws(i,t,Gs(r),e.transformTemplate,e.style),{...i.attrs,style:{...i.style}}},[t]);if(e.style){let i={};ih(i,e.style,e),o.style={...i,...o.style}}return o}var xb=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function Fi(e){return typeof e!="string"||e.includes("-")?!1:!!(xb.indexOf(e)>-1||/[A-Z]/u.test(e))}function vb(e,t,a,{latestValues:r},o,i=!1,n){let l=(n??Fi(e)?gb:mb)(t,r,o,e),d=lb(t,typeof e=="string",i),u=e!==Bi.Fragment?{...d,...l,ref:a}:{},{children:p}=t,m=(0,Bi.useMemo)(()=>$(p)?p.get():p,[p]);return(0,Bi.createElement)(e,{...u,children:m})}var nh=O(_(),1);function U2({scrapeMotionValuesFromProps:e,createRenderState:t},a,r,o){return{latestValues:H2(a,r,o,e),renderState:t()}}function H2(e,t,a,r){let o={},i=r(e,{});for(let m in i)o[m]=fo(i[m]);let{initial:n,animate:s}=e,l=hr(e),d=Bs(e);t&&d&&!l&&e.inherit!==!1&&(n===void 0&&(n=t.initial),s===void 0&&(s=t.animate));let u=a?a.initial===!1:!1;u=u||n===!1;let p=u?s:n;if(p&&typeof p!="boolean"&&!ka(p)){let m=Array.isArray(p)?p:[p];for(let y=0;y<m.length;y++){let v=eo(e,m[y]);if(v){let{transitionEnd:w,transition:k,...h}=v;for(let g in h){let x=h[g];if(Array.isArray(x)){let b=u?x.length-1:0;x=x[b]}x!==null&&(o[g]=x)}for(let g in w)o[g]=w[g]}}}return o}var $u=e=>(t,a)=>{let r=(0,nh.useContext)(yr),o=(0,nh.useContext)(ir),i=()=>U2(e,t,r,o);return a?i():pi(i)};var yb=$u({scrapeMotionValuesFromProps:lo,createRenderState:Ei});var bb=$u({scrapeMotionValuesFromProps:$s,createRenderState:Gu});var wb=Symbol.for("motionComponentSymbol");var ho=O(_(),1);function Lb(e,t,a){let r=(0,ho.useRef)(a);(0,ho.useInsertionEffect)(()=>{r.current=a});let o=(0,ho.useRef)(null);return(0,ho.useCallback)(i=>{i&&e.onMount?.(i),t&&(i?t.mount(i):t.unmount());let n=r.current;if(typeof n=="function")if(i){let s=n(i);typeof s=="function"&&(o.current=s)}else o.current?(o.current(),o.current=null):n(i);else n&&(n.current=i)},[t])}var $e=O(_(),1);var kb=O(_(),1),Ku=(0,kb.createContext)({});function br(e){return e&&typeof e=="object"&&Object.prototype.hasOwnProperty.call(e,"current")}function Sb(e,t,a,r,o,i){let{visualElement:n}=(0,$e.useContext)(yr),s=(0,$e.useContext)(_u),l=(0,$e.useContext)(ir),d=(0,$e.useContext)(Ri),u=d.reducedMotion,p=d.skipAnimations,m=(0,$e.useRef)(null),y=(0,$e.useRef)(!1);r=r||s.renderer,!m.current&&r&&(m.current=r(e,{visualState:t,parent:n,props:a,presenceContext:l,blockInitialAnimation:l?l.initial===!1:!1,reducedMotionConfig:u,skipAnimations:p,isSVG:i}),y.current&&m.current&&(m.current.manuallyAnimateOnMount=!0));let v=m.current,w=(0,$e.useContext)(Ku);v&&!v.projection&&o&&(v.type==="html"||v.type==="svg")&&q2(m.current,a,o,w);let k=(0,$e.useRef)(!1);(0,$e.useInsertionEffect)(()=>{v&&k.current&&v.update(a,l)});let h=a[As],g=(0,$e.useRef)(!!h&&typeof window<"u"&&!window.MotionHandoffIsComplete?.(h)&&window.MotionHasOptimisedAnimation?.(h));return mi(()=>{y.current=!0,v&&(k.current=!0,window.MotionIsMounted=!0,v.updateFeatures(),v.scheduleRenderMicrotask(),g.current&&v.animationState&&v.animationState.animateChanges())}),(0,$e.useEffect)(()=>{v&&(!g.current&&v.animationState&&v.animationState.animateChanges(),g.current&&(queueMicrotask(()=>{window.MotionHandoffMarkAsComplete?.(h)}),g.current=!1),v.enteringChildren=void 0)}),v}function q2(e,t,a,r){let{layoutId:o,layout:i,drag:n,dragConstraints:s,layoutScroll:l,layoutRoot:d,layoutAnchor:u,layoutCrossfade:p}=t;e.projection=new a(e.latestValues,t["data-framer-portal-id"]?void 0:Cb(e.parent)),e.projection.setOptions({layoutId:o,layout:i,alwaysMeasureLayout:!!n||s&&br(s),visualElement:e,animationType:typeof i=="string"?i:"both",initialPromotionConfig:r,crossfade:p,layoutScroll:l,layoutRoot:d,layoutAnchor:u})}function Cb(e){if(e)return e.options.allowProjection!==!1?e.projection:Cb(e.parent)}function Yu(e,{forwardMotionProps:t=!1,type:a}={},r,o){r&&nb(r);let i=a?a==="svg":Fi(e),n=i?bb:yb;function s(d,u){let p,m={...(0,Vi.useContext)(Ri),...d,layoutId:_2(d)},{isStatic:y}=m,v=fb(d),w=n(d,y);if(!y&&typeof window<"u"){j2(m,r);let k=W2(m);p=k.MeasureLayout,v.visualElement=Sb(e,w,m,o,k.ProjectionNode,i)}return(0,Xu.jsxs)(yr.Provider,{value:v,children:[p&&v.visualElement?(0,Xu.jsx)(p,{visualElement:v.visualElement,...m}):null,vb(e,d,Lb(w,v.visualElement,u),w,y,t,i)]})}s.displayName=`motion.${typeof e=="string"?e:`create(${e.displayName??e.name??""})`}`;let l=(0,Vi.forwardRef)(s);return l[wb]=e,l}function _2({layoutId:e}){let t=(0,Vi.useContext)(fi).id;return t&&e!==void 0?t+"-"+e:e}function j2(e,t){let a=(0,Vi.useContext)(_u).strict}function W2(e){let t=ju(),{drag:a,layout:r}=t;if(!a&&!r)return{};let o={...a,...r};return{MeasureLayout:a?.isEnabled(e)||r?.isEnabled(e)?o.MeasureLayout:void 0,ProjectionNode:o.ProjectionNode}}function Ib(e,t){if(typeof Proxy>"u")return Yu;let a=new Map,r=(i,n)=>Yu(i,n,e,t),o=(i,n)=>r(i,n);return new Proxy(o,{get:(i,n)=>n==="create"?r:(a.has(n)||a.set(n,Yu(n,void 0,e,t)),a.get(n))})}var Pb=O(_(),1);var Tb=(e,t)=>t.isSVG??Fi(e)?new Ks(t):new js(t,{allowProjection:e!==Pb.Fragment});var Qu=class extends Ie{constructor(t){super(t),t.animationState||(t.animationState=Hm(t))}updateAnimationControlsSubscription(){let{animate:t}=this.node.getProps();ka(t)&&(this.unmountControls=t.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){let{animate:t}=this.node.getProps(),{animate:a}=this.node.prevProps||{};t!==a&&this.updateAnimationControlsSubscription()}unmount(){this.node.animationState.reset(),this.unmountControls?.()}};var G2=0,Zu=class extends Ie{constructor(){super(...arguments),this.id=G2++,this.isExitComplete=!1}update(){if(!this.node.presenceContext)return;let{isPresent:t,onExitComplete:a}=this.node.presenceContext,{isPresent:r}=this.node.prevPresenceContext||{};if(!this.node.animationState||t===r)return;if(t&&r===!1){if(this.isExitComplete){let{initial:i,custom:n}=this.node.getProps();if(typeof i=="string"||typeof i=="object"&&i!==null&&!Array.isArray(i)){let s=ut(this.node,i,n);if(s){let{transition:l,transitionEnd:d,...u}=s;for(let p in u)this.node.getValue(p)?.jump(u[p])}}this.node.animationState.reset(),this.node.animationState.animateChanges()}else this.node.animationState.setActive("exit",!1);this.isExitComplete=!1;return}let o=this.node.animationState.setActive("exit",!t);a&&!t&&o.then(()=>{this.isExitComplete=!0,a(this.id)})}mount(){let{register:t,onExitComplete:a}=this.node.presenceContext||{};a&&a(this.id),t&&(this.unmount=t(this.id))}unmount(){}};var Ab={animation:{Feature:Qu},exit:{Feature:Zu}};function Ia(e){return{point:{x:e.pageX,y:e.pageY}}}var Mb=e=>t=>oo(t)&&e(t,Ia(t));function wr(e,t,a,r){return ta(e,t,Mb(a),r)}var Ju=({current:e})=>e?e.ownerDocument.defaultView:null;var Db=(e,t)=>Math.abs(e-t);function Rb(e,t){let a=Db(e.x,t.x),r=Db(e.y,t.y);return Math.sqrt(a**2+r**2)}var Eb=new Set(["auto","scroll"]),Oi=class{constructor(t,a,{transformPagePoint:r,contextWindow:o=window,dragSnapToOrigin:i=!1,distanceThreshold:n=3,element:s}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.lastRawMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.scrollPositions=new Map,this.removeScrollListeners=null,this.onElementScroll=v=>{this.handleScroll(v.target)},this.onWindowScroll=()=>{this.handleScroll(window)},this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;this.lastRawMoveEventInfo&&(this.lastMoveEventInfo=ec(this.lastRawMoveEventInfo,this.transformPagePoint));let v=sh(this.lastMoveEventInfo,this.history),w=this.startEvent!==null,k=Rb(v.offset,{x:0,y:0})>=this.distanceThreshold;if(!w&&!k)return;let{point:h}=v,{timestamp:g}=me;this.history.push({...h,timestamp:g});let{onStart:x,onMove:b}=this.handlers;w||(x&&x(this.lastMoveEvent,v),this.startEvent=this.lastMoveEvent),b&&b(this.lastMoveEvent,v)},this.handlePointerMove=(v,w)=>{this.lastMoveEvent=v,this.lastRawMoveEventInfo=w,this.lastMoveEventInfo=ec(w,this.transformPagePoint),N.update(this.updatePoint,!0)},this.handlePointerUp=(v,w)=>{this.end();let{onEnd:k,onSessionEnd:h,resumeAnimation:g}=this.handlers;if((this.dragSnapToOrigin||!this.startEvent)&&g&&g(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;let x=sh(v.type==="pointercancel"?this.lastMoveEventInfo:ec(w,this.transformPagePoint),this.history);this.startEvent&&k&&k(v,x),h&&h(v,x)},!oo(t))return;this.dragSnapToOrigin=i,this.handlers=a,this.transformPagePoint=r,this.distanceThreshold=n,this.contextWindow=o||window;let l=Ia(t),d=ec(l,this.transformPagePoint),{point:u}=d,{timestamp:p}=me;this.history=[{...u,timestamp:p}];let{onSessionStart:m}=a;m&&m(t,sh(d,this.history));let y={passive:!0,capture:!0};this.removeListeners=Ot(wr(this.contextWindow,"pointermove",this.handlePointerMove,y),wr(this.contextWindow,"pointerup",this.handlePointerUp,y),wr(this.contextWindow,"pointercancel",this.handlePointerUp,y)),s&&this.startScrollTracking(s)}startScrollTracking(t){let a=t.parentElement;for(;a;){let r=getComputedStyle(a);(Eb.has(r.overflowX)||Eb.has(r.overflowY))&&this.scrollPositions.set(a,{x:a.scrollLeft,y:a.scrollTop}),a=a.parentElement}this.scrollPositions.set(window,{x:window.scrollX,y:window.scrollY}),window.addEventListener("scroll",this.onElementScroll,{capture:!0}),window.addEventListener("scroll",this.onWindowScroll),this.removeScrollListeners=()=>{window.removeEventListener("scroll",this.onElementScroll,{capture:!0}),window.removeEventListener("scroll",this.onWindowScroll)}}handleScroll(t){let a=this.scrollPositions.get(t);if(!a)return;let r=t===window,o=r?{x:window.scrollX,y:window.scrollY}:{x:t.scrollLeft,y:t.scrollTop},i={x:o.x-a.x,y:o.y-a.y};i.x===0&&i.y===0||(r?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=i.x,this.lastMoveEventInfo.point.y+=i.y):this.history.length>0&&(this.history[0].x-=i.x,this.history[0].y-=i.y),this.scrollPositions.set(t,o),N.update(this.updatePoint,!0))}updateHandlers(t){this.handlers=t}end(){this.removeListeners&&this.removeListeners(),this.removeScrollListeners&&this.removeScrollListeners(),this.scrollPositions.clear(),tt(this.updatePoint)}};function ec(e,t){return t?{point:t(e.point)}:e}function Fb(e,t){return{x:e.x-t.x,y:e.y-t.y}}function sh({point:e},t){return{point:e,delta:Fb(e,Bb(t)),offset:Fb(e,$2(t)),velocity:K2(t,.1)}}function $2(e){return e[0]}function Bb(e){return e[e.length-1]}function K2(e,t){if(e.length<2)return{x:0,y:0};let a=e.length-1,r=null,o=Bb(e);for(;a>=0&&(r=e[a],!(o.timestamp-r.timestamp>xe(t)));)a--;if(!r)return{x:0,y:0};r===e[0]&&e.length>2&&o.timestamp-r.timestamp>xe(t)*2&&(r=e[1]);let i=Me(o.timestamp-r.timestamp);if(i===0)return{x:0,y:0};let n={x:(o.x-r.x)/i,y:(o.y-r.y)/i};return n.x===1/0&&(n.x=0),n.y===1/0&&(n.y=0),n}function Ub(e,{min:t,max:a},r){return t!==void 0&&e<t?e=r?z(t,e,r.min):Math.max(e,t):a!==void 0&&e>a&&(e=r?z(a,e,r.max):Math.min(e,a)),e}function Vb(e,t,a){return{min:t!==void 0?e.min+t:void 0,max:a!==void 0?e.max+a-(e.max-e.min):void 0}}function Hb(e,{top:t,left:a,bottom:r,right:o}){return{x:Vb(e.x,a,o),y:Vb(e.y,t,r)}}function Ob(e,t){let a=t.min-e.min,r=t.max-e.max;return t.max-t.min<e.max-e.min&&([a,r]=[r,a]),{min:a,max:r}}function qb(e,t){return{x:Ob(e.x,t.x),y:Ob(e.y,t.y)}}function _b(e,t){let a=.5,r=ye(e),o=ye(t);return o>r?a=Yt(t.min,t.max-r,e.min):r>o&&(a=Yt(e.min,e.max-o,t.min)),Se(0,1,a)}function jb(e,t){let a={};return t.min!==void 0&&(a.min=t.min-e.min),t.max!==void 0&&(a.max=t.max-e.min),a}var tc=.35;function Wb(e=tc){return e===!1?e=0:e===!0&&(e=tc),{x:Nb(e,"left","right"),y:Nb(e,"top","bottom")}}function Nb(e,t,a){return{min:zb(e,t),max:zb(e,a)}}function zb(e,t){return typeof e=="number"?e:e[t]||0}var X2=new WeakMap,rc=class{constructor(t){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=ie(),this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=t}start(t,{snapToCursor:a=!1,distanceThreshold:r}={}){let{presenceContext:o}=this.visualElement;if(o&&o.isPresent===!1)return;let i=p=>{a&&this.snapToCursor(Ia(p).point),this.stopAnimation()},n=(p,m)=>{let{drag:y,dragPropagation:v,onDragStart:w}=this.getProps();if(y&&!v&&(this.openDragLock&&this.openDragLock(),this.openDragLock=Lm(y),!this.openDragLock))return;this.latestPointerEvent=p,this.latestPanInfo=m,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),ct(h=>{let g=this.getAxisMotionValue(h).get()||0;if(Ue.test(g)){let{projection:x}=this.visualElement;if(x&&x.layout){let b=x.layout.layoutBox[h];b&&(g=ye(b)*(parseFloat(g)/100))}}this.originPoint[h]=g}),w&&N.update(()=>w(p,m),!1,!0),Si(this.visualElement,"transform");let{animationState:k}=this.visualElement;k&&k.setActive("whileDrag",!0)},s=(p,m)=>{this.latestPointerEvent=p,this.latestPanInfo=m;let{dragPropagation:y,dragDirectionLock:v,onDirectionLock:w,onDrag:k}=this.getProps();if(!y&&!this.openDragLock)return;let{offset:h}=m;if(v&&this.currentDirection===null){this.currentDirection=Q2(h),this.currentDirection!==null&&w&&w(this.currentDirection);return}this.updateAxis("x",m.point,h),this.updateAxis("y",m.point,h),this.visualElement.render(),k&&N.update(()=>k(p,m),!1,!0)},l=(p,m)=>{this.latestPointerEvent=p,this.latestPanInfo=m,this.stop(p,m),this.latestPointerEvent=null,this.latestPanInfo=null},d=()=>{let{dragSnapToOrigin:p}=this.getProps();(p||this.constraints)&&this.startAnimation({x:0,y:0})},{dragSnapToOrigin:u}=this.getProps();this.panSession=new Oi(t,{onSessionStart:i,onStart:n,onMove:s,onSessionEnd:l,resumeAnimation:d},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:u,distanceThreshold:r,contextWindow:Ju(this.visualElement),element:this.visualElement.current})}stop(t,a){let r=t||this.latestPointerEvent,o=a||this.latestPanInfo,i=this.isDragging;if(this.cancel(),!i||!o||!r)return;let{velocity:n}=o;this.startAnimation(n);let{onDragEnd:s}=this.getProps();s&&N.postRender(()=>s(r,o))}cancel(){this.isDragging=!1;let{projection:t,animationState:a}=this.visualElement;t&&(t.isAnimationBlocked=!1),this.endPanSession();let{dragPropagation:r}=this.getProps();!r&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),a&&a.setActive("whileDrag",!1)}endPanSession(){this.panSession&&this.panSession.end(),this.panSession=void 0}updateAxis(t,a,r){let{drag:o}=this.getProps();if(!r||!ac(t,o,this.currentDirection))return;let i=this.getAxisMotionValue(t),n=this.originPoint[t]+r[t];this.constraints&&this.constraints[t]&&(n=Ub(n,this.constraints[t],this.elastic[t])),i.set(n)}resolveConstraints(){let{dragConstraints:t,dragElastic:a}=this.getProps(),r=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):this.visualElement.projection?.layout,o=this.constraints;t&&br(t)?this.constraints||(this.constraints=this.resolveRefConstraints()):t&&r?this.constraints=Hb(r.layoutBox,t):this.constraints=!1,this.elastic=Wb(a),o!==this.constraints&&!br(t)&&r&&this.constraints&&!this.hasMutatedConstraints&&ct(i=>{this.constraints!==!1&&this.getAxisMotionValue(i)&&(this.constraints[i]=jb(r.layoutBox[i],this.constraints[i]))})}resolveRefConstraints(){let{dragConstraints:t,onMeasureDragConstraints:a}=this.getProps();if(!t||!br(t))return!1;let r=t.current;wt(r!==null,"If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.","drag-constraints-ref");let{projection:o}=this.visualElement;if(!o||!o.layout)return!1;o.root&&(o.root.scroll=void 0,o.root.updateScroll());let i=Nm(r,o.root,this.visualElement.getTransformPagePoint()),n=qb(o.layout.layoutBox,i);if(a){let s=a(Rm(n));this.hasMutatedConstraints=!!s,s&&(n=zs(s))}return n}startAnimation(t){let{drag:a,dragMomentum:r,dragElastic:o,dragTransition:i,dragSnapToOrigin:n,onDragTransitionEnd:s}=this.getProps(),l=this.constraints||{},d=ct(u=>{if(!ac(u,a,this.currentDirection))return;let p=l&&l[u]||{};(n===!0||n===u)&&(p={min:0,max:0});let m=o?200:1e6,y=o?40:1e7,v={type:"inertia",velocity:r?t[u]:0,bounceStiffness:m,bounceDamping:y,timeConstant:750,restDelta:1,restSpeed:10,...i,...p};return this.startAxisValueAnimation(u,v)});return Promise.all(d).then(s)}startAxisValueAnimation(t,a){let r=this.getAxisMotionValue(t);return Si(this.visualElement,t),r.start(Jr(t,r,0,a,this.visualElement,!1))}stopAnimation(){ct(t=>this.getAxisMotionValue(t).stop())}getAxisMotionValue(t){let a=`_drag${t.toUpperCase()}`,o=this.visualElement.getProps()[a];return o||this.visualElement.getValue(t,this.visualElement.latestValues[t]??0)}snapToCursor(t){ct(a=>{let{drag:r}=this.getProps();if(!ac(a,r,this.currentDirection))return;let{projection:o}=this.visualElement,i=this.getAxisMotionValue(a);if(o&&o.layout){let{min:n,max:s}=o.layout.layoutBox[a],l=i.get()||0;i.set(t[a]-z(n,s,.5)+l)}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;let{drag:t,dragConstraints:a}=this.getProps(),{projection:r}=this.visualElement;if(!br(a)||!r||!this.constraints)return;this.stopAnimation();let o={x:0,y:0};ct(n=>{let s=this.getAxisMotionValue(n);if(s&&this.constraints!==!1){let l=s.get();o[n]=_b({min:l,max:l},this.constraints[n])}});let{transformTemplate:i}=this.visualElement.getProps();this.visualElement.current.style.transform=i?i({},""):"none",r.root&&r.root.updateScroll(),r.updateLayout(),this.constraints=!1,this.resolveConstraints(),ct(n=>{if(!ac(n,t,null))return;let s=this.getAxisMotionValue(n),{min:l,max:d}=this.constraints[n];s.set(z(l,d,o[n]))}),this.visualElement.render()}addListeners(){if(!this.visualElement.current)return;X2.set(this.visualElement,this);let t=this.visualElement.current,a=wr(t,"pointerdown",d=>{let{drag:u,dragListener:p=!0}=this.getProps(),m=d.target,y=m!==t&&Im(m);u&&p&&!y&&this.start(d)}),r,o=()=>{let{dragConstraints:d}=this.getProps();br(d)&&d.current&&(this.constraints=this.resolveRefConstraints(),r||(r=Y2(t,d.current,()=>this.scalePositionWithinConstraints())))},{projection:i}=this.visualElement,n=i.addEventListener("measure",o);i&&!i.layout&&(i.root&&i.root.updateScroll(),i.updateLayout()),N.read(o);let s=ta(window,"resize",()=>this.scalePositionWithinConstraints()),l=i.addEventListener("didUpdate",(({delta:d,hasLayoutChanged:u})=>{this.isDragging&&u&&(ct(p=>{let m=this.getAxisMotionValue(p);m&&(this.originPoint[p]+=d[p].translate,m.set(m.get()+d[p].translate))}),this.visualElement.render())}));return()=>{s(),a(),n(),l&&l(),r&&r()}}getProps(){let t=this.visualElement.getProps(),{drag:a=!1,dragDirectionLock:r=!1,dragPropagation:o=!1,dragConstraints:i=!1,dragElastic:n=tc,dragMomentum:s=!0}=t;return{...t,drag:a,dragDirectionLock:r,dragPropagation:o,dragConstraints:i,dragElastic:n,dragMomentum:s}}};function Gb(e){let t=!0;return()=>{if(t){t=!1;return}e()}}function Y2(e,t,a){let r=Tu(e,Gb(a)),o=Tu(t,Gb(a));return()=>{r(),o()}}function ac(e,t,a){return(t===!0||t===e)&&(a===null||a===e)}function Q2(e,t=10){let a=null;return Math.abs(e.y)>t?a="y":Math.abs(e.x)>t&&(a="x"),a}var oc=class extends Ie{constructor(t){super(t),this.removeGroupControls=de,this.removeListeners=de,this.controls=new rc(t)}mount(){let{dragControls:t}=this.node.getProps();t&&(this.removeGroupControls=t.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||de}update(){let{dragControls:t}=this.node.getProps(),{dragControls:a}=this.node.prevProps||{};t!==a&&(this.removeGroupControls(),t&&(this.removeGroupControls=t.subscribe(this.controls)))}unmount(){this.removeGroupControls(),this.removeListeners(),this.controls.isDragging||this.controls.endPanSession()}};var lh=e=>(t,a)=>{e&&N.update(()=>e(t,a),!1,!0)},ic=class extends Ie{constructor(){super(...arguments),this.removePointerDownListener=de}onPointerDown(t){this.session=new Oi(t,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:Ju(this.node)})}createPanHandlers(){let{onPanSessionStart:t,onPanStart:a,onPan:r,onPanEnd:o}=this.node.getProps();return{onSessionStart:lh(t),onStart:lh(a),onMove:lh(r),onEnd:(i,n)=>{delete this.session,o&&N.postRender(()=>o(i,n))}}}mount(){this.removePointerDownListener=wr(this.node.current,"pointerdown",t=>this.onPointerDown(t))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}};var $b=O(ze(),1);var Js=O(_(),1);var dh=!1,uh=class extends Js.Component{componentDidMount(){let{visualElement:t,layoutGroup:a,switchLayoutGroup:r,layoutId:o}=this.props,{projection:i}=t;i&&(a.group&&a.group.add(i),r&&r.register&&o&&r.register(i),dh&&i.root.didUpdate(),i.addEventListener("animationComplete",()=>{this.safeToRemove()}),i.setOptions({...i.options,layoutDependency:this.props.layoutDependency,onExitComplete:()=>this.safeToRemove()})),po.hasEverUpdated=!0}getSnapshotBeforeUpdate(t){let{layoutDependency:a,visualElement:r,drag:o,isPresent:i}=this.props,{projection:n}=r;return n&&(n.isPresent=i,t.layoutDependency!==a&&n.setOptions({...n.options,layoutDependency:a}),dh=!0,o||t.layoutDependency!==a||a===void 0||t.isPresent!==i?n.willUpdate():this.safeToRemove(),t.isPresent!==i&&(i?n.promote():n.relegate()||N.postRender(()=>{let s=n.getStack();(!s||!s.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){let{visualElement:t,layoutAnchor:a}=this.props,{projection:r}=t;r&&(r.options.layoutAnchor=a,r.root.didUpdate(),ro.postRender(()=>{!r.currentAnimation&&r.isLead()&&this.safeToRemove()}))}componentWillUnmount(){let{visualElement:t,layoutGroup:a,switchLayoutGroup:r}=this.props,{projection:o}=t;dh=!0,o&&(o.scheduleCheckAfterUnmount(),a&&a.group&&a.group.remove(o),r&&r.deregister&&r.deregister(o))}safeToRemove(){let{safeToRemove:t}=this.props;t&&t()}render(){return null}};function nc(e){let[t,a]=Hu(),r=(0,Js.useContext)(fi);return(0,$b.jsx)(uh,{...e,layoutGroup:r,switchLayoutGroup:(0,Js.useContext)(Ku),isPresent:t,safeToRemove:a})}var Kb={pan:{Feature:ic},drag:{Feature:oc,ProjectionNode:Xs,MeasureLayout:nc}};function Xb(e,t,a){let{props:r}=e;e.animationState&&r.whileHover&&e.animationState.setActive("whileHover",a==="Start");let o="onHover"+a,i=r[o];i&&N.postRender(()=>i(t,Ia(t)))}var sc=class extends Ie{mount(){let{current:t}=this.node;t&&(this.unmount=km(t,(a,r)=>(Xb(this.node,r,"Start"),o=>Xb(this.node,o,"End"))))}unmount(){}};var lc=class extends Ie{constructor(){super(...arguments),this.isActive=!1}onFocus(){let t=!1;try{t=this.node.current.matches(":focus-visible")}catch{t=!0}!t||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=Ot(ta(this.node.current,"focus",()=>this.onFocus()),ta(this.node.current,"blur",()=>this.onBlur()))}unmount(){}};function Yb(e,t,a){let{props:r}=e;if(e.current instanceof HTMLButtonElement&&e.current.disabled)return;e.animationState&&r.whileTap&&e.animationState.setActive("whileTap",a==="Start");let o="onTap"+(a==="End"?"":a),i=r[o];i&&N.postRender(()=>i(t,Ia(t)))}var dc=class extends Ie{mount(){let{current:t}=this.node;if(!t)return;let{globalTapTarget:a,propagate:r}=this.node.props;this.unmount=Tm(t,(o,i)=>(Yb(this.node,i,"Start"),(n,{success:s})=>Yb(this.node,n,s?"End":"Cancel")),{useGlobalTarget:a,stopPropagation:r?.tap===!1})}unmount(){}};var fh=new WeakMap,ch=new WeakMap,Z2=e=>{let t=fh.get(e.target);t&&t(e)},J2=e=>{e.forEach(Z2)};function eI({root:e,...t}){let a=e||document;ch.has(a)||ch.set(a,{});let r=ch.get(a),o=JSON.stringify(t);return r[o]||(r[o]=new IntersectionObserver(J2,{root:e,...t})),r[o]}function Qb(e,t,a){let r=eI(t);return fh.set(e,a),r.observe(e),()=>{fh.delete(e),r.unobserve(e)}}var tI={some:0,all:1},uc=class extends Ie{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.stopObserver?.();let{viewport:t={}}=this.node.getProps(),{root:a,margin:r,amount:o="some",once:i}=t,n={root:a?a.current:void 0,rootMargin:r,threshold:typeof o=="number"?o:tI[o]},s=l=>{let{isIntersecting:d}=l;if(this.isInView===d||(this.isInView=d,i&&!d&&this.hasEnteredView))return;d&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",d);let{onViewportEnter:u,onViewportLeave:p}=this.node.getProps(),m=d?u:p;m&&m(l)};this.stopObserver=Qb(this.node.current,n,s)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;let{props:t,prevProps:a}=this.node;["amount","margin","root"].some(aI(t,a))&&this.startObserver()}unmount(){this.stopObserver?.(),this.hasEnteredView=!1,this.isInView=!1}};function aI({viewport:e={}},{viewport:t={}}={}){return a=>e[a]!==t[a]}var Zb={inView:{Feature:uc},tap:{Feature:dc},focus:{Feature:lc},hover:{Feature:sc}};var Jb={layout:{ProjectionNode:Xs,MeasureLayout:nc}};var ew={...Ab,...Zb,...Kb,...Jb};var ph=Ib(ew,Tb);var tw=O(_(),1);function mh(){!no.current&&Vs();let[e]=(0,tw.useState)(gr.current);return e}var hh=ph;var aw={type:"spring",stiffness:360,damping:38,mass:.86},rw={duration:.18,ease:[.22,1,.36,1]},gh={duration:0};var j=O(ze(),1);function oI(e,t){let a=Math.abs(e-t);return a===0?1:a===1?.68:a===2?.44:.25}function ow({versions:e,selectedId:t,daemonBase:a,onSelect:r,onOpenEvidence:o,onCompare:i,onRevise:n}){let[s,l]=(0,go.useState)(null),[d,u]=(0,go.useState)(null),p=(0,go.useRef)([]),m=mh(),y=(0,go.useMemo)(()=>[...e].reverse(),[e]),v=Math.max(0,y.findIndex(x=>x.id===t)),w=s??d??t??y[0]?.id,k=Math.max(0,y.findIndex(x=>x.id===w)),h=y.find(x=>x.id===w),g=x=>{let b=Math.max(0,Math.min(y.length-1,x)),S=y[b];S&&(p.current[b]?.focus(),l(S.id))};return e.length===0?(0,j.jsxs)("div",{className:"dide-version-rail dide-version-rail-empty","aria-label":"Version navigation",children:[(0,j.jsx)("span",{className:"dide-version-rail-caption",children:"Versions"}),(0,j.jsx)("div",{"aria-hidden":"true",children:Array.from({length:7},(x,b)=>(0,j.jsx)("i",{style:{"--dide-tick-scale":.25+(b===3?.35:0)}},b))})]}):(0,j.jsxs)("nav",{className:"dide-version-rail","aria-label":"Version navigation",onPointerLeave:()=>l(null),onKeyDown:x=>{x.key==="Escape"&&(u(null),l(null),p.current[v]?.focus())},children:[(0,j.jsx)("span",{className:"dide-version-rail-caption",children:"Versions"}),(0,j.jsx)("div",{className:"dide-version-ticks",children:y.map((x,b)=>{let S=x.id===t,P=x.id===w;return(0,j.jsx)("button",{ref:C=>{p.current[b]=C},className:"dide-version-tick","data-selected":S,"data-active":P,"aria-label":`${x.name}, ${new Date(x.timestamp).toLocaleString()}`,"aria-current":S?"step":void 0,tabIndex:S||!t&&b===0?0:-1,style:{"--dide-tick-scale":oI(b,k)},onPointerEnter:()=>l(x.id),onFocus:()=>l(x.id),onBlur:C=>{C.currentTarget.parentElement?.parentElement?.contains(C.relatedTarget)||l(null)},onClick:()=>{u(x.id),l(x.id),r(x)},onKeyDown:C=>{C.key==="ArrowDown"||C.key==="ArrowRight"?(C.preventDefault(),g(b+1)):C.key==="ArrowUp"||C.key==="ArrowLeft"?(C.preventDefault(),g(b-1)):C.key==="Home"?(C.preventDefault(),g(0)):C.key==="End"&&(C.preventDefault(),g(y.length-1))},children:(0,j.jsx)(hh.span,{layout:!0,transition:m?gh:aw,"aria-hidden":"true"})},x.id)})}),(0,j.jsx)(oh,{children:h&&(s||d)&&(0,j.jsxs)(hh.section,{className:"dide-version-preview",initial:m?!1:{opacity:0,x:-8,scale:.985},animate:{opacity:1,x:0,scale:1},exit:m?{opacity:0}:{opacity:0,x:-6,scale:.99},transition:m?gh:rw,"aria-label":`Preview ${h.name}`,children:[(0,j.jsxs)("div",{className:"dide-version-preview-media",children:[(0,j.jsx)("img",{src:`${a}${h.screenshotPath}`,alt:`Screenshot of ${h.name}`}),(0,j.jsx)("span",{"data-status":h.status,children:h.status??"draft"})]}),(0,j.jsxs)("header",{children:[(0,j.jsxs)("div",{children:[(0,j.jsx)("strong",{children:h.name}),(0,j.jsx)("time",{children:new Date(h.timestamp).toLocaleString()})]}),d&&(0,j.jsx)("button",{onClick:()=>{u(null),l(null)},"aria-label":"Close pinned version preview",children:(0,j.jsx)(Xt,{size:12})})]}),h.note&&(0,j.jsx)("p",{children:h.note}),(0,j.jsxs)("div",{className:"dide-version-preview-facts",children:[(0,j.jsx)("span",{children:h.audit?`${h.audit.health}/100 health`:"not audited"}),(0,j.jsxs)("span",{children:[h.evidence?.messageCount??0," messages"]}),(0,j.jsx)("span",{children:h.workspaceCaptured?"source captured":"visual only"})]}),(0,j.jsxs)("div",{className:"dide-version-preview-actions",children:[(0,j.jsxs)("button",{onClick:()=>o(h),children:[(0,j.jsx)(ar,{size:11}),"Evidence"]}),(0,j.jsxs)("button",{onClick:()=>i(h),children:[(0,j.jsx)(es,{size:11}),"Compare"]}),(0,j.jsxs)("button",{onClick:()=>n(h),children:[(0,j.jsx)(rs,{size:11}),"Revise"]})]})]},h.id)})]})}function iw(e,t){if(e.match(/^[a-z]+:\/\//i))return e;if(e.match(/^\/\//))return window.location.protocol+e;if(e.match(/^[a-z]+:/i))return e;let a=document.implementation.createHTMLDocument(),r=a.createElement("base"),o=a.createElement("a");return a.head.appendChild(r),a.body.appendChild(o),t&&(r.href=t),o.href=e,o.href}var nw=(()=>{let e=0,t=()=>`0000${(Math.random()*36**4<<0).toString(36)}`.slice(-4);return()=>(e+=1,`u${t()}${e}`)})();function Ut(e){let t=[];for(let a=0,r=e.length;a<r;a++)t.push(e[a]);return t}var Ni=null;function fc(e={}){return Ni||(e.includeStyleProperties?(Ni=e.includeStyleProperties,Ni):(Ni=Ut(window.getComputedStyle(document.documentElement)),Ni))}function cc(e,t){let r=(e.ownerDocument.defaultView||window).getComputedStyle(e).getPropertyValue(t);return r?parseFloat(r.replace("px","")):0}function iI(e){let t=cc(e,"border-left-width"),a=cc(e,"border-right-width");return e.clientWidth+t+a}function nI(e){let t=cc(e,"border-top-width"),a=cc(e,"border-bottom-width");return e.clientHeight+t+a}function xh(e,t={}){let a=t.width||iI(e),r=t.height||nI(e);return{width:a,height:r}}function sw(){let e,t;try{t=process}catch{}let a=t&&t.env?t.env.devicePixelRatio:null;return a&&(e=parseInt(a,10),Number.isNaN(e)&&(e=1)),e||window.devicePixelRatio||1}var ft=16384;function lw(e){(e.width>ft||e.height>ft)&&(e.width>ft&&e.height>ft?e.width>e.height?(e.height*=ft/e.width,e.width=ft):(e.width*=ft/e.height,e.height=ft):e.width>ft?(e.height*=ft/e.width,e.width=ft):(e.width*=ft/e.height,e.height=ft))}function zi(e){return new Promise((t,a)=>{let r=new Image;r.onload=()=>{r.decode().then(()=>{requestAnimationFrame(()=>t(r))})},r.onerror=a,r.crossOrigin="anonymous",r.decoding="async",r.src=e})}async function sI(e){return Promise.resolve().then(()=>new XMLSerializer().serializeToString(e)).then(encodeURIComponent).then(t=>`data:image/svg+xml;charset=utf-8,${t}`)}async function dw(e,t,a){let r="http://www.w3.org/2000/svg",o=document.createElementNS(r,"svg"),i=document.createElementNS(r,"foreignObject");return o.setAttribute("width",`${t}`),o.setAttribute("height",`${a}`),o.setAttribute("viewBox",`0 0 ${t} ${a}`),i.setAttribute("width","100%"),i.setAttribute("height","100%"),i.setAttribute("x","0"),i.setAttribute("y","0"),i.setAttribute("externalResourcesRequired","true"),o.appendChild(i),i.appendChild(e),sI(o)}var He=(e,t)=>{if(e instanceof t)return!0;let a=Object.getPrototypeOf(e);return a===null?!1:a.constructor.name===t.name||He(a,t)};function lI(e){let t=e.getPropertyValue("content");return`${e.cssText} content: '${t.replace(/'|"/g,"")}';`}function dI(e,t){return fc(t).map(a=>{let r=e.getPropertyValue(a),o=e.getPropertyPriority(a);return`${a}: ${r}${o?" !important":""};`}).join(" ")}function uI(e,t,a,r){let o=`.${e}:${t}`,i=a.cssText?lI(a):dI(a,r);return document.createTextNode(`${o}{${i}}`)}function uw(e,t,a,r){let o=window.getComputedStyle(e,a),i=o.getPropertyValue("content");if(i===""||i==="none")return;let n=nw();try{t.className=`${t.className} ${n}`}catch{return}let s=document.createElement("style");s.appendChild(uI(n,a,o,r)),t.appendChild(s)}function cw(e,t,a){uw(e,t,":before",a),uw(e,t,":after",a)}var fw="application/font-woff",pw="image/jpeg",cI={woff:fw,woff2:fw,ttf:"application/font-truetype",eot:"application/vnd.ms-fontobject",png:"image/png",jpg:pw,jpeg:pw,gif:"image/gif",tiff:"image/tiff",svg:"image/svg+xml",webp:"image/webp"};function fI(e){let t=/\.([^./]*?)$/g.exec(e);return t?t[1]:""}function Ui(e){let t=fI(e).toLowerCase();return cI[t]||""}function pI(e){return e.split(/,/)[1]}function el(e){return e.search(/^(data:)/)!==-1}function yh(e,t){return`data:${t};base64,${e}`}async function bh(e,t,a){let r=await fetch(e,t);if(r.status===404)throw new Error(`Resource "${r.url}" not found`);let o=await r.blob();return new Promise((i,n)=>{let s=new FileReader;s.onerror=n,s.onloadend=()=>{try{i(a({res:r,result:s.result}))}catch(l){n(l)}},s.readAsDataURL(o)})}var vh={};function mI(e,t,a){let r=e.replace(/\?.*/,"");return a&&(r=e),/ttf|otf|eot|woff2?/i.test(r)&&(r=r.replace(/.*\//,"")),t?`[${t}]${r}`:r}async function Hi(e,t,a){let r=mI(e,t,a.includeQueryParams);if(vh[r]!=null)return vh[r];a.cacheBust&&(e+=(/\?/.test(e)?"&":"?")+new Date().getTime());let o;try{let i=await bh(e,a.fetchRequestInit,({res:n,result:s})=>(t||(t=n.headers.get("Content-Type")||""),pI(s)));o=yh(i,t)}catch(i){o=a.imagePlaceholder||"";let n=`Failed to fetch resource: ${e}`;i&&(n=typeof i=="string"?i:i.message),n&&console.warn(n)}return vh[r]=o,o}async function hI(e){let t=e.toDataURL();return t==="data:,"?e.cloneNode(!1):zi(t)}async function gI(e,t){if(e.currentSrc){let i=document.createElement("canvas"),n=i.getContext("2d");i.width=e.clientWidth,i.height=e.clientHeight,n?.drawImage(e,0,0,i.width,i.height);let s=i.toDataURL();return zi(s)}let a=e.poster,r=Ui(a),o=await Hi(a,r,t);return zi(o)}async function xI(e,t){var a;try{if(!((a=e?.contentDocument)===null||a===void 0)&&a.body)return await tl(e.contentDocument.body,t,!0)}catch{}return e.cloneNode(!1)}async function vI(e,t){return He(e,HTMLCanvasElement)?hI(e):He(e,HTMLVideoElement)?gI(e,t):He(e,HTMLIFrameElement)?xI(e,t):e.cloneNode(mw(e))}var yI=e=>e.tagName!=null&&e.tagName.toUpperCase()==="SLOT",mw=e=>e.tagName!=null&&e.tagName.toUpperCase()==="SVG";async function bI(e,t,a){var r,o;if(mw(t))return t;let i=[];return yI(e)&&e.assignedNodes?i=Ut(e.assignedNodes()):He(e,HTMLIFrameElement)&&(!((r=e.contentDocument)===null||r===void 0)&&r.body)?i=Ut(e.contentDocument.body.childNodes):i=Ut(((o=e.shadowRoot)!==null&&o!==void 0?o:e).childNodes),i.length===0||He(e,HTMLVideoElement)||await i.reduce((n,s)=>n.then(()=>tl(s,a)).then(l=>{l&&t.appendChild(l)}),Promise.resolve()),t}function wI(e,t,a){let r=t.style;if(!r)return;let o=window.getComputedStyle(e);o.cssText?(r.cssText=o.cssText,r.transformOrigin=o.transformOrigin):fc(a).forEach(i=>{let n=o.getPropertyValue(i);i==="font-size"&&n.endsWith("px")&&(n=`${Math.floor(parseFloat(n.substring(0,n.length-2)))-.1}px`),He(e,HTMLIFrameElement)&&i==="display"&&n==="inline"&&(n="block"),i==="d"&&t.getAttribute("d")&&(n=`path(${t.getAttribute("d")})`),r.setProperty(i,n,o.getPropertyPriority(i))})}function LI(e,t){He(e,HTMLTextAreaElement)&&(t.innerHTML=e.value),He(e,HTMLInputElement)&&t.setAttribute("value",e.value)}function kI(e,t){if(He(e,HTMLSelectElement)){let r=Array.from(t.children).find(o=>e.value===o.getAttribute("value"));r&&r.setAttribute("selected","")}}function SI(e,t,a){return He(t,Element)&&(wI(e,t,a),cw(e,t,a),LI(e,t),kI(e,t)),t}async function CI(e,t){let a=e.querySelectorAll?e.querySelectorAll("use"):[];if(a.length===0)return e;let r={};for(let i=0;i<a.length;i++){let s=a[i].getAttribute("xlink:href");if(s){let l=e.querySelector(s),d=document.querySelector(s);!l&&d&&!r[s]&&(r[s]=await tl(d,t,!0))}}let o=Object.values(r);if(o.length){let i="http://www.w3.org/1999/xhtml",n=document.createElementNS(i,"svg");n.setAttribute("xmlns",i),n.style.position="absolute",n.style.width="0",n.style.height="0",n.style.overflow="hidden",n.style.display="none";let s=document.createElementNS(i,"defs");n.appendChild(s);for(let l=0;l<o.length;l++)s.appendChild(o[l]);e.appendChild(n)}return e}async function tl(e,t,a){return!a&&t.filter&&!t.filter(e)?null:Promise.resolve(e).then(r=>vI(r,t)).then(r=>bI(e,r,t)).then(r=>SI(e,r,t)).then(r=>CI(r,t))}var hw=/url\((['"]?)([^'"]+?)\1\)/g,II=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,PI=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function TI(e){let t=e.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1");return new RegExp(`(url\\(['"]?)(${t})(['"]?\\))`,"g")}function AI(e){let t=[];return e.replace(hw,(a,r,o)=>(t.push(o),a)),t.filter(a=>!el(a))}async function MI(e,t,a,r,o){try{let i=a?iw(t,a):t,n=Ui(t),s;if(o){let l=await o(i);s=yh(l,n)}else s=await Hi(i,n,r);return e.replace(TI(t),`$1${s}$3`)}catch{}return e}function DI(e,{preferredFontFormat:t}){return t?e.replace(PI,a=>{for(;;){let[r,,o]=II.exec(a)||[];if(!o)return"";if(o===t)return`src: ${r};`}}):e}function wh(e){return e.search(hw)!==-1}async function pc(e,t,a){if(!wh(e))return e;let r=DI(e,a);return AI(r).reduce((i,n)=>i.then(s=>MI(s,n,t,a)),Promise.resolve(r))}async function qi(e,t,a){var r;let o=(r=t.style)===null||r===void 0?void 0:r.getPropertyValue(e);if(o){let i=await pc(o,null,a);return t.style.setProperty(e,i,t.style.getPropertyPriority(e)),!0}return!1}async function RI(e,t){await qi("background",e,t)||await qi("background-image",e,t),await qi("mask",e,t)||await qi("-webkit-mask",e,t)||await qi("mask-image",e,t)||await qi("-webkit-mask-image",e,t)}async function EI(e,t){let a=He(e,HTMLImageElement);if(!(a&&!el(e.src))&&!(He(e,SVGImageElement)&&!el(e.href.baseVal)))return;let r=a?e.src:e.href.baseVal,o=await Hi(r,Ui(r),t);await new Promise((i,n)=>{e.onload=i,e.onerror=t.onImageErrorHandler?(...l)=>{try{i(t.onImageErrorHandler(...l))}catch(d){n(d)}}:n;let s=e;s.decode&&(s.decode=i),s.loading==="lazy"&&(s.loading="eager"),a?(e.srcset="",e.src=o):e.href.baseVal=o})}async function FI(e,t){let r=Ut(e.childNodes).map(o=>Lh(o,t));await Promise.all(r).then(()=>e)}async function Lh(e,t){He(e,Element)&&(await RI(e,t),await EI(e,t),await FI(e,t))}function gw(e,t){let{style:a}=e;t.backgroundColor&&(a.backgroundColor=t.backgroundColor),t.width&&(a.width=`${t.width}px`),t.height&&(a.height=`${t.height}px`);let r=t.style;return r!=null&&Object.keys(r).forEach(o=>{a[o]=r[o]}),e}var xw={};async function vw(e){let t=xw[e];if(t!=null)return t;let r=await(await fetch(e)).text();return t={url:e,cssText:r},xw[e]=t,t}async function yw(e,t){let a=e.cssText,r=/url\(["']?([^"')]+)["']?\)/g,i=(a.match(/url\([^)]+\)/g)||[]).map(async n=>{let s=n.replace(r,"$1");return s.startsWith("https://")||(s=new URL(s,e.url).href),bh(s,t.fetchRequestInit,({result:l})=>(a=a.replace(n,`url(${l})`),[n,l]))});return Promise.all(i).then(()=>a)}function bw(e){if(e==null)return[];let t=[],a=/(\/\*[\s\S]*?\*\/)/gi,r=e.replace(a,""),o=new RegExp("((@.*?keyframes [\\s\\S]*?){([\\s\\S]*?}\\s*?)})","gi");for(;;){let l=o.exec(r);if(l===null)break;t.push(l[0])}r=r.replace(o,"");let i=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,n="((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})",s=new RegExp(n,"gi");for(;;){let l=i.exec(r);if(l===null){if(l=s.exec(r),l===null)break;i.lastIndex=s.lastIndex}else s.lastIndex=i.lastIndex;t.push(l[0])}return t}async function BI(e,t){let a=[],r=[];return e.forEach(o=>{if("cssRules"in o)try{Ut(o.cssRules||[]).forEach((i,n)=>{if(i.type===CSSRule.IMPORT_RULE){let s=n+1,l=i.href,d=vw(l).then(u=>yw(u,t)).then(u=>bw(u).forEach(p=>{try{o.insertRule(p,p.startsWith("@import")?s+=1:o.cssRules.length)}catch(m){console.error("Error inserting rule from remote css",{rule:p,error:m})}})).catch(u=>{console.error("Error loading remote css",u.toString())});r.push(d)}})}catch(i){let n=e.find(s=>s.href==null)||document.styleSheets[0];o.href!=null&&r.push(vw(o.href).then(s=>yw(s,t)).then(s=>bw(s).forEach(l=>{n.insertRule(l,n.cssRules.length)})).catch(s=>{console.error("Error loading remote stylesheet",s)})),console.error("Error inlining remote css file",i)}}),Promise.all(r).then(()=>(e.forEach(o=>{if("cssRules"in o)try{Ut(o.cssRules||[]).forEach(i=>{a.push(i)})}catch(i){console.error(`Error while reading CSS rules from ${o.href}`,i)}}),a))}function VI(e){return e.filter(t=>t.type===CSSRule.FONT_FACE_RULE).filter(t=>wh(t.style.getPropertyValue("src")))}async function OI(e,t){if(e.ownerDocument==null)throw new Error("Provided element is not within a Document");let a=Ut(e.ownerDocument.styleSheets),r=await BI(a,t);return VI(r)}function ww(e){return e.trim().replace(/["']/g,"")}function NI(e){let t=new Set;function a(r){(r.style.fontFamily||getComputedStyle(r).fontFamily).split(",").forEach(i=>{t.add(ww(i))}),Array.from(r.children).forEach(i=>{i instanceof HTMLElement&&a(i)})}return a(e),t}async function Lw(e,t){let a=await OI(e,t),r=NI(e);return(await Promise.all(a.filter(i=>r.has(ww(i.style.fontFamily))).map(i=>{let n=i.parentStyleSheet?i.parentStyleSheet.href:null;return pc(i.cssText,n,t)}))).join(`
`)}async function kw(e,t){let a=t.fontEmbedCSS!=null?t.fontEmbedCSS:t.skipFonts?null:await Lw(e,t);if(a){let r=document.createElement("style"),o=document.createTextNode(a);r.appendChild(o),e.firstChild?e.insertBefore(r,e.firstChild):e.appendChild(r)}}async function zI(e,t={}){let{width:a,height:r}=xh(e,t),o=await tl(e,t,!0);return await kw(o,t),await Lh(o,t),gw(o,t),await dw(o,a,r)}async function UI(e,t={}){let{width:a,height:r}=xh(e,t),o=await zI(e,t),i=await zi(o),n=document.createElement("canvas"),s=n.getContext("2d"),l=t.pixelRatio||sw(),d=t.canvasWidth||a,u=t.canvasHeight||r;return n.width=d*l,n.height=u*l,t.skipAutoScale||lw(n),n.style.width=`${d}`,n.style.height=`${u}`,t.backgroundColor&&(s.fillStyle=t.backgroundColor,s.fillRect(0,0,n.width,n.height)),s.drawImage(i,0,0,n.width,n.height),n}async function Sw(e,t={}){return(await UI(e,t)).toDataURL()}async function kh(){return Sw(document.body,{filter:e=>!(e instanceof HTMLElement&&e.hasAttribute("data-design-ide")),pixelRatio:1,backgroundColor:getComputedStyle(document.body).backgroundColor||"#ffffff",width:window.innerWidth,height:window.innerHeight,style:{margin:"0"}})}async function Cw(e){let t=await kh();return new Promise((a,r)=>{let o=new Image;o.onload=()=>{let i=document.createElement("canvas");i.width=window.innerWidth,i.height=window.innerHeight;let n=i.getContext("2d");if(!n)return r(new Error("no 2d context"));n.drawImage(o,0,0,i.width,i.height),n.drawImage(e,0,0,i.width,i.height),a(i.toDataURL("image/png"))},o.onerror=r,o.src=t})}var Iw=`
:root {
  --dide-studio-width: 468px;
  --dide-font: "Avenir Next", "Gill Sans", sans-serif;
  --dide-display: "Avenir Next Condensed", "DIN Condensed", "Gill Sans", sans-serif;
  --dide-mono: "Berkeley Mono", "SFMono-Regular", Consolas, monospace;
  --dide-ink: #171512;
  --dide-paper: #f4f0e8;
  --dide-paper-2: #ebe5da;
  --dide-paper-3: #ded5c7;
  --dide-signal: #ef4f32;
  --dide-signal-soft: rgba(239, 79, 50, 0.12);
  --dide-electric: #2364ff;
  --dide-green: #16794c;
  --dide-yellow: #a66000;
  --dide-line: rgba(23, 21, 18, 0.14);
  --dide-line-strong: rgba(23, 21, 18, 0.28);
}

html.dide-docked { margin-right: var(--dide-studio-width) !important; }
html[data-dide-viewport="tablet"] body:not([data-design-ide]) {
  max-width: 820px !important;
  margin-left: auto !important;
  margin-right: auto !important;
  box-shadow: 0 0 0 1px rgba(23, 21, 18, 0.14);
}
html[data-dide-viewport="mobile"] body:not([data-design-ide]) {
  max-width: 390px !important;
  margin-left: auto !important;
  margin-right: auto !important;
  box-shadow: 0 0 0 1px rgba(23, 21, 18, 0.14);
}

.dide-rail {
  width: var(--dide-studio-width);
  background:
    linear-gradient(var(--dide-line) 1px, transparent 1px),
    linear-gradient(90deg, var(--dide-line) 1px, transparent 1px),
    var(--dide-paper);
  background-size: 24px 24px;
  border-left-color: var(--dide-ink);
  color: var(--dide-ink);
  box-shadow: -18px 0 60px rgba(35, 28, 20, 0.14);
  display: grid;
  grid-template-columns: 66px minmax(0, 1fr);
  grid-template-rows: 58px minmax(0, 1fr);
}
.dide-rail::before {
  content: "";
  position: absolute;
  inset: 0 auto 0 0;
  width: 3px;
  background: var(--dide-signal);
  z-index: 3;
}
.dide-resize {
  position: absolute;
  inset: 0 auto 0 -6px;
  width: 12px;
  cursor: ew-resize;
  z-index: 5;
}
.dide-resize:hover { background: rgba(239, 79, 50, 0.12); }

.dide-header {
  grid-column: 1 / -1;
  min-height: 58px;
  padding: 10px 14px 10px 17px;
  background: rgba(244, 240, 232, 0.94);
  backdrop-filter: blur(18px);
  border-bottom-color: var(--dide-line-strong);
}
.dide-brand { display: flex; align-items: center; gap: 10px; min-width: 0; }
.dide-mark {
  display: grid;
  place-items: center;
  width: 29px;
  height: 29px;
  color: var(--dide-paper);
  background: var(--dide-ink);
  border-radius: 2px;
  font-family: var(--dide-mono);
  font-size: 12px;
  font-weight: 800;
  transform: rotate(-2deg);
}
.dide-brand-copy { min-width: 0; }
.dide-wordmark { font-size: 13px; letter-spacing: -0.025em; }
.dide-project { color: var(--dide-cream-text-tertiary); font: 10px/1.2 var(--dide-mono); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dide-status-cluster { display: flex; align-items: center; gap: 8px; }
.dide-status-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 6px;
  border: 1px solid var(--dide-line);
  background: rgba(244, 240, 232, 0.8);
  font: 9px/1 var(--dide-mono);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.dide-tabs {
  grid-column: 1;
  grid-row: 2;
  display: flex;
  flex-direction: column;
  padding: 8px 6px;
  gap: 3px;
  overflow-y: auto;
  background: var(--dide-ink);
  border: 0;
  border-right: 1px solid rgba(255,255,255,.08);
  scrollbar-width: thin;
}
.dide-tabs::-webkit-scrollbar { display: none; }
.dide-tab {
  flex: 0 0 auto;
  min-width: 0;
  min-height: 51px;
  padding: 7px 3px;
  border: 1px solid transparent;
  border-radius: 2px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  font: 8px/1 var(--dide-mono);
  letter-spacing: 0.04em;
  color: rgba(244, 240, 232, 0.5);
}
.dide-tab[data-active="true"] {
  color: var(--dide-paper);
  border-color: rgba(255,255,255,.12);
  background: rgba(255,255,255,.09);
  box-shadow: inset 2px 0 0 var(--dide-signal);
}
.dide-tab:hover { color: var(--dide-paper); background: rgba(255,255,255,.06); }

.dide-body { grid-column: 2; grid-row: 2; min-width: 0; padding: 18px 18px 28px; background: rgba(244, 240, 232, 0.9); }
.dide-section { margin-bottom: 22px; }
.dide-section:last-child { margin-bottom: 0; }
.dide-section-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 9px; }
.dide-label { margin: 0; color: rgba(23, 21, 18, 0.48); font: 700 9px/1 var(--dide-mono); letter-spacing: 0.1em; }
.dide-kicker { color: var(--dide-signal); font: 700 9px/1 var(--dide-mono); letter-spacing: 0.08em; text-transform: uppercase; }
.dide-title { margin: 5px 0 7px; font-family: var(--dide-display); font-size: 25px; font-weight: 600; line-height: 1.02; letter-spacing: -0.035em; text-wrap: balance; }
.dide-copy { margin: 0; color: rgba(23, 21, 18, 0.65); font-size: 12px; line-height: 1.55; }

.dide-card {
  background: rgba(250, 247, 241, 0.94);
  border-color: var(--dide-line);
  border-radius: 3px;
  box-shadow: 0 1px 0 rgba(255,255,255,0.72);
}
.dide-card[data-tone="signal"] { border-left: 3px solid var(--dide-signal); }
.dide-card[data-tone="ink"] { background: var(--dide-ink); color: var(--dide-paper); border-color: var(--dide-ink); }
.dide-card-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.dide-meta { color: rgba(23, 21, 18, 0.5); font: 10px/1.35 var(--dide-mono); }
.dide-card[data-tone="ink"] .dide-meta { color: rgba(244, 240, 232, 0.56); }

.dide-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.dide-metric { padding: 12px; border: 1px solid var(--dide-line); background: rgba(250, 247, 241, 0.86); }
.dide-metric-value { font: 650 28px/1 var(--dide-font); letter-spacing: -0.05em; font-variant-numeric: tabular-nums; }
.dide-metric-label { margin-top: 5px; color: rgba(23, 21, 18, 0.45); font: 9px/1.2 var(--dide-mono); text-transform: uppercase; letter-spacing: 0.08em; }

.dide-action-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; }
.dide-action {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  min-height: 70px;
  padding: 10px;
  text-align: left;
  border: 1px solid var(--dide-line);
  border-radius: 3px;
  background: rgba(250, 247, 241, 0.88);
  color: var(--dide-ink);
  cursor: pointer;
  transition: transform 120ms ease, border-color 120ms ease, background 120ms ease;
}
.dide-action:hover { transform: translateY(-1px); border-color: var(--dide-ink); background: #fffdf8; }
.dide-action-icon { display: grid; place-items: center; width: 25px; height: 25px; flex: none; color: var(--dide-paper); background: var(--dide-ink); border-radius: 2px; }
.dide-action strong { display: block; font-size: 11px; line-height: 1.2; }
.dide-action span { display: block; margin-top: 4px; color: rgba(23, 21, 18, 0.48); font-size: 9.5px; line-height: 1.35; }

.dide-btn, .dide-btn-secondary, .dide-btn-ghost {
  min-height: 32px;
  border-radius: 2px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.02em;
}
.dide-btn { background: var(--dide-ink); color: var(--dide-paper); }
.dide-btn:hover:not(:disabled) { background: var(--dide-signal); opacity: 1; }
.dide-btn-secondary { background: var(--dide-paper-2); color: var(--dide-ink); border: 1px solid var(--dide-line-strong); }
.dide-btn-ghost { color: var(--dide-ink); border-color: var(--dide-line-strong); }
.dide-btn-row { display: flex; gap: 7px; flex-wrap: wrap; }
.dide-btn-row > * { flex: 1; }
.dide-iconbtn { border-radius: 2px; }
.dide-input, .dide-textarea, .dide-select {
  width: 100%;
  min-height: 34px;
  padding: 8px 9px;
  border: 1px solid var(--dide-line-strong);
  border-radius: 2px;
  color: var(--dide-ink);
  background: #fffdf8;
  font: 11px/1.4 var(--dide-font);
  outline: none;
}
.dide-input:focus, .dide-textarea:focus, .dide-select:focus { border-color: var(--dide-electric); box-shadow: 0 0 0 2px rgba(35, 100, 255, 0.1); }
.dide-textarea { min-height: 68px; resize: vertical; }

.dide-viewport-switch { display: flex; gap: 3px; padding: 3px; background: var(--dide-paper-2); border: 1px solid var(--dide-line); }
.dide-viewport-switch button { display: grid; place-items: center; width: 30px; height: 25px; color: rgba(23,21,18,.45); background: transparent; border: 0; cursor: pointer; }
.dide-viewport-switch button[data-active="true"] { color: var(--dide-paper); background: var(--dide-ink); }

.dide-selector { padding: 9px; margin-bottom: 10px; background: var(--dide-ink); color: var(--dide-paper); font: 10px/1.45 var(--dide-mono); word-break: break-all; }
.dide-violation { border-radius: 2px; }
.dide-violation[data-severity="error"] { border-left-color: var(--dide-signal); }
.dide-violation[data-severity="warning"] { border-left-color: var(--dide-yellow); }
.dide-score-value[data-tone="good"] { color: var(--dide-green); }
.dide-score-value[data-tone="warn"] { color: var(--dide-yellow); }
.dide-score-value[data-tone="bad"] { color: var(--dide-signal); }

.dide-chat { display: flex; flex-direction: column; min-height: calc(100vh - 154px); }
.dide-chat-log { flex: 1; overflow-y: auto; padding-bottom: 10px; }
.dide-msg { border-radius: 3px; line-height: 1.55; }
.dide-msg[data-role="user"] { margin-left: 28px; background: var(--dide-ink); color: var(--dide-paper); border-color: var(--dide-ink); }
.dide-msg[data-role="assistant"] { margin-right: 18px; background: #fffdf8; border-color: var(--dide-line-strong); }
.dide-msg[data-role="system"] { background: var(--dide-signal-soft); color: #9e260f; border-color: rgba(239,79,50,.28); }
.dide-composer { position: sticky; bottom: 0; padding-top: 9px; background: linear-gradient(transparent, var(--dide-paper) 18%); }
.dide-composer-row { display: flex; gap: 7px; align-items: flex-end; }
.dide-composer .dide-textarea { min-height: 58px; }
.dide-context-line { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 6px 0 8px; color: rgba(23,21,18,.48); font: 9px/1.3 var(--dide-mono); }

.dide-version { padding: 7px; border-radius: 3px; align-items: stretch; }
.dide-version img { width: 108px; height: 66px; border-radius: 1px; }
.dide-version-main { flex: 1; min-width: 0; display: flex; flex-direction: column; justify-content: space-between; }
.dide-version-title { font-size: 11px; font-weight: 700; }
.dide-version-actions { display: flex; gap: 4px; margin-top: 6px; }
.dide-version-actions { flex-wrap: wrap; }
.dide-version-actions button { min-height: 23px; padding: 3px 6px; font-size: 9px; }
.dide-badge { display: inline-flex; align-items: center; padding: 2px 5px; border: 1px solid var(--dide-line); font: 8px/1.2 var(--dide-mono); text-transform: uppercase; letter-spacing: .06em; }
.dide-badge[data-status="approved"] { color: var(--dide-green); border-color: rgba(22,121,76,.35); background: rgba(22,121,76,.08); }
.dide-badge[data-status="rejected"] { color: #a72d17; border-color: rgba(239,79,50,.35); background: var(--dide-signal-soft); }
.dide-compare { grid-template-columns: 1fr 1fr; }

.dide-search { position: relative; margin-bottom: 10px; }
.dide-search svg { position: absolute; left: 9px; top: 9px; color: rgba(23,21,18,.42); }
.dide-search .dide-input { padding-left: 29px; }
.dide-filter-row { display: flex; gap: 4px; margin-bottom: 10px; overflow-x: auto; scrollbar-width: none; }
.dide-filter {
  flex: none;
  padding: 5px 7px;
  border: 1px solid var(--dide-line);
  background: transparent;
  color: rgba(23,21,18,.58);
  font: 9px/1 var(--dide-mono);
  cursor: pointer;
}
.dide-filter[data-active="true"] { color: var(--dide-paper); background: var(--dide-ink); border-color: var(--dide-ink); }
.dide-board { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.dide-fixture { position: relative; min-height: 150px; padding: 11px; border: 1px solid var(--dide-line); background: #fffdf8; }
.dide-fixture[data-kind="interface"] { background: #e8efff; }
.dide-fixture[data-kind="workflow"] { background: #f5e7dd; }
.dide-fixture[data-kind="motion"] { background: #e8f1e7; }
.dide-fixture[data-kind="typography"] { background: #eee6f2; }
.dide-fixture-title { max-width: 88%; font-size: 12px; line-height: 1.2; letter-spacing: -0.015em; }
.dide-fixture-use { margin-top: 18px; color: rgba(23,21,18,.62); font-size: 9.5px; line-height: 1.45; }
.dide-fixture-foot { display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-top: 10px; }
.dide-tags { display: flex; flex-wrap: wrap; gap: 3px; }
.dide-tag { padding: 2px 4px; background: rgba(23,21,18,.07); font: 8px/1.2 var(--dide-mono); }
.dide-star { position: absolute; top: 8px; right: 8px; display: grid; place-items: center; width: 23px; height: 23px; border: 0; background: transparent; color: rgba(23,21,18,.35); cursor: pointer; }
.dide-star[data-active="true"] { color: var(--dide-signal); }
.dide-library-card { padding: 10px; border-bottom: 1px solid var(--dide-line); background: rgba(255,253,248,.86); }
.dide-library-card:first-child { border-top: 1px solid var(--dide-line); }
.dide-library-head { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
.dide-library-name { font-size: 11px; font-weight: 700; }
.dide-library-tier { color: var(--dide-signal); font: 8px/1 var(--dide-mono); text-transform: uppercase; }
.dide-library-card p { margin: 5px 0 7px; color: rgba(23,21,18,.58); font-size: 9.5px; line-height: 1.4; }

.dide-token { display: grid; grid-template-columns: 112px 1fr; gap: 9px; align-items: center; padding: 8px 0; border-bottom: 1px solid var(--dide-line); }
.dide-token-name { min-width: 0; font: 9px/1.3 var(--dide-mono); word-break: break-all; }
.dide-token-control { display: flex; gap: 5px; align-items: center; }
.dide-token-control input[type="color"] { width: 30px; height: 30px; padding: 2px; border: 1px solid var(--dide-line-strong); background: #fff; }
.dide-token-control .dide-input { min-height: 30px; padding: 5px 7px; font-family: var(--dide-mono); font-size: 9px; }

.dide-form-stack { display: grid; gap: 12px; }
.dide-field { display: grid; gap: 6px; }
.dide-field > span { color: rgba(23,21,18,.56); font: 700 9px/1.2 var(--dide-mono); letter-spacing: .06em; text-transform: uppercase; }
.dide-brief-hero { padding: 14px; border: 1px solid var(--dide-line-strong); border-left: 3px solid var(--dide-electric); background: #fffdf8; }
.dide-evidence-strip { display: grid; grid-template-columns: 48px 1fr; align-items: center; border: 1px solid var(--dide-line); background: #fffdf8; }
.dide-evidence-strip > span { display: grid; place-items: center; min-height: 48px; background: var(--dide-ink); color: var(--dide-paper); font: 700 18px/1 var(--dide-mono); }
.dide-evidence-strip p { margin: 0; padding: 8px 10px; color: rgba(23,21,18,.58); font: 9px/1.4 var(--dide-mono); }
.dide-property-strip, .dide-receipt { display: flex; flex-wrap: wrap; gap: 4px; margin: 0 0 10px; }
.dide-receipt { margin: 7px 0 0; }
.dide-receipt span { padding: 2px 5px; border: 1px solid var(--dide-line); background: var(--dide-paper-2); font: 8px/1.2 var(--dide-mono); }

.dide-command-backdrop { position: fixed; inset: 0; z-index: 2147483646; width: 100vw; max-width: none; height: 100vh; max-height: none; margin: 0; padding: 12vh 0 0; border: 0; background: transparent; color: var(--dide-ink); }
.dide-command-backdrop::backdrop { background: rgba(23,21,18,.42); backdrop-filter: blur(5px); }
.dide-command {
  margin: 0 auto;
  width: min(540px, calc(100vw - 32px));
  padding: 10px;
  background: var(--dide-paper);
  border: 1px solid var(--dide-ink);
  box-shadow: 14px 14px 0 rgba(23,21,18,.2);
  font-family: var(--dide-font);
}
.dide-command-list { max-height: 340px; overflow-y: auto; margin-top: 8px; }
.dide-command-item { display: flex; align-items: center; gap: 10px; width: 100%; padding: 10px; border: 0; border-top: 1px solid var(--dide-line); background: transparent; color: var(--dide-ink); text-align: left; cursor: pointer; }
.dide-command-item:hover { background: var(--dide-paper-2); }
.dide-command-item strong { display: block; font-size: 11px; }
.dide-command-item span { color: rgba(23,21,18,.5); font-size: 9px; }

.dide-draw-toolbar { border-radius: 2px; background: var(--dide-ink); border-color: rgba(255,255,255,.14); }
.dide-draw-toolbar .dide-input { background: #292622; color: var(--dide-paper); border-color: rgba(255,255,255,.16); }
.dide-swatch { width: 28px; height: 28px; min-width: 28px; }

.dide-rail :is(button, input, textarea, a, [tabindex]):focus-visible,
.dide-command-backdrop :is(button, input):focus-visible,
.dide-resize:focus-visible {
  outline: 2px solid var(--dide-electric);
  outline-offset: 2px;
}
.dide-fixture a, .dide-library-card a { display: grid; place-items: center; min-width: 28px; min-height: 28px; color: var(--dide-ink); }

/* Framed workbench \u2014 the running website is the canvas; chrome stays at its edge. */
:root {
  --dide-studio-width: 360px;
  --dide-font: "Avenir Next", "Gill Sans", sans-serif;
  --dide-display: "Iowan Old Style", "Baskerville", serif;
  --dide-mono: "Berkeley Mono", "SFMono-Regular", Consolas, monospace;
  --dide-ink: #1d2b49;
  --dide-paper: #f3efe4;
  --dide-paper-2: #e8e3d8;
  --dide-paper-3: #d8d2c6;
  --dide-signal: var(--dide-ink);
  --dide-signal-soft: rgba(29, 43, 73, 0.08);
  --dide-electric: var(--dide-ink);
  --dide-green: var(--dide-ink);
  --dide-yellow: var(--dide-ink);
  --dide-line: rgba(29, 43, 73, 0.15);
  --dide-line-strong: rgba(29, 43, 73, 0.34);
}

html.dide-docked {
  margin-right: var(--dide-studio-width) !important;
  transition: margin-right 260ms cubic-bezier(0.22, 1, 0.36, 1);
}

.dide-rail {
  position: fixed;
  inset: 0;
  width: auto;
  height: auto;
  display: block;
  overflow: visible;
  pointer-events: none;
  color: var(--dide-ink);
  background: transparent;
  border: 0;
  border-radius: 0;
  box-shadow: inset 0 0 0 2px var(--dide-ink);
  font-family: var(--dide-font);
}
.dide-rail::before {
  content: "";
  position: absolute;
  inset: 7px;
  width: auto;
  z-index: -1;
  border: 1px solid rgba(29, 43, 73, 0.3);
  border-radius: 0;
  clip-path: polygon(16px 0, calc(100% - 16px) 0, 100% 16px, 100% calc(100% - 16px), calc(100% - 16px) 100%, 16px 100%, 0 calc(100% - 16px), 0 16px);
  background:
    linear-gradient(135deg, transparent 44%, var(--dide-ink) 46% 54%, transparent 56%) top left / 24px 24px no-repeat,
    linear-gradient(225deg, transparent 44%, var(--dide-ink) 46% 54%, transparent 56%) top right / 24px 24px no-repeat,
    linear-gradient(45deg, transparent 44%, var(--dide-ink) 46% 54%, transparent 56%) bottom left / 24px 24px no-repeat,
    linear-gradient(315deg, transparent 44%, var(--dide-ink) 46% 54%, transparent 56%) bottom right / 24px 24px no-repeat;
}
.dide-rail::after {
  content: "LIVE WEBSITE";
  position: absolute;
  left: 12px;
  bottom: 9px;
  padding: 2px 6px;
  color: rgba(29, 43, 73, 0.62);
  background: var(--dide-paper);
  border: 1px solid var(--dide-line-strong);
  font: 700 8px/1.4 var(--dide-mono);
  letter-spacing: 0.12em;
}

.dide-header {
  position: absolute;
  inset: 0 0 auto;
  height: 52px;
  min-height: 52px;
  display: grid;
  grid-template-columns: minmax(180px, 1fr) auto minmax(180px, 1fr);
  align-items: center;
  gap: 14px;
  padding: 8px 12px 8px 14px;
  pointer-events: auto;
  color: var(--dide-ink);
  background: rgba(243, 239, 228, 0.97);
  border-bottom: 2px solid var(--dide-ink);
  border-radius: 0;
  clip-path: polygon(0 0, 100% 0, 100% 100%, calc(50% + 132px) 100%, calc(50% + 120px) calc(100% - 7px), calc(50% - 120px) calc(100% - 7px), calc(50% - 132px) 100%, 0 100%);
  backdrop-filter: blur(18px);
  transition: background 220ms ease, clip-path 260ms cubic-bezier(0.22, 1, 0.36, 1);
}
.dide-brand { gap: 9px; }
.dide-mark {
  width: 28px;
  height: 28px;
  color: var(--dide-paper);
  background: var(--dide-ink);
  border-radius: 1px;
  transform: none;
}
.dide-wordmark { color: var(--dide-ink); font-size: 13px; font-weight: 750; }
.dide-project { color: rgba(29, 43, 73, 0.58); }
.dide-frame-title {
  display: flex;
  align-items: baseline;
  gap: 7px;
  white-space: nowrap;
  font-family: var(--dide-display);
  font-size: 17px;
  font-weight: 700;
  letter-spacing: 0.025em;
  text-transform: uppercase;
}
.dide-frame-title span { font-weight: 650; }
.dide-frame-title strong { color: rgba(29, 43, 73, 0.5); font: 700 8px/1 var(--dide-mono); letter-spacing: 0.12em; text-transform: uppercase; }
.dide-status-cluster { justify-content: flex-end; }
.dide-status-pill {
  padding: 4px 7px;
  color: rgba(29, 43, 73, 0.62);
  background: transparent;
  border-color: var(--dide-line-strong);
}
.dide-dot { animation: none; }
.dide-dot[data-ok="true"], .dide-dot[data-ok="false"] { background: var(--dide-ink); }
.dide-dot[data-ok="false"] { opacity: 0.28; }
.dide-feedback {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 28px;
  padding: 5px 8px;
  color: var(--dide-ink);
  background: transparent;
  border: 1px solid var(--dide-line-strong);
  font: 700 9px/1 var(--dide-mono);
  cursor: pointer;
}
.dide-feedback:hover { color: var(--dide-paper); background: var(--dide-ink); }
.dide-iconbtn { color: rgba(29, 43, 73, 0.62); transition: color 160ms ease, background 160ms ease, transform 160ms ease; }
.dide-iconbtn:hover:not(:disabled) { color: var(--dide-ink); background: var(--dide-paper-2); transform: translateY(-1px); }
.dide-iconbtn:disabled { opacity: 0.22; cursor: default; }

.dide-context-panel {
  position: absolute;
  top: 52px;
  right: 0;
  bottom: 72px;
  width: var(--dide-studio-width);
  display: flex;
  flex-direction: column;
  min-width: 0;
  pointer-events: auto;
  background: rgba(243, 239, 228, 0.97);
  border-left: 0;
  box-shadow: inset 2px 0 0 var(--dide-ink), inset 0 1px 0 var(--dide-ink), inset 0 -1px 0 var(--dide-ink);
  clip-path: polygon(14px 0, 100% 0, 100% 100%, 14px 100%, 0 calc(100% - 14px), 0 14px);
  transition: width 260ms cubic-bezier(0.22, 1, 0.36, 1), clip-path 260ms cubic-bezier(0.22, 1, 0.36, 1);
}
.dide-context-head {
  flex: none;
  display: grid;
  gap: 9px;
  padding: 12px 14px 10px;
  background: var(--dide-paper);
  border-bottom: 1px solid var(--dide-line-strong);
}
.dide-context-head > div { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }
.dide-context-head > div > span { color: rgba(29, 43, 73, 0.5); font: 700 8px/1 var(--dide-mono); letter-spacing: 0.12em; text-transform: uppercase; }
.dide-context-head > div > strong { font-family: var(--dide-display); font-size: 18px; }
.dide-view-switcher { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2px; padding: 2px; background: var(--dide-paper-2); border: 1px solid var(--dide-line); }
.dide-view-switcher button {
  min-height: 25px;
  padding: 4px 3px;
  color: rgba(29, 43, 73, 0.52);
  background: transparent;
  border: 0;
  font: 700 8px/1 var(--dide-mono);
  cursor: pointer;
  transition: color 150ms ease, background 180ms ease, transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
}
.dide-view-switcher button:hover { transform: translateY(-1px); }
.dide-view-switcher button:hover, .dide-view-switcher button[data-active="true"] { color: var(--dide-paper); background: var(--dide-ink); }
.dide-resize {
  inset: 52px var(--dide-studio-width) 72px auto;
  width: 10px;
  pointer-events: auto;
}
.dide-resize:hover { background: rgba(29, 43, 73, 0.08); }

.dide-body {
  flex: 1;
  min-width: 0;
  padding: 17px 17px 26px;
  overflow-y: auto;
  background: transparent;
  scrollbar-color: var(--dide-line-strong) transparent;
}
.dide-view { animation: dide-view-enter 280ms cubic-bezier(0.22, 1, 0.36, 1) both; transform-origin: right center; }
@keyframes dide-view-enter {
  from { opacity: 0.12; transform: translateX(13px); clip-path: inset(0 0 0 12%); }
  to { opacity: 1; transform: translateX(0); clip-path: inset(0); }
}
.dide-section { margin-bottom: 20px; }
.dide-section-head { margin-bottom: 10px; }
.dide-label { color: rgba(29, 43, 73, 0.56); font-size: 9px; letter-spacing: 0.11em; }
.dide-kicker { color: var(--dide-ink); font-size: 9px; }
.dide-title { margin: 6px 0 8px; color: var(--dide-ink); font-size: 27px; line-height: 1.02; }
.dide-copy { color: rgba(29, 43, 73, 0.68); font-size: 12px; line-height: 1.58; }

.dide-frame-overview { padding-bottom: 16px; border-bottom: 1px solid var(--dide-line-strong); }
.dide-frame-overview .dide-title { font-size: 30px; }
.dide-frame-overview .dide-viewport-switch { margin-top: 14px; }
.dide-viewport-switch {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2px;
  padding: 2px;
  background: var(--dide-paper-2);
  border-color: var(--dide-line-strong);
}
.dide-viewport-switch button {
  width: auto;
  min-width: 0;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  color: rgba(29, 43, 73, 0.52);
  font: 700 8px/1 var(--dide-mono);
}
.dide-viewport-switch button[data-active="true"] { color: var(--dide-paper); background: var(--dide-ink); }
.dide-text-link {
  padding: 0;
  color: var(--dide-ink);
  background: transparent;
  border: 0;
  border-bottom: 1px solid var(--dide-line-strong);
  font: 700 9px/1.3 var(--dide-mono);
  cursor: pointer;
}
.dide-peek-log { display: grid; gap: 7px; }
.dide-peek-message { padding: 9px 10px; background: #fffdf8; border: 1px solid var(--dide-line); }
.dide-peek-message[data-role="user"] { margin-left: 20px; border-color: var(--dide-line-strong); }
.dide-peek-message > span { display: block; margin-bottom: 4px; color: rgba(29, 43, 73, 0.5); font: 700 8px/1 var(--dide-mono); text-transform: uppercase; }
.dide-peek-message p { display: -webkit-box; margin: 0; overflow: hidden; color: var(--dide-ink); font-size: 11px; line-height: 1.45; -webkit-box-orient: vertical; -webkit-line-clamp: 3; }
.dide-context-ledger { border-top: 1px solid var(--dide-line); }
.dide-ledger-row { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; padding: 8px 0; border-bottom: 1px solid var(--dide-line); }
.dide-ledger-row span { color: rgba(29, 43, 73, 0.56); font: 9px/1.2 var(--dide-mono); }
.dide-ledger-row strong { max-width: 58%; overflow: hidden; color: var(--dide-ink); font-size: 11px; text-overflow: ellipsis; white-space: nowrap; }
.dide-latest-capture, .dide-empty-capture {
  width: 100%;
  padding: 0;
  overflow: hidden;
  color: var(--dide-ink);
  background: #fffdf8;
  border: 1px solid var(--dide-line-strong);
  text-align: left;
  cursor: pointer;
}
.dide-latest-capture img { display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-bottom: 1px solid var(--dide-line-strong); filter: saturate(0.68) contrast(1.04); }
.dide-latest-capture > span { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; padding: 8px 9px; }
.dide-latest-capture strong { font-size: 11px; }
.dide-latest-capture small { color: rgba(29, 43, 73, 0.52); font: 8px/1 var(--dide-mono); }
.dide-empty-capture { min-height: 92px; display: grid; place-items: center; gap: 7px; padding: 14px; color: rgba(29, 43, 73, 0.58); text-align: center; font: 9px/1.4 var(--dide-mono); }
.dide-frame-note { display: grid; gap: 4px; padding: 10px; color: var(--dide-paper); background: var(--dide-ink); }
.dide-frame-note strong { font-size: 11px; }
.dide-frame-note span { color: rgba(243, 239, 228, 0.62); font: 8px/1.4 var(--dide-mono); }

.dide-tool-dock {
  position: absolute;
  left: 0;
  right: var(--dide-studio-width);
  bottom: 0;
  height: 72px;
  z-index: 6;
  display: flex;
  justify-content: center;
  align-items: stretch;
  gap: 1px;
  padding: 4px;
  pointer-events: auto;
  transform: none;
  color: var(--dide-ink);
  background: rgba(243, 239, 228, 0.98);
  border: 0;
  border-top: 2px solid var(--dide-ink);
  box-shadow: none;
  clip-path: polygon(0 14px, calc(50% - 224px) 14px, calc(50% - 212px) 0, calc(50% + 212px) 0, calc(50% + 224px) 14px, 100% 14px, 100% 100%, 0 100%);
  transition: right 260ms cubic-bezier(0.22, 1, 0.36, 1), clip-path 260ms cubic-bezier(0.22, 1, 0.36, 1);
}
.dide-tool-dock button {
  min-width: 54px;
  min-height: 48px;
  display: grid;
  place-items: center;
  align-content: center;
  gap: 4px;
  padding: 5px 8px;
  color: rgba(29, 43, 73, 0.62);
  background: transparent;
  border: 1px solid transparent;
  font: 700 7.5px/1 var(--dide-mono);
  cursor: pointer;
  transition: color 150ms ease, background 180ms ease, border-color 180ms ease, transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
}
.dide-tool-dock button:hover { transform: translateY(-3px); }
.dide-tool-dock button:hover, .dide-tool-dock button[data-active="true"] { color: var(--dide-paper); background: var(--dide-ink); border-color: var(--dide-ink); }

.dide-card, .dide-metric, .dide-action, .dide-fixture, .dide-library-card, .dide-brief-hero, .dide-evidence-strip, .dide-token, .dide-version {
  color: var(--dide-ink);
  background: #fffdf8;
  border-color: var(--dide-line);
  border-radius: 1px;
  box-shadow: none;
}
.dide-card[data-tone="signal"], .dide-card[data-tone="ink"] { color: var(--dide-ink); background: var(--dide-paper-2); border-color: var(--dide-line-strong); }
.dide-card[data-tone="ink"] .dide-meta { color: rgba(29, 43, 73, 0.58); }
.dide-action-icon, .dide-evidence-strip > span { color: var(--dide-paper); background: var(--dide-ink); }
.dide-action:hover { border-color: var(--dide-ink); background: var(--dide-paper); }
.dide-btn, .dide-btn-secondary, .dide-btn-ghost {
  border-radius: 1px;
  box-shadow: none;
}
.dide-btn { color: var(--dide-paper); background: var(--dide-ink); }
.dide-btn:hover:not(:disabled) { color: var(--dide-paper); background: #111a2c; transform: none; }
.dide-btn-secondary, .dide-btn-ghost { color: var(--dide-ink); background: transparent; border-color: var(--dide-line-strong); }
.dide-btn-secondary:hover:not(:disabled), .dide-btn-ghost:hover:not(:disabled) { color: var(--dide-ink); background: var(--dide-paper-2); border-color: var(--dide-ink); transform: none; }
.dide-input, .dide-textarea, .dide-select { color: var(--dide-ink); background: #fffdf8; border-color: var(--dide-line-strong); border-radius: 1px; font-size: 12px; }
.dide-input:focus, .dide-textarea:focus, .dide-select:focus { border-color: var(--dide-ink); background: #fffdf8; box-shadow: 0 0 0 2px rgba(29, 43, 73, 0.1); }
.dide-brief-hero { border-left-color: var(--dide-ink); }
.dide-selector { color: var(--dide-paper); background: var(--dide-ink); }
.dide-score-value[data-tone="good"], .dide-score-value[data-tone="warn"], .dide-score-value[data-tone="bad"] { color: var(--dide-ink); }
.dide-violation[data-severity="error"], .dide-violation[data-severity="warning"] { border-left-color: var(--dide-ink); }
.dide-msg[data-role="user"] { color: var(--dide-paper); background: var(--dide-ink); border-color: var(--dide-ink); }
.dide-msg[data-role="assistant"] { color: var(--dide-ink); background: #fffdf8; border-color: var(--dide-line-strong); }
.dide-msg[data-role="system"] { color: var(--dide-ink); background: var(--dide-paper-2); border-color: var(--dide-line-strong); }
.dide-composer { background: linear-gradient(transparent, var(--dide-paper) 18%); }
.dide-badge, .dide-badge[data-status="approved"], .dide-badge[data-status="rejected"] { color: var(--dide-ink); background: var(--dide-paper-2); border-color: var(--dide-line-strong); }
.dide-filter[data-active="true"] { color: var(--dide-paper); background: var(--dide-ink); border-color: var(--dide-ink); }
.dide-fixture[data-kind="interface"], .dide-fixture[data-kind="workflow"], .dide-fixture[data-kind="motion"], .dide-fixture[data-kind="typography"] { background: #fffdf8; }
.dide-star[data-active="true"], .dide-library-tier { color: var(--dide-ink); }
.dide-command { color: var(--dide-ink); background: var(--dide-paper); border: 2px solid var(--dide-ink); box-shadow: 8px 8px 0 rgba(29, 43, 73, 0.2); clip-path: polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px); animation: dide-command-enter 220ms cubic-bezier(0.22, 1, 0.36, 1) both; }
@keyframes dide-command-enter { from { opacity: 0; transform: translateY(-10px) scale(.985); } to { opacity: 1; transform: translateY(0) scale(1); } }
.dide-command-backdrop::backdrop { background: rgba(29, 43, 73, 0.36); }
.dide-command-item:hover { background: var(--dide-paper-2); }
.dide-rail :is(button, input, textarea, a, [tabindex]):focus-visible,
.dide-command-backdrop :is(button, input):focus-visible,
.dide-resize:focus-visible { outline-color: var(--dide-ink); }

.dide-draw-toolbar {
  bottom: 0;
  width: min(760px, calc(100vw - 24px));
  min-height: 66px;
  justify-content: center;
  padding: 12px 26px 9px;
  color: var(--dide-paper);
  background: var(--dide-ink);
  border: 1px solid var(--dide-ink);
  border-bottom: 0;
  border-radius: 0;
  box-shadow: none;
  clip-path: polygon(14px 0, calc(50% - 34px) 0, calc(50% - 24px) 8px, calc(50% + 24px) 8px, calc(50% + 34px) 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 0 100%, 0 14px);
  animation: dide-draw-dock-enter 260ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
.dide-draw-toolbar::before {
  content: "ANNOTATION / LIVE CANVAS";
  position: absolute;
  top: 4px;
  left: 24px;
  color: rgba(243, 239, 228, 0.52);
  font: 700 7px/1 var(--dide-mono);
  letter-spacing: 0.12em;
}
.dide-draw-toolbar .dide-btn-ghost {
  color: var(--dide-paper);
  border-color: rgba(243, 239, 228, 0.32);
}
.dide-draw-toolbar .dide-btn-ghost:hover:not(:disabled) { color: var(--dide-ink); background: var(--dide-paper); border-color: var(--dide-paper); }
.dide-draw-toolbar .dide-btn-ghost:disabled { color: rgba(243, 239, 228, 0.28); border-color: rgba(243, 239, 228, 0.14); }
.dide-draw-toolbar .dide-btn { color: var(--dide-ink); background: var(--dide-paper); border-color: var(--dide-paper); }
.dide-draw-toolbar .dide-btn:hover:not(:disabled) { color: var(--dide-ink); background: #fffdf8; }
.dide-draw-toolbar .dide-input { min-width: 150px; }
@keyframes dide-draw-dock-enter {
  from { opacity: 0; transform: translate(-50%, 100%); }
  to { opacity: 1; transform: translate(-50%, 0); }
}

/* Frosted metal chassis \u2014 one border system, with the context rail floating above the canvas. */
:root {
  --dide-studio-width: 380px;
  --dide-font: "ABC Monument Grotesk", "Monument Grotesk", "Helvetica Neue", sans-serif;
  --dide-display: "ABC Monument Grotesk", "Monument Grotesk", "PP Monument Extended", "Helvetica Neue", sans-serif;
  --dide-mono: "Berkeley Mono", "SFMono-Regular", Consolas, monospace;
  --dide-ink: #171a1e;
  --dide-paper: #e9ebea;
  --dide-paper-2: #dfe2e1;
  --dide-paper-3: #cfd3d2;
  --dide-line: rgba(21, 25, 29, 0.16);
  --dide-line-strong: rgba(21, 25, 29, 0.34);
  --dide-metal-highlight: rgba(255, 255, 255, 0.82);
  --dide-metal-glass: rgba(235, 238, 237, 0.96);
  --dide-metal-glass-strong: rgba(228, 231, 230, 0.98);
  --dide-metal-shadow: rgba(16, 20, 24, 0.2);
  --dide-signal: var(--dide-ink);
  --dide-signal-soft: rgba(23, 26, 30, 0.08);
  --dide-electric: #2d3238;
}

html.dide-docked {
  margin-right: 0 !important;
  transition: none;
}

.dide-rail {
  position: fixed;
  inset: 0;
  width: auto;
  height: auto;
  overflow: visible;
  pointer-events: none;
  color: var(--dide-ink);
  background: transparent;
  border: 0;
  border-radius: 0;
  box-shadow: inset 0 0 0 1px var(--dide-line-strong), inset 0 0 0 2px rgba(255, 255, 255, 0.34);
  font-family: var(--dide-font);
  font-feature-settings: "ss01" 1, "kern" 1;
}
.dide-rail::before,
.dide-rail::after { display: none; }

.dide-header {
  position: absolute;
  inset: 0 0 auto;
  height: 52px;
  min-height: 52px;
  display: grid;
  grid-template-columns: minmax(190px, 1fr) auto minmax(190px, 1fr);
  align-items: center;
  gap: 16px;
  padding: 8px 13px;
  pointer-events: auto;
  color: var(--dide-ink);
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.52), rgba(213, 217, 216, 0.34)),
    var(--dide-metal-glass);
  border: 0;
  border-bottom: 1px solid var(--dide-line-strong);
  border-radius: 0;
  clip-path: none;
  box-shadow: inset 0 1px 0 var(--dide-metal-highlight), 0 8px 28px rgba(17, 21, 25, 0.08);
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  transition: background 220ms ease, border-color 220ms ease;
}
.dide-brand { gap: 10px; }
.dide-mark {
  width: 29px;
  height: 29px;
  color: #f5f6f5;
  background: linear-gradient(145deg, #34383e, #111418);
  border: 1px solid rgba(0, 0, 0, 0.48);
  border-radius: 9px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.24), 0 3px 8px rgba(10, 13, 16, 0.18);
  transform: none;
}
.dide-wordmark { color: var(--dide-ink); font-size: 12px; font-weight: 700; letter-spacing: -0.035em; }
.dide-project { color: rgba(23, 26, 30, 0.5); font-size: 8px; }
.dide-frame-title {
  display: flex;
  align-items: baseline;
  gap: 8px;
  color: var(--dide-ink);
  font-family: var(--dide-display);
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.025em;
  text-transform: none;
}
.dide-frame-title strong { color: rgba(23, 26, 30, 0.45); font-size: 7px; letter-spacing: 0.12em; text-transform: uppercase; }
.dide-status-cluster { justify-content: flex-end; gap: 6px; }
.dide-status-pill,
.dide-feedback,
.dide-iconbtn {
  min-height: 28px;
  color: rgba(23, 26, 30, 0.68);
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid var(--dide-line-strong);
  border-radius: 8px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.58);
}
.dide-feedback:hover,
.dide-iconbtn:hover:not(:disabled) { color: #f5f6f5; background: #25292e; border-color: #25292e; transform: none; }
.dide-iconbtn:disabled { opacity: 0.25; }

.dide-context-panel {
  position: absolute;
  top: 64px;
  right: 12px;
  bottom: 84px;
  width: var(--dide-studio-width);
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  pointer-events: auto;
  color: var(--dide-ink);
  background:
    linear-gradient(145deg, rgba(255, 255, 255, 0.5), rgba(197, 202, 201, 0.2)),
    var(--dide-metal-glass-strong);
  border: 1px solid var(--dide-line-strong);
  border-radius: 18px;
  box-shadow:
    inset 0 1px 0 var(--dide-metal-highlight),
    inset 1px 0 0 rgba(255, 255, 255, 0.4),
    0 22px 64px var(--dide-metal-shadow),
    0 2px 8px rgba(17, 21, 25, 0.12);
  clip-path: none;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  transition: width 320ms cubic-bezier(0.22, 1, 0.36, 1), transform 320ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease;
}
.dide-context-head {
  flex: none;
  display: grid;
  gap: 10px;
  padding: 13px 13px 11px;
  background: rgba(255, 255, 255, 0.18);
  border: 0;
  border-bottom: 1px solid var(--dide-line-strong);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.5);
}
.dide-context-head > div > span { color: rgba(23, 26, 30, 0.48); font-size: 7px; }
.dide-context-head > div > strong { font-family: var(--dide-display); font-size: 16px; font-weight: 600; letter-spacing: -0.03em; }
.dide-view-switcher {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0;
  padding: 2px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.22);
  border: 1px solid var(--dide-line-strong);
  border-radius: 10px;
  box-shadow: inset 0 1px 2px rgba(15, 19, 23, 0.08), 0 1px 0 rgba(255, 255, 255, 0.64);
}
.dide-view-switcher button {
  min-height: 27px;
  padding: 5px 3px;
  color: rgba(23, 26, 30, 0.52);
  background: transparent;
  border: 0;
  border-left: 1px solid var(--dide-line);
  border-radius: 7px;
  font: 600 7px/1 var(--dide-font);
  letter-spacing: 0.01em;
  transition: color 160ms ease, background 180ms ease, box-shadow 180ms ease;
}
.dide-view-switcher button:first-child { border-left: 0; }
.dide-view-switcher button:hover { transform: none; }
.dide-view-switcher button:hover,
.dide-view-switcher button[data-active="true"] {
  color: #f6f7f6;
  background: linear-gradient(145deg, #3a3f45, #1a1e22);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 2px 6px rgba(10, 13, 16, 0.18);
}
.dide-resize {
  inset: 64px calc(12px + var(--dide-studio-width) - 5px) 84px auto;
  width: 10px;
  pointer-events: auto;
  cursor: ew-resize;
  z-index: 8;
}
.dide-resize::after {
  content: "";
  position: absolute;
  top: 42%;
  bottom: 42%;
  left: 4px;
  width: 2px;
  border-radius: 2px;
  background: rgba(23, 26, 30, 0.28);
}
.dide-resize:hover { background: transparent; }
.dide-resize:hover::after { background: rgba(23, 26, 30, 0.62); }

.dide-body {
  flex: 1;
  min-width: 0;
  padding: 17px 16px 24px;
  overflow-y: auto;
  background: transparent;
  scrollbar-color: rgba(23, 26, 30, 0.28) transparent;
}
.dide-view { animation: dide-metal-view-enter 300ms cubic-bezier(0.22, 1, 0.36, 1) both; }
@keyframes dide-metal-view-enter {
  from { opacity: 0; transform: translateX(10px) scale(0.992); }
  to { opacity: 1; transform: translateX(0) scale(1); }
}
.dide-title { font-family: var(--dide-display); font-size: 24px; font-weight: 600; letter-spacing: -0.045em; }
.dide-copy { color: rgba(23, 26, 30, 0.62); }
.dide-label,
.dide-kicker,
.dide-field > span { color: rgba(23, 26, 30, 0.52); font-family: var(--dide-font); font-size: 7px; font-weight: 650; letter-spacing: 0.1em; text-transform: uppercase; }
.dide-view > .dide-section + .dide-section { padding-top: 16px; border-top: 1px solid var(--dide-line-strong); }
.dide-frame-overview { border-bottom: 0; }
.dide-viewport-switch {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0;
  padding: 2px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.22);
  border: 1px solid var(--dide-line-strong);
  border-radius: 11px;
  box-shadow: inset 0 1px 2px rgba(15, 19, 23, 0.08), 0 1px 0 rgba(255, 255, 255, 0.64);
}
.dide-viewport-switch button {
  width: auto;
  min-width: 0;
  min-height: 30px;
  color: rgba(23, 26, 30, 0.54);
  background: transparent;
  border: 0;
  border-left: 1px solid var(--dide-line);
  border-radius: 8px;
  font: 600 7px/1 var(--dide-font);
}
.dide-viewport-switch button:first-child { border-left: 0; }
.dide-viewport-switch button[data-active="true"] {
  color: #f6f7f6;
  background: linear-gradient(145deg, #3a3f45, #1a1e22);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 2px 6px rgba(10, 13, 16, 0.18);
}

.dide-card,
.dide-metric,
.dide-action,
.dide-fixture,
.dide-library-card,
.dide-brief-hero,
.dide-evidence-strip,
.dide-token,
.dide-version,
.dide-peek-message,
.dide-latest-capture,
.dide-empty-capture {
  color: var(--dide-ink);
  background: rgba(250, 251, 250, 0.48);
  border: 1px solid var(--dide-line-strong);
  border-radius: 12px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.66), 0 1px 2px rgba(17, 21, 25, 0.05);
}
.dide-action,
.dide-card,
.dide-metric,
.dide-fixture,
.dide-version { transition: background 180ms ease, border-color 180ms ease, transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms ease; }
.dide-action:hover,
.dide-fixture:hover { transform: translateY(-2px); background: rgba(255, 255, 255, 0.68); border-color: rgba(23, 26, 30, 0.5); box-shadow: inset 0 1px 0 #fff, 0 8px 20px rgba(17, 21, 25, 0.1); }
.dide-card[data-tone="signal"],
.dide-card[data-tone="ink"] { color: var(--dide-ink); background: rgba(250, 251, 250, 0.48); border: 1px solid var(--dide-line-strong); }
.dide-card[data-tone="ink"] .dide-meta { color: rgba(23, 26, 30, 0.52); }
.dide-brief-hero { border-left: 1px solid var(--dide-line-strong); }
.dide-latest-capture,
.dide-empty-capture { overflow: hidden; }
.dide-latest-capture img { border-bottom: 1px solid var(--dide-line-strong); border-radius: 11px 11px 0 0; }
.dide-library-card + .dide-library-card { margin-top: 7px; }
.dide-library-card:first-child { border-top: 1px solid var(--dide-line-strong); }
.dide-token { padding: 10px; margin-bottom: 7px; }

.dide-btn,
.dide-btn-secondary,
.dide-btn-ghost,
.dide-filter,
.dide-input,
.dide-textarea,
.dide-select,
.dide-text-link {
  color: var(--dide-ink);
  background: rgba(255, 255, 255, 0.3);
  border: 1px solid var(--dide-line-strong);
  border-radius: 9px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.64);
  font-family: var(--dide-font);
}
.dide-btn { color: #f6f7f6; background: linear-gradient(145deg, #34393f, #171b1f); border-color: #171b1f; }
.dide-btn:hover:not(:disabled) { color: #fff; background: linear-gradient(145deg, #454b52, #23282d); }
.dide-btn-secondary:hover:not(:disabled),
.dide-btn-ghost:hover:not(:disabled),
.dide-filter:hover { color: var(--dide-ink); background: rgba(255, 255, 255, 0.68); border-color: rgba(23, 26, 30, 0.5); }
.dide-input,
.dide-textarea,
.dide-select { background: rgba(255, 255, 255, 0.58); font-size: 10px; }
.dide-input:focus,
.dide-textarea:focus,
.dide-select:focus { border-color: rgba(23, 26, 30, 0.68); background: rgba(255, 255, 255, 0.8); box-shadow: 0 0 0 3px rgba(23, 26, 30, 0.08), inset 0 1px 0 #fff; }
.dide-text-link { padding: 4px 7px; font-size: 7px; text-decoration: none; }
.dide-filter[data-active="true"] { color: #f6f7f6; background: #272c31; border-color: #272c31; }
.dide-selector { border: 1px solid rgba(0, 0, 0, 0.48); border-radius: 10px; background: #24282d; }
.dide-badge,
.dide-badge[data-status="approved"],
.dide-badge[data-status="rejected"],
.dide-receipt span,
.dide-tag { color: rgba(23, 26, 30, 0.68); background: rgba(255, 255, 255, 0.28); border: 1px solid var(--dide-line-strong); border-radius: 6px; }
.dide-msg[data-role="user"] { color: #f6f7f6; background: #252a2f; border: 1px solid #252a2f; border-radius: 12px 12px 4px 12px; }
.dide-msg[data-role="assistant"],
.dide-msg[data-role="system"] { color: var(--dide-ink); background: rgba(255, 255, 255, 0.5); border: 1px solid var(--dide-line-strong); border-radius: 12px 12px 12px 4px; }
.dide-composer { background: linear-gradient(transparent, rgba(228, 231, 230, 0.98) 22%); }

.dide-tool-dock {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 72px;
  z-index: 6;
  display: flex;
  justify-content: center;
  align-items: stretch;
  gap: 0;
  padding: 7px 12px;
  pointer-events: auto;
  color: var(--dide-ink);
  background:
    linear-gradient(0deg, rgba(255, 255, 255, 0.48), rgba(207, 211, 210, 0.25)),
    var(--dide-metal-glass);
  border: 0;
  border-top: 1px solid var(--dide-line-strong);
  box-shadow: inset 0 1px 0 var(--dide-metal-highlight), 0 -10px 32px rgba(17, 21, 25, 0.08);
  clip-path: none;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}
.dide-tool-dock button {
  min-width: 60px;
  min-height: 48px;
  display: grid;
  place-items: center;
  align-content: center;
  gap: 5px;
  padding: 5px 11px;
  color: rgba(23, 26, 30, 0.58);
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid var(--dide-line-strong);
  border-left: 0;
  border-radius: 0;
  font: 600 7px/1 var(--dide-font);
  cursor: pointer;
  transition: color 150ms ease, background 180ms ease, transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms ease;
}
.dide-tool-dock button:first-child { border-left: 1px solid var(--dide-line-strong); border-radius: 11px 0 0 11px; }
.dide-tool-dock button:last-child { border-radius: 0 11px 11px 0; }
.dide-tool-dock button:hover { transform: translateY(-2px); }
.dide-tool-dock button:hover,
.dide-tool-dock button[data-active="true"] { color: #f6f7f6; background: #272c31; border-color: #272c31; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 4px 10px rgba(17, 21, 25, 0.16); }

.dide-command {
  color: var(--dide-ink);
  background: var(--dide-metal-glass-strong);
  border: 1px solid var(--dide-line-strong);
  border-radius: 18px;
  box-shadow: inset 0 1px 0 var(--dide-metal-highlight), 0 30px 90px rgba(15, 19, 23, 0.3);
  clip-path: none;
  backdrop-filter: blur(32px) saturate(140%);
}
.dide-command-item { border-top: 1px solid var(--dide-line-strong); }
.dide-command-item:hover { background: rgba(255, 255, 255, 0.38); }
.dide-command-backdrop::backdrop { background: rgba(20, 24, 28, 0.32); backdrop-filter: blur(9px); }

.dide-draw-toolbar {
  background: linear-gradient(145deg, rgba(57, 62, 68, 0.96), rgba(25, 29, 33, 0.97));
  border: 1px solid rgba(0, 0, 0, 0.54);
  border-bottom: 0;
  border-radius: 18px 18px 0 0;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 -12px 32px rgba(15, 19, 23, 0.18);
  clip-path: none;
  backdrop-filter: blur(24px);
}
.dide-draw-toolbar .dide-input { color: #f6f7f6; background: rgba(0, 0, 0, 0.18); border-color: rgba(255, 255, 255, 0.24); }
.dide-handle {
  color: var(--dide-ink);
  background: var(--dide-metal-glass-strong);
  border: 1px solid var(--dide-line-strong);
  border-radius: 12px 0 0 12px;
  box-shadow: inset 0 1px 0 var(--dide-metal-highlight), 0 12px 34px rgba(15, 19, 23, 0.18);
  backdrop-filter: none;
  font-family: var(--dide-font);
}

/* Connected compact chassis \u2014 translated from the original frame sketch. */
:root { --dide-studio-width: 344px; }
.dide-rail {
  box-shadow: inset 0 0 0 1px rgba(23, 26, 30, 0.58), inset 0 0 0 2px rgba(255, 255, 255, 0.38);
}
.dide-header {
  height: 46px;
  min-height: 46px;
  grid-template-columns: minmax(160px, 1fr) auto minmax(160px, 1fr);
  gap: 10px;
  padding: 6px 10px;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.58), rgba(211, 215, 214, 0.3)),
    var(--dide-metal-glass);
  border-bottom: 1px solid rgba(23, 26, 30, 0.58);
  box-shadow: inset 0 1px 0 var(--dide-metal-highlight);
}
.dide-mark { width: 26px; height: 26px; border-radius: 3px; font-size: 10px; }
.dide-brand { gap: 8px; }
.dide-wordmark { font-size: 11px; }
.dide-project { font-size: 7px; }
.dide-frame-title { font-size: 12px; }
.dide-status-cluster { gap: 4px; }
.dide-status-pill,
.dide-feedback,
.dide-iconbtn { min-height: 25px; border-radius: 3px; }
.dide-feedback { padding: 4px 7px; font-size: 7px; }

.dide-context-panel {
  top: 45px;
  right: 0;
  bottom: 57px;
  width: var(--dide-studio-width);
  overflow: hidden;
  isolation: isolate;
  background: rgba(23, 26, 30, 0.68);
  border: 0;
  border-radius: 0;
  box-shadow: -14px 0 34px rgba(17, 21, 25, 0.12);
  clip-path: polygon(
    14px 0,
    100% 0,
    100% 100%,
    14px 100%,
    0 calc(100% - 14px),
    0 calc(54% + 17px),
    8px calc(54% + 9px),
    8px calc(54% - 9px),
    0 calc(54% - 17px),
    0 14px
  );
}
.dide-context-panel::before {
  content: "";
  position: absolute;
  inset: 1px;
  z-index: 0;
  background:
    linear-gradient(145deg, rgba(255, 255, 255, 0.56), rgba(201, 205, 204, 0.22)),
    var(--dide-metal-glass-strong);
  clip-path: polygon(
    13px 0,
    100% 0,
    100% 100%,
    13px 100%,
    0 calc(100% - 13px),
    0 calc(54% + 16px),
    7px calc(54% + 8px),
    7px calc(54% - 8px),
    0 calc(54% - 16px),
    0 13px
  );
}
.dide-context-head,
.dide-body { position: relative; z-index: 1; }
.dide-context-head {
  gap: 7px;
  padding: 9px 10px 8px 14px;
  background: rgba(255, 255, 255, 0.13);
  border-bottom: 1px solid var(--dide-line-strong);
  box-shadow: none;
}
.dide-context-head > div > strong { font-size: 14px; }
.dide-view-switcher { padding: 1px; border-radius: 3px; }
.dide-view-switcher button { min-height: 23px; padding: 3px 2px; border-radius: 2px; font-size: 6.5px; }
.dide-resize {
  inset: 45px calc(var(--dide-studio-width) - 5px) 57px auto;
}
.dide-body { padding: 12px 12px 16px 16px; }
.dide-section { margin-bottom: 14px; }
.dide-view > .dide-section + .dide-section { padding-top: 12px; }
.dide-frame-overview { padding-bottom: 10px; }
.dide-frame-overview .dide-title { font-size: 22px; }
.dide-title { margin: 4px 0 5px; font-size: 20px; }
.dide-copy { font-size: 10px; line-height: 1.42; }
.dide-label,
.dide-kicker,
.dide-field > span { font-size: 6.5px; }
.dide-frame-overview .dide-viewport-switch { margin-top: 10px; }
.dide-viewport-switch { border-radius: 3px; }
.dide-viewport-switch button { min-height: 26px; border-radius: 2px; font-size: 6.5px; }
.dide-section-head { margin-bottom: 7px; }
.dide-peek-log { gap: 5px; }
.dide-peek-message { padding: 7px 8px; }
.dide-peek-message[data-role="user"] { margin-left: 12px; }
.dide-peek-message > span { margin-bottom: 3px; font-size: 6.5px; }
.dide-peek-message p { font-size: 9px; line-height: 1.35; -webkit-line-clamp: 2; }
.dide-ledger-row { padding: 6px 0; }
.dide-ledger-row span { font-size: 7px; }
.dide-ledger-row strong { font-size: 9px; }
.dide-frame-note { padding: 7px 8px; }
.dide-frame-note strong { font-size: 9px; }
.dide-frame-note span { display: none; }
.dide-latest-capture img { height: 92px; aspect-ratio: auto; object-position: top; }
.dide-latest-capture > span { padding: 6px 7px; }
.dide-empty-capture { min-height: 60px; padding: 10px; }

.dide-card,
.dide-metric,
.dide-action,
.dide-fixture,
.dide-library-card,
.dide-brief-hero,
.dide-evidence-strip,
.dide-token,
.dide-version,
.dide-peek-message,
.dide-latest-capture,
.dide-empty-capture {
  border-radius: 2px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.48);
}
.dide-btn,
.dide-btn-secondary,
.dide-btn-ghost,
.dide-filter,
.dide-input,
.dide-textarea,
.dide-select,
.dide-text-link { border-radius: 3px; }
.dide-btn,
.dide-btn-secondary,
.dide-btn-ghost { min-height: 28px; font-size: 8px; }
.dide-input,
.dide-textarea,
.dide-select { min-height: 31px; padding: 6px 7px; font-size: 9px; }
.dide-textarea { min-height: 56px; }
.dide-msg[data-role="user"],
.dide-msg[data-role="assistant"],
.dide-msg[data-role="system"] { border-radius: 3px; }
.dide-action-grid { gap: 5px; }
.dide-action { min-height: 58px; padding: 8px; }
.dide-action strong { font-size: 9px; }
.dide-action span { font-size: 8px; }

.dide-tool-dock {
  height: 58px;
  overflow: visible;
  padding: 8px 10px 5px;
  background:
    linear-gradient(0deg, rgba(255, 255, 255, 0.5), rgba(207, 211, 210, 0.24)),
    var(--dide-metal-glass);
  border-top: 1px solid rgba(23, 26, 30, 0.58);
  box-shadow: inset 0 1px 0 var(--dide-metal-highlight);
}
.dide-tool-dock::before,
.dide-tool-dock::after {
  content: "";
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  pointer-events: none;
  clip-path: polygon(
    10px 0,
    calc(50% - 42px) 0,
    calc(50% - 34px) 8px,
    calc(50% + 34px) 8px,
    calc(50% + 42px) 0,
    calc(100% - 10px) 0,
    100% 10px,
    100% 100%,
    0 100%,
    0 10px
  );
}
.dide-tool-dock::before {
  top: -11px;
  width: 344px;
  height: 13px;
  z-index: 0;
  background: rgba(23, 26, 30, 0.68);
}
.dide-tool-dock::after {
  top: -10px;
  width: 342px;
  height: 12px;
  z-index: 0;
  background: var(--dide-metal-glass);
}
.dide-tool-dock button {
  position: relative;
  z-index: 1;
  min-width: 52px;
  min-height: 40px;
  gap: 3px;
  padding: 4px 8px;
  border-radius: 0;
  font-size: 6.5px;
}
.dide-tool-dock button:first-child { border-radius: 3px 0 0 3px; }
.dide-tool-dock button:last-child { border-radius: 0 3px 3px 0; }
.dide-tool-dock button:hover { transform: translateY(-1px); }
.dide-command { border-radius: 4px; }
.dide-draw-toolbar { border-radius: 4px 4px 0 0; }
.dide-handle {
  border-radius: 0;
  clip-path: polygon(9px 0, 100% 0, 100% 100%, 9px 100%, 0 calc(100% - 9px), 0 9px);
}

/* One trapezoid, one connected rail, with independently disclosed chat and sidebar. */
.dide-rail { --dide-sidebar-space: var(--dide-studio-width); }
.dide-rail[data-sidebar-open="false"] { --dide-sidebar-space: 0px; }
.dide-sidebar-toggle svg { transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1); }
.dide-sidebar-toggle[data-open="true"] svg { transform: rotate(0deg); }
.dide-sidebar-toggle[data-open="false"] svg { transform: rotate(180deg); }
.dide-context-panel { bottom: 9px; }
.dide-resize { bottom: 9px; }

.dide-website-frame {
  position: absolute;
  inset: 45px var(--dide-sidebar-space) 9px 0;
  z-index: 4;
  pointer-events: none;
  transition: right 300ms cubic-bezier(0.22, 1, 0.36, 1);
}
.dide-frame-edge {
  position: absolute;
  display: block;
  background:
    linear-gradient(135deg, rgba(255, 255, 255, 0.7), rgba(192, 197, 196, 0.34)),
    var(--dide-metal-glass);
  box-shadow:
    inset 0 0 0 1px rgba(23, 26, 30, 0.64),
    inset 0 0 0 2px rgba(255, 255, 255, 0.42);
}
.dide-frame-edge-top {
  inset: 0 7px auto;
  height: 8px;
}
.dide-frame-edge-left {
  inset: 7px auto 0 0;
  width: 8px;
}
.dide-frame-edge-right {
  inset: 7px 0 0 auto;
  width: 8px;
}

.dide-bottom-rail {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 10px;
  z-index: 5;
  pointer-events: none;
  background:
    linear-gradient(0deg, rgba(255, 255, 255, 0.54), rgba(207, 211, 210, 0.22)),
    var(--dide-metal-glass);
  border-top: 1px solid rgba(23, 26, 30, 0.62);
  box-shadow: inset 0 1px 0 var(--dide-metal-highlight);
}

.dide-tool-dock {
  left: calc((100% - var(--dide-sidebar-space)) / 2);
  right: auto;
  bottom: 0;
  width: min(390px, calc(100vw - var(--dide-sidebar-space) - 24px));
  height: 56px;
  z-index: 8;
  display: flex;
  justify-content: center;
  align-items: stretch;
  gap: 0;
  overflow: hidden;
  padding: 8px 12px 6px;
  transform: translateX(-50%);
  background: rgba(23, 26, 30, 0.72);
  border: 0;
  box-shadow: none;
  clip-path: polygon(12px 0, calc(100% - 12px) 0, 100% 14px, 100% 100%, 0 100%, 0 14px);
  transition: left 300ms cubic-bezier(0.22, 1, 0.36, 1), width 300ms cubic-bezier(0.22, 1, 0.36, 1);
}
.dide-tool-dock::before {
  content: "";
  position: absolute;
  inset: 1px;
  width: auto;
  height: auto;
  z-index: 0;
  transform: none;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.58), rgba(207, 211, 210, 0.24)),
    var(--dide-metal-glass);
  clip-path: polygon(11px 0, calc(100% - 11px) 0, 100% 13px, 100% 100%, 0 100%, 0 13px);
}
.dide-tool-dock::after { display: none; }
.dide-tool-dock button {
  position: relative;
  z-index: 1;
  flex: 1 1 0;
  min-width: 0;
  min-height: 40px;
  padding: 4px 6px;
  color: rgba(23, 26, 30, 0.6);
  background: transparent;
  border: 0;
  border-left: 1px solid var(--dide-line);
  border-radius: 0;
  box-shadow: none;
}
.dide-tool-dock button:first-child { border: 0; border-radius: 0; }
.dide-tool-dock button:last-child { border-radius: 0; }
.dide-tool-dock button:hover,
.dide-tool-dock button[data-active="true"] {
  color: #f6f7f6;
  background: #272c31;
  border-color: rgba(255, 255, 255, 0.08);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18);
}

.dide-chat-tray {
  position: absolute;
  left: calc((100% - var(--dide-sidebar-space)) / 2);
  bottom: 55px;
  width: min(250px, calc(100vw - var(--dide-sidebar-space) - 96px));
  max-height: 34px;
  z-index: 7;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  overflow: hidden;
  pointer-events: auto;
  transform: translateX(-50%);
  color: var(--dide-ink);
  background:
    linear-gradient(145deg, rgba(255, 255, 255, 0.58), rgba(201, 205, 204, 0.18)),
    var(--dide-metal-glass-strong);
  border: 1px solid rgba(23, 26, 30, 0.62);
  box-shadow: inset 0 1px 0 var(--dide-metal-highlight), 0 -8px 24px rgba(17, 21, 25, 0.08);
  animation: dide-chat-tray-enter 260ms cubic-bezier(0.22, 1, 0.36, 1) both;
  transition:
    left 300ms cubic-bezier(0.22, 1, 0.36, 1),
    width 300ms cubic-bezier(0.22, 1, 0.36, 1),
    max-height 300ms cubic-bezier(0.22, 1, 0.36, 1);
}
.dide-chat-tray[data-expanded="true"] {
  width: min(352px, calc(100vw - var(--dide-sidebar-space) - 52px));
  max-height: min(252px, calc(100vh - 118px));
}
.dide-chat-tray::before {
  display: none;
}
.dide-chat-tray-head,
.dide-chat-tray-log { position: relative; z-index: 1; }
.dide-chat-tray-head {
  min-height: 34px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 7px 4px 9px;
  border-bottom: 1px solid var(--dide-line-strong);
}
.dide-chat-tray[data-expanded="false"] .dide-chat-tray-head { border-bottom-color: transparent; }
.dide-chat-tray-head > div { display: flex; gap: 4px; }
.dide-chat-tray-head button {
  min-height: 20px;
  padding: 3px 6px;
  display: inline-grid;
  place-items: center;
  color: rgba(23, 26, 30, 0.68);
  background: rgba(255, 255, 255, 0.22);
  border: 1px solid var(--dide-line-strong);
  border-radius: 2px;
  font: 650 6.5px/1 var(--dide-font);
  cursor: pointer;
}
.dide-chat-tray-head .dide-chat-tray-trigger {
  flex: 1;
  min-width: 0;
  display: flex;
  justify-content: flex-start;
  gap: 6px;
  padding-left: 5px;
  color: var(--dide-ink);
  background: transparent;
  border-color: transparent;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.dide-chat-tray-trigger span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dide-chat-tray-trigger svg:last-child {
  margin-left: auto;
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.dide-chat-tray-trigger[aria-expanded="true"] svg:last-child { transform: rotate(-90deg); }
.dide-chat-tray-log { overflow-y: auto; padding: 0 10px 9px; }
@keyframes dide-chat-tray-enter {
  from { opacity: 0; transform: translate(-50%, 10px); }
  to { opacity: 1; transform: translate(-50%, 0); }
}

.dide-thread-message {
  padding: 9px 0;
  color: var(--dide-ink);
  border-bottom: 1px solid var(--dide-line-strong);
}
.dide-thread-message:last-child { border-bottom: 0; }
.dide-thread-message > header { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 4px; }
.dide-thread-message > header span { color: rgba(23, 26, 30, 0.5); font: 650 6.5px/1 var(--dide-font); letter-spacing: 0.08em; text-transform: uppercase; }
.dide-thread-message > header time { color: rgba(23, 26, 30, 0.38); font: 6px/1 var(--dide-mono); }
.dide-thread-message > p { margin: 0; font-size: 9px; line-height: 1.38; white-space: pre-wrap; }
.dide-thread-message[data-role="user"] > p { font-weight: 560; }
.dide-thread-message[data-role="system"] > p { color: rgba(23, 26, 30, 0.6); }
.dide-thread-message[data-compact="true"] > p { display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 3; }
.dide-message-artifacts {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 7px;
}
.dide-message-artifacts > span {
  min-width: 0;
  max-width: 190px;
  display: grid;
  grid-template-columns: auto minmax(0, auto);
  align-items: center;
  gap: 4px;
  padding: 4px 6px;
  color: rgba(23, 26, 30, 0.7);
  background: rgba(255, 255, 255, 0.3);
  border: 1px solid var(--dide-line-strong);
  clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
}
.dide-message-artifacts strong { overflow: hidden; font: 650 6.5px/1 var(--dide-font); text-overflow: ellipsis; white-space: nowrap; }
.dide-message-artifacts small { grid-column: 1 / -1; overflow: hidden; color: rgba(23, 26, 30, 0.42); font: 6px/1.2 var(--dide-mono); text-overflow: ellipsis; white-space: nowrap; }
.dide-chat-log .dide-thread-message { padding: 9px; margin-bottom: 6px; background: rgba(255, 255, 255, 0.32); border: 1px solid var(--dide-line-strong); }

@media (max-width: 760px) {
  :root { --dide-studio-width: 100%; }
  html.dide-docked { margin-right: 0 !important; }
  .dide-rail { inset: 0; width: 100vw; border-radius: 0; }
  .dide-header { height: 46px; min-height: 46px; grid-template-columns: minmax(128px, 1fr) auto; border-radius: 0; clip-path: none; }
  .dide-frame-title { display: none; }
  .dide-status-pill { display: none; }
  .dide-rail { --dide-sidebar-space: 0px; }
  .dide-website-frame { inset: 45px 0 9px; }
  .dide-context-panel { top: 45px; right: 0; bottom: 9px; left: 0; width: auto; border: 0; border-radius: 0; clip-path: none; box-shadow: none; }
  .dide-context-panel::before { inset: 1px; clip-path: none; }
  .dide-tool-dock { left: 50%; right: auto; width: calc(100vw - 12px); height: 56px; max-width: 390px; overflow: hidden; clip-path: polygon(10px 0, calc(100% - 10px) 0, 100% 12px, 100% 100%, 0 100%, 0 12px); }
  .dide-tool-dock button { min-width: 0; padding-inline: 3px; }
  .dide-chat-tray { left: 50%; width: min(240px, calc(100vw - 72px)); bottom: 55px; }
  .dide-chat-tray[data-expanded="true"] { width: calc(100vw - 40px); max-height: min(286px, calc(100vh - 108px)); }
  .dide-draw-toolbar { width: 100vw; min-height: 72px; gap: 5px; padding: 16px 8px 6px; overflow-x: auto; clip-path: none; }
  .dide-draw-toolbar::before { left: 10px; }
  .dide-draw-toolbar .dide-input { min-width: 132px; }
  .dide-board, .dide-action-grid { grid-template-columns: 1fr; }
  .dide-resize { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  .dide-rail *, .dide-handle, html.dide-docked { animation: none !important; transition: none !important; }
}

/* Frame system v2 \u2014 one continuous chassis, with controls occupying material bays. */
:root {
  --dide-font: "ABC Monument Grotesk", "ABCMonumentGrotesk", "Monument Grotesk", "PP Monument Extended", "Helvetica Neue", Arial, sans-serif;
  --dide-display: "ABC Monument Grotesk", "ABCMonumentGrotesk", "Monument Grotesk", "PP Monument Extended", "Helvetica Neue", Arial, sans-serif;
  --dide-mono: "Berkeley Mono", "SFMono-Regular", Consolas, monospace;
  --dide-chassis-line: rgba(17, 20, 24, 0.18);
  --dide-chassis-line-soft: rgba(17, 20, 24, 0.075);
  --dide-chassis-highlight: rgba(255, 255, 255, 0.66);
  --dide-chassis-ink: #181c20;
  --dide-chassis-metal-high: #525a61;
  --dide-chassis-metal-mid: #2d343a;
  --dide-chassis-metal-low: #11161a;
  --dide-skeuo-face-high: #5d6267;
  --dide-skeuo-face-mid: #383d42;
  --dide-skeuo-face-low: #191d21;
  --dide-skeuo-face-pressed: #0b0d0f;
  --dide-skeuo-text: rgba(246, 248, 248, 0.88);
  --dide-skeuo-muted: rgba(246, 248, 248, 0.55);
  --dide-skeuo-border: rgba(5, 7, 9, 0.76);
  --dide-skeuo-separator: rgba(4, 6, 8, 0.82);
  --dide-skeuo-glint: rgba(255, 255, 255, 0.28);
  --dide-skeuo-track: linear-gradient(180deg, rgba(20, 23, 26, 0.95), rgba(6, 7, 8, 0.94));
  --dide-skeuo-button: linear-gradient(180deg, var(--dide-skeuo-face-high) 0%, var(--dide-skeuo-face-mid) 46%, var(--dide-skeuo-face-low) 100%);
  --dide-skeuo-button-hover: linear-gradient(180deg, #74797e 0%, #474c52 46%, #20252a 100%);
  --dide-skeuo-button-pressed: linear-gradient(180deg, #101316 0%, #202429 46%, #090b0d 100%);
  --dide-skeuo-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.34),
    inset 0 -1px 0 rgba(0, 0, 0, 0.78),
    0 1px 0 rgba(255, 255, 255, 0.13),
    0 2px 5px rgba(9, 11, 13, 0.24);
  --dide-chassis-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

.dide-rail,
.dide-rail button,
.dide-rail input,
.dide-rail textarea,
.dide-rail select,
.dide-command,
.dide-command button,
.dide-command input {
  font-family: var(--dide-font);
  font-synthesis: none;
}

.dide-frame-chassis {
  position: fixed;
  inset: 0;
  z-index: 1;
  overflow: hidden;
  pointer-events: none;
}

.dide-frame-ring {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
}

.dide-chassis-rail {
  position: absolute;
  display: block;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.22), transparent 38%, rgba(0, 0, 0, 0.5)),
    linear-gradient(90deg, rgba(255, 255, 255, 0.11), transparent 18%, transparent 82%, rgba(0, 0, 0, 0.28)),
    linear-gradient(
      145deg,
      var(--dide-chassis-metal-high) 0%,
      var(--dide-chassis-metal-mid) 44%,
      var(--dide-chassis-metal-low) 100%
    );
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.2),
    inset 0 -1px 0 rgba(0, 0, 0, 0.72),
    0 1px 5px rgba(8, 10, 12, 0.18);
}

.dide-chassis-rail-top,
.dide-chassis-rail-bottom {
  right: 0;
  left: 0;
  height: 5px;
  border-inline: 0;
}

.dide-chassis-rail-top {
  top: 0;
  border: 0;
  border-radius: 20px 20px 0 0;
}

.dide-chassis-rail-bottom {
  bottom: 0;
  border: 0;
  border-radius: 0 0 20px 20px;
}

.dide-chassis-rail-left,
.dide-chassis-rail-right {
  top: 5px;
  bottom: 5px;
  width: 5px;
  border-block: 0;
}

.dide-chassis-rail-left {
  left: 0;
  border: 0;
  border-radius: 20px 0 0 20px;
}

.dide-chassis-rail-right {
  right: 0;
  border: 0;
  border-radius: 0 20px 20px 0;
}

.dide-frame-bays {
  position: absolute;
  inset: 0;
  width: 100vw;
  height: 100vh;
  z-index: 2;
  overflow: visible;
}

.dide-frame-defs {
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
}

.dide-local-bay {
  position: absolute;
  z-index: 2;
  display: block;
  overflow: visible;
  pointer-events: none;
  shape-rendering: geometricPrecision;
  filter: drop-shadow(0 1px 4px rgba(6, 8, 10, 0.16));
}

.dide-local-bay-nav {
  top: 0;
  left: 0;
  z-index: 3;
  width: 276px;
  height: 50px;
}

.dide-local-bay-title {
  top: 0;
  left: 50%;
  z-index: 3;
  width: 236px;
  height: 46px;
  transform: translateX(-50%);
}

.dide-local-bay-utility {
  top: 0;
  right: 0;
  z-index: 4;
  width: 250px;
  height: 42px;
}

.dide-local-bay-sidebar {
  top: 46px;
  right: 0;
  bottom: 5px;
  z-index: 2;
  width: calc(var(--dide-frame-sidebar-width) + 14px);
  height: calc(100vh - 51px);
  animation: dide-frame-sidebar-enter 240ms var(--dide-chassis-ease) both;
}

@keyframes dide-frame-sidebar-enter {
  from { opacity: 0; transform: translateX(14px); }
  to { opacity: 1; transform: translateX(0); }
}

.dide-local-bay-dock,
.dide-local-bay-conversation {
  left: calc((100% - var(--dide-sidebar-space)) / 2);
  transform: translateX(-50%);
  transition:
    left 300ms var(--dide-chassis-ease),
    width 300ms var(--dide-chassis-ease),
    height 300ms var(--dide-chassis-ease);
}

.dide-local-bay-dock {
  bottom: 0;
  z-index: 4;
  width: min(470px, calc(100vw - var(--dide-sidebar-space) - 10px));
  height: 62px;
}

.dide-local-bay-conversation {
  bottom: 54px;
  z-index: 3;
  width: min(260px, calc(100vw - var(--dide-sidebar-space) - 40px));
  height: 36px;
}

.dide-frame-chassis[data-chat-expanded="true"] .dide-local-bay-conversation {
  width: min(460px, calc(100vw - var(--dide-sidebar-space) - 28px));
  height: min(290px, calc(100vh - 124px));
}

.dide-frame-bay {
  shape-rendering: geometricPrecision;
  stroke: none;
}

.dide-frame-edge-line {
  fill: none;
  stroke: transparent;
  stroke-width: 1;
  stroke-linecap: round;
  stroke-linejoin: round;
  vector-effect: non-scaling-stroke;
}

.dide-website-frame,
.dide-bottom-rail {
  display: none;
}

.dide-header {
  z-index: 6;
  height: 44px;
  min-height: 44px;
  grid-template-columns: minmax(202px, 1fr) auto minmax(238px, 1fr);
  padding: 5px 14px 7px 12px;
  background: transparent;
  border: 0;
  box-shadow: none;
  pointer-events: none;
}

.dide-brand,
.dide-frame-title,
.dide-status-cluster {
  position: relative;
  z-index: 1;
  pointer-events: auto;
}

.dide-brand {
  gap: 8px;
  color: var(--dide-skeuo-text);
  max-width: 236px;
}

.dide-mark {
  width: 26px;
  height: 26px;
  border: 0;
  border-radius: 3px;
  background: linear-gradient(145deg, #30363b, #121619);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.22),
    0 2px 6px rgba(10, 13, 16, 0.16);
  clip-path: polygon(7px 0, 100% 0, 100% calc(100% - 7px), calc(100% - 7px) 100%, 0 100%, 0 7px);
  font-family: var(--dide-font);
  font-size: 10px;
  font-weight: 680;
  letter-spacing: -0.04em;
}

.dide-wordmark {
  color: var(--dide-skeuo-text);
  font-family: var(--dide-display);
  font-size: 12px;
  font-weight: 640;
  letter-spacing: -0.035em;
}

.dide-project {
  color: rgba(246, 248, 248, 0.48);
  font-family: var(--dide-font);
  font-size: 7px;
  font-weight: 520;
  letter-spacing: 0.015em;
}

.dide-frame-title {
  color: var(--dide-skeuo-text);
  justify-content: center;
  gap: 7px;
  height: 34px;
  padding-top: 7px;
  font-size: 12px;
  font-weight: 590;
  letter-spacing: -0.03em;
}

.dide-frame-title strong {
  color: rgba(246, 248, 248, 0.48);
  font-family: var(--dide-font);
  font-size: 6px;
  font-weight: 620;
  letter-spacing: 0.12em;
}

.dide-status-cluster {
  justify-self: end;
  width: max-content;
  height: 28px;
  gap: 0;
  padding: 2px;
  background: var(--dide-skeuo-track);
  border: 1px solid var(--dide-skeuo-border);
  border-radius: 7px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.16),
    inset 0 -1px 0 rgba(0, 0, 0, 0.82),
    0 2px 5px rgba(9, 11, 13, 0.18);
}

.dide-status-pill,
.dide-feedback,
.dide-iconbtn {
  min-width: 26px;
  min-height: 24px;
  color: var(--dide-skeuo-text);
  background: var(--dide-skeuo-button);
  border: 0;
  border-radius: 0;
  box-shadow: var(--dide-skeuo-shadow);
  text-shadow: 0 -1px 0 rgba(0, 0, 0, 0.72);
}

.dide-status-cluster > * + * {
  border-left: 1px solid var(--dide-skeuo-separator);
}

.dide-status-cluster > *:first-child { border-radius: 5px 0 0 5px; }
.dide-status-cluster > *:last-child { border-radius: 0 5px 5px 0; }

.dide-status-cluster .dide-dot {
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.42),
    0 0 0 1px rgba(0, 0, 0, 0.64),
    0 0 8px rgba(94, 255, 178, 0.24);
}

.dide-status-cluster .dide-dot[data-ok="true"] {
  background: #7df2aa;
}

.dide-status-cluster .dide-dot[data-ok="false"] {
  background: #7d8288;
}

.dide-feedback {
  padding-inline: 8px;
  font-size: 7px;
  font-weight: 580;
  letter-spacing: 0.015em;
}

.dide-feedback:hover,
.dide-iconbtn:hover:not(:disabled) {
  color: #fff;
  background: var(--dide-skeuo-button-hover);
}

.dide-iconbtn:disabled {
  color: rgba(246, 248, 248, 0.22);
  background: linear-gradient(180deg, #2c3034, #15181b);
}

.dide-context-panel {
  z-index: 7;
  top: 50px;
  right: 5px;
  bottom: 5px;
  width: var(--dide-studio-width);
  background: transparent;
  color: var(--dide-skeuo-text);
  border: 0;
  border-radius: 0;
  box-shadow: none;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  animation: dide-context-bay-enter 280ms var(--dide-chassis-ease) both;
}

.dide-context-panel::before {
  display: none;
}

@keyframes dide-context-bay-enter {
  from { opacity: 0; transform: translateX(18px); }
  to { opacity: 1; transform: translateX(0); }
}

.dide-context-head {
  gap: 8px;
  padding: 12px 12px 10px;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.12), rgba(0, 0, 0, 0.08)),
    transparent;
  border-bottom: 0;
  box-shadow: none;
}

.dide-context-head > div > span {
  color: rgba(246, 248, 248, 0.42);
  font-size: 7px;
  font-weight: 560;
  letter-spacing: 0.12em;
}

.dide-context-head > div > strong {
  color: var(--dide-skeuo-text);
  font-family: var(--dide-display);
  font-size: 16px;
  font-weight: 570;
  letter-spacing: -0.035em;
}

.dide-view-switcher {
  padding: 3px;
  background: var(--dide-skeuo-track);
  border: 1px solid var(--dide-skeuo-border);
  border-radius: 7px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.13),
    inset 0 -1px 0 rgba(0, 0, 0, 0.84),
    0 2px 5px rgba(9, 11, 13, 0.16);
}

.dide-view-switcher button {
  min-height: 29px;
  color: var(--dide-skeuo-muted);
  background: var(--dide-skeuo-button);
  border: 0;
  border-left: 1px solid var(--dide-skeuo-separator);
  border-radius: 0;
  box-shadow: var(--dide-skeuo-shadow);
  font-size: 7px;
  font-weight: 580;
  text-shadow: 0 -1px 0 rgba(0, 0, 0, 0.72);
}

.dide-view-switcher button:first-child { border-left: 0; border-radius: 5px 0 0 5px; }
.dide-view-switcher button:last-child { border-radius: 0 5px 5px 0; }
.dide-view-switcher button:hover { color: #fff; background: var(--dide-skeuo-button-hover); }
.dide-view-switcher button[data-active="true"] {
  color: #fff;
  background: var(--dide-skeuo-button-pressed);
  box-shadow:
    inset 0 2px 4px rgba(0, 0, 0, 0.9),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
}

.dide-resize {
  z-index: 9;
  inset: 50px calc(5px + var(--dide-studio-width) - 5px) 5px auto;
}

.dide-body {
  padding: 13px 14px 22px;
}

.dide-view > .dide-section + .dide-section {
  padding-top: 13px;
  border-color: var(--dide-chassis-line-soft);
}

.dide-title {
  color: var(--dide-skeuo-text);
  font-family: var(--dide-display);
  font-size: 24px;
  font-weight: 560;
  letter-spacing: -0.045em;
}

.dide-copy {
  color: rgba(246, 248, 248, 0.62);
  font-size: 10.5px;
  line-height: 1.5;
}

.dide-label,
.dide-kicker,
.dide-field > span {
  color: rgba(246, 248, 248, 0.42);
  font-size: 7px;
  font-weight: 610;
  letter-spacing: 0.12em;
}

.dide-card,
.dide-metric,
.dide-action,
.dide-fixture,
.dide-library-card,
.dide-brief-hero,
.dide-evidence-strip,
.dide-token,
.dide-version,
.dide-peek-message,
.dide-latest-capture,
.dide-empty-capture {
  color: var(--dide-skeuo-text);
  border-color: transparent;
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.08);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.46),
    inset 0 -1px 0 rgba(17, 20, 24, 0.06);
}

.dide-input,
.dide-textarea,
.dide-select {
  color: rgba(246, 248, 248, 0.88);
  border-color: rgba(5, 7, 9, 0.72);
  border-radius: 6px;
  background: linear-gradient(180deg, rgba(10, 12, 14, 0.96), rgba(24, 27, 31, 0.94));
  box-shadow:
    inset 0 2px 5px rgba(0, 0, 0, 0.8),
    inset 0 1px 0 rgba(255, 255, 255, 0.08),
    0 1px 0 rgba(255, 255, 255, 0.12);
  text-shadow: 0 -1px 0 rgba(0, 0, 0, 0.72);
}

.dide-input::placeholder,
.dide-textarea::placeholder {
  color: rgba(246, 248, 248, 0.4);
}

.dide-viewport-switch {
  padding: 3px;
  background: var(--dide-skeuo-track);
  border: 1px solid var(--dide-skeuo-border);
  border-radius: 7px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.13),
    inset 0 -1px 0 rgba(0, 0, 0, 0.84),
    0 2px 5px rgba(9, 11, 13, 0.14);
}

.dide-viewport-switch button {
  color: var(--dide-skeuo-muted);
  background: var(--dide-skeuo-button);
  border: 0;
  border-left: 1px solid var(--dide-skeuo-separator);
  border-radius: 0;
  box-shadow: var(--dide-skeuo-shadow);
  text-shadow: 0 -1px 0 rgba(0, 0, 0, 0.72);
}

.dide-viewport-switch button:first-child { border-left: 0; border-radius: 5px 0 0 5px; }
.dide-viewport-switch button:last-child { border-radius: 0 5px 5px 0; }
.dide-viewport-switch button:hover {
  color: #fff;
  background: var(--dide-skeuo-button-hover);
}

.dide-viewport-switch button[data-active="true"] {
  color: #fff;
  background: var(--dide-skeuo-button-pressed);
  box-shadow:
    inset 0 2px 5px rgba(0, 0, 0, 0.92),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
}

.dide-btn,
.dide-btn-secondary,
.dide-btn-ghost,
.dide-filter,
.dide-text-link,
.dide-version-preview > header button,
.dide-version-preview-actions button {
  color: var(--dide-skeuo-text);
  background: var(--dide-skeuo-button);
  border: 1px solid var(--dide-skeuo-border);
  border-radius: 6px;
  box-shadow: var(--dide-skeuo-shadow);
  text-shadow: 0 -1px 0 rgba(0, 0, 0, 0.72);
}

.dide-btn:hover:not(:disabled),
.dide-btn-secondary:hover:not(:disabled),
.dide-btn-ghost:hover:not(:disabled),
.dide-filter:hover,
.dide-text-link:hover,
.dide-version-preview > header button:hover,
.dide-version-preview-actions button:hover {
  color: #fff;
  background: var(--dide-skeuo-button-hover);
  border-color: rgba(5, 7, 9, 0.88);
}

.dide-filter[data-active="true"],
.dide-btn:active,
.dide-btn-secondary:active,
.dide-btn-ghost:active,
.dide-text-link:active {
  color: #fff;
  background: var(--dide-skeuo-button-pressed);
  box-shadow:
    inset 0 2px 5px rgba(0, 0, 0, 0.92),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
}

.dide-btn:disabled,
.dide-btn-secondary:disabled,
.dide-btn-ghost:disabled {
  color: rgba(246, 248, 248, 0.24);
  background: linear-gradient(180deg, #2a2e32, #131619);
  border-color: rgba(5, 7, 9, 0.58);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.08),
    inset 0 -1px 0 rgba(0, 0, 0, 0.58);
}

.dide-tool-dock {
  left: calc((100% - var(--dide-sidebar-space)) / 2);
  bottom: 6px;
  z-index: 8;
  width: min(426px, calc(100vw - var(--dide-sidebar-space) - 28px));
  height: 48px;
  padding: 4px 8px;
  overflow: hidden;
  background: var(--dide-skeuo-track);
  border: 0;
  border-radius: 9px 9px 0 0;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.14),
    inset 0 -1px 0 rgba(0, 0, 0, 0.78),
    0 2px 6px rgba(9, 11, 13, 0.2);
  clip-path: none;
}

.dide-tool-dock::before,
.dide-tool-dock::after {
  display: none;
}

.dide-tool-dock button {
  min-width: 0;
  min-height: 40px;
  padding: 4px 7px;
  color: var(--dide-skeuo-muted);
  background: var(--dide-skeuo-button);
  border: 0;
  border-radius: 0;
  box-shadow: var(--dide-skeuo-shadow);
  font-size: 6px;
  font-weight: 560;
  letter-spacing: 0.01em;
  text-shadow: 0 -1px 0 rgba(0, 0, 0, 0.72);
}

.dide-tool-dock button:first-child,
.dide-tool-dock button:last-child {
  border-radius: 0;
}

.dide-tool-dock button:first-child { border-radius: 6px 0 0 6px; }
.dide-tool-dock button:last-child { border-radius: 0 6px 6px 0; }
.dide-tool-dock button + button { border-left: 1px solid var(--dide-skeuo-separator); }

.dide-tool-dock button:hover,
.dide-tool-dock button[data-active="true"] {
  color: #fff;
  background: var(--dide-skeuo-button-hover);
  box-shadow: var(--dide-skeuo-shadow);
  transform: none;
}

.dide-tool-dock button[data-active="true"] {
  background: var(--dide-skeuo-button-pressed);
  box-shadow:
    inset 0 2px 5px rgba(0, 0, 0, 0.92),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
}

.dide-chat-tray {
  left: calc((100% - var(--dide-sidebar-space)) / 2);
  bottom: 54px;
  z-index: 8;
  width: min(246px, calc(100vw - var(--dide-sidebar-space) - 96px));
  max-height: 32px;
  overflow: hidden;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.28), transparent 42%),
    linear-gradient(
      145deg,
      var(--dide-chassis-metal-high) 0%,
      var(--dide-chassis-metal-mid) 46%,
      var(--dide-chassis-metal-low) 100%
  );
  color: var(--dide-skeuo-text);
  border: 0;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.6),
    0 2px 5px rgba(9, 11, 13, 0.16);
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}

.dide-chat-tray[data-expanded="true"] {
  width: min(456px, calc(100vw - var(--dide-sidebar-space) - 52px));
  max-height: min(286px, calc(100vh - 124px));
}

.dide-chat-tray-head {
  min-height: 32px;
  padding: 4px 7px 4px 10px;
  background: rgba(24, 28, 32, 0.08);
  border: 0;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.32);
}

.dide-chat-tray[data-expanded="true"] .dide-chat-tray-head {
  border-bottom: 0;
}

.dide-chat-tray-head button {
  min-width: 24px;
  min-height: 24px;
  color: var(--dide-skeuo-text);
  background: var(--dide-skeuo-button);
  border: 1px solid var(--dide-skeuo-border);
  border-radius: 5px;
  box-shadow: var(--dide-skeuo-shadow);
  font-size: 6px;
  text-shadow: 0 -1px 0 rgba(0, 0, 0, 0.72);
}

.dide-chat-tray-trigger {
  border-radius: 5px 2px 2px 5px;
}

.dide-chat-tray-head button:hover {
  color: #fff;
  background: var(--dide-skeuo-button-hover);
}

.dide-chat-tray-log {
  padding: 0 12px 10px;
  background: transparent;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}

.dide-thread-message {
  border-color: var(--dide-chassis-line-soft);
}

.dide-peek-message,
.dide-latest-capture,
.dide-empty-capture,
.dide-frame-note {
  color: var(--dide-skeuo-text);
  background: rgba(255, 255, 255, 0.07);
  border-color: transparent;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.12),
    inset 0 -1px 0 rgba(0, 0, 0, 0.28);
}

.dide-peek-message > span,
.dide-latest-capture small,
.dide-empty-capture,
.dide-frame-note span,
.dide-meta {
  color: rgba(246, 248, 248, 0.46);
}

.dide-peek-message p,
.dide-latest-capture strong,
.dide-ledger-row strong {
  color: var(--dide-skeuo-text);
}

.dide-ledger-row {
  border-bottom-color: rgba(255, 255, 255, 0.07);
}

.dide-ledger-row span {
  color: rgba(246, 248, 248, 0.38);
}

.dide-latest-capture img {
  border-bottom-color: rgba(255, 255, 255, 0.08);
  filter: saturate(0.82) contrast(1.08) brightness(0.92);
}

.dide-frame-note {
  background: rgba(0, 0, 0, 0.32);
}

.dide-message-artifacts > span {
  background: rgba(255, 255, 255, 0.18);
  border-color: var(--dide-chassis-line-soft);
  clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
}

.dide-version-rail {
  position: fixed;
  top: 50%;
  left: 0;
  z-index: 10;
  width: 34px;
  display: grid;
  justify-items: start;
  gap: 6px;
  pointer-events: auto;
  transform: translateY(-50%);
  color: var(--dide-chassis-ink);
}

.dide-version-rail-caption {
  position: absolute;
  bottom: calc(100% + 9px);
  left: 7px;
  color: rgba(24, 28, 32, 0.42);
  font-size: 5.5px;
  font-weight: 620;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  writing-mode: vertical-rl;
  transform: rotate(180deg);
}

.dide-version-ticks,
.dide-version-rail-empty > div {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.dide-version-tick {
  position: relative;
  width: 34px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding: 0 0 0 4px;
  background: transparent;
  border: 0;
  cursor: pointer;
}

.dide-version-tick > span,
.dide-version-rail-empty i {
  width: calc(25px * var(--dide-tick-scale));
  height: 2px;
  display: block;
  background: rgba(24, 28, 32, 0.42);
  border-radius: 0 2px 2px 0;
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.34);
  transform-origin: left center;
  transition: width 180ms var(--dide-chassis-ease), background 160ms ease, height 160ms ease;
}

.dide-version-tick[data-active="true"] > span,
.dide-version-tick[data-selected="true"] > span {
  height: 3px;
  background: var(--dide-chassis-ink);
}

.dide-version-tick[data-selected="true"]::after {
  content: "";
  position: absolute;
  left: 3px;
  width: 3px;
  height: 3px;
  background: #f4f5f5;
  border: 1px solid var(--dide-chassis-ink);
  border-radius: 50%;
}

.dide-version-rail-empty > div {
  padding-left: 4px;
}

.dide-version-rail-empty i {
  margin-block: 8px;
}

.dide-version-preview {
  position: absolute;
  top: 50%;
  left: 34px;
  width: 284px;
  overflow: hidden;
  color: var(--dide-chassis-ink);
  background:
    linear-gradient(145deg, rgba(250, 251, 251, 0.9), rgba(202, 207, 207, 0.84)),
    rgba(224, 227, 227, 0.94);
  border: 1px solid rgba(17, 20, 24, 0.3);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.72),
    0 16px 48px rgba(15, 18, 22, 0.18);
  clip-path: polygon(9px 0, 100% 0, 100% calc(100% - 9px), calc(100% - 9px) 100%, 0 100%, 0 9px);
  transform: translateY(-50%);
}

.dide-version-preview-media {
  position: relative;
  height: 136px;
  overflow: hidden;
  border-bottom: 1px solid var(--dide-chassis-line-soft);
  background: rgba(18, 22, 26, 0.08);
}

.dide-version-preview-media img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: top;
}

.dide-version-preview-media > span {
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 4px 6px;
  color: #f4f5f5;
  background: rgba(20, 24, 28, 0.82);
  border: 1px solid rgba(255, 255, 255, 0.14);
  font-size: 5.5px;
  font-weight: 620;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.dide-version-preview > header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 11px 5px;
}

.dide-version-preview > header div {
  min-width: 0;
  display: grid;
  gap: 3px;
}

.dide-version-preview > header strong {
  overflow: hidden;
  font-family: var(--dide-display);
  font-size: 12px;
  font-weight: 590;
  letter-spacing: -0.03em;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dide-version-preview > header time {
  color: rgba(24, 28, 32, 0.45);
  font: 6px/1.2 var(--dide-mono);
}

.dide-version-preview > header button {
  width: 24px;
  height: 24px;
  display: grid;
  place-items: center;
  flex: none;
  padding: 0;
  color: rgba(24, 28, 32, 0.56);
  background: rgba(255, 255, 255, 0.18);
  border: 1px solid var(--dide-chassis-line-soft);
  border-radius: 2px;
}

.dide-version-preview > p {
  margin: 0;
  padding: 0 11px 7px;
  color: rgba(24, 28, 32, 0.65);
  font-size: 8px;
  line-height: 1.4;
}

.dide-version-preview-facts {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 0 11px 9px;
}

.dide-version-preview-facts span {
  padding: 3px 5px;
  color: rgba(24, 28, 32, 0.55);
  border: 1px solid var(--dide-chassis-line-soft);
  font-size: 5.5px;
  font-weight: 580;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.dide-version-preview-actions {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border-top: 1px solid var(--dide-chassis-line-soft);
}

.dide-version-preview-actions button {
  min-height: 34px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 5px;
  color: rgba(24, 28, 32, 0.62);
  background: rgba(255, 255, 255, 0.08);
  border: 0;
  border-left: 1px solid var(--dide-chassis-line-soft);
  font-size: 6px;
  font-weight: 590;
}

.dide-version-preview-actions button:first-child {
  border-left: 0;
}

.dide-version-preview-actions button:hover {
  color: #f5f6f5;
  background: var(--dide-chassis-ink);
}

.dide-rail button:focus-visible,
.dide-rail input:focus-visible,
.dide-rail textarea:focus-visible,
.dide-rail select:focus-visible,
.dide-command button:focus-visible,
.dide-command input:focus-visible {
  outline: 2px solid #181c20;
  outline-offset: 2px;
}

@media (max-width: 1120px) {
  .dide-header {
    grid-template-columns: minmax(218px, 1fr) minmax(296px, auto);
  }

  .dide-frame-title,
  .dide-local-bay-title {
    display: none;
  }

  .dide-local-bay-nav {
    width: 262px;
  }

  .dide-local-bay-utility {
    width: 244px;
  }
}

@media (max-width: 900px) and (min-width: 761px) {
  .dide-header {
    grid-template-columns: minmax(190px, 1fr) auto;
    padding-inline: 12px;
  }

  .dide-brand-copy .dide-project {
    display: none;
  }

  .dide-status-cluster {
    gap: 0;
  }

  .dide-status-pill,
  .dide-feedback {
    width: 30px;
    padding-inline: 0;
    font-size: 0;
  }

  .dide-local-bay-nav {
    width: 238px;
  }

  .dide-local-bay-utility {
    width: 218px;
  }
}

@media (max-width: 760px) {
  .dide-header {
    height: 46px;
    min-height: 46px;
    grid-template-columns: minmax(128px, 1fr) auto;
    padding: 5px 9px 7px 10px;
  }

  .dide-brand-copy .dide-project,
  .dide-feedback,
  .dide-status-pill {
    display: none;
  }

  .dide-context-panel {
    top: 56px;
    right: 5px;
    bottom: 56px;
    left: 34px;
    width: auto;
    background: transparent;
  }

  .dide-resize {
    display: none;
  }

  .dide-tool-dock {
    left: 50%;
    width: calc(100vw - 12px);
    max-width: 426px;
  }

  .dide-tool-dock button {
    padding-inline: 3px;
  }

  .dide-chat-tray {
    left: 50%;
    width: min(246px, calc(100vw - 72px));
  }

  .dide-chat-tray[data-expanded="true"] {
    width: calc(100vw - 32px);
    max-height: min(286px, calc(100vh - 126px));
  }

  .dide-concave-corner {
    display: none;
  }

  .dide-local-bay-nav {
    width: 176px;
    height: 50px;
  }

  .dide-local-bay-title {
    display: none;
  }

  .dide-local-bay-utility {
    width: 154px;
    height: 42px;
  }

  .dide-local-bay-sidebar {
    top: 52px;
    width: calc(100vw - 30px);
    height: calc(100vh - 58px);
  }

  .dide-local-bay-dock {
    left: 50%;
    width: calc(100vw - 8px);
    height: 62px;
  }

  .dide-local-bay-conversation {
    left: 50%;
  }

  .dide-frame-chassis[data-chat-expanded="true"] .dide-local-bay-conversation {
    width: calc(100vw - 28px);
  }

  .dide-version-rail {
    top: 50px;
    left: 50%;
    width: auto;
    max-width: calc(100vw - 104px);
    display: flex;
    align-items: flex-start;
    transform: translateX(-50%);
  }

  .dide-version-rail-caption {
    display: none;
  }

  .dide-version-ticks,
  .dide-version-rail-empty > div {
    flex-direction: row;
  }

  .dide-version-tick {
    width: 30px;
    height: 34px;
    align-items: flex-start;
    justify-content: center;
    padding: 3px 0 0;
  }

  .dide-version-tick > span,
  .dide-version-rail-empty i {
    width: 2px;
    height: calc(25px * var(--dide-tick-scale));
    border-radius: 0 0 2px 2px;
    transform-origin: top center;
    transition: height 180ms var(--dide-chassis-ease), background 160ms ease, width 160ms ease;
  }

  .dide-version-tick[data-active="true"] > span,
  .dide-version-tick[data-selected="true"] > span {
    width: 3px;
    height: calc(25px * var(--dide-tick-scale));
  }

  .dide-version-tick[data-selected="true"]::after {
    top: 2px;
    left: auto;
  }

  .dide-version-rail-empty > div {
    padding: 0;
  }

  .dide-version-rail-empty i {
    margin: 3px 8px 0;
  }

  .dide-version-preview {
    position: fixed;
    top: 92px;
    right: 12px;
    left: 12px;
    width: auto;
    max-height: calc(100vh - 164px);
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dide-frame-bay,
  .dide-version-preview,
  .dide-version-tick > span {
    transition: none !important;
  }
}
`;var c=O(ze(),1),Pw=["#ef4f32","#2364ff","#171512","#f3b61f","#ffffff"],Sh=[["overview","Frame",_r],["brief","Brief",Hr],["inspect","Inspect",xa],["agent","Thread",Kt],["versions","Evidence",ts],["board","Sources",ni],["tokens","Colors",is]];function Tw(e){return e>=80?"good":e>=55?"warn":"bad"}function Aw(e){return`--${e.replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()}`}function HI({ok:e}){return(0,c.jsx)("span",{className:"dide-dot","data-ok":e})}function qI({kind:e}){let a={page:_r,dom:xa,audit:or,drawing:jr,brief:Hr,response:ha,error:ma}[e];return(0,c.jsx)(a,{size:9})}function al(e){return JSON.parse(JSON.stringify(e))}function Mw({designSystem:e,client:t,port:a}){let[r,o]=(0,A.useState)(()=>localStorage.getItem("design-ide:open")!=="false"),[i,n]=(0,A.useState)(()=>localStorage.getItem("design-ide:sidebar-open")!=="false"),[s,l]=(0,A.useState)(()=>localStorage.getItem("design-ide:chat-tray-open")!=="false"),[d,u]=(0,A.useState)(!1),[p,m]=(0,A.useState)("overview"),[y,v]=(0,A.useState)("connecting"),[w,k]=(0,A.useState)(!1),[h,g]=(0,A.useState)("none"),[x,b]=(0,A.useState)("project"),[S,P]=(0,A.useState)("desktop"),[C,I]=(0,A.useState)(()=>Math.min(380,Math.max(300,Number(localStorage.getItem("design-ide:width")??344)))),[V,M]=(0,A.useState)(!1),[q,fe]=(0,A.useState)(""),pt=(0,A.useRef)(null),[Ke,at]=(0,A.useState)(!1),[ee,Ch]=(0,A.useState)(null),[Q,Xe]=(0,A.useState)(null),[Pe,Pa]=(0,A.useState)(null),[be,Fw]=(0,A.useState)(null),[Lr,Ta]=(0,A.useState)([]),[xo,_i]=(0,A.useState)(""),[vo,ji]=(0,A.useState)(!1),[yo,Ih]=(0,A.useState)(!0),[rt,Wi]=(0,A.useState)([]),[Gi,bo]=(0,A.useState)(null),[$i,Ki]=(0,A.useState)([]),[Xi,mc]=(0,A.useState)(""),[Yi,hc]=(0,A.useState)(""),[gc,rl]=(0,A.useState)(!1),[Aa,xc]=(0,A.useState)(!1),[,Ph]=(0,A.useState)(0),[Qi,Th]=(0,A.useState)(Pw[0]),[Zi,vc]=(0,A.useState)(""),[Ah,ol]=(0,A.useState)(!1),[wo,Bw]=(0,A.useState)(),[he,yc]=(0,A.useState)({id:`brief-${Date.now()}`,objective:"",audience:"",direction:"",tension:"",forbidden:"",acceptanceCriteria:[],fixtureIds:[],status:"draft",updatedAt:Date.now()}),[Ma,bc]=(0,A.useState)(e),[Lo,Mh]=(0,A.useState)("all"),[il,Dh]=(0,A.useState)(""),[kr,Rh]=(0,A.useState)("all"),[Pt,Eh]=(0,A.useState)(()=>{try{return JSON.parse(localStorage.getItem("design-ide:favorites")??"[]")}catch{return[]}}),[Fh,Sr]=(0,A.useState)(0),ko=(0,A.useRef)(null),nl=(0,A.useRef)(!1),Da=(0,A.useRef)([]),Ji=(0,A.useRef)([]),Tt=(0,A.useRef)(null),Ht=(0,A.useRef)([]),So=(0,A.useRef)([]),Cr=(0,A.useRef)(null),Bh=(0,A.useRef)(null),sl=(0,A.useMemo)(()=>new Nd(Ma),[Ma]),Vh=(0,A.useMemo)(()=>new zd,[]),ll=`http://127.0.0.1:${a}`,Vw=(0,A.useMemo)(()=>({tab:p,viewport:S,panelWidth:C,sidebarOpen:i,chatTrayOpen:s,chatTrayExpanded:d,brief:he,designSystem:Ma,tokenCategory:Lo,boardQuery:il,fixtureFilter:kr,favorites:Pt,compare:$i,captureName:Xi,captureNote:Yi,includeContext:yo,input:xo,drawColor:Qi,drawNote:Zi,selectedVersionId:Gi,versionStatuses:Object.fromEntries(rt.map(f=>[f.id,f.status??"draft"]))}),[il,he,Xi,Yi,d,s,$i,Ma,Qi,Zi,Pt,kr,yo,xo,C,Gi,i,p,Lo,rt,S]);Cr.current=al(Vw);let K=(0,A.useCallback)((f,L=!1)=>{let D=Cr.current;if(!D)return;let B=Date.now(),U=Ht.current[Ht.current.length-1];L&&U?.label===f&&B-U.timestamp<700||(Ht.current.push({label:f,snapshot:al(D),timestamp:B}),Ht.current.length>100&&Ht.current.shift(),So.current=[],Sr(aa=>aa+1))},[]),dl=(0,A.useCallback)(f=>{let L=Cr.current;L&&(Object.entries(f.designSystem.tokens).forEach(([D,B])=>{L.designSystem.tokens[D]?.value!==B.value&&(document.documentElement.style.setProperty(Aw(D),B.value),t.send({type:"token-update",name:D,value:B.value}))}),JSON.stringify(L.brief)!==JSON.stringify(f.brief)&&t.send({type:"brief-update",brief:f.brief})),Wi(D=>D.map(B=>{let U=f.versionStatuses[B.id];return U===void 0||U===B.status?B:(t.send({type:"update-version",id:B.id,status:U}),{...B,status:U})})),Cr.current=al(f),m(f.tab),P(f.viewport),I(f.panelWidth),n(f.sidebarOpen),l(f.chatTrayOpen),u(f.chatTrayExpanded),yc(f.brief),bc(f.designSystem),Mh(f.tokenCategory),Dh(f.boardQuery),Rh(f.fixtureFilter),Eh(f.favorites),Ki(f.compare),mc(f.captureName),hc(f.captureNote),Ih(f.includeContext),_i(f.input),Th(f.drawColor),vc(f.drawNote),bo(f.selectedVersionId)},[t]),en=(0,A.useCallback)(()=>{let f=Ht.current.pop(),L=Cr.current;!f||!L||(So.current.push({label:f.label,snapshot:al(L),timestamp:Date.now()}),dl(f.snapshot),Sr(D=>D+1))},[dl]),tn=(0,A.useCallback)(()=>{let f=So.current.pop(),L=Cr.current;!f||!L||(Ht.current.push({label:f.label,snapshot:al(L),timestamp:Date.now()}),dl(f.snapshot),Sr(D=>D+1))},[dl]),X=(0,A.useCallback)(f=>{if(Cr.current?.tab===f&&i)return;let L=Sh.find(([D])=>D===f)?.[1]??f;K(`Open ${L}`),n(!0),m(f)},[K,i]),ul=(0,A.useCallback)(()=>{let f=ko.current,L=f?.getContext("2d");!f||!L||(L.clearRect(0,0,f.width,f.height),L.lineWidth=3,L.lineCap="round",L.lineJoin="round",Da.current.forEach(D=>{D.points.length!==0&&(L.strokeStyle=D.color,L.beginPath(),L.moveTo(D.points[0].x,D.points[0].y),D.points.slice(1).forEach(B=>L.lineTo(B.x,B.y)),L.stroke())}))},[]),wc=(0,A.useCallback)(()=>{let f=Da.current.pop();f&&(Ji.current.push(f),ul(),Sr(L=>L+1))},[ul]),Lc=(0,A.useCallback)(()=>{let f=Ji.current.pop();f&&(Da.current.push(f),ul(),Sr(L=>L+1))},[ul]),an=(0,A.useCallback)(()=>{xc(!1),o(!0)},[]),Ow=Fh>=0&&Ht.current.length>0,Nw=Fh>=0&&So.current.length>0,Co=Ht.current[Ht.current.length-1]?.label,Io=So.current[So.current.length-1]?.label;(0,A.useEffect)(()=>{if(!document.querySelector('style[data-design-ide="css"]')){let f=document.createElement("style");f.setAttribute("data-design-ide","css"),f.textContent=`${Nv}
${Iw}`,document.head.appendChild(f)}},[]),(0,A.useEffect)(()=>(localStorage.setItem("design-ide:open",String(r)),document.documentElement.classList.toggle("dide-docked",r&&!Aa&&!Ke),()=>document.documentElement.classList.remove("dide-docked")),[r,Aa,Ke]),(0,A.useEffect)(()=>{localStorage.setItem("design-ide:sidebar-open",String(i))},[i]),(0,A.useEffect)(()=>{localStorage.setItem("design-ide:chat-tray-open",String(s))},[s]),(0,A.useEffect)(()=>{document.documentElement.style.setProperty("--dide-studio-width",`${C}px`),localStorage.setItem("design-ide:width",String(C))},[C]),(0,A.useEffect)(()=>(document.documentElement.dataset.dideViewport=S,()=>{delete document.documentElement.dataset.dideViewport}),[S]),(0,A.useEffect)(()=>{localStorage.setItem("design-ide:favorites",JSON.stringify(Pt))},[Pt]),(0,A.useEffect)(()=>{let f=t.onMessage(D=>{switch(D.type){case"hello":k(D.agentAvailable),g(D.agentProvider),b(D.projectName);break;case"session":Ta(D.messages);break;case"session-cleared":Ta([]);break;case"versions":Wi(D.versions),bo(B=>B&&D.versions.some(U=>U.id===B)?B:D.versions[D.versions.length-1]?.id??null);break;case"version-saved":Wi(B=>[...B,D.version]),bo(D.version.id),rl(!1),mc(""),hc("");break;case"version-updated":Wi(B=>B.map(U=>U.id===D.version.id?D.version:U));break;case"version-deleted":Wi(B=>{let U=B.filter(aa=>aa.id!==D.id);return bo(aa=>aa===D.id?U[U.length-1]?.id??null:aa),U}),Ki(B=>B.filter(U=>U!==D.id));break;case"version-restored":window.setTimeout(()=>window.location.reload(),350);break;case"agent-chunk":Ta(B=>{let U=B[B.length-1];return U?.status==="streaming"?[...B.slice(0,-1),{...U,content:U.content+D.content}]:[...B,{id:"streaming",role:"assistant",content:D.content,timestamp:Date.now(),status:"streaming"}]});break;case"agent-done":ji(!1),Ta(B=>B.map(U=>U.status==="streaming"?{...U,content:D.content||U.content,status:"complete",artifacts:[{kind:"response",label:"agent response",detail:D.sessionId}]}:U));break;case"agent-error":ji(!1),ol(!1),rl(!1),Ta(B=>[...B,{id:`error-${Date.now()}`,role:"system",content:D.message,timestamp:Date.now(),status:"error",artifacts:[{kind:"error",label:"agent error"}]}]);break;case"drawing-saved":ol(!1),Bw(D.path);break;case"brief":yc(D.brief);break;case"token-updated":bc(B=>({...B,tokens:{...B.tokens,[D.name]:{...B.tokens[D.name],value:D.value}}}));break}}),L=t.onStateChange(v);return t.connect(),()=>{f(),L()}},[t]),(0,A.useEffect)(()=>{Bh.current?.scrollIntoView({behavior:"smooth"})},[Lr]),(0,A.useEffect)(()=>{let f=pt.current;f&&(V&&!f.open&&f.showModal(),!V&&f.open&&f.close())},[V]),(0,A.useEffect)(()=>{let f=L=>{let D=L.metaKey||L.ctrlKey,B=L.key.toLowerCase();if(D&&B==="k"&&(L.preventDefault(),M(U=>!U)),D&&(B==="z"||B==="y")){if(Aa){L.preventDefault(),B==="y"||L.shiftKey?Lc():wc();return}let U=L.target;U?.tagName==="INPUT"||U?.tagName==="TEXTAREA"||U?.isContentEditable||(L.preventDefault(),B==="y"||L.shiftKey?tn():en())}L.key==="Escape"&&(M(!1),Aa&&an())};return document.addEventListener("keydown",f),()=>document.removeEventListener("keydown",f)},[an,Aa,Lc,tn,wc,en]),(0,A.useEffect)(()=>{if(!Aa)return;let f=ko.current;if(!f)return;f.width=window.innerWidth,f.height=window.innerHeight,Da.current=[],Ji.current=[],Tt.current=null;let L=f.getContext("2d");L&&(L.lineWidth=3,L.lineCap="round",L.lineJoin="round")},[Aa]);let cl=(0,A.useCallback)(()=>{at(!0),o(!1),Vh.start(({element:f,selector:L})=>{let D=sl.auditElement(f,L);Ch(L),Xe(f.tagName.toLowerCase()),Pa(D),at(!1),o(!0),X("inspect")},()=>{at(!1),o(!0)})},[Vh,sl,X]),rn=(0,A.useCallback)(()=>{let f=sl.evaluateViewport();Fw(f),t.send({type:"audit-report",url:window.location.href,result:f}),X("inspect")},[t,sl,X]),Oh=(0,A.useCallback)(()=>{let f=xo.trim();if(!f||vo)return;let L=[];(he.objective||he.direction||he.acceptanceCriteria.length)&&L.push({kind:"brief",label:`brief \xB7 ${he.status}`,detail:he.objective||void 0}),yo&&(ee?L.push({kind:"dom",label:`DOM \xB7 ${Q??"selected"}`,detail:ee}):L.push({kind:"page",label:"live page",detail:window.location.href}),(be||Pe)&&L.push({kind:"audit",label:be?`audit \xB7 ${be.health}/100`:`element audit \xB7 ${Pe?.score}/100`}),wo&&L.push({kind:"drawing",label:"annotation",path:wo})),Ta(D=>[...D,{id:`local-${Date.now()}`,role:"user",content:f,timestamp:Date.now(),status:"complete",artifacts:L}]),_i(""),ji(!0),t.send({type:"agent-message",content:f,context:yo?{url:window.location.href,selectedElement:ee??void 0,audit:Pe,pageAudit:be,drawingPath:wo}:void 0})},[he,t,Pe,yo,xo,wo,be,ee,Q,vo]),on=(0,A.useCallback)(async()=>{rl(!0);try{let f=await kh();t.send({type:"capture-version",name:Xi.trim()||`Iteration ${rt.length+1}`,note:Yi.trim()||void 0,url:window.location.href,screenshot:f,audit:be?{health:be.health,tokenCoverage:be.tokenCoverage}:void 0,context:{selectedElement:ee??void 0,drawingPath:wo}}),X("versions")}catch(f){rl(!1),Ta(L=>[...L,{id:`capture-error-${Date.now()}`,role:"system",content:`Capture failed: ${f}`,timestamp:Date.now(),status:"error"}])}},[Xi,Yi,t,wo,be,ee,X,rt.length]),Nh=(0,A.useCallback)(f=>{K(f==="locked"?"Lock brief":"Save brief"),t.send({type:"brief-update",brief:{...he,fixtureIds:Pt,status:f,updatedAt:Date.now()}})},[he,t,Pt,K]),zh=(0,A.useCallback)(f=>{_i(`Revise ${f.name}: `),X("agent")},[X]),zw=(0,A.useCallback)(f=>{ee&&(_i(`Adjust the ${f} of ${ee}. Preserve the locked brief, use existing project tokens, and explain the evidence you will verify.`),X("agent"))},[ee,X]),Uh=(0,A.useCallback)(async f=>{let L=ko.current;if(L){ol(!0);try{let D=await Cw(L);t.send({type:"drawing-snapshot",screenshot:D,note:Zi||void 0,sendToAgent:f,url:window.location.href}),f&&(ji(!0),X("agent"))}catch(D){ol(!1),Ta(B=>[...B,{id:`drawing-error-${Date.now()}`,role:"system",content:`Annotation failed: ${D}`,timestamp:Date.now(),status:"error"}])}an(),vc("")}},[t,an,Zi,X]),Hh=(f,L)=>{let D=Ma.tokens[f];D&&(K(`Edit ${f}`,!0),bc(B=>({...B,tokens:{...B.tokens,[f]:{...D,value:L}}})),document.documentElement.style.setProperty(Aw(f),L),t.send({type:"token-update",name:f,value:L}))},Po=f=>{K("Edit brief",!0),yc(L=>({...L,...f,status:"draft"}))},Uw=f=>{S!==f&&(K(`Preview ${f}`),P(f))},qh=(f,L)=>{K(`${L==="approved"?"Approve":"Reject"} ${f.name}`),t.send({type:"update-version",id:f.id,status:L})},kc=(0,A.useCallback)(()=>{K(i?"Hide sidebar":"Show sidebar"),n(f=>!f)},[K,i]),fl=(0,A.useCallback)(()=>{K(s?"Hide conversation tray":"Show conversation tray"),l(f=>(f||u(!1),!f))},[s,K]),Sc=(0,A.useCallback)(()=>{K(d?"Collapse conversation tray":"Expand conversation tray"),u(f=>!f)},[d,K]),Hw=(0,A.useMemo)(()=>[{name:"Select an element",detail:"Inspect DOM context and design-system fit",icon:xa,action:cl},{name:"Define the design brief",detail:"Lock the objective, tension, references, and proof criteria",icon:Hr,action:()=>X("brief")},{name:"Audit the page",detail:"Run token, spacing, typography, and motion checks",icon:or,action:rn},{name:"Capture an iteration",detail:"Save screenshot, audit scores, and source snapshot",icon:er,action:on},{name:"Annotate the canvas",detail:"Draw feedback directly over the running app",icon:jr,action:()=>{xc(!0),o(!1)}},{name:"Open the Design Board",detail:"Browse first-class references and component sources",icon:ni,action:()=>X("board")},{name:"Edit design tokens",detail:"Preview and persist project constraints",icon:si,action:()=>X("tokens")},{name:"Talk to the coding agent",detail:"Send the current visual context to the configured agent",icon:Kt,action:()=>X("agent")},{name:s?"Hide conversation tray":"Show conversation tray",detail:"Toggle the compact conversation capsule above the tool trapezoid",icon:Kt,action:fl},...s?[{name:d?"Collapse conversation tray":"Expand conversation tray",detail:"Reveal or tuck away messages and their attached artifact receipts",icon:tr,action:Sc}]:[],{name:i?"Hide context sidebar":"Show context sidebar",detail:"Toggle the connected right instrument bay without collapsing the frame",icon:tr,action:kc},{name:"Undo workspace action",detail:Co??"No reversible action available",icon:Gr,action:en},{name:"Redo workspace action",detail:Io??"No reversible action available",icon:Wr,action:tn}],[on,d,s,Io,Co,tn,rn,X,i,cl,fl,Sc,kc,en]).filter(f=>`${f.name} ${f.detail}`.toLowerCase().includes(q.toLowerCase())),_h=$i.map(f=>rt.find(L=>L.id===f)).filter(Boolean),Cc=rt[rt.length-1],Ra=rt.find(f=>f.id===Gi)??Cc,jh=Lr.slice(-2),Wh=Lr.slice(-4),qw=f=>f.artifacts?.length?f.artifacts:f.role==="user"?[{kind:"brief",label:`brief \xB7 ${he.status}`},ee?{kind:"dom",label:`DOM \xB7 ${Q??"selected"}`,detail:ee}:{kind:"page",label:"live page"}]:f.role==="assistant"?[{kind:"response",label:`${h} response`,detail:Cc?`latest visual \xB7 ${Cc.name}`:void 0}]:[{kind:"error",label:f.status==="error"?"error":"system"}],Gh=(f,L=!1)=>{let D=qw(f);return(0,c.jsxs)("article",{className:"dide-thread-message","data-role":f.role,"data-compact":L,children:[(0,c.jsxs)("header",{children:[(0,c.jsx)("span",{children:f.role==="assistant"?h:f.role}),(0,c.jsx)("time",{children:new Date(f.timestamp).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})})]}),(0,c.jsx)("p",{children:f.content}),D.length>0&&(0,c.jsx)("div",{className:"dide-message-artifacts","aria-label":"Message artifacts",children:D.map((B,U)=>(0,c.jsxs)("span",{"data-kind":B.kind,title:B.detail,children:[(0,c.jsx)(qI,{kind:B.kind}),(0,c.jsx)("strong",{children:B.label}),B.detail&&(0,c.jsx)("small",{children:B.detail})]},`${B.kind}-${B.label}-${U}`))})]},f.id)},$h=Q?Bv(Q==="a"?"button":Q):[],_w=["all",...new Set(Object.values(Ma.tokens).map(f=>f.category))],jw=Object.values(Ma.tokens).filter(f=>Lo==="all"||f.category===Lo),Kh=il.toLowerCase(),Ww=Vv.filter(f=>(kr==="all"||(kr==="favorites"?Pt.includes(f.id):f.kind===kr))&&`${f.title} ${f.tags.join(" ")} ${f.use}`.toLowerCase().includes(Kh)),Gw=Gp.filter(f=>`${f.name} ${f.description} ${f.bestFor.join(" ")}`.toLowerCase().includes(Kh)).slice(0,14),Xh=f=>(0,c.jsxs)("div",{children:[f.length===0&&(0,c.jsxs)("div",{className:"dide-card",children:[(0,c.jsx)(ha,{size:13})," Clean. No violations in this pass."]}),f.map((L,D)=>(0,c.jsxs)("div",{className:"dide-card dide-violation","data-severity":L.severity,children:[(0,c.jsxs)("div",{className:"dide-violation-kind",children:[L.severity==="error"?(0,c.jsx)(ma,{size:11}):L.severity==="warning"?(0,c.jsx)(rr,{size:11}):(0,c.jsx)(as,{size:11}),L.type," \xB7 ",L.severity]}),(0,c.jsx)("div",{children:L.message}),L.suggestion&&(0,c.jsx)("div",{className:"dide-violation-suggestion",children:L.suggestion})]},`${L.type}-${D}`))]});return Aa?(0,c.jsxs)("div",{"data-design-ide":"draw",children:[(0,c.jsx)("canvas",{ref:ko,"data-design-ide":"canvas",style:{display:"none"}}),(0,c.jsx)("svg",{"data-design-ide":"drawing-surface","aria-label":"Annotation drawing surface",style:{position:"fixed",inset:0,width:"100vw",height:"100vh",zIndex:2147483643,cursor:"crosshair",touchAction:"none"},onPointerDown:f=>{let L=ko.current?.getContext("2d");if(!L)return;f.currentTarget.setPointerCapture(f.pointerId),nl.current=!0;let D={color:Qi,points:[{x:f.clientX,y:f.clientY}]};Tt.current=D,Ji.current=[],L.strokeStyle=Qi,L.beginPath(),L.moveTo(f.clientX,f.clientY),Ph(B=>B+1)},onPointerMove:f=>{if(!nl.current)return;let L=ko.current?.getContext("2d");L&&(Tt.current?.points.push({x:f.clientX,y:f.clientY}),L.lineTo(f.clientX,f.clientY),L.stroke(),Ph(D=>D+1))},onPointerUp:f=>{nl.current=!1,Tt.current&&Da.current.push(Tt.current),Tt.current=null,f.currentTarget.releasePointerCapture(f.pointerId),Sr(L=>L+1)},onPointerCancel:()=>{nl.current=!1,Tt.current&&Da.current.push(Tt.current),Tt.current=null,Sr(f=>f+1)},children:[...Da.current,...Tt.current?[Tt.current]:[]].map((f,L)=>(0,c.jsx)("polyline",{points:f.points.map(D=>`${D.x},${D.y}`).join(" "),fill:"none",stroke:f.color,strokeWidth:"3",strokeLinecap:"round",strokeLinejoin:"round"},`${L}-${f.points.length}`))}),(0,c.jsxs)("div",{className:"dide-draw-toolbar","data-design-ide":"draw-toolbar",children:[(0,c.jsx)("button",{className:"dide-btn-ghost",disabled:Da.current.length===0,onClick:wc,"aria-label":"Undo drawing stroke",title:"Undo stroke (\u2318Z)",children:(0,c.jsx)(Gr,{size:13})}),(0,c.jsx)("button",{className:"dide-btn-ghost",disabled:Ji.current.length===0,onClick:Lc,"aria-label":"Redo drawing stroke",title:"Redo stroke (\u2318\u21E7Z / Ctrl+Y)",children:(0,c.jsx)(Wr,{size:13})}),Pw.map(f=>(0,c.jsx)("button",{className:"dide-swatch","data-selected":Qi===f,style:{background:f},onClick:()=>Th(f),"aria-label":`Draw with ${f}`},f)),(0,c.jsx)("input",{"aria-label":"Annotation note",className:"dide-input",value:Zi,onChange:f=>vc(f.target.value),placeholder:"Describe the intended change"}),(0,c.jsxs)("button",{className:"dide-btn",disabled:Ah,onClick:()=>Uh(!0),children:[Ah?(0,c.jsx)(ga,{size:13}):(0,c.jsx)(di,{size:13})," Send"]}),(0,c.jsx)("button",{className:"dide-btn-ghost",onClick:()=>Uh(!1),children:"Save"}),(0,c.jsx)("button",{className:"dide-btn-ghost",onClick:an,"aria-label":"Cancel annotation",children:(0,c.jsx)(Xt,{size:13})})]})]}):Ke?null:r?(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("aside",{"data-design-ide":"root",className:"dide-rail","data-sidebar-open":i,"data-chat-open":s,"aria-label":"Design IDE",children:[(0,c.jsx)(jv,{sidebarOpen:i,sidebarWidth:C,chatOpen:s,chatExpanded:d}),i&&(0,c.jsx)("div",{className:"dide-resize",role:"separator","aria-label":"Resize Design IDE panel","aria-orientation":"vertical","aria-valuemin":300,"aria-valuemax":380,"aria-valuenow":C,tabIndex:0,onKeyDown:f=>{(f.key==="ArrowLeft"||f.key==="ArrowRight")&&K("Resize context rail",!0),f.key==="ArrowLeft"&&I(L=>Math.min(380,L+16)),f.key==="ArrowRight"&&I(L=>Math.max(300,L-16))},onPointerDown:f=>{K("Resize context rail");let L=f.clientX,D=C,B=aa=>I(Math.min(380,Math.max(300,D+L-aa.clientX))),U=()=>{window.removeEventListener("pointermove",B),window.removeEventListener("pointerup",U)};window.addEventListener("pointermove",B),window.addEventListener("pointerup",U)}}),(0,c.jsxs)("header",{className:"dide-header",children:[(0,c.jsxs)("div",{className:"dide-brand",children:[(0,c.jsx)("div",{className:"dide-mark",children:"D/"}),(0,c.jsxs)("div",{className:"dide-brand-copy",children:[(0,c.jsx)("div",{className:"dide-wordmark",children:"Design IDE"}),(0,c.jsxs)("div",{className:"dide-project",children:[x," \xB7 ",Ma.name]})]})]}),(0,c.jsxs)("div",{className:"dide-frame-title",children:[(0,c.jsx)("span",{children:"Website"}),(0,c.jsx)("strong",{children:"live frame"})]}),(0,c.jsxs)("div",{className:"dide-status-cluster",children:[(0,c.jsxs)("div",{className:"dide-status-pill",title:`Daemon ${y}`,children:[(0,c.jsx)(HI,{ok:y==="open"}),y==="open"?"live":y]}),(0,c.jsxs)("button",{className:"dide-feedback",onClick:()=>X("agent"),children:[(0,c.jsx)(Kt,{size:12}),"Feedback"]}),(0,c.jsx)("button",{className:"dide-iconbtn",disabled:!Ow,onClick:en,"aria-label":`Undo${Co?` ${Co}`:""}`,title:Co?`Undo ${Co} (\u2318Z)`:"Nothing to undo",children:(0,c.jsx)(Gr,{size:14})}),(0,c.jsx)("button",{className:"dide-iconbtn",disabled:!Nw,onClick:tn,"aria-label":`Redo${Io?` ${Io}`:""}`,title:Io?`Redo ${Io} (\u2318\u21E7Z / Ctrl+Y)`:"Nothing to redo",children:(0,c.jsx)(Wr,{size:14})}),(0,c.jsx)("button",{className:"dide-iconbtn",onClick:()=>M(!0),"aria-label":"Open commands",title:"Commands (\u2318K)",children:(0,c.jsx)(ii,{size:14})}),(0,c.jsx)("button",{className:"dide-iconbtn dide-sidebar-toggle","data-open":i,onClick:kc,"aria-label":i?"Hide sidebar":"Show sidebar","aria-pressed":i,title:i?"Hide connected sidebar":"Show connected sidebar",children:(0,c.jsx)(tr,{size:15})})]})]}),(0,c.jsx)(ow,{versions:rt,selectedId:Ra?.id,daemonBase:ll,onSelect:f=>{f.id!==Gi&&(K(`Select ${f.name}`),bo(f.id))},onOpenEvidence:f=>{f.id!==Gi&&(K(`Open evidence for ${f.name}`),bo(f.id)),X("versions")},onCompare:f=>{K(`Compare ${f.name}`),Ki(L=>L.includes(f.id)?L.filter(D=>D!==f.id):[...L.slice(-1),f.id])},onRevise:zh}),i&&(0,c.jsxs)("section",{className:"dide-context-panel","aria-label":"Design context rail",children:[(0,c.jsxs)("div",{className:"dide-context-head",children:[(0,c.jsxs)("div",{children:[(0,c.jsx)("span",{children:"Context rail"}),(0,c.jsx)("strong",{children:Sh.find(([f])=>f===p)?.[1]})]}),(0,c.jsx)("nav",{className:"dide-view-switcher","aria-label":"Context views",children:[["overview","Frame"],["brief","Brief"],["versions","Evidence"],["board","Sources"]].map(([f,L])=>(0,c.jsx)("button",{"aria-pressed":p===f,"data-active":p===f,onClick:()=>X(f),children:L},f))})]}),(0,c.jsx)("main",{className:"dide-body","aria-label":`${Sh.find(([f])=>f===p)?.[1]} workspace`,children:(0,c.jsxs)("div",{className:"dide-view","data-view":p,children:[p==="overview"&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("section",{className:"dide-section dide-frame-overview",children:[(0,c.jsx)("div",{className:"dide-kicker",children:"Current website"}),(0,c.jsx)("h2",{className:"dide-title",children:x}),(0,c.jsx)("p",{className:"dide-copy",children:"The page stays primary. Design context, feedback, and proof live at its edge."}),(0,c.jsx)("div",{className:"dide-viewport-switch","aria-label":"Preview width",children:[["desktop",_r],["tablet",ls],["mobile",ns]].map(([f,L])=>(0,c.jsxs)("button",{"aria-label":`${f} preview`,"aria-pressed":S===f,"data-active":S===f,onClick:()=>Uw(f),title:`${f} preview`,children:[(0,c.jsx)(L,{size:13}),(0,c.jsx)("span",{children:f})]},f))})]}),(0,c.jsxs)("section",{className:"dide-section dide-thread-peek",children:[(0,c.jsxs)("div",{className:"dide-section-head",children:[(0,c.jsx)("div",{className:"dide-label",children:"Last conversation"}),(0,c.jsx)("button",{className:"dide-text-link",onClick:()=>X("agent"),children:"Full thread"})]}),(0,c.jsxs)("div",{className:"dide-peek-log",children:[jh.length===0&&(0,c.jsx)("div",{className:"dide-empty",children:"No feedback yet. Start from the dock."}),jh.map(f=>(0,c.jsxs)("div",{className:"dide-peek-message","data-role":f.role,children:[(0,c.jsx)("span",{children:f.role==="assistant"?h:f.role}),(0,c.jsx)("p",{children:f.content})]},f.id))]})]}),(0,c.jsxs)("section",{className:"dide-section dide-context-ledger",children:[(0,c.jsxs)("div",{className:"dide-section-head",children:[(0,c.jsx)("div",{className:"dide-label",children:"Context before impact"}),(0,c.jsx)("button",{className:"dide-text-link",onClick:rn,children:"Run audit"})]}),(0,c.jsxs)("div",{className:"dide-ledger-row",children:[(0,c.jsx)("span",{children:"Brief"}),(0,c.jsx)("strong",{children:he.status})]}),(0,c.jsxs)("div",{className:"dide-ledger-row",children:[(0,c.jsx)("span",{children:"Selected DOM"}),(0,c.jsx)("strong",{children:ee?Q:"page"})]}),(0,c.jsxs)("div",{className:"dide-ledger-row",children:[(0,c.jsx)("span",{children:"Page health"}),(0,c.jsx)("strong",{children:be?.health??"not audited"})]}),(0,c.jsxs)("div",{className:"dide-ledger-row",children:[(0,c.jsx)("span",{children:"Agent"}),(0,c.jsx)("strong",{children:w?`${h} ready`:"not configured"})]})]}),(0,c.jsxs)("section",{className:"dide-section dide-capture-peek",children:[(0,c.jsxs)("div",{className:"dide-section-head",children:[(0,c.jsx)("div",{className:"dide-label",children:"Selection picture"}),(0,c.jsxs)("button",{className:"dide-text-link",onClick:()=>X("versions"),children:[rt.length," versions"]})]}),Ra?(0,c.jsxs)("button",{className:"dide-latest-capture",onClick:()=>X("versions"),children:[(0,c.jsx)("img",{src:`${ll}${Ra.screenshotPath}`,alt:`Open ${Ra.name}`}),(0,c.jsxs)("span",{children:[(0,c.jsx)("strong",{children:Ra.name}),(0,c.jsxs)("small",{children:[Ra.status??"draft"," \xB7 ",Ra.audit?`${Ra.audit.health}/100`:"visual proof"]})]})]}):(0,c.jsxs)("button",{className:"dide-empty-capture",onClick:on,children:[(0,c.jsx)(er,{size:18}),(0,c.jsx)("span",{children:"Capture the first visual receipt"})]})]}),(0,c.jsx)("section",{className:"dide-section",children:(0,c.jsxs)("div",{className:"dide-frame-note",children:[(0,c.jsx)("strong",{children:y==="open"?"Frame connected":"Connecting frame"}),(0,c.jsx)("span",{children:"\u2318K opens every capability without crowding the canvas."})]})})]}),p==="brief"&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("section",{className:"dide-section dide-brief-hero",children:[(0,c.jsxs)("div",{className:"dide-kicker",children:["Vision constructor \xB7 ",he.status]}),(0,c.jsx)("h2",{className:"dide-title",children:"Name the taste before the agent writes code."}),(0,c.jsx)("p",{className:"dide-copy",children:"The locked brief travels with every agent request and version receipt."})]}),(0,c.jsxs)("section",{className:"dide-section dide-form-stack",children:[(0,c.jsxs)("label",{className:"dide-field",children:[(0,c.jsx)("span",{children:"Objective"}),(0,c.jsx)("textarea",{className:"dide-textarea",value:he.objective,onChange:f=>Po({objective:f.target.value}),placeholder:"What must this interface enable?"})]}),(0,c.jsxs)("label",{className:"dide-field",children:[(0,c.jsx)("span",{children:"Audience"}),(0,c.jsx)("input",{className:"dide-input",value:he.audience,onChange:f=>Po({audience:f.target.value}),placeholder:"Who is making which decision?"})]}),(0,c.jsxs)("label",{className:"dide-field",children:[(0,c.jsx)("span",{children:"Art direction"}),(0,c.jsx)("textarea",{className:"dide-textarea",value:he.direction,onChange:f=>Po({direction:f.target.value}),placeholder:"Describe the visual system, not a mood-board adjective."})]}),(0,c.jsxs)("label",{className:"dide-field",children:[(0,c.jsx)("span",{children:"Product tension"}),(0,c.jsx)("input",{className:"dide-input",value:he.tension,onChange:f=>Po({tension:f.target.value}),placeholder:"Dense yet calm; technical yet warm\u2026"})]}),(0,c.jsxs)("label",{className:"dide-field",children:[(0,c.jsx)("span",{children:"Forbidden clich\xE9s"}),(0,c.jsx)("textarea",{className:"dide-textarea",value:he.forbidden,onChange:f=>Po({forbidden:f.target.value}),placeholder:"Generic gradients, floating cards, decorative copy\u2026"})]}),(0,c.jsxs)("label",{className:"dide-field",children:[(0,c.jsx)("span",{children:"Acceptance criteria \xB7 one per line"}),(0,c.jsx)("textarea",{className:"dide-textarea",value:he.acceptanceCriteria.join(`
`),onChange:f=>Po({acceptanceCriteria:f.target.value.split(`
`).map(L=>L.trim()).filter(Boolean)}),placeholder:`Keyboard-complete workflow
No horizontal overflow at 390px
Evidence attached to every iteration`})]})]}),(0,c.jsxs)("section",{className:"dide-section",children:[(0,c.jsxs)("div",{className:"dide-section-head",children:[(0,c.jsx)("div",{className:"dide-label",children:"Reference fixtures"}),(0,c.jsx)("button",{className:"dide-btn-ghost",onClick:()=>X("board"),children:"Choose in board"})]}),(0,c.jsxs)("div",{className:"dide-evidence-strip",children:[(0,c.jsx)("span",{children:Pt.length}),(0,c.jsx)("p",{children:"favorited fixtures will be attached when this brief is saved"})]})]}),(0,c.jsxs)("section",{className:"dide-section dide-btn-row",children:[(0,c.jsx)("button",{className:"dide-btn-secondary",onClick:()=>Nh("draft"),children:"Save draft"}),(0,c.jsxs)("button",{className:"dide-btn",onClick:()=>Nh("locked"),disabled:!he.objective.trim()||he.acceptanceCriteria.length===0,children:[(0,c.jsx)(oi,{size:12}),"Lock brief"]})]})]}),p==="inspect"&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("section",{className:"dide-section",children:(0,c.jsxs)("div",{className:"dide-btn-row",children:[(0,c.jsxs)("button",{className:"dide-btn",onClick:cl,children:[(0,c.jsx)(xa,{size:12}),"Select element"]}),(0,c.jsxs)("button",{className:"dide-btn-secondary",onClick:rn,children:[(0,c.jsx)(or,{size:12}),"Audit page"]})]})}),Pe&&(0,c.jsxs)("section",{className:"dide-section",children:[(0,c.jsxs)("div",{className:"dide-section-head",children:[(0,c.jsx)("div",{className:"dide-label",children:"Selected DOM"}),(0,c.jsx)("span",{className:"dide-badge",children:Q})]}),(0,c.jsx)("div",{className:"dide-selector",children:ee}),(0,c.jsx)("div",{className:"dide-property-strip","aria-label":"Adjust selected element",children:["spacing","color","motion"].map(f=>(0,c.jsx)("button",{className:"dide-filter",onClick:()=>zw(f),children:f},f))}),(0,c.jsxs)("div",{className:"dide-grid-2",children:[(0,c.jsxs)("div",{className:"dide-metric",children:[(0,c.jsx)("div",{className:"dide-metric-value","data-tone":Tw(Pe.score),children:Pe.score}),(0,c.jsx)("div",{className:"dide-metric-label",children:"element score"})]}),(0,c.jsxs)("div",{className:"dide-metric",children:[(0,c.jsx)("div",{className:"dide-metric-value",children:Pe.violations.length}),(0,c.jsx)("div",{className:"dide-metric-label",children:"findings"})]})]}),(0,c.jsx)("div",{children:Xh(Pe.violations)})]}),$h.length>0&&(0,c.jsxs)("section",{className:"dide-section",children:[(0,c.jsxs)("div",{className:"dide-section-head",children:[(0,c.jsx)("div",{className:"dide-label",children:"Routed sources"}),(0,c.jsx)("button",{className:"dide-iconbtn",onClick:()=>X("board"),children:(0,c.jsx)(qr,{size:12})})]}),$h.slice(0,3).map(f=>(0,c.jsxs)("div",{className:"dide-library-card",children:[(0,c.jsxs)("div",{className:"dide-library-head",children:[(0,c.jsx)("span",{className:"dide-library-name",children:f.name}),(0,c.jsxs)("span",{className:"dide-library-tier",children:["tier ",f.tier]})]}),(0,c.jsx)("p",{children:f.description})]},f.name))]}),be&&(0,c.jsxs)("section",{className:"dide-section",children:[(0,c.jsx)("div",{className:"dide-label",children:"Page system"}),(0,c.jsxs)("div",{className:"dide-grid-2",children:[(0,c.jsxs)("div",{className:"dide-metric",children:[(0,c.jsx)("div",{className:"dide-metric-value","data-tone":Tw(be.health),children:be.health}),(0,c.jsx)("div",{className:"dide-metric-label",children:"health"})]}),(0,c.jsxs)("div",{className:"dide-metric",children:[(0,c.jsxs)("div",{className:"dide-metric-value",children:[be.tokenCoverage,"%"]}),(0,c.jsx)("div",{className:"dide-metric-label",children:"token coverage"})]})]}),Xh(be.violations.slice(0,12))]}),!Pe&&!be&&(0,c.jsxs)("div",{className:"dide-empty",children:["Select an element or audit the page.",(0,c.jsx)("br",{}),"Findings stay attached to the exact visual context."]})]}),p==="agent"&&(0,c.jsxs)("section",{className:"dide-chat",children:[(0,c.jsxs)("div",{className:"dide-section-head",children:[(0,c.jsxs)("div",{className:"dide-label",children:["Persistent thread \xB7 ",h]}),Lr.length>0&&(0,c.jsx)("button",{className:"dide-iconbtn","aria-label":"Clear conversation",onClick:()=>{window.confirm("Clear this Design IDE conversation?")&&t.send({type:"clear-session"})},title:"Clear conversation",children:(0,c.jsx)(ui,{size:12})})]}),(0,c.jsxs)("div",{className:"dide-chat-log","aria-live":"polite","aria-busy":vo,children:[Lr.length===0&&(0,c.jsx)("div",{className:"dide-empty",children:w?"Describe the outcome. The current DOM and audit can travel with your prompt.":"Start the daemon with --agent codex or --agent claude."}),Lr.map(f=>Gh(f)),vo&&(0,c.jsxs)("div",{className:"dide-thinking",children:[h," is working"]}),(0,c.jsx)("div",{ref:Bh})]}),(0,c.jsxs)("div",{className:"dide-composer",children:[(0,c.jsxs)("div",{className:"dide-context-line",children:[(0,c.jsxs)("label",{children:[(0,c.jsx)("input",{type:"checkbox",checked:yo,onChange:f=>{K("Toggle visual context"),Ih(f.target.checked)}})," include live visual context"]}),(0,c.jsx)("span",{children:ee?"DOM selected":be?"page audit attached":"page only"})]}),(0,c.jsxs)("div",{className:"dide-composer-row",children:[(0,c.jsx)("textarea",{"aria-label":"Message coding agent",className:"dide-textarea",value:xo,onChange:f=>_i(f.target.value),onKeyDown:f=>{f.key==="Enter"&&(f.metaKey||f.ctrlKey)&&Oh()},placeholder:w?"Describe the intended visual outcome\u2026":"Agent unavailable",disabled:!w}),vo?(0,c.jsx)("button",{"aria-label":"Stop agent",className:"dide-btn-ghost",onClick:()=>{t.send({type:"abort-agent"}),ji(!1)},children:(0,c.jsx)(Xt,{size:14})}):(0,c.jsx)("button",{"aria-label":"Send to agent",className:"dide-btn",onClick:Oh,disabled:!w||!xo.trim(),children:(0,c.jsx)(di,{size:14})})]}),(0,c.jsx)("div",{className:"dide-meta",children:"\u2318\u21B5 send \xB7 every response persists under .design-ide"})]})]}),p==="versions"&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("section",{className:"dide-section",children:[(0,c.jsx)("div",{className:"dide-label",children:"Capture iteration"}),(0,c.jsxs)("div",{className:"dide-grid-2",children:[(0,c.jsx)("input",{"aria-label":"Iteration name",className:"dide-input",value:Xi,onChange:f=>{K("Edit capture details",!0),mc(f.target.value)},placeholder:`Iteration ${rt.length+1}`}),(0,c.jsx)("input",{"aria-label":"Iteration note",className:"dide-input",value:Yi,onChange:f=>{K("Edit capture details",!0),hc(f.target.value)},placeholder:"What changed?"})]}),(0,c.jsxs)("button",{className:"dide-btn",onClick:on,disabled:gc,children:[gc?(0,c.jsx)(ga,{size:12}):(0,c.jsx)(er,{size:12}),gc?"Capturing\u2026":"Capture screenshot + source"]})]}),_h.length===2&&(0,c.jsxs)("section",{className:"dide-section",children:[(0,c.jsxs)("div",{className:"dide-section-head",children:[(0,c.jsx)("div",{className:"dide-label",children:"Comparison"}),(0,c.jsx)("button",{className:"dide-iconbtn",onClick:()=>{K("Clear comparison"),Ki([])},children:(0,c.jsx)(Xt,{size:12})})]}),(0,c.jsx)("div",{className:"dide-compare",children:_h.map(f=>(0,c.jsxs)("div",{children:[(0,c.jsx)("img",{src:`${ll}${f.screenshotPath}`,alt:f.name}),(0,c.jsx)("div",{className:"dide-meta",children:f.name})]},f.id))})]}),(0,c.jsxs)("section",{className:"dide-section",children:[(0,c.jsxs)("div",{className:"dide-section-head",children:[(0,c.jsx)("div",{className:"dide-label",children:"Timeline"}),(0,c.jsx)("span",{className:"dide-meta",children:"choose two to compare"})]}),rt.length===0&&(0,c.jsx)("div",{className:"dide-empty",children:"No iterations yet. Capture before a meaningful design change."}),[...rt].reverse().map(f=>(0,c.jsxs)("article",{className:"dide-version","data-selected":$i.includes(f.id),children:[(0,c.jsx)("img",{src:`${ll}${f.screenshotPath}`,alt:""}),(0,c.jsxs)("div",{className:"dide-version-main",children:[(0,c.jsxs)("div",{children:[(0,c.jsxs)("div",{className:"dide-card-row",children:[(0,c.jsx)("span",{className:"dide-version-title",children:f.name}),(0,c.jsx)("span",{className:"dide-badge","data-status":f.status,children:f.status??"draft"})]}),(0,c.jsxs)("div",{className:"dide-meta",children:[new Date(f.timestamp).toLocaleString()," ",f.audit?`\xB7 ${f.audit.health}/100`:""]}),f.note&&(0,c.jsx)("div",{className:"dide-copy",children:f.note}),f.evidence&&(0,c.jsxs)("div",{className:"dide-receipt",children:[(0,c.jsx)("span",{children:f.evidence.briefId?"brief":"no brief"}),(0,c.jsx)("span",{children:f.evidence.selectedElement?"DOM":"page"}),(0,c.jsx)("span",{children:f.evidence.drawingPath?"drawing":"visual"}),(0,c.jsxs)("span",{children:[f.evidence.messageCount," msgs"]})]})]}),(0,c.jsxs)("div",{className:"dide-version-actions",children:[(0,c.jsx)("button",{className:"dide-btn-ghost","aria-pressed":$i.includes(f.id),onClick:()=>{K(`Compare ${f.name}`),Ki(L=>L.includes(f.id)?L.filter(D=>D!==f.id):[...L.slice(-1),f.id])},children:"Compare"}),(0,c.jsx)("button",{className:"dide-btn-ghost",onClick:()=>zh(f),children:"Revise"}),(0,c.jsxs)("button",{className:"dide-btn-ghost",onClick:()=>qh(f,"approved"),children:[(0,c.jsx)(oi,{size:10}),"Approve"]}),(0,c.jsx)("button",{className:"dide-btn-ghost",onClick:()=>t.send({type:"promote-version",id:f.id}),children:"Promote"}),(0,c.jsxs)("button",{className:"dide-btn-ghost",onClick:()=>qh(f,"rejected"),children:[(0,c.jsx)(Jn,{size:10}),"Reject"]}),f.workspaceCaptured&&(0,c.jsxs)("button",{className:"dide-btn-ghost",onClick:()=>{window.confirm(`Restore captured files from ${f.name}? A rescue snapshot will be created first.`)&&t.send({type:"restore-version",id:f.id,confirm:!0})},children:[(0,c.jsx)(os,{size:10}),"Restore"]}),(0,c.jsx)("button",{className:"dide-btn-ghost","aria-label":`Delete ${f.name}`,onClick:()=>{window.confirm(`Delete ${f.name}?`)&&t.send({type:"delete-version",id:f.id})},children:(0,c.jsx)(ui,{size:10})})]})]})]},f.id))]})]}),p==="board"&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("section",{className:"dide-section",children:[(0,c.jsx)("div",{className:"dide-kicker",children:"First-class references"}),(0,c.jsx)("h2",{className:"dide-title",children:"Design Board"}),(0,c.jsx)("p",{className:"dide-copy",children:"These references define behavior or quality. They are not a passive bookmark shelf."})]}),(0,c.jsxs)("div",{className:"dide-search",children:[(0,c.jsx)(li,{size:13}),(0,c.jsx)("input",{"aria-label":"Search fixtures and libraries",className:"dide-input",value:il,onChange:f=>{K("Search sources",!0),Dh(f.target.value)},placeholder:"Search fixtures and libraries"})]}),(0,c.jsx)("div",{className:"dide-filter-row",children:["all","favorites","workflow","interface","motion","typography","system"].map(f=>(0,c.jsx)("button",{className:"dide-filter","aria-pressed":kr===f,"data-active":kr===f,onClick:()=>{K(`Filter ${f}`),Rh(f)},children:f},f))}),(0,c.jsx)("section",{className:"dide-section",children:(0,c.jsx)("div",{className:"dide-board",children:Ww.map(f=>(0,c.jsxs)("article",{className:"dide-fixture","data-kind":f.kind,children:[(0,c.jsx)("button",{className:"dide-star","data-active":Pt.includes(f.id),"aria-pressed":Pt.includes(f.id),onClick:()=>{K(`Toggle ${f.title}`),Eh(L=>L.includes(f.id)?L.filter(D=>D!==f.id):[...L,f.id])},"aria-label":`Use ${f.title} in the brief`,children:(0,c.jsx)(ss,{size:13,fill:Pt.includes(f.id)?"currentColor":"none"})}),(0,c.jsx)("div",{className:"dide-kicker",children:f.kind}),(0,c.jsx)("h3",{className:"dide-fixture-title",children:f.title}),(0,c.jsx)("p",{className:"dide-fixture-use",children:f.use}),(0,c.jsxs)("div",{className:"dide-fixture-foot",children:[(0,c.jsx)("div",{className:"dide-tags",children:f.tags.slice(0,2).map(L=>(0,c.jsx)("span",{className:"dide-tag",children:L},L))}),(0,c.jsx)("a",{"aria-label":`Open ${f.title}`,href:f.url,target:"_blank",rel:"noreferrer",children:(0,c.jsx)(qr,{size:11})})]})]},f.id))})}),(0,c.jsxs)("section",{className:"dide-section",children:[(0,c.jsxs)("div",{className:"dide-section-head",children:[(0,c.jsx)("div",{className:"dide-label",children:"Component routes"}),(0,c.jsx)("span",{className:"dide-meta",children:"one source per family"})]}),Gw.map(f=>(0,c.jsxs)("article",{className:"dide-library-card",children:[(0,c.jsxs)("div",{className:"dide-library-head",children:[(0,c.jsx)("span",{className:"dide-library-name",children:f.name}),(0,c.jsxs)("span",{className:"dide-library-tier",children:["tier ",f.tier]})]}),(0,c.jsx)("p",{children:f.description}),(0,c.jsxs)("div",{className:"dide-card-row",children:[(0,c.jsx)("div",{className:"dide-tags",children:f.bestFor.slice(0,2).map(L=>(0,c.jsx)("span",{className:"dide-tag",children:L},L))}),(0,c.jsx)("a",{href:f.url,target:"_blank",rel:"noreferrer",children:(0,c.jsx)(qr,{size:11})})]})]},f.name))]})]}),p==="tokens"&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("section",{className:"dide-section",children:[(0,c.jsx)("div",{className:"dide-kicker",children:"Constraints over context"}),(0,c.jsx)("h2",{className:"dide-title",children:"Live tokens"}),(0,c.jsx)("p",{className:"dide-copy",children:"Changes preview as CSS variables and persist to design-ide.config.json for agent-readable writeback."})]}),(0,c.jsx)("div",{className:"dide-filter-row",children:_w.map(f=>(0,c.jsx)("button",{className:"dide-filter","aria-pressed":Lo===f,"data-active":Lo===f,onClick:()=>{K(`Filter ${f} tokens`),Mh(f)},children:f},f))}),(0,c.jsx)("section",{className:"dide-section",children:jw.map(f=>(0,c.jsxs)("label",{className:"dide-token",children:[(0,c.jsx)("span",{className:"dide-token-name",children:f.name}),(0,c.jsxs)("span",{className:"dide-token-control",children:[f.category==="color"&&/^#[0-9a-f]{6}$/i.test(f.value)&&(0,c.jsx)("input",{"aria-label":`${f.name} color`,type:"color",value:f.value,onChange:L=>Hh(f.name,L.target.value)}),(0,c.jsx)("input",{"aria-label":`${f.name} value`,className:"dide-input",value:f.value,onChange:L=>Hh(f.name,L.target.value)})]})]},f.name))}),(0,c.jsx)("section",{className:"dide-section",children:(0,c.jsxs)("div",{className:"dide-card","data-tone":"signal",children:[(0,c.jsx)("strong",{children:"Writeback contract"}),(0,c.jsx)("p",{className:"dide-copy",children:"The daemon owns persistence. Your coding agent should promote stable values into the project\u2019s real DESIGN.md or token compiler after approval."})]})})]})]},p)})]}),s&&(0,c.jsxs)("section",{className:"dide-chat-tray","data-expanded":d,"aria-label":"Conversation and artifacts",children:[(0,c.jsxs)("div",{className:"dide-chat-tray-head",children:[(0,c.jsxs)("button",{className:"dide-chat-tray-trigger",onClick:Sc,"aria-expanded":d,children:[(0,c.jsx)(Kt,{size:11}),(0,c.jsxs)("span",{children:["Thread \xB7 ",Lr.length]}),(0,c.jsx)(tr,{size:11})]}),(0,c.jsxs)("div",{children:[d&&(0,c.jsx)("button",{onClick:()=>X("agent"),children:"Full thread"}),(0,c.jsx)("button",{onClick:fl,"aria-label":"Hide conversation tray",children:(0,c.jsx)(Xt,{size:11})})]})]}),d&&(0,c.jsxs)("div",{className:"dide-chat-tray-log","aria-live":"polite",children:[Wh.length===0&&(0,c.jsx)("div",{className:"dide-empty",children:"No messages yet. Open Chat to start the thread."}),Wh.map(f=>Gh(f,!0)),vo&&(0,c.jsxs)("div",{className:"dide-thinking",children:[h," is working"]})]})]}),(0,c.jsx)("div",{className:"dide-bottom-rail","aria-hidden":"true"}),(0,c.jsxs)("nav",{className:"dide-tool-dock","aria-label":"Website frame tools",children:[(0,c.jsxs)("button",{"data-active":p==="tokens",onClick:()=>X("tokens"),"aria-label":"Colors and tokens",title:"Colors and tokens",children:[(0,c.jsx)(si,{size:16}),(0,c.jsx)("span",{children:"Colors"})]}),(0,c.jsxs)("button",{"data-active":s||p==="agent","aria-pressed":s,onClick:fl,"aria-label":s?"Hide chat tray":"Show chat tray",title:s?"Hide chat and artifacts":"Show chat and artifacts",children:[(0,c.jsx)(Kt,{size:16}),(0,c.jsx)("span",{children:"Chat"})]}),(0,c.jsxs)("button",{onClick:cl,"aria-label":"Select DOM element",title:"Select DOM element",children:[(0,c.jsx)(xa,{size:16}),(0,c.jsx)("span",{children:"DOM"})]}),(0,c.jsxs)("button",{onClick:on,"aria-label":"Capture new screenshot",title:"Capture screenshot",children:[(0,c.jsx)(er,{size:16}),(0,c.jsx)("span",{children:"Capture"})]}),(0,c.jsxs)("button",{onClick:()=>{xc(!0),o(!1)},"aria-label":"Draw on website",title:"Draw on website",children:[(0,c.jsx)(jr,{size:16}),(0,c.jsx)("span",{children:"Draw"})]}),(0,c.jsxs)("button",{"data-active":p==="inspect",onClick:rn,"aria-label":"Audit page context",title:"Audit page context",children:[(0,c.jsx)(or,{size:16}),(0,c.jsx)("span",{children:"Audit"})]}),(0,c.jsxs)("button",{onClick:()=>M(!0),"aria-label":"More Design IDE tools",title:"More tools",children:[(0,c.jsx)(ii,{size:16}),(0,c.jsx)("span",{children:"More"})]})]})]}),V&&(0,c.jsx)("dialog",{ref:pt,className:"dide-command-backdrop","data-design-ide":"commands","aria-label":"Design IDE commands",onCancel:()=>M(!1),onMouseDown:f=>{f.target===f.currentTarget&&M(!1)},children:(0,c.jsxs)("div",{className:"dide-command",children:[(0,c.jsxs)("div",{className:"dide-search",children:[(0,c.jsx)(li,{size:14}),(0,c.jsx)("input",{"aria-label":"Search commands",autoFocus:!0,className:"dide-input",value:q,onChange:f=>fe(f.target.value),placeholder:"Run a Design IDE command\u2026"})]}),(0,c.jsx)("div",{className:"dide-command-list",children:Hw.map(f=>(0,c.jsxs)("button",{className:"dide-command-item",onClick:()=>{f.action(),M(!1),fe("")},children:[(0,c.jsx)(f.icon,{size:15}),(0,c.jsxs)("span",{children:[(0,c.jsx)("strong",{children:f.name}),(0,c.jsx)("span",{children:f.detail})]})]},f.name))})]})})]}):(0,c.jsx)("button",{"data-design-ide":"handle",className:"dide-handle",onClick:()=>o(!0),title:"Open Design IDE",children:"DESIGN / IDE"})}var Ew=O(ze(),1);async function Dw(){if(window.__designIde)return;let e=window.__DESIGN_IDE_PORT__??9876,t;try{t=await(await fetch(`http://127.0.0.1:${e}/api/design-system`)).json()}catch(o){console.warn("[design-ide] daemon unreachable, overlay not mounted:",o);return}let a=document.createElement("div");a.setAttribute("data-design-ide","container"),document.body.appendChild(a);let r=new Bd(e);window.__designIde={client:r,port:e},(0,Rw.createRoot)(a).render((0,Ew.jsx)(Mw,{designSystem:t,client:r,port:e})),console.log(`[design-ide] overlay mounted (daemon :${e})`)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>void Dw()):Dw();})();
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/shared/src/utils.js:
lucide-react/dist/esm/defaultAttributes.js:
lucide-react/dist/esm/Icon.js:
lucide-react/dist/esm/createLucideIcon.js:
lucide-react/dist/esm/icons/ban.js:
lucide-react/dist/esm/icons/camera.js:
lucide-react/dist/esm/icons/check.js:
lucide-react/dist/esm/icons/chevron-right.js:
lucide-react/dist/esm/icons/circle-alert.js:
lucide-react/dist/esm/icons/circle-check-big.js:
lucide-react/dist/esm/icons/command.js:
lucide-react/dist/esm/icons/compass.js:
lucide-react/dist/esm/icons/external-link.js:
lucide-react/dist/esm/icons/git-compare-arrows.js:
lucide-react/dist/esm/icons/history.js:
lucide-react/dist/esm/icons/info.js:
lucide-react/dist/esm/icons/layout-grid.js:
lucide-react/dist/esm/icons/loader-circle.js:
lucide-react/dist/esm/icons/message-square-text.js:
lucide-react/dist/esm/icons/message-square.js:
lucide-react/dist/esm/icons/monitor.js:
lucide-react/dist/esm/icons/mouse-pointer-2.js:
lucide-react/dist/esm/icons/palette.js:
lucide-react/dist/esm/icons/panels-top-left.js:
lucide-react/dist/esm/icons/pencil.js:
lucide-react/dist/esm/icons/redo-2.js:
lucide-react/dist/esm/icons/rotate-ccw.js:
lucide-react/dist/esm/icons/search.js:
lucide-react/dist/esm/icons/send.js:
lucide-react/dist/esm/icons/sliders-horizontal.js:
lucide-react/dist/esm/icons/smartphone.js:
lucide-react/dist/esm/icons/star.js:
lucide-react/dist/esm/icons/tablet.js:
lucide-react/dist/esm/icons/trash-2.js:
lucide-react/dist/esm/icons/triangle-alert.js:
lucide-react/dist/esm/icons/undo-2.js:
lucide-react/dist/esm/icons/x.js:
lucide-react/dist/esm/icons/zap.js:
lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.376.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
